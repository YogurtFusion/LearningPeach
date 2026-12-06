import { useState } from "react";
export default function Joke(props) {
  const [isShown, setIsShown] = useState(false);
  function toggleShown() {
    setIsShown((prevShown) => !prevShown);
  }
  return (
    <div>
      {props.setup ?<h3>{props.setup}</h3>:null}
      {/* {props.setup && <h3>{props.setup}</h3>} */}
      {/* {isShown && <p>{props.punchline}</p>} because of some bugs react community don't likes using && operator */}
      {isShown ? <p>{props.punchline}</p> : null} {/* like this   */}
      {/* {isShown === true && (
        <>
          <p> {props.punchline} </p>
          <button onClick={toggleShown} className="btn">
            Hide Punchline
          </button>
        </>
      )}
      {isShown === false && (
        <button onClick={toggleShown} className="btn">
          Show punchline
        </button>
      )} */}
      <button onClick={toggleShown} className="btn">
        {isShown ? "Hide" : "Show"} punchline
      </button>
      <hr />
    </div>
  );
}
if (true && console.log("code is running")) {
}
if (false && console.log("code is running2")) {
  // it will not run since it's works from left to right then it's already got false so it will never run
}

if (console.log("code is running3") && false) {
  // it will run bc it have colsole first or in the left so it will run but can't pass false
}
