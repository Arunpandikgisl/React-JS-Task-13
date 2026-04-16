import React, { useState } from "react";
import "./App.css";
 
function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
 
  // Add or Update User
  const handleSubmit = () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }
 
    if (editId !== null) {
      // Update User
      const updatedUsers = users.map((user) =>
        user.id === editId ? { ...user, name, email } : user
      );
      setUsers(updatedUsers);
      setEditId(null);
    } else {
      // Add User
      const newUser = {
        id: Date.now(),
        name,
        email,
      };
      setUsers([...users, newUser]);
    }
 
    setName("");
    setEmail("");
  };
 
  // Edit User
  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };
 
  // Delete User
  const handleDelete = (id) => {
    const filteredUsers = users.filter((user) => user.id !== id);
    setUsers(filteredUsers);
  };
 
  return (
    <div className="container">
      <h1>CRUD Operations Table</h1>
 
      <div className="form">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
 
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
 
        <button onClick={handleSubmit}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>
 
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
 
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
 
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
 
export default App;
 