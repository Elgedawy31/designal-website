import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./app/i18n/request.js');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',
  reactStrictMode: true,
  sassOptions: {
    includePaths: ['./styles'],
    additionalData: `$primary: #031B3F; $secondary: #1f54a2; $light:#FFF;$blue_gray: #031b3fb3; $gray: #aaa ;$trans: .3s;`,
  },
  images: {
    domains: ['placehold.co'],
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
