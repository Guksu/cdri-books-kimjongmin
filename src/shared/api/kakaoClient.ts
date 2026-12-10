import axios from 'axios';

import { env } from '@/shared/config/env';

/** 카카오 Open API 공용 클라이언트 */
export const kakaoClient = axios.create({
  baseURL: 'https://dapi.kakao.com',
  timeout: 10_000,
  headers: { Authorization: `KakaoAK ${env.kakaoRestApiKey}` },
});
