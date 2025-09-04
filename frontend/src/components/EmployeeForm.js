import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Box, Table, TableHead, TableRow, TableCell, TableBody, IconButton
} from "@mui/material";
import { Add, Edit, Delete } from "@mui/icons-material";
import { Fab } from "@mui/material";



const API = "http://localhost:5000/api";

export default function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", designation: "", department: "" });

  // Fetch employees
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get(`${API}/employees`);
    setEmployees(res.data);
  };

  // Open dialog for Add / Edit
  const handleOpen = (emp = null) => {
    setEditing(emp);
    setForm(emp ? emp : { name: "", email: "", designation: "", department: "" });
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // Save employee (Add / Update)
  const handleSave = async () => {
    try {
      if (editing) {
        // Update
        await axios.put(`${API}/employees/${editing.id}`, form);
      } else {
        // Create
        await axios.post(`${API}/employees`, form);
      }
      fetchEmployees();
      handleClose();
    } catch (err) {
      alert("❌ Error: " + (err.response?.data?.error || err.message));
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    await axios.delete(`${API}/employees/${id}`);
    fetchEmployees();
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Employees</Typography>

{/* Add Employee Floating Button */}
<Fab
  color="primary"
  onClick={() => handleOpen()}
  sx={{
    position: "fixed",      // stick to screen corner
    bottom: 20,             // 20px from bottom
    right: 20,              // 20px from right
  }}
>
  <Add />
</Fab>


      {/* Employees Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Designation</TableCell>
            <TableCell>Department</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => (
            <TableRow key={emp.id}>
              <TableCell>{emp.id}</TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.email}</TableCell>
              <TableCell>{emp.designation}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => handleOpen(emp)}>
                  <Edit />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(emp.id)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Add/Edit Employee Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editing ? "Edit Employee" : "Add Employee"}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "grid", gap: 2, mt: 1, width: 400 }}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <TextField
              label="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <TextField
              label="Designation"
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
            />
            <TextField
              label="Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editing ? "Update" : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}
