import { isStructuredError } from "@prisma/orm-postgres/utils";
import type { CommentRepository } from "../domain/comment/repository";
import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { Contract } from "../prisma/contract.js";

export function createCommentRepository(
	db: PostgresClient<Contract>,
): CommentRepository {
	return {
		async getByPostId(postId) {
			return await db.orm.public.Comment.where({ postId: postId })
				.include("author")
				.all();
		},
		async create(data) {
			try {
				const comment = await db.orm.public.Comment.create({
					content: data.content,
					authorId: data.authorId,
					post: (post) => post.connect({ id: data.postId }),
					author: (author) => author.connect({ id: data.authorId }),
				});

				const newComment = await db.orm.public.Comment.where({ id: comment.id })
					.include("author")
					.first();

				if (!newComment) return null;
				return newComment;
			} catch (error) {
				if (error instanceof Error && "sqlState" in error) {
					if (error.sqlState === "23505") {
						throw new Error("COMMENT_ALREADY_EXISTS");
					}
					if (
						isStructuredError(error) &&
						error.code === "ORM.RELATION_ROW_MISSING"
					) {
						throw new Error("AUTHOR_NOT_FOUND");
					}
				}

				throw error;
			}
		},
		async deleteById(commentId, authorId) {
			const comment = await db.orm.public.Comment.where({
				id: commentId,
				authorId: authorId,
			}).delete();
			
			if (!comment) {
				throw new Error("COMMENT_NOT_FOUND");
			}
		},
	};
}
