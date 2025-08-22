import React from 'react';
import { Portfolio } from '../../types';

interface Props {
  portfolio: Portfolio;
}

const MinimalModern: React.FC<Props> = ({ portfolio }) => {
  const { personalInfo, experience, education, skills, projects, certifications } = portfolio;

  return (
    <div className="max-w-5xl mx-auto bg-white font-light text-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 pb-16 mb-16">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-6xl font-extralight tracking-tight mb-4 text-black">
              {personalInfo.name}
            </h1>
            <h2 className="text-2xl text-gray-600 mb-8 font-light">
              {personalInfo.title}
            </h2>
            <p className="text-lg leading-relaxed max-w-2xl text-gray-700 mb-8">
              {personalInfo.summary}
            </p>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center space-x-3">
                <span className="w-4 text-center">@</span>
                <span>{personalInfo.email}</span>
              </div>
              {personalInfo.phone && (
                <div className="flex items-center space-x-3">
                  <span className="w-4 text-center">+</span>
                  <span>{personalInfo.phone}</span>
                </div>
              )}
              <div className="flex items-center space-x-3">
                <span className="w-4 text-center">⌘</span>
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>
          {personalInfo.profileImage && (
            <div className="ml-16">
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-40 h-40 object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          )}
        </div>
      </header>

      {/* Experience */}
      <section className="mb-20">
        <h3 className="text-3xl font-extralight mb-12 text-black">Experience</h3>
        <div className="space-y-12">
          {experience?.map((exp, index) => (
            <div key={index}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-medium text-black">{exp.position}</h4>
                  <h5 className="text-lg text-gray-600">{exp.company}</h5>
                </div>
                <div className="text-right text-gray-500 text-sm">
                  {exp.startDate && new Date(exp.startDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short' 
                  })}
                  <span className="mx-2">→</span>
                  {exp.current ? 'Present' : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short' 
                  })}
                </div>
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
              {exp.achievements && exp.achievements.length > 0 && (
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-600 pl-4 border-l-2 border-gray-200">
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-20">
          <h3 className="text-3xl font-extralight mb-12 text-black">Selected Work</h3>
          <div className="space-y-16">
            {projects.map((project, index) => (
              <div key={index} className="group">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  <div className="lg:col-span-2">
                    <h4 className="text-2xl font-medium text-black mb-4">{project.name}</h4>
                    <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>
                    <div className="flex flex-wrap gap-4 mb-6">
                      {project.technologies?.map((tech, i) => (
                        <span
                          key={i}
                          className="text-sm text-gray-500 border-b border-gray-300 pb-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-6 text-sm">
                      {project.link && (
                        <a
                          href={project.link}
                          className="text-black border-b border-black hover:border-gray-400 transition-colors"
                        >
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          className="text-gray-600 border-b border-gray-300 hover:border-gray-600 transition-colors"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                  {project.image && (
                    <div className="lg:col-span-1">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-48 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      <section className="mb-20">
        <h3 className="text-3xl font-extralight mb-12 text-black">Capabilities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {skills?.map((skillCategory, index) => (
            <div key={index}>
              <h4 className="text-lg font-medium text-black mb-6">{skillCategory.category}</h4>
              <div className="space-y-3">
                {skillCategory.items.map((skill, i) => (
                  <div key={i} className="text-gray-700">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="mb-20">
        <h3 className="text-3xl font-extralight mb-12 text-black">Education & Recognition</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <h4 className="text-lg font-medium text-black mb-6">Education</h4>
            {education?.map((edu, index) => (
              <div key={index} className="mb-8">
                <h5 className="text-lg text-black">{edu.degree}</h5>
                <h6 className="text-gray-600 mb-2">{edu.institution}</h6>
                <p className="text-gray-700 mb-2">{edu.fieldOfStudy}</p>
                <div className="text-sm text-gray-500">
                  {edu.startDate && new Date(edu.startDate).getFullYear()} — {edu.endDate && new Date(edu.endDate).getFullYear()}
                  {edu.gpa && <span className="ml-4">GPA: {edu.gpa}</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h4 className="text-lg font-medium text-black mb-6">Certifications</h4>
              {certifications.map((cert, index) => (
                <div key={index} className="mb-8">
                  <h5 className="text-lg text-black">{cert.name}</h5>
                  <h6 className="text-gray-600 mb-2">{cert.issuer}</h6>
                  <div className="text-sm text-gray-500">
                    {cert.date && new Date(cert.date).toLocaleDateString()}
                    {cert.credentialId && <span className="ml-4">ID: {cert.credentialId}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <footer className="border-t border-gray-200 pt-16 pb-8">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-light text-black mb-4">Let's Connect</h3>
            <p className="text-gray-600 max-w-md">
              Interested in collaborating or discussing opportunities? 
              I'd love to hear from you.
            </p>
          </div>
          <div className="text-right space-y-2">
            <div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-black border-b border-black hover:border-gray-400 transition-colors"
              >
                {personalInfo.email}
              </a>
            </div>
            {personalInfo.socialLinks?.linkedin && (
              <div>
                <a
                  href={personalInfo.socialLinks.linkedin}
                  className="text-gray-600 border-b border-gray-300 hover:border-gray-600 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            )}
            {personalInfo.socialLinks?.website && (
              <div>
                <a
                  href={personalInfo.socialLinks.website}
                  className="text-gray-600 border-b border-gray-300 hover:border-gray-600 transition-colors"
                >
                  Portfolio
                </a>
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MinimalModern;