import { Router, type RequestHandler } from "express";
import type { PostHandler } from "../handlers/post.js";
import type { CommentHandler } from "../handlers/comment.js";

export function createPostRouter(
	postHandler: PostHandler,
	commentHandler: CommentHandler,
	requireAuth: RequestHandler,
) {
	const router = Router();
	router.get("/:postId/comments", commentHandler.getByPostId);
	router.get("/", postHandler.getAll);
	router.get("/:id", postHandler.getById);
	router.get("/my", requireAuth, postHandler.getByAuthorId);
	router.post("/", postHandler.addPost);
	router.post("/:postId/comments", requireAuth, commentHandler.createComment);
	return router;
}
