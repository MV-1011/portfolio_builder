import React from 'react';
import { Portfolio } from '../../types';

interface Props {
  portfolio: Portfolio;
}

const ExecutiveBusiness: React.FC<Props> = ({ portfolio }) => {
  const { personalInfo, experience, education, skills, projects, certifications, customSections } = portfolio;

  return (
    <div className="max-w-6xl mx-auto bg-gray-50 font-serif">
      {/* Executive Header */}
      <header className="bg-gray-900 text-white">
        <div className="p-12">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-4 tracking-tight">{personalInfo.name}</h1>
              <h2 className="text-2xl text-amber-400 mb-6 font-light">{personalInfo.title}</h2>
              <p className="text-xl text-gray-300 leading-relaxed max-w-3xl">
                {personalInfo.summary}
              </p>
            </div>
            {personalInfo.profileImage && (
              <div className="ml-12">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-48 h-48 rounded-lg object-cover shadow-2xl"
                />
              </div>
            )}
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-amber-400 text-sm uppercase tracking-wide">Contact</div>
                <div className="text-white mt-1">{personalInfo.email}</div>
              </div>
              <div>
                <div className="text-amber-400 text-sm uppercase tracking-wide">Location</div>
                <div className="text-white mt-1">{personalInfo.location}</div>
              </div>
              <div>
                <div className="text-amber-400 text-sm uppercase tracking-wide">LinkedIn</div>
                <div className="text-white mt-1">
                  <a href={personalInfo.socialLinks?.linkedin} className="hover:text-amber-400 transition-colors">
                    Connect
                  </a>
                </div>
              </div>
              <div>
                <div className="text-amber-400 text-sm uppercase tracking-wide">Website</div>
                <div className="text-white mt-1">
                  <a href={personalInfo.socialLinks?.website} className="hover:text-amber-400 transition-colors">
                    Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-12">
        {/* Executive Summary & Key Metrics */}
        <section className="mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-amber-500 pb-4">
              Executive Overview
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">Leadership Philosophy</h4>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Driving digital transformation and innovation through strategic technology leadership, 
                  team development, and operational excellence. Committed to building high-performing 
                  organizations that deliver exceptional business outcomes.
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Years Experience</span>
                    <span className="font-semibold">15+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Team Size Led</span>
                    <span className="font-semibold">300+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost Savings</span>
                    <span className="font-semibold">$50M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Successful IPO</span>
                    <span className="font-semibold">$2.5B</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Experience */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">Executive Experience</h3>
          <div className="space-y-8">
            {experience?.map((exp, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{exp.position}</h4>
                    <h5 className="text-xl text-amber-600 font-semibold mb-3">{exp.company}</h5>
                    <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                  </div>
                  <div className="text-right ml-8">
                    <div className="bg-gray-100 px-4 py-2 rounded-lg">
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="font-semibold">
                        {exp.startDate && new Date(exp.startDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short' 
                        })} - {exp.current ? 'Present' : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short' 
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="border-t border-gray-200 pt-6">
                    <h6 className="text-lg font-semibold text-gray-800 mb-4">Key Achievements</h6>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Core Competencies */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">Core Competencies</h3>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {skills?.map((skillCategory, index) => (
                <div key={index}>
                  <h4 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-amber-200">
                    {skillCategory.category}
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {skillCategory.items.map((skill, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <span className="text-gray-700 font-medium">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Initiatives */}
        {projects && projects.length > 0 && (
          <section className="mb-16">
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Strategic Initiatives</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-8">
                  <h4 className="text-xl font-bold text-gray-800 mb-4">{project.name}</h4>
                  <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Timeline</span>
                      <span className="font-semibold">
                        {project.startDate && new Date(project.startDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short' 
                        })} - {project.endDate ? new Date(project.endDate).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'short' 
                        }) : 'Ongoing'}
                      </span>
                    </div>
                    
                    {project.technologies && project.technologies.length > 0 && (
                      <div>
                        <div className="text-gray-600 mb-2">Technologies & Methodologies</div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Custom Sections */}
        {customSections && customSections.length > 0 && (
          <section className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {customSections.map((section, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-amber-500 pb-3">
                    {section.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Professional Development */}
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">Education & Professional Development</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h4 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white mr-3">
                  🎓
                </span>
                Academic Background
              </h4>
              {education?.map((edu, index) => (
                <div key={index} className="mb-6 last:mb-0 pb-6 last:pb-0 border-b last:border-b-0 border-gray-200">
                  <h5 className="text-lg font-semibold text-gray-800">{edu.degree}</h5>
                  <h6 className="text-amber-600 font-medium text-lg">{edu.institution}</h6>
                  <p className="text-gray-700 mb-2">{edu.fieldOfStudy}</p>
                  <div className="text-sm text-gray-600">
                    {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate && new Date(edu.endDate).getFullYear()}
                    {edu.gpa && ` • GPA: ${edu.gpa}`}
                  </div>
                  {edu.description && (
                    <p className="text-gray-600 text-sm mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h4 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                  <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white mr-3">
                    🏆
                  </span>
                  Professional Certifications
                </h4>
                {certifications.map((cert, index) => (
                  <div key={index} className="mb-6 last:mb-0 pb-6 last:pb-0 border-b last:border-b-0 border-gray-200">
                    <h5 className="text-lg font-semibold text-gray-800">{cert.name}</h5>
                    <h6 className="text-amber-600 font-medium">{cert.issuer}</h6>
                    <div className="text-sm text-gray-600 mt-1">
                      Issued: {cert.date && new Date(cert.date).toLocaleDateString()}
                      {cert.credentialId && ` • Credential ID: ${cert.credentialId}`}
                    </div>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        className="text-amber-600 hover:text-amber-700 text-sm mt-2 inline-block"
                      >
                        Verify Credential →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gray-900 text-white rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to Drive Innovation Together?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Let's discuss how strategic technology leadership can accelerate your organization's digital transformation and business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${personalInfo.email}`}
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Schedule Executive Consultation
            </a>
            <a
              href={personalInfo.socialLinks?.linkedin}
              className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition-all"
            >
              Connect on LinkedIn
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ExecutiveBusiness;