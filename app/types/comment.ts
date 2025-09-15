import { User } from "./user";

export interface Comment {
  commenter: User;
  parentId: string | null;
  score: number;
  id: string;
  createdAt: Date;
  content: string;
  commenterId: string;
}
