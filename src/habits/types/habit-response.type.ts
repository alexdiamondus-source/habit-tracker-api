// API response shape for habits; timestamps are serialized before leaving the service layer.
export interface HabitResponse {
  id: number;
  name: string;
  description: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
