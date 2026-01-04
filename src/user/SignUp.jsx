import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Top from "../components/Top";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <>
      <Top/>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-lg-6">
                <div className="bg-light rounded p-5 shadow-sm">

                    <div className="text-center mb-4">
                        <i className="fa fa-user-plus fa-3x text-primary mb-3"></i>
                        <h3 className="text-primary">Create New Account</h3>
                        <p className="text-muted mb-0">Join us & book your appointments easily</p>
                    </div>

                    <form>
                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="form-label">First Name</label>
                                <input type="text"
                                    className="form-control bg-white border-0"
                                    placeholder="First name"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Last Name</label>
                                <input type="text"
                                    className="form-control bg-white border-0"
                                    placeholder="Last name"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Email Address</label>
                                <input type="email"
                                    className="form-control bg-white border-0"
                                    placeholder="Enter your email"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Phone Number</label>
                                <input type="tel"
                                    className="form-control bg-white border-0"
                                    placeholder="Enter phone number"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Password</label>
                                <input type="password"
                                    className="form-control bg-white border-0"
                                    placeholder="Create password"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Confirm Password</label>
                                <input type="password"
                                    className="form-control bg-white border-0"
                                    placeholder="Confirm password"
                                    style={{ height: "55px" }}/>
                            </div>

                            <div className="col-12">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" id="terms"/>
                                    <label className="form-check-label" for="terms">
                                        I agree to the
                                        <a href="#" className="text-primary text-decoration-none">
                                            Terms & Conditions
                                        </a>
                                    </label>
                                </div>
                            </div>

                            <div className="col-12">
                                <button type="submit"
                                        className="btn btn-primary w-100 py-3 rounded-pill">
                                    Create Account
                                </button>
                            </div>

                        </div>
                    </form>

                    <div className="text-center mt-4">
                        <p className="mb-0">
                            Already have an account?
                            <Link to="/login" className="text-primary fw-bold">
                                Login here
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    </div>
      <Footer />
    </>
  );
};

export default Services;

