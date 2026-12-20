import { useState } from "react";
import pads from "./pads";
import { Pad } from "./Pad";
export default function App(props) {
  const [padsArray, setPadsArray] = useState(pads);

  const butttonElement = padsArray.map((i) => {
    return (
      <Pad key={i.id} id={i.id} on={i.on} color={i.color} toggle={toggle} />
    );
  });

  function toggle(id) {
    console.log(id);
    setPadsArray((prevpads) =>
      prevpads.map((PadId) =>
        PadId.id === id ? { ...PadId, on: !PadId.on } : PadId,
      ),
    );
  }

  //   on: on the left is just you typing the key name on so that it overwrites that copied on key instead of creating a brand-new key.
  // On the right, PadId.on is a lookup ("go open PadId and read its on").
  // On the left, on: is a slot name ("put the new value into the slot named on").

  // If it helps you read it out loud, say:

  // "Copy everything from PadId, then put !PadId.on into the on slot."

  function toggleoff() {
    setPadsArray((prev) => {
      return prev.map((items) => {
        return { ...items, on: false };
      });
    });
  }

  return (
    <>
      <h1>Challenge Part 4.2 Shared State</h1>
      <h1>Challenge Part 4.3 Updating Item in Array</h1>

      <main>{butttonElement}</main>

      <button onClick={toggleoff}>turn all off</button>
    </>
  );
}
