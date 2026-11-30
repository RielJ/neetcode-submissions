class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const count = new Map<string, number>()

        for(const ch of s) {
            count.set(ch, (count.get(ch) ?? 0) + 1)
        }

        for(const ch of t) {
            let value = count.get(ch) 
            if (value === undefined) return false
            else if (value === 1) count.delete(ch)
            else count.set(ch, value - 1)
        }
        return count.size === 0
    }
}
