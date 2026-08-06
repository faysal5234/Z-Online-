import React, { useEffect, useState } from 'react';

export const TopLoader: React.FC<{ activeKey: string }> = ({ activeKey }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setProgress(30);
    
    const timer1 = setTimeout(() => setProgress(70), 50);
    const timer2 = setTimeout(() => setProgress(100), 150);
    const timer3 = setTimeout(() => {
      setIsLoading(false);
      setProgress(0);
    }, 250);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [activeKey]);

  if (!isLoading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-transparent">
      <div 
        className="h-full bg-blue-600 shadow-[0_0_10px_#2563eb] transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
