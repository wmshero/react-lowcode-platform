import React from 'react';

type Props = {
  value?: string;
  placeholder?: string;
  style?: React.CSSProperties;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Input: React.FC<Props> = ({
  value,
  placeholder,
  style,
  onChange,
}) => {
  return (
    <input
      value={value ?? ''}
      placeholder={placeholder}
      onChange={onChange}
      style={style}
    />
  );
};

export default Input;
