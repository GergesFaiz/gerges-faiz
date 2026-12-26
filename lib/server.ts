// Read from the access rules on the Fatorgi Server endpoints.
export type Access = "public" | "signed-in" | "member" | "manager" | "owner";
export type Endpoint = { method: "GET" | "POST" | "PATCH"; path: string; access: Access };

export const callers = ["none", "cashier", "owner"] as const;
export type Caller = (typeof callers)[number];

export const endpoints: Endpoint[] = [
  { method: "POST", path: "/api/v1/auth/sign-in", access: "public" },
  { method: "GET", path: "/api/v1/billing/plans", access: "public" },
  { method: "GET", path: "/api/v1/me/profile", access: "signed-in" },
  { method: "POST", path: "/api/v1/license", access: "signed-in" },
  { method: "GET", path: "/api/v1/shops/current/subscription", access: "member" },
  { method: "POST", path: "/api/v1/devices", access: "member" },
  { method: "POST", path: "/api/v1/staff", access: "manager" },
  { method: "PATCH", path: "/api/v1/shops/current/profile", access: "owner" },
  { method: "POST", path: "/api/v1/billing/payments", access: "owner" },
];

const allowed: Record<Exclude<Access, "public">, readonly Caller[]> = {
  "signed-in": ["cashier", "owner"],
  member: ["cashier", "owner"],
  manager: ["owner"],
  owner: ["owner"],
};

/** The status the API answers with before any of its own logic runs. */
export function answer(access: Access, caller: Caller): 200 | 401 | 403 {
  if (access === "public") return 200;
  if (caller === "none") return 401;
  return allowed[access].includes(caller) ? 200 : 403;
}
