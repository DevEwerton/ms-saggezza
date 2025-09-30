import bcrypt from "bcryptjs";
import jwtLib from "jsonwebtoken";
import { MySqlUserRepository } from "../infra/repositories/MySqlUserRepository.js";
import { RegisterUser } from "../usecases/RegisterUser.js";
import { LoginUser } from "../usecases/LoginUser.js";

const userRepo = new MySqlUserRepository();

function ok(res, data)
{
    return res.status(200).json({ message: "success", data });
}

function created(res, data)
{
    return res.status(201).json({ message: "created", data });
}

function badRequest(res, m)
{
    return res.status(400).json({ message: m || "invalid request" });
}

function serverError(res, e)
{
    return res.status(500).json({ message: "error", error: String(e) });
}

export async function register(req, res)
{
    try
    {
        const registerUser = new RegisterUser(
        {
            userRepo,
            hasher:
            {
                hash: (pwd, rounds) => bcrypt.hash(pwd, rounds)
            }
        });

        const { email, password, role } = req.body || {};
        const result = await registerUser.execute({ email, password, role });
        return created(res, { id: result.id });
    }
    catch (e)
    {
        if (e.code === "EMAIL_IN_USE" || /e-mail já cadastrado/i.test(e.message))
        {
            return badRequest(res, "email already registered");
        }

        if (/e-mail e senha são obrigatórios/i.test(e.message))
        {
            return badRequest(res, "email and password are required");
        }

        return serverError(res, e);
    }
}

export async function login(req, res)
{
    try
    {
        const loginUser = new LoginUser(
        {
            userRepo,
            comparer:
            {
                compare: (plain, hash) => bcrypt.compare(plain, hash)
            },
            jwt: jwtLib,
            jwtSecret: process.env.JWT_SECRET || "super-secret"
        });

        const { email, password } = req.body || {};
        const { accessToken } = await loginUser.execute({ email, password });
        return ok(res, { accessToken });
    }
    catch (e)
    {
        if (e.code === "INVALID_CREDENTIALS" || /inválidas|obrigatórios/i.test(e.message))
        {
            return badRequest(res, "invalid credentials");
        }

        return serverError(res, e);
    }
}
