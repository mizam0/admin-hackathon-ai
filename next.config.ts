import type { NextConfig } from "next";

const config: NextConfig = {
    experimental: {
        agentUpgrade: false,
    },
    agentRules: false,

    poweredByHeader: false,
    reactCompiler: true,

    async rewrites() {
        const api = process.env.BACKEND_URL ?? "http://localhost:4000";
        return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
    },

    allowedDevOrigins: ["127.0.0.1"],
};

export default config;
