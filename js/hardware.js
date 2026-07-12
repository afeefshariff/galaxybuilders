window.addEventListener("DOMContentLoaded", async () => {

    function updateText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}

    try {

        const info = await window.electronAPI.getSystemInfo();

        console.log("System Info:", info);
            
        // ADD THESE TWO LINES
       const compatibility = calculateCompatibility(info);

console.log("Compatibility:", compatibility);


        // Recommendation list
const recommendationList =
    document.getElementById("recommendation-list");

recommendationList.innerHTML =
    compatibility.recommendations
        .map(item => `<p>${item}</p>`)
        .join("");

// Analysis reason
const analysisReason =
    document.getElementById("analysis-reason");

if (compatibility.reasons.length > 0) {

    analysisReason.innerHTML =
        compatibility.reasons
            .map(reason => `<p>⚠ ${reason}</p>`)
            .join("");

} else {

    analysisReason.innerHTML =
        "<p>✅ Your system can efficiently run the recommended models.</p>";

}

         document.getElementById("ai-score").textContent =
    compatibility.score + "%";

let summary = "";

if (compatibility.score >= 80) {

    summary = "Excellent for large AI models.";

}
else if (compatibility.score >= 60) {

    summary = "Good for medium-sized AI models.";

}
else if (compatibility.score >= 40) {

    summary = "Suitable for lightweight AI models.";

}
else {

    summary = "Entry-level AI capability.";

}

document.getElementById("ai-summary").textContent = summary;

        

        document.getElementById("cpu-name").textContent = info.cpu;

        document.getElementById("cpu-cores").textContent = `${info.cores} Cores`;

        document.getElementById("gpu-name").textContent = info.gpu;

        document.getElementById("ram-total").textContent = `${info.ram} GB`;

        document.getElementById("storage-total").textContent =
    info.storage + " GB";

document.getElementById("storage-free").textContent =
    info.freeStorage + " GB Free";

    } catch (error) {

        console.error(error);

    }

});