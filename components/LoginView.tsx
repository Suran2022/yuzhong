import React, { useState, useRef } from 'react';
import Modal from './Modal';
import { AGREEMENT_TEXT } from '../constants';
import { ArrowLeft } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onCancel }) => {
  const [method, setMethod] = useState<'phone' | 'email'>('phone');
  const [inputValue, setInputValue] = useState('');
  const [code, setCode] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [showAgreementModal, setShowAgreementModal] = useState(false);
  const [hasReadFullAgreement, setHasReadFullAgreement] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [timer, setTimer] = useState(0);

  const agreementContentRef = useRef<HTMLDivElement>(null);

  const handleSendCode = () => {
    if (!inputValue) return;
    setIsCodeSent(true);
    setTimer(60);
    // Mock timer
    const interval = setInterval(() => {
        setTimer((prev) => {
            if (prev <= 1) {
                clearInterval(interval);
                setIsCodeSent(false);
                return 0;
            }
            return prev - 1;
        });
    }, 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAgreed && inputValue && code) {
      onLoginSuccess();
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    // Allow a small buffer (e.g. 5px)
    if (scrollHeight - scrollTop - clientHeight < 5) {
      setHasReadFullAgreement(true);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4 relative">
       <button 
        onClick={onCancel}
        className="absolute top-6 left-6 flex items-center gap-2 text-neutral-500 hover:text-neutral-800 transition-colors"
       >
         <ArrowLeft size={20} /> 返回首页
       </button>

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 border border-neutral-100">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-olive-900 mb-2">欢迎来到 与众</h1>
          <p className="text-neutral-500">简单、高效的技能变现平台</p>
        </div>

        <div className="flex bg-neutral-100 p-1 rounded-lg mb-8">
            <button 
                onClick={() => setMethod('phone')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${method === 'phone' ? 'bg-white text-olive-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
                手机验证码登录
            </button>
            <button 
                onClick={() => setMethod('email')}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${method === 'email' ? 'bg-white text-olive-600 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'}`}
            >
                邮箱验证码登录
            </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
            <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                    {method === 'phone' ? '手机号码' : '电子邮箱'}
                </label>
                <input 
                    type={method === 'phone' ? 'tel' : 'email'}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:border-olive-500 focus:ring-1 focus:ring-olive-500 transition-all"
                    placeholder={method === 'phone' ? '请输入手机号' : '请输入邮箱地址'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </div>
            
            <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                    验证码
                </label>
                <div className="flex gap-3">
                    <input 
                        type="text"
                        className="flex-1 px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:border-olive-500 focus:ring-1 focus:ring-olive-500 transition-all"
                        placeholder="4位验证码"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        maxLength={4}
                    />
                    <button 
                        type="button"
                        disabled={!inputValue || isCodeSent}
                        onClick={handleSendCode}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors border ${!inputValue || isCodeSent ? 'bg-neutral-100 text-neutral-400 border-neutral-200' : 'bg-white text-olive-600 border-olive-200 hover:bg-olive-50'}`}
                    >
                        {isCodeSent ? `${timer}s 后重发` : '获取验证码'}
                    </button>
                </div>
            </div>

            <div className="flex items-start gap-3">
                <input 
                    type="checkbox" 
                    id="agreement" 
                    checked={isAgreed}
                    onChange={(e) => setIsAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 text-olive-600 border-neutral-300 rounded focus:ring-olive-500"
                />
                <label htmlFor="agreement" className="text-sm text-neutral-500 leading-tight select-none">
                    登录即代表您同意
                    <span 
                        className="text-olive-600 font-medium cursor-pointer hover:underline mx-1"
                        onClick={() => setShowAgreementModal(true)}
                    >
                        《用户协议与隐私条款》
                    </span>
                    <br />
                    <span className="text-xs text-neutral-400">请务必完整阅读条款后勾选</span>
                </label>
            </div>

            <button 
                type="submit"
                disabled={!isAgreed || !inputValue || !code}
                className={`w-full py-3.5 rounded-lg font-bold text-lg transition-all shadow-md ${(!isAgreed || !inputValue || !code) ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none' : 'bg-olive-500 hover:bg-olive-600 text-white shadow-olive-500/30'}`}
            >
                登录 / 注册
            </button>
        </form>
      </div>

      <Modal 
        isOpen={showAgreementModal} 
        onClose={() => setShowAgreementModal(false)}
        title="用户协议与隐私条款"
        footer={
            <div className="flex justify-end">
                <button 
                    disabled={!hasReadFullAgreement}
                    onClick={() => {
                        setIsAgreed(true);
                        setShowAgreementModal(false);
                    }}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${hasReadFullAgreement ? 'bg-olive-600 text-white' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'}`}
                >
                    {hasReadFullAgreement ? '我已阅读并同意' : '请阅读到底部'}
                </button>
            </div>
        }
      >
        <div 
            ref={agreementContentRef}
            onScroll={handleScroll}
            className="text-sm text-neutral-600 leading-relaxed whitespace-pre-wrap h-64 overflow-y-auto border border-neutral-100 p-4 rounded bg-neutral-50"
        >
            {AGREEMENT_TEXT}
        </div>
      </Modal>
    </div>
  );
};

export default LoginView;