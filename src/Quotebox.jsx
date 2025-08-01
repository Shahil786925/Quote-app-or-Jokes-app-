import React, { useState, useEffect } from 'react';

const QUOTE_API = 'https://api.quotable.io/random';

function QuoteBox() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(QUOTE_API);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setQuote(data);
    } catch (err) {
      setError('Couldn’t load quote.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="quote-box">
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {quote && (
        <>
          <p className="quote">“{quote.content}”</p>
          <p className="author">— {quote.author}</p>
        </>
      )}
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}

export default QuoteBox;
