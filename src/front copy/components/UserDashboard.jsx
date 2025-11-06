import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaClipboardList, FaUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0b0b22] to-[#1a0d24] text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-yellow-400">Welcome, {user.name || "User"}</h1>
            <p className="text-gray-300">Manage your account and orders</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Cart */}
          <Link
            to="/cart"
            className="bg-[#121212]/90 p-6 rounded-xl border border-yellow-600/30 hover:border-yellow-500 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <FaShoppingCart className="text-3xl text-yellow-400" />
              <div>
                <h3 className="text-xl font-semibold">My Cart</h3>
                <p className="text-gray-400">View items in your cart</p>
              </div>
            </div>
          </Link>

          {/* Orders */}
          <Link
            to="/orders"
            className="bg-[#121212]/90 p-6 rounded-xl border border-yellow-600/30 hover:border-yellow-500 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <FaClipboardList className="text-3xl text-yellow-400" />
              <div>
                <h3 className="text-xl font-semibold">My Orders</h3>
                <p className="text-gray-400">Track your orders</p>
              </div>
            </div>
          </Link>

          {/* Kundlis */}
          <Link
            to="/my-kundlis"
            className="bg-[#121212]/90 p-6 rounded-xl border border-yellow-600/30 hover:border-yellow-500 transition-all hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <FaUser className="text-3xl text-yellow-400" />
              <div>
                <h3 className="text-xl font-semibold">My Kundlis</h3>
                <p className="text-gray-400">View your kundli reports</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/product"
              className="bg-[#121212]/90 p-4 rounded-lg border border-yellow-600/30 hover:border-yellow-500 transition-all text-center"
            >
              <h3 className="font-semibold">Browse Products</h3>
              <p className="text-gray-400 text-sm">Explore our astrology products</p>
            </Link>
            <Link
              to="/kundli"
              className="bg-[#121212]/90 p-4 rounded-lg border border-yellow-600/30 hover:border-yellow-500 transition-all text-center"
            >
              <h3 className="font-semibold">Generate Kundli</h3>
              <p className="text-gray-400 text-sm">Create your birth chart</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;