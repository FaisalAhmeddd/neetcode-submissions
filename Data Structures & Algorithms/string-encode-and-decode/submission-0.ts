class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let result = "";
        for(let str of strs){
            result += str.length + "#" + str;
        }
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        let result:string[] = [];
        let i = 0;
        
        while( i<str.length){
            let j = i;
            while(str[j]!== '#'){
                j++;
            }
           
        
        let length = parseInt(str.slice(i,j))
        let start = j+1;
        result.push(str.slice(start,start+length))
        i = start + length;
        }
        return result
    }

}
