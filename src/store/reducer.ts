import { createReducer } from '@reduxjs/toolkit';
import { getCity } from '../utils';
import {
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
} from './action';
import { CITIES_LOCATION, AuthorizationStatus } from '../const';
import { CityOffer, FullOffer } from '../types/offer';
import { AuthorizationStatusType } from '../types/authorization-status';
import { UserData } from '../types/user-data';
import { Review } from '../types/review';

const defaultCity = getCity('Paris', CITIES_LOCATION);

export type InitialState = {
  // Существующие поля
  city: CityOffer | undefined;
  offers: FullOffer[];
  authorizationStatus: AuthorizationStatusType;
  error: string | null;
  isOffersDataLoading: boolean;
  user: UserData | null;

  // Новые поля для страницы предложения
  currentOffer: FullOffer | null;
  isOfferLoading: boolean;
  comments: Review[];
  isCommentsLoading: boolean;
  isCommentSending: boolean;
};

const initialState: InitialState = {
  city: defaultCity,
  offers: [],
  authorizationStatus: AuthorizationStatus.Unknown,
  error: null,
  isOffersDataLoading: false,
  user: null,

  currentOffer: null,
  isOfferLoading: false,
  comments: [],
  isCommentsLoading: false,
  isCommentSending: false,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    // Существующие обработчики
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(offersCityList, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setError, (state, action) => {
      state.error = action.payload;
    })
    .addCase(setOffersDataLoadingStatus, (state, action) => {
      state.isOffersDataLoading = action.payload;
    })
    .addCase(setUser, (state, action) => {
      state.user = action.payload;
    })
    .addCase(logout, (state) => {
      state.user = null;
      state.authorizationStatus = AuthorizationStatus.NoAuth;
    })

    .addCase(setCurrentOffer, (state, action) => {
      state.currentOffer = action.payload;
    })
    .addCase(setOfferLoadingStatus, (state, action) => {
      state.isOfferLoading = action.payload;
    })
    .addCase(setComments, (state, action) => {
      state.comments = action.payload;
    })
    .addCase(setCommentsLoadingStatus, (state, action) => {
      state.isCommentsLoading = action.payload;
    })
    .addCase(setCommentSendingStatus, (state, action) => {
      state.isCommentSending = action.payload;
    });
});

export { reducer };