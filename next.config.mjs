/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['cdn.sanity.io'],
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: `cdn.sanity.io/images/hc65fbd9/**`,
    //   }
    // ]
  }
};
// https://cdn.sanity.io/images/hc65fbd9/development/94fd5dc2676d64a9dd76026c700b620f8352f54d-640x427.jpg
export default nextConfig;
