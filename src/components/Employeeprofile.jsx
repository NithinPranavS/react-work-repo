import React from "react";

function EmployeeProfile() {
  const name = "Nithin";
  const employeeId = "WIPRO337";
  const department = "Global IT";

  return (
    <div className="card">
      <h2>Employee Profile</h2>

      <p>Name: {name}</p>
      <p>Employee ID: {employeeId}</p>
      <p>Department: {department}</p>
    </div>
  );
}

export default EmployeeProfile;