import React, { useState } from "react";

export default function StudentAttendance() {
  // Step 1: Initialize student data using useState
  const [students, setStudents] = useState([
    { id: 1, name: "John", present: false },
    { id: 2, name: "Aisha", present: false },
    { id: 3, name: "Rahul", present: false },
    { id: 4, name: "Sneha", present: false },
  ]);

  // Step 2: Function to toggle attendance
  const toggleAttendance = (id) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, present: !student.present } : student
      )
    );
  };

  // Step 3: Calculate total number of present students
  const totalPresent = students.filter((s) => s.present).length;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🎓 Student Attendance System</h1>

      <table
        border="1"
        cellPadding="10"
        style={{
          margin: "20px auto",
          borderCollapse: "collapse",
          width: "60%",
        }}
      >
        <thead>
          <tr style={{ background: "#f2f2f2" }}>
            <th>Roll No</th>
            <th>Name</th>
            <th>Status</th>
            <th>Mark Attendance</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td style={{ color: student.present ? "green" : "red" }}>
                {student.present ? "Present" : "Absent"}
              </td>
              <td>
                <button onClick={() => toggleAttendance(student.id)}>
                  {student.present ? "Mark Absent" : "Mark Present"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Total Students Present: {totalPresent}</h2>
    </div>
  );
}
