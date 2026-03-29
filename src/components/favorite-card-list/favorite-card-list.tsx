import { FullOffer } from '../../types/offer';
import { FavoriteCard } from '../favorite-card/favorite-card';

type FavoriteCardListProps = {
  offers: FullOffer[]; // переименовано с offersList на offers
};

function FavoriteCardList({ offers }: FavoriteCardListProps): JSX.Element {
  // Получаем уникальные названия городов
  const cities = Array.from(new Set(offers.map((offer) => offer.city.name)));

  return (
    <ul className="favorites__list">
      {cities.map((city) => (
        <li key={city} className="favorites__locations-items">
          <div className="favorites__locations locations locations--current">
            <div className="locations__item">
              <a className="locations__item-link" href="#">
                <span>{city}</span>
              </a>
            </div>
          </div>
          <div className="favorites__places">
            {offers
              .filter((offer) => offer.city.name === city)
              .map((offer) => (
                <FavoriteCard
                  key={offer.id}
                  id={offer.id}
                  title={offer.title}
                  type={offer.type}
                  price={offer.price}
                  previewImage={offer.previewImage}
                  rating={offer.rating}
                  isPremium={offer.isPremium}
                />
              ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

export { FavoriteCardList };