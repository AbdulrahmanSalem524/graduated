import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Top from "../components/Top";

const Profile = () => {
  return (
    <>
      <Top/>
      <Navbar />
      <div className="container py-5">
        <div className="row g-4">
            <div className="col-lg-4">
                <div className="bg-white rounded shadow-sm p-4 text-center">

                    <div className="position-relative d-inline-block mb-3">
                        <img src="assets/img/default-img_tbc2pe.jpg"
                            className="rounded-circle border"
                            width="130" height="130"/>
                        <span className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2">
                            <i className="fa fa-camera"></i>
                        </span>
                    </div>

                    <h4 className="mb-1">aftah aftah</h4>
                    <p className="text-muted mb-3">Patient</p>

                    <div className="d-flex justify-content-between text-start px-3">
                        <div>
                            <p className="mb-1 text-muted">Skipped reservations</p>
                            <h6 className="text-danger">0</h6>
                        </div>
                        <div>
                            <p className="mb-1 text-muted">Remaining reservations</p>
                            <h6 className="text-success">3</h6>
                        </div>
                    </div>

                </div>
            </div>
            <div className="col-lg-8">
                <div className="bg-white rounded shadow-sm p-4">
                    <ul className="nav nav-tabs mb-4">
                        <li className="nav-item">
                            <a className="nav-link active" data-bs-toggle="tab" href="#account">
                                <i className="fa fa-user me-2"></i>Account Info
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" data-bs-toggle="tab" href="#packages">
                                <i className="fa fa-box me-2"></i>My Packages
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane fade show active" id="account">
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">First Name</label>
                                        <input type="text" className="form-control" value="aftah"/>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Last Name</label>
                                        <input type="text" className="form-control" value="aftah"/>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Phone Number</label>
                                        <input type="text" className="form-control" value="-"/>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-control" value="aftah755@gmail.com"/>
                                    </div>

                                    <div className="col-12">
                                        <button className="btn btn-primary px-4 rounded-pill">
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="tab-pane fade" id="packages">
                            <p className="text-muted mb-0">
                                You don’t have any active packages yet.
                            </p>
                        </div>

                    </div>

                </div>
            </div>

        </div>
    </div>
      <Footer />
    </>
  );
};

export default Profile;

