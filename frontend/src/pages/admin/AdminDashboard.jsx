import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Users Card */}
        <Link
          to="/admin/users"
          className="p-6 bg-blue-100 rounded shadow hover:bg-blue-200 transition text-center"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Users</h2>
          <p className="text-gray-700">View & delete any user</p>
        </Link>

        {/* Vehicles Card */}
        <Link
          to="/admin/vehicles"
          className="p-6 bg-green-100 rounded shadow hover:bg-green-200 transition text-center"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Vehicles</h2>
          <p className="text-gray-700">View & delete any vehicle</p>
        </Link>

      </div>
    </div>
  );
}
