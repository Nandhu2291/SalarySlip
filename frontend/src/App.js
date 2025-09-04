import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import EmployeeForm from "./components/EmployeeForm";
import SalaryForm from "./components/SalaryForm";
import PayslipList from "./components/PayslipList";
import PayslipPreview from "./components/PayslipPreview";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

function App() {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Payslip Generator
          </Typography>
          <Button color="inherit" component={Link} to="/employees">Add Employee</Button>
          <Button color="inherit" component={Link} to="/salary">Add Salary</Button>
          <Button color="inherit" component={Link} to="/payslips">View Payslips</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/employees" element={<EmployeeForm />} />
          <Route path="/salary" element={<SalaryForm />} />
          <Route path="/payslips" element={<PayslipList />} />
          <Route path="/payslips/:employeeId/:month" element={<PayslipPreview />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
