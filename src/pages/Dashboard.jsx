import Layout from "../components/Layout";

function Dashboard() {
  return (
    <Layout>

      <h2 className="text-2xl font-bold mb-6">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500">Total Tasks</h3>
          <p className="text-3xl font-bold">10</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500">Completed</h3>
          <p className="text-3xl font-bold text-green-500">5</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500">Pending</h3>
          <p className="text-3xl font-bold text-yellow-500">3</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500">In Progress</h3>
          <p className="text-3xl font-bold text-blue-500">2</p>
        </div>

      </div>

    </Layout>
  );
}

export default Dashboard;