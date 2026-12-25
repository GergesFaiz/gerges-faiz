// Read from the access rules on the Fatorgi Server endpoints. Provider requests are listed without their address.
export type Access = "public" | "signed-in" | "member" | "manager" | "owner" | "provider";
export type Endpoint = { method?: "GET" | "POST" | "PATCH"; path: string; does: string; access: Access };

export const roles = ["No token", "Cashier", "Owner", "Provider"] as const;
export type Caller = (typeof roles)[number];

export const endpoints: Endpoint[] = [
  { method: "GET", path: "/api/v1/billing/plans", does: "See the plans", access: "public" },
  { method: "POST", path: "/api/v1/license", does: "Get a signed offline license", access: "signed-in" },
  { method: "GET", path: "/api/v1/shops/current/subscription", does: "Check the shop’s subscription", access: "member" },
  { method: "POST", path: "/api/v1/staff", does: "Invite a cashier", access: "manager" },
  { method: "PATCH", path: "/api/v1/shops/current/profile", does: "Change the shop’s details", access: "owner" },
  { path: "Provider screen", does: "Extend a subscription", access: "provider" },
  { method: "POST", path: "/api/v1/auth/sign-in", does: "Sign in", access: "public" },
  { method: "GET", path: "/api/v1/me/profile", does: "Read my profile", access: "signed-in" },
  { method: "POST", path: "/api/v1/devices", does: "Register a device", access: "member" },
  { method: "GET", path: "/api/v1/staff", does: "List the staff", access: "manager" },
  { method: "POST", path: "/api/v1/billing/payments", does: "Pay for a plan", access: "owner" },
  { path: "Provider screen", does: "Revoke a device", access: "provider" },
];

const allowed: Record<Exclude<Access, "public">, readonly Caller[]> = {
  "signed-in": ["Cashier", "Owner", "Provider"],
  member: ["Cashier", "Owner"],
  manager: ["Owner"],
  owner: ["Owner"],
  provider: ["Provider"],
};

/** The status the API answers with before any of its own logic runs. */
export function answer(access: Access, caller: Caller): 200 | 401 | 403 {
  if (access === "public") return 200;
  if (caller === "No token") return 401;
  return allowed[access].includes(caller) ? 200 : 403;
}

export const steps = [
  "The owner signs up and confirms the email address with a code.",
  "Each device is registered to the shop, up to the number its plan allows.",
  "The server signs a license with an Ed25519 key that never leaves it.",
  "The app checks the signature by itself, so the till keeps selling with no internet.",
] as const;

export const layers = [
  { name: "Identity", text: "Sign-up with emailed codes, sign-in and refresh tokens that change on every use." },
  { name: "Shops", text: "The shop, its devices and its staff." },
  { name: "Licensing", text: "Licenses that are signed here and checked offline." },
  { name: "Billing", text: "Plans, Paymob checkout and the subscriptions they extend." },
] as const;

/** Some of the tables of the Fatorgi Server database, from its DbContext. */
export const tables = ["Shops", "ShopMembers", "Devices", "Plans", "Payments", "SubscriptionEvents", "RefreshTokens"] as const;
