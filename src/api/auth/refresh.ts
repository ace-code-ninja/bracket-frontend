import { AuthLoginResponse } from '../../@types/api.types';
import { api } from '../api-client.config';

const refreshToken = (data: {
  refreshToken: string;
}): Promise<AuthLoginResponse> => api.post('/auth/refresh', data);

export { refreshToken };
