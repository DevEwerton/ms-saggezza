export class UserRepository
{
    /**
     * @param {string} email
     * @returns {Promise<any|null>}
     */
    async findByEmail(email)
    {
        throw new Error("Not implemented");
    }

    /**
     * @param {{ email: string, passwordHash: string, role: string }}
     * @returns {Promise<{ id: number }>}
     */
    async create({ email, passwordHash, role })
    {
        throw new Error("Not implemented");
    }
}
