import React, { useState, useEffect } from "react";
import axios from "axios";
import { TextField, Button, Box, Paper, Typography, MenuItem } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const API = "http://localhost:5000/api";

export default function SalaryForm() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee_id: "",
    basic: "",
    hra: "",
    allowances: "",
    deductions: "",
    month: "",
    working_days: ""
  });

  useEffect(() => {
    axios.get(`${API}/employees`).then(res => setEmployees(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/payslips`, form);
      alert("✅ Salary added!");
      setForm({
        employee_id: "",
        basic: "",
        hra: "",
        allowances: "",
        deductions: "",
        month: "",
        working_days: ""
      });
    } catch (err) {
      alert("❌ Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Add Salary
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
        <TextField
          select
          label="Employee"
          value={form.employee_id}
          onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
          required
        >
          {employees.map((emp) => (
            <MenuItem key={emp.id} value={emp.id}>
              {emp.name} ({emp.designation})
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Basic (Monthly)"
          type="number"
          value={form.basic}
          onChange={(e) => setForm({ ...form, basic: e.target.value })}
          required
        />
        <TextField
          label="HRA (Monthly)"
          type="number"
          value={form.hra}
          onChange={(e) => setForm({ ...form, hra: e.target.value })}
          required
        />
        <TextField
          label="Allowances (Monthly)"
          type="number"
          value={form.allowances}
          onChange={(e) => setForm({ ...form, allowances: e.target.value })}
        />
        <TextField
          label="Deductions"
          type="number"
          value={form.deductions}
          onChange={(e) => setForm({ ...form, deductions: e.target.value })}
        />

        {/* ✅ New field for Working Days */}
        <TextField
          label="Working Days"
          type="number"
          value={form.working_days}
          onChange={(e) => setForm({ ...form, working_days: e.target.value })}
          required
        />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            views={["year", "month"]}
            label="Month (YYYY-MM)"
            value={form.month ? dayjs(form.month) : null}
            onChange={(newValue) => {
              if (newValue) {
                setForm({ ...form, month: newValue.format("YYYY-MM") });
              }
            }}
            slotProps={{ textField: { required: true } }}
          />
        </LocalizationProvider>

        <Button type="submit" variant="contained">
          Save Salary
        </Button>
      </Box>
    </Paper>
  );
}
