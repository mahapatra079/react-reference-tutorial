
import { useState } from 'react';

function App() {

  const [toggle, setToggle] = useState(true);

  const handleToggle = () => {
    setToggle(!toggle);
  };

  const style = {
    backgroundColor: toggle ? '#ffffff' : '#222222',
    color: toggle ? '#000000' : '#ffffff',
    minHeight: '100vh',
    padding: '20px'
  };

  return (
    <div style={style}>
          <h1>{toggle ? 'Light Theme' : 'Dark Theme'}</h1>
          
         <button type="button" onClick={handleToggle}>
            Switch to {toggle ? 'Dark' : 'Light'} Theme
          </button>
          
    </div>
  );
}

export default App;
 