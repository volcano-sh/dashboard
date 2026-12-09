import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// Next 14 can write the web app's SWC version into the tRPC workspace in the shared lockfile.
process.env.NEXT_IGNORE_INCORRECT_LOCKFILE ??= '1';

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    experimental: {
        outputFileTracingRoot: undefined,
    },
};

export default withNextIntl(nextConfig);
