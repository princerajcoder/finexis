/** @type {import('next').NextConfig} */
const nextConfig = {
  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname:"randomuser.me",
      },
    ],
  },
  experimental:{
    serverActions:{
      bodySizeLimit:"5 mb",
    },
  }
};

export default nextConfig;
