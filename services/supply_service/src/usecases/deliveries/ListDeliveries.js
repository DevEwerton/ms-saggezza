export class ListDeliveries
{
    /**
     * @param {{ repo: { findAll(filter?: { idSupplier?:number, idProduct?:number, from?:string|Date, to?:string|Date }): Promise<any[]> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ idSupplier?: number, idProduct?: number, from?: string|Date, to?: string|Date }} [params]
     * @returns {Promise<any[]>}
     */
    async execute(params = {})
    {
        const filter = {};

        if (params.idSupplier !== undefined)
        {
            filter.idSupplier = Number(params.idSupplier);
        }

        if (params.idProduct !== undefined)
        {
            filter.idProduct = Number(params.idProduct);
        }

        if (params.from !== undefined)
        {
            filter.from = params.from;
        }

        if (params.to !== undefined)
        {
            filter.to = params.to;
        }

        return this.repo.findAll(filter);
    }
}
