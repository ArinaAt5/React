import { Link, useParams } from 'react-router-dom';
import { Logo } from '../../components/logo/logo';
import { FullOffer, OffersList as OffersListType } from '../../types/offer';
import ReviewsList from '../../components/reviews-list/reviews-list';
import { ReviewForm } from '../../components/review-form/review-form';
import { reviews } from '../../mocks/reviews';
import { Map } from '../../components/map/map';
import { CitiesCardList } from '../../components/cities-card-list/cities-card-list';

type OfferProps = {
  offers: FullOffer[];
};

function OfferPage({ offers }: OfferProps): React.JSX.Element {
  const { id } = useParams();
  const currentOffer = offers.find((offer) => offer.id === id);
  
  if (!currentOffer) {
    return (
      <div className="page page--gray page--main">
        <main className="page__main container">
          <h1>Предложение не найдено</h1>
          <Link to="/">Вернуться на главную</Link>
        </main>
      </div>
    );
  }

  const nearOffers = offers.filter((offer) => 
    offer.city.name === currentOffer.city.name && offer.id !== currentOffer.id
  ).slice(0, 3);

  const mapOffers = [currentOffer, ...nearOffers];

  const cityLocation = {
    name: currentOffer.city.name,
    location: currentOffer.city.location
  };

  const mapPoints = mapOffers.map(offer => ({
    id: offer.id,
    latitude: offer.location.latitude,
    longitude: offer.location.longitude
  }));

  const nearOffersList: OffersListType[] = nearOffers.map(offer => ({
    id: offer.id,
    title: offer.title,
    type: offer.type,
    price: offer.price,
    city: offer.city,
    location: offer.location,
    isFavorite: offer.isFavorite,
    isPremium: offer.isPremium,
    rating: offer.rating,
    previewImage: offer.images[0]
  }));

  return (
    <div className="page page--gray page--offer">
      <div className="page">
        <header className="header">
          <div className="container">
            <div className="header__wrapper">
              <div className="header__left">
                <Logo />
              </div>
              <nav className="header__nav">
                <ul className="header__nav-list">
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to="/favorites">
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                      </div>
                      <span className="header__user-name user__name">Myemail@gmail.com</span>
                      <span className="header__favorite-count">3</span>
                    </Link>
                  </li>
                  <li className="header__nav-item">
                    <Link className="header__nav-link" to="/login">
                      <span className="header__signout">Sign out</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        <main className="page__main page__main--offer">
          <section className="offer">
            <div className="offer__gallery-container container">
              <div className="offer__gallery">
                {currentOffer.images.map((image) => (
                  <div key={image} className="offer__image-wrapper">
                    <img className="offer__image" src={image} alt="Photo studio" />
                  </div>
                ))}
              </div>
            </div>
            <div className="offer__container container">
              <div className="offer__wrapper">
                {currentOffer.isPremium ? (
                  <div className="offer__mark">
                    <span>Premium</span>
                  </div>
                ) : null}
                <div className="offer__name-wrapper">
                  <h1 className="offer__name">
                    {currentOffer.title}
                  </h1>
                  <button className="offer__bookmark-button button" type="button">
                    <svg className="offer__bookmark-icon" width="31" height="33">
                      <use xlinkHref="#icon-bookmark"></use>
                    </svg>
                    <span className="visually-hidden">To bookmarks</span>
                  </button>
                </div>
                <div className="offer__rating rating">
                  <div className="offer__stars rating__stars">
                    <span style={{ width: `${Math.round(currentOffer.rating) * 20}%` }}></span>
                    <span className="visually-hidden">Rating</span>
                  </div>
                  <span className="offer__rating-value rating__value">{currentOffer.rating}</span>
                </div>
                <ul className="offer__features">
                  <li className="offer__feature offer__feature--entire">
                    {currentOffer.type}
                  </li>
                  <li className="offer__feature offer__feature--bedrooms">
                    {currentOffer.bedrooms} Bedrooms
                  </li>
                  <li className="offer__feature offer__feature--adults">
                    Max {currentOffer.maxAdults} adults
                  </li>
                </ul>
                <div className="offer__price">
                  <b className="offer__price-value">&euro;{currentOffer.price}</b>
                  <span className="offer__price-text">&nbsp;night</span>
                </div>
                <div className="offer__inside">
                  <h2 className="offer__inside-title">What&apos;s inside</h2>
                  <ul className="offer__inside-list">
                    {currentOffer.goods.map((good) => (
                      <li key={good} className="offer__inside-item">
                        {good}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="offer__host">
                  <h2 className="offer__host-title">Meet the host</h2>
                  <div className="offer__host-user user">
                    <div className={`offer__avatar-wrapper ${currentOffer.host.isPro ? 'offer__avatar-wrapper--pro' : ''} user__avatar-wrapper`}>
                      <img className="offer__avatar user__avatar" src={currentOffer.host.avatarUrl} width="74" height="74" alt="Host avatar" />
                    </div>
                    <span className="offer__user-name">
                      {currentOffer.host.name}
                    </span>
                    {currentOffer.host.isPro && (
                      <span className="offer__user-status">
                        Pro
                      </span>
                    )}
                  </div>
                  <div className="offer__description">
                    <p className="offer__text">
                      {currentOffer.description}
                    </p>
                  </div>
                </div>
                
                <section className="offer__reviews reviews">
                  <ReviewsList reviews={reviews} />
                  <ReviewForm />
                </section>
                
              </div>
            </div>
            <section className="offer__map map">
              <Map 
                city={cityLocation} 
                points={mapPoints} 
                selectedPointId={currentOffer.id} 
              />
            </section>
          </section>
          <div className="container">
            <section className="near-places places">
              <h2 className="near-places__title">Other places in the neighbourhood</h2>
              <CitiesCardList offersList={nearOffersList} />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default OfferPage;