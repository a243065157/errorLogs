/*
 * @Author: dagu
 * @Description: 图片比例换算器组件
 */

import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface AspectRatioCalculatorProps {
  onClose?: () => void;
}

const AspectRatioCalculator: React.FC<AspectRatioCalculatorProps> = ({ onClose }) => {
  const [originalWidth, setOriginalWidth] = useState<string>('');
  const [originalHeight, setOriginalHeight] = useState<string>('');
  const [targetWidth, setTargetWidth] = useState<string>('');
  const [targetHeight, setTargetHeight] = useState<string>('');

  useEffect(() => {
    if (!onClose) return;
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

  // 计算比例
  const calculateRatio = (value: string, isWidth: boolean, originalW: string, originalH: string) => {
    if (!value || !originalW || !originalH) return;

    const oWidth = parseFloat(originalW);
    const oHeight = parseFloat(originalH);
    const newValue = parseFloat(value);

    if (isWidth) {
      const ratio = newValue / oWidth;
      setTargetHeight((oHeight * ratio).toFixed(2));
      setTargetWidth(value);
    } else {
      const ratio = newValue / oHeight;
      setTargetWidth((oWidth * ratio).toFixed(2));
      setTargetHeight(value);
    }
  };

  // 重置所有输入
  const handleReset = () => {
    setOriginalWidth('');
    setOriginalHeight('');
    setTargetWidth('');
    setTargetHeight('');
  };

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
      <div
        className='bg-white rounded-lg p-6 w-[400px] relative'
        onClick={e => e.stopPropagation()}
      >
        <Button
          variant='ghost'
          size='icon'
          className='absolute right-3 top-3 text-gray-500 hover:text-gray-700'
          onClick={onClose}
          aria-label='关闭'
        >
          ×
        </Button>
        <h2 className='text-xl font-bold mb-4'>图片比例换算器</h2>

        {/* 原始尺寸 */}
        <div className='mb-4'>
          <h3 className='text-sm font-medium mb-2'>原始尺寸</h3>
          <div className='flex gap-2'>
            <div className='flex-1'>
              <Input
                type='number'
                value={originalWidth}
                onChange={e => setOriginalWidth(e.target.value)}
                placeholder='宽度'
              />
            </div>
            <div className='flex items-center'>×</div>
            <div className='flex-1'>
              <Input
                type='number'
                value={originalHeight}
                onChange={e => setOriginalHeight(e.target.value)}
                placeholder='高度'
              />
            </div>
          </div>
        </div>

        {/* 目标尺寸 */}
        <div className='mb-4'>
          <h3 className='text-sm font-medium mb-2'>目标尺寸（输入其中一个，自动计算另一个）</h3>
          <div className='flex gap-2'>
            <div className='flex-1'>
              <Input
                type='number'
                value={targetWidth}
                onChange={e => calculateRatio(e.target.value, true, originalWidth, originalHeight)}
                placeholder='宽度'
              />
            </div>
            <div className='flex items-center'>×</div>
            <div className='flex-1'>
              <Input
                type='number'
                value={targetHeight}
                onChange={e => calculateRatio(e.target.value, false, originalWidth, originalHeight)}
                placeholder='高度'
              />
            </div>
          </div>
        </div>

        {/* 按钮组 */}
        <div className='flex justify-end gap-2'>
          <Button variant='outline' onClick={handleReset}>
            重置
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AspectRatioCalculator;
