export const MODEL_OVERVIEW = [
  {
    number: "01",
    title: "SaaS — Customer-managed payroll",
    headline: "Your team operates payroll.",
    body: "Your organization subscribes to PaytoRoll and uses its own payroll team to prepare, process, review and manage payroll. PaytoRoll provides the platform and its configuration, user access, operational structure and reporting capabilities.",
    responsibility: "Your organization.",
    suited:
      "Organizations with their own payroll and finance teams.",
    href: "#saas",
  },
  {
    number: "02",
    title: "PaytoRoll Managed Services",
    headline: "Our payroll team handles processing.",
    body: "Your organization uses PaytoRoll’s platform and engages PaytoRoll’s payroll specialists to manage payroll processing. Our team prepares inputs, handles calculations, reviews outputs and coordinates payroll deliverables. Your organization retains payroll approval, payment authorization and employer responsibilities.",
    responsibility: "PaytoRoll’s payroll team.",
    suited:
      "Organizations that want to outsource payroll processing while retaining control over important approvals.",
    href: "#managed-services",
  },
  {
    number: "03",
    title: "Bureau — Provider-managed payroll",
    headline: "Your payroll bureau operates for its clients.",
    body: "A payroll bureau subscribes to PaytoRoll and uses the platform to manage payroll operations for its own client organizations. The bureau’s employees manage client payroll processing, while client-side approval responsibilities can be assigned separately.",
    responsibility: "The payroll bureau.",
    suited:
      "Payroll bureaus, payroll outsourcing providers and businesses delivering payroll services to multiple clients.",
    href: "#bureau",
  },
];

export const SAAS_TEAM_MANAGES = [
  "Employee information, employment records and compensation.",
  "Payroll data preparation and inputs.",
  "Payroll processing and gross-to-net calculations, according to the configured payroll setup.",
  "Payroll reviews and variance checks.",
  "Payroll reporting and outputs.",
  "Payment approvals and disbursement arrangements.",
  "Statutory reporting and filing activities.",
];

export const MANAGED_HANDLES = [
  {
    title: "1. Payroll preparation",
    body: "Collect and organize the payroll inputs supplied by your organization, validate information and resolve processing issues.",
  },
  {
    title: "2. Payroll calculations",
    body: "Prepare gross-to-net calculations using the configured regime rules, including applicable tax and statutory deductions.",
  },
  {
    title: "3. Processing review",
    body: "Review payroll outputs, check variances, examine internal controls and prepare results for customer approval.",
  },
  {
    title: "4. Payroll outputs",
    body: "Prepare payroll journals, registers, reports, payslips, certificates and other applicable payroll documents.",
  },
  {
    title: "5. Filing coordination",
    body: "Prepare statutory reports and remittance forms, manage filing activities and track submission status and due dates.",
  },
  {
    title: "6. Payment processing",
    body: "Prepare payment files and coordinate disbursement. Once your authorized representative approves the payment instructions, the disbursement process can proceed through the applicable banking arrangement.",
  },
];

export const MANAGED_RETAINS = [
  "Supplying accurate employee and compensation information.",
  "Approving payroll results through its designated Payroll Approval Manager.",
  "Authorizing payment instructions through its designated Payment Approval Manager.",
  "Providing the funding and bank mandate for salary disbursement.",
  "Retaining employer and legal-entity responsibilities.",
];

export const MANAGED_TEAM = [
  {
    title: "Payroll Associates",
    body: "Prepare inputs, resolve data issues and support payroll runs.",
  },
  {
    title: "Processing Approvers",
    body: "Review processing outputs and authorize the internal handoff for customer approval.",
  },
  {
    title: "Client Payroll Approvers",
    body: "Review and approve payroll results.",
  },
  {
    title: "Client Payment Approvers",
    body: "Authorize payment files and instructions.",
  },
  {
    title: "Optional In-Country Tax Partner",
    body: "Support local tax and filing activities where required.",
  },
];

export const BUREAU_CAPABILITIES = [
  {
    title: "Manage your client portfolio",
    body: "Maintain client organizations and their legal entities through the Global Portal.",
  },
  {
    title: "Work inside each client’s organization",
    body: "Use Connect to enter the relevant Organization Portal and manage the client’s permitted payroll and business activities.",
  },
  {
    title: "Assign your own processing team",
    body: "Bureau payroll associates can prepare client inputs and support processing. Bureau processing approvers can review results and manage the handoff to the client approval team.",
  },
  {
    title: "Coordinate local partners",
    body: "Where required, attach an in-country tax partner to the relevant pay group for local tax and filing support.",
  },
  {
    title: "Keep client approvals distinct",
    body: "Define the client’s Payroll Approval Managers and Payment Approval Managers separately from your bureau’s processing team.",
  },
];

export const RESPONSIBILITY_AREAS = [
  {
    title: "Payroll processing",
    body: "The assigned processing team prepares inputs, handles calculations, reviews payroll output and completes its internal processing responsibilities.",
  },
  {
    title: "Payroll approval",
    body: "The customer’s designated Payroll Approval Manager reviews and approves the payroll results before payment authorization.",
  },
  {
    title: "Payment approval",
    body: "The customer’s designated Payment Approval Manager authorizes the payment file or payment instructions, subject to the relevant bank controls.",
  },
  {
    title: "Payment disbursement",
    body: "Following authorization, the approved payment instructions can proceed through the applicable banking arrangement.",
  },
];

export const PAYMENT_PROCESS = [
  {
    number: "1",
    title: "Prepare",
    body: "Payroll payment files are generated.",
  },
  {
    number: "2",
    title: "Validate",
    body: "Files are checked for missing information, data issues, security scan status and file integrity.",
  },
  {
    number: "3",
    title: "Authorize",
    body: "The customer’s Payment Approval Manager authorizes the payment instructions.",
  },
  {
    number: "4",
    title: "Submit",
    body: "Approved instructions are submitted through the applicable bank arrangement, including bank API connectivity where configured.",
  },
  {
    number: "5",
    title: "Monitor",
    body: "The bank response and payment status are tracked.",
  },
  {
    number: "6",
    title: "Close",
    body: "The payment activity is completed as part of the payroll cycle.",
  },
];

export const PAY_GROUP_CONTROLS = [
  {
    title: "Services team",
    body: "Identify the people and organizations responsible for processing, local tax support and client approvals.",
  },
  {
    title: "Process",
    body: "Define which payroll-cycle stages apply, who owns each stage and which activities need to be completed.",
  },
  {
    title: "Calendar",
    body: "Organize regular, off-cycle and bonus payroll cycles, with relevant task due dates.",
  },
  {
    title: "Data checks",
    body: "Define logical checks and variance rules to identify information that needs attention during data preparation and payroll processing.",
  },
  {
    title: "Vendors",
    body: "Maintain the list of local vendors and their representatives for optional in-country partner assignments.",
  },
];

export const LIFECYCLE_STAGES = [
  "Pre-payroll activities",
  "Data preparation",
  "Payroll approval",
  "Payroll reporting",
  "Payment approval",
  "Payment disbursement",
  "Payslip distribution",
  "Other documents",
  "Post-payroll reporting",
  "Statutory filing",
];
