import { useState } from "react";
import Layout from "../components/Layout";

function CreateTask() {

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔒 Access control
  if (user?.role !== "Manager" && user?.role !== "HR") {
    return (
      <Layout>
        <h2 className="text-xl text-red-500">
          Access Denied ❌
        </h2>
      </Layout>
    );
  }

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
    assignedTo: "",
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    const newTask = {
      ...task,
      id: Date.now(),
      createdBy: user.email, // 🔥 important
    };

    const updatedTasks = [...existingTasks, newTask];

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    alert("Task Assigned Successfully 🚀");

    setTask({
      title: "",
      description: "",
      status: "Pending",
      assignedTo: "",
    });
  };

  return (
    <Layout>

      <h2 className="text-2xl font-bold mb-6">
        Assign Task
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-full max-w-lg"
      >

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={task.title}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={task.description}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
          required
        ></textarea>

        <input
          type="email"
          name="assignedTo"
          placeholder="Employee Email"
          value={task.assignedTo}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
          required
        />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
          className="w-full border p-2 mb-3 rounded"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Assign Task
        </button>

      </form>

    </Layout>
  );
}

export default CreateTask;