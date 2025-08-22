import React, { useState, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { uploadResume, clearResumeData } from '../store/slices/portfolioSlice';

const CreatePortfolio: React.FC = () => {
  const [step, setStep] = useState(1);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const dispatch = useAppDispatch();
  const { selectedTemplate } = useAppSelector((state) => state.template);
  const { resumeData, isLoading } = useAppSelector((state) => state.portfolio);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    dispatch(uploadResume(file));
  };

  const handleSkipResume = () => {
    setStep(2);
  };

  const handleContinueWithResume = () => {
    setStep(2);
  };

  if (!selectedTemplate) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No Template Selected
          </h1>
          <p className="text-gray-600 mb-6">
            Please select a template first to create your portfolio.
          </p>
          <a
            href="/templates"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Choose Template
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center">
          <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`rounded-full h-8 w-8 flex items-center justify-center border-2 ${step >= 1 ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'}`}>
              1
            </div>
            <span className="ml-2 font-medium">Upload Resume</span>
          </div>
          <div className="flex-1 h-0.5 bg-gray-300 mx-4"></div>
          <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`rounded-full h-8 w-8 flex items-center justify-center border-2 ${step >= 2 ? 'border-blue-600 bg-blue-600 text-white' : 'border-gray-300'}`}>
              2
            </div>
            <span className="ml-2 font-medium">Customize</span>
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Upload Your Resume
          </h2>
          <p className="text-gray-600 mb-8">
            Upload your resume and we'll automatically extract your information to populate your portfolio.
            You can always edit this information later.
          </p>

          {!resumeData ? (
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center ${
                dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.docx"
                onChange={handleFileInput}
              />
              
              <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Drop your resume here
              </h3>
              <p className="text-gray-500 mb-4">
                Supports PDF and DOCX files up to 5MB
              </p>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                disabled={isLoading}
              >
                {isLoading ? 'Processing...' : 'Choose File'}
              </button>
            </div>
          ) : (
            <div className="border border-green-300 rounded-lg p-6 bg-green-50">
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 text-green-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-green-900 ml-2">
                  Resume processed successfully!
                </h3>
              </div>
              
              <div className="text-sm text-green-700 mb-4">
                <p>✓ Personal information extracted</p>
                <p>✓ Work experience found</p>
                <p>✓ Skills identified</p>
                <p>✓ Education background parsed</p>
              </div>
              
              <div className="flex space-x-4">
                <button
                  onClick={handleContinueWithResume}
                  className="bg-green-600 text-white px-6 py-2 rounded-md font-medium hover:bg-green-700 transition-colors"
                >
                  Continue with this data
                </button>
                <button
                  onClick={() => {
                    dispatch(clearResumeData());
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                  className="border border-green-600 text-green-600 px-6 py-2 rounded-md font-medium hover:bg-green-50 transition-colors"
                >
                  Upload different file
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleSkipResume}
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              Skip this step and fill manually →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Customize Your Portfolio
          </h2>
          <p className="text-gray-600 mb-8">
            Review and edit your information. You can customize everything to match your preferences.
          </p>
          
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              Portfolio customization interface will be implemented here
            </div>
            <div className="text-sm text-gray-400">
              This will include forms for editing personal info, experience, skills, projects, etc.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatePortfolio;