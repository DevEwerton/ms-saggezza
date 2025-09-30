import { MySqlProductRepository } from "../infra/repositories/MySqlProductRepository.js";
import { CreateProduct } from "../usecases/products/CreateProduct.js";
import { ListProducts } from "../usecases/products/ListProducts.js";
import { GetProduct } from "../usecases/products/GetProduct.js";
import { UpdateProduct } from "../usecases/products/UpdateProduct.js";
import { DeleteProduct } from "../usecases/products/DeleteProduct.js";

const repo = new MySqlProductRepository();

function ok(res, data)
{
    return res.status(200).json({ message: "success", data });
}

function created(res, data)
{
    return res.status(201).json({ message: "created", data });
}

function notFound(res)
{
    return res.status(404).json({ message: "not found" });
}

function badRequest(res, m)
{
    return res.status(400).json({ message: m || "invalid request" });
}

function serverError(res, e)
{
    return res.status(500).json({ message: "error", error: String(e) });
}

export async function createProduct(req, res)
{
    try
    {
        const uc = new CreateProduct({ repo });
        const { name, sku, idSupplier } = req.body || {};
        const { id } = await uc.execute({ name, sku, idSupplier });
        return created(res, { id });
    }
    catch (e)
    {
        if (e.code === "INVALID_INPUT")
        {
            return badRequest(res, e.message);
        }

        return serverError(res, e);
    }
}

export async function listProducts(req, res)
{
    try
    {
        const uc = new ListProducts({ repo });
        const rows = await uc.execute(
        {
            idSupplier: req.query?.idSupplier !== undefined
                ? Number(req.query.idSupplier)
                : undefined
        });

        return ok(res, rows);
    }
    catch (e)
    {
        return serverError(res, e);
    }
}

export async function getProduct(req, res)
{
    try
    {
        const uc = new GetProduct({ repo });
        const item = await uc.execute({ id: Number(req.params.id) });
        return ok(res, item);
    }
    catch (e)
    {
        if (e.code === "NOT_FOUND")
        {
            return notFound(res);
        }

        return serverError(res, e);
    }
}

export async function updateProduct(req, res)
{
    try
    {
        const uc = new UpdateProduct({ repo });
        const { id } = await uc.execute(
        {
            id: Number(req.params.id),
            name: req.body?.name,
            sku: req.body?.sku,
            idSupplier: req.body?.idSupplier
        });

        return ok(res, { id });
    }
    catch (e)
    {
        if (e.code === "NOT_FOUND")
        {
            return notFound(res);
        }

        return serverError(res, e);
    }
}

export async function deleteProduct(req, res)
{
    try
    {
        const uc = new DeleteProduct({ repo });
        const { id } = await uc.execute({ id: Number(req.params.id) });
        return ok(res, { id });
    }
    catch (e)
    {
        if (e.code === "NOT_FOUND")
        {
            return notFound(res);
        }

        return serverError(res, e);
    }
}
