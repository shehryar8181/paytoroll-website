export const OVERVIEW_ITEMS = [
  {
    title: "Track cycle status",
    body: "Organize payroll cycles by status: not started, in progress and completed.",
  },
  {
    title: "Organize payroll frequency",
    body: "View cycles according to their payroll frequency: monthly, weekly and bi-weekly.",
  },
  {
    title: "Distinguish payroll types",
    body: "Separate regular payroll from off-cycle processing.",
  },
  {
    title: "Review the annual payroll roster",
    body: "A second view organizes pay groups against the months of the year, with markers for completed cycles, off-cycle payroll and weekly schedules.",
  },
  {
    title: "Open an individual payroll run",
    body: "Each run is designed to show its payroll period, pay day, current status and relevant issue information, together with the available cycle actions.",
  },
];

export const PAY_GROUP_ITEMS = [
  {
    title: "Define the pay group",
    body: "Establish business and pay-group name, pay period, currency and country, start date, and employees included in the group.",
  },
  {
    title: "Assign stage responsibilities",
    body: "Define which payroll-cycle stages apply, assign their owners and identify the activities that need to be completed.",
  },
  {
    title: "Establish payroll calendars",
    body: "Organize regular, off-cycle and bonus payroll runs. The calendar can be viewed by year, and new cycles can carry their associated task due dates.",
  },
  {
    title: "Configure data checks",
    body: "Establish validation rules at relevant stages, including data preparation and payroll processing. Logical checks use AND or AND IF conditions with info, warning or error results. Variance checks identify movements in amounts or percentages that require attention.",
  },
  {
    title: "Assign relevant partners",
    body: "Where required, associate the selected in-country tax partner and vendor representative with the relevant pay group.",
  },
];

export const TEN_STAGES = [
  {
    number: "01",
    title: "Pre-payroll activities",
    headline: "Establish the conditions for the upcoming payroll period.",
    body: "Before payroll data arrives, preparatory activities need to be completed. This stage provides a place in the cycle to represent the status of that preparation and make its readiness visible.",
  },
  {
    number: "02",
    title: "Data preparation",
    headline: "Collect, validate and organize payroll inputs.",
    body: "Data preparation brings together the information needed for payroll processing across data submission (files and antivirus scan status), activities checklist, and data upload for HRIS, salary and allowances, one-time payments and overtime.",
  },
  {
    number: "03",
    title: "Payroll approval",
    headline: "Review payroll results, variances and processing outputs.",
    body: "Bring together processing activities before payment: review results, validate variances, review outputs, complete internal controls, prepare the payment-approval handoff and notify stakeholders. Includes run payroll, variance review, payroll outputs and internal controls. In the managed-services model, the customer’s Payroll Approval Manager retains customer payroll sign-off.",
  },
  {
    number: "04",
    title: "Payroll reporting",
    headline: "Prepare reports for the payroll period.",
    body: "Organize the payroll reporting outputs required by the organization, including standard reports and report packs associated with the payroll cycle.",
  },
  {
    number: "05",
    title: "Payment approval",
    headline: "Prepare and validate payment instructions before authorization.",
    body: "Prepare and check the payment file before salary payments are submitted. Includes activities and secure file submission, with checks for missing information, data validation, antivirus scan status and file integrity. The customer’s Payment Approval Manager authorizes the payment instructions.",
  },
  {
    number: "06",
    title: "Payment disbursement",
    headline: "Submit approved payment instructions and monitor the bank response.",
    body: "Following customer authorization, the disbursement process can proceed through the relevant banking arrangement. The stage is designed to organize disbursement activities, payment submission and the resulting bank response.",
  },
  {
    number: "07",
    title: "Payslip distribution",
    headline: "Make payroll documents available to employees.",
    body: "Once payslips are prepared and released, distribution can use the client payroll manager, Employee Self-Service or the client’s HCM system.",
  },
  {
    number: "08",
    title: "Other documents",
    headline: "Prepare and distribute documents associated with payroll.",
    body: "Document types include leaver certificates, year-end certificates, statutory files, employee letters, tax certificates and archive packages. These follow an activity-and-publish pattern with the same publication paths used for relevant payroll documents.",
  },
  {
    number: "09",
    title: "Post-payroll reporting",
    headline: "Review reporting outputs after the payroll cycle closes.",
    body: "Once the payroll cycle is completed, prepare the relevant post-payroll reports and reporting packs — a separate stage for reporting after payroll closure.",
  },
  {
    number: "10",
    title: "Statutory filing",
    headline: "Prepare, submit and track statutory filing obligations.",
    body: "Organize statutory reports, remittance forms, filing activities, submission tracking and filing settings. Monitor obligations through due dates, filed dates and statuses.",
  },
];

export const INSIDE_RUN = [
  {
    title: "Gross-to-net",
    body: "Review payroll totals including headcount, gross pay and net pay. Individual employee results can be expanded from earnings through deductions to net pay, with recent changes available for review.",
  },
  {
    title: "Payroll variance",
    body: "Compare the current period with the previous period. Review changes in payroll amounts and identify movements that need further examination.",
  },
  {
    title: "Pay elements",
    body: "Review totals grouped by category, helping the payroll team understand the different components contributing to payroll.",
  },
  {
    title: "Statutory deductions",
    body: "Review statutory deduction lines associated with payroll results.",
  },
];

export const OUTPUTS = [
  {
    title: "Payroll reports",
    body: "Prepare standard reports and reporting packs for the payroll period.",
  },
  {
    title: "Payment files",
    body: "Prepare payment instructions for validation and customer authorization.",
  },
  {
    title: "Payslips",
    body: "Prepare employee payslips for publication through the relevant channels.",
  },
  {
    title: "Accounting information",
    body: "Organize payroll accounting outputs in relation to the organization’s accounting structure.",
  },
  {
    title: "Other payroll documents",
    body: "Prepare certificates, declarations, statutory files, employee letters and archive packages as applicable to the configured operation.",
  },
  {
    title: "Post-payroll reports",
    body: "Prepare reporting outputs after the payroll period is closed.",
  },
];

export const PAYMENT_STEPS = [
  {
    number: "01",
    title: "Prepare payment instructions",
    body: "The processing team generates the payment file from the relevant payroll results.",
  },
  {
    number: "02",
    title: "Validate payment information",
    body: "Review missing information, data validation issues, antivirus scan status and file integrity.",
  },
  {
    number: "03",
    title: "Obtain customer approval",
    body: "The designated Payment Approval Manager authorizes the payment instructions, subject to the relevant bank controls.",
  },
  {
    number: "04",
    title: "Submit the approved instructions",
    body: "Submit the approved payment instructions through the applicable banking arrangement, including bank API connectivity where configured.",
  },
  {
    number: "05",
    title: "Track the response",
    body: "Monitor the bank response and payment status.",
  },
  {
    number: "06",
    title: "Complete the activity",
    body: "Confirm the resulting status and close the payment activity within the payroll cycle.",
  },
];

export const CONFIG_ITEMS = [
  {
    title: "General payroll settings",
    body: "Configure options relating to multiple cost centres, default proration, whether current-month leavers are processed, joiner cut-off rules, foreign exchange rate sources, monthly or yearly gross-up, and whether negative net pay is allowed.",
  },
  {
    title: "Proration",
    body: "Configure how partial-period pay is calculated. Designed options include calendar days, working days, actual days in the month and 30/360.",
  },
  {
    title: "Payslip groups",
    body: "Organize which pay elements appear together on a payslip.",
  },
  {
    title: "Tax-regime settings",
    body: "Configure the business-specific information associated with its selected tax regime, including business details, taxes, certificates, declarations and compliance information.",
  },
  {
    title: "Disbursement accounts",
    body: "Configure the bank accounts from which payroll payments are made.",
  },
  {
    title: "Reward and compensation adjustments",
    body: "Configure relevant compensation adjustments, including retro pay, gross-up, gross-down and leave adjustment.",
  },
];

export const COMPLIANCE_ITEMS = [
  {
    title: "Tax regime configuration",
    body: "The tax regime provides the configured rule structure for a jurisdiction, including components, formulas, certificates, declarations and compliance obligations.",
  },
  {
    title: "Filing desk",
    body: "Within the payroll cycle, the compliance area is designed to organize statutory filings, pension obligations, levies, tax filings, due dates and filed dates, filing status, and relevant office and period.",
  },
  {
    title: "Certificates",
    body: "Maintain visibility of generated and published certificates, including the relevant employee documents.",
  },
  {
    title: "Declarations",
    body: "Organize declarations associated with the payroll compliance process.",
  },
];
