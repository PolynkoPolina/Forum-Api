import { Router, type RequestHandler } from "express";
import type { CommentHandler } from "../handlers/comment";

export function createCommentRouter(
	commentHandler: CommentHandler,
	requireAuth: RequestHandler,
) {
	const router = Router();
	router.delete("/:commentId", requireAuth, commentHandler.deleteComment);
	return router;
}
