import SharedFeatureGrid from "@/components/ui/FeatureGrid";

export default function FeatureGrid({ cols = "2", ...props }) {
  return <SharedFeatureGrid cols={cols} {...props} />;
}
