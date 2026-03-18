import React,{useState} from "react";
function App() {
  const[show,setShow]=useState(false);
  
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>toggle example in react</h1>
      <button onClick={() => setShow(!show)}>
        toggle
      </button>
      <h2>hello this content visible now</h2>
      <p>this text appears when the button is clicked</p>
      {show && <p>This is a toggle example in React.</p>}
    </div>
  );
}

export default App;