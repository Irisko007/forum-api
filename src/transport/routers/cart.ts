import { Router, type RequestHandler } from "express";
import type { CartHandler } from "../handlers/cart";

export function createCartRouter(handlers: CartHandler, requireAuth: RequestHandler) {
    const router = Router();

    router.use(requireAuth);
    router.get("/", handlers.get);
    router.post("/", handlers.add);
    router.patch("/:productId", handlers.setAmount);
    router.delete("/:productId", handlers.delete);

    return router;
}
