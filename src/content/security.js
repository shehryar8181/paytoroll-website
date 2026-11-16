export const ROLE_AREAS = [
  "Provider administration.",
  "HR operations.",
  "Payroll processing.",
  "Payroll approval.",
  "Finance.",
  "Employee self-service.",
];

export const ROLE_ITEMS = [
  {
    title: "Create role groups",
    body: "Maintain named groups of permissions for different categories of users.",
  },
  {
    title: "Assign module permissions",
    body: "Define which areas of the platform are available to users through their assigned role groups.",
  },
  {
    title: "Support different responsibilities",
    body: "Organize access for people working across provider administration, HR, payroll, finance and employee self-service.",
  },
];

export const USER_CONTROL_ITEMS = [
  {
    title: "Individual permission overrides",
    body: "Allow or deny particular permissions for an individual user on top of their assigned role group. This provides a way to accommodate responsibilities that differ from the default group configuration.",
  },
  {
    title: "Business-level access",
    body: "Control which organizations and legal entities a user is permitted to enter. A user can access the businesses assigned to them rather than automatically entering every organization in the wider environment.",
  },
  {
    title: "Provider and organization permissions",
    body: "Maintain role groups and access controls across provider staff and client organization users. This helps distinguish provider-level responsibilities from the permissions needed within individual client organizations.",
  },
];

export const DELEGATION_ITEMS = [
  {
    title: "Designated delegation",
    body: "Provide authorized delegate or secretary access so that another person can work on behalf of the relevant user.",
  },
  {
    title: "Defined permissions",
    body: "The delegate has their own permission overrides, allowing the access associated with delegated work to be defined separately.",
  },
];

export const SESSION_CONDITIONS = [
  "Expired or invalid sessions.",
  "Forbidden access.",
  "Server errors.",
];

export const SIGNIN_ITEMS = [
  {
    title: "Login credentials",
    body: "The sign-in journey includes a login ID and password, along with a remember-me option.",
  },
  {
    title: "Business selection",
    body: "Where an organization user has access to more than one business, the sign-in journey includes business selection.",
  },
  {
    title: "PIN and authentication settings",
    body: "The platform includes settings and sign-in screens for PIN, multi-factor authentication (MFA) and security messages.",
  },
  {
    title: "Single sign-on configuration",
    body: "System settings include configuration for SSO providers.",
  },
  {
    title: "Separate administrator and employee policies",
    body: "Organization security settings are maintained separately for administrator users and Employee Self-Service users.",
  },
  {
    title: "Email configuration",
    body: "Maintain email configuration for messages sent by the product.",
  },
  {
    title: "Session handling",
    body: "The platform supports access-token refresh and provides distinct screens for expired or invalid sessions, forbidden access and server errors.",
  },
];

export const FIELD_TYPES = [
  "Text.",
  "Number.",
  "Amount.",
  "Email.",
  "Phone.",
  "Date.",
  "Choose-list.",
  "Preformatted pattern.",
  "File.",
];

export const FIELD_RULE_ITEMS = [
  {
    title: "Show or hide fields",
    body: "Define whether a field is displayed in the relevant form.",
  },
  {
    title: "Make information required",
    body: "Specify when a field must contain information.",
  },
  {
    title: "Constrain field input",
    body: "Apply rules according to the type of information being collected.",
  },
  {
    title: "Shared choose lists",
    body: "Maintain dropdown values used by forms across the platform.",
  },
  {
    title: "Country-specific formats",
    body: "Preformatted input patterns can differ by country, including formats such as phone numbers and national identification information.",
  },
  {
    title: "Provider defaults and organization overrides",
    body: "Provider-level field rules can establish shared defaults, with organization-level overrides where the client requires different field behavior.",
  },
];

export const AUDIT_ITEMS = [
  {
    title: "Recorded events",
    body: "Review recorded activity within the platform.",
  },
  {
    title: "Before-and-after information",
    body: "Open an audit event to inspect the information before and after the recorded change.",
  },
  {
    title: "Cross-module visibility",
    body: "The audit experience is designed to provide a view of recorded changes across the relevant platform modules.",
  },
];

export const LANGUAGE_ITEMS = [
  {
    title: "English",
    body: "An English-language interface for provider teams, organization users and employees.",
  },
  {
    title: "Arabic",
    body: "An Arabic-language experience with the interface mirrored from right to left.",
  },
  {
    title: "Thai",
    body: "A Thai-language interface for users who prefer to work in Thai.",
  },
];
