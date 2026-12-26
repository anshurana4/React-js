
const App = () => {


//  function btnclck(){
//   console.log("btn click")

function inputchnage(){
  console.log("user typing...")
}
 
  return (
    <div>
    {/* <h1> hello , sarthak </h1> 
    <button  onClick={btnclck} >change user</button> */}
      

      <input  onChange={inputchnage} type="text" placeholder="enter name"/>
    </div>
  )
}

export default App
