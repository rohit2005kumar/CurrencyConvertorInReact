import { useState,useEffect } from 'react'
import './App.css'
import useCurrencyInfo from "../Components/API"
import Maindiv from '../Components/Currency'
function App() {
  const [amount, setAmount] = useState(0)
  const [calAmount,setCalAmount]=useState(0)
  const [FromCurrency, setFromCurrency]=useState('inr')
  const [ToCurrency, setToCurrency]=useState('usd')
  const[countryName,setCountryName]=useState([])
 let data=useCurrencyInfo(`${FromCurrency}`)
 
  useEffect(()=>{
    {data && setCountryName(Object.keys(data[`${FromCurrency}`]))}
      // console.log(data)
      // console.log(countryName) 
  }
  ,[data])
  return (
  <div className="bg-[url('https://media.istockphoto.com/id/537331500/photo/programming-code-abstract-technology-background-of-software-deve.jpg?s=1024x1024&w=is&k=20&c=ffZ9DMUWJuqSOgFds4ltM_71PRVfBBu5vhPznWewDOM=')] h-screen w-screen bg-cover bg-center">
  <h2 className='text-3xl text-white text-center'>Currency Convertor</h2>
  <Maindiv
   amount={amount}
   setAmount={setAmount}
   calAmount={calAmount}
   setCalAmount={setCalAmount}
   FromCurrency={FromCurrency}
   ToCurrency={ToCurrency}
   setFromCurrency={setFromCurrency}
   setToCurrency={setToCurrency}
   countryName={countryName}
   data={data}
   />
  </div>
  )
}

export default App
