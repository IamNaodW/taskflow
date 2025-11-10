import React, { useState } from 'react';

export default function ProjectDetail({ 
  project, 
  isOpen, 
  onClose, 
  onUpdate, 
  onDelete 
}) {
  const [editedProject, setEditedProject] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Sample tasks for the project
  const [projectTasks, setProjectTasks] = useState([
    { id: 1, title: 'Design homepage layout', status: 'completed', dueDate: '2025-11-10', priority: 'high', projectId: 1 },
    { id: 2, title: 'Implement responsive design', status: 'in-progress', dueDate: '2025-11-15', priority: 'high', projectId: 1 },
    { id: 3, title: 'Optimize page performance', status: 'pending', dueDate: '2025-11-20', priority: 'medium', projectId: 1 },
    { id: 4, title: 'Write unit tests', status: 'pending', dueDate: '2025-11-25', priority: 'low', projectId: 1 },
  ]);

  React.useEffect(() => {
    if (project) {
      setEditedProject(prev => {
        if (!prev || prev.id !== project.id) {
          return { ...project };
        }
        return prev;
      });
      setIsEditing(false);
    }
  }, [project]);

  if (!isOpen || !project) return null;

  const handleSave = () => {
    if (onUpdate && editedProject) {
      onUpdate(editedProject);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProject({ ...project });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project and all its tasks?')) {
      onDelete(project.id);
      onClose();
    }
  };

  const handleInputChange = (field, value) => {
    setEditedProject(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTaskToProject = () => {
    if (newTaskTitle.trim() === '') return;
    
    const newTask = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      status: 'pending',
      dueDate: new Date().toISOString().split('T')[0],
      priority: 'medium',
      projectId: project.id
    };
    
    setProjectTasks(prev => [...prev, newTask]);
    setNewTaskTitle('');
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setProjectTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setProjectTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const statusColors = {
    "in-progress": "bg-blue-100 text-blue-700",
    "planning": "bg-yellow-100 text-yellow-700",
    "completed": "bg-green-100 text-green-700",
    "on-hold": "bg-gray-100 text-gray-700"
  };

  const priorityColors = {
    "high": "bg-red-100 text-red-700 border-red-200",
    "medium": "bg-yellow-100 text-yellow-700 border-yellow-200",
    "low": "bg-green-100 text-green-700 border-green-200",
  };

  const taskStatusColors = {
    completed: 'bg-green-50 text-green-700',
    'in-progress': 'bg-blue-50 text-blue-700',
    pending: 'bg-orange-50 text-orange-700',
  };

  const projectColors = {
    "blue": "from-blue-500 to-blue-600",
    "green": "from-green-500 to-green-600",
    "purple": "from-purple-500 to-purple-600",
    "orange": "from-orange-500 to-orange-600",
  };

  const progressPercentage = project.tasks > 0 ? Math.round((project.completed / project.tasks) * 100) : 0;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const filteredTasks = {
    all: projectTasks,
    pending: projectTasks.filter(task => task.status === 'pending'),
    'in-progress': projectTasks.filter(task => task.status === 'in-progress'),
    completed: projectTasks.filter(task => task.status === 'completed'),
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div 
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden transform transition-all duration-300 scale-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header with Gradient */}
          <div className={`bg-gradient-to-r ${projectColors[project.color]} p-6 text-white`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold">📁</span>
                </div>
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProject.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="text-2xl font-bold bg-transparent border-b border-white border-opacity-50 focus:border-opacity-100 focus:outline-none py-1 text-white placeholder-white placeholder-opacity-70"
                      placeholder="Project name"
                      autoFocus
                    />
                  ) : (
                    <h2 className="text-2xl font-bold">{project.name}</h2>
                  )}
                  <p className="text-white text-opacity-90 mt-1">
                    {project.team?.join(', ')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 text-white text-opacity-80 hover:text-opacity-100 transition-colors duration-200"
                    title="Edit project"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 text-white text-opacity-80 hover:text-opacity-100 transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6">
              {['overview', 'tasks', 'team', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize transition-colors duration-200 ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Project Progress</span>
                    <span className="text-sm text-gray-500">{progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full bg-gradient-to-r ${projectColors[project.color]}`}
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{project.completed} completed</span>
                    <span>{project.tasks} total tasks</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Description
                  </label>
                  {isEditing ? (
                    <textarea
                      value={editedProject.description || ''}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe the project..."
                      rows="4"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                  ) : (
                    <div className="bg-gray-50 rounded-lg p-4">
                      {project.description ? (
                        <p className="text-gray-700 whitespace-pre-wrap">{project.description}</p>
                      ) : (
                        <p className="text-gray-400 italic">No description added</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Status</label>
                    {isEditing ? (
                      <select
                        value={editedProject.status}
                        onChange={(e) => handleInputChange('status', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="planning">Planning</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="on-hold">On Hold</option>
                      </select>
                    ) : (
                      <div className="mt-1">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status]}`}>
                          {project.status.replace('-', ' ')}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Due Date</label>
                    {isEditing ? (
                      <input
                        type="date"
                        value={editedProject.dueDate}
                        onChange={(e) => handleInputChange('dueDate', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-600 mt-1">{formatDate(project.dueDate)}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div className="space-y-4">
                {/* Add Task */}
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => e.key === 'Enter' && addTaskToProject()}
                  />
                  <button
                    onClick={addTaskToProject}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Add
                  </button>
                </div>

                {/* Task Filters */}
                <div className="flex space-x-2">
                  {['all', 'pending', 'in-progress', 'completed'].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveTab(`tasks-${filter}`)}
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        activeTab === `tasks-${filter}`
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {filter} ({filteredTasks[filter]?.length || 0})
                    </button>
                  ))}
                </div>

                {/* Task List */}
                <div className="space-y-2">
                  {projectTasks.filter(task => 
                    activeTab === 'tasks' || activeTab === 'tasks-all' || task.status === activeTab.replace('tasks-', '')
                  ).map(task => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={task.status === 'completed'}
                          onChange={(e) => updateTaskStatus(task.id, e.target.checked ? 'completed' : 'pending')}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                          {task.title}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${priorityColors[task.priority]}`}>
                          {task.priority}
                        </span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors duration-200"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
                <div className="space-y-3">
                  {project.team?.map((member, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {member.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-700">{member}</span>
                      </div>
                      <span className="text-sm text-gray-500">Member</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Danger Zone</h3>
                  <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                    <p className="text-red-700 text-sm mb-3">
                      Deleting this project will remove all associated tasks and cannot be undone.
                    </p>
                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
                    >
                      Delete Project
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                {isEditing && (
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
                  >
                    Delete Project
                  </button>
                )}
              </div>
              
              <div className="flex space-x-3">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                    >
                      Save Changes
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onClose}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
