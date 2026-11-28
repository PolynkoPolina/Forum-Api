import type { PublicUser } from "../user/repository";

export interface Comment {
	id: number;
    content: string;
    postId: number;
    authorId: number;
    author: PublicUser;
    createdAt: Date
}
