import pkg from "pg";
const { Pool } = pkg;

// Adjust with your PostgreSQL credentials
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "salaryslip",
  password: "root",   // 👈 change if you set a different password
  port: 5432,
});

export default pool;
