export class UpdateProduct
{
    /**
     * @param {{ repo: { update(id:number, data:{ name?:string|null, sku?:string|null, idSupplier?:number|null }): Promise<boolean> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ id:number, name?:string|null, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ id, name = undefined, sku = undefined, idSupplier = undefined })
    {
        const ok = await this.repo.update(Number(id), { name, sku, idSupplier });

        if (!ok)
        {
            const err = new Error("not found");
            err.code = "NOT_FOUND";
            throw err;
        }

        return { id: Number(id) };
    }
}
