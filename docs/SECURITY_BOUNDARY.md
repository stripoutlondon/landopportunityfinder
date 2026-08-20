# Opportunity security boundary

## Route classification

| Classification | Routes | Authorization |
| --- | --- | --- |
| Public discovery | `/`, `/sources`, `/api/sources`, `/robots.txt`, `/sitemap.xml` | Deliberately static and minimized; no opportunity IDs or case data |
| Workspace specialist | `/opportunities/[id]`, `/opportunities/[id]/report`, `/api/opportunities/score` | Valid RS256 identity token, configured audience/issuer, explicit workspace membership, and `specialist`, `operator`, or `admin` role |
| Operator | `/verification` | The same workspace boundary plus `operator` or `admin` role |
| Property Identity / Atlas integration | `/api/v1/property-matches`, compatibility `/api/property-identity/match`, `/api/property-identity/opportunities` | Independent `PROPERTY_IDENTITY_API_KEY` bearer; versioned minimized projections |
| Internal ingestion and enrichment | `/api/ingestion/**`, `/api/enrichment/**`, `/api/opportunities/import` | Independent `ATLAS_INGESTION_SECRET` bearer |

Every specialist page checks authorization before reading a resource. A valid user
outside the configured workspace receives the same not-found response as an unknown
resource. Restricted pages and APIs are private/no-store and carry crawler exclusion
headers. The service-role client is created only after the application authorization
decision; it is never evidence of user access.

## Permanent brokered entitlement boundary

The application verifies an upstream RS256 identity token from either the
`Authorization: Bearer` header or the `atlas_opportunities_access` cookie. It does
not issue identities, create sessions, or guess a tenant. All of these variables are
mandatory; a missing or malformed value fails closed:

- `ATLAS_OPPORTUNITIES_AUTH_ISSUER`
- `ATLAS_OPPORTUNITIES_AUTH_AUDIENCE`
- `ATLAS_OPPORTUNITIES_AUTH_JWKS` (public JWKS JSON only)
- `ATLAS_OPPORTUNITIES_WORKSPACE_ID`

Required immutable token claims are `sub`, `iss`, `aud`, `exp`, `workspace_ids[]`
and `roles[]`, plus `iat`, `jti`, `session_id` and `entitlement_version`. Tokens
are limited to five minutes, exactly one workspace and exactly one role.

Property Identity owns the durable organisation entitlement and Supabase session.
LOF starts an S256 authorization-code handoff, validates state in an HTTP-only
host cookie and redeems the 60-second code server-to-server. Property Identity
stores only the code hash, consumes it once, and rechecks the active membership,
entitlement version and Supabase session before signing. LOF never receives a
Supabase refresh token and never creates an account or tenant.

The handoff additionally requires `PROPERTY_IDENTITY_AUTH_BASE_URL`,
`ATLAS_OPPORTUNITIES_AUTH_CLIENT_ID`,
`ATLAS_OPPORTUNITIES_AUTH_CLIENT_SECRET`,
`ATLAS_OPPORTUNITIES_AUTH_CALLBACK_URL` and
`ATLAS_OPPORTUNITIES_RATE_LIMIT_PEPPER`.
When the Property Identity preview is protected by Vercel, set the optional
server-only `PROPERTY_IDENTITY_VERCEL_PROTECTION_BYPASS` to that project's
automation-bypass secret. It is sent only on the server-to-server token exchange.

## Synthetic preview

`ATLAS_OPPORTUNITIES_SYNTHETIC_PREVIEW=synthetic-security-v1` activates one clearly
synthetic case only when Vercel identifies the runtime as `preview`, or when the
separate `ATLAS_OPPORTUNITIES_RUNTIME_ENV=local-preview` guard is also present.
This supports isolated acceptance without querying or modifying production data.
Vercel production always ignores it.

## Contracts

- `property-match.v1` returns only opportunity ID, safe display address, confidence,
  safe signal codes, evidence-gap codes, source revision/update time and checked time.
- `atlas-opportunity-summary.v1` preserves the previously audited Atlas discovery
  projection and adds source revision/update time.
- The legacy match URL temporarily serves the same minimized v1 body. Remove it only
  after all Property Identity environments use `/api/v1/property-matches`.
