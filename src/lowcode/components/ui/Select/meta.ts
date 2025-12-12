import type { ComponentMeta } from '../../types';

export const meta: ComponentMeta = {
  displayName: 'Select',
  propsSchema: {
    value: { type: 'string', default: '' },
    options: {
      type: 'array',
      default: [
        { label: 'A', value: 'a' },
        { label: 'B', value: 'b' },
      ],
    },
    style: { type: 'object', default: {} },
  },
};

export default meta;
