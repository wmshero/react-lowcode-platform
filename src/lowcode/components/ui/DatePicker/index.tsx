import React from 'react';

type Props = {
  value?: string;
  style?: React.CSSProperties;
  onChange?: (val: string) => void;
};

export const DatePicker: React.FC<Props> = ({ value, style, onChange }) => {
  return (
    <input
      type="date"
      value={value || ''}
      style={style}
      onChange={(e) => onChange && onChange(e.target.value)}
    />
  );
};

export default DatePicker;
