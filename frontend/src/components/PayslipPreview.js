import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";   // 👈 import as function
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function PayslipPreview() {
  const { employeeId, month } = useParams();
  const [payslip, setPayslip] = useState(null);

  useEffect(() => {
    axios.get(`${API}/payslips/${employeeId}/${month}`).then(res => setPayslip(res.data));
  }, [employeeId, month]);

const downloadPdf = () => {
  if (!payslip) return;

  const doc = new jsPDF();

  // Title / Header
  doc.setFontSize(18);
  doc.text("Sai Digital Solutions IT & Tax Solutions", 14, 20);
  doc.setFontSize(14);
  doc.text("Payslip", 14, 30);

  // ✅ Add current Date & Time
  const now = new Date();
  const generatedOn = now.toLocaleString("en-IN", { 
    dateStyle: "medium", 
    timeStyle: "short" 
  });
  doc.setFontSize(10);
  doc.text(`Generated on: ${generatedOn}`, 130, 20); // top-right corner

  // Employee Info
  doc.setFontSize(11);
  doc.text(`Employee: ${payslip.name}`, 14, 45);
  doc.text(`Designation: ${payslip.designation}`, 14, 52);
  doc.text(`Month: ${payslip.month}`, 14, 59);

  // Salary Data
  const gross = (
    parseFloat(payslip.basic) +
    parseFloat(payslip.hra) +
    parseFloat(payslip.allowances)
  ).toFixed(2);

  // Salary Table with highlight on Net Salary
autoTable(doc, {
  startY: 70,
  head: [["Component", "Amount"]],
  body: [
    ["Basic", payslip.basic],
    ["HRA", payslip.hra],
    ["Allowances", payslip.allowances],
    ["Deductions", `-${payslip.deductions}`],
    ["Gross Salary", gross],
    ["Working Days", payslip.working_days],
    [
      { content: "Net Salary", styles: { fontStyle: "bold", fillColor: [0, 128, 0], textColor: [255, 255, 255] } },
      { content: payslip.net_salary, styles: { fontStyle: "bold", fillColor: [0, 128, 0], textColor: [255, 255, 255] } }
    ]
  ],
  theme: "grid",
  headStyles: { fillColor: [41, 128, 185] },
  styles: { fontSize: 11, halign: "right" },
  columnStyles: { 0: { halign: "left" } }
});


// Footer
doc.setFontSize(10);

// Company address
doc.text("No.54, First Floor, J. N. Road, Anakaputhur, Chennai – 600070.", 14, doc.lastAutoTable.finalY + 15);

// Company email just below
doc.text("Email: saidigitalservices22@gmail.com", 14, doc.lastAutoTable.finalY + 22);

  // Save
  doc.save(`Payslip_${payslip.name}_${payslip.month}.pdf`);
};


  if (!payslip) return <p>Loading...</p>;

  return (
<div>
  <h2>Payslip Preview</h2>
  <p><strong>{payslip.name}</strong> ({payslip.designation})</p>
  <p>Month: {payslip.month}</p>
  <p>Working Days: {payslip.working_days}</p>

  <p>Basic (Monthly): {payslip.basic}</p>
  <p>Earned Basic: {payslip.earned_basic}</p>
  <p>HRA: {payslip.hra}</p>
  <p>Allowances: {payslip.allowances}</p>
  <p>Deductions: {payslip.deductions}</p>

  <h3>Net Salary: {payslip.net_salary}</h3>

  <button onClick={downloadPdf}>Download PDF</button>
</div>

  );
}
