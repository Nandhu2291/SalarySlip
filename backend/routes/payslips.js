import express from "express";
import pool from "../db.js";

const router = express.Router();

// ✅ Add salary entry for employee (monthly)
router.post("/", async (req, res) => {
  try {
    const { employee_id, basic, hra, allowances, deductions, month, working_days } = req.body;

    // 🔹 calculate days in month
    const daysInMonth = new Date(month.split("-")[0], month.split("-")[1], 0).getDate();

    // 🔹 prorated values
    const proratedBasic = (basic / daysInMonth) * working_days;
    const proratedHRA = (hra / daysInMonth) * working_days;
    const proratedAllowances = (allowances / daysInMonth) * working_days;

    const netSalary = proratedBasic + proratedHRA + proratedAllowances - deductions;

    await pool.query(
      `INSERT INTO salary_components(employee_id,basic,hra,allowances,deductions,month_year,working_days,net_salary)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        employee_id,
        basic,
        proratedHRA,
        proratedAllowances,
        deductions,
        `${month}-01`,
        working_days,
        proratedBasic
      ]
    );

    res.json({ success: true, proratedBasic });
  } catch (err) {
    console.error("❌ Error creating payslip:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ✅ Get all payslips (list)
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        s.id AS salary_id, 
        e.id AS employee_id, 
        e.name, 
        e.designation,
        TO_CHAR(s.month_year, 'YYYY-MM') AS month,
        s.basic,             -- monthly base (entered)
        s.hra, 
        s.allowances, 
        s.deductions,
        s.working_days,
        s.net_salary         -- already stored as prorated net
      FROM employees e
      JOIN salary_components s 
        ON e.id = s.employee_id
      ORDER BY s.month_year DESC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ✅ Get single employee payslip by month
router.get("/:employeeId/:month", async (req, res) => {
  try {
    const { employeeId, month } = req.params;

    const result = await pool.query(
      `SELECT e.id, e.name, e.designation, e.department,
              TO_CHAR(s.month_year, 'YYYY-MM') as month,
              s.basic, s.hra, s.allowances, s.deductions, s.working_days, s.net_salary
       FROM employees e
       JOIN salary_components s ON e.id = s.employee_id
       WHERE e.id = $1 AND TO_CHAR(s.month_year, 'YYYY-MM') = $2`,
      [employeeId, month]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Payslip not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error fetching payslip:", err.message);
    res.status(500).json({ error: err.message });
  }
});



export default router;
