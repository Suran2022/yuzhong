import React from 'react';
import { Job } from '../types';
import { Clock, Banknote, Calendar } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onClick?: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative w-full bg-white p-6 rounded-lg transition-all duration-300 border border-transparent hover:border-brown-800 hover:shadow-glow mb-4 cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <img 
            src={job.avatar} 
            alt={job.nickname} 
            className="w-10 h-10 rounded-full object-cover border border-neutral-200"
          />
          <div>
            <h3 className="font-medium text-neutral-900 text-sm">{job.nickname}</h3>
            <span className="text-xs text-neutral-400">{job.publishTime}</span>
          </div>
        </div>
        <span className="inline-block px-2 py-1 bg-neutral-100 text-neutral-500 text-xs rounded-md">
          {job.type}
        </span>
      </div>

      <h2 className="text-lg font-bold text-neutral-900 mb-2 line-clamp-1 group-hover:text-olive-600 transition-colors">
        {job.title}
      </h2>
      
      <p className="text-sm text-neutral-500 mb-4 line-clamp-2 min-h-[40px]">
        {job.description}
      </p>

      <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-neutral-100">
        <div className="flex items-center gap-4 text-neutral-600">
            <div className="flex items-center gap-1" title="预算">
                <Banknote size={16} className="text-olive-500" />
                <span className="font-semibold text-olive-600">¥{job.budget.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1" title="工期">
                <Calendar size={16} className="text-neutral-400" />
                <span>{job.duration}</span>
            </div>
        </div>
        <div className="flex gap-2">
            {job.tags.slice(0,2).map(tag => (
                <span key={tag} className="text-xs text-neutral-400 bg-neutral-50 px-2 py-1 rounded">
                    {tag}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default JobCard;