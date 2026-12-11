
import { useState } from "react";

function StudentManagement() {

    const [formdata, setFormdata] = useState({
        name: '',
        email: '',
        course: ''
    });

    const [students, setStudents] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormdata(values => ({
            ...values,
            [name]: value
        }));
    }

    // Add or Update student
    function handleSubmit(e) {
        e.preventDefault();

        if (!formdata.name.trim() || !formdata.email.trim() ||
            !formdata.course.trim()) {
            alert("Please fill all fields!");
            return;
        }

        if (editIndex !== null) {
            const updatedStudents = [...students];
            updatedStudents[editIndex] = formdata;
            setStudents(updatedStudents);
            setEditIndex(null);
        } else {
            setStudents([...students, formdata]);
        }

        setFormdata({
            name: '',
            email: '',
            course: ''
        });
    }

    // Delete student
    function handleDelete(index) {
        setStudents(students.filter((_, i) => i !== index));

        if (editIndex === index) {
            setEditIndex(null);
            setFormdata({ name: '', email: '', course: '' });
        } else if (editIndex !== null && editIndex > index) {
            setEditIndex(editIndex - 1);
        }
    }

    // Edit student
    function handleEdit(index) {
        setFormdata(students[index]);
        setEditIndex(index);
    }

    // Reset form
    function handleReset() {
        setFormdata({
            name: '',
            email: '',
            course: ''
        });
        setEditIndex(null);
    }

    return (
        <div>
            <h2>Student Management System</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input
                        type="text"
                        name="name"
                        value={formdata.name}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        name="email"
                        value={formdata.email}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <div>
                    <label>Course: </label>
                    <input
                        type="text"
                        name="course"
                        value={formdata.course}
                        onChange={handleChange}
                    />
                </div>

                <br />

                <button type="submit">
                    {editIndex !== null ? "Update Student" : "Add Student"}
                </button>

                <button type="button" onClick={handleReset}>
                    Reset
                </button>
            </form>

            <hr />

            <h3>Total Students: {students.length}</h3>

            <h3>Student Details</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length === 0 ? (
                        <tr>
                            <td colSpan="5">
                                No Students Found
                            </td>
                        </tr>
                    ) : (
                        students.map((student, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>

                                <td>
                                    <button
                                        onClick={() => handleEdit(index)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(index)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default StudentManagement;
