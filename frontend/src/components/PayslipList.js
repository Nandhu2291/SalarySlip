import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Button } from "@mui/material";

const API = "http://localhost:5000/api";

export default function PayslipList() {
  const [payslips, setPayslips] = useState([]);

  useEffect(() => {
    axios.get(`${API}/payslips`).then(res => setPayslips(res.data));
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>Payslips</Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Employee</TableCell>
              <TableCell>Designation</TableCell>
              <TableCell>Month</TableCell>
              <TableCell>Net Salary</TableCell>
              <TableCell>Preview</TableCell>
            </TableRow>
          </TableHead>
<TableBody>
  {payslips.map(p => (
    <TableRow key={`${p.employee_id}-${p.month}`}>
      <TableCell>{p.salary_id}</TableCell>
      <TableCell>{p.name}</TableCell>
      <TableCell>{p.designation}</TableCell>
      <TableCell>{p.month}</TableCell>
      <TableCell>{p.net_salary}</TableCell>
      <TableCell>
        <Button component={Link} to={`/payslips/${p.employee_id}/${p.month}`} variant="outlined">
          View
        </Button>
      </TableCell>
    </TableRow>
  ))}
</TableBody>

        </Table>
      </TableContainer>
    </Paper>
  );
}
