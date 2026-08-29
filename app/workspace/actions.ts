"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { authorizeOpportunityPage } from "@/lib/auth/page-access";
import { createSelfServiceOpportunity, publishSelfServiceOpportunity, withdrawSelfServiceOpportunity } from "@/lib/self-service/opportunities";

const createSchema = z.object({
  name: z.string().trim().min(2).max(200),
  address: z.string().trim().min(5).max(300),
  locality: z.string().trim().max(120).optional(),
  postcode: z.string().trim().max(16).optional(),
  propertyType: z.enum(["commercial", "mixed_use", "land", "other"]),
  privateNotes: z.string().trim().max(1200).optional(),
});
const idSchema = z.string().uuid();

export async function createPersonalOpportunityAction(formData: FormData) {
  const access = await requireSelfServiceAccess();
  const parsed = createSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) redirect("/workspace?error=Check+the+record+details");
  try {
    await createSelfServiceOpportunity({ workspaceId: access.workspaceId, subjectId: access.principal.subject, ...parsed.data });
  } catch (error) {
    const reason = error instanceof Error && error.message === "record_limit_reached"
      ? "Your one-record allowance has already been used"
      : "The record could not be created safely";
    redirect(`/workspace?error=${encodeURIComponent(reason)}`);
  }
  redirect("/workspace?notice=Private+record+created");
}

export async function publishPersonalOpportunityAction(formData: FormData) {
  const access = await requireSelfServiceAccess();
  const opportunityId = idSchema.safeParse(formData.get("opportunityId"));
  if (!opportunityId.success) redirect("/workspace?error=Invalid+record");
  try {
    await publishSelfServiceOpportunity({
      workspaceId: access.workspaceId, subjectId: access.principal.subject,
      opportunityId: opportunityId.data,
      includeSummary: formData.get("includeSummary") === "yes",
      includeLocality: formData.get("includeLocality") === "yes",
      includePropertyType: formData.get("includePropertyType") === "yes",
    });
  } catch { redirect("/workspace?error=The+public+profile+could+not+be+updated"); }
  redirect("/workspace?notice=Public+profile+published");
}

export async function withdrawPersonalOpportunityAction(formData: FormData) {
  const access = await requireSelfServiceAccess();
  const opportunityId = idSchema.safeParse(formData.get("opportunityId"));
  if (!opportunityId.success) redirect("/workspace?error=Invalid+record");
  try {
    await withdrawSelfServiceOpportunity({ workspaceId: access.workspaceId, subjectId: access.principal.subject, opportunityId: opportunityId.data });
  } catch { redirect("/workspace?error=The+public+profile+could+not+be+withdrawn"); }
  redirect("/workspace?notice=Public+access+withdrawn");
}

async function requireSelfServiceAccess() {
  const access = await authorizeOpportunityPage(["admin"]);
  if (!access.ok || access.principal.accessClass !== "lof_self_service") redirect("/workspace?access=denied");
  return access;
}
