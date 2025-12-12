import type { ComponentMeta } from '../../types';

export const meta: ComponentMeta = {
  displayName: 'Input',
  propsSchema: {
    value: { type: 'string', default: '' },
    placeholder: { type: 'string', default: '请输入' },
    style: { type: 'object', default: {} },
  },
};

export default meta;
