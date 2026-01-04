import React from "react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="container-fluid sticky-top bg-white shadow-sm">
      <div className="container">
        <nav className="navbar navbar-expand-lg bg-white navbar-light py-3 py-lg-0">

          {/* Logo */}
          <Link to="/" className="navbar-brand">
            <h1 className="m-0 text-uppercase text-primary">
              <i className="fa fa-clinic-medical me-2"></i>MEDICAL
            </h1>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="d-flex align-items-center ms-auto">
              <div className="navbar-nav py-0 me-3">

                <NavLink to="/" className="nav-item nav-link">Home</NavLink>
                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                <NavLink to="/services" className="nav-item nav-link">Service</NavLink>
                <NavLink to="/packages" className="nav-item nav-link">Packages</NavLink>
                <NavLink to="/appointment" className="nav-item nav-link">Appointment</NavLink>

              </div>

              <Link to="/login" className="btn btn-primary rounded-pill px-4">
                Login
              </Link>
              {/* should hide after intgartion */}
               <div className="dropdown " id="profileMenu">
                    <a href="#" className="d-flex align-items-center text-decoration-none px-2"
                    id="dropdownUser" data-bs-toggle="dropdown">
                        <img src="assets/img/default-img_tbc2pe.jpg" alt="profile" width="40" height="40"
                            className="rounded-circle border"/>
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end shadow">
                        <li>
                            <Link to="/profile" className="dropdown-item">
                                <i className="fa fa-user me-2"></i> Profile
                            </Link>
                        </li>
                        <li>
                            <Link to="/schedule-appointments" className="dropdown-item">
                                <i className="fa fa-calendar me-2"></i> Schedule Appointments
                            </Link>
                        </li>
                        <li><hr className="dropdown-divider"/></li>
                        <li>
                            <a className="dropdown-item text-danger" href="#">
                                <i className="fa fa-sign-out-alt me-2"></i> Logout
                            </a>
                        </li>
                        {/* should delete after intgartion */}
                        <li>
                            <Link to="/dashboard" className="dropdown-item">
                                <i className="fa fa-home me-2"></i> Dashboard
                            </Link>
                        </li>
                    </ul>
                </div> 
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
