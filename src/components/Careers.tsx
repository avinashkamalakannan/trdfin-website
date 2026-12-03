import React from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';
import './Careers.css';

const jobs = [
  {
    title: 'Senior IT Consultant',
    department: 'Software Implementation',
    location: 'Chennai, India / Remote',
    type: 'Full-time'
  },
  {
    title: 'Cybersecurity Analyst',
    department: 'Consulting',
    location: 'Remote',
    type: 'Full-time'
  },
  {
    title: 'HR Recruitment Specialist',
    department: 'Human Resources',
    location: 'Chennai, India',
    type: 'Full-time'
  }
];

const Careers: React.FC = () => {
  return (
    <section id="careers" className="careers">
      <div className="careers-container">
        <div className="careers-header">
          <h2>Join the <span className="text-gradient">TRDFIN Team</span></h2>
          <p>Build your career with a global leader in recruitment, IT services, and consulting.</p>
        </div>

        <div className="careers-content">
          <div className="careers-intro glass">
            <div className="ci-icon-wrapper">
              <Briefcase size={32} />
            </div>
            <h3>Why Work With Us?</h3>
            <p>
              At TRDFIN Support Services, we believe in fostering an environment of innovation, continuous learning, and global collaboration. 
              With expertise spanning across 200+ markets, joining us means you'll be working on high-impact projects that transform businesses worldwide.
            </p>
          </div>

          <div className="open-positions">
            <h3>Open Positions</h3>
            <div className="jobs-list">
              {jobs.map((job, index) => (
                <div key={index} className="job-card glass">
                  <div className="job-info">
                    <h4>{job.title}</h4>
                    <div className="job-meta">
                      <span className="badge">{job.department}</span>
                      <span className="text-muted">• {job.location}</span>
                      <span className="text-muted">• {job.type}</span>
                    </div>
                  </div>
                  <button className="btn-apply">
                    Apply Now <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;
