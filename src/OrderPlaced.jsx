import { useEffect, useState } from 'react';

function OrderPlaced() {
  const [submitted, setSubmitted] = useState(false);
  const [lane, setLane] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('prepayItems'));
    const laneNumber = localStorage.getItem('prepayLane');

    if (!items || !laneNumber) {
      setError('No order info found.');
      return;
    }

 
    fetch('https://thecandymanfreezedriedbackend.onrender.com/send-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: items,
        laneNumber: laneNumber,
        isPaid: true,
      }),
    })
      .then(res => res.ok ? setSubmitted(true) : setError('Failed to submit order'))
      .catch(err => {
        console.error(err);
        setError('Server error');
      });

    setLane(laneNumber);

 
    localStorage.removeItem('prepayItems');
    localStorage.removeItem('prepayLane');
  }, []);

  if (error) return <p>❌ {error}</p>;
  if (!submitted) return <p>⏳ Processing your order...</p>;

  return (
    <div className="cart-page">
      <h2>✅ Order Received!</h2>
      <p>We’ll deliver your snacks to Lane {lane} shortly.</p>
    </div>
  );
}

export default OrderPlaced;
