import React from "react";

function CurrentProjects() {
  const projects = [
    "Advanced Threat Protection (Wipro Security Operations)",
    "Legacy Mainframe Optimization (Financial Services Client)",
    "AI/ML for Predictive Maintenance (Industrial Client)",
    "Data Privacy Compliance Audit",
  ];

  return (
    <div className="card">
      <h2>Current Projects</h2>

      <ul>
        {projects.map((project, index) => (
          <li key={index}>{project}</li>
        ))}
      </ul>
    </div>
  );
}

export default CurrentProjects;