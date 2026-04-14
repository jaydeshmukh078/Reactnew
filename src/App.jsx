import React from 'react'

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



  const college=(e)=>{
    const name = e.target.name;
    const value = e.target.value;
    console.log({ [name]: value });
  }

  return (
    <>
      <h1>Welcome to React</h1>
     
      Enter Name : <input type="text" name='stuname' onChange={college} />

      Enter Age : <input type="text" name='stuage' onChange={college} />

      Enter College : <input type="text" name='stucollege' onChange={college} />

    </>
  )

}

export default App;