import { useState, useEffect, useRef } from 'react';
import { getBirthdayStatus, formatCountdown } from './birthdayUtils';

function loadBirthdays() {
  try {
    const saved = localStorage.getItem('birthdays');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function loadAlerted() {
  try {
    const saved = localStorage.getItem('alerted');
    return new Set(saved ? JSON.parse(saved) : []);
  } catch {
    return new Set();
  }
}

function bannerMessage(names) {
  if (names.length === 1) {
    return `It's ${names[0]}'s birthday!`;
  }
  const last = names[names.length - 1];
  const rest = names.slice(0, -1).join(", ");
  const list =
    names.length === 2 ? `${rest} and ${last}` : `${rest}, and ${last}`;
  return `It's the birthday of ${list}!`;
}

function App() {
  const [birthdays, setBirthdays] = useState(() => loadBirthdays());
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');
  const [now, setNow] = useState(new Date());
  const [banners, setBanners] = useState([]);

  const alertedRef = useRef(null);
  if (alertedRef.current === null) {
    alertedRef.current = loadAlerted();
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    localStorage.setItem('birthdays', JSON.stringify(birthdays));
  }, [birthdays]);

  useEffect(() => {
    const alerted = alertedRef.current;

    const celebrating = new Set(
      birthdays
        .filter((b) => getBirthdayStatus(b, now).isToday)
        .map((b) => b.id)
    );

    alerted.forEach((id) => {
      if (!celebrating.has(id)) alerted.delete(id);
    });

    const due = birthdays.filter(
      (b) => celebrating.has(b.id) && !alerted.has(b.id)
    );

    if (due.length > 0) {
      due.forEach((b) => alerted.add(b.id));
      setBanners((current) => [
        ...current,
        {
          id: due.map((b) => b.id).join('-'),
          names: due.map((b) => b.name),
        },
      ]);
    }

    localStorage.setItem('alerted', JSON.stringify([...alerted]));
  }, [now, birthdays]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !date || !time) {
      setError('Please enter all fields');
      return;
    }

    const newBirthday = {
      id: birthdays.length,
      name: name.trim(),
      date,
      time,
    };

    setBirthdays((prev) => [...prev, newBirthday]);
    setName('');
    setDate('');
    setTime('');
    setError('');
  }

  function handleDelete(id) {
    setBirthdays((current) => current.filter((b) => b.id !== id));
  }

  function dismissBanner(id) {
    setBanners((current) => current.filter((b) => b.id !== id));
  }

  const sortedBirthdays = birthdays
    .map((b) => ({ ...b, ...getBirthdayStatus(b, now) }))
    .sort((a, b) => a.msLeft - b.msLeft);

    return (
    <>
      <main className="container">
        {banners.map((banner) => (
          <div key={banner.id} className="banner" role="alert">
            <span>{bannerMessage(banner.names)}</span>
            <button
              className="dismiss"
              onClick={() => dismissBanner(banner.id)}
            >
              Dismiss
            </button>
          </div>
        ))}

        <form className="add" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul>
          {sortedBirthdays.map((s) => (
            <li
              key={s.id}
              className={s.isToday ? 'birthday today' : 'birthday'}
            >
              <div className="info">
                <span className="name">{s.name}</span>
                <span className="date">{s.date}</span>
              </div>
              <span className="countdown">
                {s.isToday ? 'Happy birthday!' : formatCountdown(s.msLeft)}
              </span>
              <button className="delete" onClick={() => handleDelete(s.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}

export default App;