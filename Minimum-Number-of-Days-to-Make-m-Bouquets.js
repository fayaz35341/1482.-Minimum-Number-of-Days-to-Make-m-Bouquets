class Solution {
    minDaysBloom(bloomDay, k, m) {
        // code here
        let l=Math.min(...bloomDay)
        let h=Math.max(...bloomDay)
        let ans=-1
        if ((bloomDay.length)<(m*k)){
            return -1
        }
        while(h>=l){
            let mid=Math.floor((l+h)/2)
            if (this.is_ps(bloomDay,mid,m,k)){
                ans=mid
                h=mid-1
            }else{
                l=mid+1
            }
        }
        return ans
    }
    is_ps(bloomDay,mid,m,k){
        let c=0
        let b=0
        for (let i of bloomDay){
            if (i<=mid){
                c+=1
                if (c===k){
                    b+=1
                    c=0
                }
            }else{
                c=0
            }
        }
        return b>=m
    }
}
