import CafeDemo from "@/components/CafeDemo";
import { pages } from "@/data/site";

export const metadata = pages.demo;
export default function DemoPage() {
  return <CafeDemo standalone />;
}
