export class SupplierRepository
{
    /**
     * @returns {Promise<Array<{ SUP_ID:number, SUP_NAME:string, SUP_CNPJ:string|null }>>}
     */
    async findAll()
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} id
     * @returns {Promise<{ SUP_ID:number, SUP_NAME:string, SUP_CNPJ:string|null } | null>}
     */
    async findById(id)
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {{ name:string, cnpj?:string|null }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ name, cnpj })
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} id
     * @param {{ name?:string|null, cnpj?:string|null }}
     * @returns {Promise<boolean>}
     */
    async update(id, { name, cnpj })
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

    /**
     * Count deliveries linked to a supplier (used in delete rule)
     * @param {number} id
     * @returns {Promise<number>}
     */
    async deliveriesCount(id)
    {
        throw new Error("Not implemented");
    }
}
