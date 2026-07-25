import { z } from "zod";

export const pilotRequestSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid work email").max(254),
  company: z.string().trim().min(2, "Enter your company name").max(160),
  role: z.string().trim().min(2, "Enter your role").max(120),
  teamSize: z.enum(["1", "2-5", "6-20", "21+"]),
  acquisitionFocus: z.enum([
    "residential-development",
    "commercial-property",
    "strategic-land",
    "mixed-portfolio",
    "professional-advisory",
  ]),
  targetAreas: z.string().trim().min(2, "Tell us where you acquire").max(300),
  monthlyReviews: z.enum(["1-5", "6-20", "21-50", "51+"]),
  objective: z.string().trim().min(20, "Tell us briefly what you want to find").max(1_500),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Confirm that we may contact you about the pilot" }),
  }),
  website: z.string().trim().max(0).optional().default(""),
});

export type PilotRequest = z.output<typeof pilotRequestSchema>;

export function toPilotRequestRow(input: PilotRequest) {
  return {
    contact_name: input.name,
    work_email: input.email.toLowerCase(),
    company_name: input.company,
    role_title: input.role,
    team_size: input.teamSize,
    acquisition_focus: input.acquisitionFocus,
    target_areas: input.targetAreas,
    monthly_opportunities_reviewed: input.monthlyReviews,
    pilot_objective: input.objective,
    consent_to_contact: input.consent,
    source: "atlas-founding-pilot-page",
    status: "new",
  };
}
