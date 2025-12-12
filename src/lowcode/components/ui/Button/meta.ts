import type { ComponentMeta } from '../../../types';

export const meta: ComponentMeta = {
  displayName: 'Button',
  propsSchema: {
    text: { type: 'string', default: '按钮' },
    style: { type: 'object', default: {} },
  },
};

export default meta;
