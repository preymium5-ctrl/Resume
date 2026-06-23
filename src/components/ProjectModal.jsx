import React, { useEffect } from 'react';
import { X, ExternalLink, Sparkles } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectModal({ project, onClose, language = 'en' }) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!project) return null;

  const modalLabels = {
    en: {
      features: 'Key Features & Functionality',
      source: 'View Source',
      demo: 'Live Demo'
    },
    ja: {
      features: '主な機能と特徴',
      source: 'コードを見る',
      demo: 'デモを見る'
    }
  };

  const labels = modalLabels[language];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <img 
          src={project.image} 
          alt={project.title} 
          className="modal-header-image"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop';
          }}
        />

        <div className="modal-body">
          <div className="modal-tech">
            {project.tech.map((t) => (
              <span key={t} className="tech-tag">
                {t}
              </span>
            ))}
          </div>

          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-description">{project.description}</p>

          <h4 className="modal-section-title">
            <Sparkles size={18} />
            {labels.features}
          </h4>

          <ul className="features-list">
            {project.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>

          <div className="modal-footer">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              <Github size={18} />
              {labels.source}
            </a>
            <a 
              href={project.demo} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              <ExternalLink size={18} />
              {labels.demo}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
