import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Blogs = () => {
  return (
    <>
      <div className="container-fluid">
        <div classNamee="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Blogs" />
                <div className="p-5">
                    <div className="services-header">
                        <div>
                            <h5 className=" fw-bold">Blogs</h5>
                        </div>
                        <button className="btn btn-sm btn-primary">
                            <i className="fa fa-plus me-1"></i> Add Blog
                        </button>
                    </div>
                    <div className="row g-4 mt-2">
                        <div className="col-lg-4 col-md-6">
                            <div className="service-card">
                                <div className="service-image">
                                    <img src="assets/img/service-1.jpg" alt="" />
                                </div>

                                <div className="service-body">
                                    <div className="service-title">
                                        Fracture Care & Treatment
                                    </div>
                                    <div className="service-desc">
                                        Comprehensive diagnosis and treatment for bone fractures,
                                        from minor cracks to complex breaks.
                                    </div>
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
                        <div className="col-lg-4 col-md-6">
                            <div className="service-card">
                                <div className="service-image">
                                    <img src="assets/img/service-2.jpg" alt="" />
                                </div>
                                <div className="service-body">
                                    <div className="service-title">
                                        Joint Pain & Arthritis
                                    </div>
                                    <div className="service-desc">
                                        Specialized care for arthritis and chronic joint pain
                                        using modern treatment plans.
                                    </div>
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

export default Blogs;

