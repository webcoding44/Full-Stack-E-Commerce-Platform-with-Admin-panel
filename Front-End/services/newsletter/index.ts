/**
 * DEMO newsletter service — nothing is stored or sent.
 *
 * Replace the body with a call to your own API route / ESP (Resend, Mailchimp…) later.
 * The signature stays the same, so the UI needs no changes. Addresses ending in
 * "@fail.test" intentionally reject so the error state can be exercised.
 */
export async function subscribeToNewsletter(email: string): Promise<{ ok: true }> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (email.toLowerCase().endsWith("@fail.test")) {
    throw new Error("The subscription service is unavailable. Please try again shortly.");
  }
  return { ok: true };
}
