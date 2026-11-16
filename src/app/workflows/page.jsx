import ActionsSection from "@/components/workflows/ActionsSection";
import AssignmentsSection from "@/components/workflows/AssignmentsSection";
import CanvasSection from "@/components/workflows/CanvasSection";
import ConditionsSection from "@/components/workflows/ConditionsSection";
import ConfigLevelsSection from "@/components/workflows/ConfigLevelsSection";
import CycleVsWorkflowsSection from "@/components/workflows/CycleVsWorkflowsSection";
import MatrixSection from "@/components/workflows/MatrixSection";
import ProgressionSection from "@/components/workflows/ProgressionSection";
import VisibilitySection from "@/components/workflows/VisibilitySection";
import WorkflowsClosingCta from "@/components/workflows/WorkflowsClosingCta";
import WorkflowsHero from "@/components/workflows/WorkflowsHero";

export const metadata = {
  title: "Workflows",
  description:
    "Configure approval routes, assignments, conditions and decisions for employee and business activities across your organization.",
};

export default function WorkflowsPage() {
  return (
    <>
      <WorkflowsHero />
      <CycleVsWorkflowsSection />
      <CanvasSection />
      <AssignmentsSection />
      <ConditionsSection />
      <ActionsSection />
      <ProgressionSection />
      <MatrixSection />
      <VisibilitySection />
      <ConfigLevelsSection />
      <WorkflowsClosingCta />
    </>
  );
}
