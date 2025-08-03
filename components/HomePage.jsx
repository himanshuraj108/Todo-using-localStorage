"use client";
import React, { useState, useEffect } from "react";

const HomePage = () => {
  const [add, setAdd] = useState(false);
  const [taskname, setTaskName] = useState("");
  const [hr, setHr] = useState("");
  const [option, setOption] = useState("MATH");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load tasks from localStorage when component mounts
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  const handleAdd = () => {
    setAdd(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = { taskname, hr, option };
    const updatedTasks = [...tasks];

    if (editIndex !== null) {
      updatedTasks[editIndex] = newTask;
      setEditIndex(null);
    } else {
      updatedTasks.push(newTask);
    }

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);

    // Reset form
    setTaskName("");
    setHr("");
    setOption("MATH");
    setAdd(false);
  };

  const handleDelete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTasks(updatedTasks);
  };

  const handleEdit = (index) => {
    const task = tasks[index];
    setTaskName(task.taskname);
    setHr(task.hr);
    setOption(task.option);
    setEditIndex(index);
    setAdd(true);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Title */}
      <div className="text-center bg-black text-white font-bold text-4xl py-4 rounded-3xl">
        Todo App
      </div>

      {/* Add Button */}
      <div className="text-center mt-10">
        <button
          onClick={handleAdd}
          className="bg-indigo-600 text-white font-bold p-3 rounded-3xl hover:bg-indigo-500"
        >
          Add Task
        </button>
      </div>

      {/* Task Form */}
      {add && (
        <form
          className="flex flex-col gap-4 border-2 p-5 mt-6 items-center justify-center rounded-3xl"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Enter Task"
            className="text-center border-2 px-3 py-2 rounded w-full"
            value={taskname}
            onChange={(e) => setTaskName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Task Working HR"
            value={hr}
            className="text-center border-2 px-3 py-2 rounded w-full"
            onChange={(e) => setHr(e.target.value)}
            required
          />
          <select
            className="text-black border-2 px-3 py-2 rounded w-full"
            value={option}
            onChange={(e) => setOption(e.target.value)}
          >
            <option>MATH</option>
            <option>SCIENCE</option>
            <option>ENGLISH</option>
            <option>SANSKRIT</option>
            <option>SST</option>
          </select>
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded-full"
          >
            {editIndex !== null ? "Update Task" : "Add Task"}
          </button>
        </form>
      )}

      {/* Task List */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Your Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks added yet.</p>
        ) : (
          <ul className="space-y-4">
            {tasks.map((task, index) => (
              <li
                key={index}
                className="border p-4 rounded-xl shadow flex flex-col gap-2 bg-white"
              >
                <p>
                  <strong>Task:</strong> {task.taskname}
                </p>
                <p>
                  <strong>Hours:</strong> {task.hr}
                </p>
                <p>
                  <strong>Subject:</strong> {task.option}
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default HomePage;
