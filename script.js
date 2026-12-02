
const weights = {
    fitness: 0.30,
    recovery: 0.25,
    psychology: 0.20,
    nutrition: 0.10,
    support: 0.15
};

const labels = {
    fitness: "Фізична підготовка",
    recovery: "Сон та відновлення",
    psychology: "Саморегуляція",
    nutrition: "Харчування",
    support: "Соціальна підтримка"
};

const inputs = Object.keys(weights);

function getValues() {
    const values = {};

    inputs.forEach(key => {
        values[key] = Number(document.getElementById(key).value);
    });

    return values;
}

function calculate(values) {
    return inputs.reduce((total, key) => {
        return total + values[key] * weights[key];
    }, 0);
}

function getInterpretation(score) {
    if (score >= 80) {
        return "Високий модельний рівень інтегрального показника.";
    }

    if (score >= 60) {
        return "Середній модельний рівень інтегрального показника.";
    }

    if (score >= 40) {
        return "Знижений модельний рівень. Варто звернути увагу на слабкі компоненти.";
    }

    return "Низький модельний рівень. Потрібен перегляд умов підготовки та відновлення.";
}

function updateCharts(values) {
    const contribution = inputs.map(key => values[key] * weights[key]);

    profileChart.data.datasets[0].data = inputs.map(key => values[key]);
    profileChart.update();

    contributionChart.data.datasets[0].data = contribution;
    contributionChart.update();
}

function updateSimulator() {
    const values = getValues();

    inputs.forEach(key => {
        document.getElementById(key + "Value").textContent = values[key];
    });

    const score = calculate(values);

    document.getElementById("result").textContent = score.toFixed(2);
    document.getElementById("interpretation").textContent =
        getInterpretation(score);

    updateCharts(values);
}

function runScenario(fitness, recovery, psychology, nutrition, support) {
    const values = {
        fitness,
        recovery,
        psychology,
        nutrition,
        support
    };

    const score = calculate(values);

    document.getElementById("scenarioResult").textContent =
        score.toFixed(2) + " — " + getInterpretation(score);

    inputs.forEach(key => {
        document.getElementById(key).value = values[key];
    });

    updateSimulator();
}

const profileChart = new Chart(
    document.getElementById("profileChart"),
    {
        type: "radar",
        data: {
            labels: Object.values(labels),
            datasets: [{
                label: "Показники компонентів",
                data: [75, 80, 75, 75, 75],
                backgroundColor: "rgba(36, 84, 71, 0.2)",
                borderColor: "#245447",
                borderWidth: 2,
                pointBackgroundColor: "#245447"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    min: 0,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            }
        }
    }
);

const contributionChart = new Chart(
    document.getElementById("contributionChart"),
    {
        type: "bar",
        data: {
            labels: Object.values(labels),
            datasets: [{
                label: "Зважений внесок у результат",
                data: [22.5, 20, 15, 7.5, 11.25],
                backgroundColor: [
                    "#245447",
                    "#397766",
                    "#659b87",
                    "#91b9a8",
                    "#b2cfc2"
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 30
                }
            }
        }
    }
);

inputs.forEach(key => {
    document.getElementById(key).addEventListener("input", updateSimulator);
});

updateSimulator();
