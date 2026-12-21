import defaultPoster from '@/public/image/ticket/DefaultPoster.svg';

// next.config.mjs 의 images.remotePatterns 와 같게 유지할 것
const ALLOWED_IMAGE_ORIGINS = [
  'https://kahlua-bucket.s3.ap-northeast-2.amazonaws.com',
  'https://ibb.co',
  'https://contents.lotteon.com',
  'http://localhost',
];

// 허용되지 않은 호스트의 포스터는 next/image 가 런타임 에러를 내므로 기본 포스터로 대체
export const safePosterSrc = (url?: string | null) => {
  if (!url) return defaultPoster;
  if (url.startsWith('/')) return url;
  try {
    const { protocol, hostname } = new URL(url);
    return ALLOWED_IMAGE_ORIGINS.includes(`${protocol}//${hostname}`)
      ? url
      : defaultPoster;
  } catch {
    return defaultPoster;
  }
};
