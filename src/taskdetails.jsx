import React, { useEffect, useState } from "react";
import "./taskdetails.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const TaskDetails = () => {
  const { index } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const updatedList = [...tasks, newTask];
    setTasks(updatedList);
    localStorage.setItem("tasks", JSON.stringify(updatedList));
    setNewTask("");
    navigate("/taskList")
  };

  const updateTask = () => {
    console.log("tasks", tasks);
    console.log("index", index);
    console.log("new task", newTask);
    const updatedList = [...tasks];
    updatedList[index] = newTask;
    setTasks(updatedList);
    localStorage.setItem("tasks", JSON.stringify(updatedList));
    navigate("/taskList")
  };

  useEffect(() => {
    if (localStorage.getItem("tasks")) {
      setTasks(JSON.parse(localStorage.getItem("tasks")));
    }
  }, []);

  useEffect(() => {
    if (index || (index == 0 && tasks.length)) {
      console.log("inside if");
      setNewTask(tasks[index]);
    }
  }, [index, tasks]);

  console.log("new", newTask);

  return (
    <div>
      <div className="header">
        <div
          className={location?.pathname === "/taskList" ? "active-link" : "inactive"}
          onClick={() => navigate("/taskList")}
        >
          Task Listing
        </div>
        <div
          className={location?.pathname === "/taskdetails" ? "active-link" : "inactive"}
          onClick={() => navigate("/taskdetails")}
        >
          Add Task
        </div>
      </div>
      <div className="heading">
        <input
          className="text"
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        ></input>

        <div>
          <button
            className="button"
            onClick={() => {
              if (index || index == 0) {
                updateTask();
              } else {
                addTask();
              }
            }}
          >
            {index || index == 0 ? "Update" : "Add"}
          </button>
        </div>
        {/* <div>
        <button className="editButton">Edit</button>
      </div> */}
      </div>
    </div>
  );
};
export default TaskDetails;
