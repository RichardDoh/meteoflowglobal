import { ButtonLink } from "@/components/ui/Button";
import { ContourBackdrop } from "@/components/ui/ContourBackdrop";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="nf-heading">
      <ContourBackdrop />
      <div className="container-site relative py-28 md:py-40">
        <p className="eyebrow">Error 404</p>
        <h1 id="nf-heading" className="t-h1 mt-4 max-w-2xl">This page drifted off the map.</h1>
        <p className="t-lead mt-6 max-w-xl">The page you are looking for does not exist or has moved. Try one of these instead.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" arrow>Go to homepage</ButtonLink>
          <ButtonLink href="/services" variant="secondary">Our services</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </div>
    </section>
  );
}
