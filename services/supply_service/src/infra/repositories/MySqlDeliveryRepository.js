import { pool } from "../../db.js";
import { DeliveryRepository } from "../../domain/repositories/DeliveryRepository.js";

export class MySqlDeliveryRepository extends DeliveryRepository
{
    /**
     * @param {{ idSupplier?:number, idProduct?:number, from?:Date|string, to?:Date|string }=} filter
     * @returns {Promise<Array<any>>}
     */
    async findAll(filter = {})
    {
        const where = [];
        const params = [];

        if (filter.idSupplier !== undefined)
        {
            where.push("d.DLV_ID_SUPPLIER = ?");
            params.push(Number(filter.idSupplier));
        }

        if (filter.idProduct !== undefined)
        {
            where.push("d.DLV_ID_PRODUCT = ?");
            params.push(Number(filter.idProduct));
        }

        if (filter.from !== undefined)
        {
            where.push("d.DLV_DATE >= ?");
            params.push(new Date(filter.from));
        }

        if (filter.to !== undefined)
        {
            where.push("d.DLV_DATE <= ?");
            params.push(new Date(filter.to));
        }

        const clause = where.length ? "WHERE " + where.join(" AND ") : "";

        const [rows] = await pool.query(
            `SELECT d.DLV_ID,
                    d.DLV_ID_SUPPLIER, s.SUP_NAME,
                    d.DLV_ID_PRODUCT, p.PRD_NAME,
                    d.DLV_QUANTITY,
                    d.DLV_DATE
               FROM TB_DELIVERIES d
               JOIN TB_SUPPLIERS s ON s.SUP_ID = d.DLV_ID_SUPPLIER
               JOIN TB_PRODUCTS p ON p.PRD_ID = d.DLV_ID_PRODUCT
             ${clause}
             ORDER BY d.DLV_DATE DESC`,
            params
        );

        return rows;
    }

    /**
     * @param {{ idSupplier:number, idProduct:number, quantity:number, date?:Date|string }}
     * @returns {Promise<{ id:number }>}
     */
    async create({ idSupplier, idProduct, quantity, date = new Date() })
    {
        const [r] = await pool.query(
            `INSERT INTO TB_DELIVERIES (DLV_ID_SUPPLIER, DLV_ID_PRODUCT, DLV_QUANTITY, DLV_DATE)
             VALUES (?, ?, ?, ?)`,
            [Number(idSupplier), Number(idProduct), Number(quantity), date]
        );

        return { id: r.insertId };
    }

    /**
     * @param {number} supplierId
     * @returns {Promise<void>}
     */
    async deleteBySupplier(supplierId)
    {
        await pool.query(
            "DELETE FROM TB_DELIVERIES WHERE DLV_ID_SUPPLIER = ?",
            [Number(supplierId)]
        );
    }
}
