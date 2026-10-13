// The mock data seed deletes every row before loading the prototype data, so
// it must never touch production.

type Env = Record<string, string | undefined>;

/** Throws when the environment variables point to production. */
export function assertNotProductionEnv(env: Env) {
  if (env.NODE_ENV === "production" || env.VERCEL_ENV === "production") {
    throw new Error(
      "Refusing to seed: this is a production environment. The seed deletes all data and loads mock data.",
    );
  }
}

/** Mock readers all use the reserved example.com domain. */
export const MOCK_EMAIL_DOMAIN = "@example.com";

/**
 * Throws when the database already holds real readers, which only happens
 * when the connection points to production by mistake.
 */
export function assertOnlyMockReaders(emails: string[]) {
  const real = emails.filter((email) => !email.endsWith(MOCK_EMAIL_DOMAIN));
  if (real.length > 0) {
    throw new Error(
      `Refusing to seed: the database has ${real.length} reader(s) outside the mock data. Check that DATABASE_URL points to a development branch.`,
    );
  }
}
