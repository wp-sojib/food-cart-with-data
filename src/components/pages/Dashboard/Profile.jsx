import React, { useContext } from "react";
import { IslamiBank } from "../../../Context/BankBallance";

const Profile = () => {
  let bankDAta = useContext(IslamiBank);
  console.log(bankDAta);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 mt-2">
          Manage your personal information and account settings.
        </p>
      </div>

      {/* Profile Banner */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="h-36 bg-gradient-to-r from-blue-600 to-indigo-500"></div>

        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="w-28 h-28 rounded-full border-4 border-white bg-blue-100 flex items-center justify-center text-5xl shadow">
                👨‍💼
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
                <p className="text-gray-500">Administrator</p>
              </div>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition">
              ✏️ Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Profile Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <p className="font-semibold text-gray-800 mt-2">John Doe</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Email Address</label>
              <p className="font-semibold text-gray-800 mt-2">john@gmail.com</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <p className="font-semibold text-gray-800 mt-2">
                +880 1234-567890
              </p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Date of Birth</label>
              <p className="font-semibold text-gray-800 mt-2">
                15 January 2000
              </p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Gender</label>
              <p className="font-semibold text-gray-800 mt-2">Male</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Country</label>
              <p className="font-semibold text-gray-800 mt-2">Bangladesh</p>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Account Details
          </h2>

          <div className="space-y-5">
            <div>
              <p className="text-sm text-gray-500">Account Status</p>
              <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                Active
              </span>
            </div>

            <div>
              <p className="text-sm text-gray-500">Member Since</p>
              <p className="font-semibold mt-2 text-gray-800">January 2024</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-semibold mt-2 text-gray-800">Administrator</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">User ID</p>
              <p className="font-semibold mt-2 text-gray-800">#USR-2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* Address Information */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Address Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-500">Street Address</label>
            <p className="font-semibold text-gray-800 mt-2">House 12, Road 5</p>
          </div>

          <div>
            <label className="text-sm text-gray-500">City</label>
            <p className="font-semibold text-gray-800 mt-2">Dhaka</p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Postal Code</label>
            <p className="font-semibold text-gray-800 mt-2">1205</p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Country</label>
            <p className="font-semibold text-gray-800 mt-2">Bangladesh</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
