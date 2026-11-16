export const WHY_ITEMS = [
  {
    title: "Organize employees",
    body: "Define which employees belong to a payroll population.",
  },
  {
    title: "Set payroll arrangements",
    body: "Establish the relevant pay period, currency, country and start date.",
  },
  {
    title: "Assign responsibilities",
    body: "Identify the people responsible for preparing, processing and approving payroll.",
  },
  {
    title: "Define the process",
    body: "Select the payroll-cycle stages that apply, assign owners and establish their activities.",
  },
  {
    title: "Establish checks",
    body: "Define logical validation and variance checks at the relevant processing stages.",
  },
];

export const CREATE_ITEMS = [
  {
    title: "Business",
    body: "Select the organization and legal entity associated with the pay group.",
  },
  {
    title: "Pay-group name",
    body: "Give the payroll population a recognizable name within the organization.",
  },
  {
    title: "Pay period",
    body: "Define the relevant payroll period.",
  },
  {
    title: "Currency",
    body: "Set the currency associated with the pay group.",
  },
  {
    title: "Country",
    body: "Associate the pay group with the relevant country configuration.",
  },
  {
    title: "Start date",
    body: "Define when the pay group begins.",
  },
  {
    title: "Employees",
    body: "Select the people included in the payroll population.",
  },
];

export const CLIENT_RUN_ROLES = [
  {
    title: "Payroll Associates",
    body: "Prepare inputs and support payroll processing.",
  },
  {
    title: "Payroll Approvers",
    body: "Review and approve payroll results according to the organization’s roles and approval policy.",
  },
];

export const PROVIDER_RUN_ROLES = [
  {
    title: "Provider Payroll Associates",
    body: "Prepare inputs, resolve data issues and support payroll runs.",
  },
  {
    title: "Provider Processing Approvers",
    body: "Review processing outputs and manage the handoff for client approval.",
  },
  {
    title: "Client Payroll Approval Managers",
    body: "Review and approve payroll results before payment authorization.",
  },
  {
    title: "Client Payment Approval Managers",
    body: "Authorize payment files and instructions, subject to relevant bank controls.",
  },
  {
    title: "Optional In-Country Tax Partner",
    body: "A local vendor and its representative can be assigned when local tax or filing support is required.",
  },
];

export const PROCESS_ITEMS = [
  {
    title: "Select the applicable stages",
    body: "Enable or disable the relevant payroll-cycle stages for the pay group.",
  },
  {
    title: "Assign stage owners",
    body: "Identify who is responsible for each applicable stage. Responsibilities can be assigned according to the selected operating model.",
  },
  {
    title: "Define stage activities",
    body: "Organize the activities that need to be completed as part of the relevant stage.",
  },
  {
    title: "Select payroll calculation and tax arrangements",
    body: "Choose the gross-to-net calculation and relevant tax vendor associated with the pay group.",
  },
];

export const CALENDAR_ITEMS = [
  {
    title: "Regular payroll",
    body: "Organize the group’s recurring payroll periods.",
  },
  {
    title: "Off-cycle payroll",
    body: "Represent additional payroll cycles outside the regular schedule.",
  },
  {
    title: "Bonus payroll",
    body: "Organize separate bonus payroll periods where applicable.",
  },
  {
    title: "Task due dates",
    body: "New payroll cycles carry their associated task due dates, helping identify the work scheduled throughout the period.",
  },
];

export const CHECK_ITEMS = [
  {
    title: "Logical checks",
    body: "Define conditions using logical rules joined with AND or AND IF. Results can be classified as information, warning or error, helping identify records or conditions that need attention.",
  },
  {
    title: "Variance checks",
    body: "Identify movements in payroll amounts or percentages that require review, so unexpected differences are flagged rather than passing without attention.",
  },
  {
    title: "Stage-specific checks",
    body: "Associate relevant checks with the applicable payroll stage, such as data preparation or payroll processing, keeping validation connected to where the information is reviewed.",
  },
];

export const VENDOR_ITEMS = [
  {
    title: "Maintain vendor records",
    body: "Keep a list of vendors and their relevant representatives.",
  },
  {
    title: "Enable local partner involvement",
    body: "Use the optional In-Country Tax Partner assignment within the provider-run services arrangement.",
  },
  {
    title: "Select the relevant vendor",
    body: "Choose the vendor and representative associated with the pay group when local involvement is required.",
  },
];

export const FLOW_STEPS = [
  {
    number: "01",
    title: "Define the population",
    body: "Select the business, payroll period, currency, country, start date and employees.",
  },
  {
    number: "02",
    title: "Assign the team",
    body: "Choose the client-run or provider-run arrangement and identify the relevant processing and approval responsibilities.",
  },
  {
    number: "03",
    title: "Define the process",
    body: "Select the applicable payroll stages, assign owners and define their activities.",
  },
  {
    number: "04",
    title: "Establish the calendar",
    body: "Organize regular, off-cycle and bonus payroll periods with their associated task due dates.",
  },
  {
    number: "05",
    title: "Configure the checks",
    body: "Set logical and variance checks for relevant payroll stages.",
  },
  {
    number: "06",
    title: "Manage each payroll cycle",
    body: "Use the configured pay-group arrangement as the structure for the payroll work associated with each period.",
  },
];
