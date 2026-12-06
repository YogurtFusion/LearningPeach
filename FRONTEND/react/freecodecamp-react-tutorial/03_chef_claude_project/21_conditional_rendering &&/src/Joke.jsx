import { useState } from "react";
export default function Joke(props) {
  const [isShown, setIsShown] = useState(false);
  function toggleShown() {
    setIsShown( (prevShown) => !prevShown);
  }
  return (
    <div>
      {props.setup && <h3>{props.setup}</h3>}
      {/* {isShown?(<p>{props.punchline}</p>):""} */}
      {isShown===true&& <p> {props.punchline} </p>}
      <button onClick={toggleShown} className="btn">Show punchline</button>
      <hr />
    </div>
  );
}
