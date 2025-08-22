import React from 'react';
import { Portfolio } from '../../types';

interface Props {
  portfolio: Portfolio;
}

const CreativePortfolio: React.FC<Props> = ({ portfolio }) => {
  const { personalInfo, experience, education, skills, projects, certifications } = portfolio;

  return (
    <div className="max-w-6xl mx-auto bg-gradient-to-br from-purple-50 to-amber-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative p-12">
          <div className="flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-12">
            {personalInfo.profileImage && (
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
            )}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                {personalInfo.name}
              </h1>
              <h2 className="text-2xl lg:text-3xl text-purple-200 mb-6 font-light">
                {personalInfo.title}
              </h2>
              <p className="text-lg text-purple-100 max-w-2xl leading-relaxed mb-8">
                {personalInfo.summary}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                {personalInfo.socialLinks?.linkedin && (
                  <a
                    href={personalInfo.socialLinks.linkedin}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-full transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>💼</span>
                    <span>LinkedIn</span>
                  </a>
                )}
                {personalInfo.socialLinks?.github && (
                  <a
                    href={personalInfo.socialLinks.github}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-full transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>🔗</span>
                    <span>GitHub</span>
                  </a>
                )}
                <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full flex items-center space-x-2">
                  <span>📧</span>
                  <span>{personalInfo.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 lg:p-12">
        {/* Projects Showcase */}
        {projects && projects.length > 0 && (
          <section className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-4">
                Featured Projects
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-amber-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                >
                  {project.image && (
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
                    </div>
                  )}
                  <div className="p-8">
                    <h4 className="text-2xl font-bold text-gray-800 mb-3">{project.name}</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies?.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-gradient-to-r from-purple-100 to-amber-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      {project.link && (
                        <a
                          href={project.link}
                          className="bg-gradient-to-r from-purple-600 to-amber-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300"
                        >
                          View Project
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          className="border-2 border-purple-600 text-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-4">
              Professional Journey
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-amber-600 mx-auto rounded-full"></div>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 to-amber-600 rounded-full"></div>
            {experience?.map((exp, index) => (
              <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{exp.position}</h4>
                    <h5 className="text-xl text-purple-600 font-semibold mb-3">{exp.company}</h5>
                    <p className="text-sm text-gray-500 mb-4">
                      {exp.startDate && new Date(exp.startDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short' 
                      })} - {exp.current ? 'Present' : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short' 
                      })}
                    </p>
                    <p className="text-gray-700 mb-4">{exp.description}</p>
                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-amber-500 mt-1">✨</span>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="w-6 h-6 bg-white border-4 border-purple-600 rounded-full"></div>
                </div>
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-4">
              Creative Arsenal
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-amber-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills?.map((skillCategory, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <h4 className="text-xl font-bold text-gray-800 mb-6 text-center">{skillCategory.category}</h4>
                <div className="space-y-3">
                  {skillCategory.items.map((skill, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-r from-purple-100 to-amber-100 text-purple-800 px-4 py-2 rounded-xl text-center font-medium"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-amber-600 bg-clip-text text-transparent mb-4">
              Learning & Growth
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-amber-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-3">🎓</span>
                Education
              </h4>
              {education?.map((edu, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <h5 className="text-lg font-semibold text-gray-800">{edu.degree}</h5>
                  <h6 className="text-purple-600 font-medium">{edu.institution}</h6>
                  <p className="text-gray-700">{edu.fieldOfStudy}</p>
                  <p className="text-sm text-gray-500">
                    {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate && new Date(edu.endDate).getFullYear()}
                    {edu.gpa && ` • GPA: ${edu.gpa}`}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <span className="mr-3">🏆</span>
                  Certifications
                </h4>
                {certifications.map((cert, index) => (
                  <div key={index} className="mb-6 last:mb-0">
                    <h5 className="text-lg font-semibold text-gray-800">{cert.name}</h5>
                    <h6 className="text-purple-600 font-medium">{cert.issuer}</h6>
                    <p className="text-sm text-gray-500">
                      {cert.date && new Date(cert.date).toLocaleDateString()}
                      {cert.credentialId && ` • ID: ${cert.credentialId}`}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-purple-600 to-amber-600 rounded-3xl p-12 text-white">
            <h3 className="text-4xl font-bold mb-4">Let's Create Something Amazing Together</h3>
            <p className="text-xl text-purple-100 mb-8">Ready to bring your creative vision to life?</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors duration-300"
              >
                Get In Touch
              </a>
              {personalInfo.socialLinks?.website && (
                <a
                  href={personalInfo.socialLinks.website}
                  className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
                >
                  View Portfolio
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CreativePortfolio;