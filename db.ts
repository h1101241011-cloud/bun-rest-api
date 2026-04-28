import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",   // ganti "mysql" jika pakai Docker Compose
  user: "root",
  password: "root",
  database: "kampus",
  waitForConnections: true,
  connectionLimit: 10,
});