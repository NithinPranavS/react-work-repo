import React, { useState, useEffect } from 'react';

function PasswordChecker() {
  const [pass, setPass] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => {
    if (pass.length < 5) {
      setMsg('Too short');
    } 
    else {
      setMsg('Good password');
    }
  }, [pass]);
  return (
    <div>
      <input type="password"

        onChange={(e) => setPass(e.target.value)}
        placeholder="Enter password"
      />
      <p>{msg}</p>
    </div>
  );
}

export default PasswordChecker;