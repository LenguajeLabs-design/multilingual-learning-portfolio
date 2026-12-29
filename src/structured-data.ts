// Machine-readable identity for search engines: one person, and the work that belongs to them.
// Keep it to facts the page itself states. No ratings, awards, endorsements or usage claims.
const site = "https://federicoorozco.co/";
export const personId = `${site}#person`;

type Project = { name: string; href: string; description: string; role?: string };

export function structuredData({ jobTitle, description, email, linkedIn, projects }: { jobTitle: string; description: string; email: string; linkedIn: string; projects: Project[] }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": personId, name: "Federico Orozco", url: site,
        image: `${site}assets/federico-orozco-headshot.jpeg`, jobTitle, description,
        email: `mailto:${email}`, sameAs: [linkedIn],
        worksFor: { "@type": "EducationalOrganization", name: "Suzhou Singapore International School" },
        knowsAbout: ["English as an additional language", "Multilingual learners", "AI in education", "Teacher professional learning", "Learning design"],
        knowsLanguage: ["en", "es", "it", "ko", "zh"],
        alumniOf: [{ "@type": "CollegeOrUniversity", name: "Nova Southeastern University" }, { "@type": "CollegeOrUniversity", name: "University of Illinois Chicago" }],
      },
      { "@type": "WebSite", "@id": `${site}#website`, url: site, name: "Federico Orozco", inLanguage: "en", publisher: { "@id": personId } },
      { "@type": "ProfilePage", "@id": `${site}#page`, url: site, isPartOf: { "@id": `${site}#website` }, mainEntity: { "@id": personId } },
      ...projects.map(({ name, href, description: about, role }) => ({
        "@type": "WebApplication", name, url: href, description: about, applicationCategory: "EducationalApplication",
        // Shared work names Federico as a contributor, not the sole creator.
        [role?.startsWith("Co-created") ? "contributor" : "creator"]: { "@id": personId },
      })),
      {
        "@type": "Book", name: "Word Bank Games", alternativeHeadline: "50 vocabulary games for multilingual learners in the elementary classroom",
        author: { "@id": personId }, inLanguage: "en", numberOfPages: 58, isAccessibleForFree: true, url: `${site}assets/resources/word-bank-games.pdf`,
      },
    ],
  };
}
