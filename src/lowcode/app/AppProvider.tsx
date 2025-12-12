import React, { useEffect } from 'react';
import { useLowcodeStore } from '../store';

export const AppProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const addComponent = useLowcodeStore((s) => s.addComponent);
  const undo = useLowcodeStore((s) => s.undo);
  const redo = useLowcodeStore((s) => s.redo);
  const getComponentById = useLowcodeStore((s) => s.getComponentById);

  useEffect(() => {
    // ensure there are several sample components in the page for first load
    const samples = [
      {
        id: 'btn_1',
        type: 'Button',
        props: { text: '提交', style: { padding: '6px 12px' } },
      },
      {
        id: 'input_1',
        type: 'Input',
        props: { value: '', placeholder: '请输入姓名', style: { width: 200 } },
      },
      { id: 'date_1', type: 'DatePicker', props: { value: '', style: {} } },
      {
        id: 'radio_1',
        type: 'RadioGroup',
        props: {
          value: 'a',
          options: [
            { label: '选项一', value: 'a' },
            { label: '选项二', value: 'b' },
          ],
        },
      },
      {
        id: 'select_1',
        type: 'Select',
        props: {
          value: 'a',
          options: [
            { label: 'A', value: 'a' },
            { label: 'B', value: 'b' },
          ],
        },
      },
    ];

    for (const s of samples) {
      if (!getComponentById(s.id)) addComponent(s);
    }

    const onKey = (e: KeyboardEvent) => {
      const cmd = e.metaKey || e.ctrlKey;
      if (!cmd) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (
        (e.key.toLowerCase() === 'z' && e.shiftKey) ||
        e.key.toLowerCase() === 'y'
      ) {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{children}</>;
};

export default AppProvider;
