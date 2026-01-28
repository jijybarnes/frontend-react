import React from 'react';

interface ButtonProps {
  color?: 'blue' | 'red';
  children: string;
}

const Button: React.FC<ButtonProps> = ({ color = 'blue', children }) => {
  const buttonStyle = {
    backgroundColor: color,
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginRight: '5px'
  };

  return <button style={buttonStyle}>{children}</button>;
};

export default Button;