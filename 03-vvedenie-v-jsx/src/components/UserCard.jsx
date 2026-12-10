const firstName = 'Иван'
const lastName = 'Петров'
const age = 17
const avatarUrl = 'https://i.pravatar.cc/150?img=12'

const cardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  padding: '16px',
  borderRadius: '12px',
  background: '#fff',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
}

function UserCard() {
  return (
    <div className="user-card" style={cardStyle}>
      <img className="user-card__avatar" src={avatarUrl} alt={firstName} />
      <div>
        <h2 className="user-card__name">{firstName} {lastName}</h2>
        <p className="user-card__age">Возраст: {age}</p>
        <p className={age >= 18 ? 'user-card__badge user-card__badge--adult' : 'user-card__badge user-card__badge--minor'}>
          {age >= 18 ? 'Совершеннолетний' : 'Несовершеннолетний'}
        </p>
      </div>
    </div>
  )
}

export default UserCard
