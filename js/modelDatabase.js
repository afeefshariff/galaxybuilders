const modelDatabase = [
    /* ===========================================================
   TINY MODELS
   Optimized for CPU inference and low-end hardware.
=========================================================== */

{
    id: "tinyllama-1.1b",

    name: "TinyLlama 1.1B",

    developer: "TinyLlama Team",

    family: "TinyLlama",

    category: "Tiny",

    ollama: "tinyllama",

    runtime: ["ollama"],

    parameters: "1.1B",

    size: "0.8 GB",

    minRAM: 3,

    recommendedRAM: 4,

    minVRAM: 0,

    recommendedVRAM: 2,

    device: ["CPU","GPU"],

    quantization: [
        "Q4_K_M",
        "Q5_K_M"
    ],

    context: "2K",

    speed: "Very Fast",

    reasoning: 2,

    coding: 2,

    creativity: 3,

    multilingual: 2,

    useCases: [
        "General Chat",
        "Education",
        "Offline AI",
        "Basic Assistant"
    ],

    strengths: [
        "Excellent CPU performance",
        "Extremely lightweight",
        "Fast inference"
    ],

    weaknesses: [
        "Weak reasoning",
        "Limited coding ability"
    ],

    license: "Apache 2.0",

    released: "2024",

    download: "https://ollama.com/library/tinyllama",

    deployment: "Ollama",

    description:
        "One of the best ultra-lightweight local language models."
},

{
    id: "qwen2-0.5b",

    name: "Qwen2 0.5B",

    developer: "Alibaba",

    family: "Qwen2",

    category: "Tiny",

    ollama: "qwen2:0.5b",

    runtime: ["ollama"],

    parameters: "0.5B",

    size: "500 MB",

    minRAM: 2,

    recommendedRAM: 3,

    minVRAM: 0,

    recommendedVRAM: 2,

    device: ["CPU","GPU"],

    quantization: [
        "Q4_K_M"
    ],

    context: "32K",

    speed: "Very Fast",

    reasoning: 2,

    coding: 2,

    creativity: 3,

    multilingual: 5,

    useCases: [
        "Translation",
        "Education",
        "General Chat"
    ],

    strengths: [
        "Large context window",
        "Excellent multilingual support",
        "Very efficient"
    ],

    weaknesses: [
        "Limited reasoning"
    ],

    license: "Apache 2.0",

    released: "2024",

    download: "https://ollama.com/library/qwen2",

    deployment: "Ollama",

    description:
        "Compact multilingual language model optimized for edge devices."
},

{
    id: "qwen2-1.5b",

    name: "Qwen2 1.5B",

    developer: "Alibaba",

    family: "Qwen2",

    category: "Tiny",

    ollama: "qwen2:1.5b",

    runtime: ["ollama"],

    parameters: "1.5B",

    size: "1.0 GB",

    minRAM: 4,

    recommendedRAM: 6,

    minVRAM: 2,

    recommendedVRAM: 4,

    device: ["CPU","GPU"],

    quantization: [
        "Q4_K_M",
        "Q5_K_M"
    ],

    context: "32K",

    speed: "Very Fast",

    reasoning: 3,

    coding: 3,

    creativity: 4,

    multilingual: 5,

    useCases: [
        "General Chat",
        "Programming",
        "Translation",
        "Writing"
    ],

    strengths: [
        "Excellent multilingual abilities",
        "Large context window",
        "Very capable for its size"
    ],

    weaknesses: [
        "Average logical reasoning"
    ],

    license: "Apache 2.0",

    released: "2024",

    download: "https://ollama.com/library/qwen2",

    deployment: "Ollama",

    description:
        "Powerful lightweight multilingual language model."
},

/* ===========================================================
   SMALL MODELS
   Best balance of quality and performance.
=========================================================== */

{
    id: "phi3-mini",

    name: "Phi-3 Mini",

    developer: "Microsoft",

    family: "Phi-3",

    category: "Small",

    ollama: "phi3:mini",

    runtime: ["ollama","amd-cloud"],

    parameters: "3.8B",

    size: "2.3 GB",

    minRAM: 6,

    recommendedRAM: 8,

    minVRAM: 4,

    recommendedVRAM: 6,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"128K",

    speed:"Very Fast",

    reasoning:4,

    coding:4,

    creativity:4,

    multilingual:4,

    useCases:[
        "General Chat",
        "Programming",
        "Education",
        "Writing"
    ],

    strengths:[
        "Excellent reasoning",
        "Very strong coding",
        "Huge context window"
    ],

    weaknesses:[
        "Slightly slower than Tiny models"
    ],

    license:"MIT",

    released:"2024",

    download:"https://ollama.com/library/phi3",

    deployment:"Ollama",

    description:
        "Microsoft's highly capable lightweight language model."
},

{
    id:"gemma2-2b",

    name:"Gemma 2 2B",

    developer:"Google",

    family:"Gemma",

    category:"Small",

    ollama:"gemma2:2b",

    runtime:["ollama","amd-cloud"],

    parameters:"2B",

    size:"1.7 GB",

    minRAM:6,

    recommendedRAM:8,

    minVRAM:4,

    recommendedVRAM:6,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"8K",

    speed:"Very Fast",

    reasoning:4,

    coding:3,

    creativity:4,

    multilingual:3,

    useCases:[
        "General Chat",
        "Writing",
        "Education"
    ],

    strengths:[
        "Excellent instruction following",
        "Fast inference"
    ],

    weaknesses:[
        "Smaller context window"
    ],

    license:"Gemma",

    released:"2024",

    download:"https://ollama.com/library/gemma2",

    deployment:"Ollama",

    description:
        "Google's lightweight open language model."
},

{
    id:"gemma3-4b",

    name:"Gemma 3 4B",

    developer:"Google",

    family:"Gemma",

    category:"Small",

    ollama:"gemma3:4b",

    runtime:["ollama","amd-cloud"],

    parameters:"4B",

    size:"2.8 GB",

    minRAM:8,

    recommendedRAM:12,

    minVRAM:6,

    recommendedVRAM:8,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"128K",

    speed:"Fast",

    reasoning:5,

    coding:4,

    creativity:5,

    multilingual:4,

    useCases:[
        "General Chat",
        "Writing",
        "Programming",
        "Research"
    ],

    strengths:[
        "Outstanding reasoning",
        "Long context",
        "High quality responses"
    ],

    weaknesses:[
        "Requires more RAM"
    ],

    license:"Gemma",

    released:"2025",

    download:"https://ollama.com/library/gemma3",

    deployment:"Ollama",

    description:
        "Google's latest compact flagship language model."
},

{
    id:"llama3.2-1b",

    name:"Llama 3.2 1B",

    developer:"Meta",

    family:"Llama",

    category:"Small",

    ollama:"llama3.2:1b",

    runtime:["ollama","amd-cloud"],

    parameters:"1B",

    size:"1.2 GB",

    minRAM:4,

    recommendedRAM:6,

    minVRAM:2,

    recommendedVRAM:4,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Very Fast",

    reasoning:3,

    coding:3,

    creativity:4,

    multilingual:4,

    useCases:[
        "Assistant",
        "Writing",
        "Education"
    ],

    strengths:[
        "Very efficient",
        "Excellent instruction following"
    ],

    weaknesses:[
        "Limited complex reasoning"
    ],

    license:"Llama 3.2 Community",

    released:"2024",

    download:"https://ollama.com/library/llama3.2",

    deployment:"Ollama",

    description:
        "Meta's smallest Llama 3.2 model."
},

{
    id:"llama3.2-3b",

    name:"Llama 3.2 3B",

    developer:"Meta",

    family:"Llama",

    category:"Small",

    ollama:"llama3.2:3b",

    runtime:["ollama","amd-cloud"],

    parameters:"3B",

    size:"2.4 GB",

    minRAM:8,

    recommendedRAM:12,

    minVRAM:6,

    recommendedVRAM:8,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"128K",

    speed:"Fast",

    reasoning:5,

    coding:4,

    creativity:5,

    multilingual:5,

    useCases:[
        "General Chat",
        "Coding",
        "Writing",
        "Research"
    ],

    strengths:[
        "Excellent reasoning",
        "High quality outputs",
        "Very long context"
    ],

    weaknesses:[
        "Needs moderate RAM"
    ],

    license:"Llama 3.2 Community",

    released:"2024",

    download:"https://ollama.com/library/llama3.2",

    deployment:"Ollama",

    description:
        "Meta's most capable lightweight Llama model."
},

{
    id:"qwen2.5-3b",

    name:"Qwen2.5 3B",

    developer:"Alibaba",

    family:"Qwen",

    category:"Small",

    ollama:"qwen2.5:3b",

    runtime:["ollama","amd-cloud"],

    parameters:"3B",

    size:"2.2 GB",

    minRAM:8,

    recommendedRAM:10,

    minVRAM:6,

    recommendedVRAM:8,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Fast",

    reasoning:4,

    coding:4,

    creativity:4,

    multilingual:5,

    useCases:[
        "Programming",
        "Translation",
        "General Chat"
    ],

    strengths:[
        "Excellent multilingual support",
        "Strong coding"
    ],

    weaknesses:[
        "Average creative writing"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/qwen2.5",

    deployment:"Ollama",

    description:
        "Compact multilingual coding-focused model."
},

{
    id:"qwen2.5-7b",

    name:"Qwen2.5 7B",

    developer:"Alibaba",

    family:"Qwen",

    category:"Small",

    ollama:"qwen2.5:7b",

    runtime:["ollama","amd-cloud"],

    parameters:"7B",

    size:"4.7 GB",

    minRAM:12,

    recommendedRAM:16,

    minVRAM:8,

    recommendedVRAM:10,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"128K",

    speed:"Fast",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Programming",
        "Research",
        "General Chat",
        "Writing"
    ],

    strengths:[
        "Outstanding coding",
        "Very long context",
        "Excellent multilingual support"
    ],

    weaknesses:[
        "Higher memory usage"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/qwen2.5",

    deployment:"Ollama",

    description:
        "One of the strongest open 7B language models."
},

{
    id:"mistral-7b",

    name:"Mistral 7B",

    developer:"Mistral AI",

    family:"Mistral",

    category:"Small",

    ollama:"mistral:7b",

    runtime:["ollama","amd-cloud"],

    parameters:"7B",

    size:"4.1 GB",

    minRAM:12,

    recommendedRAM:16,

    minVRAM:8,

    recommendedVRAM:10,

    device:["CPU","GPU"],

    quantization:[
        "Q4_K_M",
        "Q5_K_M"
    ],

    context:"32K",

    speed:"Fast",

    reasoning:5,

    coding:4,

    creativity:5,

    multilingual:4,

    useCases:[
        "General Chat",
        "Writing",
        "Programming"
    ],

    strengths:[
        "Very balanced model",
        "Excellent instruction following"
    ],

    weaknesses:[
        "Smaller context than newer models"
    ],

    license:"Apache 2.0",

    released:"2023",

    download:"https://ollama.com/library/mistral",

    deployment:"Ollama",

    description:
        "One of the most popular open-source language models."
},

/* ===========================================================
   MEDIUM MODELS
   High-quality models for professional workloads.
=========================================================== */

{
    id:"llama3.1-8b",

    name:"Llama 3.1 8B",

    developer:"Meta",

    family:"Llama",

    category:"Medium",

    ollama:"llama3.1:8b",

    runtime:["ollama","amd-cloud"],

    parameters:"8B",

    size:"4.9 GB",

    minRAM:16,

    recommendedRAM:24,

    minVRAM:8,

    recommendedVRAM:12,

    device:["CPU","GPU"],

    quantization:["Q4_K_M","Q5_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "General Chat",
        "Programming",
        "Research",
        "Writing"
    ],

    strengths:[
        "Excellent all-round performance",
        "Long context",
        "Strong instruction following"
    ],

    weaknesses:[
        "Requires significant RAM"
    ],

    license:"Llama 3.1 Community",

    released:"2024",

    download:"https://ollama.com/library/llama3.1",

    deployment:"Ollama",

    description:
        "Meta's flagship 8B open language model."
},

{
    id:"gemma3-12b",

    name:"Gemma 3 12B",

    developer:"Google",

    family:"Gemma",

    category:"Medium",

    ollama:"gemma3:12b",

    runtime:["ollama","amd-cloud"],

    parameters:"12B",

    size:"8.1 GB",

    minRAM:20,

    recommendedRAM:24,

    minVRAM:10,

    recommendedVRAM:16,

    device:["CPU","GPU"],

    quantization:["Q4_K_M","Q5_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Research",
        "Programming",
        "Writing",
        "General Chat"
    ],

    strengths:[
        "Outstanding reasoning",
        "Very long context",
        "Excellent accuracy"
    ],

    weaknesses:[
        "Higher hardware requirements"
    ],

    license:"Gemma",

    released:"2025",

    download:"https://ollama.com/library/gemma3",

    deployment:"Ollama",

    description:
        "Google's high-performance 12B flagship model."
},

{
    id:"qwen2.5-14b",

    name:"Qwen2.5 14B",

    developer:"Alibaba",

    family:"Qwen",

    category:"Medium",

    ollama:"qwen2.5:14b",

    runtime:["ollama","amd-cloud"],

    parameters:"14B",

    size:"9.2 GB",

    minRAM:20,

    recommendedRAM:24,

    minVRAM:12,

    recommendedVRAM:16,

    device:["CPU","GPU"],

    quantization:["Q4_K_M","Q5_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Programming",
        "Research",
        "Translation",
        "General Chat"
    ],

    strengths:[
        "Excellent coding",
        "Outstanding multilingual support",
        "Long context"
    ],

    weaknesses:[
        "Large download size"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/qwen2.5",

    deployment:"Ollama",

    description:
        "Alibaba's flagship 14B multilingual language model."
},

{
    id:"phi3-medium",

    name:"Phi-3 Medium",

    developer:"Microsoft",

    family:"Phi-3",

    category:"Medium",

    ollama:"phi3:medium",

    runtime:["ollama","amd-cloud"],

    parameters:"14B",

    size:"7.9 GB",

    minRAM:20,

    recommendedRAM:24,

    minVRAM:10,

    recommendedVRAM:16,

    device:["CPU","GPU"],

    quantization:["Q4_K_M","Q5_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:4,

    multilingual:4,

    useCases:[
        "Programming",
        "Education",
        "Research",
        "Assistant"
    ],

    strengths:[
        "Strong reasoning",
        "Excellent coding",
        "Large context"
    ],

    weaknesses:[
        "Slightly weaker multilingual performance"
    ],

    license:"MIT",

    released:"2024",

    download:"https://ollama.com/library/phi3",

    deployment:"Ollama",

    description:
        "Microsoft's professional-grade Phi model."
},

{
    id:"deepseek-r1-8b",

    name:"DeepSeek R1 8B",

    developer:"DeepSeek AI",

    family:"DeepSeek R1",

    category:"Medium",

    ollama:"deepseek-r1:8b",

    runtime:["ollama","amd-cloud"],

    parameters:"8B",

    size:"5.1 GB",

    minRAM:16,

    recommendedRAM:24,

    minVRAM:8,

    recommendedVRAM:12,

    device:["CPU","GPU"],

    quantization:["Q4_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:4,

    multilingual:4,

    useCases:[
        "Reasoning",
        "Programming",
        "Mathematics",
        "Research"
    ],

    strengths:[
        "Excellent logical reasoning",
        "Strong mathematics",
        "Very good coding"
    ],

    weaknesses:[
        "Slower due to reasoning process"
    ],

    license:"MIT",

    released:"2025",

    download:"https://ollama.com/library/deepseek-r1",

    deployment:"Ollama",

    description:
        "Reasoning-focused distilled DeepSeek model."
},

{
    id:"deepseek-r1-14b",

    name:"DeepSeek R1 14B",

    developer:"DeepSeek AI",

    family:"DeepSeek R1",

    category:"Medium",

    ollama:"deepseek-r1:14b",

    runtime:["ollama","amd-cloud"],

    parameters:"14B",

    size:"9.0 GB",

    minRAM:24,

    recommendedRAM:32,

    minVRAM:12,

    recommendedVRAM:16,

    device:["CPU","GPU"],

    quantization:["Q4_K_M"],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Advanced Reasoning",
        "Programming",
        "Research",
        "Mathematics"
    ],

    strengths:[
        "Outstanding reasoning",
        "Top-tier coding",
        "Excellent benchmark performance"
    ],

    weaknesses:[
        "Higher memory requirements"
    ],

    license:"MIT",

    released:"2025",

    download:"https://ollama.com/library/deepseek-r1",

    deployment:"Ollama",

    description:
        "High-performance reasoning model distilled from DeepSeek R1."
},

{
    id:"codellama-13b",

    name:"CodeLlama 13B",

    developer:"Meta",

    family:"CodeLlama",

    category:"Medium",

    ollama:"codellama:13b",

    runtime:["ollama","amd-cloud"],

    parameters:"13B",

    size:"8.4 GB",

    minRAM:20,

    recommendedRAM:24,

    minVRAM:10,

    recommendedVRAM:16,

    device:["CPU","GPU"],

    quantization:["Q4_K_M","Q5_K_M"],

    context:"16K",

    speed:"Moderate",

    reasoning:4,

    coding:5,

    creativity:3,

    multilingual:3,

    useCases:[
        "Programming",
        "Code Review",
        "Debugging"
    ],

    strengths:[
        "Excellent code generation",
        "Strong debugging capabilities"
    ],

    weaknesses:[
        "Not optimized for general conversation"
    ],

    license:"Llama 2 Community",

    released:"2023",

    download:"https://ollama.com/library/codellama",

    deployment:"Ollama",

    description:
        "Meta's specialized model for software development."
},

/* ===========================================================
   LARGE MODELS
   Enterprise-grade models designed for AMD GPU Cloud.
=========================================================== */

{
    id:"llama3.3-70b",

    name:"Llama 3.3 70B",

    developer:"Meta",

    family:"Llama",

    category:"Large",

    ollama:"llama3.3:70b",

    runtime:["amd-cloud"],

    parameters:"70B",

    size:"43 GB",

    minRAM:64,

    recommendedRAM:128,

    minVRAM:48,

    recommendedVRAM:80,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Enterprise AI",
        "Research",
        "Coding",
        "Agents"
    ],

    strengths:[
        "Excellent reasoning",
        "Outstanding coding",
        "Production ready"
    ],

    weaknesses:[
        "Requires server-class hardware"
    ],

    license:"Llama 3.3 Community",

    released:"2024",

    download:"https://ollama.com/library/llama3.3",

    deployment:"AMD Cloud",

    description:
        "Meta's flagship open-source language model."
},

{
    id:"qwen2.5-32b",

    name:"Qwen2.5 32B",

    developer:"Alibaba",

    family:"Qwen",

    category:"Large",

    ollama:"qwen2.5:32b",

    runtime:["amd-cloud"],

    parameters:"32B",

    size:"20 GB",

    minRAM:48,

    recommendedRAM:96,

    minVRAM:32,

    recommendedVRAM:48,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Enterprise Chat",
        "Programming",
        "Research",
        "Translation"
    ],

    strengths:[
        "Excellent multilingual support",
        "Outstanding coding",
        "Long context"
    ],

    weaknesses:[
        "Large memory footprint"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/qwen2.5",

    deployment:"AMD Cloud",

    description:
        "Alibaba's enterprise-grade multilingual language model."
},

{
    id:"qwen2.5-72b",

    name:"Qwen2.5 72B",

    developer:"Alibaba",

    family:"Qwen",

    category:"Large",

    ollama:"qwen2.5:72b",

    runtime:["amd-cloud"],

    parameters:"72B",

    size:"44 GB",

    minRAM:96,

    recommendedRAM:128,

    minVRAM:64,

    recommendedVRAM:96,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Enterprise AI",
        "Research",
        "Agents",
        "Coding"
    ],

    strengths:[
        "Top-tier multilingual performance",
        "Excellent reasoning",
        "Very long context"
    ],

    weaknesses:[
        "Requires enterprise GPU hardware"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/qwen2.5",

    deployment:"AMD Cloud",

    description:
        "Alibaba's flagship 72B language model."
},

{
    id:"gemma3-27b",

    name:"Gemma 3 27B",

    developer:"Google",

    family:"Gemma",

    category:"Large",

    ollama:"gemma3:27b",

    runtime:["amd-cloud"],

    parameters:"27B",

    size:"17 GB",

    minRAM:48,

    recommendedRAM:64,

    minVRAM:24,

    recommendedVRAM:48,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"128K",

    speed:"Fast",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Research",
        "Programming",
        "Writing",
        "Agents"
    ],

    strengths:[
        "Excellent reasoning",
        "Outstanding creativity",
        "Large context"
    ],

    weaknesses:[
        "Requires powerful GPU"
    ],

    license:"Gemma",

    released:"2025",

    download:"https://ollama.com/library/gemma3",

    deployment:"AMD Cloud",

    description:
        "Google's flagship Gemma model."
},

{
    id:"mixtral-8x7b",

    name:"Mixtral 8x7B",

    developer:"Mistral AI",

    family:"Mixtral",

    category:"Large",

    ollama:"mixtral:8x7b",

    runtime:["amd-cloud"],

    parameters:"46.7B (MoE)",

    size:"26 GB",

    minRAM:64,

    recommendedRAM:96,

    minVRAM:48,

    recommendedVRAM:64,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"32K",

    speed:"Fast",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:4,

    useCases:[
        "Enterprise Chat",
        "Programming",
        "Research"
    ],

    strengths:[
        "Mixture-of-Experts efficiency",
        "Excellent coding",
        "Fast inference"
    ],

    weaknesses:[
        "Large storage requirement"
    ],

    license:"Apache 2.0",

    released:"2023",

    download:"https://ollama.com/library/mixtral",

    deployment:"AMD Cloud",

    description:
        "Mistral's popular Mixture-of-Experts model."
},

{
    id:"mixtral-8x22b",

    name:"Mixtral 8x22B",

    developer:"Mistral AI",

    family:"Mixtral",

    category:"Large",

    ollama:"mixtral:8x22b",

    runtime:["amd-cloud"],

    parameters:"141B (MoE)",

    size:"80 GB",

    minRAM:128,

    recommendedRAM:192,

    minVRAM:80,

    recommendedVRAM:128,

    device:["GPU"],

    quantization:[
        "Q4_K_M"
    ],

    context:"64K",

    speed:"Moderate",

    reasoning:5,

    coding:5,

    creativity:5,

    multilingual:5,

    useCases:[
        "Enterprise AI",
        "Scientific Research",
        "Advanced Agents"
    ],

    strengths:[
        "Extremely powerful",
        "Excellent reasoning",
        "Outstanding coding"
    ],

    weaknesses:[
        "Requires multi-GPU deployment"
    ],

    license:"Apache 2.0",

    released:"2024",

    download:"https://ollama.com/library/mixtral",

    deployment:"AMD Cloud",

    description:
        "Enterprise-scale Mixture-of-Experts language model."
}
]

