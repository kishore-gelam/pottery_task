// Initialize Sales Chart
const canvas = document.getElementById("salesChart");
const ctx = canvas.getContext("2d");

const salesChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Mugs", "Vases", "Bowls", "Plates"],
    datasets: [
      {
        label: "Monthly Revenue",
        data: [2340, 3120, 1540, 1420],
        backgroundColor: ["#8B5A2B", "#A0694F", "#8B7355", "#996633"],
        borderColor: "#6b3f27",
        borderWidth: 2
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return "$" + value;
          }
        }
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }
});

// Download Chart as Image
function downloadImage() {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "sales-graph.png";
  link.click();
}