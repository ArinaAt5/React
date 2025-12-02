import { useState, FormEvent } from 'react';

function ReviewForm(): React.JSX.Element {
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    
    if (review.length < 50 || rating === 0) {
      return;
    }

    setIsSubmitting(true);
    console.log('Отправка отзыва:', { rating, review });

    setTimeout(() => {
      setReview('');
      setRating(0);
      setIsSubmitting(false);
      
      alert('Отзыв успешно отправлен!');
    }, 1000);
  };

  const handleRatingChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(evt.target.value);
    setRating(value);
  };

  const handleReviewChange = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReview(evt.target.value);
  };

  const isFormValid = review.length >= 50 && rating > 0;
  const remainingChars = Math.max(0, 300 - review.length);

  return (
    <form className="reviews__form form" action="#" method="post" onSubmit={handleSubmit}>
      <label className="reviews__label form__label" htmlFor="review">Your review</label>

      <div className="reviews__rating-form form__rating">
        {[5, 4, 3, 2, 1].map((star) => (
          <span key={star}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={star}
              id={`${star}-stars`}
              type="radio"
              checked={rating === star}
              onChange={handleRatingChange}
              disabled={isSubmitting}
            />
            <label 
              htmlFor={`${star}-stars`} 
              className="reviews__rating-label form__rating-label"
              title={
                star === 5 ? 'perfect' :
                star === 4 ? 'good' :
                star === 3 ? 'not bad' :
                star === 2 ? 'badly' :
                'terribly'
              }
            >
              <svg className="form__star-image" width="37" height="33">
                <use xlinkHref="#icon-star"></use>
              </svg>
            </label>
          </span>
        ))}
      </div>

      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={review}
        onChange={handleReviewChange}
        disabled={isSubmitting}
        minLength={50}
        maxLength={300}
      />

      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">50 characters</b>.
          <br />
          {review.length < 50 ? (
            <span style={{ color: '#FF9000' }}>
              Need {50 - review.length} more characters
            </span>
          ) : (
            <span style={{ color: '#448944' }}>
              {remainingChars} characters remaining (max 300)
            </span>
          )}
        </p>

        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={!isFormValid || isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  );
}

export { ReviewForm };