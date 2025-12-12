import type { ComponentMeta } from '../../types';

export const meta: ComponentMeta = {
  displayName: 'RadioGroup',
  propsSchema: {
    value: { type: 'string', default: '' },
    options: {
      type: 'array',
      default: [
        { label: '选项一', value: 'a' },
        { label: '选项二', value: 'b' },
      ],
    },
    style: { type: 'object', default: {} },
  },
};

export default meta;
