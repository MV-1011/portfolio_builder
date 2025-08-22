import React from 'react';
import { Portfolio } from '../../types';

interface Props {
  portfolio: Portfolio;
}

const TechDeveloper: React.FC<Props> = ({ portfolio }) => {
  const { personalInfo, experience, education, skills, projects, certifications, customSections } = portfolio;

  return (
    <div className="max-w-7xl mx-auto bg-slate-900 text-green-400 font-mono min-h-screen">
      {/* Terminal Header */}
      <div className="bg-slate-800 border-b border-green-500/30 p-4">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="text-green-300 text-sm ml-4">
            {personalInfo.name?.toLowerCase().replace(' ', '_')}@portfolio:~$
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="flex items-start space-x-8">
            <div className="flex-1">
              <div className="mb-4">
                <span className="text-green-500">$</span> <span className="text-white">whoami</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-4 text-white">{personalInfo.name}</h1>
              <h2 className="text-xl lg:text-2xl text-green-400 mb-6">{personalInfo.title}</h2>
              
              <div className="bg-slate-800 p-6 rounded-lg border border-green-500/30 mb-6">
                <div className="text-green-500 mb-2">// Personal Summary</div>
                <p className="text-gray-300 leading-relaxed">{personalInfo.summary}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="bg-slate-800 p-4 rounded border border-green-500/20">
                  <span className="text-green-500">email:</span> <span className="text-white">{personalInfo.email}</span>
                </div>
                <div className="bg-slate-800 p-4 rounded border border-green-500/20">
                  <span className="text-green-500">location:</span> <span className="text-white">{personalInfo.location}</span>
                </div>
                <div className="bg-slate-800 p-4 rounded border border-green-500/20">
                  <span className="text-green-500">github:</span>{' '}
                  <a href={personalInfo.socialLinks?.github} className="text-green-400 hover:text-green-300">
                    {personalInfo.socialLinks?.github?.replace('https://github.com/', '')}
                  </a>
                </div>
                <div className="bg-slate-800 p-4 rounded border border-green-500/20">
                  <span className="text-green-500">linkedin:</span>{' '}
                  <a href={personalInfo.socialLinks?.linkedin} className="text-green-400 hover:text-green-300">
                    /in/{personalInfo.socialLinks?.linkedin?.split('/').pop()}
                  </a>
                </div>
              </div>
            </div>
            
            {personalInfo.profileImage && (
              <div className="hidden lg:block">
                <div className="w-48 h-48 bg-slate-800 border border-green-500/30 rounded-lg overflow-hidden">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover filter sepia brightness-110 contrast-125"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Skills Matrix */}
        <section className="mb-12">
          <div className="mb-6">
            <span className="text-green-500">$</span> <span className="text-white">cat skills.json</span>
          </div>
          <div className="bg-slate-800 rounded-lg border border-green-500/30 p-6">
            <div className="text-green-500 mb-4">{'{'}</div>
            {skills?.map((skillCategory, index) => (
              <div key={index} className="ml-4 mb-4">
                <div className="text-white">
                  <span className="text-green-400">"{skillCategory.category.toLowerCase().replace(' ', '_')}"</span>: [
                </div>
                <div className="ml-4">
                  {skillCategory.items.map((skill, i) => (
                    <div key={i} className="text-gray-300">
                      "{skill}"{i < skillCategory.items.length - 1 ? ',' : ''}
                    </div>
                  ))}
                </div>
                <div className="text-white">]{index < (skills?.length || 0) - 1 ? ',' : ''}</div>
              </div>
            ))}
            <div className="text-green-500">{'}'}</div>
          </div>
        </section>

        {/* Projects Repository */}
        {projects && projects.length > 0 && (
          <section className="mb-12">
            <div className="mb-6">
              <span className="text-green-500">$</span> <span className="text-white">git log --oneline --projects</span>
            </div>
            <div className="space-y-6">
              {projects.map((project, index) => (
                <div key={index} className="bg-slate-800 border border-green-500/30 rounded-lg overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-2">{project.name}</h4>
                        <p className="text-gray-300 leading-relaxed mb-4">{project.description}</p>
                      </div>
                      {project.image && (
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-24 h-24 object-cover rounded border border-green-500/30 ml-6"
                        />
                      )}
                    </div>
                    
                    <div className="mb-4">
                      <div className="text-green-500 text-sm mb-2">// Technologies Used</div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies?.map((tech, i) => (
                          <span
                            key={i}
                            className="bg-green-500/20 text-green-300 px-3 py-1 rounded text-sm border border-green-500/40"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4 text-sm">
                      {project.github && (
                        <a
                          href={project.github}
                          className="text-green-400 hover:text-green-300 flex items-center space-x-1"
                        >
                          <span>📁</span>
                          <span>Repository</span>
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          className="text-green-400 hover:text-green-300 flex items-center space-x-1"
                        >
                          <span>🚀</span>
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Work History */}
        <section className="mb-12">
          <div className="mb-6">
            <span className="text-green-500">$</span> <span className="text-white">history | grep work</span>
          </div>
          <div className="space-y-6">
            {experience?.map((exp, index) => (
              <div key={index} className="bg-slate-800 border border-green-500/30 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white">{exp.position}</h4>
                    <h5 className="text-green-400 text-lg">{exp.company}</h5>
                  </div>
                  <div className="text-gray-400 text-sm">
                    {exp.startDate && new Date(exp.startDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short' 
                    })} → {exp.current ? 'Present' : exp.endDate && new Date(exp.endDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short' 
                    })}
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                
                {exp.achievements && exp.achievements.length > 0 && (
                  <div>
                    <div className="text-green-500 text-sm mb-2">// Key Achievements</div>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-300 flex items-start space-x-2">
                          <span className="text-green-400 mt-1">→</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Custom Sections */}
        {customSections && customSections.length > 0 && (
          <section className="mb-12">
            {customSections.map((section, index) => (
              <div key={index} className="mb-8">
                <div className="mb-4">
                  <span className="text-green-500">$</span> <span className="text-white">cat {section.title.toLowerCase().replace(' ', '_')}.md</span>
                </div>
                <div className="bg-slate-800 border border-green-500/30 rounded-lg p-6">
                  <h4 className="text-xl font-bold text-white mb-4">{section.title}</h4>
                  <p className="text-gray-300 leading-relaxed">{section.content}</p>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Education & Certifications */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <div className="mb-4">
                <span className="text-green-500">$</span> <span className="text-white">ls education/</span>
              </div>
              <div className="bg-slate-800 border border-green-500/30 rounded-lg p-6">
                {education?.map((edu, index) => (
                  <div key={index} className="mb-6 last:mb-0">
                    <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                    <h5 className="text-green-400">{edu.institution}</h5>
                    <p className="text-gray-300">{edu.fieldOfStudy}</p>
                    <div className="text-sm text-gray-400">
                      {edu.startDate && new Date(edu.startDate).getFullYear()} - {edu.endDate && new Date(edu.endDate).getFullYear()}
                      {edu.gpa && ` | GPA: ${edu.gpa}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div>
                <div className="mb-4">
                  <span className="text-green-500">$</span> <span className="text-white">ls certificates/</span>
                </div>
                <div className="bg-slate-800 border border-green-500/30 rounded-lg p-6">
                  {certifications.map((cert, index) => (
                    <div key={index} className="mb-6 last:mb-0">
                      <h4 className="text-lg font-bold text-white">{cert.name}</h4>
                      <h5 className="text-green-400">{cert.issuer}</h5>
                      <div className="text-sm text-gray-400">
                        {cert.date && new Date(cert.date).toLocaleDateString()}
                        {cert.credentialId && ` | ID: ${cert.credentialId}`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-green-500/30 pt-8">
          <div className="text-center">
            <div className="mb-4">
              <span className="text-green-500">$</span> <span className="text-white">echo "Let's connect and build something amazing together!"</span>
            </div>
            <div className="text-gray-300">
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-green-400 hover:text-green-300"
              >
                {personalInfo.email}
              </a>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              <span className="text-green-500">$</span> Last login: {new Date().toLocaleString()}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default TechDeveloper;