export const REGIME_CONTENTS = [
  "Employer and business information.",
  "Tax components.",
  "Entity and employee variables.",
  "Formula lines.",
  "Rate-table structures.",
  "Certificates.",
  "Employee and employer declarations.",
  "Compliance obligations and filing periods.",
  "Statutory leave.",
  "Local and regional rules.",
];

export const COMPONENT_TYPES = [
  "Income tax.",
  "Social insurance.",
  "Pension.",
  "Other jurisdiction-specific statutory deductions or contributions.",
];

export const COMPONENT_STRUCTURE = [
  {
    title: "Component details",
    body: "Keep the information associated with each component organized separately.",
  },
  {
    title: "Entity variables",
    body: "Maintain variables associated with the employer or legal entity.",
  },
  {
    title: "Employee variables",
    body: "Maintain variables associated with individual employees.",
  },
  {
    title: "Formula lines",
    body: "Associate formula lines with the relevant component to represent its calculation structure.",
  },
  {
    title: "Reusable components",
    body: "Tax components can be cloned as a starting point for creating or maintaining similar component structures.",
  },
];

export const VARIABLE_ITEMS = [
  {
    title: "Employer and entity variables",
    body: "Represent information associated with the business or legal entity.",
  },
  {
    title: "Employee variables",
    body: "Represent information associated with individual employees and their relevant payroll circumstances.",
  },
  {
    title: "Formula lines",
    body: "Organize the formula lines associated with a tax component or local rule.",
  },
  {
    title: "Component-specific structures",
    body: "Keep variables and formula lines connected to the relevant tax component instead of treating every calculation as an isolated configuration.",
  },
];

export const RATE_TABLE_TYPES = [
  "Insurance rates and thresholds.",
  "Tax slabs.",
  "Bandwidth.",
  "Income-tax rates.",
  "Pension thresholds.",
  "Statutory sick pay rates.",
  "Car percentages.",
];

export const CERTIFICATE_ITEMS = [
  {
    title: "Certificates",
    body: "Organize certificate structures, including year-end certificates, leaver certificates, relevant periods and associated variables.",
  },
  {
    title: "Employee declarations",
    body: "Maintain the declaration structures associated with employee information and applicable jurisdictional requirements.",
  },
  {
    title: "Employer declarations",
    body: "Represent employer declarations associated with the configured regime.",
  },
];

export const COMPLIANCE_CALENDAR_ITEMS = [
  {
    title: "Filing obligations",
    body: "Represent the relevant statutory, tax, pension, levy or other compliance requirements.",
  },
  {
    title: "Due periods",
    body: "Associate the relevant obligations with their filing periods.",
  },
  {
    title: "Employer-specific information",
    body: "Maintain the information required by the employer for the configured compliance obligations.",
  },
];

export const LOCAL_RULE_ITEMS = [
  {
    title: "Statutory leave",
    body: "Represent statutory leave types such as maternity leave and sick leave. Each statutory leave type can contain relevant variables and formula lines.",
  },
  {
    title: "Local and regional rules",
    body: "Maintain additional regional rules associated with the jurisdiction. These rules can also have their own variables and formula lines.",
  },
];

export const REGIME_TO_PAYROLL = [
  "Business details.",
  "Taxes and tax components.",
  "Certificate information.",
  "Declarations.",
  "Compliance obligations.",
];

export const FILING_OUTPUTS = [
  {
    title: "Filing obligations",
    body: "The designed payroll-cycle compliance area includes categories such as statutory filings, pension filings, levy filings and tax filings.",
  },
  {
    title: "Filing information",
    body: "Organize relevant details associated with each obligation: due date, filed date, filing status, relevant office and reporting period.",
  },
  {
    title: "Statutory reports and remittance forms",
    body: "Prepare the relevant reports and remittance forms as part of the statutory filing stage.",
  },
  {
    title: "Certificates",
    body: "Maintain visibility of issued certificates, including generated and published counts and individual employee documents.",
  },
  {
    title: "Declarations",
    body: "Access declarations through their dedicated area in the payroll-cycle compliance experience.",
  },
  {
    title: "Submission tracking",
    body: "Organize filing activities and track their submission status within the payroll operation.",
  },
];

export const EXAMPLE_JURISDICTIONS = [
  "United Kingdom.",
  "Ireland.",
  "Germany.",
  "United Arab Emirates.",
  "Saudi Arabia.",
  "Malaysia.",
];
