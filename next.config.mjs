import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./app/i18n/request.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  sassOptions: {
    silenceDeprecations: [
      "legacy-js-api",
      "import",
      "color-functions",
      "global-builtin",
    ],
    includePaths: ["./styles"],
    additionalData: `$primary: #031B3F; $secondary: #1f54a2;$cyan: #0f8edf; $light:#FFF;$blue_gray: #031b3fb3; $gray: #aaa ;$trans: .3s;`,
  },
  images: {
    unoptimized: true,
  },
};

export default withNextIntl(nextConfig);
