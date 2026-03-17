import { useNavigate } from "react-router-dom";

function Header() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-gray-700">
        {user?.role} Dashboard
      </h1>

      <div className="flex gap-4 items-center">
        <span className="text-gray-500">{user?.email}</span>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Header;