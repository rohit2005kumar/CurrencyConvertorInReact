
export default function Maindiv(
{ data={},
  amount,
  setAmount,
  calAmount,
  setCalAmount,
  FromCurrency, 
  setFromCurrency,
  ToCurrency,
  setToCurrency,
  countryName

  }){

const inputHandler=(e)=>{
     setAmount(Number(e.target.value))
}
const calcaulteinp=(e)=>{
e.preventDefault()
  let amountdeatils=data[`${FromCurrency}`]
 let amountTo=amountdeatils[`${ToCurrency}`]
  setCalAmount(amount*amountTo)
}
const swap=()=>{
  let temp=FromCurrency
  setFromCurrency(ToCurrency)
  setToCurrency(temp)
}



  return (
    <div className="md:max-w-full">
      <form action=""></form>
      <div className="border-1 relative md:max-w-[70%] border-white rounded-2xl p-6 flex flex-col flex-wrap  my-10 mx-auto bg-white-200  ">
        
        <div className=" div1 flex flex-wrap flex-col justify-between m-2 p-2 bg-amber-50 rounded-xl ">
          <div className="label flex justify-between m-2 ">
            <label htmlFor="from">From</label>
            <label htmlFor="Currencytype">Currency Type</label>
          </div>
          <div className="inp flex justify-between items-center  m-2 gap-2">
            <input type="number" value={amount}
             onChange={inputHandler} 
              placeholder="0" id="from" 
              className="text-black mb-2 outline-0 border-1 border-gray-300 rounded-xl p-2 flex-shrink m-w-0 "
             />

            <select name="" id="" value={FromCurrency} 
            onChange={(e)=>{console.log(e.target.value)
              setFromCurrency(e.target.value)}} 
            className="outline-0 border-1 border-gray-300 rounded-xl p-2 shrink">
             <option value="usd">usd</option>
              {countryName && countryName.map((data)=>{return <option value={data} key={data}>{data}</option>})}
            </select>
          </div>
        </div>


        <div className="btn flex flex-wrap justify-center absolute left-1/2 right-1/2 end-1/2 top-35 z-10">
          <button onClick={swap} className="bg-blue-500 outline-2 p-2 outline-white rounded-l text-white rounded-se-lg hover:bg-blue-400">Swap</button>
        </div>


        <div className="div2 flex flex-wrap flex-col justify-between m-2 p-2 bg-amber-50 rounded-xl">
          <div className="label flex justify-between m-2">
            <label htmlFor="to">To</label>
            <label htmlFor="Currencytype" className="text-black-50">Currency Type</label>
          </div>

          <div className="inpdiv inp flex justify-between m-2">
            <input type="text" value={calAmount} 
             id="to" 
             onChange={calcaulteinp}
            placeholder="0" 
            className="text-black mb-2 outline-0 border-1 border-gray-300 rounded-xl p-2 " 
            />

            <select name="countryname" value={ToCurrency} 
            onChange={(e)=>{console.log(e.target.value) 
              setToCurrency(e.target.value)}} 
               className="outline-0 border-1 border-gray-300 rounded-xl p-2">
                 <option value="inr">inr</option>
              {countryName && countryName.map((data)=>{return <option value={data}key={data}>{data}</option>})}
            </select>

          </div>
        </div>
        <button type="submit" onClick={calcaulteinp} className="text-white text-2xl border-white h-20 w-full border-2 rounded-2xl bg-blue-500">Convert</button>
      </div>
      
    </div>

  )
}
