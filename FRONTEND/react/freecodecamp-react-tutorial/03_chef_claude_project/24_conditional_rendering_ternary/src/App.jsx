import React from "react";

export default function App() {
  const [messages, setMessages] = React.useState(["a", "b"]);
  /**
   * Challenge:
   * - If there are no unread messages, display "You're all caught up!"
   * - If there's exactly 1 unread message, it should read "You have
   *   1 unread message (singular)"
   * - If there are > 1 unread messages, display "You have <n> unread
   *   messages" (plural)
   */
  function element() {
    // if (messages.length < 0) { this can't be true bc array lenght can't be negative
    if (messages.length === 0) {
      return<h2>You're all caught up!</h2>;
    } else if (messages.length === 1) {
      return<h2> You have * 1 unread message</h2>;
    } else if (messages.length > 1) {
      return<h2> You have unread {messages.length} messages</h2>;
    }
  }

  // video solution
  let text ;
  if (messages.length ===0){
    text = "you're all caught up"
  } else if(messages.length===1){
    text = "you have 1 unread message"
  } else{
    text = `you have ${messages.length} unread messages` 
  }

  function determineText(){

    if (messages.length ===0){
       return "you're all caught up"
    } else if(messages.length===1){
       return "you have 1 unread message"
    } else{
       return `you have ${messages.length} unread messages` 
    }
  }
  return ( 
    <div>
      <h1>Conditional Rendering: Ternary</h1>
      <div>{element()}</div>
      {/* {messages.length < 0 ? <h2>You're all caught up!</h2> : null} */}{" "}
      {/* this can't be true bc array lenght can't be negative  */}
      {messages.length === 0 ? <h2>You're all caught up!</h2> : null}
      {messages.length === 1 ? <h2>You have 1 unread message</h2> : null}
      {messages.length > 1 ? (
        <h2>You have {messages.length} unread messages</h2>
      ) : null}

      {/* video solution */}
      <h1>{text} </h1>
      <h1>{determineText()} </h1>
    </div>
  );
}
