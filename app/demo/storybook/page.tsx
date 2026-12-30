import Story from "@/components/stories/Story";

export const metadata = {
  title: "The Little Table | Pop-up menu demo",
  description: "Turn the pages of a restaurant menu, lift a pizza slice and explore each dish.",
};
export const viewport = { themeColor: "#84291e" };

export default function StorybookPage() {
  return <Story menu="storybook" />;
}
