import {GyutanSequence} from "./GyutanSequence.js";

export function createGyutanState(ref){
    const randomNumber = ref(0);
    const isRolling = ref(false);
    const useAnimation = ref(true); 
    let timer = null;

    const generateRandom = (forceNoAnimation = false) => {
        if(isRolling.value)return;
        
        const seq = new GyutanSequence(randomNumber.value);
        const skipAnimation = !useAnimation.value||forceNoAnimation === true;

        if(skipAnimation){
            do{seq.next();}while(!seq.isGyutan);
            randomNumber.value = seq.value;
            return;
        }

        isRolling.value = true;
        timer = setInterval(() => {
            randomNumber.value = seq.next();
            if(seq.isGyutan){
                clearInterval(timer);
                isRolling.value = false;
            }
        }, 1);
    };

    return{
        randomNumber,
        isRolling,
        useAnimation,
        generateRandom
    };
}
