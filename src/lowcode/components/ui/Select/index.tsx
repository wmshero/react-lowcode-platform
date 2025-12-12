import React from 'react';

type Option = { label: string; value: string };

type Props = {
  value?: string;
  options?: Option[];
  onChange?: (v: string) => void;
  style?: React.CSSProperties;
};

export const Select: React.FC<Props> = ({
  value,
  options = [],
  onChange,
  style,
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      style={style}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
