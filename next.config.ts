import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // cacheComponents: true,
  // images:{
  //   remotePatterns:[
  //     hostname:''
  //   ]
  // }
};

export default nextConfig;
