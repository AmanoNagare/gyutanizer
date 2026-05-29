export class HashUtility {
    static toHashNumber(str){
        const hashHex = CryptoJS.SHA256(String(str)).toString();
        const partHex = hashHex.substring(0, 8);
        return parseInt(partHex, 16);
    }

    static generateDailySeed() {
        const today = new Date();
        const y = today.getFullYear();
        const m = String(today.getMonth() + 1).padStart(2, '0');
        const d = String(today.getDate()).padStart(2, '0');
        const hashValue = this.toHashNumber(`${y}${m}${d}`);
        return (hashValue % 9999999) + 1;
    }
}
