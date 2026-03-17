import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white">

      {/* Title */}
      <h1 className="text-5xl font-bold mb-4 text-center">
        Task Management System
      </h1>

      {/* Subtitle */}
      <p className="text-lg mb-8 text-center max-w-xl">
        Manage your tasks efficiently, assign work, and track progress easily 🚀
      </p>

      {/* Buttons */}
      <div className="flex gap-4">

        {/* Login Button */}
        <Link
          to="/login"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Login
        </Link>

        {/* Dashboard Button */}
        <Link
          to="/dashboard"
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          Dashboard
        </Link>

      </div>

    </div>
  );
}

export default Home;