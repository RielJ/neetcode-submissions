class Solution:
    def _get_anagram(self, s: str):
        counts = [0] * 26
        for ch in s:
            counts[ord(ch) - ord('a')] += 1   
        return tuple(counts)

    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        d = {}
        for s in strs:
            anagram = self._get_anagram(s)
            if d.get(anagram) is None:
                d[anagram] = [s]
            else:
                d[anagram].append(s)
        return list(d.values())