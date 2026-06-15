import React, { useState } from "react";

function OnlineCourseReg() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    phone: "",
    course: "",
    duration: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData,
      [name]: value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <div>
      <h1>Online Course Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", gap: "20px" }}>
          <div style={{ flex: 1 }}>
            <label>First Name:</label>
            <br/>
            <input type="text"
              name="firstName"
              placeholder="Enter Your First Name"
              value={formData.firstName}
              onChange={handleChange}
              required/>
          </div>
          <div style={{ flex: 1 }}>
            <label>Last Name:</label>
            <br/>
            <input type="text"
              name="lastName"
              placeholder="Enter Your Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required/>
          </div>
        </div>
        <br/>
        <label>Email:</label>
        <br/>
        <input type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required/>
        <br/>
        <br/>
        <label>Date of Birth</label>
        <br/>
        <input type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required/>
        <br/>
        <br/>
        <label>Phone/Mobile</label>
        <br/>
        <input type="tel"
          name="phone"
          placeholder="Mobile Number"
          value={formData.phone}
          onChange={handleChange}
          required/>
        <br/>
        <br/>
        <label>Choose the course you want to enroll in</label>
        <br/>
        <select name="course"
          value={formData.course}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
          required
        >
          <option value="">Select</option>
          <option value="ReactJS">ReactJS</option>
          <option value="Java Full Stack">Java Full Stack</option>
          <option value="Python">Python</option>
          <option value="Data Science">Data Science</option>
        </select>
        <br/>
        <br/>
        <label>Preferred Course Duration</label>
        <br/>
        <input type="radio"
          name="duration"
          value="6 Months"
          checked={formData.duration === "6 Months"}
          onChange={handleChange}
          required/>
        {" "}6 Months
        <br/>
        <input type="radio"
          name="duration"
          value="12 Months"
          checked={formData.duration === "12 Months"}
          onChange={handleChange}/>
        {" "}12 Months
        <br/>
        <br/>
        <button type="submit">
          Apply To Enroll
        </button>
      </form>
      {submitted && (
        <div>
  <h2>Entered Details</h2>
  <p>Name: {formData.firstName} {formData.lastName}</p>
  <p>Email: {formData.email}</p>
  <p>DOB: {formData.dob}</p>
  <p>Phone: {formData.phone}</p>
  <p>Course: {formData.course}</p>
  <p>Duration: {formData.duration}</p>
</div>
      )}
    </div>
  );
}
export default OnlineCourseReg;