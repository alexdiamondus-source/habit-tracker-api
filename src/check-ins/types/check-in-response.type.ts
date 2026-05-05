// Response DTO kept separate from the Sequelize model to avoid leaking ORM metadata.
export interface CheckInResponse {
  id: number;
  habitId: number;
  date: string;
  note: string | null;
  createdAt: string;
}
