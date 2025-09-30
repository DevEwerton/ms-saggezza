import { MySqlSupplierRepository } from "../infra/repositories/MySqlSupplierRepository.js";
import { CreateSupplier } from "../usecases/suppliers/CreateSupplier.js";
import { ListSuppliers } from "../usecases/suppliers/ListSuppliers.js";
import { GetSupplier } from "../usecases/suppliers/GetSupplier.js";
import { UpdateSupplier } from "../usecases/suppliers/UpdateSupplier.js";
import { DeleteSupplier } from "../usecases/suppliers/DeleteSupplier.js";
import { pool } from "../db.js";

const repo = new MySqlSupplierRepository();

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

function conflict(res, m)
{
    return res.status(409).json({ message: "conflict", error: m });
}

function serverError(res, e)
{
    return res.status(500).json({ message: "error", error: String(e) });
}

export async function createSupplier(req, res)
{
    try
    {
        const { name, cnpj } = req.body || {};
        const usecase = new CreateSupplier({ repo });
        const { id } = await usecase.execute({ name, cnpj });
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

export async function listSuppliers(_req, res)
{
    try
    {
        const usecase = new ListSuppliers({ repo });
        const rows = await usecase.execute();
        return ok(res, rows);
    }
    catch (e)
    {
        return serverError(res, e);
    }
}

export async function getSupplier(req, res)
{
    try
    {
        const usecase = new GetSupplier({ repo });
        const item = await usecase.execute({ id: Number(req.params.id) });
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

export async function updateSupplier(req, res)
{
    try
    {
        const usecase = new UpdateSupplier({ repo });
        const { id } = await usecase.execute(
        {
            id: Number(req.params.id),
            name: req.body?.name,
            cnpj: req.body?.cnpj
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

export async function deleteSupplier(req, res)
{
    try
    {
        const force = String(req.query.force || "").toLowerCase() === "true";

        const removeDeliveries = async (supplierId) =>
        {
            await pool.query("DELETE FROM TB_DELIVERIES WHERE DLV_ID_SUPPLIER = ?", [supplierId]);
        };

        const usecase = new DeleteSupplier({ repo, removeDeliveries });
        const { id } = await usecase.execute({ id: Number(req.params.id), force });
        return ok(res, { id });
    }
    catch (e)
    {
        if (e.code === "NOT_FOUND")
        {
            return notFound(res);
        }

        if (e.code === "CONFLICT")
        {
            return conflict(res, e.message);
        }

        return serverError(res, e);
    }
}
