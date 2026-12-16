import PhoneCard from './PhoneCard'
import './PhoneList.css'

// Сетка карточек телефонов
function PhoneList({ phones }) {
  return (
    <ul className="phone-list">
      {phones.map((phone) => (
        <li key={phone.id} className="phone-list__item">
          <PhoneCard phone={phone} />
        </li>
      ))}
    </ul>
  )
}

export default PhoneList
