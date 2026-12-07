import type { LandingContent } from "@/content/types";
import { Header } from "./Header";
import { Icon } from "./Icon";
import { ContactRow } from "./Shared";

/** Thank-you page shown after a form submission (one per service, for conversion tracking). */
export function ThankYou({ c, backHref, backLabel }: { c: LandingContent; backHref: string; backLabel: string }) {
  const f = c.form;
  return (
    <>
      <Header c={c} simple />
      <main id="thanks" className="thanks">
        <div className="container center">
          <Icon name="successCheck" className="thanks-ico" />
          <h1 className="h-major">{f.successTitle}</h1>
          <p className="sub thanks-sub">{f.successBody}</p>
          <div className="thanks-actions">
            <a className="btn" href={c.brand.phoneHref}>
              <Icon name="phone" />
              Call {c.brand.phone}
            </a>
          </div>
          <ContactRow c={c} className="thanks-contact" />
          <p className="thanks-back"><a href={backHref}>← {backLabel}</a></p>
        </div>
      </main>
    </>
  );
}
