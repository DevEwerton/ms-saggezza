export class DeleteSupplier
{
    /**
     * @param {{
     *  repo: {
     *    deliveriesCount(id:number):Promise<number>,
     *    delete(id:number):Promise<boolean>
     *  },
     *  removeDeliveries?: (supplierId:number) => Promise<void>
     * }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
        this.removeDeliveries = deps.removeDeliveries || null;
    }

    /**
     * @param {{ id:number, force?:boolean }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ id, force = false })
    {
        const supplierId = Number(id);

        const count = await this.repo.deliveriesCount(supplierId);

        if (count > 0 && !force)
        {
            const err = new Error("there are deliveries linked to this supplier");
            err.code = "CONFLICT";
            throw err;
        }

        if (count > 0 && force && this.removeDeliveries)
        {
            await this.removeDeliveries(supplierId);
        }

        const ok = await this.repo.delete(supplierId);

        if (!ok)
        {
            const err = new Error("not found");
            err.code = "NOT_FOUND";
            throw err;
        }

        return { id: supplierId };
    }
}
