import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DayCalendar = ({ month, day }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!month || !day) return;

    setLoading(true);
    setError(null);

    axios.get(`http://localhost:3000/api/day/${month}/${day}`)
      .then(res => setData(res.data))
      .catch(() => setError('Не удалось загрузить данные. Проверьте дату.'))
      .finally(() => setLoading(false));
  }, [month, day]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{color: 'red'}}>{error}</p>;
  if (!data) return null;

  return (
    <div>
      <h2>📅 {data.date}</h2>

      <div className="event-list">
        <h3>Исторические события</h3>
        <ul>
          {data.events.map((event, i) => (
            <li key={i}><strong>{event.year}</strong>: {event.text}</li>
          ))}
        </ul>
      </div>

      <div className="event-list">
        <h3>Родились</h3>
        <ul>
          {data.births.map((birth, i) => (
            <li key={i}><strong>{birth.year}</strong>: {birth.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DayCalendar;