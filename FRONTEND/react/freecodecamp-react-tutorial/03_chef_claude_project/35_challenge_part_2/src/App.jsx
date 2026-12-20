import { useState } from "react";
import pads from "./pads";
import { Pad } from "./Pad";
import Pads from "./pads";
export default function App(props) {
  const [padsArray, setPadsArray] = useState(pads);
  const butttonElement = padsArray.map((i) => {
    return (
      <Pad key={i.id} color={i.color} />
    );
  });
  return (
    <>
      <h1>Challenge Part 2</h1>
      <main>
        {butttonElement}
      </main>
    </>
  );
}
