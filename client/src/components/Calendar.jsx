import React, { useState } from 'react';
import TaskDetailModal from './TaskDetailModal';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month'); // 'month' or 'week'
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Sample tasks with due dates
  // In your Tasks.jsx and Calendar.jsx, update the task structure:
  const [tasks, setTasks] = useState([
  { 
    id: 1, 
    title: 'Design homepage', 
    status: 'completed', 
    dueDate: '2025-11-15', 
    priority: 'high',
    description: 'Complete the homepage design with modern UI components',
    createdDate: '2025-11-01',
    projectId: 1 // Connected to Website Redesign project
  },
  { 
    id: 2, 
    title: 'Fix login bug', 
    status: 'in-progress', 
    dueDate: '2025-11-16', 
    priority: 'high',
    description: 'Resolve the authentication issue in the login system',
    createdDate: '2025-11-05',
    projectId: null // Standalone task (no project)
  },
  { 
    id: 3, 
    title: 'Write documentation', 
    status: 'pending', 
    dueDate: '2025-11-20', 
    priority: 'medium',
    description: 'Create comprehensive documentation for the new features',
    createdDate: '2025-11-10',
    projectId: 1 // Connected to Website Redesign project
  },
  { 
    id: 4, 
    title: 'Grocery shopping', 
    status: 'pending', 
    dueDate: '2025-11-12', 
    priority: 'low',
    description: 'Weekly grocery shopping list',
    createdDate: '2025-11-08',
    projectId: null // Personal standalone task
  },
 ]);

  // Handler functions for modal
  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setIsDetailModalOpen(true);
  };

  const handleTaskUpdate = (updatedTask) => {
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const handleTaskDelete = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  // Navigation functions
  const goToPrevious = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setDate(newDate.getDate() - 7);
    }
    setCurrentDate(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else {
      newDate.setDate(newDate.getDate() + 7);
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  // Get tasks for a specific date
  const getTasksForDate = (date) => {
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate).toDateString();
      return taskDate === date.toDateString();
    });
  };

  // Generate month view - FIXED: renamed parameter to avoid conflict
  const generateMonthView = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const weeks = [];
    let currentWeek = [];
    let currentDay = new Date(startDate); // Renamed to avoid conflict

    while (currentDay <= lastDay || (weeks.length < 6 && currentWeek.length < 7)) {
      currentWeek.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);

      if (currentWeek.length === 7) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    }


    return weeks;
  };

  // Generate week view
  const generateWeekView = () => {
    const startDate = new Date(currentDate);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    
    const week = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      week.push(date);
    }
    
    return [week];
  };

  const weeks = view === 'month' ? generateMonthView() : generateWeekView();

  const isToday = (date) => {
    return date.toDateString() === new Date().toDateString();
  };

  const isCurrentMonth = (date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-700 border-red-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-green-100 text-green-700 border-green-200',
  };

  const statusColors = {
    completed: 'bg-green-50 text-green-700',
    'in-progress': 'bg-blue-50 text-blue-700',
    pending: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calendar</h1>
        <p className="text-gray-500">Manage your schedule and deadlines</p>
      </div>

      {/* Calendar Controls */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={goToPrevious}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <h2 className="text-xl font-semibold text-gray-900 min-w-[200px] text-center">
              {currentDate.toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric',
                ...(view === 'week' && { day: 'numeric' })
              })}
              {view === 'week' && ' - ' + 
                new Date(currentDate.getTime() + 6 * 24 * 60 * 60 * 1000)
                  .toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
              }
            </h2>
            
            <button
              onClick={goToNext}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            
            <button
              onClick={goToToday}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Today
            </button>
          </div>

          <div className="flex space-x-2 bg-gray-100 rounded-xl p-1">
            {['month', 'week'].map((viewType) => (
              <button
                key={viewType}
                onClick={() => setView(viewType)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  view === viewType
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                {viewType}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-4 text-center font-semibold text-gray-700 bg-gray-50">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 border-b border-gray-100 last:border-b-0">
            {week.map((date, dayIndex) => {
              const dayTasks = getTasksForDate(date);
              const isSelected = date.toDateString() === selectedDate.toDateString();
              
              return (
                <div
                  key={dayIndex}
                  onClick={() => setSelectedDate(date)}
                  className={`min-h-[120px] p-3 border-r border-gray-100 last:border-r-0 cursor-pointer transition-all duration-200 ${
                    !isCurrentMonth(date) ? 'bg-gray-50 text-gray-400' : 'bg-white hover:bg-gray-50'
                  } ${isToday(date) ? 'bg-blue-50' : ''} ${
                    isSelected ? 'ring-2 ring-blue-500 ring-inset' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-sm font-medium ${
                      isToday(date) ? 'bg-blue-600 text-white px-2 py-1 rounded-full' : ''
                    }`}>
                      {date.getDate()}
                    </span>
                    {dayTasks.length > 0 && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {dayTasks.length}
                      </span>
                    )}
                  </div>

                  {/* Tasks for the day - MAKE THEM CLICKABLE */}
                  <div className="space-y-1 max-h-20 overflow-y-auto">
                    {dayTasks.slice(0, 3).map(task => (
                      <div
                        key={task.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTaskClick(task);
                        }}
                        className={`text-xs p-2 rounded border-l-2 cursor-pointer hover:shadow-sm transition-all duration-200 ${
                          priorityColors[task.priority]
                        } ${statusColors[task.status]} truncate`}
                        title={`${task.title} - Click to view details`}
                      >
                        {task.title}
                      </div>
                    ))}
                    {dayTasks.length > 3 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{dayTasks.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Selected Date Tasks Panel - UPDATE TASK ITEMS TO BE CLICKABLE */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Tasks for {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </h3>
        
        <div className="space-y-3">
          {getTasksForDate(selectedDate).length === 0 ? (
            <p className="text-gray-500 text-center py-4">No tasks scheduled for this date</p>
          ) : (
            getTasksForDate(selectedDate).map(task => (
              <div 
                key={task.id} 
                onClick={() => handleTaskClick(task)}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    task.priority === 'high' ? 'bg-red-500' :
                    task.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`} />
                  <div>
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <p className="text-sm text-gray-500">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
                    {task.priority} priority
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onUpdate={handleTaskUpdate}
        onDelete={handleTaskDelete}
      />
    </div>
  );
}