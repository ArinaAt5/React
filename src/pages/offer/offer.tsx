import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../hooks';
import PageNotFound from '../page-not-found/page-not-found';
import { Logo } from '../../components/logo/logo';
import { ReviewForm } from '../../components/review-form/review-form';
import { ReviewsList } from '../../components/reviews-list/reviews-list';
import { Map } from '../../components/map/map';
import { AppRoute, AuthorizationStatus } from '../../const';
import {
  fetchOfferAction,
  fetchCommentsAction,
} from '../../store/api-action';
import {
  getCurrentOffer,
  getIsOfferLoading,
  getComments,
  getIsCommentsLoading,
  getUser,
  getAuthorizationStatus,
} from '../../store/selectors';

function OfferPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const offer = useAppSelector(getCurrentOffer);
  const isOfferLoading = useAppSelector(getIsOfferLoading);
  const comments = useAppSelector(getComments);
  const isCommentsLoading = useAppSelector(getIsCommentsLoading);
  const user = useAppSelector(getUser);
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferAction(id));
      dispatch(fetchCommentsAction(id));
    }
  }, [id, dispatch]);

  if (isOfferLoading) {
    return <div>Loading offer...</div>;
  }

  if (!offer) {
    return <PageNotFound />;
  }

  const pointsForMap = [offer];
  const favoriteCount = 0; // будет заменено на реальное значение

  return (
    <div className="page page--gray page--offer">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {authorizationStatus === AuthorizationStatus.Auth ? (
                  <>
                    <li className="header__nav-item user">
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                        {user?.avatarUrl && (
                          <img src={user.avatarUrl} alt="User avatar" />
                        )}
                      </div>
                      <span className="header__user-name user__name">
                        {user?.email}
                      </span>
                      <Link
                        to={AppRoute.Favorites}
                        className="header__nav-link header__nav-link--profile"
                      >
                        <span className="header__favorite-count">{favoriteCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <a
                        className="header__nav-link"
                        href="#"
                        onClick={(evt) => {
                          evt.preventDefault();
                          // будет dispatch(logoutAction())
                        }}
                      >
                        <span className="header__signout">Sign out</span>
                      </a>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item">
                    <Link className="header__nav-link" to={AppRoute.Login}>
                      <span className="header__signout">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--offer">
        <section className="offer">
          {offer.isPremium && (
            <div className="offer__mark">
              <span>Premium</span>
            </div>
          )}

          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {offer.images && offer.images.length > 0 ? (
                offer.images.map((item) => (
                  <div key={item} className="offer__image-wrapper">
                    <img className="offer__image" src={item} alt={offer.title} />
                  </div>
                ))
              ) : (
                offer.previewImage && (
                  <div className="offer__image-wrapper">
                    <img className="offer__image" src={offer.previewImage} alt={offer.title} />
                  </div>
                )
              )}
            </div>
          </div>

          <div className="offer__container container">
            <div className="offer__wrapper">
              <div className="offer__name-wrapper">
                <h1 className="offer__name">{offer.title}</h1>
                <button className="offer__bookmark-button button" type="button">
                  <svg className="offer__bookmark-icon" width="31" height="33">
                    <use xlinkHref="#icon-bookmark"></use>
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>

              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${offer.rating * 20}%` }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">
                  {offer.rating}
                </span>
              </div>

              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {offer.type}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {offer.bedrooms} Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {offer.maxAdults} adults
                </li>
              </ul>

              <div className="offer__price">
                <b className="offer__price-value">&euro;{offer.price}</b>
                <span className="offer__price-text">&#47;&nbsp;night</span>
              </div>

              <div className="offer__inside">
                <h2 className="offer__inside-title">What's inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods?.map((good) => (
                    <li key={good} className="offer__inside-item">
                      {good}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className={`offer__avatar-wrapper user__avatar-wrapper ${offer.host?.isPro ? 'offer__avatar-wrapper--pro' : ''}`}>
                    <img
                      className="offer__avatar user__avatar"
                      src={offer.host?.avatarUrl || '/img/avatar.svg'}
                      width="74"
                      height="74"
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">{offer.host?.name || 'Host'}</span>
                  {offer.host?.isPro && (
                    <span className="offer__user-status">Pro</span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{offer.description}</p>
                </div>
              </div>
            </div>
          </div>

          <section className="offer__map map-container">
            <Map
              className="offer__map"
              city={offer.city}
              points={pointsForMap}
              selectedPoint={offer}
            />
          </section>

          <section className="offer__reviews reviews">
            {isCommentsLoading ? (
              <div>Loading comments...</div>
            ) : (
              <ReviewsList reviews={comments} />
            )}
            {authorizationStatus === AuthorizationStatus.Auth && (
              <ReviewForm offerId={id!} />
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default OfferPage;