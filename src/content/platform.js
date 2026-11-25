// The three workspaces, in the order the platform page presents them.
export const WORKSPACES = [
  {
    id: "global-portal",
    number: "01",
    name: "Global Portal",
    audience: "For payroll providers",
    image: "Global Portal: client organizations, entities and Connect",
  },
  {
    id: "organization-portal",
    number: "02",
    name: "Organization Portal",
    audience: "For HR, payroll and finance teams",
    image: "Organization Portal: people, pay and payroll workspace",
  },
  {
    id: "employee-self-service",
    number: "03",
    name: "Employee Self-Service",
    audience: "For employees",
    image: "Employee Self-Service: home screen on a phone",
  },
];

export const GLOBAL_CAPABILITIES = [
  {
    title: "Manage clients and legal entities",
    body: "Create and maintain client organizations and their associated businesses. Keep business information organized, including country, region, currency, financial settings, company identity, contacts and locations.",
  },
  {
    title: "Manage users and permissions",
    body: "Organize provider personnel and client access through users, role groups and permissions. Control which businesses users can enter, which modules they can access and where individual access exceptions apply.",
  },
  {
    title: "Configure jurisdictional tax structures",
    body: "Maintain configurable tax-regime structures containing tax components, employer and employee variables, formulas, certificates, declarations, compliance obligations and local rules. These structures provide the foundation for configuring payroll around jurisdiction-specific requirements.",
  },
];

export const GLOBAL_SETTINGS = [
  "Foreign exchange rate sets and imports.",
  "Public holidays by country and region.",
  "Shared field rules and data formats.",
  "Global reports, reporting artifacts and KPIs.",
  "System, sign-in, email and SSO settings.",
];

export const ORG_CAPABILITIES = [
  {
    title: "People",
    body: "Maintain employee information and employment records. Manage personal details, contact information, job information, managers, reporting structures, dependents, documents and employment history. Support employee onboarding, changes to employee information and offboarding.",
  },
  {
    title: "Compensation",
    body: "Manage compensation rates, pay elements and the inputs that contribute to employee pay. Maintain the catalogue of earnings, deductions, formulas, leave policies, loans and benefits used by the organization.",
  },
  {
    title: "Payroll",
    body: "Organize employees into pay groups and define how payroll operations are structured. The payroll experience is designed to bring together data preparation, payroll processing, gross-to-net results, variance review, approvals, payment activities and payroll outputs.",
  },
  {
    title: "Reports and accounting",
    body: "Organize payroll information for finance and management. Configure accounting structures and general-ledger mappings, reporting segments such as cost centre, department and region, dynamic employee groups, report definitions and formats, payslip templates, and KPI definitions.",
  },
  {
    title: "Organization configuration",
    body: "Beyond everyday payroll activities, the Organization Portal provides the settings used to manage the business itself. These include business information, pay groups, data input configuration, catalogue settings, reporting structures, users and roles, shared feeds, audit history and system settings.",
  },
];

export const ESS_MODULES = [
  {
    title: "Home",
    body: "A personal overview of net pay, next payday, attendance, leave balances, recent activity, requests and items awaiting attention.",
  },
  {
    title: "My Profile",
    body: "Access personal details, contact information, employment information, dependents, documents, bank account details and digital wallet information. Employees can request changes to information that requires HR attention.",
  },
  {
    title: "Payroll",
    body: "Access payslips, earnings, deductions, year-to-date information, tax certificates and declarations.",
  },
  {
    title: "Leave",
    body: "View leave balances, submit requests, edit or cancel requests, and review team calendars and public holidays.",
  },
  {
    title: "Time and Attendance",
    body: "Clock in and out, review timesheets, record overtime and request corrections for missed attendance entries.",
  },
  {
    title: "Expenses",
    body: "Submit expense claims with receipts, select categories and follow approval and reimbursement status.",
  },
  {
    title: "Loans",
    body: "View loan or salary-advance information, repayment schedules and outstanding balances, and submit relevant requests.",
  },
  {
    title: "Documents",
    body: "Access contracts, letters and policies, upload personal documents and request documents such as salary certificates, NOCs and visa-related letters.",
  },
  {
    title: "My Requests",
    body: "Follow submitted requests and their progress through the relevant approval stages. Managers also have an approvals queue where they can review and act on requests assigned to them.",
  },
  {
    title: "Settings",
    body: "Manage language and regional preferences, notifications and personal security preferences.",
  },
];

export const CONNECT_STEPS = [
  {
    number: "01",
    title: "Start from the Global Portal",
    body: "The provider user accesses the client organization and the businesses associated with it.",
  },
  {
    number: "02",
    title: "Connect to a client business",
    body: "The user enters the Organization Portal in the context of the selected business. Access is scoped to that business and to the user’s assigned permissions.",
  },
  {
    number: "03",
    title: "Work across the organization",
    body: "The connected provider user can work with the relevant organization information, people, compensation, payroll and other permitted modules.",
  },
  {
    number: "04",
    title: "Work across multiple businesses",
    body: "When work involves several businesses, the session can hold multiple entities, with one active business at a time.",
  },
  {
    number: "05",
    title: "Return to provider operations",
    body: "The user can leave the client organization and return to the Global Portal to continue managing provider-level activities or work with another client.",
  },
];

export const PLATFORM_MODELS = [
  {
    title: "SaaS — Your organization manages payroll",
    body: "Your organization uses the Organization Portal to manage its people, compensation, payroll operations and approvals. Your own payroll team is responsible for processing.",
  },
  {
    title: "PaytoRoll Managed Services — Our team manages processing",
    body: "PaytoRoll’s payroll specialists work within the connected platform to prepare and process payroll. Your organization retains ownership of source information, payroll approval, payment authorization, funding and employer responsibilities.",
  },
  {
    title: "Bureau — Your payroll bureau manages its clients",
    body: "Your bureau uses the Global Portal to manage client organizations and connects into each client’s Organization Portal to operate their payroll. Your bureau’s team is responsible for processing. PaytoRoll supplies the platform.",
  },
];

export const ACCESS_CONTROLS = [
  {
    title: "Role-based permissions",
    body: "Create role groups that define the modules and areas available to users.",
  },
  {
    title: "Section-level access",
    body: "Permissions can be controlled within a module, so access to employee information does not automatically mean access to every sensitive employee field.",
  },
  {
    title: "Individual access overrides",
    body: "Allow or restrict specific permissions for an individual user beyond their assigned role group.",
  },
  {
    title: "Business-level scope",
    body: "Control which organizations and legal entities a user can access.",
  },
  {
    title: "Delegation",
    body: "Allow authorized users to act on behalf of another person through defined delegate or secretary access.",
  },
  {
    title: "Audit history",
    body: "Review recorded changes across modules and inspect the before-and-after information associated with an event.",
  },
];
