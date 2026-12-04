//import './App.css';
//import Coursecard from './components/Coursecard';
/*
function App() {
  return (
    <>
      <Coursecard
        name="React"
        description="React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of developers."
      />

      <Coursecard
        name="JavaScript"
        description="JavaScript is a programming language used to create interactive and dynamic websites."
      />

      <Coursecard
        name="HTML"
        description="HTML is a markup language used to structure content on web pages."
      />
    </>
  );
}

export default App; */




/* import {useState} from "react";
function App() {
  const[count, setCount]=useState(0);
  function increment(){
    setCount(count + 1);
    console.log(count);
  }
  function decrement(){
    setCount(count - 1);
    console.log(count);
  }
  return ( 
    <div>
      <h1>Count : {count}</h1>
      <button onClick={decrement}>Decrement</button> }
      <button onClick={()=>{setCount(count +1)}}>Incrememt</button>
      <button onClick={()=>{setCount(count -1)}}>Decrement</button>
      
    </div>

  );
}

export default App; */




/* import { useState } from "react";

function App() {

  const [count, setcount] = useState(0);
  const [count1, setcount1] = useState(0);
  const [count2, setcount2] = useState(0);
  const [count3, setcount3] = useState(0);

  function six() {
    setcount(count + 6);
    setcount1(count1 + 1);
  }

  function four() {
    setcount(count + 4);
    setcount2(count2 + 1);
  }

  function one() {
    setcount(count + 1);
    setcount3(count3 + 1);
  }

  function reset() {
    setcount(0);
    setcount1(0);
    setcount2(0);
    setcount3(0);
  }

  return (
    <div>
      

      <h1>Score: {count}</h1>

      <h2>Six: {count1}</h2>
      <h2>Four: {count2}</h2>
      <h2>One: {count3}</h2>

      <button onClick={six}>SIX</button>

      <button onClick={four}>FOUR</button>

      <button onClick={one}>ONE</button>

      <br /><br />

      <button onClick={reset}>RESET</button>

    </div>
  );
}

export default App;
 */

/* 
import {useEffect} from "react";
function App(){ */

//without dependency Array
//it will run at initial render
//after every subsequent Render
  /* useEffect(()=>{
    document.title="React App";
  })
  return(
    <div>
      <h1>Helloooo!</h1>
    </div>
  ) */


//2.with dependency array
//it eill run at initial render
//again it will never render
/* useEffect(()=>{
  document.title="React App"
  },[])
  return(
    <div>
      <h1>Helloo</h1>
    </div>
  ) */

  //3.Depency Array with value
  //it will run at initial render
  //if we update the count,then it will render

  /* count[count,setCount]=useState(0);

  useEffext(()=>{
  console.log("Use effect is working");
  },[count])
  return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  ) */


/* 
//count increase
import { useState, useEffect } from "react";

function App() {

  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = "React App: " + count;
  }, [count]);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App; */
