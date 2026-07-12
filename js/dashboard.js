window.addEventListener("DOMContentLoaded", async () => {

    function updateText(id, value) {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = value;

        }

    }

    try {

        const info = await window.electronAPI.getSystemInfo();

        console.log("Dashboard System Info:", info);

        const compatibility = calculateCompatibility(info);

        console.log("Compatibility:", compatibility);

        const deployment = generateDeploymentPlan(info, compatibility);

        console.log("Deployment:", deployment);

        // ===========================
        // Top Cards
        // ===========================

        updateText("dashboard-cpu", info.cpu);

        updateText("dashboard-cpu-usage", info.cpuUsage + "% Usage");

        updateText("dashboard-gpu", info.gpu);

        updateText("dashboard-vram", info.gpuMemory + " MB VRAM");

        updateText("dashboard-ram", info.ram + " GB");

        updateText("dashboard-ram-used", info.ramUsed + "% Used");

        updateText("dashboard-score", compatibility.score + "%");

        updateText("dashboard-model", deployment.model);

        // ===========================
        // Deployment Status
        // ===========================

        updateText("dashboard-status", deployment.status);

        updateText("dashboard-device", deployment.device);

        updateText("dashboard-quant", deployment.quantization);

        // ===========================
        // System Summary
        // ===========================

        updateText("dashboard-os", info.os);

        updateText("dashboard-storage", info.storage + " GB");

        updateText("dashboard-free-storage", info.freeStorage + " GB");

    }

    catch(error){

        console.error(error);

    }

});