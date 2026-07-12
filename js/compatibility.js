function calculateCompatibility(info) {

    const ram = parseFloat(info.ram);
    const vram = parseFloat(info.gpuMemory) / 1024;
    const cores = parseInt(info.cores);
    const storage = parseFloat(info.freeStorage);

    let score = 0;
    const recommendations = [];
    const reasons = [];

    // RAM
    if (ram >= 32) score += 40;
    else if (ram >= 16) score += 30;
    else if (ram >= 8) score += 20;
    else score += 10;

    // GPU
    if (vram >= 16) score += 30;
    else if (vram >= 8) score += 25;
    else if (vram >= 4) score += 15;
    else score += 5;

    // CPU
    if (cores >= 16) score += 20;
    else if (cores >= 8) score += 15;
    else if (cores >= 4) score += 10;
    else score += 5;

    // Storage
    if (storage >= 200) score += 10;
    else if (storage >= 100) score += 8;
    else score += 5;

    if (vram >= 8 && ram >= 16) {
        recommendations.push("Llama 3 8B");
        recommendations.push("Gemma 3");
        recommendations.push("Phi-3");
    } else if (vram >= 4) {
        recommendations.push("Gemma 2B");
        recommendations.push("Phi-3 Mini");
        recommendations.push("TinyLlama");
    } else {
        recommendations.push("TinyLlama");
        recommendations.push("Phi-3 Mini");
        recommendations.push("CPU Inference Only");
        reasons.push("GPU VRAM below 4 GB.");
    }

    return {
        score,
        recommendations,
        reasons
    };

}