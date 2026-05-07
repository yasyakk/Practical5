const loadChart = createChart(
  document.getElementById("loadChart"),
  "Навантаження",
  "red"
);

const lossChart = createChart(
  document.getElementById("lossChart"),
  "Втрати %",
  "yellow"
);

const powerQualityChart = createChart(
  document.getElementById("powerQualityChart"),
  "cos φ",
  "green"
);

const table = document.getElementById("eventTable");

let socket = new FakeSocket(onMessage);

document.getElementById("status").innerText = "Статус: ONLINE";

function onMessage(data) {

  // графіки
  updateChart(loadChart, data.time, data.feedersLoad[0]);
  updateChart(lossChart, data.time, data.losses);
  updateChart(powerQualityChart, data.time, data.cosPhi);

  // таблиця подій
  if (data.event) {
    const row = table.insertRow(0);
    row.innerHTML = `
      <td>${data.time}</td>
      <td>${data.event}</td>
    `;
  }
}