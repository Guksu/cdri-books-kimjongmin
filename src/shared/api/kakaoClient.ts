import axios from 'axios';

import { env } from '@/shared/config/env';

export const kakaoClient = axios.create({
  baseURL: 'https://dapi.kakao.com',
  timeout: 10_000,
  headers: { Authorization: `KakaoAK ${env.kakaoRestApiKey}` },
});
