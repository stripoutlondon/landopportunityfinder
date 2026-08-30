export const AUTHENTICATION_MAINTENANCE = true;

export const AUTHENTICATION_MAINTENANCE_MESSAGE =
  "Private workspace access is temporarily unavailable while authentication maintenance is completed.";

export function authenticationMaintenanceResponse() {
  return Response.json(
    { error: "Authentication temporarily unavailable" },
    {
      status: 503,
      headers: {
        "cache-control": "private, no-store, max-age=0",
        "referrer-policy": "no-referrer",
        "x-robots-tag": "noindex, nofollow, noarchive, nosnippet",
      },
    },
  );
}
