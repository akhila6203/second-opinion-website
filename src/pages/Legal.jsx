
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { site } from "../data/site";

const UPDATED = "December 2026";

/* Shared layout for Terms & Privacy pages */
function LegalPage({ title, intro, sections, other }) {
  return (
    <>
      <PageBanner
        title={title}
        subtitle={`Last updated: ${UPDATED}`}
        crumbs={[{ label: title }]}
      />

      <section className="container-x py-8 sm:py-10 lg:py-12">
        <article className="mx-auto max-w-5xl">

          {/* Introduction */}
          <div className="border-b border-slate-200 pb-6">
            <p className="text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              {intro}
            </p>
          </div>

          {/* Main Content */}
          {sections.map((section, index) => (
            <section
              key={section.title}
              id={`s${index + 1}`}
              className="border-b border-slate-200 py-6 sm:py-7"
            >
              <h2 className="text-lg font-bold leading-7 text-navy sm:text-xl">
                <span className="mr-2 text-brand-700">
                  {index + 1}.
                </span>
                {section.title}
              </h2>

              <ul className="mt-3 grid gap-3">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-7 text-slate-600 sm:text-base"
                  >
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Contact Section */}
          <div className="pt-7">
            <h2 className="text-lg font-bold text-navy">
              Questions?
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
              If you have any questions, write to us at{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                {site.email}
              </a>{" "}
              or visit our{" "}
              <Link
                to="/contact"
                className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
              >
                Contact page
              </Link>.
            </p>

            <div className="mt-5 border-t border-slate-200 pt-5">
              <Link
                to={other.to}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-900"
              >
                Read our {other.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

        </article>
      </section>
    </>
  );
}

/* ==============================
   TERMS & CONDITIONS
============================== */

export function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      other={{ to: "/privacy", label: "Privacy Policy" }}
      intro="Welcome to Second Opinion. By using this website or booking an appointment, a teleconsultation, a second opinion or a quote through it, you agree to these terms. Please read them carefully."
      sections={[
        {
          title: "About Second Opinion",
          items: [
            "Second Opinion is an online platform that helps you find doctors and clinics near you and send them appointment, teleconsultation, second opinion and quote requests.",
            "We are not a hospital or a clinic and we do not provide medical treatment ourselves. All medical advice and treatment is given by the doctor or clinic you choose.",
          ],
        },
        {
          title: "Doctor listings",
          items: [
            "Some doctors are registered with us directly. Other listings are taken from public map data such as Google Maps. For these listings, details like phone number, address, fee and timings may be incomplete or out of date.",
            "Please confirm important details such as fee, timings and availability directly with the doctor or clinic.",
          ],
        },
        {
          title: "Appointments and teleconsultations",
          items: [
            "Submitting a request does not guarantee an appointment. A visit or video consultation is confirmed only when the doctor or clinic accepts it.",
            "Doctors may reschedule or decline a request. Please keep your mobile number and email correct so that you can be contacted.",
            "Consultation fees and timings are set by the doctor or clinic and may change without notice.",
          ],
        },
        {
          title: "Not for emergencies",
          items: [
            "This website and teleconsultation are not meant for medical emergencies. In an emergency, go to the nearest hospital or call your local emergency number immediately.",
          ],
        },
        {
          title: "Second opinions and quotes",
          items: [
            "A second opinion is an independent review to help you make a decision. It does not replace a consultation with your own doctor, so please discuss it with your treating doctor before you change any treatment.",
            "Quotes shared by doctors or clinics are estimates. The final cost may change after an in-person examination or further tests.",
          ],
        },
        {
          title: "Your account and information",
          items: [
            "You must give correct and complete information when you register or submit a form.",
            "Keep your password confidential. You are responsible for activity that happens through your account.",
            "Doctors who register must hold a valid medical registration and keep their profile information true and up to date.",
          ],
        },
        {
          title: "Acceptable use",
          items: [
            "Do not misuse the website, submit false requests, upload harmful files or try to access other people's information.",
            "We may suspend or remove accounts that break these terms.",
          ],
        },
        {
          title: "Limitation of liability",
          items: [
            "We try to keep the information on this website accurate, but we do not promise that it is always complete, current or error free.",
            "To the extent allowed by law, Second Opinion is not responsible for the advice, treatment, conduct or availability of any doctor or clinic, or for any loss arising from your use of the platform.",
          ],
        },
        {
          title: "Changes to these terms",
          items: [
            "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continuing to use the website means you accept the updated terms.",
          ],
        },
      ]}
    />
  );
}

/* ==============================
   PRIVACY POLICY
============================== */

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      other={{ to: "/terms", label: "Terms & Conditions" }}
      intro="Your privacy matters to us. This policy explains what information Second Opinion collects, how we use it and the choices you have. We handle personal information in line with applicable Indian laws."
      sections={[
        {
          title: "Information we collect",
          items: [
            "Details you give us: name, mobile number, email, city, age, gender and the information you enter in forms (for example your reason for the visit).",
            "Files you choose to upload, such as reports, scans, images and documents.",
            "For doctors: qualification, registration number, clinic address, fees, timings, languages and profile photo.",
            "Your location, only when you allow it or choose it in the location box, so that we can show doctors near you.",
            "Basic technical information such as browser type and pages visited.",
          ],
        },
        {
          title: "How we use your information",
          items: [
            "To show doctors near you and to arrange the appointment, teleconsultation, second opinion or quote that you request.",
            "To contact you about your request by phone, SMS, WhatsApp or email.",
            "To keep our website secure, fix problems and improve the service.",
          ],
        },
        {
          title: "Who we share it with",
          items: [
            "Your request details are shared with the doctors or clinics you select, so that they can respond. This includes your name, mobile number and email.",
            "We use service providers, such as maps and hosting services, to run the website.",
            "We do not sell your personal information. We may disclose information if the law requires it.",
          ],
        },
        {
          title: "Health information and files",
          items: [
            "Reports and records you upload are used only for your consultation, second opinion or quote. Please upload only what is needed.",
            "Share health information only with the doctors you choose to contact.",
          ],
        },
        {
          title: "Location",
          items: [
            "You can use the website without sharing your exact location by typing your city or area instead. You can change the location permission in your browser settings at any time.",
          ],
        },
        {
          title: "Data security and storage",
          items: [
            "We use reasonable measures to protect your information. No website can be completely secure, so we cannot guarantee absolute security.",
            "We keep information only for as long as it is needed for the purposes above or as the law requires.",
          ],
        },
        {
          title: "Your choices",
          items: [
            "You can ask us to correct or delete your information, or to stop contacting you, by writing to us.",
            "If you are a registered user you can log out at any time and request removal of your account.",
          ],
        },
        {
          title: "Children",
          items: [
            "If a child needs a consultation, a parent or guardian should submit the request and give the consent.",
          ],
        },
        {
          title: "Changes to this policy",
          items: [
            "We may update this policy. The date at the top of this page shows the latest version.",
          ],
        },
      ]}
    />
  );
}






