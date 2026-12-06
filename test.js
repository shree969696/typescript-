/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeletions = function(arr) {
    
     const minval=(arr)=>
     {
         let min=arr[0]
         let index=0
         for(let i=1;i<arr.length;i++)
         {
             if(arr[i]<min)
             {
                 min=arr[i]
                 index=i
                 
             }
         }
         return index
     }

      const maxVal=(arr)=>
      {
        let max=arr[0]
         let index=0
          for(let i=1;i<arr.length;i++)
          {

         if(arr[i]>max)
         {
            max=arr[i]
            index=i
         }
        }
      return index
      }

      const remove=(arr)=>
      {
            let min=minval(arr)
            let max=maxVal(arr)

            let l;
            let r

            if(min<max)
            {
                l=min
                r=max
            }else
            {
                l=max
                r=min
            }

        let n=arr.length
         let option1=r+1
         let option2= n-l

         let option3= (l+1)+(n-r)

         let ans=option1
         if(option2<ans)
         {
                   ans=option2
         }
         if(option3<ans)
         {
            ans=option3
         }

         return ans
      }

         return remove(arr);
};