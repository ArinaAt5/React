import { State } from '../types/state';
import { AuthorizationStatusType } from '../types/authorization-status';
import { UserData } from '../types/user-data';
import { FullOffer } from '../types/offer';
import { Review } from '../types/review';

export const getAuthorizationStatus = (state: State): AuthorizationStatusType =>
  state.authorizationStatus;

export const getIsOffersDataLoading = (state: State): boolean =>
  state.isOffersDataLoading;

export const getOffers = (state: State) => state.offers;
export const getCity = (state: State) => state.city;
export const getError = (state: State) => state.error;

export const getUser = (state: State): UserData | null => state.user;

// Новые селекторы для страницы предложения
export const getCurrentOffer = (state: State): FullOffer | null => state.currentOffer;
export const getIsOfferLoading = (state: State): boolean => state.isOfferLoading;
export const getComments = (state: State): Review[] => state.comments;
export const getIsCommentsLoading = (state: State): boolean => state.isCommentsLoading;
export const getIsCommentSending = (state: State): boolean => state.isCommentSending;