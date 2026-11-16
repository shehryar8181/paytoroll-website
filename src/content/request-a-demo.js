export const OFFERINGS = [
  {
    title: "SaaS — Customer-managed payroll",
    body: "You want your own organization to subscribe to PaytoRoll and operate payroll using its own team.",
  },
  {
    title: "PaytoRoll Managed Services",
    body: "You want PaytoRoll’s payroll specialists to manage payroll processing while your organization retains approval and employer responsibilities.",
  },
  {
    title: "Bureau — Provider-managed payroll",
    body: "You operate a payroll bureau or payroll service business and want to use PaytoRoll to manage payroll for your own clients.",
  },
];

export const FORM_FIELDS = {
  personal: [
    {
      id: "name",
      label: "Full name",
      hint: "Your name.",
      type: "text",
    },
    {
      id: "email",
      label: "Work email",
      hint: "Your business email address.",
      type: "email",
    },
    {
      id: "company",
      label: "Company",
      hint: "Your organization or business name.",
      type: "text",
    },
    {
      id: "role",
      label: "Your role",
      hint: "Your role within the organization.",
      type: "text",
    },
  ],
  models: [
    {
      value: "saas",
      label: "SaaS — Customer-managed payroll.",
    },
    {
      value: "managed",
      label: "PaytoRoll Managed Services.",
    },
    {
      value: "bureau",
      label: "Bureau — Provider-managed payroll.",
    },
    {
      value: "both",
      label: "More than one offering.",
    },
  ],
};
