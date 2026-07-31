import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project, CategoryType } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowUpRight, Filter } from 'lucide-react';

interface WorkSectionProps {
  onSelectProject: (p: Project) => void;
}

export default function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeCategory === 'all' || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories: { label: string; value: CategoryType }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Branding', value: 'brand' },
    { label: 'Print / Editorial', value: 'print' },
    { label: 'Digital Design', value: 'digital' },
  ];

  return (
    <section id="work" className="py-24 sm:py-32 bg-[var(--cream2)] border-y border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16">
        {/* Section Header & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
              <span className="text-[var(--muted2)] font-mono">02</span>
              <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
              Selected Portfolio
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-none text-[var(--ink)]">
              Crafted <br />
              <em className="italic text-[var(--gold)]">Works</em>
            </h2>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            {/* Search Input */}
            <div className="relative min-w-[200px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted2)]" />
              <input
                type="text"
                placeholder="Search works..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--cream)] border border-[var(--border)] pl-9 pr-4 py-2 text-xs text-[var(--ink)] placeholder-[var(--muted2)] outline-none focus:border-[var(--gold)] transition-colors"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex border border-[var(--border)] bg-[var(--cream)] overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`text-[9px] uppercase tracking-[0.25em] px-4 py-2.5 transition-colors whitespace-nowrap ${
                    activeCategory === cat.value
                      ? 'bg-[var(--ink)] text-[var(--cream)] font-medium'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--warm)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer bg-[var(--cream)] border border-[var(--border)] overflow-hidden flex flex-col transition-all duration-500 hover:shadow-xl hover:border-[var(--gold)]"
              >
                {/* Image Container with Hover Overlay */}
                <div className="relative aspect-[4/3] bg-[var(--cream3)] overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[var(--cream)]/90 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-8 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] tracking-[0.4em] uppercase text-[var(--gold)] font-medium">
                        {project.tag}
                      </span>
                      <h3 className="font-serif text-2xl text-[var(--ink)] font-normal mt-2 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[var(--muted)] line-clamp-3 mt-3 font-light">
                        {project.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[9px] tracking-[0.3em] uppercase text-[var(--ink)] border-b border-[var(--gold)] w-fit pb-1 font-medium">
                      <span>View Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--gold)]" />
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="p-4 flex items-center justify-between border-t border-[var(--border)] bg-[var(--cream)]">
                  <span className="text-xs font-medium text-[var(--ink2)] tracking-wide">
                    {project.title}
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-[var(--muted2)] border border-[var(--border)] px-2 py-0.5">
                    {project.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-[var(--muted)]">
            <Filter className="w-8 h-8 mx-auto text-[var(--gold)] opacity-50 mb-3" />
            <p className="text-sm">No portfolio items found matching your filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
