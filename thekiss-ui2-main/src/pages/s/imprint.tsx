/* eslint-disable react/jsx-key */
import ImprintTable from "@/components/templates/content/imprint-table";
import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";

interface Props {}

const ImprintPage: React.FC<Props> = () => {
  return (
    <div className="flex w-full  flex-col gap-20">
      <div className=" flex flex-col items-center text-center">
        <PageTitle title="Legal Notice" />
        <Section
          contents={[
            <h4>Österreichische Galerie Belvedere (The Austrian Gallery)</h4>,
            <p>Academic institution under public law</p>,
          ]}
        />
        <ImprintTable
          contents={[
            { title: "Adresse", desc: "Prinz Eugen-Strasse 27, 1030 Wien" },
            {
              title: "Telefon",
              desc: <a href="tel:+431795570">+43 1 795 57-0</a>,
            },
            {
              title: "Fax",
              desc: <a href="tel:+43179557121">+43 1 795 57-121</a>,
            },
            {
              title: "E-mail",
              desc: (
                <a href="mailto:thekiss@belvedere.att">{`thekiss[at]belvedere.at`}</a>
              ),
            },
            { title: "", desc: "" },
            {
              title: "Form of legal organization",
              desc: "Academic institution under public law",
            },
            { title: "Company registration number", desc: "FN 192738 p" },
            {
              title: "Competent court for company register matters",
              desc: "Vienna Commercial Court",
            },
            { title: "UID Nr", desc: "ATU 16286800" },
            { title: "DVR Nr", desc: "00447404" },
            { title: "", desc: "" },
            {
              title: "In charge of website content",
              desc: "Österreichische Galerie Belvedere",
            },
            { title: "Design and implementation", desc: "Digital First GmbH" },
            {
              title: "Scope of activities",
              desc: "In accordance with the Belvedere's mission as laid down in its founding documents of 1903 and with its cultural and scientiﬁc remit, the Belvedere deals with the presentation, collection, and study of Austrian ﬁne arts in an international context. Works of art created by Austrian artists from the Late Middle Ages (13th century) to the present day are presented in their chronological, cultural, and political context at several locations. Within its wide-ranging exhibition and event program, the Belvedere brings such artists and their works closer to the public. To fulﬁll its cultural and academic remit, the Belvedere also houses a unique research center and archives comprised of a library, an image data base, artist archives, and a department for studying the origins of artworks.",
            },
            { title: "CEO", desc: "Stella Rollig and Wolfgang Bergmann" },
            {
              title: "Competent supervisory authority",
              desc: "Federal Ministry for Arts, Culture, the Civil Service and Sport",
            },
            {
              title: "Body for economic matters",
              desc: "Board of Trustees (Kuratorium)",
            },
          ]}
        />
      </div>
      <div className=" flex flex-col items-center text-center">
        <PageTitle title="Impressum" />
        <Section
          contents={[
            <h4>Österreichische Galerie Belvedere</h4>,
            <p>Wissenschaftliche Anstalt öffentlichen Rechts</p>,
          ]}
        />
        <ImprintTable
          contents={[
            { title: "Adresse", desc: "Prinz Eugen-Strasse 27, 1030 Wien" },
            {
              title: "Telefon",
              desc: <a href="tel:+431795570">+43 1 795 57-0</a>,
            },
            {
              title: "Fax",
              desc: <a href="tel:+43179557121">+43 1 795 57-121</a>,
            },
            {
              title: "E-mail",
              desc: (
                <a href="mailto:thekiss@belvedere.at">{`thekiss@belvedere.at`}</a>
              ),
            },
            { title: "", desc: "" },
            {
              title: "Rechtsform",
              desc: " wissenschaftliche Anstalt öffentlichen Rechts",
            },
            { title: "Firmenbuchnummer: ", desc: "FN 192738 p" },
            {
              title: "Firmenbuchgericht",
              desc: "Handelsgericht Wien",
            },
            { title: "UID Nr", desc: "ATU 16286800" },
            { title: "DVR Nr", desc: "00447404" },
            { title: "", desc: "" },
            {
              title: "Für den Inhalt verantwortlich",
              desc: "Österreichische Galerie Belvedere",
            },
            {
              title: "Für Design und Realisierung verantwortlich",
              desc: "Digital First GmbH",
            },
            {
              title: "Tätigkeitsbereich",
              desc: " Das Belvedere präsentiert österreichische bildende Kunst vom Mittelalter bis zur Gegenwart im internationalen Kontext und stellt diese im Rahmen seines Ausstellungs- und Veranstaltungsbetriebs der Allgemeinheit vor. Damit erfüllt das Belvedere seinen kulturellen und wissenschaftlichen Auftrag.",
            },
            {
              title: "Geschaftsführer*innen",
              desc: "Prof. Stella Rollig und Mag. Wolfgang Bergman",
            },
            {
              title: "Zuständige Aufsichtsbehörde",
              desc: "Bundesministerium fur Kunst, Kultur, öffentlichen Dienst und Sport.",
            },
            {
              title: "Kuratorium (Aufsichtsrat)",
              desc: "Kuratorium",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ImprintPage;
