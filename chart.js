let monthlyChart, yearlyChart;

function updateCharts(data) {
  const monthlyData = {};
  const yearlyData = {};

  data.forEach((item) => {
    const date = new Date(item.date);
    const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}`;
    const yearKey = `${date.getFullYear()}`;

    // Bulanan
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { reward: 0, cost: 0 };
    }
    monthlyData[monthKey].reward += item.reward;
    monthlyData[monthKey].cost += item.cost;

    // Tahunan
    if (!yearlyData[yearKey]) {
      yearlyData[yearKey] = { reward: 0, cost: 0 };
    }
    yearlyData[yearKey].reward += item.reward;
    yearlyData[yearKey].cost += item.cost;
  });

  const monthLabels = Object.keys(monthlyData).sort();
  const monthRewards = monthLabels.map((key) => monthlyData[key].reward);
  const monthCosts = monthLabels.map((key) => monthlyData[key].cost);
  const monthNet = monthLabels.map(
    (key) => monthlyData[key].reward - monthlyData[key].cost
  );

  const yearLabels = Object.keys(yearlyData).sort();
  const yearRewards = yearLabels.map((key) => yearlyData[key].reward);
  const yearCosts = yearLabels.map((key) => yearlyData[key].cost);
  const yearNet = yearLabels.map(
    (key) => yearlyData[key].reward - yearlyData[key].cost
  );

  // Monthly Chart
  const monthlyCtx = document.getElementById("monthlyChart").getContext("2d");
  if (monthlyChart) monthlyChart.destroy();
  monthlyChart = new Chart(monthlyCtx, {
    type: "bar",
    data: {
      labels: monthLabels,
      datasets: [
        {
          label: "Reward ($)",
          data: monthRewards,
          backgroundColor: "#28a745",
        },
        {
          label: "Cost ($)",
          data: monthCosts,
          backgroundColor: "#dc3545",
        },
        {
          label: "Net ($)",
          data: monthNet,
          backgroundColor: "#007bff",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Pendapatan Bulanan",
        },
      },
    },
  });

  // Yearly Chart
  const yearlyCtx = document.getElementById("yearlyChart").getContext("2d");
  if (yearlyChart) yearlyChart.destroy();
  yearlyChart = new Chart(yearlyCtx, {
    type: "bar",
    data: {
      labels: yearLabels,
      datasets: [
        {
          label: "Reward ($)",
          data: yearRewards,
          backgroundColor: "#28a745",
        },
        {
          label: "Cost ($)",
          data: yearCosts,
          backgroundColor: "#dc3545",
        },
        {
          label: "Net ($)",
          data: yearNet,
          backgroundColor: "#007bff",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: "Pendapatan Tahunan",
        },
      },
    },
  });

  // Update Ringkasan
  document.getElementById("monthlyNet").textContent =
    "$" + sumArray(monthNet).toFixed(2);
  document.getElementById("yearlyNet").textContent =
    "$" + sumArray(yearNet).toFixed(2);
}

function sumArray(arr) {
  return arr.reduce((sum, val) => sum + val, 0);
}