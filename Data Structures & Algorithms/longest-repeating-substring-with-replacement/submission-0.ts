class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let left = 0;
        let best = 0;
        let maxCount = 0;
        let count = new Map<string,number>();
        
        for(let right = 0;right<s.length;right++){
            const char = s[right]
            const currentCount = count.get(char) ?? 0
            count.set(char,currentCount+1);
             maxCount = Math.max(maxCount,currentCount+1);

             if(right - left + 1 -maxCount > k){
                count.set(s[left],count.get(s[left])! - 1)
                left++;
             }
             best = Math.max(best,right-left+1)

        }
        return best;
    }
}
