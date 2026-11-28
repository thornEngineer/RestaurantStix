import { UserRole } from "../generated/prisma";

export interface JwtPayload {
  userId: string;
  role: UserRole;
  sessionId: string;
}
