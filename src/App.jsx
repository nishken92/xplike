import React from "react";
import Title from "./Title";
import "./App.css";
import Navbar from "./Navbar";
import Bloglist from "./Bloglist";
import Psptimg from "./Psptimg";

function App() {
  return (
    <React.Fragment>
      <Navbar />
      <Psptimg />
    </React.Fragment>
  )
}

export default App;