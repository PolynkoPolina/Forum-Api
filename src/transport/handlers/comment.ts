import type { Request, Response } from "express";
import type { CommentResponse } from "../dto/comment/responses";
import type { CommentService } from "../../services/comment/comment.types";
import type { ErrorData } from "../dto/errrors/error";
import type { CommentRequest } from "../dto/comment/requests";

export interface CommentHandler {
	getByPostId(
		req: Request<{ postId: string }>,
		res: Response<CommentResponse[] | ErrorData>,
	): void;
	createComment(
		req: Request<{ postId: string }, {}, CommentRequest>,
		res: Response<CommentResponse | ErrorData>,
	): void;
	deleteComment(
		req: Request<{ commentId: string }>,
		res: Response<ErrorData>,
	): void;
}

export function createCommentHandler(
	commentService: CommentService,
): CommentHandler {
	return {
		async getByPostId(req, res) {
			const postId = Number(req.params.postId);
			if (postId < 0 || !Number.isInteger(postId)) {
				return res.status(400).json({
					message: "Wrong id"
				});
			}
			const result = await commentService.getCommentsByPostId(postId);
			return res.status(200).json(result);
		},
		async createComment(req, res) {
			const postId = Number(req.params.postId);
			if (postId <= 0 || !Number.isInteger(postId)) {
				return res.status(400).json({
					message: "Wrong post id"
				});
			}

			const { content } = req.body;
			if (typeof content !== "string") {
				return res.status(400).json({
					message: "Comment must be a string"
				});
			}

			try {
				const result = await commentService.create({
					content: content.trim(),
					postId,
					authorId: res.locals.userId,
				});
				return res.status(201).json(result);
			} catch (error) {
				console.log(error);
				return res.status(500).json({
					message: "Internal server error"
				});
			}
		},
		async deleteComment(req, res) {
			const commentId = Number(req.params.commentId);
			if (commentId <= 0 || !Number.isInteger(commentId)) {
				return res.status(400).json({
					message: "Wrong comment id"
				});
			}

            try {
                await commentService.deleteById(commentId, res.locals.userId)
                return res.status(204)
            } catch (error) {
                if (error instanceof Error && error.message === "COMMENT_NOT_FOUND") {
                    return res.status(404).json({
                        message: "This comment doesn't exist"
                    });
                }
                if (error instanceof Error && error.message === "YOU_MUST_BE_AN_AUTHOR") {
                   return res.status(403).json({
                        message: "You are not author"
                    }); 
                }
                console.log(error);
                return res.status(500).json({
					message: "Internal server error"
                })
            } 
		},
	};
}
