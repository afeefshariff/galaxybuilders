const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {

    // ==========================================
    // System
    // ==========================================

    getSystemInfo: () =>
        ipcRenderer.invoke("get-system-info"),

    // ==========================================
    // Ollama
    // ==========================================

    checkOllama: () =>
        ipcRenderer.invoke("check-ollama"),

    downloadOllama: () =>
        ipcRenderer.invoke("download-ollama"),

    installOllama: (installerPath) =>
        ipcRenderer.invoke(
            "install-ollama",
            installerPath
        ),

    // ==========================================
    // Models
    // ==========================================

    checkModel: (model) =>
        ipcRenderer.invoke(
            "check-model",
            model
        ),

    downloadModel: (model) =>
        ipcRenderer.invoke(
            "download-model",
            model
        ),

    // ==========================================
    // Chat
    // ==========================================

    chat: (

        message,

        model,

        history,

        deploymentMode

    ) =>

        ipcRenderer.invoke(

            "chat-with-model",

            message,

            model,

            history,

            deploymentMode

        ),

    // ==========================================
    // Utilities
    // ==========================================

    openLink: (url) =>
        ipcRenderer.invoke(
            "open-link",
            url
        )

});