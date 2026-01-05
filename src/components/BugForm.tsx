import React, { ChangeEvent } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select } from './ui/select';
import { Textarea } from './ui/textarea';

interface BugFormProps {
  formData: {
    remarks: string;
    apiAddress: string;
    requestMethod: string;
    requestHeaders: string;
    requestBody: string;
    errorMessage: string;
  };
  setFormData: (data: BugFormProps['formData']) => void;
}

const BugForm: React.FC<BugFormProps> = ({ formData, setFormData }) => {
  const handleTextChange = (field: keyof BugFormProps['formData']) => (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData.items;
    let hasImagePasted = false;
    const textarea = e.target as HTMLTextAreaElement;
    const selectionStart = textarea.selectionStart ?? formData.errorMessage.length;
    const selectionEnd = textarea.selectionEnd ?? formData.errorMessage.length;

    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        hasImagePasted = true;
        const blob = item.getAsFile();
        if (blob) {
          try {
            // 将图片转换为 Base64
            const reader = new FileReader();
            reader.onload = () => {
              const base64String = reader.result as string;
              const currentText = formData.errorMessage;
              const before = currentText.slice(0, selectionStart);
              const after = currentText.slice(selectionEnd);
              const needsLeadingNewline = before.length > 0 && !before.endsWith('\n');
              const needsTrailingNewline = after.length > 0 && !after.startsWith('\n');
              const markdown = `![异常截图](${base64String})`;
              const insert = `${needsLeadingNewline ? '\n' : ''}${markdown}${needsTrailingNewline ? '\n' : ''}`;
              const newText = `${before}${insert}${after}`;
              const cursorPos = before.length + insert.length;
              setFormData({ ...formData, errorMessage: newText });
              requestAnimationFrame(() => {
                textarea.focus();
                textarea.setSelectionRange(cursorPos, cursorPos);
              });
            };
            reader.readAsDataURL(blob);
          } catch (error) {
            console.error('处理图片失败:', error);
            alert('处理图片失败，请重试');
          }
        }
        break;
      }
    }

    // 如果不是图片，让浏览器处理默认的粘贴行为
    if (!hasImagePasted) {
      return;
    }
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

  const handleClearMethod = () => {
    setFormData({ ...formData, requestMethod: '' });
  };

  return (
    <div className='flex flex-col gap-3 h-full min-h-0 overflow-y-auto pr-1'>
      <div className='flex justify-between items-center'>
        <h2 className='text-lg font-semibold text-[var(--md-sys-color-on-surface)]'>信息填写</h2>
        <Button variant='outline' size='sm' onClick={clearFields} title='一键清空'>
          清空
        </Button>
      </div>
      <Textarea
        className='h-16'
        value={formData.remarks}
        onChange={handleTextChange('remarks')}
        placeholder='备注信息'
      />
      <Input
        type='text'
        value={formData.apiAddress}
        onChange={handleTextChange('apiAddress')}
        placeholder='API 地址'
      />
      <div className='relative flex items-center gap-2'>
        <Select
          value={formData.requestMethod}
          onChange={handleTextChange('requestMethod')}
        >
          <option value=''>请选择请求方式</option>
          <option value='GET'>GET</option>
          <option value='POST'>POST</option>
          <option value='PUT'>PUT</option>
          <option value='DELETE'>DELETE</option>
        </Select>
        {formData.requestMethod && (
          <Button
            variant='ghost'
            size='icon'
            onClick={handleClearMethod}
            title='清空'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-4 w-4'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </Button>
        )}
      </div>
      <Textarea
        className='h-16'
        value={formData.requestHeaders}
        onChange={handleTextChange('requestHeaders')}
        placeholder='Headers'
      />
      <Textarea
        className='h-16'
        value={formData.requestBody}
        onChange={handleTextChange('requestBody')}
        placeholder='入参'
      />
      <div className='relative'>
        <Textarea
          className='h-24 break-words whitespace-pre-wrap overflow-x-hidden'
          value={formData.errorMessage}
          onChange={handleTextChange('errorMessage')}
          onPaste={handlePaste}
          placeholder='异常信息（支持粘贴图片）'
        />
      </div>
    </div>
  );
};

export default BugForm;
