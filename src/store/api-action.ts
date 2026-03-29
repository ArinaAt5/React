import { AxiosInstance, isAxiosError } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, State } from '../types/state';
import { FullOffer, OffersList } from '../types/offer';
import { Review, NewReview } from '../types/review';
import {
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
import { saveToken, dropToken } from '../services/token';
import { APIRoute, AuthorizationStatus, TIMEOUT_SHOW_ERROR } from '../const';
import { AuthData, UserData } from '../types/user-data';
import { store } from './index';

const adaptOfferToFullOffer = (offer: OffersList): FullOffer => ({
  id: offer.id,
  title: offer.title,
  type: offer.type,
  price: offer.price,
  city: offer.city,
  location: offer.location,
  isFavorite: offer.isFavorite,
  isPremium: offer.isPremium,
  rating: offer.rating,
  description: '',
  bedrooms: 1,
  goods: [],
  host: {
    name: 'Host',
    avatarUrl: '/img/avatar.svg',
    isPro: false,
  },
  images: [offer.previewImage],
  maxAdults: 1,
  previewImage: offer.previewImage,
});

const fetchOffersAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'data/fetchOffers',
  async (_arg, { dispatch, extra: api }) => {
    try {
      dispatch(setOffersDataLoadingStatus(true));
      const { data } = await api.get<OffersList[]>(APIRoute.Offers);
      const fullOffers: FullOffer[] = data.map(adaptOfferToFullOffer);
      dispatch(setOffersDataLoadingStatus(false));
      dispatch(offersCityList(fullOffers));
    } catch (error) {
      dispatch(setOffersDataLoadingStatus(false));
      console.error('Error fetching offers:', error);
    }
  },
);

const checkAuthAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<UserData>(APIRoute.Login);
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
      dispatch(setUser(data));
    } catch {
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
    }
  },
);

const loginAction = createAsyncThunk<
  UserData,
  AuthData,
  { dispatch: AppDispatch; state: State; extra: AxiosInstance; rejectValue: string }
>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api, rejectWithValue }) => {
    try {
      const { data } = await api.post<UserData>(APIRoute.Login, { email, password });
      saveToken(data.token);
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
      dispatch(setUser(data));
      return data;
    } catch (err) {
      dropToken();
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
      return rejectWithValue('Login failed');
    }
  }
);

const logoutAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/logout',
  async (_arg, { dispatch, extra: api }) => {
    try {
      await api.delete(APIRoute.Logout);
      dropToken();
      dispatch(logout());
    } catch (error) {
      console.error('Logout error:', error);
    }
  },
);

export const clearErrorAction = createAsyncThunk(
  'clearError',
  () => {
    setTimeout(
      () => store.dispatch(setError(null)),
      TIMEOUT_SHOW_ERROR,
    );
  },
);

const fetchOfferAction = createAsyncThunk<void, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/fetchOffer',
  async (offerId, { dispatch, extra: api }) => {
    try {
      dispatch(setOfferLoadingStatus(true));
      const { data } = await api.get<FullOffer>(`${APIRoute.Offers}/${offerId}`);

      const adaptedOffer: FullOffer = {
        ...data,
        images: Array.isArray(data.images) && data.images.length > 0
          ? data.images
          : (data.previewImage ? [data.previewImage] : []),
        goods: Array.isArray(data.goods) ? data.goods : [],
      };

      dispatch(setCurrentOffer(adaptedOffer));
      dispatch(setOfferLoadingStatus(false));
    } catch (error) {
      dispatch(setOfferLoadingStatus(false));
      dispatch(setCurrentOffer(null));
      console.error('Error fetching offer:', error);
    }
  },
);

const fetchCommentsAction = createAsyncThunk<void, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'offer/fetchComments',
  async (offerId, { dispatch, extra: api }) => {
    dispatch(setCommentsLoadingStatus(true));
    try {
      const { data } = await api.get<Review[]>(`${APIRoute.Comments}/${offerId}`);
      dispatch(setComments(data)); // без адаптации – сервер уже отдаёт правильный формат
    } catch (error) {
      if (isAxiosError(error)) {
        console.error('Fetch comments error:', error.response?.data);
      }
      dispatch(setComments([]));
    } finally {
      dispatch(setCommentsLoadingStatus(false));
    }
  },
);

const postCommentAction = createAsyncThunk<void, { offerId: string; comment: NewReview }, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
  rejectValue: string;
}>(
  'offer/postComment',
  async ({ offerId, comment }, { dispatch, extra: api, rejectWithValue }) => {
    try {
      dispatch(setCommentSendingStatus(true));

      const requestData = {
        comment: comment.comment,
        rating: comment.rating,
      };

      await api.post<Review>(`${APIRoute.Comments}/${offerId}`, requestData);

      // После успешной отправки обновляем список комментариев
      await dispatch(fetchCommentsAction(offerId));

      dispatch(setCommentSendingStatus(false));
    } catch (error) {
      dispatch(setCommentSendingStatus(false));
      if (isAxiosError(error)) {
        console.error('Server response:', error.response?.data);
        return rejectWithValue(error.response?.data?.message || 'Failed to post comment');
      }
      return rejectWithValue('Failed to post comment');
    }
  },
);

export {
  fetchOffersAction,
  checkAuthAction,
  loginAction,
  logoutAction,
  fetchOfferAction,
  fetchCommentsAction,
  postCommentAction,
};