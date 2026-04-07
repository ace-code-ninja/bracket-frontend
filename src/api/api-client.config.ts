import Axios, { InternalAxiosRequestConfig } from 'axios';

import { env } from '@/config/env';

import { useAuthStore } from '@/store/zustand/useAuth.store';

import { logSentryException, logSentryMessage } from '@/utils/sentry';
import {
  CustomSentryErrorType,
  HandledSentryErrorType,
} from '@/utils/sentry/sentry.types';

import { refreshToken } from './auth/refresh';

//* Attach auth headers to requests here
function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  if (config.headers) {
    config.headers.Accept = 'application/json';
  }

  // //! This is for testing purposes
  // config.headers['Access-Control-Allow-Origin'] = '*';
  // config.headers['Access-Control-Allow-Methods'] =
  //   'GET, POST, PUT, DELETE, OPTIONS';

  //* Unauthenticated paths
  //! Please edit these as necessary
  const nonAuthPaths = ['/login', '/user/opt-in'];
  const currentApiPath = config.url ?? '';
  if (nonAuthPaths.includes(currentApiPath)) {
    return config;
  }

  //* Authenticated paths
  const accessToken = useAuthStore.getState().auth?.accessToken;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
}
//* If you need different authRequestInterceptors for different APIs, please add them below 👇

export const api = Axios.create({
  baseURL: env.API_BASE_URL,
});

api.interceptors.request.use(authRequestInterceptor);
api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    console.error('api error:', error);
    console.error('api error.response:', error.response);

    if (error.message === 'Network Error') {
      logSentryException(error, CustomSentryErrorType.UNEXPECTED_API_ERROR);
      return Promise.reject(error);
    }

    console.error('api error.response.status:', error.response?.status);

    //* This is all the info for the devs to get a jwt
    //* This is so we don't get any annoying redirects when developing
    if (
      error.response?.status === 401 &&
      process.env.NODE_ENV === 'development'
    ) {
      console.error('Unauthorized');
      console.info('You need to login to use this application');
      console.info('To get a jwt please do the following:');
      console.info(`1. Go to the Login page`);
      console.info('2. Login or Signup');
      console.info('3. You should be redirected to the dev application');
    }

    //* This is the redirect logic for production
    if (error.response?.status === 401) {
      if (!useAuthStore.getState().auth?.refreshToken) {
        return Promise.reject({
          title: 'Unauthorized',
          message: error.response.data.message,
          status: 401,
        });
      }

      try {
        const auth = await refreshToken({
          refreshToken: String(useAuthStore.getState().auth?.refreshToken),
        });

        if (auth?.accessToken) {
          useAuthStore.setState({
            auth,
          });
        }

        return Promise.resolve();
      } catch (error) {
        logSentryException(error as Error, CustomSentryErrorType.AUTH_ERROR);

        window.location.assign(`/auth/login`);
        return Promise.reject();
      }
    }

    if (error.response?.status === 500) {
      logSentryException(error, CustomSentryErrorType.UNEXPECTED_API_ERROR);
      return Promise.reject({ message: 'Something went wrong...' });
    }

    if (typeof error.response.data?.error === 'string') {
      logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE, {
        error: error.response.data.error,
      });
      return Promise.reject({ message: error.response.data.error });
    }

    logSentryMessage(HandledSentryErrorType.UNEXPECTED_API_RESPONSE, {
      error: error.response.data.error,
    });
    return Promise.reject({ message: 'Something went wrong...' });
  }
);

//* If you need more api Clients, you can create them here 👇
