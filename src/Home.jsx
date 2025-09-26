import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css"

const Home = () => {
  const navigate = useNavigate();
  const handleTaskDetails = () => {
    navigate("/taskdetails");
  };
  const handleListTaskDetails = () => {
    navigate("/taskList");
  };
  return (
    <div className="header">
      <div>
        <button onClick={() => handleTaskDetails()}>Add task </button>
      </div>
      <div>
        <button  className="list"onClick={() => handleListTaskDetails()}>Task List </button>
      </div>
    </div>
  );
};
export default Home;