import React, { useState } from "react";

function GeneratePayslip() {
  const [employeeId, setEmployeeId] = useState("");
  const [month, setMonth] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/payslips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee_id: employeeId, month }),
    });
    alert("Payslip generated!");
    setEmployeeId("");
    setMonth("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Generate Payslip</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        required
      />
      <input
        type="month"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        required
      />
      <button type="submit">Generate</button>
    </form>
  );
}

export default GeneratePayslip;
