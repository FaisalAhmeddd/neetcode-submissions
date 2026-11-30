class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        let set = new Set(nums);
                let count = 1;
                let streak = 1;
        
            const sortedSet = [...set].sort((a,b)=>a-b);
            if(sortedSet.length <= 0) return 0;
            for(let i=0;i<sortedSet.length;i++){
            
                if(sortedSet[i]+1 === sortedSet[i+1]){
                    count++
                }else{
               count = 1
                }
                streak = Math.max(streak,count);
            }
            return streak;

        
    }
}
