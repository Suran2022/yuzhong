import React from 'react';

interface CookieBannerProps {
  onAccept: () => void;
}

const CookieBanner: React.FC<CookieBannerProps> = ({ onAccept }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-brown-800 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-50 p-4 md:p-6 transform transition-transform">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-600 max-w-3xl">
          <span className="font-bold text-olive-700">Cookie 收集确认：</span>
          我们使用 Cookie 来改善您的体验。第一次访问本平台，我们需要告知您我们将收集必要的浏览数据以优化服务。继续使用即代表您同意我们的隐私政策。
        </p>
        <button 
          onClick={onAccept}
          className="whitespace-nowrap bg-olive-500 hover:bg-olive-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
        >
          我知道了
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;