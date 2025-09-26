import React, { useEffect, useState } from "react";
import "./taskList.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";

const TaskList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [list, setList] = useState([]);
  useEffect(() => {
    if (localStorage.getItem("tasks")) {
        setList(JSON.parse(localStorage.getItem("tasks")));
    }
    
  }, []);

  const deleteTask = (task) => {
    console.log("task", task);
    const updatedList = list?.filter((ele, i) => i != task);
    setList(updatedList);
    localStorage.setItem("tasks", JSON.stringify(updatedList));
  };
  console.log("location", location);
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
      <table className="table">
        <thead>
          <tr>
            <th>SI No</th>
            <th>Task</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 && (
            <tr>
              <td colSpan="3" className="empty-cell">
                No tasks yet
              </td>
            </tr>
          )}
          {list.map((t, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{t}</td>
              <td>
                <button
                  className="action-button"
                  onClick={() => deleteTask(index)}
                >
                  <FaTrash color="red" />
                </button>
                <button className="action-button" style={{ marginLeft: "5px" }}>
                  <FaEdit
                    color="blue"
                    onClick={() => navigate(`/edit-task/${index}`)}
                  />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default TaskList;
