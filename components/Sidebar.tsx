import React from 'react';
import { User } from '../types';
import { ShieldCheck, Star, MessageSquare, Briefcase, Clock, CheckCircle } from 'lucide-react';

interface SidebarProps {
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLoginClick, onLogoutClick }) => {
  if (!user) {
    return (
      <div className="sticky top-8 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-100 text-center">
          <h3 className="text-xl font-bold text-neutral-900 mb-2">加入与众</h3>
          <p className="text-neutral-500 text-sm mb-6">连接技能与需求，开启您的副业之旅</p>
          <button 
            onClick={onLoginClick}
            className="w-full bg-olive-500 hover:bg-olive-600 text-white font-medium py-3 rounded-lg transition-colors shadow-sm"
          >
            登录 / 注册
          </button>
        </div>
        
        <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-100">
            <h4 className="font-bold text-neutral-800 mb-3 text-sm">平台优势</h4>
            <ul className="space-y-3 text-sm text-neutral-600">
                <li className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-olive-500"/>
                    资金托管，安全无忧
                </li>
                <li className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-olive-500"/>
                    实名认证，真实可靠
                </li>
                <li className="flex items-center gap-2">
                    <Star size={16} className="text-olive-500"/>
                    优质雇主，即时沟通
                </li>
            </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="sticky top-8 space-y-6">
      {/* User Info Card */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-100">
        <div className="flex items-center gap-4 mb-6">
          <img src={user.avatar} alt={user.nickname} className="w-16 h-16 rounded-full border-2 border-olive-100" />
          <div>
            <h3 className="font-bold text-lg text-neutral-900">{user.nickname}</h3>
            <div className="flex items-center gap-2 text-xs mt-1">
               {user.isSigned && (
                   <span className="bg-olive-50 text-olive-600 px-2 py-0.5 rounded border border-olive-200">已签约</span>
               )}
               <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded">Lv.{user.level}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6 px-2">
            <div className="text-center">
                <div className="text-xs text-neutral-400 mb-1">信用分</div>
                <div className="text-xl font-bold text-olive-600">{user.creditScore}</div>
            </div>
            <div className="w-px h-8 bg-neutral-100"></div>
            <div className="text-center">
                <div className="text-xs text-neutral-400 mb-1">好评率</div>
                <div className="text-xl font-bold text-neutral-800">99%</div>
            </div>
            <div className="w-px h-8 bg-neutral-100"></div>
            <div className="text-center">
                <div className="text-xs text-neutral-400 mb-1">已完结</div>
                <div className="text-xl font-bold text-neutral-800">{user.stats.finished}</div>
            </div>
        </div>

        <h4 className="font-bold text-neutral-800 mb-4 text-sm flex items-center gap-2">
            <Briefcase size={16} /> 工作台
        </h4>
        <div className="grid grid-cols-2 gap-3 mb-6">
            <DashboardItem icon={<MessageSquare size={18}/>} label="沟通中" count={user.stats.communicating} />
            <DashboardItem icon={<Briefcase size={18}/>} label="工作中" count={user.stats.working} active />
            <DashboardItem icon={<Clock size={18}/>} label="待确认" count={user.stats.pending} />
            <DashboardItem icon={<CheckCircle size={18}/>} label="已完结" count={user.stats.finished} />
        </div>

        <div className="space-y-2">
             <button className="w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 rounded transition-colors flex justify-between items-center group">
                我的作品
                <span className="text-neutral-300 group-hover:text-olive-500">→</span>
             </button>
             <button className="w-full text-left px-4 py-2 text-sm text-neutral-600 hover:bg-neutral-50 rounded transition-colors flex justify-between items-center group">
                我的评价
                <span className="text-neutral-300 group-hover:text-olive-500">→</span>
             </button>
        </div>
        
        <div className="mt-6 pt-4 border-t border-neutral-100">
             <button onClick={onLogoutClick} className="text-xs text-neutral-400 hover:text-red-500 transition-colors">
                 退出登录
             </button>
        </div>
      </div>
    </div>
  );
};

const DashboardItem: React.FC<{icon: React.ReactNode, label: string, count: number, active?: boolean}> = ({icon, label, count, active}) => (
    <div className={`p-3 rounded-lg flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${active ? 'bg-olive-50 border border-olive-200' : 'bg-neutral-50 hover:bg-neutral-100'}`}>
        <div className={`${active ? 'text-olive-600' : 'text-neutral-500'}`}>{icon}</div>
        <div className="text-xs text-neutral-500">{label}</div>
        <div className={`text-sm font-bold ${active ? 'text-olive-700' : 'text-neutral-800'}`}>{count}</div>
    </div>
)

export default Sidebar;