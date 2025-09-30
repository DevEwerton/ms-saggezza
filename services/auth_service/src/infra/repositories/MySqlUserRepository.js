import { pool } from "../../db.js";
import { UserRepository } from "../../domain/repositories/UserRepository.js";

export class MySqlUserRepository extends UserRepository
{
    /**
     * @param {string} email
     * @returns {Promise<{ id:number, email:string, passwordHash:string, role:string, status:number }|null>}
     */
    async findByEmail(email)
    {
        const [rows] = await pool.query(
            "SELECT USR_ID, USR_MAIL, USR_PASSWORD, USR_ROLE, USR_STATUS FROM TB_USERS WHERE USR_MAIL = ? LIMIT 1",
            [email]
        );

        if (!rows.length)
        {
            return null;
        }

        const u = rows[0];
        return {
            id: u.USR_ID,
            email: u.USR_MAIL,
            passwordHash: u.USR_PASSWORD,
            role: u.USR_ROLE,
            status: u.USR_STATUS
        };
    }

    /**
     * @param {{ email:string, passwordHash:string, role:string }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ email, passwordHash, role })
    {
        const [r] = await pool.query(
            `INSERT INTO TB_USERS (USR_MAIL, USR_PASSWORD, USR_ROLE, USR_STATUS)
             VALUES (?, ?, ?, 1)`,
            [email, passwordHash, role]
        );

        return { id: r.insertId };
    }
}
