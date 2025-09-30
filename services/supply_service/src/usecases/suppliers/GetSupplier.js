export class GetSupplier
{
    /**
     * @param {{ repo: { findById(id:number): Promise<any|null> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ id: number }}
     */
    async execute({ id })
    {
        const item = await this.repo.findById(Number(id));

        if (!item)
        {
            const err = new Error("not found");
            err.code = "NOT_FOUND";
            throw err;
        }

        return item;
    }
}
