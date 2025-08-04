import { GenderizeResponse } from '../models/apiResponses.interface';
import { httpClient } from '../apiClients/httpClient';
import { API_URLS } from '../apiClients/apiConfig';

export const fetchGender = async (name: string): Promise<GenderizeResponse> => {
  const response = await httpClient.get<GenderizeResponse>(
    `${API_URLS.genderizeUrl}/?name=${encodeURIComponent(name)}`
  );
  return response.data;
};
