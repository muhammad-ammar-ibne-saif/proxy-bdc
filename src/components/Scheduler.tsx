import { DevNote } from "./DevNote";
import { site } from "@/lib/site";

export function Scheduler() {
  if (!site.calendly) {
    return <DevNote>set NEXT_PUBLIC_CALENDLY_URL to embed the scheduler here</DevNote>;
  }

  const src = site.calendly + (site.calendly.includes("?") ? "&" : "?") + "hide_gdpr_banner=1";

  return (
    <div className="overflow-hidden rounded-[28px] bg-paper">
      <iframe
        src={src}
        title="Schedule a call with Proxy BDC"
        loading="lazy"
        className="h-[720px] w-full border-0"
      />
    </div>
  );
}
