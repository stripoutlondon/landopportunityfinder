export const SITE_URL = "https://www.landopportunityfinder.com";

export const CATEGORY_DESCRIPTION = "Land Opportunity Finder is a property and land opportunity research platform that helps authorised users organise possible opportunities, review their sources, compare records and identify the next investigation required.";

export type SyntheticExample = { name: string; place: string; propertyType: string; situation: string; signals: string[]; evidenceGaps: string[] };
export type Audience = { slug: string; name: string; shortName: string; summary: string; problem: string; helps: string[]; research: string[]; fitFor: string[]; notFor: string[]; workflow: string[]; limitation: string; image: string; imageAlt: string; example: SyntheticExample };

const examples: Record<string, SyntheticExample> = {
  developers: { name: "Riverside Works", place: "Illustrative West Midlands district", propertyType: "Former workshop yard", situation: "A synthetic site flagged after several modest signals appeared in the same place.", signals: ["Low-intensity use observed", "Mixed-use context nearby", "Historic planning reference located"], evidenceGaps: ["Availability not established", "Title not reviewed", "No feasibility or cost plan"] },
  investors: { name: "Foundry House Cluster", place: "Illustrative city fringe", propertyType: "Commercial block", situation: "A synthetic acquisition review that makes the sources behind the summary easy to challenge.", signals: ["Public-record references collated", "Condition observations dated", "Neighbouring redevelopment noted"], evidenceGaps: ["No valuation", "Income position unknown", "No investment recommendation"] },
  agents: { name: "Northgate Trade Court", place: "Illustrative Midlands town", propertyType: "Light industrial estate", situation: "A synthetic instruction lead organised from scattered addresses, observations and public references.", signals: ["Multiple-unit layout observed", "Recent planning-reference lead", "Road access visible"], evidenceGaps: ["Current ownership not verified", "Occupational position unknown", "Client instruction not established"] },
  advisers: { name: "Pioneer Units", place: "Illustrative East of England town", propertyType: "Small industrial terrace", situation: "A synthetic adviser brief that separates visible context from work requiring inspection or appointment.", signals: ["External condition observations", "Access geometry noted", "Source chronology assembled"], evidenceGaps: ["No measured survey", "No structural opinion", "Services not tested"] },
  planning: { name: "Station Road Depot", place: "Illustrative South East town", propertyType: "Depot and yard", situation: "A synthetic planning research record used to assemble references and frame the next policy checks.", signals: ["Historic application located", "Town-centre edge context", "Neighbouring uses recorded"], evidenceGaps: ["Current policy position not assessed", "No pre-application advice", "Constraints require confirmation"] },
  assets: { name: "Canal Street Workshop", place: "Illustrative metropolitan district", propertyType: "Commercial workshop", situation: "A synthetic portfolio record showing how an underused asset can be compared with other sites.", signals: ["Low utilisation observed", "Lease event noted in owner records", "Adjacent investment recorded"], evidenceGaps: ["No options appraisal", "Occupier plans unknown", "Capital costs not assessed"] },
  landowners: { name: "Meadow Lane Store", place: "Illustrative Home Counties location", propertyType: "Warehouse and adjoining land", situation: "A synthetic owner record kept private while its future use and sharing choices are considered.", signals: ["Property description added", "General locality recorded", "Initial questions assigned"], evidenceGaps: ["No title review", "No adviser instruction", "No availability statement"] },
  authorities: { name: "Civic Quarter Edge", place: "Illustrative northern town", propertyType: "Mixed commercial parcels", situation: "A synthetic regeneration review that brings several public sources into one place for team discussion.", signals: ["Town-centre boundary proximity", "Underused frontages observed", "Public transport nearby"], evidenceGaps: ["No site assembly analysis", "No planning judgement", "No owner engagement recorded"] },
  occupiers: { name: "Relay Park Edge", place: "Illustrative outer London district", propertyType: "Industrial and service land", situation: "A synthetic multi-site review comparing an underused location with the needs of the wider estate.", signals: ["Low operating intensity observed", "Service-road access recorded", "Alternative-use context nearby"], evidenceGaps: ["Operational requirements unknown", "Rights not reviewed", "Relocation case not assessed"] },
};

export const audiences: Audience[] = [
  {
    slug: "property-developers", name: "Property developers", shortName: "Developers",
    summary: "Find possible sites, understand why they were flagged and decide where to spend development time next.",
    problem: "Site research often arrives as a promising address with scattered planning links, observations and assumptions. Development teams need a practical way to see the opportunity case and its unanswered questions together.",
    helps: ["Build a useful first site record", "Compare possible sites on the same basis", "Turn missing information into a next-check list"],
    research: ["Current use and surrounding context", "Planning-history leads and source dates", "Access, constraints and ownership questions"],
    fitFor: ["Site-finding reviews", "Acquisition meetings", "Pre-feasibility handover"], notFor: ["Planning certainty", "Residual appraisal", "Confirmation that land is for sale"],
    workflow: ["Save the possible site", "Review the sources", "Compare it with alternatives", "Commission the next check"], limitation: "LOF helps organise early research. Ownership, availability, consent, viability and deliverability still require the appropriate checks.",
    image: "/images/audiences/developers.png", imageAlt: "Illustrative development professional reviewing an underused UK commercial site", example: examples.developers,
  },
  {
    slug: "property-investors-acquisition-teams", name: "Property investors and acquisition teams", shortName: "Investors & acquisition",
    summary: "Review where an opportunity summary came from before it enters an acquisition or investment process.",
    problem: "A concise opportunity note can hide old sources, assumptions and missing property information. Acquisition teams need to challenge the basis of a record without rebuilding the research from scratch.",
    helps: ["See the source behind each useful signal", "Compare evidence coverage across records", "Identify diligence questions earlier"], research: ["Source dates and provenance", "Property, planning and company context", "Open questions and reviewer notes"],
    fitFor: ["Initial screening", "Acquisition pipeline review", "Diligence scoping"], notFor: ["Investment advice", "A valuation or credit decision", "Forecasting returns"],
    workflow: ["Open the opportunity", "Challenge its sources", "Compare alternatives", "Set the diligence brief"], limitation: "LOF does not provide financial advice, valuations, forecasts, credit assessments or assurances of return.",
    image: "/images/audiences/investors-funders.png", imageAlt: "Illustrative acquisition team reviewing property photographs and a parcel diagram", example: examples.investors,
  },
  {
    slug: "land-development-agents", name: "Land and development agents", shortName: "Land & development agents",
    summary: "Move from an initial lead to a well-organised opportunity brief that colleagues and clients can review.",
    problem: "Agents regularly assemble leads from local knowledge, site observations, planning references and conversations. The hard part is keeping that work comparable and clear about what still needs confirming.",
    helps: ["Organise leads consistently", "Keep observations linked to their source", "Prepare a clear research handover"], research: ["Site and location context", "Planning and land-use references", "Ownership, occupation and instruction questions"],
    fitFor: ["Lead qualification", "Client research preparation", "Opportunity comparison"], notFor: ["Proof of instruction", "Title advice", "A marketing particulars system"],
    workflow: ["Save the lead", "Add supporting sources", "Compare it with other sites", "Prepare the client conversation"], limitation: "An organised lead is not confirmation of ownership, availability, authority to market or a transaction route.",
    image: "/images/audiences/property-professionals.png", imageAlt: "Illustrative land agent reviewing plans with a UK commercial district beyond", example: examples.agents,
  },
  {
    slug: "commercial-property-advisers", name: "Commercial property advisers", shortName: "Commercial advisers",
    summary: "Start specialist work with a readable brief, source links and the questions that remain open.",
    problem: "Advisers are often given early briefs that mix client assumptions, observations and public data. A clearer starting record saves time and reduces ambiguity.",
    helps: ["Separate sourced information from assumptions", "Spot missing inputs before work begins", "Return findings to one shared record"], research: ["Property and source chronology", "Physical-context observations", "Questions assigned to each adviser"],
    fitFor: ["Scoping advice", "Team mobilisation", "Early property review"], notFor: ["Certification", "Another discipline's opinion", "A substitute for commissioned surveys"],
    workflow: ["Receive the opportunity brief", "Check the supporting sources", "Record specialist questions", "Return the next findings"], limitation: "LOF can improve the brief but cannot verify specialist conclusions or replace formal appointments.",
    image: "/images/audiences/advisors-consultants.png", imageAlt: "Illustrative commercial property adviser inspecting a light-industrial building", example: examples.advisers,
  },
  {
    slug: "planning-consultants", name: "Planning consultants", shortName: "Planning consultants",
    summary: "Bring planning references, site context and early questions together before formal planning advice begins.",
    problem: "A possible site may have several historic applications, policy references and neighbouring changes, but none of that alone establishes its planning prospects.",
    helps: ["Collect planning references in one place", "Show source and review dates", "Frame the next policy or constraints check"], research: ["Application-history leads", "Policy and land-use context", "Known constraints and missing documents"],
    fitFor: ["Early planning research", "Site comparison", "Pre-application preparation"], notFor: ["A planning opinion", "Policy compliance", "A prediction of consent"],
    workflow: ["Review the possible site", "Open the source references", "Record the relevant planning questions", "Prepare formal advice"], limitation: "Planning status, policy interpretation and prospects require current source checks and professional advice.",
    image: "/images/audiences/councils-public-sector.png", imageAlt: "Illustrative planning team reviewing an urban area", example: examples.planning,
  },
  {
    slug: "asset-managers-portfolio-owners", name: "Asset managers and portfolio owners", shortName: "Asset managers",
    summary: "Compare underused assets and future options across a portfolio without losing the source behind each observation.",
    problem: "Portfolio teams may know that several properties deserve attention but lack one view of why, what has been checked and which conversation should happen next.",
    helps: ["Create comparable property records", "Shortlist assets for deeper review", "Keep next actions visible"], research: ["Current use and lease events", "Planning and local-market context", "Operational and capital questions"],
    fitFor: ["Portfolio triage", "Asset-strategy meetings", "Adviser briefing"], notFor: ["An asset valuation", "A lease interpretation", "A business case"],
    workflow: ["Add the asset", "Review available information", "Compare portfolio records", "Assign the next appraisal"], limitation: "A shortlist supports attention and investigation; it does not determine asset strategy or value.",
    image: "/images/audiences/lenders-insurers.png", imageAlt: "Illustrative asset manager reviewing a commercial property exterior", example: examples.assets,
  },
  {
    slug: "landowners-underused-property", name: "Landowners with underused property", shortName: "Landowners",
    summary: "Explore a property's possibilities privately, then choose whether a small opportunity profile should be shared.",
    problem: "Owners may want to understand an underused property before speaking to advisers or inviting enquiries, without publishing private notes, contacts or investigations.",
    helps: ["Start with one private property record", "Organise questions for an adviser", "Choose exactly what to share later"], research: ["Basic property description", "Public planning and location context", "Owner questions and source links"],
    fitFor: ["Private property review", "Adviser preparation", "Limited opportunity sharing"], notFor: ["Proof of title", "A marketing instruction", "Legal disclosure or a data room"],
    workflow: ["Create the record privately", "Review the available information", "Ask for specialist input", "Share only selected fields if useful"], limitation: "A shared opportunity profile does not prove title, authority to transact, availability or completeness.",
    image: "/images/audiences/landowners.png", imageAlt: "Illustrative landowner reviewing an underused commercial estate", example: examples.landowners,
  },
  {
    slug: "local-authorities-regeneration", name: "Local authorities and regeneration teams", shortName: "Local authorities",
    summary: "Organise place-based site research for regeneration and estates discussions while keeping formal decisions separate.",
    problem: "Regeneration and estates teams may review many sites across several public sources. They need a practical research view that does not turn early signals into policy conclusions.",
    helps: ["Organise possible sites by place", "Compare source coverage and open questions", "Prepare cross-team investigation"], research: ["Planning and brownfield references", "Land-use and infrastructure context", "Constraints, source dates and ownership questions"],
    fitFor: ["Regeneration scoping", "Estates review", "Cross-team research coordination"], notFor: ["A planning decision", "A compulsory-purchase assessment", "Public consultation evidence"],
    workflow: ["Define the review area", "Save possible sites", "Compare the records", "Take selected sites through normal governance"], limitation: "LOF does not determine planning status, ownership, policy compliance or deliverability and is not a statutory record.",
    image: "/images/audiences/housing-providers.png", imageAlt: "Illustrative regeneration professionals reviewing an urban infill context", example: examples.authorities,
  },
  {
    slug: "multi-site-occupiers", name: "Multi-site occupiers reviewing surplus or underused sites", shortName: "Multi-site occupiers",
    summary: "Compare underused locations and prepare the property, operational and adviser questions needed for the next review.",
    problem: "An estate can contain locations that appear surplus, inefficient or capable of another use, but operational needs and property rights may still be unclear.",
    helps: ["Keep estate observations in one format", "Compare sites before commissioning work", "Prepare property and operational handovers"], research: ["Current use and operating context", "Access, neighbouring uses and planning leads", "Rights, relocation and disposal questions"],
    fitFor: ["Estate rationalisation research", "Surplus-site review", "Adviser briefing"], notFor: ["A declaration that a site is surplus", "A disposal instruction", "Operational or engineering approval"],
    workflow: ["Save the location", "Add operational and public information", "Compare estate records", "Refer the shortlist for formal review"], limitation: "LOF does not decide whether a site is operationally surplus, available, suitable for disposal or capable of redevelopment.",
    image: "/images/audiences/utilities-infrastructure.png", imageAlt: "Illustrative multi-site industrial estate beside utility infrastructure", example: examples.occupiers,
  },
];

export type UseCase = { slug: string; title: string; summary: string; question: string; steps: string[]; outputs: string[]; boundaries: string[]; audienceSlugs: string[]; image: string; imageAlt: string; example: SyntheticExample };
export const useCases: UseCase[] = [
  { slug: "find-underused-commercial-property", title: "Find underused commercial property", summary: "Bring observable signs of underuse into a private review queue without claiming that a property is vacant, available or suitable.", question: "Which places may deserve a closer look?", steps: ["Define the area and property pattern", "Add public sources and dated observations", "Compare confidence and missing information", "Refer selected records for ownership, occupation and feasibility checks"], outputs: ["Possible opportunity record", "Source list", "Open questions", "Suggested next investigation"], boundaries: ["Underuse is an observation, not availability", "Ownership and title require checking", "Development appraisal remains separate"], audienceSlugs: ["property-developers", "land-development-agents", "local-authorities-regeneration"], image: "/images/audiences/developers.png", imageAlt: "Illustrative underused UK commercial site", example: examples.developers },
  { slug: "review-opportunity-evidence", title: "Review opportunity evidence", summary: "See what supports an early opportunity record, when each source was reviewed and what remains uncertain.", question: "What supports this record, and what is still only an assumption?", steps: ["Open the opportunity", "Inspect source links and dates", "Separate observations from interpretation", "Record conflicts and missing checks"], outputs: ["Evidence coverage view", "Conflict notes", "Source chronology", "Review decision"], boundaries: ["A source can still be wrong or stale", "Missing documents remain visible", "Specialist evidence is commissioned separately"], audienceSlugs: ["commercial-property-advisers", "planning-consultants", "property-investors-acquisition-teams"], image: "/images/audiences/property-professionals.png", imageAlt: "Illustrative property evidence review", example: examples.agents },
  { slug: "compare-shortlist-possible-sites", title: "Compare and shortlist possible sites", summary: "Put possible opportunities side by side so a team can focus on the sites with the clearest case for further work.", question: "Which records deserve the next round of time and cost?", steps: ["Choose the comparison criteria", "Review sources and confidence together", "Mark missing decision-critical information", "Create a shortlist with reasons"], outputs: ["Side-by-side comparison", "Shortlist", "Reasons for selection", "Next-check list"], boundaries: ["A shortlist is not a recommendation", "Uneven source coverage stays visible", "Accountable reviewers make the decision"], audienceSlugs: ["property-developers", "property-investors-acquisition-teams", "asset-managers-portfolio-owners"], image: "/images/audiences/investors-funders.png", imageAlt: "Illustrative comparison of property opportunities", example: examples.investors },
  { slug: "prepare-specialist-handover", title: "Prepare a specialist handover", summary: "Give the next adviser a concise opportunity brief with relevant sources, context and unanswered questions.", question: "Can the next professional quickly understand what is known and what they need to check?", steps: ["Select the relevant record information", "Include source links and dates", "State the decision question", "Assign the next investigation"], outputs: ["Readable brief", "Source references", "Open-question list", "Named next step"], boundaries: ["The receiving adviser checks the source material", "Private information is shared deliberately", "The brief does not replace an appointment"], audienceSlugs: ["commercial-property-advisers", "planning-consultants", "land-development-agents"], image: "/images/audiences/advisors-consultants.png", imageAlt: "Illustrative specialist property inspection", example: examples.advisers },
  { slug: "share-limited-opportunity-profile", title: "Share a limited opportunity profile", summary: "Choose a small set of fields from a private record to share, and remove public access whenever needed.", question: "What, if anything, should be visible outside the workspace?", steps: ["Create the record privately", "Select the permitted public fields", "Review the shared view", "Publish or withdraw deliberately"], outputs: ["Public headline", "Optional summary", "Optional general locality", "Optional property type"], boundaries: ["Private notes and evidence never appear", "Contacts and ownership research stay private", "Withdrawal removes anonymous access"], audienceSlugs: ["landowners-underused-property", "local-authorities-regeneration", "asset-managers-portfolio-owners"], image: "/images/audiences/landowners.png", imageAlt: "Illustrative landowner considering a limited property profile", example: examples.landowners },
  { slug: "build-auditable-research-record", title: "Build an auditable research record", summary: "Preserve what was reviewed, when it was reviewed and where each useful signal came from.", question: "Could another authorised reviewer understand the basis and limits of the work?", steps: ["Record the source and review date", "Use neutral language for observations", "Keep uncertainty and conflict", "Add later findings without losing history"], outputs: ["Source-attributed record", "Review chronology", "Uncertainty notes", "Activity history"], boundaries: ["An audit trail does not validate the source", "OAuth tokens are not recorded", "Private information remains workspace-bound"], audienceSlugs: ["commercial-property-advisers", "local-authorities-regeneration", "multi-site-occupiers"], image: "/images/audiences/councils-public-sector.png", imageAlt: "Illustrative place-research record review", example: examples.authorities },
];

export function findAudience(slug: string) { return audiences.find((audience) => audience.slug === slug); }
export function findUseCase(slug: string) { return useCases.find((useCase) => useCase.slug === slug); }
