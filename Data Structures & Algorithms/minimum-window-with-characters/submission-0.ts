class Solution {
    minWindow(s: string, t: string): string {
        if (t.length > s.length) return "";

        // need: what the window must contain
        const need = new Map<string, number>();
        for (const char of t) {
            need.set(char, (need.get(char) ?? 0) + 1);
        }

        const have = new Map<string, number>();
        const needTotal = need.size; // distinct letters required
        let satisfied = 0;           // distinct letters with enough copies

        let left = 0;
        let bestLen = Infinity;
        let bestStart = 0;

        for (let right = 0; right < s.length; right++) {
            // 1. grow: add s[right] to the window
            const char = s[right];
            have.set(char, (have.get(char) ?? 0) + 1);

            if (need.has(char) && have.get(char) === need.get(char)) {
                satisfied++;
            }

            // 2. shrink: while the window covers need
            while (satisfied === needTotal) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }

                const leftChar = s[left];
                have.set(leftChar, have.get(leftChar)! - 1);

                if (need.has(leftChar) && have.get(leftChar)! < need.get(leftChar)!) {
                    satisfied--;
                }
                left++;
            }
        }

        return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
    }
}