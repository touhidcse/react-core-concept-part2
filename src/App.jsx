
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'
function App() {

  function handleClick(){
    alert('I am clicked')
  }
  const handleClick3 = ()=>{
    alert('click 3')
  }

  const handleCAdd5=(num)=>{
    const newNumber= num +5;
    alert(newNumber);
  }
  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
        alert('clicked 2')
      }}>Click me</button>
      <button onClick={handleClick3}>Click me</button>
      <button onClick={()=>alert('Click 4')}>Click 4</button>
      <button onClick={()=>handleCAdd5(10)}>Click Add 5</button>
      
    </>
  )
}

export default App
