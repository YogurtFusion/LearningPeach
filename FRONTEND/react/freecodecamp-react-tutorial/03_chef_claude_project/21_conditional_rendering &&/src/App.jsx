import { useState } from "react";
import Joke from "./Joke.jsx";
import jokesData from "./jokesData.js";

export default function App() {
  // const [undreadMessages, setUnreadMessages] = useState(["a", "b"]);
  const [undreadMessages, setUnreadMessages] = useState([]);


  const jokeElements = jokesData.map((joke) => {
    return <Joke key={joke.id} setup={joke.setup} punchline={joke.punchline} />;
  });

  return (
    <div>
      <h1>Conditional Rendering: &&</h1>

      {undreadMessages.length > 0 && (
        <h1>Your have  {undreadMessages.length} undread messages!!!...</h1>
      )}
      {undreadMessages.length === 0&&(
        <p>You have no undread messages</p>
      )}
      {jokeElements}
    </div>
  );
}
