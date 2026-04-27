// src/pages/Employees.jsx
import { useEffect, useState } from "react";
import API from "../services/api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    salary: ""
  });

  const fetchEmployees = async () => {
  const res = await API.get("/employees");
  setEmployees(res.data);
};

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addEmployee = async () => {
    await axios.post("http://localhost:5000/api/employees", form);
    fetchEmployees();
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`http://localhost:5000/api/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Employees</h1>

      {/* Form */}
      <div className="space-y-2 mb-4">
        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input placeholder="Position" onChange={e => setForm({...form, position: e.target.value})} />
        <input placeholder="Salary" onChange={e => setForm({...form, salary: e.target.value})} />

        <button onClick={addEmployee} className="btn-primary">Add</button>
      </div>

      {/* List */}
      {employees.map(emp => (
        <div key={emp._id} className="card p-3 mb-2 flex justify-between">
          <div>
            <p>{emp.name}</p>
            <p className="text-sm text-gray-500">{emp.position}</p>
          </div>
          <button onClick={() => deleteEmployee(emp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Employees;