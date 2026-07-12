function recommendModels(models, hardware, useCase, deploymentTarget){

    const scoredModels = [];

    models.forEach(model=>{

        const result = scoreModel(
            model,
            hardware,
            useCase,
            deploymentTarget
        );

        if(result.compatible){

            scoredModels.push(result);

        }

    });

    scoredModels.sort((a,b)=>b.score-a.score);

    return{

        recommended: scoredModels.slice(0,3),

        compatible: scoredModels.slice(3)

    };

}

function scoreHardware(model, hardware, deployment){

    if(deployment==="cloud"){

        return{

            compatible:true,

            score:40

        };

    }

    if(hardware.ram < model.minRAM){

        return{

            compatible:false,

            score:0

        };

    }

    if(model.device.includes("GPU")){

        if(hardware.vram < model.minVRAM){

            if(!model.device.includes("CPU")){

                return{

                    compatible:false,

                    score:0

                };

            }

        }

    }

    let score=20;

    if(hardware.ram>=model.recommendedRAM){

        score+=10;

    }

    if(hardware.vram>=model.recommendedVRAM){

        score+=10;

    }

    return{

        compatible:true,

        score

    };

}

function scoreUseCase(model,useCase){

    switch(useCase){

        case "Programming":

            return(

                model.coding*10+

                model.reasoning*5

            );

        case "Writing":

            return(

                model.creativity*10+

                model.multilingual*5

            );

        case "Research":

            return(

                model.reasoning*10+

                model.multilingual*4

            );

        case "Education":

            return(

                model.reasoning*6+

                model.creativity*4

            );

        case "General Chat":

            return(

                model.reasoning*5+

                model.creativity*5+

                model.multilingual*3

            );

        default:

            return 20;

    }

}

function scoreSpeed(model){

    switch(model.speed){

        case "Extremely Fast":

            return 10;

        case "Very Fast":

            return 8;

        case "Fast":

            return 6;

        case "Moderate":

            return 4;

        default:

            return 2;

    }

}

function scoreModel(

    model,

    hardware,

    useCase,

    deployment

){

    const hardwareResult=
        scoreHardware(
            model,
            hardware,
            deployment
        );

    if(!hardwareResult.compatible){

        return{

            compatible:false

        };

    }

    let total=0;

    total+=hardwareResult.score;

    total+=scoreUseCase(
        model,
        useCase
    );

    total+=scoreSpeed(
        model
    );

    return{

        compatible:true,

        score:total,

        model:model

    };

}