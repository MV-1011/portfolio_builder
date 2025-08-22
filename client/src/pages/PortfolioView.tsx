import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Portfolio } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const PortfolioView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await axios.get(`${API_URL}/portfolios/public/${slug}`);
        setPortfolio(response.data);
      } catch (err) {
        setError('Portfolio not found');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPortfolio();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading portfolio...</div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Portfolio Not Found
          </h1>
          <p className="text-gray-600">
            The portfolio you're looking for doesn't exist or hasn't been published.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {portfolio.personalInfo?.name || 'Portfolio'}
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            {portfolio.personalInfo?.title || 'Professional'}
          </p>
          <div className="flex justify-center space-x-6 text-gray-500">
            {portfolio.personalInfo?.email && (
              <a href={`mailto:${portfolio.personalInfo.email}`} className="hover:text-blue-600">
                {portfolio.personalInfo.email}
              </a>
            )}
            {portfolio.personalInfo?.phone && (
              <span>{portfolio.personalInfo.phone}</span>
            )}
            {portfolio.personalInfo?.location && (
              <span>{portfolio.personalInfo.location}</span>
            )}
          </div>
        </header>

        {portfolio.personalInfo?.summary && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">
              {portfolio.personalInfo.summary}
            </p>
          </section>
        )}

        {portfolio.experience && portfolio.experience.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Experience</h2>
            <div className="space-y-6">
              {portfolio.experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {exp.position}
                  </h3>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  <p className="text-gray-500 text-sm mb-2">
                    {new Date(exp.startDate).getFullYear()} - {exp.current ? 'Present' : new Date(exp.endDate!).getFullYear()}
                  </p>
                  <p className="text-gray-700">{exp.description}</p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 mt-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {portfolio.skills && portfolio.skills.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.skills.map((skillGroup, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-500">
            Created with Portfolio Builder
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PortfolioView;