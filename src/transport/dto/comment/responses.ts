import type { User } from "../../../domain/user/entity";
import type { PublicUser } from "../../../domain/user/repository";

export interface CommentResponse {
    id: number;
    content: string;
    postId: number;
    authorId: number;
    author?: PublicUser;
    createdAt: Date
}