export class CreateProduct
{
    /**
     * @param {{ repo: { create(data:{ name:string, sku?:string|null, idSupplier?:number|null }):Promise<{id:number}> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ name:string, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ name, sku = null, idSupplier = null })
    {
        if (!name)
        {
            const err = new Error("name is required");
            err.code = "INVALID_INPUT";
            throw err;
        }

        const { id } = await this.repo.create({ name, sku, idSupplier });
        return { id };
    }
}
