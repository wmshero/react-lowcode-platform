import React from 'react';

type Props = {
  label?: string;
  value?: string;
  onChange: (v: string) => void;
};

export const TextControl: React.FC<Props> = ({ label, value, onChange }) => {
  return (
    <div style={{ marginBottom: 8 }}>
      <label style={{ display: 'block', fontSize: 12 }}>{label}</label>
      <input
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%' }}
      />
    </div>
  );
};

export default TextControl;
