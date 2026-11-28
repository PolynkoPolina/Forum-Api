import type { Config } from "../config";
import { createTokenService } from "../lib/jwt";
import type { Database } from "../prisma/db";
import { createCommentRepository } from "../repositories/comment";
import { createCommentService } from "../services/comment/comment";
import { createCommentHandler } from "../transport/handlers/comment";
import { createRequireAuth } from "../transport/middlewares/requireAuth";
import { createCommentRouter } from "../transport/routers/comment";

export function createCommentModule(db:Database, config: Config){
    const tokens = createTokenService(config.jwt)
    const repository = createCommentRepository(db)
    const service = createCommentService(repository)
    const requireAuth = createRequireAuth(tokens)
    return createCommentRouter(createCommentHandler(service), requireAuth);
}