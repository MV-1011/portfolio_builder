import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchTemplates, selectTemplate } from '../store/slices/templateSlice';
import TemplatePreview from '../components/TemplatePreview';

const Templates: React.FC = () => {
  const dispatch = useAppDispatch();
  const { templates, isLoading } = useAppSelector((state) => state.template);
  const { token } = useAppSelector((state) => state.auth);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    dispatch(fetchTemplates());
  }, [dispatch]);

  const handleSelectTemplate = (template: any) => {
    dispatch(selectTemplate(template));
  };

  const sampleTemplates = [
    {
      _id: '1',
      name: 'Professional Classic',
      description: 'Clean and professional design perfect for corporate environments',
      category: 'professional',
      thumbnail: '/api/placeholder/300/400',
      isPremium: false,
      componentName: 'ProfessionalClassic'
    },
    {
      _id: '2',
      name: 'Creative Portfolio',
      description: 'Modern creative layout for designers and artists',
      category: 'creative',
      thumbnail: '/api/placeholder/300/400',
      isPremium: false,
      componentName: 'CreativePortfolio'
    },
    {
      _id: '3',
      name: 'Minimal Modern',
      description: 'Clean minimal design with modern typography',
      category: 'minimal',
      thumbnail: '/api/placeholder/300/400',
      isPremium: false,
      componentName: 'MinimalModern'
    }
  ];

  const displayTemplates = templates.length > 0 ? templates : sampleTemplates;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading templates...</div>
      </div>
    );
  }

  if (viewMode === 'preview') {
    return <TemplatePreview />;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Template
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Select from our collection of professionally designed portfolio templates.
          Each template is fully responsive and customizable.
        </p>
        
        {/* View Mode Toggle */}
        <div className="mt-8">
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Template Gallery
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'preview'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Live Preview
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayTemplates.map((template) => (
          <div
            key={template._id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="h-64 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Template Preview</span>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-gray-900">
                  {template.name}
                </h3>
                {template.isPremium && (
                  <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full">
                    Premium
                  </span>
                )}
              </div>
              <p className="text-gray-600 mb-4">{template.description}</p>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {template.category}
                </span>
                {token ? (
                  <Link
                    to="/create"
                    onClick={() => handleSelectTemplate(template)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Use Template
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
                  >
                    Sign in to use
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Templates;