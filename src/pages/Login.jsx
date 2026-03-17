import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Employee",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save user in localStorage
    localStorage.setItem("user", JSON.stringify(form));

    // Redirect based on role
    if (form.role === "HR") {
      navigate("/hr-dashboard");
    } else if (form.role === "Manager") {
      navigate("/manager-dashboard");
    } else {
      navigate("/employee-dashboard");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-full max-w-md"
      >

        <h2 className="text-2xl font-bold mb-4">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
          onChange={handleChange}
          required
        />

        <select
          name="role"
          className="w-full border p-2 mb-4 rounded"
          onChange={handleChange}
        >
          <option>Employee</option>
          <option>Manager</option>
          <option>HR</option>
        </select>

        <button className="bg-blue-500 text-white w-full py-2 rounded">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;