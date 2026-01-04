import React, { useEffect, useRef } from "react";
import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";
import Chart from "chart.js/auto";

const Insights = () => {
  const completedRef = useRef(null);
  const radarRef = useRef(null);
  const statusRef = useRef(null);

  // متغيرات لتخزين instances للـ Charts
  const completedChart = useRef(null);
  const radarChart = useRef(null);
  const statusChart = useRef(null);

  useEffect(() => {
    // إذا فيه Chart موجود مسبقًا، دمره قبل عمل Chart جديد
    if (completedChart.current) completedChart.current.destroy();
    if (radarChart.current) radarChart.current.destroy();
    if (statusChart.current) statusChart.current.destroy();

    completedChart.current = new Chart(completedRef.current, {
      type: "line",
      data: {
        labels: ["Today", "This Week", "This Month"],
        datasets: [
          {
            label: "Bookings",
            data: [0, 0, 0],
            borderColor: "#0d6efd",
            backgroundColor: "rgba(13,110,253,0.1)",
            tension: 0.4,
            fill: true,
            pointRadius: 4,
          },
        ],
      },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } },
    });

    radarChart.current = new Chart(radarRef.current, {
      type: "radar",
      data: {
        labels: ["Today", "This Week", "This Month"],
        datasets: [
          {
            label: "Bookings",
            data: [0, 0, 0],
            backgroundColor: "rgba(25,135,84,0.2)",
            borderColor: "#198754",
            pointBackgroundColor: "#198754",
          },
        ],
      },
      options: { scales: { r: { beginAtZero: true, ticks: { stepSize: 1 } } } },
    });

    statusChart.current = new Chart(statusRef.current, {
      type: "doughnut",
      data: {
        labels: ["Pending", "Completed", "Canceled", "Skipped"],
        datasets: [
          {
            data: [0, 39, 15, 3],
            backgroundColor: ["#0d6efd", "#20c997", "#fd7e14", "#a855f7"],
          },
        ],
      },
      options: {
        cutout: "70%",
        plugins: { legend: { position: "top", labels: { boxWidth: 12 } } },
      },
    });

    // Cleanup: دمر كل Chart لما component يخرج
    return () => {
      completedChart.current && completedChart.current.destroy();
      radarChart.current && radarChart.current.destroy();
      statusChart.current && statusChart.current.destroy();
    };
  }, []); // [] يعني التنفيذ مرة واحدة عند mount فقط

  return (
    <div className="container-fluid">
      <div className="row">
        <Asidebar />
        <main className="main-content">
          <NavDashboard title="Insights" />
          <div className="p-4">
            <div className="mb-4">
              <h3 className="fw-bold">Insights & Analytics</h3>
              <p className="text-muted mb-0">
                A deep dive into your clinic's performance metrics
              </p>
            </div>

            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <h6 className="fw-bold mb-3">Completed Bookings</h6>
                <canvas ref={completedRef} height="90"></canvas>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="fw-bold mb-3">Patient Booking Summary</h6>
                    <canvas ref={radarRef} height="50"></canvas>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="fw-bold mb-3">Booking Status</h6>
                    <canvas ref={statusRef} height="50"></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Insights;
