import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Bookings = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Bookings" />
                <div className="p-5">
                    <div className="services-header">
                        <div>
                            <h5 className=" fw-bold">My Services</h5>
                            <small className="text-muted">Favorites: 4/4 (You can mark up to 4 services as favorites)</small>
                        </div>
                        <button className="btn btn-sm btn-primary">
                            <i className="fa fa-plus me-1"></i> Add Service
                        </button>
                    </div>
                    <div className="row g-4 mt-2">
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="service-card">
                                <div className="service-image">
                                    <img src="assets/img/service-1.jpg" alt="" />
                                    <div className="favorite-btn">
                                        <i className="fa fa-heart"></i>
                                    </div>
                                </div>

                                <div className="service-body">
                                    <div className="service-title">
                                        <i className="fa fa-briefcase-medical text-info me-1"></i>
                                        Fracture Care & Treatment
                                    </div>
                                    <div className="service-desc">
                                        Comprehensive diagnosis and treatment for bone fractures,
                                        from minor cracks to complex breaks.
                                    </div>
                                    <div className="service-price">120 EGP</div>
                                </div>

                                <div className="service-actions">
                                    <button>
                                        <i className="fa fa-edit"></i>
                                    </button>
                                    <button className="delete">
                                        <i className="fa fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6">
                            <div className="service-card">
                                <div className="service-image">
                                    <img src="assets/img/service-2.jpg" alt="" />
                                    <div className="favorite-btn">
                                        <i className="fa fa-heart"></i>
                                    </div>
                                </div>

                                <div className="service-body">
                                    <div className="service-title">
                                        <i className="fa fa-briefcase-medical text-info me-1"></i>
                                        Joint Pain & Arthritis
                                    </div>
                                    <div className="service-desc">
                                        Specialized care for arthritis and chronic joint pain
                                        using modern treatment plans.
                                    </div>
                                    <div className="service-price">1222 EGP</div>
                                </div>

                                <div className="service-actions">
                                    <button>
                                        <i className="fa fa-edit"></i>
                                    </button>
                                    <button className="delete">
                                        <i className="fa fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
    </>
  );
};

export default Bookings;

