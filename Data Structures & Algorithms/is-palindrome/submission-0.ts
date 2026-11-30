class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let n = s.toLowerCase().replace(/[^a-z0-9]/g, "").split('').join();
            const newWord = n.toLowerCase().replace(/[^a-z0-9]/g, "").split('').reverse().join()
            if(n === newWord){
                return true;
            }
            return false;
        
    }
}
