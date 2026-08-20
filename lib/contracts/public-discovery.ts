export type PublicOpportunityDiscoveryV1 = {
  schemaVersion: "public-opportunity-discovery.v1";
  territory: string;
  availableFields: readonly [
    "broad location",
    "planning classification",
    "source category",
    "last updated",
  ];
  specialistAccess: "authenticated workspace required";
};

export const publicOpportunityDiscovery: PublicOpportunityDiscoveryV1 = {
  schemaVersion: "public-opportunity-discovery.v1",
  territory: "Hertsmere",
  availableFields: [
    "broad location",
    "planning classification",
    "source category",
    "last updated",
  ],
  specialistAccess: "authenticated workspace required",
};
