import type { User } from "../../interfaces/User.interface";

export interface AuthState {
  user: User | null;

  accessToken: string | null;

  refreshToken: string | null;

  isAuthenticated: boolean;

  isLoading: boolean;

  error: string | null;

  requiresTwoFactor: boolean;

  twoFactorToken: string | null;
}

export const authInitialState: AuthState = {
  user: null,

  accessToken: null,

  refreshToken: null,

  isAuthenticated: false,

  isLoading: false,

  error: null,

  requiresTwoFactor: false,

  twoFactorToken: null,
};
