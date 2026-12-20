import { useState } from "react";
import pads from "./pads";

export const Pad = (props) => {
  return (
    <>
      <button style={{ background: props.color }} key={props.id}>
        {" "}
      </button>
    </>
  );
};
