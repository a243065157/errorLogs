import React, { useMemo, useRef, useState } from 'react';
import { useHistory } from '../contexts/HistoryContext';
import { writeImageToClipboard } from '../utils/clipboard';
import ImagePreview from './ImagePreview';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from './ui/dropdown-menu';

interface OutputResultProps {
  formData: {
    remarks: string;
    apiAddress: string;
    requestMethod: string;
    requestHeaders: string;
    requestBody: string;
    errorMessage: string;
  };
  setFormData: (data: OutputResultProps['formData']) => void;
  activeMenu: 'tools' | 'actions' | null;
  setActiveMenu: React.Dispatch<React.SetStateAction<'tools' | 'actions' | null>>;
}

const OutputResult: React.FC<OutputResultProps> = ({ formData, setFormData, activeMenu, setActiveMenu }) => {
  const { addHistory } = useHistory();
  const outputRef = useRef<HTMLDivElement | null>(null);
  const showActions = activeMenu === 'actions';
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // 处理 Markdown 图片语法
  const processContent = (content: string) => {
    const imgRegex = /!\[.*?\]\((.*?)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = imgRegex.exec(content)) !== null) {
      const imageUrl = match[1];
      // 添加图片前的文本
      if (match.index > lastIndex) {
        parts.push(content.slice(lastIndex, match.index));
      }
      // 添加图片元素
      parts.push(
        <img
          key={match.index}
          src={imageUrl}
          alt='异常截图'
          className='max-w-full max-h-64 h-auto my-2 rounded-lg shadow-md object-contain bg-white cursor-pointer hover:opacity-90 transition-opacity'
          onClick={() => setPreviewImage(imageUrl)}
        />
      );
      lastIndex = match.index + match[0].length;
    }

    // 添加剩余的文本
    if (lastIndex < content.length) {
      parts.push(content.slice(lastIndex));
    }

    return parts;
  };

  const formattedOutput = useMemo(() => {
    return [
      formData.remarks && `${formData.remarks}`,
      formData.apiAddress && `${formData.apiAddress}`,
      formData.requestMethod,
      formData.requestHeaders && `================\n${formData.requestHeaders}`,
      formData.requestBody && `================\n${formData.requestBody}`,
      formData.errorMessage && `================\n${formData.errorMessage}`
    ]
      .filter(Boolean)
      .join('\n');
  }, [formData]);

  const textOutputForCopy = useMemo(() => {
    const withoutImages = formattedOutput.replace(/!\[.*?\]\((.*?)\)/g, '');
    return withoutImages.replace(/\n{3,}/g, '\n\n').trim();
  }, [formattedOutput]);

  const firstImageDataUrl = useMemo(() => {
    const match = /!\[.*?\]\((data:image\/[^)]+)\)/.exec(formattedOutput);
    return match ? match[1] : '';
  }, [formattedOutput]);

  const showTip = (message: string) => {
    const tip = document.createElement('div');
    tip.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-out';
    tip.textContent = message;
    document.body.appendChild(tip);
    setTimeout(() => {
      document.body.removeChild(tip);
    }, 2000);
  };

  const clearFields = () => {
    setFormData({
      remarks: '',
      apiAddress: '',
      requestMethod: '',
      requestHeaders: '',
      requestBody: '',
      errorMessage: ''
    });
  };

  const copyToClipboard = () => {
    if (!textOutputForCopy.trim()) {
      alert('没有可复制的文本内容');
      return;
    }

    navigator.clipboard.writeText(textOutputForCopy).then(
      () => {
        showTip('复制成功！');
        // 添加到历史记录
        addHistory(formData);
      },
      () => {
        alert('复制失败，请手动复制。');
      }
    );
  };

  const copyAndClear = () => {
    if (!textOutputForCopy.trim()) {
      alert('没有可复制的文本内容');
      return;
    }

    navigator.clipboard.writeText(textOutputForCopy).then(
      () => {
        showTip('复制成功！');
        addHistory(formData);
        clearFields();
      },
      () => {
        alert('复制失败，请手动复制。');
      }
    );
  };

  const copyImageOnly = () => {
    if (!firstImageDataUrl) {
      alert('没有可复制的图片');
      return;
    }
    const success = writeImageToClipboard(firstImageDataUrl);
    if (success) {
      showTip('图片已复制！');
    } else {
      alert('复制图片失败，请在客户端环境中使用。');
    }
  };

  const copyFullAsImage = async () => {
    if (!outputRef.current) {
      return;
    }
    const rect = outputRef.current.getBoundingClientRect();
    const payload = {
      x: Math.floor(rect.left + window.scrollX),
      y: Math.floor(rect.top + window.scrollY),
      width: Math.ceil(rect.width),
      height: Math.ceil(rect.height)
    };

    try {
      if (!(window as any).require) {
        alert('该功能仅在客户端环境可用。');
        return;
      }
      const { ipcRenderer } = (window as any).require('electron');
      const dataUrl = await ipcRenderer.invoke('capture-page', payload);
      if (!dataUrl) {
        alert('生成图片失败，请重试。');
        return;
      }
      const success = writeImageToClipboard(dataUrl);
      if (success) {
        showTip('完整图片已复制！');
      } else {
        alert('复制图片失败，请重试。');
      }
    } catch (error) {
      console.error('生成图片失败:', error);
      alert('生成图片失败，请重试。');
    }
  };

  return (
    <>
      <div className='flex flex-col gap-3 h-full min-h-0'>
        <div className='flex justify-between items-center'>
          <div>
            <div className='text-lg font-semibold text-[var(--md-sys-color-on-surface)]'>生成结果</div>
          </div>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <Button
            size='sm'
            onClick={copyToClipboard}
            title='复制纯文本'
            disabled={!textOutputForCopy.trim()}
          >
            复制纯文本
          </Button>
          <Button
            size='sm'
            variant='outline'
            onClick={copyAndClear}
            title='复制并清空'
            disabled={!textOutputForCopy.trim()}
          >
            复制并清空
          </Button>
          <Button
            size='sm'
            variant='outline'
            onClick={copyImageOnly}
            title='复制图片'
            disabled={!firstImageDataUrl}
          >
            复制图片
          </Button>
          <DropdownMenu
            open={showActions}
            onOpenChange={open => setActiveMenu(open ? 'actions' : null)}
          >
            <DropdownMenuTrigger asChild>
              <Button size='sm' variant='outline' title='更多操作'>
                更多 <span className='text-xs'>▾</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start'>
              <DropdownMenuLabel>输出操作</DropdownMenuLabel>
              <DropdownMenuItem
                disabled={!formattedOutput.trim()}
                onSelect={() => {
                  if (!formattedOutput.trim()) return;
                  copyFullAsImage();
                  setActiveMenu(null);
                }}
              >
                一键生成完整图片
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div
          ref={outputRef}
          className='flex-1 min-h-0 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-4 py-3 text-sm text-[var(--md-sys-color-on-surface)] whitespace-pre-wrap break-words overflow-x-auto overflow-y-auto'
        >
          {formattedOutput ? (
            processContent(formattedOutput)
          ) : (
            <span className='text-[var(--md-sys-color-on-surface-variant)] select-none'>在左侧输入框中填写信息后，这里将显示格式化后的内容...</span>
          )}
        </div>
      </div>
      <ImagePreview
        imageData={previewImage}
        onClose={() => setPreviewImage(null)}
      />
    </>
  );
};

export default OutputResult;
