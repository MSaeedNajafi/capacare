import './style.css';
import React from 'react'; // Import React to use JSX

export interface Props {
  text: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export default (props:Props) => {
  const { text, level } = props;
  const H = `h${level || 1}` as keyof JSX.IntrinsicElements; // Determine the element type dynamically

  return <H>{text}</H>; // Use JSX syntax to create the element dynamically
}