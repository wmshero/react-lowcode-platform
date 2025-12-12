import React from 'react';

type Props = {
  label?: string;
  value?: number;
  onChange: (v: number) => void;
};

export const NumberControl: React.FC<Props> = ({ label, value, onChange }) => {
  return (
    <div style={{ marginBottom: 8 }}>
      <label style={{ display: 'block', fontSize: 12 }}>{label}</label>
      <input
        type="number"
        value={value ?? ''}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%' }}
      />
    </div>
  );
};

export default NumberControl;
