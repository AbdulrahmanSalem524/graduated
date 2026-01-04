import React from "react";
import { NavLink } from "react-router-dom";

const Asidebar = () => {
  return (
   <aside className="sidebar min-vh-100 border-end p-0">
        <div className="p-3 border-bottom text-center">
            <span className="fw-bold fs-5 text-primary">MEDICAL</span>
        </div>
        <div className="sidebar-menu">
            <ul className="nav flex-column">
                <li>
                    <NavLink to="/dashboard" className="nav-link">
                        <i className="fa fa-home"></i> Dashboard
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/insights" className="nav-link" >
                        <i className="fa fa-chart-bar"></i> Insights
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/clinics" className="nav-link" >
                        <i className="fa fa-hospital"></i> Clinics
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/patients" className="nav-link">
                        <i className="fa fa-user"></i> Patients
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/schedule" className="nav-link">
                        <i className="fa fa-calendar"></i> Schedule
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/builder" className="nav-link">
                        <i className="fa fa-file-alt"></i> Form Builder
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/bookings" className="nav-link">
                        <i className="fa fa-book"></i> Bookings
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/service" className="nav-link">
                        <i className="fa fa-cogs"></i> Services
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/blogs" className="nav-link">
                        <i className="fa fa-image"></i> Blogs
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/package" className="nav-link">
                        <i className="fa fa-box"></i> Packages
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/subscription" className="nav-link">
                        <i className="fa fa-star"></i> Subscription
                    </NavLink>
                </li>
            </ul>
        </div>
        <div className="sidebar-footer">
            <img src="assets/img/GetImageById.jpg" width="40" className="rounded-circle mb-2"/>
            <div className="fw-bold">Dr. Andrew Robert</div>
            <small className="text-muted">johnp@gmail.com</small>
        </div>
    </aside> 
  );
};

export default Asidebar;
