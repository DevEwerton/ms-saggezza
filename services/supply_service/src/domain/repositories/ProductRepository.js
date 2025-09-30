export class ProductRepository
{
    /**
     * @param {{ idSupplier?: number }=} filter
     * @returns {Promise<Array<{ PRD_ID:number, PRD_NAME:string, PRD_SKU:string|null, PRD_ID_SUPPLIER:number|null }>>}
     */
    async findAll(filter = {})
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} id
     * @returns {Promise<{ PRD_ID:number, PRD_NAME:string, PRD_SKU:string|null, PRD_ID_SUPPLIER:number|null } | null>}
     */
    async findById(id)
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {{ name:string, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ name, sku, idSupplier })
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} id
     * @param {{ name?:string|null, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<boolean>}
     */
    async update(id, { name, sku, idSupplier })
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} id
     * @returns {Promise<boolean>}
     */
    async delete(id)
    {
        throw new Error("Not implemented");
    }
}
