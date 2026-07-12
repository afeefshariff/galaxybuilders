function generateDeploymentPlan(info, compatibility) {

    const ram = parseFloat(info.ram);
    const vram = info.gpuMemory / 1024;

    let plan = {};

    if (vram >= 8) {

        plan.model = "Llama 3 8B";
        plan.device = "GPU";
        plan.quantization = "Q5_K_M";
        plan.speed = "40-60 Tokens/sec";
        plan.memory = "8 GB";
        plan.power = "Medium";
        plan.status = "🟢 Ready";

    }

    else if (vram >= 4) {

        plan.model = "Gemma 2B";
        plan.device = "GPU";
        plan.quantization = "Q4_K_M";
        plan.speed = "25-35 Tokens/sec";
        plan.memory = "4 GB";
        plan.power = "Low";
        plan.status = "🟢 Ready";

    }

    else {

        plan.model = "TinyLlama";
        plan.device = "CPU";
        plan.quantization = "Q4_K_M";
        plan.speed = "10-20 Tokens/sec";
        plan.memory = "3 GB";
        plan.power = "Low";
        plan.status = "🟢 Ready";

    }

    return plan;

}