import React from 'react';
import MainPage from '../../pages/main-pages/main-pages';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FavoritesPage from '../../pages/favorites-page/favorites-page';
import LoginPage from '../../pages/login-page/login-page';
import OfferPage from '../../pages/offer-page/offer-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';
import { AppRoute } from '../../const';
import { AuthorizationStatus } from '../../const'
import { PrivateRoute } from '../../components/private-route/private-route'
import { FullOffer, OffersList } from '../../types/offer';
import { offersList } from '../../mocks/offers-list';

type AppMainPageProps = {
  rentalOffersCount: number;
  offers: FullOffer[];
  offersList: OffersList[];
};

function App({ rentalOffersCount, offers }: AppMainPageProps): React.JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path={AppRoute.Main} 
          element={<MainPage rentalOffersCount={rentalOffersCount}offersList={offersList} />} 
        />
        <Route
            path={ AppRoute.FavoritesPage }
            element={ 
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <FavoritesPage offersList={offersList} />
              </PrivateRoute>
              }
          />
        <Route 
          path={AppRoute.LoginPage}
          element={<LoginPage />} 
        />
        <Route 
          path={AppRoute.OfferPage}
          element={<OfferPage offers={offers}/>} 
        />
        <Route 
          path="*" 
          element={<NotFoundPage />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;