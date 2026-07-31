import { useEffect } from 'react';
import { Project } from '../types';
import { X, Download, Calendar, User, Briefcase, ExternalLink } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[500] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300 overflow-y-auto"
    >
      <div className="bg-[var(--cream)] border border-[var(--border)] max-w-4xl w-full max-h-[92vh] flex flex-col relative overflow-hidden shadow-2xl my-auto">
        {/* Top bar buttons */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)] bg-[var(--cream2)]">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold)] font-medium">
            {project.tag}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={project.img}
              target="_blank"
              rel="noopener noreferrer"
              download={`${project.id}.jpg`}
              title="Open / Download image"
              className="p-2 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--warm)] rounded transition-colors text-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline text-[9px] uppercase tracking-wider">Download</span>
            </a>
            <button
              onClick={onClose}
              id="close-modal-btn"
              className="p-2 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--warm)] rounded transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8">
          {/* Main preview image frame */}
          <div className="w-full bg-[var(--cream3)] border border-[var(--border)] overflow-hidden rounded-sm flex items-center justify-center min-h-[300px] max-h-[550px]">
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-full object-contain max-h-[550px]"
            />
          </div>

          {/* Text Details */}
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[var(--ink)] font-normal leading-tight mb-4">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] font-light leading-relaxed mb-8 max-w-3xl">
              {project.desc}
            </p>

            {/* Metadata Table */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] bg-[var(--cream2)] text-xs">
              <div className="p-4 flex flex-col gap-1">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[var(--gold)]" /> Client
                </span>
                <span className="text-sm text-[var(--ink)] font-medium">{project.client}</span>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[var(--gold)]" /> Year
                </span>
                <span className="text-sm text-[var(--ink)] font-medium">{project.year}</span>
              </div>
              <div className="p-4 flex flex-col gap-1">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--gold)]" /> Role
                </span>
                <span className="text-sm text-[var(--ink)] font-medium">{project.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
