import  { useState } from 'react'

const App = () => {
  // const[num  , setnum] = useState({user: "anshu" , age: 20});

  // function incrase(){
  //   console.log("incraesing")
  //   setnum(num+5);

  // }


  // function decrease(){
  //   console.log("decreaseing")
  //   setnum(num-5);

  // }

  // const btnclick = () =>{
  //   // const newNum = {...num};
  //   // newNum.user = 'arjun'
  //   // setnum(newNum)
  //   setnum(prev=>({...prev , age:50}))

  // }


  const [num1 , setnum1] = useState(10);

  const btnclick =  () =>{
    // setnum1(num1+1)
    setnum1(prev => (prev + 1))
      setnum1(prev => (prev + 1))
        setnum1(prev => (prev + 1))
  }


  return (
    <div>
      {/* <h1>{num.user} , {num.age}</h1> */}
      {/* <button  onClick={incrase}>increase</button>
      <button onClick={decrease}>decrease</button> */}
<h1>{num1}</h1>
      <button onClick={btnclick} > clicked</button>
      
    </div>
  )
}

export default App
