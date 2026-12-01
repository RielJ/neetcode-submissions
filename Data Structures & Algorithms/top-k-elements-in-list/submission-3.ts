class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const buckets: number[][] = Array.from({length: nums.length}, () => [])
        const count = new Map<number, number>()
        for(const num of nums) {
            const freq = (count.get(num) ?? 0) + 1
            count.set(num ,freq)
        }

        for(const [num, freq] of count) {
            buckets[freq - 1].push(num)
        }

        console.log(buckets)

        const res: number[] = []
        for(let i = buckets.length - 1; i >= 0; i--) {
            const bucket = buckets[i]
            if(buckets[i].length) {
                if(k - res.length >= bucket.length) res.push(...bucket)
                else res.push(...bucket.slice(0, bucket.length - res.length))
            }
            if(res.length === k) return res
        }
        return res
    }
}
