import { MySqlDeliveryRepository } from "../infra/repositories/MySqlDeliveryRepository.js";
import { CreateDelivery } from "../usecases/deliveries/CreateDelivery.js";
import { ListDeliveries } from "../usecases/deliveries/ListDeliveries.js";

const repo = new MySqlDeliveryRepository();

function ok(res, data)
{
    return res.status(200).json({ message: "success", data });
}

function created(res, data)
{
    return res.status(201).json({ message: "created", data });
}

function badRequest(res, m)
{
    return res.status(400).json({ message: m || "invalid request" });
}

function serverError(res, e)
{
    return res.status(500).json({ message: "error", error: String(e) });
}

export async function createDelivery(req, res)
{
    try
    {
        const uc = new CreateDelivery({ repo });
        const { idSupplier, idProduct, quantity, date } = req.body || {};
        const { id } = await uc.execute({ idSupplier, idProduct, quantity, date });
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

export async function listDeliveries(req, res)
{
    try
    {
        const uc = new ListDeliveries({ repo });
        const rows = await uc.execute(
        {
            idSupplier: req.query?.idSupplier,
            idProduct: req.query?.idProduct,
            from: req.query?.from,
            to: req.query?.to
        });

        return ok(res, rows);
    }
    catch (e)
    {
        return serverError(res, e);
    }
}
