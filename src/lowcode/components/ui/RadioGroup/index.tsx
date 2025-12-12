import React from 'react';

type Option = { label: string; value: string };

type Props = {
  value?: string;
  options?: Option[];
  onChange?: (v: string) => void;
  style?: React.CSSProperties;
};

export const RadioGroup: React.FC<Props> = ({
  value,
  options = [],
  onChange,
  style,
}) => {
  return (
    <div style={style}>
      {options.map((opt) => (
        <label key={opt.value} style={{ marginRight: 8 }}>
          <input
            type="radio"
            name="lowcode_radio"
            checked={value === opt.value}
            onChange={() => onChange && onChange(opt.value)}
          />{' '}
          {opt.label}
        </label>
      ))}
    </div>
  );
};

export default RadioGroup;
