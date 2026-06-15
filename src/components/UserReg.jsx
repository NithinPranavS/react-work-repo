import React, { useState } from "react";

function UserReg() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
  });
  const handleChange = (e) => {
    setUser({...user,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful!");
    console.log(user);
  };
  return (
    <div>
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br/>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            required/>
        </div>
        <br/>
        <div>
          <label>Email:</label>
          <br/>
          <input type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            required/>
        </div>
        <br/>
        <div>
          <label>Password:</label>
          <br/>
          <input type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            required/>
        </div>
        <br />
        <div>
          <label>Date of Birth:</label>
          <br/>
          <input type="date"
            name="dob"
            value={user.dob}
            onChange={handleChange}
            required/>
        </div>
        <br/>
        <button type="submit">Register</button>
      </form>
      <hr />
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>DOB:</strong> {user.dob}</p>
    </div>
  );
}
export default UserReg;