import { NavLink } from "react-router-dom";

function Sidebar() {

  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  return (
    <div className="w-64 bg-blue-600 text-white p-5">

      <h2 className="text-2xl font-bold mb-8">
        Task Manager
      </h2>

      <nav className="flex flex-col gap-3">

        {/* Common */}
        <NavLink
          to="/dashboard"
          className="hover:bg-blue-700 p-2 rounded"
        >
          Dashboard
        </NavLink>

        {/* 👨‍💻 Employee */}
        {role === "Employee" && (
          <NavLink
            to="/my-tasks"
            className="hover:bg-blue-700 p-2 rounded"
          >
            My Tasks
          </NavLink>
        )}

        {/* 👨‍💼 Manager */}
        {role === "Manager" && (
          <>
            <NavLink
              to="/create-task"
              className="hover:bg-blue-700 p-2 rounded"
            >
              Assign Task
            </NavLink>

            <NavLink
              to="/my-tasks"
              className="hover:bg-blue-700 p-2 rounded"
            >
              Team Tasks
            </NavLink>
          </>
        )}

        {/* 👩‍💼 HR */}
        {role === "HR" && (
          <>
            <NavLink
              to="/create-task"
              className="hover:bg-blue-700 p-2 rounded"
            >
              Manage Tasks
            </NavLink>

            <NavLink
              to="/my-tasks"
              className="hover:bg-blue-700 p-2 rounded"
            >
              All Tasks
            </NavLink>
          </>
        )}

      </nav>
    </div>
  );
}

export default Sidebar;