import React from 'react';
import { useHistory } from '../contexts/HistoryContext';
import { HistoryItem } from '../types/history';
import { Button } from './ui/button';

interface HistoryListProps {
  onRestoreHistory: (item: HistoryItem) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ onRestoreHistory }) => {
  const { history, deleteHistory, clearHistory } = useHistory();

  const extractFirstImage = (content: string) => {
    const match = /!\[.*?\]\((data:image\/[^)]+)\)/.exec(content);
    return match ? match[1] : '';
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className='w-full'>
      {history.length > 0 ? (
        <>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-sm font-semibold text-[var(--md-sys-color-on-surface)]'>最近记录</h2>
            <Button variant='ghost' size='sm' className='text-[var(--md-sys-color-error)] hover:text-[var(--md-sys-color-error)]' onClick={clearHistory} title='清空历史记录'>
              清空
            </Button>
          </div>
          <div className='grid grid-cols-1 gap-3'>
            {history.map((item: HistoryItem) => (
              (() => {
                const thumbnail = extractFirstImage(item.data.errorMessage || '');
                return (
              <div
                key={item.id}
                className='bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)] p-3 rounded-2xl hover:shadow-sm transition-shadow cursor-pointer relative group'
                onClick={() => onRestoreHistory(item)}
              >
                <Button
                  variant='ghost'
                  size='icon'
                  className='absolute top-2 right-2 text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)]'
                  onClick={e => {
                    e.stopPropagation();
                    deleteHistory(item.id);
                  }}
                  title='删除'
                  aria-label='删除'
                >
                  ×
                </Button>
                <div className='text-[var(--md-sys-color-on-surface-variant)] text-xs mb-2'>{formatDate(item.timestamp)}</div>
                {item.data.remarks && <div className='text-[var(--md-sys-color-on-surface-variant)] text-xs line-clamp-1 mb-1'>{item.data.remarks}</div>}
                <div className='text-[var(--md-sys-color-on-surface)] text-sm line-clamp-2 mb-1'>{item.data.apiAddress}</div>
                <div className='text-[var(--md-sys-color-on-surface-variant)] text-xs line-clamp-2'>{item.data.errorMessage}</div>
                {thumbnail && (
                  <img
                    src={thumbnail}
                    alt='异常截图缩略图'
                    className='mt-2 w-full max-h-24 object-cover rounded-lg border border-[var(--md-sys-color-outline-variant)]'
                  />
                )}
              </div>
                );
              })()
            ))}
          </div>
        </>
      ) : (
        <div className='text-sm text-[var(--md-sys-color-on-surface-variant)]'>暂无历史记录</div>
      )}
    </div>
  );
};

export default HistoryList;
