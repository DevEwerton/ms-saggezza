export class CreateSupplier
{
    /**
     * @param {{ repo: { create(data:{ name:string, cnpj?:string|null }):Promise<{id:number}> } }}
     */
    constructor({ repo })
    {
        this.repo = repo;
    }

    /**
     * @param {{ name:string, cnpj?:string|null }}
     * @returns {Promise<{ id:number }>}
     */
    async execute({ name, cnpj = null })
    {
        if (!name)
        {
            const err = new Error("name is required");
            err.code = "INVALID_INPUT";
            throw err;
        }

        const { id } = await this.repo.create({ name, cnpj });
        return { id };
    }
}
