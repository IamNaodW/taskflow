import React, { useState } from 'react';
import TaskDetailModal from './TaskDetailModal';

const FILTERS = ['all', 'completed', 'in-progress', 'pending', 'cancelled'];
const SORT_OPTIONS = [
  { value: 'dueDate-asc', label: 'Due Date (Earliest)' },
  { value: 'dueDate-desc', label: 'Due Date (Latest)' },
  { value: 'priority-high', label: 'Priority (High to Low)' },
  { value: 'priority-low', label: 'Priority (Low to High)' },
  { value: 'title-asc', label: 'Title (A to Z)' },
  { value: 'title-desc', label: 'Title (Z to A)' },
  { value: 'status', label: 'Status' },
];

export default function Tasks() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate-asc');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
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

  // Helper to get colors dynamically for border or tags
  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    low: 'bg-green-50 text-green-700 border-green-200',
  };

  const statusColors = {
    completed: 'bg-green-50 text-green-700 border border-green-200',
    'in-progress': 'bg-blue-50 text-blue-700 border border-blue-200',
    cancelled: 'bg-gray-100 text-gray-600 border border-gray-300',
    pending: 'bg-orange-50 text-orange-700 border border-orange-200',
  };

  const statusIcons = {
    completed: '✓',
    'in-progress': '⟳',
    cancelled: '✕',
    pending: '⋯',
  };

  const priorityWeights = {
    high: 3,
    medium: 2,
    low: 1,
  };

  const statusWeights = {
    'in-progress': 4,
    pending: 3,
    completed: 2,
    cancelled: 1,
  };

  // Handler functions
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

  // Filter tasks based on active filter
  const filteredTasks = tasks.filter(task => activeFilter === 'all' || task.status === activeFilter);

  // Sort tasks based on selected sort option
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate-asc':
        return new Date(a.dueDate) - new Date(b.dueDate);
      
      case 'dueDate-desc':
        return new Date(b.dueDate) - new Date(a.dueDate);
      
      case 'priority-high':
        return priorityWeights[b.priority] - priorityWeights[a.priority];
      
      case 'priority-low':
        return priorityWeights[a.priority] - priorityWeights[b.priority];
      
      case 'title-asc':
        return a.title.localeCompare(b.title);
      
      case 'title-desc':
        return b.title.localeCompare(a.title);
      
      case 'status':
        return statusWeights[b.status] - statusWeights[a.status];
      
      default:
        return 0;
    }
  });

  const formatDueDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = (dateString, status) => {
    const taskDate = new Date(dateString);
    const today = new Date();
    // Clear time part for accurate date comparison
    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);
    
    return taskDate < today && status !== 'completed';
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Tasks</h1>
        <p className="text-gray-500">Manage and track your tasks efficiently</p>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-2xl p-1 w-fit">
          {FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 capitalize ${
                activeFilter === filter
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              {filter === 'all' ? 'All' : filter.replace('-', ' ')}
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-600 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-sm"
          >
            {SORT_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold">{sortedTasks.length}</span> task{sortedTasks.length !== 1 ? 's' : ''}
          {activeFilter !== 'all' && (
            <span> • Filtered by <span className="font-semibold capitalize">{activeFilter.replace('-', ' ')}</span></span>
          )}
          <span> • Sorted by <span className="font-semibold">{SORT_OPTIONS.find(opt => opt.value === sortBy)?.label}</span></span>
        </p>
        
        {sortedTasks.length > 0 && (
          <button 
            onClick={() => {
              setActiveFilter('all');
              setSortBy('dueDate-asc');
            }}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {sortedTasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <p className="text-gray-500 text-lg">No tasks found</p>
            <p className="text-gray-400 text-sm mb-4">Try selecting a different filter or creating a new task</p>
            <button 
              onClick={() => setActiveFilter('all')}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              Show All Tasks
            </button>
          </div>
        ) : (
          sortedTasks.map(task => (
            <div
              key={task.id}
              onClick={() => handleTaskClick(task)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Status Indicator */}
                  <div className={`w-3 h-3 rounded-full mt-2 flex-shrink-0 ${
                    task.status === 'completed' ? 'bg-green-500' :
                    task.status === 'in-progress' ? 'bg-blue-500' :
                    task.status === 'cancelled' ? 'bg-gray-400' :
                    'bg-orange-500'
                  }`} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className={`font-semibold text-gray-900 text-lg ${
                        task.status === 'completed' ? 'line-through text-gray-400' : ''
                      }`}>
                        {task.title}
                      </h3>
                      {isOverdue(task.dueDate, task.status) && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                          Overdue
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 flex-wrap gap-2">
                      {/* Due Date */}
                      <div className={`flex items-center space-x-2 text-sm ${
                        isOverdue(task.dueDate, task.status) ? 'text-red-600 font-medium' : 'text-gray-500'
                      }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{formatDueDate(task.dueDate)}</span>
                      </div>

                      {/* Priority Badge */}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[task.priority]}`}
                      >
                        {task.priority} priority
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2 ${statusColors[task.status]}`}>
                  <span className="text-xs">{statusIcons[task.status]}</span>
                  <span className="capitalize">{task.status.replace('-', ' ')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div 
                className="flex items-center justify-end space-x-3 mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => handleTaskClick(task)}
                  className="text-gray-400 hover:text-blue-600 transition-colors duration-200 p-2"
                  title="Edit task"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm('Are you sure you want to delete this task?')) {
                      handleTaskDelete(task.id);
                    }
                  }}
                  className="text-gray-400 hover:text-red-600 transition-colors duration-200 p-2"
                  title="Delete task"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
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