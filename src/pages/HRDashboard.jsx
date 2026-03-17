import { useEffect, useState } from "react";
import Layout from "../components/Layout";

function HRDashboard() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    setTasks(storedTasks);
  }, []);

  return (
    <Layout>

      <h2 className="text-2xl font-bold mb-4">
        HR Dashboard
      </h2>

      <p className="mb-4 text-gray-600">
        👉 Manage employees and view all tasks
      </p>

      {/* 🔥 Show Tasks */}
      <div className="grid grid-cols-3 gap-4">

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3 className="font-bold">
              {task.title}
            </h3>

            <p>{task.description}</p>

            <p className="text-sm text-gray-500">
              Assigned: {task.assignedTo}
            </p>

            <p className="font-semibold">
              Status: {task.status}
            </p>
          </div>
        ))}

      </div>

    </Layout>
  );
}

export default HRDashboard;