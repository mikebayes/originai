/**
 * Deployment environment.
 *
 * Vercel sets VERCEL_ENV to "production", "preview" or "development"
 * on every build and at runtime. Locally it is undefined.
 *
 * Anything that must only happen on the live site (search indexing,
 * GA4 reporting, real contact emails) is gated on IS_PRODUCTION, so
 * preview deployments and local development cannot be indexed, cannot
 * contaminate conversion reporting, and cannot send real email.
 */
export const IS_PRODUCTION = process.env.VERCEL_ENV === "production";
