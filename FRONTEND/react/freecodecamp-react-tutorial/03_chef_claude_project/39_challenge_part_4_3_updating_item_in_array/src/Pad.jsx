import { useState } from "react";
import pads from "./pads";

export const Pad = (props) => {
  const buttonclass = props.on ? "button-on " : "button-off";
  return (
    <>
      <button
        className={buttonclass}
        style={{ backgroundColor: props.color }}
        key={props.id}
        onClick={()=> props.toggle(props.id) }
      >
        {" "}
      </button>
    </>
  );
};
