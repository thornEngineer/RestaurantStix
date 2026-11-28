export interface UpdateCurrentUserPayload {
  id: string;

  firstName: string;
  lastName: string;

  displayName?: string;
  phone?: string;
  avatarUrl?: string;
}
