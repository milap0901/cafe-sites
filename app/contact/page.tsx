import type { Metadata } from "next";
import Split from "@/components/Split";
import ContactForm from "@/components/ContactForm";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell CafeSites about your café and what you need from a website. We reply within one working day.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="tag">Contact</p>
          <h1>
            <Split text="Tell us about *your café.*" />
          </h1>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: "clamp(64px,10vw,140px)" }}>
        <div className="cols2">
          <div className="rv">
            <p className="lede">
              A few lines is plenty. We’ll reply within one working day with ideas and the next step.
            </p>
            <p className="tag" style={{ marginTop: 40 }}>
              WhatsApp
            </p>
            <p>
              <a className="link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2)}
              </a>
            </p>
            <p className="tag" style={{ marginTop: 28 }}>
              Email
            </p>
            <p>
              <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            {/* Add phone / WhatsApp here once you have the real numbers */}
            <p className="note" style={{ marginTop: 40 }}>
              Sending the form opens WhatsApp with your message filled in, so you can check it before it goes.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
