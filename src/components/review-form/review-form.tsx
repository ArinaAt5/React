import { useState, FormEvent, Fragment } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { postCommentAction } from '../../store/api-action';
import { getIsCommentSending } from '../../store/selectors';

const SvgSprite = () => (
  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
    <symbol id="icon-star" viewBox="0 0 13 12">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
      />
    </symbol>
  </svg>
);

type ReviewFormProps = {
  offerId: string;
};

function ReviewForm({ offerId }: ReviewFormProps): JSX.Element {
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const isSending = useAppSelector(getIsCommentSending);
  const dispatch = useAppDispatch();

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setError(null);

    if (comment.length < 5 || comment.length > 1024 || rating === 0) {
      setError('Comment must be between 5 and 1024 characters and rating must be set.');
      return;
    }

    dispatch(postCommentAction({ offerId, comment: { comment, rating } }))
      .unwrap()
      .then(() => {
        setComment('');
        setRating(0);
        setError(null);
      })
      .catch((err) => {
        setError(err || 'Failed to post comment. Please try again.');
      });
  };

  return (
    <>
      <SvgSprite />
      <form className="reviews__form form" onSubmit={handleSubmit}>
        {error && <div className="reviews__error">{error}</div>}
        <label className="reviews__label form__label" htmlFor="review">
          Your review
        </label>

        <div className="reviews__rating-form form__rating">
          {[5, 4, 3, 2, 1].map((value) => (
            <Fragment key={value}>
              <input
                className="form__rating-input visually-hidden"
                name="rating"
                value={value}
                id={`${value}-stars`}
                type="radio"
                checked={rating === value}
                onChange={() => setRating(value)}
                disabled={isSending}
              />
              <label
                htmlFor={`${value}-stars`}
                className="reviews__rating-label form__rating-label"
                title={
                  value === 5 ? 'perfect' :
                  value === 4 ? 'good' :
                  value === 3 ? 'not bad' :
                  value === 2 ? 'badly' :
                  'terribly'
                }
              >
                <svg className="form__star-image" width="37" height="33">
                  <use xlinkHref="#icon-star" />
                </svg>
              </label>
            </Fragment>
          ))}
        </div>

        <textarea
          className="reviews__textarea form__textarea"
          id="review"
          name="review"
          placeholder="Tell how was your stay, what you like and what can be improved"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={isSending}
          minLength={5}
          maxLength={1024}
        />

        <div className="reviews__button-wrapper">
          <p className="reviews__help">
            To submit review please make sure to set{' '}
            <span className="reviews__star">rating</span> and describe your stay with at least{' '}
            <b className="reviews__text-amount">5 characters</b>.
          </p>

          <button
            className="reviews__submit form__submit button"
            type="submit"
            disabled={comment.length < 5 || comment.length > 1024 || rating === 0 || isSending}
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

export { ReviewForm };