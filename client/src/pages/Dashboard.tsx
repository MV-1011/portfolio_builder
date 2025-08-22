import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchPortfolios } from '../store/slices/portfolioSlice';

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { portfolios, isLoading } = useAppSelector((state) => state.portfolio);
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchPortfolios());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading your portfolios...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your portfolios and create new ones
          </p>
        </div>
        <Link
          to="/create"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Create New Portfolio
        </Link>
      </div>

      {portfolios.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No portfolios yet
          </h3>
          <p className="text-gray-500 mb-6">
            Get started by creating your first portfolio
          </p>
          <Link
            to="/create"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Create Your First Portfolio
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <div
              key={portfolio._id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {portfolio.personalInfo?.name || 'Untitled Portfolio'}
                </h3>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    portfolio.isPublished
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {portfolio.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="text-gray-600 mb-4">
                {portfolio.personalInfo?.title || 'No title set'}
              </p>
              <div className="flex space-x-2">
                <Link
                  to={`/create?edit=${portfolio._id}`}
                  className="flex-1 bg-blue-600 text-white text-center py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Edit
                </Link>
                {portfolio.isPublished && (
                  <Link
                    to={`/portfolio/${portfolio.slug}`}
                    target="_blank"
                    className="flex-1 bg-gray-600 text-white text-center py-2 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
                  >
                    View
                  </Link>
                )}
              </div>
              <div className="mt-3 text-xs text-gray-500">
                Updated {new Date(portfolio.updatedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;