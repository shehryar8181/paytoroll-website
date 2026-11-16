export const ACCOUNT_NODE_FIELDS = [
  "Account code.",
  "Account name.",
  "Statement type.",
  "Parent account.",
  "Display order.",
];

export const ACCOUNTING_ITEMS = [
  {
    title: "Build your general-ledger structure",
    body: "Maintain nodes containing account code, account name, statement type, parent account and display order.",
  },
  {
    title: "Organize parent and child accounts",
    body: "Structure accounts through parent-child relationships so the organization’s general-ledger hierarchy is represented clearly.",
  },
  {
    title: "Map payroll results",
    body: "Associate payroll results with the relevant accounting structure.",
  },
];

export const SEGMENT_ITEMS = [
  {
    title: "Cost centres",
    body: "Represent cost-centre structures used to organize business costs.",
  },
  {
    title: "Departments",
    body: "Group information according to the organization’s departmental structure.",
  },
  {
    title: "Regions",
    body: "Organize reporting information by regional dimensions.",
  },
  {
    title: "Segment relationships",
    body: "Each reporting segment can contain its own lines, a third-party code and a link to another reporting segment.",
  },
];

export const DYNAMIC_GROUP_USES = [
  "Pay elements.",
  "Reports.",
  "Workflows.",
];

export const DYNAMIC_GROUP_ITEMS = [
  {
    title: "Define selection rules",
    body: "Establish the rules that determine which employees belong to a group.",
  },
  {
    title: "Exclude specific employees",
    body: "Define employees who should be excluded from the selected group.",
  },
  {
    title: "Use groups across the organization",
    body: "Dynamic groups can be used to target pay elements, reports and workflows.",
  },
];

export const REPORT_DEFINITION_ITEMS = [
  {
    title: "Select fields",
    body: "Choose the fields that belong in a report.",
  },
  {
    title: "Define report labels",
    body: "Organize the names used to identify report fields.",
  },
  {
    title: "Configure formats",
    body: "Specify the relevant formatting for the report information.",
  },
  {
    title: "Set field order",
    body: "Determine how the selected fields should be arranged.",
  },
  {
    title: "Manage report availability",
    body: "Maintain the report’s active status.",
  },
];

export const CYCLE_REPORTING_ITEMS = [
  {
    title: "Payroll reporting",
    body: "Prepare standard reports and report packs associated with the payroll period.",
  },
  {
    title: "Accounting output",
    body: "Organize accounting information as part of the payroll processing and review outputs.",
  },
  {
    title: "Post-payroll reporting",
    body: "Prepare standard reports and report packs after the payroll cycle closes.",
  },
  {
    title: "Operational report catalogue",
    body: "The designed operational reporting experience includes a report catalogue organized by module, with options to generate and download reports.",
  },
  {
    title: "Report packs and schedules",
    body: "The designed reporting experience also includes report packs and a history of scheduled runs.",
  },
];

export const PROVIDER_REPORTING = [
  "Report definitions.",
  "Reporting artifacts.",
  "KPI definitions.",
];

export const FINANCE_FLOW_STEPS = [
  {
    number: "01",
    title: "Organize payroll accounts",
    body: "Maintain the general-ledger structure and relevant account relationships.",
  },
  {
    number: "02",
    title: "Define reporting dimensions",
    body: "Establish cost centres, departments, regions and other reporting segments.",
  },
  {
    number: "03",
    title: "Select employee populations",
    body: "Use dynamic groups to define which employees are relevant to a pay element, report or workflow.",
  },
  {
    number: "04",
    title: "Configure reports",
    body: "Select the required information, labels, formats and field order.",
  },
  {
    number: "05",
    title: "Define employee payroll documents",
    body: "Maintain the payslip templates associated with employee payroll outputs.",
  },
  {
    number: "06",
    title: "Establish reporting indicators",
    body: "Maintain KPI definitions for the reporting environment.",
  },
  {
    number: "07",
    title: "Connect reporting to payroll",
    body: "Use the designed payroll-cycle reporting experience to organize outputs during and after payroll processing.",
  },
];
