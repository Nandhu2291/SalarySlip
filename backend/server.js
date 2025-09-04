import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import employeeRoutes from "./routes/employees.js";
import payslipRoutes from "./routes/payslips.js";
import pool from "./db.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// ✅ Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/payslips", payslipRoutes);

// ✅ Function to create tables if they don’t exist
const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        designation VARCHAR(100),
        department VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS salary_components (
        id SERIAL PRIMARY KEY,
        employee_id INT REFERENCES employees(id) ON DELETE CASCADE,
        basic NUMERIC(10,2) NOT NULL,       -- prorated basic
        hra NUMERIC(10,2) NOT NULL,         -- prorated hra
        allowances NUMERIC(10,2) DEFAULT 0, -- prorated allowances
        deductions NUMERIC(10,2) DEFAULT 0,
        month_year DATE NOT NULL,
        working_days INT DEFAULT 0,         -- ✅ new column
        net_salary NUMERIC(10,2) DEFAULT 0, -- ✅ new column
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);


    console.log("✅ Tables checked/created successfully");
  } catch (err) {
    console.error("❌ Error creating tables:", err.message);
  }
};

// ✅ Start server after DB is initialized
app.listen(PORT, async () => {
  try {
    await pool.query("SELECT NOW()"); // test connection
    console.log("✅ Connected to PostgreSQL");
    await initDB(); // create tables automatically
  } catch (err) {
    console.error("❌ Database connection error", err);
  }
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
