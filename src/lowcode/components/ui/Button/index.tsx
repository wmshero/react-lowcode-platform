import React from 'react';

type Props = {
  text?: string;
  style?: React.CSSProperties;
};

export const Button: React.FC<Props> = ({ text = '按钮', style, ...rest }) => {
  return (
    <button style={style} {...rest}>
      {text}
    </button>
  );
};

export default Button;
