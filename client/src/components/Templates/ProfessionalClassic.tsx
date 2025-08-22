import React from 'react';
import { Portfolio } from '../../types';

interface Props {
  portfolio: Portfolio;
}

const ProfessionalClassic: React.FC<Props> = ({ portfolio }) => {
  const { personalInfo, experience, education, skills, projects, certifications, languages } = portfolio;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg">
      {/* Header Section */}
      <div className="bg-blue-600 text-white p-8">
        <div className="flex items-center space-x-6">
          {personalInfo.profileImage && (
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="w-32 h-32 rounded-full border-4 border-white object-cover"
            />
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{personalInfo.name}</h1>
            <h2 className="text-xl text-blue-100 mb-4">{personalInfo.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div>📧 {personalInfo.email}</div>
              <div>📱 {personalInfo.phone}</div>
              <div>📍 {personalInfo.location}</div>
              <div className="flex space-x-4">
                {personalInfo.socialLinks?.linkedin && (
                  <a href={personalInfo.socialLinks.linkedin} className="text-blue-200 hover:text-white">
                    LinkedIn
                  </a>
                )}
                {personalInfo.socialLinks?.github && (
                  <a href={personalInfo.socialLinks.github} className="text-blue-200 hover:text-white">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
            Professional Summary
          </h3>
          <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
        </section>

        {/* Experience */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience?.map((exp, index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">{exp.position}</h4>
                    <h5 className="text-lg text-blue-600 font-medium">{exp.company}</h5>
                  </div>
                  <div className="text-sm text-gray-600">
                    {exp.startDate && new Date(exp.startDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short' 
                    })} - {exp.current ? 'Present' : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short' 
                    })}
                  </div>
                </div>
                <p className="text-gray-700 mb-3">{exp.description}</p>
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills?.map((skillCategory, index) => (
              <div key={index}>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">{skillCategory.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.items.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
              Key Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-32 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{project.name}</h4>
                  <p className="text-gray-700 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies?.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4 text-sm">
                    {project.link && (
                      <a href={project.link} className="text-blue-600 hover:underline">
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="text-blue-600 hover:underline">
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <section>
            <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
              Education
            </h3>
            {education?.map((edu, index) => (
              <div key={index} className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800">{edu.degree}</h4>
                <h5 className="text-blue-600 font-medium">{edu.institution}</h5>
                <p className="text-gray-700">{edu.fieldOfStudy}</p>
                <p className="text-sm text-gray-600">
                  {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate && new Date(edu.endDate).getFullYear()}
                  {edu.gpa && ` • GPA: ${edu.gpa}`}
                </p>
              </div>
            ))}
          </section>

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
                Certifications
              </h3>
              {certifications.map((cert, index) => (
                <div key={index} className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-800">{cert.name}</h4>
                  <h5 className="text-blue-600 font-medium">{cert.issuer}</h5>
                  <p className="text-sm text-gray-600">
                    {cert.date && new Date(cert.date).toLocaleDateString()}
                    {cert.credentialId && ` • ID: ${cert.credentialId}`}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Languages */}
        {languages && languages.length > 0 && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-600 pb-2 mb-4">
              Languages
            </h3>
            <div className="flex flex-wrap gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="text-gray-700">
                  <span className="font-medium">{lang.language}</span> - {lang.proficiency}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProfessionalClassic;