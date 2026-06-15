import { useState } from 'react';

function Mode() {
  const [mode, setMode] = useState(false);
  return (
    <div style={{backgroundColor: mode ? 'black' : 'white',color: mode ? 'white' : 'black'}}
    >
      <button onClick={() => setMode(!mode)}>
       Switch to {mode ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}

export default Mode;