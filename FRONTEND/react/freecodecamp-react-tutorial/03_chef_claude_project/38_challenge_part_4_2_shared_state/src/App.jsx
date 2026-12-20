import { useState } from "react";
import pads from "./pads";
import { Pad } from "./Pad";
export default function App(props) {
  const [padsArray, setPadsArray] = useState(pads);
  
  function toggle(){
    console.log("pads are clicked");
    
  }

  const butttonElement = padsArray.map((i) => {
    return <Pad key={i.id} on={i.on} color={i.color} toggle={toggle} />;
  });
  return (
    <>
      <h1>Challenge Part 4.2 Shared State</h1>

      <main>{butttonElement}</main>
    </>
  );
}
