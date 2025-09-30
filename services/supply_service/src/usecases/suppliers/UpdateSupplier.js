export class UpdateSupplier
{
    /**
     * @param {{ repo: { update(id:number, data:{ name?:string|null, cnpj?:string|null }): Promise<boolean> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    /**
     * @param {{ id:number, name?:string|null, cnpj?:string|null }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ id, name = undefined, cnpj = undefined })
    {
        const ok = await this.repo.update(Number(id), { name, cnpj });

        if (!ok)
        {
            const err = new Error("not found");
            err.code = "NOT_FOUND";
            throw err;
        }

        return { id: Number(id) };
    }
}
