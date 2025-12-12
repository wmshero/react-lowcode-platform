import React from 'react';

type Option = { label: string; value: string };

type Props = {
  label?: string;
  value?: string;
  options?: Option[];
  onChange: (v: string) => void;
};

export const SelectControl: React.FC<Props> = ({
  label,
  value,
  options = [],
  onChange,
}) => {
  return (
    <div style={{ marginBottom: 8 }}>
      <label style={{ display: 'block', fontSize: 12 }}>{label}</label>
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%' }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectControl;
