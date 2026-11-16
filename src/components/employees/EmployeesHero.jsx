import FloatChip from "@/components/employees/FloatChip";
import Phone from "@/components/employees/Phone";
import ButtonLink from "@/components/ui/ButtonLink";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import PageHero from "@/components/ui/PageHero";

function HeroVisual() {
  return (
    <div className="relative py-6">
      <Phone title="Home">
        <ImagePlaceholder
          label="Employee Self-Service app home screen"
          ratio="9 / 16"
          className="!rounded-[1.4rem]"
        />
      </Phone>
      <FloatChip
        icon="card"
        title="Payslip ready"
        sub="Net pay"
        position="left-0 top-14 lg:-left-4"
        parallax={40}
      />
      <FloatChip
        icon="calendar"
        title="Leave balance"
        sub="By leave type"
        tone="bg-secondary text-white"
        position="right-0 top-1/2 lg:-right-2"
        parallax={80}
        reverse
      />
      <FloatChip
        icon="check"
        title="Approvals"
        sub="Manager view"
        tone="bg-warning/15 text-[#b7791f]"
        position="bottom-10 left-4"
        parallax={60}
      />
    </div>
  );
}

export default function EmployeesHero() {
  return (
    <PageHero
      eyebrow="Employee self-service"
      title="More than a payslip. A better way to manage everyday employee needs."
      visual={<HeroVisual />}
      actions={<ButtonLink href="/request-a-demo">Request a demo</ButtonLink>}
      note="Explore the employee experience within the PaytoRoll platform."
    >
      <p>
        Employees need access to more than their monthly salary information.
        They also need their personal records, leave balances, attendance,
        workplace documents and requests.
      </p>
      <p>
        PaytoRoll Employee Self-Service is designed to bring these everyday
        employee services together in one dedicated experience, with a separate
        view for managers to review and act on pending approvals.
      </p>
      <p>
        Give your employees a more accessible way to interact with their
        workplace information while keeping HR and payroll teams connected to
        the wider organization.
      </p>
    </PageHero>
  );
}
