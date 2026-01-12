import React from "react";
import { Route, Routes } from "react-router-dom";
import Signup from "./components/Signup";
import Viewusers from "./components/Viewusers";
import Header from "./components/Header";

const App = () => {
  return (
    <>
      <Header/>
      <Routes>
          <Route path="/" element={<Signup/>} />
          <Route path="/users" element={<Viewusers/>} />
      </Routes>
    </>
  );  
};

export default App;
