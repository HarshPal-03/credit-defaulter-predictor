const form = document.getElementById("creditForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const loading = document.getElementById("loading");
    const resultBox = document.getElementById("result");

    loading.style.display = "block";
    resultBox.style.display = "none";

    const data = {
        LIMIT_BAL: Number(document.getElementById("LIMIT_BAL").value),
        AGE: Number(document.getElementById("AGE").value),
        PAY_0: Number(document.getElementById("PAY_0").value),
        BILL_AMT1: Number(document.getElementById("BILL_AMT1").value),
        PAY_AMT1: Number(document.getElementById("PAY_AMT1").value),
        SEX: Number(document.getElementById("SEX").value),
        EDUCATION: Number(document.getElementById("EDUCATION").value),
        MARRIAGE: Number(document.getElementById("MARRIAGE").value)
    };

    try {

        const response = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        loading.style.display = "none";
        resultBox.style.display = "block";

        // ======================
        // RISK NORMALIZATION
        // ======================
        let risk = Number(result.risk_probability);
        if (risk <= 1) risk *= 100;
        risk = Math.max(0, Math.min(100, risk));

        // ======================
        // BANKING SCORE MODEL
        // ======================
        let adjustedRisk = Math.pow(risk / 100, 1.2) * 100;

        let creditScore = Math.round(900 - adjustedRisk * 6);
        creditScore = Math.max(300, Math.min(900, creditScore));

        // ======================
        // APPROVAL LOGIC
        // ======================
        let approval = 100 - adjustedRisk;

        let level = "";
        let color = "";
        let message = "";

        if (adjustedRisk < 25) {
            level = "LOW";
            color = "#22c55e";
            message = "Strong approval candidate.";
        }
        else if (adjustedRisk < 50) {
            level = "MEDIUM";
            color = "#facc15";
            message = "Moderate risk, verify documents.";
        }
        else {
            level = "HIGH";
            color = "#ef4444";
            message = "High risk detected.";
        }

        // ======================
        // UI UPDATE
        // ======================
        resultBox.innerHTML = `
            <h2>${result.prediction}</h2>
            <p>Risk: ${adjustedRisk.toFixed(2)}%</p>
            <p>Credit Score: ${creditScore}</p>
        `;

        document.getElementById("riskValue").innerText = Math.round(adjustedRisk) + "%";
        document.getElementById("riskLevel").innerText = level;
        document.getElementById("approvalChance").innerText = Math.round(approval) + "%";
        document.getElementById("healthScore").innerText =
            creditScore >= 750 ? "Excellent" :
            creditScore >= 650 ? "Good" :
            creditScore >= 550 ? "Average" : "Poor";

        document.getElementById("recommendationText").innerText = message;
        document.getElementById("statusValue").innerText = level;

        // ================= INSIGHTS LOGIC =================

let eligibility = "";
let riskDriver = "";
let debtPressure = "";
let finalDecision = "";

if (adjustedRisk < 25) {
    eligibility = "Highly Eligible";
    riskDriver = "Strong repayment history";
    debtPressure = "Low";
    finalDecision = "APPROVED ✅";
}
else if (adjustedRisk < 50) {
    eligibility = "Eligible with Review";
    riskDriver = "Moderate bill utilization";
    debtPressure = "Medium";
    finalDecision = "CONDITIONAL APPROVAL ⚠️";
}
else {
    eligibility = "Not Eligible";
    riskDriver = "High payment delay / debt usage";
    debtPressure = "High";
    finalDecision = "REJECTED ❌";
}

// UPDATE UI
document.getElementById("eligibilityStatus").innerText = eligibility;
document.getElementById("riskDriver").innerText = riskDriver;
document.getElementById("debtPressure").innerText = debtPressure;
document.getElementById("finalDecision").innerText = finalDecision;

        // ======================
        // VISUALS
        // ======================

        const dial = document.querySelector(".credit-dial");

        dial.style.background =
            `conic-gradient(${color} 0% ${adjustedRisk}%, #1f2937 ${adjustedRisk}% 100%)`;

        const gauge = document.getElementById("gaugeFill");
        gauge.style.width = adjustedRisk + "%";
        gauge.style.background = color;

        document.getElementById("gaugeText").innerText =
            `Risk Meter: ${adjustedRisk.toFixed(1)}%`;

    }
    catch (err) {
        loading.style.display = "none";
        resultBox.style.display = "block";
        resultBox.innerHTML = "<h2>Server Error</h2>";
        console.error(err);
    }
});