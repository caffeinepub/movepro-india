import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface QuoteRequest {
    id: bigint;
    parentsNames: string;
    email: string;
    message: string;
    address: string;
    childName: string;
    telephone: string;
    preferredHours: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    getQuoteRequest(id: bigint): Promise<QuoteRequest | null>;
    getQuoteRequests(): Promise<Array<QuoteRequest>>;
    isCallerAdmin(): Promise<boolean>;
    requestQuote(childName: string, parentsNames: string, address: string, preferredHours: string, telephone: string, email: string, message: string): Promise<bigint>;
}
