import { useEffect,useState } from "react";
let apicall=async(currency)=>{
  let data= await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json` )
   let json= await data.json()
  //  console.log(json)
  return json
}

function useCurrencyInfo(curr){
  let[data,setData]=useState(null)
  useEffect(
    ()=>{
    if(curr)console.log("good working")
   apicall(curr).then((res)=>setData(res))
  },[curr])
  
   return data;
}
export default useCurrencyInfo;

