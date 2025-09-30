export class RegisterUser
{
    /**
     * @param {{
     *  userRepo: { findByEmail(email:string):Promise<any>, create(data:any):Promise<{id:number}> },
     *  hasher: { hash(pwd:string, rounds:number):Promise<string> }
     * }}
     */
    constructor({ userRepo, hasher })
    {
        this.userRepo = userRepo;
        this.hasher = hasher;
    }

    /**
     * @param {{ email: string, password: string, role?: string }}
     * @returns {Promise<{ id: number }>}
     */
    async execute({ email, password, role = "user" })
    {
        if (!email || !password)
        {
            throw new Error("email and password are required");
        }

        const exists = await this.userRepo.findByEmail(email);

        if (exists)
        {
            const err = new Error("email already registered");
            err.code = "EMAIL_IN_USE";
            throw err;
        }

        const passwordHash = await this.hasher.hash(password, 10);
        const { id } = await this.userRepo.create({ email, passwordHash, role });
        return { id };
    }
}
