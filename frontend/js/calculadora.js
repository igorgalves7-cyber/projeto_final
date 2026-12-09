grafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Total Descartado (kg)",
          data: valores,
          backgroundColor: [
            "#a3e635",
            "#7dd3fc",
            "#fde047",
            "#ddd6fe",
            "#fda4af",
            "#6ee7b7",
          ],
          borderColor: "#111111",
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          ticks: { color: "#111111", font: { weight: "bold" } },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: "#111111",
            font: { weight: "bold" },
            callback: (v) => `${v} kg`,
          },
          grid: { color: "#e4e4e7" },
        },
      },
    },
  });