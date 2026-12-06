import { useState } from "react";

export default function App() {
  const [undreadMessages, setUnreadMessages] = useState(["a", "b"]);
  // const [undreadMessages, setUnreadMessages] = useState([]);

  return (
    <div>
      <h1>Conditional Rendering: &&</h1>

      {undreadMessages.length > 0 && (
        <h1>Your have {undreadMessages.length} undread messages!!!...</h1>
      )}
      {undreadMessages.length === 0 && <p>You have no undread messages</p>}
    </div>
  );
}
