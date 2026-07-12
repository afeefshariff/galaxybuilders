// ==========================================================
// Galaxy AI
// Models Page
// Part 1 / 2
// ==========================================================

// ==========================================
// Global State
// ==========================================

let hardwareInfo = null;
let selectedModel = null;

// ==========================================
// Initialize
// ==========================================

document.addEventListener(

    "DOMContentLoaded",

    async () => {

        console.log(
            "Models Page Loaded"
        );

        try{

            hardwareInfo =
                await window.electronAPI.getSystemInfo();

            console.log(
                "Hardware:",
                hardwareInfo
            );

            loadPreviousSelection();

            registerEvents();

            updateRecommendations();

        }

        catch(error){

            console.error(

                "Initialization Error:",

                error

            );

            alert(

                "Unable to load hardware information."

            );

        }

    }

);

// ==========================================
// Load Previous Selection
// ==========================================

function loadPreviousSelection(){

    const savedModel =

        localStorage.getItem(

            "selectedModel"

        );

    if(savedModel){

        try{

            selectedModel =

                JSON.parse(savedModel);

        }

        catch{

            selectedModel = null;

        }

    }

}

// ==========================================
// Register Events
// ==========================================

function registerEvents(){

    document

        .getElementById(

            "usecase-select"

        )

        .addEventListener(

            "change",

            updateRecommendations

        );

    document

        .getElementById(

            "deployment-select"

        )

        .addEventListener(

            "change",

            updateRecommendations

        );

    document

        .getElementById(

            "model-search"

        )

        .addEventListener(

            "input",

            updateRecommendations

        );

    const continueButton =

        document.getElementById(

            "continue-button"

        );

    continueButton.disabled =

        selectedModel === null;

    continueButton.addEventListener(

        "click",

        () => {

            if(

                !selectedModel

            ){

                return;

            }

            window.location.href =

                "deployment.html";

        }

    );

}

// ==========================================
// Refresh Recommendations
// ==========================================

function updateRecommendations(){

    if(

        !hardwareInfo

    ){

        return;

    }

    const useCase =

        document.getElementById(

            "usecase-select"

        ).value;

    const deployment =

        document.getElementById(

            "deployment-select"

        ).value;

    const search =

        document

            .getElementById(

                "model-search"

            )

            .value

            .trim()

            .toLowerCase();

    const filteredModels =

        modelDatabase.filter(

            model => {

                if(

                    search === ""

                ){

                    return true;

                }

                return (

                    model.name

                        .toLowerCase()

                        .includes(search)

                    ||

                    model.family

                        .toLowerCase()

                        .includes(search)

                    ||

                    model.developer

                        .toLowerCase()

                        .includes(search)

                );

            }

        );

    const results =

        recommendModels(

            filteredModels,

            hardwareInfo,

            useCase,

            deployment

        );

    renderModels(results);

}

// ==========================================================
// Render Models
// ==========================================================

function renderModels(results){

    const recommendedContainer =

        document.getElementById(

            "recommended-models"

        );

    const compatibleContainer =

        document.getElementById(

            "all-models"

        );

    recommendedContainer.innerHTML = "";

    compatibleContainer.innerHTML = "";

    results.recommended.forEach(item=>{

        recommendedContainer.appendChild(

            createCard(

                item.model,

                true

            )

        );

    });

    results.compatible.forEach(item=>{

        compatibleContainer.appendChild(

            createCard(

                item.model,

                false

            )

        );

    });

}

// ==========================================================
// Create Model Card
// ==========================================================

function createCard(model,isRecommended){

    const card =

        document.createElement("div");

    card.className =

        "model-card";

    card.innerHTML = `

        <span class="model-badge">

            ${

                isRecommended

                ?

                "⭐ Recommended"

                :

                model.category

            }

        </span>

        <h3>${model.name}</h3>

        <p class="model-family">

            ${model.developer}

        </p>

        <div class="model-info">

            <div>

                <small>Parameters</small>

                <span>${model.parameters}</span>

            </div>

            <div>

                <small>RAM</small>

                <span>${model.recommendedRAM} GB</span>

            </div>

            <div>

                <small>Device</small>

                <span>${model.device.join(" / ")}</span>

            </div>

            <div>

                <small>Speed</small>

                <span>${model.speed}</span>

            </div>

        </div>

        <button class="primary-button select-model">

            Select Model

        </button>

    `;

    const button =

        card.querySelector(

            ".select-model"

        );

    // Restore previously selected model

    if(

        selectedModel &&

        selectedModel.id === model.id

    ){

        button.textContent =

            "✔ Selected";

        button.classList.add(

            "selected"

        );

    }

    button.addEventListener(

        "click",

        ()=>{

            selectModel(

                model,

                button

            );

        }

    );

    return card;

}

// ==========================================================
// Select Model
// ==========================================================

function selectModel(model,button){

    document

        .querySelectorAll(

            ".select-model"

        )

        .forEach(btn=>{

            btn.textContent =

                "Select Model";

            btn.classList.remove(

                "selected"

            );

        });

    button.textContent =

        "✔ Selected";

    button.classList.add(

        "selected"

    );

    selectedModel = model;

    // Save model

    localStorage.setItem(

        "selectedModel",

        JSON.stringify(model)

    );

    // Save deployment mode

    const deploymentMode =

        document

            .getElementById(

                "deployment-select"

            )

            .value;

    localStorage.setItem(

        "deploymentMode",

        deploymentMode

    );

    // Update selected card

    const info =

        document.getElementById(

            "selected-model"

        );

    if(info){

        info.innerHTML = `

            <strong>${model.name}</strong><br>

            ${model.developer}<br>

            ${model.parameters}<br>

            Recommended RAM: ${model.recommendedRAM} GB

        `;

    }

    // Enable continue

    document

        .getElementById(

            "continue-button"

        )

        .disabled = false;

    console.log(

        "Selected Model:",

        model

    );

}

// ==========================================================
// End of File
// ==========================================================