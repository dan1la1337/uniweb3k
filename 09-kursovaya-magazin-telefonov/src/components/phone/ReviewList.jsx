import { formatDate } from 'utils/formatters'
import './ReviewList.css'

// Звёзды оценки: заполненные и пустые
function getStars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating)
}

// Список отзывов о телефоне
function ReviewList({ reviews }) {
  return (
    <ul className="review-list">
      {reviews.map((review) => (
        <li key={review.id} className="review-list__item">
          <div className="review-list__header">
            <p className="review-list__name">{review.name}</p>
            <p className="review-list__stars" aria-label={`Оценка ${review.rating} из 5`}>
              {getStars(review.rating)}
            </p>
          </div>
          <p className="review-list__text">{review.text}</p>
          <p className="review-list__date">{formatDate(review.createdAt)}</p>
        </li>
      ))}
    </ul>
  )
}

export default ReviewList
