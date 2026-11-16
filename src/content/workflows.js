export const WORKFLOW_ACTIVITIES = [
  "Employee hiring.",
  "Salary changes.",
  "Leave requests.",
  "Expense claims.",
  "Employee letters.",
];

export const CANVAS_ELEMENTS = [
  {
    title: "Triggers",
    body: "Define the event that starts a workflow.",
  },
  {
    title: "Steps",
    body: "Add the actions required as the process moves forward: approval, task, notification and system action.",
  },
  {
    title: "Conditional branches",
    body: "Introduce decisions based on information associated with the process. A branch can direct a request into different approval routes depending on the configured conditions.",
  },
  {
    title: "Merges",
    body: "Bring separate routes back together where the process requires it.",
  },
  {
    title: "Completion",
    body: "Define when the workflow is considered complete.",
  },
];

export const STEP_TYPES = [
  "Approval.",
  "Task.",
  "Notification.",
  "System action.",
];

export const ASSIGNMENT_DESTINATIONS = [
  {
    title: "Reporting manager",
    body: "Route a task or approval to the employee’s reporting manager.",
  },
  {
    title: "Department head",
    body: "Assign a decision to the relevant department head.",
  },
  {
    title: "HR",
    body: "Send the activity to the HR function.",
  },
  {
    title: "Finance",
    body: "Assign the task to finance personnel when financial review is required.",
  },
  {
    title: "HR operations",
    body: "Route operational employee activities to the HR operations team.",
  },
  {
    title: "Custom roles",
    body: "Assign work to a defined custom role within the organization.",
  },
  {
    title: "Approval matrix",
    body: "Use the configured approval matrix to determine who is responsible for a particular approval.",
  },
  {
    title: "System",
    body: "Assign a supported action to the system as part of the workflow.",
  },
];

export const CONDITION_EXAMPLES = [
  "Total allowances.",
  "Basic salary.",
  "Salary-increase percentage.",
  "Gross pay.",
  "Net pay.",
];

export const APPROVAL_ACTIONS = [
  {
    title: "Approve",
    body: "Accept the request or approve the current step.",
  },
  {
    title: "Reject",
    body: "Decline the request.",
  },
  {
    title: "Send back",
    body: "Return the process to the previous step.",
  },
  {
    title: "Request changes",
    body: "Ask for additional changes or information before the process moves forward.",
  },
  {
    title: "Cancel",
    body: "Cancel the workflow or its current process.",
  },
  {
    title: "Delegate",
    body: "Allow another authorized person to act on behalf of the assigned approver.",
  },
];

export const PROGRESSION_ITEMS = [
  {
    title: "Everyone must approve",
    body: "Require all assigned approvers to provide their response before the workflow continues.",
  },
  {
    title: "First response wins",
    body: "Allow the step to complete based on the first response received.",
  },
  {
    title: "Automatic approval",
    body: "Configure a step to complete automatically when its conditions are satisfied.",
  },
  {
    title: "Escalation",
    body: "Define an escalation after a specified number of hours or days when nobody acts on the assigned task. The escalation can be directed to a named person.",
  },
  {
    title: "Notifications",
    body: "Notify relevant people when a workflow step moves or an action is required. Employees can also be notified as part of the configured escalation process.",
  },
];

export const MATRIX_ITEMS = [
  {
    title: "Approval matrix",
    body: "Define the approvers used when a workflow step is configured to use the approval matrix. This provides a central structure for determining who signs off on relevant activities.",
  },
  {
    title: "Assignment rules",
    body: "Organize how work is allocated to the appropriate people or roles.",
  },
  {
    title: "Role-based routing",
    body: "Use reporting managers, department heads, HR, finance, HR operations, custom roles and configured approval structures as routing destinations.",
  },
];

export const VISIBILITY_ITEMS = [
  {
    title: "Delegation",
    body: "Allow an authorized person to delegate an approval action when required. Organization users can also have a delegate or secretary who works on their behalf with separately defined permission overrides.",
  },
  {
    title: "Workflow monitor",
    body: "Review workflows that are in progress and understand which processes are moving through the configured approval routes.",
  },
  {
    title: "Workflow audit",
    body: "Maintain visibility of what happened during a workflow. Recorded information helps provide a history of actions and decisions associated with the process.",
  },
  {
    title: "Notifications",
    body: "Keep relevant users informed as workflow steps progress and actions become necessary.",
  },
];

export const CONFIG_LEVELS = [
  {
    title: "Provider-level configuration",
    body: "Providers can establish shared configuration patterns involving forms, logics, workflows, triggers, uploads and field validation. These structures can support the provider’s wider operating environment.",
  },
  {
    title: "Organization-level workflows",
    body: "Client organizations can have their own approval routes for the business processes relevant to their employees and operations. This allows an organization to operate its own routes while remaining part of the provider’s connected platform environment.",
  },
];
