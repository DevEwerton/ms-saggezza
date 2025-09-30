export class ListProducts
{
    /**
     * @param {{ repo: { findAll(filter?:{ idSupplier?:number }): Promise<any[]> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ idSupplier?: number }=} params
     * @returns {Promise<any[]>}
     */
    async execute(params = {})
    {
        const filter = {};

        if (params.idSupplier !== undefined)
        {
            filter.idSupplier = Number(params.idSupplier);
        }

        return this.repo.findAll(filter);
    }
}
