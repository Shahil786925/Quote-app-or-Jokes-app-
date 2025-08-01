import React from 'react';

function Button({ callApi }) {
  return <button onClick={callApi}>Generate Joke</button>;
}

export default Button;
