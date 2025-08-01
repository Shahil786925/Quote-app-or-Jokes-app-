import React, { useState } from 'react';
import Button from './Button';

function Joke() {
  const [joke, setJoke] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://sv443.net/jokeapi/v2/joke/Programming?type=single');
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setJoke(data.joke);
    } catch (err) {
      setError('Couldn’t fetch joke.');
    }
    setLoading(false);
  };

  return (
    <div className="joke-container">
      <Button callApi={fetchJoke} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {joke && <p className="joke">{joke}</p>}
    </div>
  );
}

export default Joke;
