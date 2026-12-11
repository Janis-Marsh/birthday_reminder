import { useState } from 'react'

function App() {
  const [birthdays, setBirthdays] = useState([]);
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event){
    event.preventDefault()

    if(!name.trim()) {
      setError('Please enter a name')
      return
    }

    if(!date) {
      setError('Please enter a date')
      return
    }

    if(!time) {
      setError('Please enter a time')
      return
    }

    const newBirthday = {
      id: birthdays.length,
      name:  name.trim(),
      date,
      time,
    }

    setBirthdays((prev) => [...prev, newBirthdays])
    setName('')
    setDate('')
    setTime('')
    setError('')
  }

  function handleDelete(indexToDelete) {
    setBirthdays((prev) => prev.filter((_, index) => index !== indexToDelete).map((birthday, index) => ({ ...birthday, id: index })))
  }

  return (
    <>
    <main className="container">


      <form className='add' onSubmit={handleSubmit}>
        <input 
          type="text"
          placeholder='Enter name...' 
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
          onChange={(e) => setTime(e.target.value)}/>
        <button type='submit'>Add</button>
      </form>

      <ul>
        {birthdays.map((birthday, index) => (
                <li key={index}><span>{birthday.name} - {birthday.date} at {birthday.time}</span> <button type="button" onChange={() => handleDelete(index)}>Delete</button></li>
            ))}
      </ul>
    </main>
    </>
  )
}

export default App;