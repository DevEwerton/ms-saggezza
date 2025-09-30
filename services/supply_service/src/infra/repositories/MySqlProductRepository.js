import { pool } from "../../db.js";
import { ProductRepository } from "../../domain/repositories/ProductRepository.js";

export class MySqlProductRepository extends ProductRepository
{
    /**
     * @param {{ idSupplier?: number }=} filter
     * @returns {Promise<Array<any>>}
     */
    async findAll(filter = {})
    {
        const hasSupplier = Number.isInteger(filter.idSupplier);
        const where = hasSupplier ? "WHERE p.PRD_ID_SUPPLIER = ?" : "";
        const params = hasSupplier ? [Number(filter.idSupplier)] : [];

        const [rows] = await pool.query(
            `SELECT p.PRD_ID,
                    p.PRD_NAME,
                    p.PRD_SKU,
                    p.PRD_ID_SUPPLIER
               FROM TB_PRODUCTS p
               ${where}
               ORDER BY p.PRD_NAME ASC`,
            params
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
            "SELECT PRD_ID, PRD_NAME, PRD_SKU, PRD_ID_SUPPLIER FROM TB_PRODUCTS WHERE PRD_ID = ? LIMIT 1",
            [Number(id)]
        );

        return rows.length ? rows[0] : null;
    }

    /**
     * @param {{ name:string, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ name, sku = null, idSupplier = null })
    {
        const [r] = await pool.query(
            "INSERT INTO TB_PRODUCTS (PRD_NAME, PRD_SKU, PRD_ID_SUPPLIER) VALUES (?, ?, ?)",
            [name, sku, idSupplier]
        );

        return { id: r.insertId };
    }

    /**
     * @param {number} id
     * @param {{ name?:string|null, sku?:string|null, idSupplier?:number|null }}
     * @returns {Promise<boolean>}
     */
    async update(id, { name = undefined, sku = undefined, idSupplier = undefined })
    {
        const [r] = await pool.query(
            `UPDATE TB_PRODUCTS
                SET PRD_NAME = COALESCE(?, PRD_NAME),
                    PRD_SKU = COALESCE(?, PRD_SKU),
                    PRD_ID_SUPPLIER = COALESCE(?, PRD_ID_SUPPLIER)
              WHERE PRD_ID = ?`,
            [name ?? null, sku ?? null, idSupplier ?? null, Number(id)]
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
            "DELETE FROM TB_PRODUCTS WHERE PRD_ID = ?",
            [Number(id)]
        );

        return r.affectedRows > 0;
    }
}
