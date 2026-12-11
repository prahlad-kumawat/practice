function StudentInfo() {
  return (
    <>
      <section className="comm-sec">
        <div className="center-wr">
          <h2>Student</h2>
          <form>
            <div className="field-row half">
              <label htmlFor="firstname">First Name</label>
              <input
                type="text"
                id="firstname"
                name="firstname"
                placeholder="First Name"
              />
            </div>
            <div className="field-row half">
              <label htmlFor="lasttname">Last Name</label>
              <input
                type="text"
                id="lasttname"
                name="lasttname"
                placeholder="Last Name"
              />
            </div>
            <div className="field-row half">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                name="email"
                placeholder="Email"
              />
            </div>
            <div className="field-row half">
              <label htmlFor="mobilenumber">Mobile Number</label>
              <input
                type="text"
                id="mobilenumber"
                name="mobilenumber"
                placeholder="Mobile Number"
              />
            </div>
            <div className="field-row">
                <button type="button">Submit</button>
            </div>
          </form>
          <table>
            <thead>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Mobile Number</th>
              <th>Course</th>
            </thead>
            <tbody>
              <td>1</td>
              <td>Virat</td>
              <td>Kohli</td>
              <td>viratkohli@gmail.com</td>
              <td>9098402230</td>
              <td>Java</td>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
export default StudentInfo;
