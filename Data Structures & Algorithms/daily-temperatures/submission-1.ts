class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
       const n:number = temperatures.length;
       let result: number[] = new Array(n).fill(0);
       let stack:number[] = [];
       for(let i=0;i<n;i++){
        while(stack.length>0 && temperatures[i] > temperatures[stack[stack.length-1]]){
            const prev = stack.pop();
            result[prev] = i-prev;
        }
        stack.push(i)

       }
       return result;
    }
}
