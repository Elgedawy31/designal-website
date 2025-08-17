const nextConfig = {
  // output: 'export',
  sassOptions: {
    includePaths: ['./styles'],
    additionalData: `$primary: #031B3F; $secondary: #5f7da9; $light:#FFF;$trans: .3s;`,

  },
  images: {
    domains: ['placehold.co'],
  },
};

export default nextConfig;
