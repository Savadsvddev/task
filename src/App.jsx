import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import TaskDetails from "./taskdetails";
import TaskList from "./pages/TaskList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/taskdetails" element={<TaskDetails/>}/>
        <Route path="/edit-task/:index" element={<TaskDetails/>}/>
        <Route path="/taskList" element={<TaskList/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
