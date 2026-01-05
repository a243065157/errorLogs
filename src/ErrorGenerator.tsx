import React, { useState, useEffect } from 'react';
import { HistoryProvider } from './contexts/HistoryContext';
import BugForm from './components/BugForm';
import OutputResult from './components/OutputResult';
import HistoryList from './components/HistoryList';
import { HistoryItem } from './types/history';
import { Button } from './components/ui/button';

interface ErrorGeneratorContentProps {
  showHistory: boolean;
  onCloseHistory: () => void;
  activeMenu: 'tools' | 'actions' | null;
  setActiveMenu: React.Dispatch<React.SetStateAction<'tools' | 'actions' | null>>;
}

const ErrorGeneratorContent: React.FC<ErrorGeneratorContentProps> = ({
  showHistory,
  onCloseHistory,
  activeMenu,
  setActiveMenu
}) => {
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    remarks: '',
    apiAddress: '',
    requestMethod: '',
    requestHeaders: '',
    requestBody: '',
    errorMessage: ''
  });

  useEffect(() => {
    setLoading(false);
  }, []);

  // 实现恢复历史记录的功能
  const handleRestoreHistory = (item: HistoryItem) => {
    setFormData(item.data);
  };

  return (
    <div className='w-full h-full overflow-hidden'>
      {loading && <div className='fixed inset-0 bg-white/80 flex justify-center items-center text-2xl text-[var(--md-sys-color-primary)] z-50'>加载中...</div>}
      <div className='rounded-3xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] shadow-xl h-full overflow-hidden'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 lg:p-6 h-full min-h-0 overflow-hidden'>
          <BugForm
            formData={formData}
            setFormData={setFormData}
          />
          <OutputResult
            formData={formData}
            setFormData={setFormData}
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
        </div>
      </div>

      <div
        className={`fixed inset-0 bg-[var(--md-sys-color-scrim)] transition-opacity ${showHistory ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onCloseHistory}
      />
      <div
        className={`fixed right-0 top-0 h-full w-[360px] bg-[var(--md-sys-color-surface)] shadow-2xl border-l border-[var(--md-sys-color-outline-variant)] transition-transform ${
          showHistory ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex items-center justify-between px-4 py-4 border-b border-[var(--md-sys-color-outline-variant)]'>
          <div className='text-base font-semibold text-[var(--md-sys-color-on-surface)]'>历史记录</div>
          <Button
            variant='ghost'
            size='icon'
            className='text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
            onClick={onCloseHistory}
            aria-label='关闭'
          >
            ×
          </Button>
        </div>
        <div className='h-[calc(100%-64px)] overflow-y-auto p-4'>
          <HistoryList onRestoreHistory={handleRestoreHistory} />
        </div>
      </div>
    </div>
  );
};

interface ErrorGeneratorProps {
  showHistory: boolean;
  onCloseHistory: () => void;
  activeMenu: 'tools' | 'actions' | null;
  setActiveMenu: React.Dispatch<React.SetStateAction<'tools' | 'actions' | null>>;
}

const ErrorGenerator: React.FC<ErrorGeneratorProps> = ({
  showHistory,
  onCloseHistory,
  activeMenu,
  setActiveMenu
}) => {
  return (
    <HistoryProvider>
      <ErrorGeneratorContent
        showHistory={showHistory}
        onCloseHistory={onCloseHistory}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
    </HistoryProvider>
  );
};

export default ErrorGenerator;
