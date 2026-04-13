/* eslint-disable react/jsx-key */
import CookieTable from "@/components/templates/content/cookie-table";
import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";
import WithTypeography from "@/components/templates/content/with-typography";
import { Fragment } from "react";

interface Props {}

const PrivacyPage: React.FC<Props> = () => {
  return (
    <Fragment>
      <div className="">
        <PageTitle title="Data Privacy Policy" />
        <Section contents={[]} />
        <Section
          contents={[
            "Österreichische Galerie Belvedere",
            "Valid as of 01 February 2024",
            "Österreichische Galerie Belvedere is a Scientific Institution under Austrian Public Law (“Wissenschaftliche Anstalt öffentlichen Rechts”) with its registered office in Vienna and its business address at Prinz Eugen-Straße 27, 1030 Vienna (hereinafter the “Belvedere“ or “we”).",
            <WithTypeography>
              <ol>
                <li>
                  <p>1. SCOPE OF APPLICATION</p>
                  <ol>
                    <li>
                      <p>
                        1.1 This Data Privacy Policy applies to the use of the
                        website thekiss.art (the „Website“) of Belvedere and the
                        purchase of a digital reproduction of “The Kiss” by
                        Gustav Klimt as a series of non-fungible tokens through
                        the Website (“The Kiss NFTs”).
                      </p>
                    </li>
                    <li>
                      <p>
                        1.2 Processing of personal data by the Belvedere as the
                        data controller according to Art. 4(7) GDPR is subject
                        to the General Data Protection Regulation (“GDPR”) and
                        the Austrian Data Protection Act (“DSG”).
                      </p>
                    </li>
                    <li>
                      <p>
                        1.3 Personal data means all information according to
                        Art. 4(1) GDPR that relates to an identified or
                        identifiable natural person.
                      </p>
                    </li>
                  </ol>
                </li>
                <li>
                  <p>2. DATA PROCESSING Activities</p>
                </li>
              </ol>
              <div style={{ marginLeft: 28 }}>
                <p>
                  The Belvedere processes the following personal data for the
                  following purposes:
                </p>

                <ol>
                  <li>
                    <p>2.1 Providing the Website</p>
                    <ol>
                      <li>
                        <p>
                          2.1.1 In order to be able to provide you with the
                          Website (Art. 6(1)(b) GDPR) and to be able to detect,
                          prevent and investigate attacks on the Website (Art.
                          6(1)(f) GDPR), we process the following personal data:
                        </p>
                        <ol type="a">
                          <li>URL;</li>
                          <li>Date and time you access the Website;</li>
                          <li>Name and version of the browser;</li>
                          <li>Type of the browser and settings;</li>
                          <li>Operating system; and</li>
                          <li>Referral URL.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.1.2 The legitimate interest of Belvedere is to be
                          able to detect, prevent and investigate attacks on the
                          Website and thus ward off damage from the Belvedere
                          and the users.
                        </p>
                      </li>
                      <li>
                        <p>
                          2.1.3 We store the above-mentioned personal data for
                          as long as this is necessary to provide the Website to
                          you respectively for as long as this is necessary to
                          pursue or defend legal claims, or to fulfil legal
                          retention obligations.
                        </p>
                      </li>
                      <li>
                        <p>
                          2.1.4 The provision of the above-mentioned personal
                          data is necessary for using the Website. If you do not
                          provide these personal data, you will not be able to
                          use the Website.
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.2 Purchasing NFTs</p>
                    <ol>
                      <li>
                        <p>
                          2.2.1 In order for you to be able to purchase “The
                          Kiss NFTs”, we process the following personal data
                          (Art. 6(1)(b) GDPR):
                        </p>
                        <ol>
                          <li>Your first and last name;</li>
                          <li>your email address;</li>
                          <li>your wallet address;</li>
                          <li>the time of your purchase.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.2.2 For the abovementioned purpose we store the
                          above-mentioned personal data for as long as this is
                          necessary to complete the purchase process
                          respectively for as long as this is necessary to
                          pursue or defend legal claims, or to fulfil legal
                          retention obligations (e.g. for the duration of 7
                          years according to the Austrian Tax Act).
                        </p>
                      </li>
                      <li>
                        <p>
                          2.2.3 We store the above-mentioned personal data as
                          long as it is necessary to answer the inquiry.
                        </p>
                      </li>
                      <li>
                        <p>
                          2.2.4 The provision of the above-mentioned personal
                          data is necessary for you to be able to purchase “The
                          Kiss NFTs”. If you do not provide these personal data,
                          you will not be able to purchase “The Kiss NFTs”.
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.3 Dedication</p>
                    <ol>
                      <li>
                        <p>
                          2.3.1 In order for you to be able to publish a
                          personal dedication for your “The Kiss NFT”, we
                          process the following personal data (Art. 6(1)(b)
                          GDPR):
                        </p>
                        <ol type="a">
                          <li>
                            Your first and/or last name or a nickname of your
                            choice;
                          </li>
                          <li>your email address;</li>
                          <li>your wallet address;</li>
                          <li>the message you enter on the Website.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.3.2 Where the personal dedication of a “The Kiss
                          NFT” also contains the first and/or last name or a
                          nickname of a person other than the owner of “The Kiss
                          NFT”, we process the following personal data (Art.
                          6(1)(f) GDPR):
                        </p>
                        <ol type="a">
                          <li>
                            The first and/or last name or a nickname of this
                            person;
                          </li>
                          <li>
                            The message entered by the owner of “The Kiss NFT”
                            on the Website.
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.3.3 For the abovementioned purposes we store the
                          above-mentioned personal data until the owner of the
                          respective “The Kiss NFT” changes or deletes it
                          respectively for as long as this is necessary to
                          pursue or defend legal claims, or to fulfil legal
                          retention obligations (e.g., for the duration of 7
                          years according to the Austrian Tax Act).
                        </p>
                      </li>
                      <li>
                        <p>
                          2.3.4 Our legitimate interests to process this
                          personal data is to allow owners of “The Kiss NFTs” to
                          make a gift to someone through a publicly visible
                          dedication.
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.4 Marketing Communication</p>
                    <ol>
                      <li>
                        <p>
                          2.4.1 In order to be able to provide you with
                          information about products and services of the
                          Belvedere, we process the following personal data
                          (Art. 6(1)(a) GDPR):
                        </p>
                        <ol type="a">
                          <li>your email address;</li>
                          <li>your wallet address.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.4.2 For the abovementioned purpose we store the
                          above-mentioned personal data until you withdraw your
                          consent. The withdrawal of your consent does not
                          affect the lawfulness of processing based on consent
                          before the withdrawal.
                        </p>
                      </li>
                      <li>
                        <p>
                          2.4.3 The provision of the above-mentioned personal
                          data in the context of marketing is voluntary. If you
                          do not provide these personal data in the context of
                          marketing and do not consent, you will not receive
                          marketing materials.
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.5 Use of Cookies and Social Plug-Ins</p>
                    <ol>
                      <li>
                        <p>2.5.1 Universal Analytics</p>
                        <ol type="a">
                          <li>
                            The Website uses Universal Analytics, a web
                            analytics service provided by Google LLC, Google
                            Ireland Ltd. or any other entity that directly or
                            indirectly controls, is controlled by, or is under
                            common control with, Google LLC (“Google”).
                            Universal Analytics uses “cookies”, which are text
                            files placed on your computer, to help the Website
                            to analyse how users use the Website.
                          </li>
                          <li>
                            We process your data on the basis of your consent
                            (Art. 6(1)(a) GDPR). We store the above-mentioned
                            personal data until you withdraw your consent. The
                            withdrawal of your consent does not affect the
                            lawfulness of processing based on consent before the
                            withdrawal.
                          </li>
                          <li>
                            For the purpose of analysing your use of the Website
                            and generating anonymous statistics, the following
                            personal data is processed by Google on our behalf:
                            <ol type="I">
                              <li>Time spent on the Website;</li>
                              <li>
                                Time spent on each individual page and the order
                                in which individual pages are visited;
                              </li>
                              <li>
                                Which internal links are clicked by you when
                                browsing the Website;
                              </li>
                              <li>Previously accessed websites;</li>
                              <li>First page accessed;</li>
                              <li>IP address;</li>
                              <li>Geographical location;</li>
                              <li>
                                Browser (including plug-ins) and operating
                                system;
                              </li>
                              <li>{`Screen resolution and whether Flash or Java is installed in the User's browser.`}</li>
                            </ol>
                            <p>Google places the following cookies:&nbsp;</p>
                            <CookieTable
                              headers={["Name", "Duration", "Purpose"]}
                              rows={[
                                [
                                  "_ga",
                                  "2 years",
                                  "Differentiation of individual users.",
                                ],
                                [
                                  "_gid",
                                  "24 hours",
                                  "Differentiation of individual users.",
                                ],
                                [
                                  "_gat",
                                  "10 minutes",
                                  "Reduction of the number of requests.",
                                ],
                                [
                                  "Google NID",
                                  "5 months",
                                  "Show Google Ads in Google Services for signed out users.",
                                ],
                                [
                                  "Google __Secure-3PAPISID",
                                  "2 years",
                                  "Builds a profile of website visitor interests to show relevant and personalized ads through retargeting.",
                                ],
                              ]}
                            />
                          </li>
                          <li>
                            {` On our behalf, the above-mentioned data on the use of the Website is transmitted to Google servers in the USA and stored there. This Website uses the possibility of IP anonymisation offered by Google Analytics. Your IP address is therefore shortened by Google as soon as Google receives your IP address. You can find further information on IP anonymisation at
                          https://support.google.com/analytics/answer/2763052?hl=d`}
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>2.5.2 VIMEO</p>
                        <ol type="a">
                          <li>
                            {`Belvedere uses videos of the company Vimeo on the website. The video portal is operated by Vimeo LLC, 555 West 18th Street, New York, New York 10011, USA. With the help of a plug-in, we can show you interesting video material directly on our website. Certain data may be transferred from you to Vimeo in the process. You can find more information on data processing by Vimeo at
                          https://vimeo.zendesk.com/hc/de/sections/203915088-Datenschutz`}
                          </li>
                          <li>
                            Vimeo places the following cookies:
                            <CookieTable
                              headers={["Name", "Duration", "Purpose"]}
                              rows={[
                                [
                                  "Vimeo Player",
                                  "2 years",
                                  "Cookies enabling video player experience",
                                ],
                                [
                                  "Vimeo vuid",
                                  "3 hours",
                                  "Cookeis enabling video player experience",
                                ],
                              ]}
                            />
                          </li>
                          <li>
                            When you call up a web page on our website that has
                            a Vimeo video embedded, your browser connects to the
                            Vimeo servers. This results in a data transfer. This
                            data is collected, stored and processed on the Vimeo
                            servers. Regardless of whether you have a Vimeo
                            account or not, Vimeo collects data about you. This
                            includes your IP address, technical information
                            about your browser type, operating system or very
                            basic device information. Furthermore, Vimeo stores
                            information about which website you use the Vimeo
                            service and what actions (web activities) you
                            perform on our website. This web activity includes,
                            for example, session duration, bounce rate or which
                            button you clicked on our website with the built-in
                            Vimeo function.
                          </li>
                          <li>
                            If you are logged in to Vimeo as a registered
                            member, more data can usually be collected as more
                            cookies may have already been set in your browser.
                            In addition, your actions on our website are
                            directly linked to your Vimeo account. To prevent
                            this, you must log out of Vimeo while “surfing” on
                            our website.
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.5.3 Display & Video 360
                          <ol type="a">
                            <li>
                              Display & Video 360 is a tool provided by Google
                              for planning campaigns, designing and managing
                              creative, organizing and applying audience data,
                              finding and buying inventory, and measuring and
                              optimizing campaigns. We use Display & Video 360
                              services on the basis of a data protection
                              agreement pursuant to Art. 28 GDPR concluded with
                              Google.
                            </li>
                            <li>
                              We process your data on the basis of your consent
                              (Art. 6(1)(a) GDPR). We store the above-mentioned
                              personal data until you withdraw your consent. The
                              withdrawal of your consent does not affect the
                              lawfulness of processing based on consent before
                              the withdrawal.{" "}
                            </li>
                            <li>
                              For the purpose of measuring and optimizing our
                              campaigns, Google processes the following personal
                              data on our behalf
                              <ol type="i">
                                <li>
                                  Online identifiers, including cookie
                                  identifiers, internet protocol addresses and
                                  device identifiers;
                                </li>
                                <li>precise location data;</li>
                                <li>client identifiers;</li>
                              </ol>
                            </li>
                            <li>
                              For more information please see under
                              https://privacy.google.com/businesses/adsservices/
                            </li>
                          </ol>
                        </p>
                      </li>
                      <li>
                        <p>
                          2.5.4 Campaign Manager 360
                          <ol type="a">
                            <li>
                              Campaign Manager 360 is a web-based ad management
                              system that helps us manage our digital campaigns
                              across websites and mobile. We use Campaign
                              Manager 360 services on the basis of a data
                              protection agreement pursuant to Art. 28 GDPR
                              concluded with Google.
                            </li>
                            <li>
                              We process your data on the basis of your consent
                              (Art. 6(1)(a) GDPR). We store the above-mentioned
                              personal data until you withdraw your consent. The
                              withdrawal of your consent does not affect the
                              lawfulness of processing based on consent before
                              the withdrawal.
                            </li>
                            <li>
                              For the purpose of ad serving, targeting,
                              verification, and reporting, Google processes the
                              following personal data on our behalf:
                              <ol type="i">
                                <li>
                                  Online identifiers, including cookie
                                  identifiers, internet protocol addresses and
                                  device identifiers;
                                </li>
                                <li>precise location data;</li>
                                <li>client identifiers</li>
                              </ol>
                            </li>
                            <li>
                              For more information please see under
                              https://privacy.google.com/businesses/adsservices/
                            </li>
                          </ol>
                        </p>
                      </li>
                    </ol>
                  </li>
                </ol>
              </div>
              <ol>
                <li>
                  <p>3. Recipients and Data Transers</p>
                  <ol>
                    <li>
                      <p>
                        3.1 We instruct data processors who perform services on
                        our behalf. The processors may only process the data
                        provided to them in accordance with our instructions and
                        only to the extent necessary to perform services for us.
                        We contractually oblige these processors to guarantee
                        the confidentiality and security of the personal data
                        processed within the scope of the contract.
                      </p>
                    </li>
                    <li>
                      <p>
                        3.2 The level of data protection in other countries
                        outside the European Economic Area (“EEA”) may not be
                        the same as within the EEA. However, we will only
                        transfer your personal data to countries for which the
                        European Commission has decided that they have an
                        adequate level of data protection or we will take
                        measures to ensure that all recipients in third
                        countries guarantee an adequate level of data
                        protection. To this end, we conclude, for example, the
                        standard contractual clauses issued by the European
                        Commission with these recipients. On request we will
                        provide you with the concluded standard contractual
                        clauses. For this purpose, please contact us using the
                        contact details provided above.
                      </p>
                    </li>
                  </ol>
                </li>
              </ol>
              <div style={{ marginLeft: 28 }}>
                <p>4. Rights according to the GDPR</p>
                <ol>
                  <li>
                    <p>
                      4.1 The GDPR grants you as a data subject the following
                      rights:
                    </p>
                    <ol>
                      <li>
                        <p>
                          4.1.1 The right of access according to Art. 15 GDPR
                          regarding the personal data processed by Belvedere.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.2 The right of rectification according to Art. 16
                          GDPR, the right of erasure according to Art. 17 GDPR
                          and the right to restriction of processing according
                          to Art. 18 GDPR.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.3 The right of data portability according to Art.
                          20 GDPR.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.4 The right of objection according to Art. 21
                          GDPR.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.5 The right to appeal to the competent data
                          protection authority in accordance with Art. 77 GDPR.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.6 You may revoke your consent to the processing of
                          personal data at any time. Please note that the
                          revocation is only effective for the future.
                          Processing that took place before the revocation is
                          not affected.
                        </p>
                      </li>
                    </ol>
                  </li>
                </ol>
              </div>
            </WithTypeography>,
          ]}
        />
      </div>

      <div className="">
        <PageTitle title="DATENSCHUTZ" />
        <Section
          contents={[
            "Österreichische Galerie Belvedere",
            "Gültig ab dem 01. Februar 2024",
            `Die Österreichische Galerie Belvedere ist eine Wissenschaftliche Anstalt öffentlichen Rechts mit Sitz in Wien und der Geschäftsanschrift Prinz Eugen-Straße 27, 1030 Wien (im Folgenden „Belvedere" oder „wir").`,
            <WithTypeography>
              <ol>
                <li>
                  <p>1. ANWENDUNGSBEREICH</p>
                  <ol>
                    <li>
                      <p>
                        {`1.1 Diese Datenschutzrichtlinie gilt für die Nutzung der Website thekiss.art (die "Website") von Belvedere und den Kauf einer digitalen Reproduktion des "Der Kuss" von Gustav Klimt in Form einer Serie von non-fungible Token über die Website ("The Kiss NFTs").`}
                      </p>
                    </li>
                    <li>
                      <p>
                        {`1.2 Die Verarbeitung personenbezogener Daten durch Belvedere als Verantwortlicher im Sinne von Art. 4 (7) DSGVO unterliegt der Allgemeinen Datenschutzverordnung ("DSGVO") und dem österreichischen Datenschutzgesetz ("DSG")`}
                      </p>
                    </li>
                    <li>
                      <p>
                        1.3 Personenbezogene Daten sind alle Informationen im
                        Sinne von Art. 4 (1) DSGVO, die sich auf eine
                        identifizierte oder identifizierbare natürliche Person
                        beziehen.
                      </p>
                    </li>
                  </ol>
                </li>
                <li>
                  <p>2. DATENVERARBEITUNG Aktivitäten</p>
                </li>
              </ol>
              <div style={{ marginLeft: 28 }}>
                <p>
                  Das Belvedere verarbeitet die folgenden personenbezogenen
                  Daten zu den folgenden Zwecken:
                </p>

                <ol>
                  <li>
                    <p>2.1 Bereitstellung der Website</p>
                    <ol>
                      <li>
                        <p>
                          {`2.1.1 Um Ihnen die Website zur Verfügung stellen zu können (Art. 6(1)(b) DSGVO) und um Angriffe auf die Website erkennen, verhindern und untersuchen zu können (Art. 6(1)(f) DSGVO), verarbeiten wir die folgenden personenbezogenen Daten:`}
                        </p>
                        <ol type="a">
                          <li>URL;</li>
                          <li>
                            Datum und Uhrzeit Ihres Zugriffs auf die Website;
                          </li>
                          <li>Name und Version des Browsers;</li>
                          <li>Typ des Browsers und Einstellungen;</li>
                          <li>Betriebssystem; und</li>
                          <li>Verweis-URL.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          {`2.1.2 Das berechtigte Interesse von Belvedere besteht darin, Angriffe auf die Website erkennen, verhindern und untersuchen zu können und damit Schaden vomnBelvedere und den Nutzern abzuwenden.`}
                        </p>
                      </li>
                      <li>
                        <p>
                          {`2.1.3 Wir speichern die oben genannten personenbezogenen Daten so lange, wie dies erforderlich ist, um Ihnen die Website zur Verfügung zu stellen bzw. so lange, wie dies erforderlich ist, um Rechtsansprüche zu verfolgen oder abzuwehren oder um gesetzliche Aufbewahrungspflichten zu erfüllen.`}
                        </p>
                      </li>
                      <li>
                        <p>
                          {`2.1.4 Die Bereitstellung der oben genannten personenbezogenen Daten ist für die Nutzung der Website erforderlich. Wenn Sie diese personenbezogenen Daten nicht bereitstellen, können Sie die Website nicht nutzen.`}
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.2 Kauf von NFTs</p>
                    <ol>
                      <li>
                        <p>
                          {`2.2.1 Um Ihnen den Kauf von "The Kiss NFTs" zu ermöglichen, verarbeiten wir die folgenden personenbezogenen Daten (Art. 6(1)(b) DSGVO):`}
                        </p>
                        <ol>
                          <li>Ihr Vor- und Nachname;</li>
                          <li>Ihre E-Mail Adresse;</li>
                          <li>Ihre Wallet-Adresse;</li>
                          <li>Zeitpunkt des Kaufs.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          {`2.2.2 Zu dem vorgenannten Zweck speichern wir die vorgenannten personenbezogenen Daten so lange, wie dies zur Abwicklung des Kaufvorgangs bzw. zur Verfolgung oder Abwehr von Rechtsansprüchen oder zur Erfüllung gesetzlicher Aufbewahrungspflichten (z.B. für die Dauer von 7 Jahren nach der Bundesabgabenordnung) erforderlich ist.`}
                        </p>
                      </li>
                      <li>
                        <p>
                          2.2.3 Wir speichern die vorgenannten personenbezogenen
                          Daten so lange, wie es für die Beantwortung der
                          Anfrage erforderlich ist.
                        </p>
                      </li>
                      <li>
                        <p>
                          {`2.2.4 Die Bereitstellung der oben genannten persönlichen Daten ist notwendig, damit Sie "The Kiss NFTs" kaufen können. Wenn Sie diese persönlichen Daten nicht zur Verfügung stellen, können Sie "The Kiss NFTs" nicht kaufen.`}
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.3 Widmung</p>
                    <ol>
                      <li>
                        <p>
                          {`2.3.1 Damit Sie eine persönliche Widmung für Ihr "The Kiss NFT" veröffentlichen können, verarbeiten wir die folgenden personenbezogenen Daten (Art. 6(1)(b) DSGVO):`}
                        </p>
                        <ol type="a">
                          <li>
                            Ihr Vor- und/oder Nachname oder ein Spitzname Ihrer
                            Wahl;
                          </li>
                          <li>Ihre E-Mail Adresse;</li>
                          <li>Ihre Brieftaschenadresse;</li>
                          <li>
                            die Nachricht, die Sie auf der Website eingeben.
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          {`2.3.2 Wenn die persönliche Widmung eines "The Kiss NFT" auch den Vor- und/oder Nachnamen oder einen Spitznamen einer anderen Person als des Inhabers des "The Kiss NFT" enthält, verarbeiten wir die folgenden personenbezogenen Daten (Art. 6(1)(f) DSGVO):`}
                        </p>
                        <ol type="a">
                          <li>
                            Der Vor- und/oder Nachname oder ein Spitzname dieser
                            Person;
                          </li>
                          <li>
                            {`Die vom Eigentümer des "The Kiss NFT" auf der Website eingegebene Nachricht.`}
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          {`2.3.3 Zu den vorgenannten Zwecken speichern wir die oben genannten personenbezogenen Daten, bis der Inhaber der jeweiligen "The Kiss NFT" diese ändert oder löscht bzw. solange dies zur Verfolgung oder Abwehr von Rechtsansprüchen oder zur Erfüllung gesetzlicher Aufbewahrungspflichten (z.B. für die Dauer von 7 Jahren nach der österreichischen Bundesabgabenordnung) erforderlich ist.`}
                        </p>
                      </li>
                      <li>
                        <p>
                          {`2.3.4 Unser berechtigtes Interesse an der Verarbeitung dieser personenbezogenen Daten besteht darin, den Eigentümern von "The Kiss NFTs" die Möglichkeit zu geben, jemandem durch eine öffentlich sichtbare Widmung ein Geschenk zu machen.`}
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.4 Marketing-Kommunikation</p>
                    <ol>
                      <li>
                        <p>
                          {`2.4.1 Um Ihnen Informationen über Produkte und Dienstleistungen des Belvedere zukommen lassen zu können, verarbeiten wir die folgenden personenbezogenen Daten (Art. 6(1)(a) DSGVO):`}
                        </p>
                        <ol type="a">
                          <li>Ihre E-Mail Adresse;</li>
                          <li>Ihre Wallet-Adresse.</li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          {`2.4.2 Zu dem vorgenannten Zweck speichern wir die oben genannten personenbezogenen Daten, bis Sie Ihre Einwilligung widerrufen. Durch den Widerruf Ihrer Einwilligung wird die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung nicht berührt.`}
                        </p>
                      </li>
                      <li>
                        <p>
                          {`2.4.3 Die Bereitstellung der oben genannten personenbezogenen Daten im Rahmen des Marketings ist freiwillig. Wenn Sie diese personenbezogenen Daten im Rahmen des Marketings nicht angeben und nicht zustimmen, erhalten Sie kein Marketingmaterial`}
                        </p>
                      </li>
                    </ol>
                  </li>
                  <li>
                    <p>2.5 Verwendung von Cookies und Social Plug-Ins</p>
                    <ol>
                      <li>
                        <p>2.5.1 Universal Analytics</p>
                        <ol type="a">
                          <li>
                            {`Die Website verwendet Universal Analytics, einen Webanalysedienst, der von Google LLC, Google Ireland Ltd. oder anderen Unternehmen, die Google LLC direkt oder indirekt kontrollieren, von ihr kontrolliert werden oder unter gemeinsamer Kontrolle mit ihr stehen ("Google"), bereitgestellt wird. Universal Analytics verwendet sog. "Cookies", Textdateien, die auf Ihrem Computer gespeichert werden und die eine Analyse der Benutzung der Website durch Sie ermöglichen.`}
                          </li>
                          <li>
                            {`Wir verarbeiten Ihre Daten auf der Grundlage Ihrer Einwilligung (Art. 6(1)(a) DSGVO). Wir speichern die oben genannten personenbezogenen Daten, bis Sie Ihre Einwilligung widerrufen. Durch den Widerruf Ihrer Einwilligung wird die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung nicht berührt.`}
                          </li>
                          <li>
                            {`Um Ihre Nutzung der Website zu analysieren und anonyme Statistiken zu erstellen, werden die folgenden personenbezogenen Daten von Google in unserem Auftrag verarbeitet:`}
                            <ol type="I">
                              <li>Auf der Website verbrachte Zeit;</li>
                              <li>
                                {`Zeit, die auf jeder einzelnen Seite verbracht wird, und die Reihenfolge, in der die einzelnen Seiten besucht werden;`}
                              </li>
                              <li>
                                welche internen Links von Ihnen beim Besuch der
                                Website angeklickt werden;
                              </li>
                              <li>Zuvor aufgerufene Websites;</li>
                              <li>Erste aufgerufene Seite;</li>
                              <li>IP-Adresse;</li>
                              <li>Geografischer Standort;</li>
                              <li>
                                Browser (einschließlich Plug-ins) und
                                Betriebssystem;
                              </li>
                              <li>{`Bildschirmauflösung und ob Flash oder Java im Browser des Nutzers installiert ist.`}</li>
                            </ol>
                            <p>Google setzt die folgenden Cookies: &nbsp;</p>
                            <CookieTable
                              headers={["Name", "Dauer", "Zweck"]}
                              rows={[
                                [
                                  "_ga",
                                  "2 Jahre",
                                  "Differenzierung der einzelnen Nutzer.",
                                ],
                                [
                                  "_gid",
                                  "24 Stunden",
                                  "Differenzierung der einzelnen Nutzer.",
                                ],
                                [
                                  "_gat",
                                  "10 Minuten",
                                  "Verringerung der Anzahl der Anfragen.",
                                ],
                                [
                                  "Google NID",
                                  "5 Monate",
                                  "Google-Anzeigen in Google Services für abgemeldete Nutzer anzeigen. ",
                                ],
                                [
                                  "Google __Secure-3PAPISID",
                                  "2 Jahre",
                                  "Erstellt ein Profil der Interessen von Website-Besuchern, um durch Retargeting relevante und personalisierte Werbung anzuzeigen.",
                                ],
                              ]}
                            />
                          </li>
                          <li>
                            {`In unserem Auftrag werden die vorgenannten Daten über die Nutzung der Website an Google-Server in den USA übertragen und dort gespeichert. Diese Website nutzt die von Google Analytics angebotene Möglichkeit der IP-Anonymisierung. Ihre IP-Adresse wird daher von Google gekürzt, sobald Google Ihre IP-Adresse erhält. Weitere Informationen zur IP-Anonymisierung finden Sie unter 
                            https://support.google.com/analytics/answer/2763052?hl=de`}
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>2.5.2 VIMEO</p>
                        <ol type="a">
                          <li>
                            {`Belvedere nutzt auf der Website Videos der Firma Vimeo. Das Videoportal wird betrieben von Vimeo LLC, 555 West 18th Street, New York, New York 10011, USA. Mit Hilfe eines Plug-Ins können wir Ihnen interessantes Videomaterial direkt auf unserer Website zeigen. Dabei können bestimmte Daten von Ihnen an Vimeo übermittelt werden. Weitere Informationen zur Datenverarbeitung durch Vimeo finden Sie unter 
                          https://vimeo.zendesk.com/hc/de/sections/203915088-Datenschutz`}
                          </li>
                          <li>
                            Vimeo setzt die folgenden Cookies:
                            <CookieTable
                              headers={["Name", "Dauer", "Zweck"]}
                              rows={[
                                [
                                  "Vimeo-Spieler",
                                  "2 Jahre",
                                  "Cookies für den Videoplayer",
                                ],
                                [
                                  "Vimeo vuid",
                                  "3 Stunden",
                                  "Cookies für den Videoplayer",
                                ],
                              ]}
                            />
                          </li>
                          <li>
                            {`Wenn Sie eine Seite auf unserer Website aufrufen, in die ein Vimeo-Video eingebettet ist, stellt Ihr Browser eine Verbindung zu den Servern von Vimeo her. Dabei kommt es zu einer Datenübertragung. Diese Daten werden auf den Vimeo-Servern erhoben, gespeichert und verarbeitet. Unabhängig davon, ob Sie ein Vimeo-Konto haben oder nicht, sammelt Vimeo Daten über Sie. Dazu gehören Ihre IP-Adresse, technische Informationen über Ihren Browsertyp, Ihr Betriebssystem oder ganz einfache Geräteinformationen. Außerdem speichert Vimeo Informationen darüber, auf welcher Website Sie den Vimeo-Dienst nutzen und welche Aktionen (Webaktivitäten) Sie auf unserer Website durchführen. Zu diesen Webaktivitäten gehören zum Beispiel die Sitzungsdauer, die Absprungrate oder welche Schaltfläche Sie auf unserer Website mit der eingebauten Vimeo-Funktion angeklickt haben.`}
                          </li>
                          <li>
                            {`Wenn Sie als registriertes Mitglied bei Vimeo eingeloggt sind, können in der Regel mehr Daten erfasst werden, da in Ihrem Browser möglicherweise bereits mehr Cookies gesetzt wurden. Außerdem werden Ihre Aktionen auf unserer Website direkt mit Ihrem Vimeo-Konto verknüpft. Um dies zu verhindern, müssen Sie sich während des "Surfens" auf unserer Website bei Vimeo abmelden.`}
                          </li>
                        </ol>
                      </li>
                      <li>
                        <p>
                          2.5.3 Display & Video 360
                          <ol type="a">
                            <li>
                              {`Display & Video 360 ist ein von Google bereitgestelltes Tool für die Planung von Kampagnen, das Design und die Verwaltung von Kreativen, die Organisation und Anwendung von Zielgruppendaten, die Suche und den Kauf von Bestand sowie die Messung und Optimierung von Kampagnen. Wir nutzen die Dienste von Display & Video 360 auf der Grundlage eines mit Google abgeschlossenen Datenschutzvertrages gemäß Art. 28 DSGVO.`}
                            </li>
                            <li>
                              {`Wir verarbeiten Ihre Daten auf der Grundlage Ihrer Einwilligung (Art. 6(1)(a) DSGVO). Wir speichern die oben genannten personenbezogenen Daten, bis Sie Ihre Einwilligung widerrufen. Durch den Widerruf Ihrer Einwilligung wird die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung nicht berührt.`}
                            </li>
                            <li>
                              {`Zum Zwecke der Messung und Optimierung unserer Kampagnen verarbeitet Google in unserem Auftrag die folgenden personenbezogenen Daten:`}
                              <ol type="i">
                                <li>
                                  {`Online-Kennungen, einschließlich Cookie-Kennungen, Internetprotokolladressen und Gerätekennungen;`}
                                </li>
                                <li>genaue Standortdaten;</li>
                                <li>Kundenidentifikatoren;</li>
                              </ol>
                            </li>
                            <li>
                              Für weitere Informationen siehe unter
                              https://privacy.google.com/businesses/adsservices/
                            </li>
                          </ol>
                        </p>
                      </li>
                      <li>
                        <p>
                          2.5.4 Campaign Manager 360
                          <ol type="a">
                            <li>
                              {`Campaign Manager 360 ist ein webbasiertes Anzeigenverwaltungssystem, das uns bei der Verwaltung unserer digitalen Kampagnen auf Websites und Mobilgeräten unterstützt. Wir nutzen die Dienste von Campaign Manager 360 auf der Grundlage einer mit Google abgeschlossenen Datenschutzvereinbarung gemäß Art. 28 DSGVO.`}
                            </li>
                            <li>
                              {`Wir verarbeiten Ihre Daten auf der Grundlage Ihrer Einwilligung (Art. 6(1)(a) DSGVO). Wir speichern die oben genannten personenbezogenen Daten, bis Sie Ihre Einwilligung widerrufen. Durch den Widerruf Ihrer Einwilligung wird die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung nicht berührt.`}
                            </li>
                            <li>
                              {`Zum Zwecke der Anzeigenschaltung, des Targetings, der Überprüfung und der Berichterstattung verarbeitet Google in unserem Auftrag die folgenden personenbezogenen Daten:`}
                              <ol type="i">
                                <li>
                                  {`Online-Kennungen, einschließlich Cookie-Kennungen, Internetprotokolladressen und Gerätekennungen;`}
                                </li>
                                <li>genaue Standortdaten;</li>
                                <li>Kundenidentifikatoren;</li>
                              </ol>
                            </li>
                            <li>
                              Weitere Informationen finden Sie unter
                              https://privacy.google.com/businesses/adsservices/
                            </li>
                          </ol>
                        </p>
                      </li>
                    </ol>
                  </li>
                </ol>
              </div>
              <ol>
                <li>
                  <p>3. Empfänger und Datenübermittler</p>
                  <ol>
                    <li>
                      <p>
                        {`3.1 Wir beauftragen Datenverarbeiter, die in unserem Auftrag Leistungen erbringen. Die Auftragsverarbeiter dürfen die ihnen überlassenen Daten nur nach unseren Weisungen und nur insoweit verarbeiten, als dies zur Erbringung von Leistungen für uns erforderlich ist. Wir verpflichten diese Auftragsverarbeiter vertraglich, die Vertraulichkeit und Sicherheit der im Rahmen des Vertrages verarbeiteten personenbezogenen Daten zu gewährleisten.`}
                      </p>
                    </li>
                    <li>
                      <p>
                        {`3.2 Das Datenschutzniveau in anderen Ländern außerhalb des Europäischen Wirtschaftsraums ("EWR") ist möglicherweise nicht dasselbe wie innerhalb des EWR. Wir werden Ihre personenbezogenen Daten jedoch nur in Länder übermitteln, für die die Europäische Kommission entschieden hat, dass sie ein angemessenes Datenschutzniveau aufweisen, oder wir werden Maßnahmen ergreifen, um sicherzustellen, dass alle Empfänger in Drittländern ein angemessenes Datenschutzniveau gewährleisten. Zu diesem Zweck schließen wir mit diesen Empfängern beispielsweise die von der Europäischen Kommission herausgegebenen Standardvertragsklauseln ab. Auf Anfrage stellen wir Ihnen die abgeschlossenen Standardvertragsklauseln zur Verfügung. Wenden Sie sich dazu bitte an die oben angegebenen Kontaktdaten.`}
                      </p>
                    </li>
                  </ol>
                </li>
              </ol>
              <div style={{ marginLeft: 28 }}>
                <p>4. Rechte nach der Datenschutz-Grundverordnung</p>
                <ol>
                  <li>
                    <p>
                      4.1 Die DSGVO gewährt Ihnen als betroffene Person die
                      folgenden Rechte
                    </p>
                    <ol>
                      <li>
                        <p>
                          4.1.1 Das Recht auf Auskunft gemäß Art. 15 DSGVO
                          bezüglich der von Belvedere verarbeiteten
                          personenbezogenen Daten
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.2 Das Recht auf Berichtigung nach Art. 16 DSGVO,
                          das Recht auf Löschung gemäß Art. 17 DSGVO und das
                          Recht auf Einschränkung der Verarbeitung gemäß Art. 18
                          DSGVO.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.3 Das Recht auf Datenübertragbarkeit gemäß Art. 20
                          DSGVO.
                        </p>
                      </li>
                      <li>
                        <p>4.1.4 Das Widerspruchsrecht nach Art. 21 DSGVO.</p>
                      </li>
                      <li>
                        <p>
                          4.1.5 Das Recht auf Beschwerde bei der zuständigen
                          Datenschutzbehörde gemäß Art. 77 DSGVO.
                        </p>
                      </li>
                      <li>
                        <p>
                          4.1.6 Sie können Ihre Einwilligung in die Verarbeitung
                          personenbezogener Daten jederzeit widerrufen. Bitte
                          beachten Sie, dass der Widerruf nur für die Zukunft
                          wirksam ist. Verarbeitungen, die vor dem Widerruf
                          stattgefunden haben, sind davon nicht betroffen.
                        </p>
                      </li>
                    </ol>
                  </li>
                </ol>
              </div>
            </WithTypeography>,
          ]}
        />
      </div>
    </Fragment>
  );
};

export default PrivacyPage;
