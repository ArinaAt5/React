import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from '../../pages/main-pages/main-pages';
import Login from '../../pages/login-page/login-page';
import Favorites from '../../pages/favorites-page/favorites-page';
import OfferPage from '../../pages/offer-page/offer-page';
import PageNotFound from '../../pages/not-found-page/not-found-page';
import { PrivateRoute } from '../private-route/private-route';
import { AuthorizationStatus, AppRoute } from '../../const';
import { FullOffer } from '../../types/offer';

type AppProps = {
  offers: FullOffer[];
};

function App({ offers }: AppProps):React.JSX.Element{
  return (
    <BrowserRouter>
      <Routes>
        <Route path={AppRoute.Main} element={<MainPage />} />
        <Route path={AppRoute.Login} element={<Login />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.Auth}>
              <Favorites />
            </PrivateRoute>
          }
        />
        {/* ИСПРАВЬТЕ ЭТУ СТРОКУ: */}
        <Route path={AppRoute.Offer} element={<OfferPage offers={offers} />} /> {/* ← УБРАТЬ /:id */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;