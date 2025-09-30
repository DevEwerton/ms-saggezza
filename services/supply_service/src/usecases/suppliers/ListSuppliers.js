export class ListSuppliers
{
    /**
     * @param {{ repo: { findAll(): Promise<any[]> } }} deps
     */
    constructor(deps)
    {
        this.repo = deps.repo;
    }

    async execute()
    {
        return this.repo.findAll();
    }
}
