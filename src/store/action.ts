import { createAction } from '@reduxjs/toolkit';
import { CityOffer, FullOffer } from '../types/offer';
import { AuthorizationStatusType } from '../types/authorization-status';
import { UserData } from '../types/user-data';
import { Review } from '../types/review';

const changeCity = createAction('offers/changeCity', (city: CityOffer) => ({
  payload: city,
}));

const setOffersDataLoadingStatus = createAction<boolean>('data/setOffersDataLoadingStatus');

const offersCityList = createAction('offers/offersCityList', (offers: FullOffer[]) => ({
  payload: offers,
}));

const setError = createAction('setError', (error: string | null) => ({
  payload: error,
}));

const requireAuthorization = createAction<AuthorizationStatusType>('user/requireAuthorization');

const setUser = createAction<UserData>('user/set');
const logout = createAction('user/logout');

const setCurrentOffer = createAction<FullOffer | null>('offer/setCurrentOffer');
const setOfferLoadingStatus = createAction<boolean>('offer/setLoadingStatus');
const setComments = createAction<Review[]>('offer/setComments');
const setCommentsLoadingStatus = createAction<boolean>('offer/setCommentsLoadingStatus');
const setCommentSendingStatus = createAction<boolean>('offer/setCommentSendingStatus');

export {
  changeCity,
  offersCityList,
  requireAuthorization,
  setError,
  setOffersDataLoadingStatus,
  setUser,
  logout,
  setCurrentOffer,
  setOfferLoadingStatus,
  setComments,
  setCommentsLoadingStatus,
  setCommentSendingStatus,
};