import { createContext, useState } from "react";

import "./App.css";
import { Route, Routes } from "react-router";
import AuthLayout from "./components/Layouts/AuthLayout";
import Login from "./components/pages/auth/Login";
import Signup from "./components/pages/auth/Signup";
import MainLaouts from "./components/Layouts/MainLaouts";
import Home from "./components/pages/main/Home";
import NotFound from "./components/Common/NotFount";
import Test from "./components/Common/Test";
import { StudetnContext } from "./Context/StudentContext";
import Students from "./components/pages/main/Students";
import DashboardLayout from "./components/Layouts/DashboardLayout";
import Profile from "./components/pages/Dashboard/Profile";

function App() {
  let [StudnetReg, setStudnetReg] = useState(65451534534);

  // let {name,email}

  const students = [
    {
      id: 1,
      name: "John Doe",
      age: 20,
      email: "john@example.com",
      gender: "Male",
      department: "Computer Science",
      semester: 4,
      cgpa: 3.75,
      city: "Dhaka",
      isActive: true,
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 21,
      email: "jane@example.com",
      gender: "Female",
      department: "Electrical Engineering",
      semester: 6,
      cgpa: 3.9,
      city: "Chittagong",
      isActive: true,
    },
    {
      id: 3,
      name: "David Wilson",
      age: 22,
      email: "david@example.com",
      gender: "Male",
      department: "Business Administration",
      semester: 8,
      cgpa: 3.45,
      city: "Sylhet",
      isActive: false,
    },
    {
      id: 4,
      name: "Sarah Johnson",
      age: 19,
      email: "sarah@example.com",
      gender: "Female",
      department: "Computer Science",
      semester: 2,
      cgpa: 3.85,
      city: "Dhaka",
      isActive: true,
    },
    {
      id: 5,
      name: "Michael Brown",
      age: 23,
      email: "michael@example.com",
      gender: "Male",
      department: "Mathematics",
      semester: 7,
      cgpa: 3.6,
      city: "Rajshahi",
      isActive: true,
    },
  ];

  let value = 654;
  return (
    <>
      <StudetnContext.Provider value={{ students }}>
        <Routes>
          {/* auth */}
          <Route path="auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />}></Route>
            <Route path="signup" element={<Signup />}></Route>
          </Route>

          {/* main */}
          <Route path="" element={<MainLaouts />}>
            <Route index element={<Home />}></Route>
            <Route path="About" element={<Home />}></Route>
            <Route path="Services" element={<Home />}></Route>
            <Route path="Contact" element={<Home />}></Route>
            <Route path="students" element={<Students />}></Route>
          </Route>
          
          
          {/* dashboard */}
          
          <Route path="Dashboard" element={<DashboardLayout />}>
            <Route path="profile" element={<Profile />}></Route>
            <Route path="" element={<Profile />}></Route>
          </Route>

          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </StudetnContext.Provider>
    </>
  );
}

export default App;
