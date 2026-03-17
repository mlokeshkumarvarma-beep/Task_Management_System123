import { useEffect, useState } from "react";
import Layout from "../components/Layout";

function MyTasks() {

  const [tasks, setTasks] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const storedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    let filtered = [];

    // 🔥 ROLE BASED FILTER
    if (user?.role === "Employee") {
      filtered = storedTasks.filter(
        (t) => t.assignedTo === user.email
      );
    } else if (user?.role === "Manager") {
      filtered = storedTasks; // team tasks
    } else if (user?.role === "HR") {
      filtered = storedTasks; // all tasks
    }

    setTasks(filtered);
  }, []);

  // 🗑 DELETE (HR only)
  const handleDelete = (id) => {
    if (user.role !== "HR") return;

    const allTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    const updated = allTasks.filter((t) => t.id !== id);

    localStorage.setItem("tasks", JSON.stringify(updated));
    setTasks(updated);
  };

  // 🔄 STATUS UPDATE (Employee only)
  const handleStatusChange = (id, newStatus) => {
    const allTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    const updated = allTasks.map((t) =>
      t.id === id ? { ...t, status: newStatus } : t
    );

    localStorage.setItem("tasks", JSON.stringify(updated));
    setTasks(updated);
  };

  return (
    <Layout>

      <h2 className="text-2xl font-bold mb-6">
        My Tasks
      </h2>

      <div className="grid grid-cols-3 gap-4">

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-xl shadow"
          >

            <h3 className="font-bold text-lg">
              {task.title}
            </h3>

            <p>{task.description}</p>

            <p className="mt-2">
              Assigned: {task.assignedTo}
            </p>

            {/* 🔥 Employee → Only Status Change */}
            {user.role === "Employee" ? (
              <select
                value={task.status}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value)
                }
                className="border p-1 mt-2"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            ) : (
              <p className="mt-2 font-semibold">
                Status: {task.status}
              </p>
            )}

            {/* 🔥 HR → Delete */}
            {user.role === "HR" && (
              <button
                onClick={() => handleDelete(task.id)}
                className="bg-red-500 text-white px-3 py-1 mt-3 rounded"
              >
                Delete
              </button>
            )}

          </div>
        ))}

      </div>

    </Layout>
  );
}

export default MyTasks;