import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Top from "../components/Top";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <>
      <Top/>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-lg-5">
                <div className="bg-light rounded p-5 shadow-sm">

                    <div className="text-center mb-4">
                        <i className="fa fa-user-md fa-3x text-primary mb-3"></i>
                        <h3 className="text-primary">Login to Your Account</h3>
                        <p className="text-muted mb-0">Access your appointments & profile</p>
                    </div>

                    <form>
                        <div className="mb-3">
                            <label className="form-label">Email address</label>
                            <input type="email"
                                className="form-control bg-white border-0"
                                placeholder="Enter your email"
                                style={{ height: "55px" }}/>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input type="password"
                                className="form-control bg-white border-0"
                                placeholder="Enter your password"
                                style={{ height: "55px" }}/>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" id="rememberMe"/>
                                <label className="form-check-label" for="rememberMe">
                                    Remember me
                                </label>
                            </div>
                            <a href="#" className="text-primary text-decoration-none">
                                Forgot password?
                            </a>
                        </div>

                        <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill">
                            Login
                        </button>
                    </form>

                    <div className="text-center mt-4">
                        <p className="mb-0">
                            Don’t have an account?
                            <Link to="/sign-up" className="text-primary fw-bold">
                                Create one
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

export default Login;

