import SharedFeatureGrid from "@/components/ui/FeatureGrid";

export default function FeatureGrid({ cols = "3", ...props }) {
  return <SharedFeatureGrid cols={cols} {...props} />;
}
