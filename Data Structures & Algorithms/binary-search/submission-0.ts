class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let count:number;
        for(let i=0;i<nums.length;i++){
          
                if(nums[i] === target){
                    count = i;
                    break;
                    
                }else{
                    count = -1
                }
            
        }
        return count;
    }
}
