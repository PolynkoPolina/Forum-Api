import type { Comment } from "./entity";

export interface CreateCommentData {
	content: string;
	postId: number;
    authorId: number
}

export interface CommentRepository {
	getByPostId(postId: number): Promise<Comment[]>;
	create(data: CreateCommentData): Promise<Comment|null>;
	deleteById(commentId: number, authorId: number): void;
}
