import type { Request, Response } from "express";
import type { CartService } from "../../services/cart/cart.ts";
import type { CartView } from "../../services/cart/cart.types";
import type { AddItemBody, AmmountBody, ItemParams } from "../dto/cart/requests";
import { AppError, UnauthorizedError } from "../../shared/errors";

export interface CartHandler{
    get(req: Request, res: Response<CartView>): Promise<void>
    add(req: Request<{}, {}, AddItemBody>, res: Response<CartView>): Promise<void>
    setAmount(req: Request<ItemParams, {}, AmmountBody>, res: Response<CartView>): Promise<void>
    delete(req: Request<ItemParams>, res: Response<CartView>): Promise<void>
}

function getUserId(res: Response): number {
    const userId = res.locals.userId
    if ( typeof userId !== "number"){
        throw new UnauthorizedError("User")
    }
    return userId
}

function getProductId(params: ItemParams): number {
    const productId = Number(params.productId)
    if ( !Number.isInteger(productId) || productId <= 0 || productId > 2147483647) {
        throw new AppError("Product id must be a positive integer", 400)
    }
    return productId
}

export function createCartHandlers(service: CartService): CartHandler {
    return {
        async get(_req, res) {
            res.json(await service.getCart(getUserId(res)));
        },
        async add(req, res) {
            const productId = req.body?.productId;
            if (!Number.isInteger(productId) || productId <= 0 || productId > 2147483647) {
                throw new AppError("Product id must be a positive integer", 400);
            }
            res.json(await service.add(getUserId(res), productId));
        },
        async setAmount(req, res) {
            const count = req.body?.count;
            if (!Number.isInteger(count) || count <= 0 || count > 2147483647) {
                throw new AppError("Count must be a positive integer", 400);
            }
            const productId = getProductId(req.params);
            res.json(await service.setAmmount(getUserId(res), productId, count));
        },
        async delete(req, res) {
            const productId = getProductId(req.params);
            res.json(await service.remove(getUserId(res), productId));
        }
    };
}
