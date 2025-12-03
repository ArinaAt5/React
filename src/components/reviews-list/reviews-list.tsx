import { Review } from '../../types/review';

type ReviewsListProps = {
  reviews: Review[];
};

function ReviewsList({ reviews }: ReviewsListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long'
    });
  };

  const sortedReviews = [...reviews].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <section className="offer__reviews reviews">
      <h2 className="reviews__title">
        Reviews · <span className="reviews__amount">{reviews.length}</span>
      </h2>
      
      <ul className="reviews__list">
        {sortedReviews.map((review) => (
          <li key={review.id} className="reviews__item">
            <div className="reviews__user user">
              <div className="reviews__avatar-wrapper user__avatar-wrapper">
                <img 
                  className="reviews__avatar user__avatar" 
                  src={review.user.avatarUrl} 
                  width="54" 
                  height="54" 
                  alt="User avatar"
                />
              </div>
              {review.user.isPro && (
                <span className="reviews__user-status">Pro</span>
              )}
              <span className="reviews__user-name">{review.user.name}</span>
            </div>
            
            <div className="reviews__info">
              <div className="reviews__rating rating">
                <div className="reviews__stars rating__stars">
                  <span style={{width: `${(review.rating / 5) * 100}%`}}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="reviews__rating-value">{review.rating}</span>
              </div>
              
              <p className="reviews__text">{review.comment}</p>
              
              <time className="reviews__time" dateTime={review.date}>
                {formatDate(review.date)}
              </time>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ReviewsList;