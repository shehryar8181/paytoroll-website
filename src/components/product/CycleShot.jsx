import ProductFrame from "@/components/product/ProductFrame";

const STAGES = [
  "Pre-payroll",
  "Data",
  "Approval",
  "Reporting",
  "Payment",
  "Disburse",
  "Payslips",
  "Documents",
  "Post",
  "Filing",
];

export default function CycleShot({ showCaption = true }) {
  return (
    <ProductFrame
      title="Payroll cycle · Ten stages"
      caption={showCaption ? "Replace with authentic PaytoRoll ten-stage cycle screenshot" : null}
    >
      <div className="relative">
        <div className="absolute left-4 right-4 top-1/2 hidden h-0.5 -translate-y-1/2 bg-line sm:block" />
        <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STAGES.map((stage, index) => (
            <div
              key={stage}
              className="group/stage rounded-2xl border border-line bg-white px-2 py-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-sm)]"
            >
              <p className="mono mx-auto grid h-6 w-6 place-items-center rounded-full bg-page text-[0.62rem] font-semibold text-secondary-dark transition-colors group-hover/stage:bg-primary group-hover/stage:text-white">
                {index + 1}
              </p>
              <p className="mt-1.5 text-[0.7rem] font-bold leading-tight text-ink">{stage}</p>
            </div>
          ))}
        </div>
      </div>
    </ProductFrame>
  );
}
