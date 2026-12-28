import "@fontsource/instrument-serif/latin-400.css";
import Restaurant from "./Restaurant";

export const metadata = {
  title: "Cinder | Animated restaurant menu demo",
  description:
    "Scroll to stack a burger, top a Margherita and sear a steak. Try a sample order with CafeSites.",
};
export const viewport = { themeColor: "#100b08" };
export default function CinderPage() {
  return <Restaurant />;
}
