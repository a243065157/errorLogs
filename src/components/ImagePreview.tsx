/*
 * @Author: dagu
 * @Description: 图片预览弹出层组件
 */

import React, { useEffect } from 'react';
import { Button } from './ui/button';

interface ImagePreviewProps {
  imageData: string | null;
  onClose: () => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ imageData, onClose }) => {
  if (!imageData) return null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'
      onClick={onClose}
    >
      <div
        className='relative max-w-[90vw] max-h-[90vh] bg-white p-4 rounded-lg'
        onClick={e => e.stopPropagation()}
      >
        <img
          src={imageData}
          alt='预览图片'
          className='max-w-full max-h-[calc(90vh-2rem)] object-contain'
        />
        <Button
          variant='ghost'
          size='icon'
          className='absolute top-2 right-2 text-gray-500 hover:text-gray-700'
          onClick={onClose}
          aria-label='关闭'
        >
          ×
        </Button>
      </div>
    </div>
  );
};

export default ImagePreview;
