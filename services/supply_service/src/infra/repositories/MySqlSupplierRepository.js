import { pool } from "../../db.js";
import { SupplierRepository } from "../../domain/repositories/SupplierRepository.js";

export class MySqlSupplierRepository extends SupplierRepository
{
    /**
     * @returns {Promise<Array<any>>}
     */
    async findAll()
    {
        const [rows] = await pool.query(
            "SELECT SUP_ID, SUP_NAME, SUP_CNPJ FROM TB_SUPPLIERS ORDER BY SUP_NAME ASC"
        );

        return rows;
    }

    /**
     * @param {number} id
     * @returns {Promise<any|null>}
     */
    async findById(id)
    {
        const [rows] = await pool.query(
            "SELECT SUP_ID, SUP_NAME, SUP_CNPJ FROM TB_SUPPLIERS WHERE SUP_ID = ? LIMIT 1",
            [id]
        );

        return rows.length ? rows[0] : null;
    }

    /**
     * @param {{ name:string, cnpj?:string|null }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ name, cnpj })
    {
        const [r] = await pool.query(
            "INSERT INTO TB_SUPPLIERS (SUP_NAME, SUP_CNPJ) VALUES (?, ?)",
            [name, cnpj ?? null]
        );

        return { id: r.insertId };
    }

    /**
     * @param {number} id
     * @param {{ name?:string|null, cnpj?:string|null }}
     * @returns {Promise<boolean>}
     */
    async update(id, { name, cnpj })
    {
        const [r] = await pool.query(
            "UPDATE TB_SUPPLIERS SET SUP_NAME = COALESCE(?, SUP_NAME), SUP_CNPJ = COALESCE(?, SUP_CNPJ) WHERE SUP_ID = ?",
            [name ?? null, cnpj ?? null, id]
        );

        return r.affectedRows > 0;
    }

    /**
     * @param {number} id
     * @returns {Promise<boolean>}
     */
    async delete(id)
    {
        const [r] = await pool.query(
            "DELETE FROM TB_SUPPLIERS WHERE SUP_ID = ?",
            [id]
        );

        return r.affectedRows > 0;
    }

    /**
     * @param {number} id
     * @returns {Promise<number>}
     */
    async deliveriesCount(id)
    {
        const [rows] = await pool.query(
            "SELECT COUNT(*) AS cnt FROM TB_DELIVERIES WHERE DLV_ID_SUPPLIER = ?",
            [id]
        );

        return Number(rows[0]?.cnt || 0);
    }
}
