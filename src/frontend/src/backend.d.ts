import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface PremiumState {
    personalizedName?: string;
    personalizedMessage?: string;
    isPremium: boolean;
}
export interface LoveNote {
    id: string;
    name?: string;
    message: string;
    timestamp: Time;
}
export interface UserProfile {
    displayName: string;
    premiumState: PremiumState;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkPremiumStatus(): Promise<boolean>;
    createLoveNote(name: string | null, message: string): Promise<void>;
    getAllLoveNotes(): Promise<Array<LoveNote>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPersonalizedContent(): Promise<PremiumState>;
    getPersonalizedContentForPrincipal(user: Principal): Promise<PremiumState>;
    getRecentLoveNotes(): Promise<Array<LoveNote>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isCallerPremiumUser(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setPersonalizedContent(name: string | null, message: string | null): Promise<boolean>;
    setPersonalizedContentForPrincipal(user: Principal, name: string | null, message: string | null): Promise<boolean>;
    upgradeToPremium(): Promise<void>;
}
