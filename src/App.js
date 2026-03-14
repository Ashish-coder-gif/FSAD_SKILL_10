import React, { useState } from 'react';
import './App.css';

function StudentManager() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ashish Dohare", course: "Full Stack Development" },
    { id: 2, name: "John Doe", course: "Data Science" },
    { id: 3, name: "Jane Smith", course: "Cyber Security" },
    { id: 4, name: "Ravi Kumar", course: "Cloud Computing" },
    { id: 5, name: "Priya Sharma", course: "Artificial Intelligence" }
  ]);

  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' });

  const handleChange = (e) => {
    setNewStudent({ ...newStudent, [e.target.name]: e.target.value });
  };

  const addStudent = () => {
    if (newStudent.id && newStudent.name && newStudent.course) {
      setStudents([...students, newStudent]);
      setNewStudent({ id: '', name: '', course: '' });
    }
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>
      <div className="form">
        <input type="text" name="id" placeholder="Student ID"
          value={newStudent.id} onChange={handleChange} />
        <input type="text" name="name" placeholder="Student Name"
          value={newStudent.name} onChange={handleChange} />
        <input type="text" name="course" placeholder="Course"
          value={newStudent.course} onChange={handleChange} />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button className="delete"
                    onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentManager;