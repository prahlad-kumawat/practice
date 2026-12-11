import { useState } from "react";
function StudentForm() {
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState();

  function handleChange(e) {
    const target = e.target;
    const name = target.name;
    const value = target.value;
    setformdata((values) => ({ ...values, [name]: value }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    
    if (!formdata.name.trim() || !formdata.email.trim()) {
      setError("Name and Email are required!");
      setSubmitted(false);
      return;
    }

    setError("");
    setSubmitted(true);

    alert("Registration Successful!");
  }

  function handleReset() {
    setformdata({
      name: "",
      email: "",
      course: "",
    });
    setError("");
    setSubmitted(false);
  }

  return (
    <>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formdata.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formdata.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Course</label>
          <input
            type="text"
            name="course"
            value={formdata.course}
            onChange={handleChange}
          />
        </div>
        <div>
          <input type="submit" value="Submit"/>
               </div>
      </form>
      <button onClick={handleReset}>Clear All</button>
      {submitted && (
        <>
          <h3>Registration Successful!</h3>
          <h4>Student Details</h4>
          <p>Name: {formdata.name}</p>
          <p>Email: {formdata.email}</p>
          <p>Course: {formdata.course}</p>
        </>
      )}
    </>
  );
}
export default StudentForm;
