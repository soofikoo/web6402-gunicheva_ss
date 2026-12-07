const tableBody = document.getElementById("points-body");
const pointsMessage = document.getElementById("points-message");

function addCell(row, text, modifier) {
    const cell = row.insertCell();
    cell.textContent = text;
    cell.className = "collection-points__cell collection-points__cell--" + modifier;
}

async function loadPoints() {
    try {
        const response = await fetch("http://localhost:8000/points");

        if (!response.ok) {
            throw new Error("Ошибка загрузки");
        }

        const result = await response.json();

        tableBody.textContent = "";

        for (const point of result.data) {
            const row = tableBody.insertRow();

            addCell(row, point.id, "number");
            addCell(row, point.address, "address");
            addCell(row, point.materials, "materials");
        }

        pointsMessage.textContent = "";
    } catch (error) {
        pointsMessage.textContent = "Не удалось загрузить пункты приёма. Проверь, запущен ли сервер.";
    }
}

loadPoints();
setInterval(loadPoints, 5 * 60 * 1000);