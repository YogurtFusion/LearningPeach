import Joke from "./Joke.jsx";
import jokesData from "./jokesData.js";

export default function App() {
  const jokeElements = jokesData.map((joke) => {
    return <Joke key={joke.id} setup={joke.setup} punchline={joke.punchline} />;
  });
  return (
    <div>
      <h1>Conditional Rendering: &&</h1>
      {jokeElements}
    </div>
  );
}
