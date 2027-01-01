import PageContentSection from "../common/PageContentSection";
import SocialLinks from "../common/SocialLinks";

export default function SchoolsPage() {
  return (
    <>
      <PageContentSection
        pageKey="schools"
        eyebrow="FOR SCHOOLS"
        title="A partnership model designed for schools and educators."
        intro="We help schools implement meaningful STEM programs with clarity, support, and long-term sustainability."
        className="bg-white"
      />
      <section className="bg-zinc-50 py-12">
        <div className="container-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">FOLLOW OUR WORK</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">Connect with NextGen Labs</h2>
          </div>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}
