export class LoginUser
{
    /**
     * @param {{
     *  userRepo: { findByEmail(email:string): Promise<{ id:number, passwordHash:string, role:string, status:number } | null> },
     *  comparer: { compare(plain:string, hash:string): Promise<boolean> },
     *  jwt: { sign(payload:any, secret:string, opts?:any): string },
     *  jwtSecret: string
     * }}
     */
    constructor({ userRepo, comparer, jwt, jwtSecret })
    {
        this.userRepo = userRepo;
        this.comparer = comparer;
        this.jwt = jwt;
        this.jwtSecret = jwtSecret;
    }

    /**
     * @param {{ email: string, password: string }}
     * @returns {Promise<{ accessToken: string }>}
     */
    async execute({ email, password })
    {
        if (!email || !password)
        {
            throw new Error("email and password are required");
        }

        const user = await this.userRepo.findByEmail(email);

        if (!user || user.status !== 1)
        {
            const err = new Error("invalid credentials");
            err.code = "INVALID_CREDENTIALS";
            throw err;
        }

        const ok = await this.comparer.compare(password, user.passwordHash);

        if (!ok)
        {
            const err = new Error("invalid credentials");
            err.code = "INVALID_CREDENTIALS";
            throw err;
        }

        const accessToken = this.jwt.sign(
            { sub: user.id, role: user.role },
            this.jwtSecret,
            { expiresIn: "1h" }
        );

        return { accessToken };
    }
}
