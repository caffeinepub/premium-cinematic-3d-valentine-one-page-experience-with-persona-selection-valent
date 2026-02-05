
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

// Apply state migration on upgrade

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type PremiumState = {
    personalizedName : ?Text;
    personalizedMessage : ?Text;
    isPremium : Bool;
  };

  type LoveNote = {
    id : Text;
    name : ?Text;
    message : Text;
    timestamp : Time.Time;
  };

  public type UserProfile = {
    displayName : Text;
    premiumState : PremiumState;
  };

  module LoveNote {
    public func compareByTimestamp(note1 : LoveNote, note2 : LoveNote) : Order.Order {
      if (note1.timestamp > note2.timestamp) { #less } else if (note1.timestamp < note2.timestamp) {
        #greater;
      } else { #equal };
    };
  };

  let loveNotes = Map.empty<Text, LoveNote>();
  var nextId = 0;
  let userPremiumState = Map.empty<Principal, PremiumState>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Love Notes - Public access (guests can create and view)
  // No authorization check needed - any user including guests can create love notes
  public shared ({ caller }) func createLoveNote(name : ?Text, message : Text) : async () {
    if (message.size() == 0) {
      Runtime.trap("Message cannot be empty");
    };

    let id = nextId.toText();
    nextId += 1;

    let note : LoveNote = {
      id;
      name;
      message;
      timestamp = Time.now();
    };

    loveNotes.add(id, note);
  };

  // No authorization check needed - any user including guests can view love notes
  public query func getAllLoveNotes() : async [LoveNote] {
    loveNotes.values().toArray();
  };

  // No authorization check needed - any user including guests can view love notes
  public query func getRecentLoveNotes() : async [LoveNote] {
    loveNotes.values().toArray().sort(
      LoveNote.compareByTimestamp
    );
  };

  // Premium Status - User can check their own status
  public query ({ caller }) func isCallerPremiumUser() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check premium status");
    };
    switch (userPremiumState.get(caller)) {
      case (null) { false };
      case (?state) { state.isPremium };
    };
  };

  // Special endpoint to check premium status (for popup behavior)
  public query ({ caller }) func checkPremiumStatus() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check premium status");
    };
    switch (userPremiumState.get(caller)) {
      case (null) { false };
      case (?state) { state.isPremium };
    };
  };

  // User can get their own personalized content
  public query ({ caller }) func getPersonalizedContent() : async PremiumState {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access personalized content");
    };
    switch (userPremiumState.get(caller)) {
      case (null) { defaultPremiumState() };
      case (?state) { state };
    };
  };

  public query ({ caller }) func getPersonalizedContentForPrincipal(user : Principal) : async PremiumState {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access personalized content");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own personalized content unless admin");
    };
    switch (userPremiumState.get(user)) {
      case (null) { defaultPremiumState() };
      case (?state) { state };
    };
  };

  // User can set their own personalized content (must be premium)
  public shared ({ caller }) func setPersonalizedContent(name : ?Text, message : ?Text) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set personalized content");
    };

    // Check if user is premium
    let currentState = switch (userPremiumState.get(caller)) {
      case (null) { defaultPremiumState() };
      case (?state) { state };
    };

    if (not currentState.isPremium) {
      Runtime.trap("Unauthorized: Only premium users can set personalized content");
    };

    let newState : PremiumState = {
      personalizedName = name;
      personalizedMessage = message;
      isPremium = true;
    };
    userPremiumState.add(caller, newState);
    true;
  };

  public shared ({ caller }) func setPersonalizedContentForPrincipal(user : Principal, name : ?Text, message : ?Text) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set personalized content");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only set your own personalized content unless admin");
    };

    // Check if user is premium
    let currentState = switch (userPremiumState.get(user)) {
      case (null) { defaultPremiumState() };
      case (?state) { state };
    };

    if (not currentState.isPremium) {
      Runtime.trap("Unauthorized: Only premium users can set personalized content");
    };

    let newState : PremiumState = {
      personalizedName = name;
      personalizedMessage = message;
      isPremium = true;
    };
    userPremiumState.add(user, newState);
    true;
  };

  // User can mark themselves as premium (after checkout)
  public shared ({ caller }) func upgradeToPremium() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upgrade to premium");
    };
    let state : PremiumState = {
      personalizedName = null;
      personalizedMessage = null;
      isPremium = true;
    };
    userPremiumState.add(caller, state);
  };

  func defaultPremiumState() : PremiumState {
    {
      personalizedName = null;
      personalizedMessage = null;
      isPremium = false;
    };
  };
};
