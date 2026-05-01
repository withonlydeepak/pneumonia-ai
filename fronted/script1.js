const data = JSON.parse(localStorage.getItem("result"));

const prediction = document.getElementById("prediction");
const confidence = document.getElementById("confidence");
const xrayImage = document.getElementById("xrayImage");
const card = document.getElementById("resultCard");
const heatmap = document.getElementById("heatmapImage");

// SAFETY CHECK
if (!data) {
    alert("No result found ❌");
}

// SET VALUES
if (prediction && confidence) {
    prediction.innerText = data.prediction;
    confidence.innerText = data.confidence;
}

// SHOW ORIGINAL IMAGE
const preview = localStorage.getItem("preview");
if (preview && xrayImage) {
    xrayImage.src = preview;
}

// COLOR LOGIC
if (data && data.prediction === "Normal" && card) {
    card.style.background = "rgba(0,255,150,0.1)";
    card.style.border = "1px solid rgba(0,255,150,0.4)";
    card.style.boxShadow = "0 0 30px rgba(0,255,150,0.4)";
}

// HEATMAP
if (heatmap) {
    if (data && data.heatmap) {
        heatmap.src = data.heatmap;
    } else {
        heatmap.src = "https://i.imgur.com/8Km9tLL.png"; // fallback
    }
}