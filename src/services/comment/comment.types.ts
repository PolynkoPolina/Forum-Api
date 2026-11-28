import type { Comment } from "../../domain/comment/entity";
import type { CreateCommentData } from "../../domain/comment/repository";

export interface CommentService {
	getCommentsByPostId(postId: number): Promise<Comment[]>;
	create(data: CreateCommentData): Promise<Comment>;
	deleteById(commentId: number, authorId: number): void;
}
