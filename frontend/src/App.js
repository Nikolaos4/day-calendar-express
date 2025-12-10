import React, { useState } from 'react';
import DayCalendar from './components/DayCalendar';
import './App.css';

function App() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [day, setDay] = useState(today.getDate());

  return (
    <div className="App">
      <header>
        <h1>Календарь дня</h1>
        <p>Исторические события, дни рождения и многое другое</p>
      </header>

      <div className="inputs">
        <label>
          Месяц:
          <input
            type="number"
            min="1"
            max="12"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </label>
        <label>
          День:
          <input
            type="number"
            min="1"
            max="31"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          />
        </label>
      </div>

      <DayCalendar month={month} day={day} />
    </div>
  );
}

export default App;