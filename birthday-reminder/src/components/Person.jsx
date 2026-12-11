
function Person({name, age}) {
    const initials = name.split(' ').map((part)=> part[0]).join('')
  return (
    <article className="person">
      <div className="avatar">{initials}</div>
      <div>
        <h4>{name}</h4>
        <p>{age} years</p>
      </div>
    </article>
  )
}

export default Person