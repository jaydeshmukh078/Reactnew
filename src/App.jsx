import React from 'react'
import { useState } from 'react';

const App = () => {




  // const college=(nm, fs)=>{
  //   alert(`My college name is ${nm} and fees ${fs}`)
  // }
  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <button onClick={()=>college("SIT","10000")}>Click Me</button>
  //   </>
  // )






  // Event Object

  // const college=(nm, e)=>{
  //   alert(`My college name is : ${nm} and event type : ${e.type}`)
  // }

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <button onClick={(e) => college("SIT", e)}>Click Me</button>
  //   </>
  // )






  // const college=(e)=>{
  //   alert(`event type : ${e.type}`)
  // }

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <button onClick={college}>Click Me</button>
  //   </>
  // )








  // const college=(e)=>{
  //   alert(`event type : ${e.type} and name : ${e.target.name} and value : ${e.target.value}`)
  // }

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <button name='btn1' value='alfa' onClick={college}>Click Me</button>
  //   </>
  // )








  // const college=(e)=>{
  //   const name = e.target.name;
  //   const value = e.target.value;
  //   console.log({ [name]: value });
  // }

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
     
  //     Enter Name : <input type="text" name='stuname' onChange={college} />

  //     Enter Age : <input type="text" name='stuage' onChange={college} />

  //     Enter College : <input type="text" name='stucollege' onChange={college} />

  //   </>
  // )








  // Hook

  // const [name, setName] = useState("mohan");

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <h2>{name}</h2>
  //     <button onClick={() => setName("suresh")}>Change Name</button>
  //   </>
  // )







  // const [color, setColor] = useState("red");

  // return (
  //   <>
  //     <h1>Welcome to React</h1>
  //     <h2 style={{ color: color }}>My Favorite Color is {color}</h2>
  //     <button onClick={() => setColor("blue")}>Blue</button>
  //     <button onClick={() => setColor("green")}>Green</button>
  //     <button onClick={() => setColor("orange")}>Orange</button>
  //     <button onClick={() => setColor("purple")}>Purple</button>
  //     <button onClick={() => setColor("pink")}>Pink</button>
  //   </>
  // )





// Counter App
  const [count, setCount] = useState(0);

  const nonmines=() => {
      if(count<=0){
        alert("you can't decrement below 0");
      }
      else{
        setCount(count-1);
      }
    }
  
  return (
    <>
      <h1>Welcome to React</h1>
      <h2>Count : {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={nonmines}>Decrement</button>
    </>
  )

}

export default App;