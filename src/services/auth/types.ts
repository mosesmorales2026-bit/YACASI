import { LearnerProfile } from "../../domain/product";
export interface AuthSession { accessToken: string; refreshToken?: string; expiresAt?: number; learner: LearnerProfile; }
export interface AuthCredentials { email: string; password: string; }
export interface AuthProvider {
  signUp(credentials: AuthCredentials, profile: Pick<LearnerProfile, "displayName" | "nativeLanguage" | "learningLanguage">): Promise<AuthSession>;
  signIn(credentials: AuthCredentials): Promise<AuthSession>;
  signOut(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
  resetPassword(email: string): Promise<void>;
}
