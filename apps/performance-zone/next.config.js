const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  transpilePackages: ['@it-tech-blog/preferences', '@it-tech-blog/utils'],
  basePath: '/performance',
  assetPrefix: '/performance-static',
  async redirects() {
    return [
      {
        source: '/',
        destination: '/performance',
        permanent: false,
        basePath: false,
      },
    ];
  },
};

const plugins = [withNx];

module.exports = composePlugins(...plugins)(nextConfig);
