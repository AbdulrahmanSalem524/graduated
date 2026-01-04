import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./user/Home";
import About from "./user/About";
import Services from "./user/Services";
import Packages from "./user/Packages";
import Appointment from "./user/Appointment";
import Login from "./user/Login";
import SignUp from "./user/SignUp";
import Profile from "./user/Profile";
import ScheduleApp from "./user/Schedule";

import Dashboard from "./dashboard/Dashboard";
import Insights from "./dashboard/Insights";
import Clinics from "./dashboard/Clinics";
import Patients from "./dashboard/Patients";
import Schedule from "./dashboard/Schedule";
import Builder from "./dashboard/Builder";
import Bookings from "./dashboard/Bookings";
import Service from "./dashboard/Services";
import Blogs from "./dashboard/Blogs";
import Package from "./dashboard/Packages";
import Subscription from "./dashboard/Subscription";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/schedule-appointments" element={<ScheduleApp />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/clinics" element={<Clinics />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/service" element={<Service />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/package" element={<Package />} />
        <Route path="/subscription" element={<Subscription />} />
      </Routes>
    </Router>
  );
}

export default App;
