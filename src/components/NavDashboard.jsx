import React from "react";
import { NavLink, Link } from "react-router-dom";

const NavDashboard = ({ title }) => {
  return (
     <div className="topbar d-flex justify-content-between align-items-center">
        <h4 className="mb-2 fw-bold">{ title }</h4>
        <div className="d-flex align-items-center">
            <i className="fa fa-bell text-muted me-4 fs-5"></i>
            <i className="fa fa-users text-muted me-4 fs-5"></i>
            <div className="dropdown">
                <a className="d-flex align-items-center text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
                    <img src="assets/img/GetImageById.jpg" width="35" className="rounded-circle"/>
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                    <li><a className="dropdown-item" href="#">Edit Profile</a></li>
                    <li><a className="dropdown-item text-danger" href="#">Logout</a></li>
                </ul>
            </div>
        </div>
    </div>
  );
};

export default NavDashboard;
