export const THREE_WAYS = [
  {
    number: "01",
    title: "Integrations",
    body: "Connect through a configured vendor and plugin arrangement. Integration configuration includes connection settings and an SFTP schedule for downloading and importing data.",
  },
  {
    number: "02",
    title: "Custom Excel uploads",
    body: "Use organization-specific upload templates to bring information into PaytoRoll. Upload a file, identify and parse its source, map the columns and review the information before completing the upload process.",
  },
  {
    number: "03",
    title: "Manual entry",
    body: "Enter information directly into the relevant areas of PaytoRoll when importing a file or using an integration is not the appropriate method.",
  },
];

export const INTEGRATION_ITEMS = [
  {
    title: "Vendor and plugin configuration",
    body: "Select the relevant vendor and configure the associated plugin settings.",
  },
  {
    title: "Connection setup",
    body: "Organize the connection settings associated with the selected integration.",
  },
  {
    title: "SFTP schedules",
    body: "Connection configuration includes an SFTP schedule for downloading and importing information.",
  },
  {
    title: "Workday configuration example",
    body: "Workday is a named integration option in the product’s data-input interface. The specific integration configuration and availability depend on the implemented connection and the organization’s requirements.",
  },
];

export const UPLOAD_STEPS = [
  {
    number: "01",
    title: "Upload details",
    body: "Provide the information associated with the upload and its template.",
  },
  {
    number: "02",
    title: "Source and parse",
    body: "Identify the source and parse the uploaded information for processing.",
  },
  {
    number: "03",
    title: "Map columns",
    body: "Map the columns in the source file to their corresponding PaytoRoll fields.",
  },
  {
    number: "04",
    title: "Review",
    body: "Review the mapped information before completing the upload process.",
  },
];

export const TEMPLATE_AREAS = [
  "Payroll.",
  "People.",
  "Compensation.",
  "Leaves.",
];

export const TEMPLATE_TAGS = [
  "HRIS data.",
  "Salary and allowances.",
  "One-time payments.",
  "Overtime.",
  "Benefits.",
];

export const VALIDATION_STEPS = [
  {
    number: "01",
    title: "Upload the Excel file",
    body: "Start with the spreadsheet containing the employee information to be imported.",
  },
  {
    number: "02",
    title: "Map the columns",
    body: "Match the spreadsheet columns to the relevant employee information fields.",
  },
  {
    number: "03",
    title: "Review row-level errors",
    body: "The information is presented in a staging table where individual row errors can be identified. This allows the organization to review import issues rather than treating the entire file as one undifferentiated submission.",
  },
  {
    number: "04",
    title: "Approve and commit",
    body: "Review the staged information and approve it before committing the records.",
  },
];

export const PEOPLE_IMPORT_ITEMS = [
  {
    title: "Identification details",
    body: "Employee identification information and associated records.",
  },
  {
    title: "Contact information",
    body: "Employee contact details and addresses.",
  },
  {
    title: "Dependents",
    body: "Information associated with employee family members and dependents.",
  },
  {
    title: "Bank and wallet information",
    body: "Employee bank account and digital wallet records.",
  },
  {
    title: "Authorization documents",
    body: "Supporting documents such as work permits and visas.",
  },
  {
    title: "Data-holder records",
    body: "Additional typed employee records based on the data-holder types defined by the organization.",
  },
];

export const APPROACH_ITEMS = [
  {
    title: "Use an integration",
    body: "When an organization has an external system and an appropriate configured vendor/plugin connection.",
  },
  {
    title: "Use a custom upload",
    body: "When information is prepared in spreadsheets and needs to be mapped to PaytoRoll’s data structure.",
  },
  {
    title: "Use manual entry",
    body: "When information needs to be entered directly into the relevant part of the organization.",
  },
];
