import { Mock } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

// Desktop + phone preview of café sites, built from the concept mockups (no images to load).
export default function HeroDevices() {
  const [desk, mob] = projects;
  return (
    <div className="devices" aria-hidden="true">
      <Mock p={desk} />
      <div className="phone m2">
        <i className="notch" />
        <div className="mnav">
          <span>{mob.navLeft.split(" ")[0]}</span>
          <span>☰</span>
        </div>
        <h4>
          {mob.lead}
          <em>{mob.em}</em>
        </h4>
        <span className="mcta">{mob.cta}</span>
      </div>
    </div>
  );
}
