export class CreateDelivery
{
    /**
     * @param {{ repo: { create(data:{ idSupplier:number, idProduct:number, quantity:number, date?:Date|string }): Promise<{ id:number }> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ idSupplier:number, idProduct:number, quantity:number, date?:string|Date }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ idSupplier, idProduct, quantity, date = undefined })
    {
        if (!idSupplier || !idProduct || quantity == null)
        {
            const err = new Error("idSupplier, idProduct and quantity are required");
            err.code = "INVALID_INPUT";
            throw err;
        }

        if (Number(quantity) <= 0)
        {
            const err = new Error("quantity must be greater than 0");
            err.code = "INVALID_INPUT";
            throw err;
        }

        const { id } = await this.repo.create(
        {
            idSupplier: Number(idSupplier),
            idProduct: Number(idProduct),
            quantity: Number(quantity),
            date
        });

        return { id };
    }
}
