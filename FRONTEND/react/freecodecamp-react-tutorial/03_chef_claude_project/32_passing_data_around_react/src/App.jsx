import React, { useState } from "react";
import Header from "./Header";
import Body from "./Body";

export default function App() {
  const [userName, setUserName] = React.useState("Joe");
  return (
    <>
      <h1>Passing Data Around React</h1>
      <main>
        <Header user={userName} />
        <Body user={userName} />
      </main>
    </>
  );
}
