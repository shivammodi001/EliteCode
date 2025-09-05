import React, { useState } from 'react';
import { Plus, Edit, Trash2, Video , Home, RefreshCw, Zap } from 'lucide-react';
import { NavLink } from 'react-router';

function Admin() {
  const [selectedOption, setSelectedOption] = useState(null);

  const adminOptions = [
    {
      id: 'create',
      title: 'Create Problem',
      description: 'Add a new coding problem to the platform',
      icon: Plus,
      color: 'btn-success',
      bgColor: 'bg-success/10',
      route: '/admin/create'
    },
    {
      id: 'update',
      title: 'Update Problem',
      description: 'Edit existing problems and their details',
      icon: Edit,
      color: 'btn-warning',
      bgColor: 'bg-warning/10',
      route: '/admin/update'
    },
    {
      id: 'delete',
      title: 'Delete Problem',
      description: 'Remove problems from the platform',
      icon: Trash2,
      color: 'btn-error',
      bgColor: 'bg-error/10',
      route: '/admin/delete'
    },
    {
      id: 'video',
      title: 'Video Problem',
      description: 'Upload And Delete Videos',
      icon: Video,
      color: 'btn-error',
      bgColor: 'bg-error/10',
      route: '/admin/video'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-400 to-purple-600 p-4 flex justify-between items-center">
        <div className="text-lg font-bold">Admin Panel</div>
        <NavLink
          to="/"
          className="btn bg-white text-black font-bold px-6 py-2 rounded-xl shadow hover:bg-gray-200 transition"
        >
          Back to Home
        </NavLink>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 flex-1">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Admin Panel
          </h1>
          <p className="text-gray-400 text-lg">
            Manage coding problems on your platform
          </p>
        </div>

        {/* Admin Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {adminOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <div
                key={option.id}
                className="card bg-gray-900 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="card-body items-center text-center p-8">
                  {/* Icon */}
                  <div className={`${option.bgColor} p-4 rounded-full mb-4`}>
                    <IconComponent size={32} className="text-white" />
                  </div>
                  
                  {/* Title */}
                  <h2 className="card-title text-xl mb-2 text-white">
                    {option.title}
                  </h2>
                  
                  {/* Description */}
                  <p className="text-gray-400 mb-6">
                    {option.description}
                  </p>
                  
                  {/* Action Button */}
                  <div className="card-actions">
                    <NavLink 
                      to={option.route}
                      className={`btn ${option.color} btn-wide text-white hover:bg-opacity-90`}
                    >
                      {option.title}
                    </NavLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Admin;