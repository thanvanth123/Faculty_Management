import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [faculty, setFaculty] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    department: "",
    designation: "",
    experience: "",
    specialization: "",
    email: "",
    phone: ""
  });

  const API = "http://localhost:8081/faculty";

  // 🔹 Fetch Data
  const fetchFaculty = () => {
    axios.get(`${API}/all`)
      .then(res => setFaculty(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  // 🔹 Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Reset Form
  const resetForm = () => {
    setForm({
      name: "",
      department: "",
      designation: "",
      experience: "",
      specialization: "",
      email: "",
      phone: ""
    });
  };

  // 🔹 Add Faculty
  const addFaculty = () => {
    axios.post(`${API}/add`, {
      ...form,
      experience: Number(form.experience)
    })
    .then(() => {
      fetchFaculty();
      alert("Added Successfully");
      resetForm();
    })
    .catch(err => console.log(err));
  };

  // 🔹 Edit Faculty
  const editFaculty = (f) => {
    setForm({
      name: f.name,
      department: f.department,
      designation: f.designation,
      experience: f.experience,
      specialization: f.specialization,
      email: f.email,
      phone: f.phone
    });

    setEditId(f.id);
  };

  // 🔹 Update Faculty
  const updateFaculty = () => {
    axios.put(`${API}/update/${editId}`, {
      ...form,
      experience: Number(form.experience)
    })
    .then(() => {
      fetchFaculty();
      alert("Updated Successfully");
      resetForm();
      setEditId(null);
    })
    .catch(err => console.log(err));
  };

  // 🔹 Delete Faculty
  const deleteFaculty = (id) => {
    axios.delete(`${API}/delete/${id}`)
      .then(() => {
        fetchFaculty();
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Faculty Management</h1>

      {/* FORM */}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} />
      <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} />
      <input name="experience" placeholder="Experience" value={form.experience} onChange={handleChange} />
      <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

      <br /><br />

      {/* ADD / UPDATE BUTTON */}
      <button onClick={editId ? updateFaculty : addFaculty}>
        {editId ? "Update Faculty" : "Add Faculty"}
      </button>

      {/* CANCEL BUTTON */}
      {editId && (
        <button onClick={() => {
          setEditId(null);
          resetForm();
        }}>
          Cancel
        </button>
      )}

      <hr />

      {/* TABLE */}
      <h2>Faculty List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Dept</th>
            <th>Designation</th>
            <th>Exp</th>
            <th>Specialization</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {faculty.map((f) => (
            <tr key={f.id}>
              <td>{f.name}</td>
              <td>{f.department}</td>
              <td>{f.designation}</td>
              <td>{f.experience}</td>
              <td>{f.specialization}</td>
                <td>{f.email}</td>
                <td>{f.phone}</td>
              <td>
                <button onClick={() => editFaculty(f)}>Edit</button>
                <button onClick={() => deleteFaculty(f.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;