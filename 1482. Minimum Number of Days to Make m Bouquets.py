class Solution:
    def minDays(self, bloomDay: List[int], m: int, k: int) -> int:
        l=min(bloomDay)
        h=max(bloomDay)
        ans=-1
        if len(bloomDay)<(m*k):
            return -1
        while(h>=l):
            mid=(l+h)//2
            if self.is_ps(bloomDay,mid,m,k):
                ans=mid
                h=mid-1
            else:
                l=mid+1
        return ans
    def is_ps(self,bloomDay,mid,m,k):
        c=0
        b=0
        for i in bloomDay:
            if i<=mid:
                c+=1
                if c==k:
                    b+=1
                    c=0
            else:
                c=0
        return  b>=m

