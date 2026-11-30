class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const exists = new Map<number, number>()

        for(let i = 0; i < nums.length; i++) {
            const num = nums[i]
            if(exists.has(target - num)) return [exists.get(target-num), i]
            exists.set(num, i)
        }
        return []
    }
}
