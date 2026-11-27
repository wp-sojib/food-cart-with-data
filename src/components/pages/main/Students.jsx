import React, { useContext } from "react";
import { StudetnContext } from "../../../Context/StudentContext";

const Students = () => {
  const sudentDAta = useContext(StudetnContext);

  const students = sudentDAta?.students || [];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Students</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage and monitor all student information
            </p>
          </div>

          <button className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white shadow-md transition hover:bg-indigo-700">
            + Add Student
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total Students</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {students.length}
            </h2>
            <p className="mt-2 text-xs text-indigo-600">Registered students</p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Active Students
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {students.filter((s) => s.isActive).length}
            </h2>
            <p className="mt-2 text-xs text-green-600">Currently active</p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Inactive Students
            </p>
            <h2 className="mt-2 text-3xl font-bold text-red-500">
              {students.filter((s) => !s.isActive).length}
            </h2>
            <p className="mt-2 text-xs text-red-500">Currently inactive</p>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <h2 className="text-lg font-bold text-slate-800">Student List</h2>

            <input
              type="text"
              placeholder="Search students..."
              className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full whitespace-nowrap text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Semester</th>
                  <th className="px-6 py-4">CGPA</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {students.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    {/* Student Info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                          {item.name?.charAt(0)}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">{item.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {item.department}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      Semester {item.semester}
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-md bg-indigo-50 px-3 py-1 font-semibold text-indigo-600">
                        {item.cgpa}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {item.gender}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <button className="font-medium text-indigo-600 hover:text-indigo-800">
                          View
                        </button>
                        <button className="font-medium text-amber-600 hover:text-amber-800">
                          Edit
                        </button>
                        <button className="font-medium text-red-500 hover:text-red-700">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {students.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-12 text-center text-slate-400"
                    >
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-100 px-6 py-4">
            <p className="text-sm text-slate-500">
              Showing {students.length} students
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Students;
