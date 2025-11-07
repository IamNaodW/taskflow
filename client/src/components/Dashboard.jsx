import React, { useState } from "react";
import AddTaskButton from "./AddTaskButton";

export default function Dashboard() {
  // For the new task input
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [tasks, setTasks] = useState([
    // You can preload this with your recent tasks or keep empty
  ]);

  // Dummy upcoming deadlines (you can replace with your data source)
  const upcomingDeadlines = [
    { id: 1, title: "Prepare project report", dueDate: "2025-11-13" },
    { id: 2, title: "Client presentation", dueDate: "2025-11-14" },
  ];

  const addNewTask = () => {
    if (newTaskTitle.trim() === "") return;
    const newTask = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      dueDate: "No due date", // or add input for due date
      status: "New",
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    alert(`Task "${newTask.title}" added!`);
  };

  return (
    <div className="pt-4">      
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-gray-500 text-sm font-semibold uppercase mb-2">Total Tasks</h3>
          <p className="text-3xl font-bold text-blue-600">42</p>
        </div>

        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-gray-500 text-sm font-semibold uppercase mb-2">Completed</h3>
          <p className="text-3xl font-bold text-green-600">27</p>
        </div>

        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-gray-500 text-sm font-semibold uppercase mb-2">In Progress</h3>
          <p className="text-3xl font-bold text-yellow-500">10</p>
        </div>

        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-gray-500 text-sm font-semibold uppercase mb-2">Overdue</h3>
          <p className="text-3xl font-bold text-red-600">5</p>
        </div>
      </div>

      {/* Recent Tasks */}
      <section className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Recent Tasks</h3>
        <ul className="space-y-3">
          <li className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <h4 className="font-medium text-gray-800">Finish TaskFlow UI</h4>
              <p className="text-gray-500 text-sm">Due: Nov 10, 2025</p>
            </div>
            <span className="text-sm px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 font-semibold">
              In Progress
            </span>
          </li>
          <li className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <h4 className="font-medium text-gray-800">Fix bugs in API</h4>
              <p className="text-gray-500 text-sm">Due: Nov 8, 2025</p>
            </div>
            <span className="text-sm px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
              Completed
            </span>
          </li>
          <li className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <h4 className="font-medium text-gray-800">Write documentation</h4>
              <p className="text-gray-500 text-sm">Due: Nov 12, 2025</p>
            </div>
            <span className="text-sm px-3 py-1 rounded-full bg-red-100 text-red-700 font-semibold">
              Overdue
            </span>
          </li>
        </ul>
      </section>

      {/* Upcoming Deadlines */}
      <section className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Upcoming Deadlines</h3>
        <ul className="space-y-3">
          {upcomingDeadlines.length === 0 ? (
            <p>No upcoming deadlines.</p>
          ) : (
            upcomingDeadlines.map((task) => (
              <li key={task.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-gray-800">{task.title}</h4>
                  <p className="text-gray-500 text-sm">Due: {task.dueDate}</p>
                </div>
                <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                  Upcoming
                </span>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}