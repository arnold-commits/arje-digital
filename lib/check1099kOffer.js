// The $149 1099-K Check (R-104). Paste the live Stripe payment link here to show the box.
// Blank hides it. The env var is for local test builds only.
export const CHECK_1099K_URL = process.env.NEXT_PUBLIC_CHECK_1099K_TEST_URL || ''

// Midnight Pacific after February 28, 2027.
export const CHECK_1099K_ENDS = '2027-03-01T00:00:00-08:00'
