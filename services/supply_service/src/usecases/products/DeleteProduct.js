export class DeleteProduct
{
    /**
     * @param {{ repo: { delete(id:number): Promise<boolean> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ id:number }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ id })
    {
        const ok = await this.repo.delete(Number(id));

        if (!ok)
        {
            const err = new Error("not found");
            err.code = "NOT_FOUND";
            throw err;
        }

        return { id: Number(id) };
    }
}
