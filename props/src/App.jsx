

const App = () => {

  const arr = [{
    user: "arjun",
    age: 87
  } , {
    user: "anuk",
    age: 45
  } , {
    user: "khusi",
    age: 87
  }]
  return (
    <div className="parent" >
      
      {arr.map(function(elem){
        return <h1>{elem.user}  {elem.age}</h1>;
      }
    )}
    
      
    </div>
  )
}

export default App
