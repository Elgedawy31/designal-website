const nextConfig = {
  sassOptions: {
    includePaths: ['./styles'],
    additionalData: `$primary: #031B3F;$light:#FFF;$trans: .3s;`,

  },
  images: {
    domains: ['placehold.co'],
  },
};

export default nextConfig;
