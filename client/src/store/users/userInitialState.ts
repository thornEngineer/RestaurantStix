import type { User } from "../../interfaces/User.interface";

export interface UserState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export const userInitialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
};
