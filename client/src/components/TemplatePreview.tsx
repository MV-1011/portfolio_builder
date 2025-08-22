import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Template } from '../types';
import * as TemplateComponents from './Templates';

interface TemplateWithSample {
  template: Template;
  samplePortfolio: any;
}

const TemplatePreview: React.FC = () => {
  const [templatesWithSamples, setTemplatesWithSamples] = useState<TemplateWithSample[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateWithSample | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchTemplatesWithSamples();
  }, []);

  const fetchTemplatesWithSamples = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/templates/with-samples/all`);
      setTemplatesWithSamples(response.data);
    } catch (err) {
      setError('Failed to load templates');
      console.error('Error fetching templates:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderTemplate = (templateWithSample: TemplateWithSample) => {
    const { template, samplePortfolio } = templateWithSample;
    
    if (!samplePortfolio) {
      return (
        <div className="p-8 text-center text-gray-500">
          No sample data available for this template
        </div>
      );
    }

    // Dynamically get the template component
    const TemplateComponent = (TemplateComponents as any)[template.componentName];
    
    if (!TemplateComponent) {
      return (
        <div className="p-8 text-center text-red-500">
          Template component not found: {template.componentName}
        </div>
      );
    }

    return <TemplateComponent portfolio={samplePortfolio} />;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading templates...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Template Selector */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Portfolio Templates Preview</h1>
          <div className="flex flex-wrap gap-4">
            {templatesWithSamples.map((templateWithSample) => (
              <button
                key={templateWithSample.template._id}
                onClick={() => setSelectedTemplate(templateWithSample)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  selectedTemplate?.template._id === templateWithSample.template._id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {templateWithSample.template.name}
                {templateWithSample.template.isPremium && (
                  <span className="ml-2 text-xs bg-yellow-400 text-yellow-900 px-2 py-1 rounded">
                    Premium
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Template Preview */}
      <div className="py-8">
        {selectedTemplate ? (
          <div>
            {/* Template Info */}
            <div className="max-w-7xl mx-auto px-4 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {selectedTemplate.template.name}
                </h2>
                <p className="text-gray-600 mb-4">{selectedTemplate.template.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {selectedTemplate.template.category}
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {selectedTemplate.template.layout}
                  </span>
                  {selectedTemplate.template.isPremium && (
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                      Premium
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.template.features?.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rendered Template */}
            <div className="bg-white shadow-lg">
              {renderTemplate(selectedTemplate)}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Select a Template to Preview
              </h2>
              <p className="text-gray-600">
                Choose from the templates above to see a live preview with sample data.
                Each template showcases different design styles and layouts perfect for various professions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplatePreview;