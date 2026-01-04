import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Top from "../components/Top";

const Schedule = () => {
  return (
    <>
      <Top/>
      <Navbar />
      <div class="container py-5">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h3 class="fw-bold text-dark">
                    <i class="fa fa-bell me-2 text-primary"></i>
                    Schedule & Alarm Management
                </h3>
                <p class="text-muted mb-0">
                    Manage your medication schedules and health reminders
                </p>
            </div>
            <a href="#" class="btn btn-primary rounded-pill px-4">
                <i class="fa fa-plus me-2"></i>Add Schedule
            </a>
        </div>
        <div class="row g-4 mb-4">

            <div class="col-md-4">
                <div class="border rounded p-4 text-center bg-light">
                    <i class="fa fa-bell fa-2x text-primary mb-2"></i>
                    <h4 class="mb-0">0</h4>
                    <p class="text-muted mb-0">Total Schedules</p>
                </div>
            </div>

            <div class="col-md-4">
                <div class="border rounded p-4 text-center bg-light">
                    <i class="fa fa-check-circle fa-2x text-success mb-2"></i>
                    <h4 class="mb-0">0</h4>
                    <p class="text-muted mb-0">Active Schedules</p>
                </div>
            </div>

            <div class="col-md-4">
                <div class="border rounded p-4 text-center bg-light">
                    <i class="fa fa-user fa-2x text-warning mb-2"></i>
                    <h4 class="mb-0">0</h4>
                    <p class="text-muted mb-0">Medication Schedules</p>
                </div>
            </div>

        </div>
        <div class="bg-white rounded shadow-sm p-4">
            <div class="table-responsive">
                <table class="table align-middle mb-0">
                    <thead class="table-light">
                        <tr>
                            <th>Schedule Details</th>
                            <th>Schedule</th>
                            <th>Reminders</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="4" class="text-center py-5">
                                <i class="fa fa-bell fa-3x text-muted mb-3"></i>
                                <p class="text-muted mb-3">No schedules found</p>
                                <a href="#" class="btn btn-primary rounded-pill px-4">
                                    Add Your First Schedule
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    </div>
      <Footer />
    </>
  );
};

export default Schedule;

