import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/SignUp";

import AddVehicle from "../pages/AddVehicle";
import MyVehicles from "../pages/MyVehicles";
import VehicleDetails from "../pages/VehicleDetails";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminVehicles from "../pages/admin/AdminVehicles";

import ProtectedRoute from "../utils/ProtectedRoute";
import useAuthStore from "../context/useAuthStore";
import Signup2 from "../pages/SignUp";

export default function AppRouter() {
  const { user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup2 />} />

          {/* Vehicle Routes */}
          <Route path="/vehicles/:id" element={<VehicleDetails />} />

          <Route
            path="/add-vehicle"
            element={
              <ProtectedRoute>
                <AddVehicle />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-vehicles"
            element={
              <ProtectedRoute>
                <MyVehicles />
              </ProtectedRoute>
            }
          />

          {/* Admin routes would be added in main App or via AdminRoute */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
