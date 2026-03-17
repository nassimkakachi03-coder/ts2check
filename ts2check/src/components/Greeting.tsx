import React from 'react';

// Props: 'name' doit être un texte
interface GreetingProps {
  name: string;
}

// Composant fonctionnel React
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Hello, {name} !</div>;
};

export default Greeting;
