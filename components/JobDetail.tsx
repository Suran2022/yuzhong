import React from 'react';
import { Job } from '../types';
import { ArrowLeft, Clock, Banknote, Calendar, Heart, Share2, MessageSquare, Zap, CheckCircle2 } from 'lucide-react';

interface JobDetailProps {
  job: Job;
  onBack: () => void;
}

const JobDetail: React.FC<JobDetailProps> = ({ job, onBack }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-neutral-100 overflow-hidden">
        {/* Header Section inside Card */}
        <div className="p-6 md:p-8 border-b border-neutral-100">
            <button onClick={onBack} className="flex items-center text-neutral-500 hover:text-olive-600 mb-6 transition-colors text-sm group">
                <ArrowLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" /> 返回列表
            </button>
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-3">
                       <span className="px-3 py-1 bg-olive-50 text-olive-700 rounded text-xs font-medium border border-olive-100">{job.type}</span>
                       <span className="text-neutral-400 text-xs flex items-center gap-1">
                         <Clock size={12} /> {job.publishTime}发布
                       </span>
                   </div>
                   <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6 leading-tight">{job.title}</h1>
                   
                   <div className="flex items-center gap-3">
                        <img src={job.avatar} alt={job.nickname} className="w-12 h-12 rounded-full border border-neutral-200 object-cover" />
                        <div>
                            <div className="text-base font-bold text-neutral-900">{job.nickname}</div>
                            <div className="text-xs text-neutral-500 flex items-center gap-2 mt-0.5">
                              <span className="bg-neutral-100 px-1.5 rounded text-neutral-600">已实名</span>
                              <span>信用极好</span>
                            </div>
                        </div>
                   </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-4 md:gap-1 mt-2 md:mt-0 p-4 md:p-0 bg-neutral-50 md:bg-transparent rounded-lg">
                    <div className="text-3xl font-bold text-olive-600">¥{job.budget.toLocaleString()}</div>
                    <div className="flex items-center gap-1 text-sm text-neutral-500">
                      <Calendar size={14} />
                      工期：{job.duration}
                    </div>
                </div>
            </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-8">
            <section>
                <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2 border-l-4 border-olive-500 pl-3">
                    任务详情
                </h3>
                <div className="text-neutral-600 leading-relaxed whitespace-pre-line text-base">
                    {job.description}
                </div>
            </section>

            <section>
                <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2 border-l-4 border-olive-500 pl-3">
                   能力要求
                </h3>
                <div className="bg-neutral-50 rounded-xl p-6 border border-neutral-100">
                    <ul className="space-y-3">
                        {job.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-3 text-neutral-700">
                                <CheckCircle2 className="text-olive-500 mt-0.5 flex-shrink-0" size={18} />
                                <span className="text-sm md:text-base">{req}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            
             {/* Action Buttons */}
             <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
                    <button className="flex items-center justify-center gap-2 px-4 py-2 text-neutral-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                        <Heart size={20} />
                        <span className="text-sm">收藏</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2 text-neutral-500 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-all">
                        <Share2 size={20} />
                        <span className="text-sm">分享</span>
                    </button>
                </div>
                
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-6 py-3 rounded-lg border border-brown-800 text-brown-800 font-medium hover:bg-brown-50 transition-colors flex items-center justify-center gap-2">
                        <MessageSquare size={18} />
                        先聊一聊
                    </button>
                    <button className="flex-1 md:flex-none px-8 py-3 rounded-lg bg-olive-500 text-white font-bold hover:bg-olive-600 shadow-lg shadow-olive-500/30 hover:shadow-olive-500/40 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                        <Zap size={18} />
                        立即申请
                    </button>
                </div>
             </div>
        </div>
    </div>
  );
}
export default JobDetail;