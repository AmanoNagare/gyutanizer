import {HashUtility} from "./HashUtility.js";
export class GyutanSequence{
    constructor(init){
        this.currentNum = init;
        this.count = 0;
    }
    next(){
        this.count++;
        const seed = this.currentNum + String(this.count);
        const hashVal = HashUtility.toHashNumber(seed);
        this.currentNum = (hashVal % 9999999) + 1;
        return this.currentNum;
    }
    get isGyutan(){return String(this.currentNum).includes("910");}
    get value(){return this.currentNum;}
}
