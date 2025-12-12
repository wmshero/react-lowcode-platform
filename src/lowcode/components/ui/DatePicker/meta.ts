import type { ComponentMeta } from '../../types';

export const meta: ComponentMeta = {
  displayName: 'DatePicker',
  propsSchema: {
    value: { type: 'string', default: '' },
    style: { type: 'object', default: {} },
  },
};

export default meta;
