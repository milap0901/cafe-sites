import Story from "@/components/stories/Story";

export const metadata = {
  title: "Cloud Scoop | Sundae shop demo",
  description: "Choose a flavour and scroll to stack scoops, shower sprinkles and land the cherry.",
};
export const viewport = { themeColor: "#a8dff8" };

export default function SundaePage() {
  return <Story menu="sundae" />;
}
