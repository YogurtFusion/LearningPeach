import { useState } from "react";
import pads from "./pads";
export default function App(props) {
  const [padsArray, setPadsArray] = useState(pads);
  const butttonElement = padsArray.map((i) => {
    return (
      <button
        style={props.darkmode ? { background: "#222" } : { background: "#ccc" }}
        key={i.id}
      >
        {" "}
      </button>
      // <button style={{ background: i.color }} key={i.id}>
      //   {" "}
      // </button>
    );
  });
  return (
    <>
      <h1>Dynamic Styles</h1>
      <main>
        <div className="pad-container">
          <div>{butttonElement}</div>
        </div>
      </main>
    </>
  );
}
