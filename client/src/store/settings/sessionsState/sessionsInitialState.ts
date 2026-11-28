import type { Session } from "../types/sessionTypes";

export interface SessionsState {
  sessions: Session[];
  isLoading: boolean;
  error: string | null;
}

export const sessionsInitialState: SessionsState = {
  sessions: [],
  isLoading: false,
  error: null,
};
