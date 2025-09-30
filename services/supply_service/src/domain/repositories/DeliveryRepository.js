export class DeliveryRepository
{
    /**
     * @param {{ idSupplier?:number, idProduct?:number, from?:Date|string, to?:Date|string }=} filter
     * @returns {Promise<Array<any>>}
     */
    async findAll(filter = {})
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {{ idSupplier:number, idProduct:number, quantity:number, date?:Date|string }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ idSupplier, idProduct, quantity, date })
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {number} supplierId
     * @returns {Promise<void>}
     */
    async deleteBySupplier(supplierId)
    {
        throw new Error("Not implemented");
    }
}
