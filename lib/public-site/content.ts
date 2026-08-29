export const SITE_URL = "https://www.landopportunityfinder.com";

export type SyntheticExample = {
  name: string;
  place: string;
  propertyType: string;
  situation: string;
  signals: string[];
  evidenceGaps: string[];
};

export type Audience = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  problem: string;
  helps: string[];
  research: string[];
  fitFor: string[];
  notFor: string[];
  workflow: string[];
  limitation: string;
  image: string;
  imageAlt: string;
  example: SyntheticExample;
};

export const audiences: Audience[] = [
  {
    slug: "property-professionals",
    name: "Property professionals",
    shortName: "Property teams",
    summary: "Bring fragmented early-stage property signals into a consistent evidence review before committing specialist time.",
    problem: "Surveyors, agents, researchers and asset teams often begin with scattered addresses, portal notes, spreadsheets and source links. That makes it difficult to see what is known, what conflicts and what still needs checking.",
    helps: ["Create a consistent first-pass record", "Keep source and observation separate", "Compare opportunities without hiding uncertainty"],
    research: ["Site and address context", "Planning and public-record signals", "Corporate and ownership leads", "Constraints and unanswered questions"],
    fitFor: ["Early opportunity triage", "Research handover", "Portfolio review meetings"],
    notFor: ["A valuation", "A title opinion", "A substitute for inspection or professional advice"],
    workflow: ["Add a candidate", "Review source-attributed signals", "Record evidence gaps", "Decide the next investigation"],
    limitation: "A coherent record can improve the start of an investigation, but it cannot make incomplete source data complete or resolve conflicting evidence by itself.",
    image: "/images/audiences/property-professionals.png",
    imageAlt: "Illustrative property analyst reviewing plans with a UK commercial district beyond",
    example: {
      name: "Northgate Trade Court",
      place: "Illustrative Midlands town",
      propertyType: "Light industrial estate",
      situation: "A synthetic candidate assembled to show how disparate initial observations can be held together without presenting the site as available.",
      signals: ["Multiple unit configuration observed", "Recent planning-reference lead", "Access arrangement needs review"],
      evidenceGaps: ["Current ownership not verified", "Occupational position unknown", "No viability assessment"],
    },
  },
  {
    slug: "councils-public-sector",
    name: "Councils and public-sector place teams",
    shortName: "Councils",
    summary: "Structure place-based property research without turning indicative signals into policy conclusions or planning claims.",
    problem: "Regeneration, estates and economic-development teams may need to review many sites while maintaining a clear distinction between public evidence, internal investigation and formal statutory processes.",
    helps: ["Organise candidate-site context", "Track gaps across a place-based review", "Create a careful handover for further investigation"],
    research: ["Public planning references", "Brownfield and land-use context", "Infrastructure proximity", "Known constraints and source dates"],
    fitFor: ["Regeneration scoping", "Estates review", "Cross-team research coordination"],
    notFor: ["A planning decision", "A compulsory-purchase assessment", "Public consultation evidence"],
    workflow: ["Define a review area", "Collect source-attributed candidates", "Compare evidence coverage", "Escalate selected records through normal governance"],
    limitation: "LOF does not determine planning status, policy compliance, ownership or deliverability, and should not be represented as a statutory or consultation record.",
    image: "/images/audiences/councils-public-sector.png",
    imageAlt: "Illustrative public-sector place team reviewing an urban regeneration area",
    example: {
      name: "Civic Quarter Edge",
      place: "Illustrative northern town",
      propertyType: "Mixed commercial parcels",
      situation: "A synthetic area review showing how public place signals and unresolved questions can be presented side by side.",
      signals: ["Town-centre boundary proximity", "Several underused frontages observed", "Public transport nearby"],
      evidenceGaps: ["No site assembly analysis", "No planning judgement", "No owner engagement recorded"],
    },
  },
  {
    slug: "utilities-infrastructure",
    name: "Utilities and infrastructure teams",
    shortName: "Utilities",
    summary: "Connect property context with infrastructure observations while keeping capacity, rights and engineering conclusions explicitly unverified.",
    problem: "Infrastructure-led reviews can start with location clues that are useful for prioritisation but insufficient for capacity, rights, connection or engineering decisions.",
    helps: ["Record proximity observations", "Separate mapped context from confirmed capacity", "Prioritise where technical enquiries may be worthwhile"],
    research: ["Infrastructure proximity", "Access and neighbouring uses", "Environmental or planning constraints", "Source confidence and update dates"],
    fitFor: ["Initial corridor review", "Candidate-site screening", "Technical-enquiry preparation"],
    notFor: ["A capacity quotation", "A wayleave or easement opinion", "Engineering design"],
    workflow: ["Add location context", "Review infrastructure clues", "Flag rights and capacity gaps", "Refer to the relevant operator or specialist"],
    limitation: "Mapped or visible infrastructure does not prove capacity, connection feasibility, rights, safety, cost or programme.",
    image: "/images/audiences/utilities-infrastructure.png",
    imageAlt: "Illustrative UK utility infrastructure beside underused commercial land",
    example: {
      name: "Relay Park Edge",
      place: "Illustrative outer London district",
      propertyType: "Industrial land",
      situation: "A synthetic record demonstrating a proximity clue that remains subject to operator and engineering confirmation.",
      signals: ["Substation visible nearby", "Service-road access observed", "Industrial context"],
      evidenceGaps: ["Capacity unknown", "No rights review", "Connection route untested"],
    },
  },
  {
    slug: "developers",
    name: "Developers",
    shortName: "Developers",
    summary: "Triage possible sites with a transparent record of signals, sources and unresolved development questions.",
    problem: "Early development research can become overconfident when a promising address is separated from its source quality, constraints and missing evidence.",
    helps: ["Keep the opportunity thesis provisional", "Compare candidate evidence coverage", "Build a disciplined next-step list"],
    research: ["Existing use and context", "Planning-history leads", "Access and constraints", "Corporate or ownership leads"],
    fitFor: ["Site-finding review", "Acquisition research", "Pre-feasibility handover"],
    notFor: ["Planning certainty", "Residual appraisal", "A confirmation that land is for sale"],
    workflow: ["Capture the candidate", "Test the initial thesis", "Expose material gaps", "Commission the appropriate due diligence"],
    limitation: "An opportunity signal is not evidence of ownership, availability, consent, viability, funding or deliverability.",
    image: "/images/audiences/developers.png",
    imageAlt: "Illustrative development professional reviewing an underused UK commercial site",
    example: {
      name: "Riverside Works",
      place: "Illustrative West Midlands district",
      propertyType: "Former workshop yard",
      situation: "A synthetic brownfield candidate used to explain why visible underuse should lead to questions rather than conclusions.",
      signals: ["Low-intensity use observed", "Mixed-use context nearby", "Historic planning reference located"],
      evidenceGaps: ["Availability not established", "Title not reviewed", "No feasibility or cost plan"],
    },
  },
  {
    slug: "investors-funders",
    name: "Investors and funders",
    shortName: "Investors",
    summary: "Review the provenance and completeness of an early opportunity record before relying on it for an investment process.",
    problem: "An attractive summary can conceal stale sources, assumptions and missing property evidence. Initial review needs a visible audit trail and disciplined limitations.",
    helps: ["See which claims have sources", "Identify missing diligence early", "Compare records on evidence quality, not promotional language"],
    research: ["Source dates and provenance", "Property and planning signals", "Corporate-context leads", "Evidence gaps and review notes"],
    fitFor: ["Initial screening", "Diligence scoping", "Investment-committee preparation"],
    notFor: ["Investment advice", "A valuation or credit decision", "Forecasting returns"],
    workflow: ["Review the evidence projection", "Challenge unsupported claims", "Set diligence questions", "Use governed processes for any decision"],
    limitation: "LOF does not provide financial advice, valuations, forecasts, credit assessments or assurances of return.",
    image: "/images/audiences/investors-funders.png",
    imageAlt: "Illustrative due-diligence team reviewing property photographs and a parcel diagram",
    example: {
      name: "Foundry House Cluster",
      place: "Illustrative city fringe",
      propertyType: "Commercial block",
      situation: "A synthetic review showing how a concise opportunity summary should remain traceable to its supporting observations.",
      signals: ["Several public-record references collated", "Condition observations recorded", "Neighbouring redevelopment noted"],
      evidenceGaps: ["No valuation", "Income position unknown", "No investment recommendation"],
    },
  },
  {
    slug: "landowners",
    name: "Landowners and asset owners",
    shortName: "Landowners",
    summary: "Create a controlled, private starting record for a site and choose deliberately if a limited public projection is appropriate.",
    problem: "Owners may want to organise property information or invite informed enquiries without publishing private records, contacts, investigations or commercially sensitive notes.",
    helps: ["Start with a private record", "Select only permitted public fields", "Withdraw a public projection immediately"],
    research: ["Basic site description", "Public planning and context signals", "Owner-supplied notes", "Publication choices and history"],
    fitFor: ["Private evidence organisation", "Controlled public profile", "Adviser handover"],
    notFor: ["Proof of title", "A marketing instruction", "Legal disclosure or data room"],
    workflow: ["Create privately", "Review permitted fields", "Approve a bounded projection", "Withdraw when it should no longer be public"],
    limitation: "A public profile is an owner-controlled information projection, not proof of title, authority to transact, availability or completeness.",
    image: "/images/audiences/landowners.png",
    imageAlt: "Illustrative asset owner reviewing an underused commercial estate from a gate",
    example: {
      name: "Meadow Lane Store",
      place: "Illustrative Home Counties location",
      propertyType: "Warehouse and adjoining land",
      situation: "A synthetic owner record demonstrating private-by-default creation and a deliberately minimal public description.",
      signals: ["Owner-supplied property type", "General locality approved", "Public headline approved"],
      evidenceGaps: ["No title proof published", "No contact details exposed", "No availability statement"],
    },
  },
  {
    slug: "advisors-consultants",
    name: "Advisors and consultants",
    shortName: "Advisors",
    summary: "Give multidisciplinary teams a consistent evidence brief while preserving the limits of each professional discipline.",
    problem: "Consultants often receive early briefs that merge observation, client assumption and public data. That creates avoidable ambiguity at the start of specialist work.",
    helps: ["Separate evidence from instruction", "Expose missing inputs", "Create a traceable interdisciplinary handover"],
    research: ["Site and source chronology", "Planning and constraint leads", "Access and physical-context notes", "Questions assigned for specialist review"],
    fitFor: ["Scoping advice", "Team mobilisation", "Evidence-gap reporting"],
    notFor: ["A professional opinion in another discipline", "Certification", "A replacement for commissioned surveys"],
    workflow: ["Receive a bounded brief", "Check source provenance", "Record discipline-specific gaps", "Return findings through the governed project process"],
    limitation: "LOF can structure inputs but cannot confer professional status, verify specialist conclusions or replace formal appointments.",
    image: "/images/audiences/advisors-consultants.png",
    imageAlt: "Illustrative property surveyor inspecting a light-industrial building",
    example: {
      name: "Pioneer Units",
      place: "Illustrative East of England town",
      propertyType: "Small industrial terrace",
      situation: "A synthetic instruction brief that distinguishes observed building context from matters requiring commissioned surveys.",
      signals: ["External condition observations", "Access geometry noted", "Source chronology assembled"],
      evidenceGaps: ["No measured survey", "No structural opinion", "Services not tested"],
    },
  },
  {
    slug: "housing-providers",
    name: "Housing providers and regeneration partners",
    shortName: "Housing providers",
    summary: "Review possible place and land signals while keeping resident, viability, planning and delivery questions outside unsupported claims.",
    problem: "Housing and regeneration opportunities sit within complex places. A property record must not flatten community context, statutory process or delivery constraints into a simple site score.",
    helps: ["Hold neighbourhood context alongside property signals", "Record what needs community or specialist input", "Support careful early prioritisation"],
    research: ["Existing place context", "Land-use and planning leads", "Access and services observations", "Unresolved delivery questions"],
    fitFor: ["Early land review", "Regeneration scoping", "Partnership discussion preparation"],
    notFor: ["A resident-impact assessment", "Housing-need evidence", "A promise of homes or consent"],
    workflow: ["Review place context", "Document the candidate carefully", "Identify people and evidence missing", "Use formal engagement and appraisal processes"],
    limitation: "LOF does not assess housing need, resident impact, viability, allocation, planning merit or deliverable unit numbers.",
    image: "/images/audiences/housing-providers.png",
    imageAlt: "Illustrative housing professionals reviewing an urban infill context",
    example: {
      name: "Community Hall Edge",
      place: "Illustrative London borough",
      propertyType: "Neighbourhood infill context",
      situation: "A synthetic place record showing how an apparent land opportunity remains inseparable from community and statutory questions.",
      signals: ["Underused hardstanding observed", "Existing community use nearby", "Public transport context recorded"],
      evidenceGaps: ["No resident engagement", "No housing appraisal", "No planning position"],
    },
  },
  {
    slug: "lenders-insurers",
    name: "Lenders and insurers",
    shortName: "Lenders & insurers",
    summary: "Inspect the provenance and known gaps in a property record without representing it as a lending, insurance or risk conclusion.",
    problem: "Risk teams need to understand what an upstream property summary does and does not evidence before it enters a controlled underwriting or credit process.",
    helps: ["Surface source limitations", "Identify unanswered property questions", "Keep initial observations separate from governed decisions"],
    research: ["Property context and source dates", "Observed access and condition clues", "Planning or environmental leads", "Outstanding specialist evidence"],
    fitFor: ["Pre-application context", "Evidence-gap triage", "Referral preparation"],
    notFor: ["An insurance quotation", "A credit recommendation", "A risk certification or valuation"],
    workflow: ["Receive the limited record", "Check provenance", "Identify required reports", "Apply the organisation's normal decision controls"],
    limitation: "LOF does not determine insurability, security value, creditworthiness, loss probability, legal compliance or policy terms.",
    image: "/images/audiences/lenders-insurers.png",
    imageAlt: "Illustrative risk professional reviewing the exterior context of a commercial building",
    example: {
      name: "Canal Street Workshop",
      place: "Illustrative metropolitan district",
      propertyType: "Commercial workshop",
      situation: "A synthetic pre-review showing how visible context may help frame questions but cannot answer an underwriting decision.",
      signals: ["External drainage context observed", "Neighbouring uses recorded", "Roofline visible from public realm"],
      evidenceGaps: ["No condition survey", "No reinstatement assessment", "No lending or insurance decision"],
    },
  },
];

export type UseCase = {
  slug: string;
  title: string;
  summary: string;
  question: string;
  steps: string[];
  outputs: string[];
  boundaries: string[];
  audienceSlugs: string[];
  image: string;
  imageAlt: string;
  example: SyntheticExample;
};

export const useCases: UseCase[] = [
  {
    slug: "find-underused-commercial-property",
    title: "Find underused commercial property",
    summary: "Bring observable underuse signals into a review queue without presenting a property as vacant, available or suitable.",
    question: "Which places may justify a closer professional look?",
    steps: ["Define the area and property pattern", "Collect traceable public and observational signals", "Compare confidence and gaps", "Refer selected records for ownership, occupation and feasibility checks"],
    outputs: ["Candidate record", "Source list", "Evidence gaps", "Suggested next investigation"],
    boundaries: ["Underuse is an observation, not availability", "No ownership or title conclusion", "No development appraisal"],
    audienceSlugs: ["property-professionals", "developers", "councils-public-sector"],
    image: "/images/audiences/developers.png",
    imageAlt: "Illustrative underused UK commercial site",
    example: audiences[3].example,
  },
  {
    slug: "review-opportunity-evidence",
    title: "Review opportunity evidence",
    summary: "See the sources, observations and uncertainties behind an early opportunity summary.",
    question: "What supports this record, and what is still only an assumption?",
    steps: ["Open the candidate record", "Inspect source attribution and dates", "Separate evidence from interpretation", "Record contradictions and missing checks"],
    outputs: ["Evidence coverage view", "Conflict notes", "Source chronology", "Review decision"],
    boundaries: ["Source presence is not source accuracy", "Stale information remains possible", "Specialist evidence must be commissioned separately"],
    audienceSlugs: ["property-professionals", "advisors-consultants", "investors-funders"],
    image: "/images/audiences/property-professionals.png",
    imageAlt: "Illustrative property evidence review",
    example: audiences[0].example,
  },
  {
    slug: "prioritise-due-diligence",
    title: "Prioritise due diligence",
    summary: "Turn evidence gaps into a proportionate sequence of professional checks.",
    question: "Which unanswered matters should be investigated first?",
    steps: ["Identify decision-critical gaps", "Group them by discipline", "Set an order for verification", "Record outcomes without overwriting the original source trail"],
    outputs: ["Diligence question set", "Responsible discipline", "Priority order", "Traceable follow-up"],
    boundaries: ["Not a legal or technical scope of services", "No automatic risk acceptance", "Human review remains required"],
    audienceSlugs: ["developers", "investors-funders", "lenders-insurers"],
    image: "/images/audiences/investors-funders.png",
    imageAlt: "Illustrative property due-diligence discussion",
    example: audiences[4].example,
  },
  {
    slug: "prepare-specialist-handover",
    title: "Prepare a specialist handover",
    summary: "Give an adviser a bounded research brief with sources, context and unanswered questions visible.",
    question: "Can the next professional see both the useful context and its limits?",
    steps: ["Select the relevant record fields", "Include source provenance", "State the decision context", "Exclude unrelated private notes and tenant data"],
    outputs: ["Bounded brief", "Source references", "Evidence-gap list", "Clear exclusions"],
    boundaries: ["No automatic access to another system", "No hidden evidence transfer", "The receiving professional retains responsibility for their work"],
    audienceSlugs: ["advisors-consultants", "property-professionals", "utilities-infrastructure"],
    image: "/images/audiences/advisors-consultants.png",
    imageAlt: "Illustrative specialist property inspection",
    example: audiences[6].example,
  },
  {
    slug: "publish-controlled-profile",
    title: "Publish a controlled public profile",
    summary: "Choose a small approved projection from a private record and withdraw it when it should no longer be public.",
    question: "What, if anything, should be deliberately visible to anonymous visitors?",
    steps: ["Create the record privately", "Select permitted public fields", "Review the limitation statement", "Publish or withdraw deliberately"],
    outputs: ["Public headline", "Optional summary", "Optional general locality", "Optional property type"],
    boundaries: ["Private notes never appear", "Contact and ownership investigations stay private", "Withdrawal removes anonymous access"],
    audienceSlugs: ["landowners", "councils-public-sector", "housing-providers"],
    image: "/images/audiences/landowners.png",
    imageAlt: "Illustrative owner-controlled property context",
    example: audiences[5].example,
  },
  {
    slug: "build-auditable-research-record",
    title: "Build an auditable research record",
    summary: "Preserve what was reviewed, when it was reviewed and where each signal came from.",
    question: "Could another authorised reviewer understand the basis and limits of the work?",
    steps: ["Record the source and observation date", "Use neutral signal language", "Retain uncertainty and conflict", "Add later findings as a traceable review"],
    outputs: ["Source-attributed record", "Review chronology", "Uncertainty notes", "Controlled audit events"],
    boundaries: ["An audit trail does not validate the source", "No OAuth tokens are recorded", "Private evidence remains tenant-bound"],
    audienceSlugs: ["property-professionals", "councils-public-sector", "lenders-insurers"],
    image: "/images/audiences/councils-public-sector.png",
    imageAlt: "Illustrative place-research record review",
    example: audiences[1].example,
  },
];

export function findAudience(slug: string) {
  return audiences.find((audience) => audience.slug === slug);
}

export function findUseCase(slug: string) {
  return useCases.find((useCase) => useCase.slug === slug);
}
