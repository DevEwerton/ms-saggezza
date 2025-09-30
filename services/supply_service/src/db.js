import mysql from "mysql2/promise";

export const pool = mysql.createPool(
    {
        host: process.env.DB_HOST || "127.0.0.1",
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER || "ms_user",
        password: process.env.DB_PASS || "ms_pass",
        database: process.env.DB_NAME || "ms_saggezza",
        waitForConnections: true,
        connectionLimit: 10
    }
);
