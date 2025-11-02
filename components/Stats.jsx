"use client";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function Stats() {
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const data = {
    labels,
    datasets: [
      {
        label: "Pipeline ($)",
        data: [18, 22, 20, 28, 34, 38, 45],
        borderColor: "rgba(255,255,255,0.9)",
        backgroundColor: "rgba(255,255,255,0.1)",
        fill: true,
        tension: 0.35,
      },
      {
        label: "CPL ($)",
        data: [42, 40, 36, 33, 31, 28, 25],
        borderColor: "rgba(255,255,255,0.45)",
        pointRadius: 0,
        borderDash: [6, 6],
        tension: 0.35,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "#ffffffb3" },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "rgba(0,0,0,0.8)",
        borderColor: "rgba(255,255,255,0.1)",
        borderWidth: 1,
      },
    },
    scales: {
      x: { ticks: { color: "#ffffff80" }, grid: { color: "#ffffff14" } },
      y: { ticks: { color: "#ffffff80" }, grid: { color: "#ffffff14" } },
    },
    animation: {
      duration: 900,
      easing: "easeOutQuart",
    },
  };

  return (
    <section id="stats" data-animate className="section py-20 md:py-28">
      <div className="glass rounded-xl p-6 md:p-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Growth telemetry</h3>
            <p className="text-white/70">Autonomous budgets and conversions over time</p>
          </div>
        </div>
        <Line data={data} options={options} height={120} />
      </div>
    </section>
  );
}
