export const DIRECTORY_ITEMS = [
  {
    title: "Search and filter employee records",
    body: "Find employees using available search, filter and sorting options.",
  },
  {
    title: "Review employee information",
    body: "Access an employee’s personal and employment information through their individual record.",
  },
  {
    title: "Keep draft hires visible",
    body: "Maintain visibility of employee records that are still in the onboarding process.",
  },
  {
    title: "Keep track of employee documents",
    body: "Organize supporting employee documentation and keep document-expiry information visible.",
  },
];

export const ONBOARDING_STEPS = [
  {
    number: "01",
    title: "Personal information",
    body: "Record the employee’s personal details and relevant identification information.",
  },
  {
    number: "02",
    title: "Work location and worker type",
    body: "Establish where the employee works and the type of employment or work arrangement.",
  },
  {
    number: "03",
    title: "Job role",
    body: "Record the employee’s job information and relevant organizational position.",
  },
  {
    number: "04",
    title: "Compensation",
    body: "Establish the compensation information associated with the employee.",
  },
];

export const PERSONAL_ITEMS = [
  "Personal particulars.",
  "Identification information.",
  "Contact details.",
  "Addresses.",
  "Dependents.",
  "Bank account details.",
  "Digital wallet details.",
];

export const EMPLOYMENT_ITEMS = [
  "Employee assignment.",
  "Job details.",
  "Work engagements.",
  "Managers.",
  "Reporting units.",
  "Organizational structures.",
];

export const FLEXIBLE_RECORD_ITEMS = [
  {
    title: "Document types",
    body: "Configure the document types used by the organization to organize supporting employee documents.",
  },
  {
    title: "Data-holder types",
    body: "Define additional typed employee records. Each data-holder type can have its own set of columns, allowing the organization to structure information according to the type of record being maintained.",
  },
  {
    title: "Job roles and titles",
    body: "Maintain the job roles and titles available for employee employment records.",
  },
  {
    title: "Business-specific field rules",
    body: "Configure field rules for the organization, including how particular employee fields are presented and what information they require.",
  },
  {
    title: "Field-level permissions",
    body: "Access to an employee record does not automatically mean access to every section. For example, a user may have permission to access People while remaining restricted from sensitive information such as employee bank details.",
  },
];

export const CATALOGUE_ITEMS = [
  {
    title: "Pay elements",
    body: "Maintain the earnings and deductions used by the organization’s payroll structure. Pay elements can also be imported through Excel.",
  },
  {
    title: "Formulas",
    body: "Maintain formulas and their component lines. Compensation configuration can map formulas to pay elements using a token-based builder.",
  },
  {
    title: "Leave policies",
    body: "Define leave entitlement, how balances increase, carry-forward rules, treatment when employment terminates, payroll deductions and time off in lieu (TOIL).",
  },
  {
    title: "Loans",
    body: "Maintain loan types used by employee loan or salary-advance requests and their associated payroll recovery arrangements.",
  },
  {
    title: "Benefits",
    body: "Maintain the benefit types used by the organization.",
  },
];

export const RATE_ITEMS = [
  {
    title: "Compensation rates",
    body: "Maintain employee incentive or pay rates with rate information, effective date and until date.",
  },
  {
    title: "Rate types",
    body: "Maintain the definitions used to classify and organize different compensation rates.",
  },
  {
    title: "Company-level pay elements",
    body: "Maintain the pay elements associated with the organization alongside the reusable catalogue.",
  },
];

export const ENTRY_ITEMS = [
  {
    title: "Period navigation",
    body: "Move through compensation periods to review the information associated with each period.",
  },
  {
    title: "Compensation entries",
    body: "Organize period-by-period pay inputs for employees.",
  },
  {
    title: "Change history",
    body: "Review the changes associated with compensation entries.",
  },
  {
    title: "Import",
    body: "Bring compensation input information into the relevant entry structure through the designed import experience.",
  },
  {
    title: "Formula-driven entries",
    body: "Organize formula-driven amounts with effective dates.",
  },
];

export const FLOW_STEPS = [
  {
    number: "01",
    title: "Maintain employee records",
    body: "Organize personal, employment and supporting employee information.",
  },
  {
    number: "02",
    title: "Establish reusable payroll elements",
    body: "Define earnings, deductions, formulas, leave policies, loans and benefits.",
  },
  {
    number: "03",
    title: "Maintain compensation information",
    body: "Organize employee rates and the compensation information associated with relevant periods.",
  },
  {
    number: "04",
    title: "Prepare payroll inputs",
    body: "Bring the relevant employee and compensation information into the payroll preparation process.",
  },
  {
    number: "05",
    title: "Review payroll results",
    body: "Use the wider payroll-cycle process to examine the resulting payroll information, subject to the configured operating model.",
  },
];
