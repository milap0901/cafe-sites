import "@fontsource/instrument-serif/latin-400.css";
import Restaurant from "./Restaurant";

export const metadata = {
  title: "Cinder | Animated restaurant menu demo",
  description:
    "Watch a burger stack up, a Margherita take shape and a steak hit the pan. Try a sample order with CafeSites.",
};
export const viewport = { themeColor: "#100b08" };
export default function CinderPage() {
  return <Restaurant />;
}
