class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        map = {}
        for i, num in enumerate(nums):
            print(map.get(num))
            if map.get(target - num) is not None:
                return [map[target-num], i]
            map[num] = i
        return []
        