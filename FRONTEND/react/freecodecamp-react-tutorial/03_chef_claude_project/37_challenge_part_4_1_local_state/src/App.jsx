import { useState } from "react";
import pads from "./pads";
import { Pad } from "./Pad";
export default function App(props) {
  const [padsArray, setPadsArray] = useState(pads);
  const butttonElement = padsArray.map((i) => {
    return <Pad key={i.id} on={i.on} color={i.color} click={onclick} />;
  });

 function onclick(){

      setPadState((prev) => !prev);
      console.log("pad is clicked")
    }
  return (
    <>
      <h1>Challenge Part 4.1 Local State</h1>

      <main>{butttonElement}</main>
    </>
  );
}
