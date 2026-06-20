document.addEventListener("DOMContentLoaded", function() {
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const unitSelect = document.getElementById("unit");

    weightInput.addEventListener("input", function() {
        updateWeightValue(this.value);
    });

    heightInput.addEventListener("input", function() {
        updateHeightValue(this.value, unitSelect.value);
    });

    unitSelect.addEventListener("change", function() {
        updateHeightUnit(this.value);
        updateHeightValue(heightInput.value, this.value);
    });

    updateWeightValue(weightInput.value);
    updateHeightValue(heightInput.value, unitSelect.value);
});

function updateWeightValue(value) {
    document.getElementById("weight-value").innerText = `${value} kg`;
}

function updateHeightValue(value, unit) {
    const unitLabel = unit === "cm" ? "cm" : "inch";
    document.getElementById("height-value").innerText = `${value} ${unitLabel}`;
}

function updateHeightUnit(unit) {
    const heightInput = document.getElementById("height");
    if (unit === "cm") {
        heightInput.min = 100;
        heightInput.max = 220;
        heightInput.value = Math.min(Math.max(heightInput.value, 100), 220);
    } else {
        heightInput.min = 40;
        heightInput.max = 90;
        heightInput.value = Math.min(Math.max(heightInput.value, 40), 90);
    }
}

function calculateBMI() {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);
    const unit = document.getElementById("unit").value;

    let heightMeters;
    if (unit === "cm") {
        heightMeters = height / 100;
    } else {
        heightMeters = height * 0.0254;
    }

    const bmi = weight / (heightMeters * heightMeters);
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal Weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    document.getElementById("result-weight").innerText = `${weight} kg`;
    document.getElementById("result-height").innerText = `${height} ${unit}`;
    document.getElementById("result-bmi").innerText = bmi.toFixed(2);
    document.getElementById("result-status").innerText = category;
}
