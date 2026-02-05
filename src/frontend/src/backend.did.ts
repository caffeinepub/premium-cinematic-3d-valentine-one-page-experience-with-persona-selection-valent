export const idlFactory = ({ IDL }: any) => {
  const Time = IDL.Int;
  const LoveNote = IDL.Record({
    id: IDL.Text,
    name: IDL.Opt(IDL.Text),
    message: IDL.Text,
    timestamp: Time,
  });

  const PremiumState = IDL.Record({
    personalizedName: IDL.Opt(IDL.Text),
    personalizedMessage: IDL.Opt(IDL.Text),
    isPremium: IDL.Bool,
  });

  const UserProfile = IDL.Record({
    displayName: IDL.Text,
    premiumState: PremiumState,
  });

  const UserRole = IDL.Variant({
    admin: IDL.Null,
    user: IDL.Null,
    guest: IDL.Null,
  });

  return IDL.Service({
    // Love Notes
    createLoveNote: IDL.Func([IDL.Opt(IDL.Text), IDL.Text], [], []),
    getAllLoveNotes: IDL.Func([], [IDL.Vec(LoveNote)], ['query']),
    getRecentLoveNotes: IDL.Func([], [IDL.Vec(LoveNote)], ['query']),

    // Premium
    upgradeToPremium: IDL.Func([], [], []),
    checkPremiumStatus: IDL.Func([], [IDL.Bool], ['query']),
    isCallerPremiumUser: IDL.Func([], [IDL.Bool], ['query']),
    getPersonalizedContent: IDL.Func([], [PremiumState], ['query']),
    getPersonalizedContentForPrincipal: IDL.Func([IDL.Principal], [PremiumState], ['query']),
    setPersonalizedContent: IDL.Func([IDL.Opt(IDL.Text), IDL.Opt(IDL.Text)], [IDL.Bool], []),
    setPersonalizedContentForPrincipal: IDL.Func([IDL.Principal, IDL.Opt(IDL.Text), IDL.Opt(IDL.Text)], [IDL.Bool], []),

    // User Profile
    getCallerUserProfile: IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
    getUserProfile: IDL.Func([IDL.Principal], [IDL.Opt(UserProfile)], ['query']),
    saveCallerUserProfile: IDL.Func([UserProfile], [], []),

    // Authorization
    getCallerUserRole: IDL.Func([], [UserRole], ['query']),
    isCallerAdmin: IDL.Func([], [IDL.Bool], ['query']),
    assignCallerUserRole: IDL.Func([IDL.Principal, UserRole], [], []),
  });
};
