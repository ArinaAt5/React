import React from 'react';
import MainPage from '../../pages/main-pages/main-pages';

type AppMainPageProps = {
  rentalOffersCount: number;
};

function App({ rentalOffersCount }: AppMainPageProps): React.JSX.Element {
  return (
    <MainPage rentalOffersCount={rentalOffersCount} />
  );
}

export default App;