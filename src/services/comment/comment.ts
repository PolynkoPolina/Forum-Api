import type { CommentRepository } from "../../domain/comment/repository";
import type { CommentService } from "./comment.types";


export function createCommentService(
	commentRepository: CommentRepository,
): CommentService {
	return {
		async getCommentsByPostId(postId) {
			return await commentRepository.getByPostId(postId);
		},
		async create(data) {
			const content = data.content;

			if (content.length > 500) {
				throw new Error("Comment can`t be longer than 500 symbols");
			}

			if (content.length <= 0) {
				throw new Error("Comment must has at least 1 symbol");
			}

			const comment = await commentRepository.create({
				...data,
				content: content,
			});

			if (!comment) {
				throw new Error("COMMENT_NOT_CREATED");
			}
			return comment;
		},
		async deleteById(commentId, authorId) {
            await commentRepository.deleteById(commentId, authorId);
		},
	};
}
