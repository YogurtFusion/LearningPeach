import { useEffect, useState } from "react";
import pads from "./pads";

export const Pad = (props) => {
  const [padState, setPadState] = useState(props.on);
  console.log(padState);

 function onclick(){

      setPadState((prev) => !prev);
      console.log("pad is clicked")
    }
  return (
    <>
      <button
      onClick={onclick}
        className={padState ? "button-on" : "button-off"}
        style={{ backgroundColor: props.color }}
        key={props.id}
      >
        {" "}
      </button>
    </>
  );
};
