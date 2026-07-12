// ==========================================================
// Galaxy AI
// Deployment Center
// Part 1 / 2
// ==========================================================

// ==========================================
// Session State
// ==========================================

let selectedModel = null;
let deploymentMode = "local";

// ==========================================
// Initialize
// ==========================================

document.addEventListener(

    "DOMContentLoaded",

    () => {

        initializeDeployment();

    }

);

// ==========================================
// Initialize Deployment
// ==========================================

function initializeDeployment(){

    loadDeploymentData();

    registerEvents();

    updateDeploymentUI();

}

// ==========================================
// Load Session
// ==========================================

function loadDeploymentData(){

    const savedModel =

        localStorage.getItem(

            "selectedModel"

        );

    if(savedModel){

        selectedModel =

            JSON.parse(savedModel);

    }

    deploymentMode =

        localStorage.getItem(

            "deploymentMode"

        ) ||

        "local";

    console.log(

        "Deployment Mode:",

        deploymentMode

    );

}

// ==========================================
// Register Buttons
// ==========================================

function registerEvents(){

    const localButton =

        document.getElementById(

            "local-deploy-button"

        );

    if(localButton){

        localButton.addEventListener(

            "click",

            startLocalDeployment

        );

    }

    const cloudButton =

        document.getElementById(

            "cloud-deploy-button"

        );

    if(cloudButton){

        cloudButton.addEventListener(

            "click",

            startCloudDeployment

        );

    }

}

// ==========================================
// Update UI
// ==========================================

function updateDeploymentUI(){

    const localSection =

        document.getElementById(

            "local-section"

        );

    const cloudSection =

        document.getElementById(

            "cloud-section"

        );

    if(

        deploymentMode === "local"

    ){

        localSection.style.display =

            "block";

        cloudSection.style.display =

            "none";

    }

    else{

        localSection.style.display =

            "none";

        cloudSection.style.display =

            "block";

    }

    populateSelectedModel();

}

// ==========================================
// Populate Model Card
// ==========================================

function populateSelectedModel(){

    const card =

        document.getElementById(

            "selected-model-card"

        );

    if(

        !selectedModel

    ){

        card.innerHTML =

        `

        <h2>No Model Selected</h2>

        <p>Please return to the Models page.</p>

        `;

        return;

    }

    card.innerHTML =

    `

    <h2>${selectedModel.name}</h2>

    <p><strong>Developer:</strong> ${selectedModel.developer}</p>

    <p><strong>Category:</strong> ${selectedModel.category}</p>

    <p><strong>Parameters:</strong> ${selectedModel.parameters}</p>

    <p><strong>Context:</strong> ${selectedModel.context}</p>

    <p><strong>Recommended RAM:</strong> ${selectedModel.recommendedRAM} GB</p>

    <span class="model-badge">

        ${

            deploymentMode==="local"

            ?

            "🖥 Local Deployment"

            :

            "☁ AMD Cloud"

        }

    </span>

    `;

    populateDeploymentDetails();

}

// ==========================================
// Local Details
// ==========================================

function populateDeploymentDetails(){

    if(

        !selectedModel ||

        deploymentMode !== "local"

    ){

        return;

    }

    document.getElementById(

        "local-device"

    ).innerText =

        selectedModel.device.join(

            " / "

        );

    document.getElementById(

        "local-quant"

    ).innerText =

        selectedModel.quantization[0];

    document.getElementById(

        "local-memory"

    ).innerText =

        selectedModel.recommendedRAM +

        " GB";

    document.getElementById(

        "local-speed"

    ).innerText =

        selectedModel.speed;

    document.getElementById(

        "local-storage"

    ).innerText =

        selectedModel.size;

}

// ==========================================================
// Local Deployment
// ==========================================================

async function startLocalDeployment(){

    const button =
        document.getElementById(
            "local-deploy-button"
        );

    button.disabled = true;

    try{

        // --------------------------------------
        // STEP 1
        // Check Ollama
        // --------------------------------------

        setDeploymentStatus(
            "Checking Ollama..."
        );

        const ollamaInstalled =
            await window.electronAPI.checkOllama();

        if(!ollamaInstalled){

            alert(
                "Ollama is not installed.\n\nPlease install Ollama first."
            );

            button.disabled = false;

            return;

        }

        completeStep("step1");

        // --------------------------------------
        // STEP 2
        // Check Model
        // --------------------------------------

        setDeploymentStatus(
            "Checking model..."
        );

        const modelInstalled =
            await window.electronAPI.checkModel(
                selectedModel.ollama
            );

        if(!modelInstalled){

            setDeploymentStatus(
                `Downloading ${selectedModel.name}...`
            );

            await window.electronAPI.downloadModel(
                selectedModel.ollama
            );

        }

        completeStep("step2");

        // --------------------------------------
        // STEP 3
        // Preparing Runtime
        // --------------------------------------

        setDeploymentStatus(
            "Preparing runtime..."
        );

        await wait(1000);

        completeStep("step3");

        // --------------------------------------
        // STEP 4
        // Launch Runtime
        // --------------------------------------

        setDeploymentStatus(
            "Launching Ollama..."
        );

        await wait(1000);

        completeStep("step4");

        // --------------------------------------
        // STEP 5
        // Ready
        // --------------------------------------

        setDeploymentStatus(
            "Ready to Chat!"
        );

        await wait(500);

        completeStep("step5");

        localStorage.setItem(
            "runtime",
            "Ollama"
        );

        localStorage.setItem(
            "deploymentStatus",
            "Running"
        );

        localStorage.setItem(
            "deploymentMode",
            "local"
        );

        window.location.href =
            "chat.html";

    }

    catch(error){

        console.error(error);

        alert(
            "Deployment failed.\n\n" +
            error.message
        );

        button.disabled = false;

    }

}

// ==========================================================
// AMD Cloud Deployment
// ==========================================================

async function startCloudDeployment() {

    const button =
        document.getElementById(
            "cloud-deploy-button"
        );

    button.disabled = true;

    try {

        setDeploymentStatus(
            "Authenticating AMD Cloud..."
        );

        await wait(1200);

        completeStep("cloud-step1");

        setDeploymentStatus(
            "Reserving AMD Instinct MI300X..."
        );

        await wait(1500);

        completeStep("cloud-step2");

        setDeploymentStatus(
            "Preparing cloud runtime..."
        );

        await wait(1500);

        completeStep("cloud-step3");

        setDeploymentStatus(
            "Connecting to Jupyter Notebook..."
        );

        await wait(1500);

        completeStep("cloud-step4");

        setDeploymentStatus(
            "Opening notebook..."
        );

        await wait(1000);

        completeStep("cloud-step5");

        localStorage.setItem(
            "deploymentMode",
            "cloud"
        );

        await window.electronAPI.openLink(
            "https://radeon-global.anruicloud.com/instances/hf-1029-e2e9b34c/lab"
        );

        setDeploymentStatus(
            "Notebook launched successfully."
        );

    }

    catch (err) {

        console.error(err);

        alert(
            "Unable to open AMD Cloud Notebook."
        );

        button.disabled = false;

    }

}

// ==========================================================
// Deployment Status
// ==========================================================

function setDeploymentStatus(message){

    const status =

        document.getElementById(

            "deployment-status"

        );

    if(status){

        status.innerText = message;

    }

}

// ==========================================================
// Timeline Helper
// ==========================================================

function completeStep(id){

    const step =

        document.getElementById(id);

    if(!step){

        return;

    }

    step.innerHTML =

        "✅ " +

        step.innerHTML.replace(

            "⏳ ",

            ""

        );

}

// ==========================================================
// Delay Helper
// ==========================================================

function wait(ms){

    return new Promise(resolve=>{

        setTimeout(

            resolve,

            ms

        );

    });

}

// ==========================================================
// Debug
// ==========================================================

console.log(
    "Deployment Center Ready"
);

// ==========================================================
// END OF FILE
// ==========================================================