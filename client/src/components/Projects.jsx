import React, { useState } from "react";
import ProjectDetail from './ProjectDetail';

export default function Projects() {
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      name: "Website Redesign", 
      description: "Complete overhaul of company website with modern design",
      tasks: 12, 
      completed: 8,
      priority: "high",
      status: "in-progress",
      dueDate: "2025-12-15",
      team: ["You", "Sarah", "Mike"],
      color: "blue"
    },
    { 
      id: 2, 
      name: "Mobile App Launch", 
      description: "Develop and launch new mobile application",
      tasks: 7, 
      completed: 3,
      priority: "medium",
      status: "planning",
      dueDate: "2025-11-30",
      team: ["You", "Alex"],
      color: "green"
    },
    { 
      id: 3, 
      name: "Q4 Marketing Campaign", 
      description: "End of year marketing initiatives",
      tasks: 5, 
      completed: 5,
      priority: "low",
      status: "completed",
      dueDate: "2025-10-31",
      team: ["You", "Lisa"],
      color: "purple"
    },
  ]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsProjectModalOpen(true);
  };
  
  const handleProjectUpdate = (updatedProject) => {
    setProjects(prev => prev.map(project => 
      project.id === updatedProject.id ? updatedProject : project
    ));
  };
  
  const handleProjectDelete = (projectId) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
    setIsProjectModalOpen(false);
  };

  const statusColors = {
    "in-progress": "bg-blue-100 text-blue-700",
    "planning": "bg-yellow-100 text-yellow-700",
    "completed": "bg-green-100 text-green-700",
    "on-hold": "bg-gray-100 text-gray-700"
  };

  const priorityColors = {
    "high": "text-red-600",
    "medium": "text-yellow-600",
    "low": "text-green-600"
  };

  const projectColors = {
    "blue": "from-blue-500 to-blue-600",
    "green": "from-green-500 to-green-600",
    "purple": "from-purple-500 to-purple-600",
    "orange": "from-orange-500 to-orange-600"
  };

  const filteredProjects = projects.filter(project => 
    filter === "all" || project.status === filter
  );

  const getProgressPercentage = (completed, total) => {
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const formatDueDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    return `In ${diffDays} days`;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
          <p className="text-gray-500">Manage and track your project progress</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          {/* Filter */}
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Projects</option>
            <option value="planning">Planning</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On Hold</option>
          </select>

          {/* Add Project Button */}
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">{projects.length}</div>
          <div className="text-sm text-gray-500">Total Projects</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-blue-600">
            {projects.filter(p => p.status === 'in-progress').length}
          </div>
          <div className="text-sm text-gray-500">In Progress</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-green-600">
            {projects.filter(p => p.status === 'completed').length}
          </div>
          <div className="text-sm text-gray-500">Completed</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {projects.reduce((acc, project) => acc + project.tasks, 0)}
          </div>
          <div className="text-sm text-gray-500">Total Tasks</div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group overflow-hidden"
          >
            {/* Project Header with Gradient */}
            <div className={`h-2 bg-gradient-to-r ${projectColors[project.color]}`}></div>
            
            <div className="p-6">
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {project.name}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {project.description}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
                  {project.status.replace('-', ' ')}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-500">
                    {getProgressPercentage(project.completed, project.tasks)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${projectColors[project.color]}`}
                    style={{
                      width: `${getProgressPercentage(project.completed, project.tasks)}%`,
                    }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{project.completed} completed</span>
                  <span>{project.tasks} total</span>
                </div>
              </div>

              {/* Project Meta */}
              <div className="space-y-3">
                {/* Due Date */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Due date</span>
                  <span className={`text-sm font-medium ${priorityColors[project.priority]}`}>
                    {formatDueDate(project.dueDate)}
                  </span>
                </div>

                {/* Team */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Team</span>
                  <div className="flex -space-x-2">
                    {project.team.map((member, index) => (
                      <div 
                        key={index}
                        className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white"
                        title={member}
                      >
                        {member.charAt(0)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => handleProjectClick(project)}
                  className="flex-1 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                >
                  View Details
                </button>

                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📁</div>
          <p className="text-gray-500 text-lg">No projects found</p>
          <p className="text-gray-400 text-sm mb-6">Try selecting a different filter or create a new project</p>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Create Project
          </button>
        </div>
      )}

      {/* Project Detail Modal */}
      <ProjectDetail
        project={selectedProject}
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onUpdate={handleProjectUpdate}
        onDelete={handleProjectDelete}
      />
    </div>
  );
}