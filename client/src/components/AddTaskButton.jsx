import React, { useState } from "react";

export default function AddTaskButton({ onAdd }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const addNewTask = async () => {
    if (newTaskTitle.trim() === "") return;

    setIsLoading(true);
    
    // Simulate API call or async operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (onAdd) {
      onAdd(newTaskTitle.trim());
    }

    setNewTaskTitle("");
    setIsLoading(false);
    setIsModalOpen(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addNewTask();
    }
    if (e.key === 'Escape') {
      setIsModalOpen(false);
    }
  };

  return (
    <>
      {/* Enhanced Floating Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 transform hover:scale-105 active:scale-95 z-50 group"
        aria-label="Add new task"
        title="Add new task"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        
        {/* Pulse animation effect */}
        <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
      </button>

      {/* Enhanced Modal */}
      {isModalOpen && (
        <>
          {/* Backdrop with fade-in animation */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => !isLoading && setIsModalOpen(false)}
          />
          
          {/* Modal with slide-up animation */}
          <div className="fixed bottom-8 right-8 z-50 bg-white rounded-xl shadow-2xl p-6 w-80 max-w-[90vw] animate-in slide-in-from-bottom-5 duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Add New Task</h3>
              <button
                onClick={() => !isLoading && setIsModalOpen(false)}
                disabled={isLoading}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200 disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What needs to be done?"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400"
              autoFocus
              disabled={isLoading}
            />
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => !isLoading && setIsModalOpen(false)}
                disabled={isLoading}
                className="px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={addNewTask}
                disabled={isLoading || newTaskTitle.trim() === ""}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Adding...</span>
                  </>
                ) : (
                  <span>Add Task</span>
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}