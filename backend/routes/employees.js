import express from "express";
import pool from "../db.js";

const router = express.Router();

// ✅ Create employee
router.post("/", async (req, res) => {
  try {
    const { name, email, designation, department } = req.body;

    const result = await pool.query(
      "INSERT INTO employees (name, email, designation, department) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, designation, department]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error inserting employee:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all employees
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching employees:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update an employee
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, designation, department } = req.body;

    const result = await pool.query(
      `UPDATE employees
       SET name=$1, email=$2, designation=$3, department=$4
       WHERE id=$5 RETURNING *`,
      [name, email, designation, department, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error updating employee:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete an employee
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM employees WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting employee:", err.message);
    res.status(500).json({ error: err.message });
  }
});


export default router;
