import { RandomUserResponse } from '../models/apiResponses.interface';
import { httpClient } from '../apiClients/httpClient';
import { API_URLS } from '../apiClients/apiConfig';

export const fetchRandomUser = async (gender?: string): Promise<RandomUserResponse> => {
  const genderParam = gender === 'undetermined' ? '' : `&gender=${gender}`;
  const response = await httpClient.get<RandomUserResponse>(
    `${API_URLS.randomUserUrl}/?nat=us${genderParam}`
  );
  return response.data;
};
