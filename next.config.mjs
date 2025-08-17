const nextConfig = {
  output: 'export',
  sassOptions: {
    includePaths: ['./styles'],
    additionalData: `$primary: #031B3F; $secondary: #1f54a2; $light:#FFF;$blue_gray: #031b3fb3;$trans: .3s;`,

  },

  images: {
      domains: ['placehold.co'],
    unoptimized: true,
  },
};

export default nextConfig;
