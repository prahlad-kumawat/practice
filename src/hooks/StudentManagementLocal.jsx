
import { useState, useEffect } from "react";

function StudentManagement() {

    // Get students from localStorage
    const [students, setStudents] = useState(() => {
        const savedStudents = localStorage.getItem("students");

        return savedStudents ? JSON.parse(savedStudents) : [];
    });

    const [formdata, setFormdata] = useState({
        name: '',
        email: '',
        course: ''
    });

    const [editIndex, setEditIndex] = useState(null);

    // Search, Filter and Sort states
    const [search, setSearch] = useState("");
    const [selectedCourse, setSelectedCourse] = useState("All");
    const [sortOrder, setSortOrder] = useState("az");

    // Save students to localStorage
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);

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

        if (
            !formdata.name.trim() ||
            !formdata.email.trim() ||
            !formdata.course.trim()
        ) {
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

            setFormdata({
                name: '',
                email: '',
                course: ''
            });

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

    // Get unique courses
    const courses = [
        ...new Set(students.map(student => student.course))
    ];

    // Search, Filter and Sort students
    const filteredStudents = students
        .map((student, index) => ({
            ...student,
            originalIndex: index
        }))
        .filter(student =>
            student.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter(student =>
            selectedCourse === "All" ||
            student.course === selectedCourse
        )
        .sort((a, b) => {

            if (sortOrder === "az") {
                return a.name.localeCompare(b.name);
            }

            return b.name.localeCompare(a.name);

        });

    return (
        <div>

            <h2>Student Management System</h2>

            {/* Student Form */}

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

            {/* Search Input */}

            <input
                type="text"
                placeholder="Search by student name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br />
            <br />

            {/* Course Filter */}

            <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
            >

                <option value="All">All Courses</option>

                {courses.map((course, index) => (
                    <option key={index} value={course}>
                        {course}
                    </option>
                ))}

            </select>

            <br />
            <br />

            {/* Sorting */}

            <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
            >
                <option value="az">Name A-Z</option>
                <option value="za">Name Z-A</option>
            </select>

            <br />
            <br />

            {/* Students Table */}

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

                    {filteredStudents.length === 0 ? (

                        <tr>
                            <td colSpan="5">
                                No Students Found!
                            </td>
                        </tr>

                    ) : (

                        filteredStudents.map((student, index) => (

                            <tr key={student.originalIndex}>

                                <td>{index + 1}</td>

                                <td>{student.name}</td>

                                <td>{student.email}</td>

                                <td>{student.course}</td>

                                <td>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleEdit(student.originalIndex)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDelete(student.originalIndex)
                                        }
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
