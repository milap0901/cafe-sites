import Link from "next/link";
import { specials } from "@/data/cinder";
import { Arrow } from "../Shared";
import Plating from "./Plating";
import s from "./feature.module.css";

export default function Feature() {
  return (
    <Link id="cinder" className={s.feature} href="/demo/cinder">
      <span className={s.copy}>
        <span>Restaurant website</span>
        <strong>Animated menu</strong>
        <span className={s.cta}>
          Try the demo <Arrow angle={0} />
        </span>
      </span>
      <span className={s.dish}>
        <Plating dish={specials[0]} preview />
      </span>
    </Link>
  );
}
