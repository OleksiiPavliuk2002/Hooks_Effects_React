import './App.css';
import { useEffect, useState } from 'react';

export default function App() {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const storedValue = localStorage.getItem('appData') || '';
    setInputValue(storedValue);
  }, []);

  return (
    <div>
      React Marathon, appData: <input size='5' value={inputValue} readOnly />
    </div>
  );
}
