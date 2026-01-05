/*
 * @Author: dagu 243065157@qq.com
 * @Date: 2025-01-26 14:55:09
 * @LastEditors: dagu 243065157@qq.com
 * @LastEditTime: 2025-03-21 17:20:43
 * @FilePath: \format-bug-msg\src\App.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/*
 * @Author: dagu
 * @Description: 主应用组件
 */

import { FC, useState } from 'react';
import './App.css';
import ErrorGenerator from './ErrorGenerator';
import AspectRatioCalculator from './components/AspectRatioCalculator';
import { Button } from './components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from './components/ui/dropdown-menu';
import './index.css';

const App: FC = () => {
  const [showCalculator, setShowCalculator] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'tools' | 'actions' | null>(null);

  return (
    <div className='h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_var(--md-sys-color-surface-container-high),_var(--md-sys-color-surface)_55%,_var(--md-sys-color-surface-container-low))] text-[var(--md-sys-color-on-surface)]'>
      <div className='mx-auto max-w-6xl px-6 py-6 h-full flex flex-col'>
        <header className='flex items-center justify-between mb-5'>
          <div>
            <div className='text-2xl font-semibold tracking-tight text-[var(--md-sys-color-on-surface)]'>错误信息生成器</div>
          </div>
          <div className='flex items-center gap-3'>
            <Button
              variant='secondary'
              onClick={() => {
                setActiveMenu(null);
                setShowHistory(true);
              }}
            >
              历史记录
            </Button>
            <DropdownMenu
              open={activeMenu === 'tools'}
              onOpenChange={open => setActiveMenu(open ? 'tools' : null)}
            >
              <DropdownMenuTrigger asChild>
                <Button variant='outline' className='shadow-sm'>
                  工具
                  <span className='text-xs'>▾</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuLabel>快捷工具</DropdownMenuLabel>
                <DropdownMenuItem
                  onSelect={() => {
                    setShowCalculator(true);
                    setActiveMenu(null);
                  }}
                >
                  打开比例换算器
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <div className='flex-1 overflow-hidden'>
          <ErrorGenerator
            showHistory={showHistory}
            onCloseHistory={() => setShowHistory(false)}
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
        </div>
      </div>

      {showCalculator && <AspectRatioCalculator onClose={() => setShowCalculator(false)} />}
    </div>
  );
};

export default App;
