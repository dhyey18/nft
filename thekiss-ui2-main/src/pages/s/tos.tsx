/* eslint-disable react/jsx-key */
import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";
import { Fragment } from "react";

interface Props {}

const TosPage: React.FC<Props> = () => {
  return (
    <Fragment>
      <div className="">
        <PageTitle title="Terms of Service" />
        <Section
          title="1. General"
          contents={[
            `1.1 - The Österreichische Galerie Belvedere is a Scientific Institution under Austrian Public Law (“Wissenschaftliche Anstalt öffentlichen Rechts”) with its registered office in Vienna and its business address at Prinz Eugen-Straße 27, 1030 Vienna (hereinafter the “Belvedere“).`,
            `1.2 - These Terms of Service (“ToS”) apply to the use of the website thekiss.art as operated and provided by the Belvedere (the “Website”) and the purchase of “The Kiss” NFTs through the Website.`,
            `1.3 - The Belvedere offers for sale a digital reproduction of "The Kiss" by Gustav Klimt as a series of non-fungible tokens (“The Kiss NFT(s)“). Each The Kiss NFT is unique and not reproducible. The Belvedere uses state-of-the-art technology to divide the digital reproduction of "The Kiss" by Gustav Klimt into a 100x100 grid and breaks down the artwork into 10.000 (ten thousand) high-quality resolution pieces to be minted as NFTs. Each The Kiss NFT represents one unique piece of the 10,000 pieces collection.`,
          ]}
        />
        <Section
          title="2. Use of the Website"
          contents={[
            `2.1 - The Website is operated by Belvedere. The Website can generally be viewed without registration.`,
            `2.2 - The Website and any services provided over the Website are provided “as is” and “as available” without warranty of any kind.`,
            `2.3 - You may not use the Website for any illegal or unauthorized purpose nor may you, in the use of the Website, violate any laws in your jurisdiction (including but not limited to copyright laws).`,
          ]}
        />
        <Section
          title="3. Purchase of “The Kiss NFT”"
          contents={[
            "3.1 - The purchase of “The Kiss NFT” is only possible after successful registration on the Website. Registration requires the verification of your e-mail address. By confirming your e-mail address, you also agree to these ToS.",
            "3.2 - Registration on the Website is only permitted to natural persons, provided they have reached at least the age of majority in your state or province of residence.",
            "3.3 - Registration on the Website must be done by truthfully providing your full name. The user is obligated to update his personal data before purchasing “The Kiss NFT”. Registration with incorrect data is not permitted and may lead to exclusion from the “The Kiss NFT” purchase phase. Belvedere reserves the right to delete accounts created with one-time email addresses (so-called 'disposable email addresses'). The user is liable for the consequences of providing incomplete or incorrect information.",
            "3.4 - A person may only register once as a user on the Website and confirms with the registration that he/she is not yet registered.",
            "3.5 - You have no right to purchase “The Kiss NFT”. The Belvedere has the right to refuse the sale of “The Kiss NFT” to you without giving reasons. All data entered up to this point will be deleted by Belvedere.",
            "3.6 - “The Kiss NFTs” will be allocated at random, you have no right to purchase one or more specific “The Kiss NFTs”. The maximum account of „The Kiss NFTs“ per wallet are 5.",
          ]}
        />
        <Section
          title="4. Minting and issuing of “The Kiss NFTs”"
          contents={[
            `4.1 - The Belvedere is the issuer of 'The Kiss' NFTs. 'Mint' or 'Minting' 'The Kiss NFTs' is referring to you, as the user, buying 'The Kiss NFTs'.`,
            `4.2 - 'The Kiss NFTs' will only be issued to users having purchased and paid for the number of 'The Kiss NFTs' within 24 hours after having received a purchase offer. Please note that there may be a delay in updating your NFT when paying by bank or PayPal transfer. The update for NFTs occurs every Friday.`,
            `4.3 - 'The Kiss NFTs' will be transferred to the Ethereum wallet address you indicated on the Website. The Belvedere has no obligation to verify your Ethereum wallet address and shall assume no liability whatsoever resulting from an incorrect Ethereum wallet address. By transferring the purchased 'The Kiss' NFT to the Ethereum wallet address provided by you on the Website, the Belvedere has fulfilled its obligation to issue 'The Kiss NFTs' to you.`,
          ]}
        />

        <Section
          title="5. Ownership over “The Kiss NFTs” and responsibility for the user’s wallet"
          contents={[
            "5.1 - When you purchase 'The Kiss NFTs', you own a specific fraction of the digitalized artwork. The ownership is transferred to you on the Ethereum blockchain for the individual piece of art. Each 'The Kiss NFT' is marked with a unique number and is an NFT on the Ethereum blockchain. Ownership of the NFT is ruled entirely by the smart contract and the Ethereum network terms.",
            "5.2 - Users are solely and entirely responsible for the safety and management of their own private Ethereum wallets and validating all transactions and contracts generated following the purchase of 'The Kiss NFTs'.",
            "5.3 - Since the 'The Kiss NFT' smart contract runs on the Ethereum network, there is no possibility to undo, reverse, or restore any transactions involving 'The Kiss NFTs'.",
          ]}
        />
        <Section
          title="6. License to use 'The Kiss NFT'"
          contents={[
            `6.1 - Subject to your continued compliance with these ToS and contingent on the full payment of the purchase price, the Belvedere grants you an exclusive, worldwide, indefinite, irrevocable, non-sublicensable, and transferable license to use the 'The Kiss NFT(s)' purchased by you (the 'License'). In particular, you are allowed to make available your 'The Kiss NFT' in your wallet, to show it in metaverse galleries, download it, or print it. You are also allowed to print your certificate provided by Belvedere. 'The Kiss NFTs' do not grant any rights to the analogue work of art.`,
            `6.2 - Ownership of the ’The Kiss NFTs’ you purchased gives you the right to attach your name (and the name of another person, if you wish so) on the Website relating to your ’The Kiss NFTs’. The entry may be changed or deleted any time. The entry does in no way portray the actual ownership status of the corresponding ’The Kiss NFT’.`,
            `6.3 - The License only applies to the extent that you continue to own the ’The Kiss NFTs' you purchased. If at any time you transfer ownership of your 'The Kiss NFTs' to someone else (gift, resale, inheritance etc), you transfer the License to your rightful successor and your rightful successor will enjoy the same License with the same rights and limitations as granted to you. If you otherwise dispose of your 'The Kiss NFTs' for any reason, the License will immediately expire without notice, and you will have no further right to your 'The Kiss NFTs'.`,
            `6.4 - The License terminates immediately and without notice if a sale of a 'The Kiss NFTs' is reversed for any reason.`,
            `6.5 - You are not allowed to modify your 'The Kiss NFTs' in any way.`,
          ]}
        />
        <Section
          title="7. Intellectual property rights (IP rights)"
          contents={[
            `7.1 - Other than the above-granted rights to use the 'The Kiss NFTs' purchased by you, all content, information, and materials contained on the Website, including but not limited to trademarks, logos, brands, names, designs, texts, slogans, graphics, pictures, data, software, files, or the overall appearance of the website are the exclusive property of the Belvedere and/or artèQ or their licensors or contract partners. No license to any of these proprietary rights will be granted to you unless expressly stated in these ToS. You agree not to take any actions that are contrary or to the detriment of these ownership interests.`,
          ]}
        />
        <Section
          title="8. Dedication"
          contents={[
            "8.1 - When you choose to make a personal statement with your ’The Kiss NFT’, the Belvedere will publish your name, a message to a recipient of your choice, and the recipient’s name on the Website [thekiss.art/search] next to your ’The Kiss’ NFT’ (the ’Dedication’) until you or a future owner of the respective ’The Kiss NFT’ removes or changes the name, the message to the recipient, and the recipient’s name. For further information please review the Website’s FAQ section.",
            "8.2 - Your Dedication must not contain information or language in violation of the law or in violation of the rights of third parties (e.g. the rights of the recipient of the message). In case you publish personal information of a third party in your Dedication (e.g. the recipient’s full name), you undertake to obtain his/her consent prior to making your Dedication. In case you violate the aforementioned rules, the Belvedere reserves the right to delete your Dedication without notice at any time.",
            "8.3 - You are solely responsible and fully liable in accordance with the applicable law for the information that you include in your Dedication. In particular, you are liable to the Belvedere in accordance with the applicable law for any damages incurred due to false, offensive, discriminative, or otherwise illegal information that you include in your Dedication, including violations of these ToS and the applicable data protection laws.",
            "8.4 - The Belvedere shall not be liable for the content distributed in the Dedication. Furthermore, the Belvedere shall not be liable for any damages caused as a result of such content, except in the event that such damages are the result of intentional conduct on the part of the Belvedere’s legal representatives or officers. The Belvedere does not have any duty of care, protection or warning regarding the lawful usability of the Dedication. In any case, the Belvedere is not obliged to check the content of the Dedication for their legal conformity.",
          ]}
        />
        <Section
          title="9. Fees, Payment"
          contents={[
            "9.1 - You may pay for your purchase of 'The Kiss NFTs' in EUR or in ETH. The purchase price is the price indicated on the Website, including VAT.",
            "9.2 - If you choose to purchase a 'The Kiss NFTs' through our Website, any financial transactions that you engage in will be processed exclusively by an external payment service provider or through the Ethereum network. The external service provider may charge fees for its service. For payments made through the Ethereum network, you will be charged a GasFee by the Ethereum network.",
            "9.3 - The Belvedere will have no insight into or control over any payments or transactions on the Ethereum network. The Belvedere has no ability to reverse any transactions made on the Ethereum network. As a result, we will have no liability to you as the user or any third party for any claims, damages, or losses that may occur as a result of any transaction, Mint, or purchase that you engage or any other transactions that you conduct through the Ethereum Network.",
          ]}
        />
        <Section
          title="10. Royalties"
          contents={[
            "10.1 - For each subsequent sale of a 'The Kiss NFT', the Belvedere shall receive a share of the net sales price in the amount of 10% ('Royalties'). The net sales price shall be understood to be the sales price paid by any subsequent purchase of a 'The Kiss NFT' without VAT. Any subsequent seller of the NFT must take this into account when reselling a 'The Kiss NFT' and inform the purchaser accordingly.",
          ]}
        />
        <Section
          title="11. Warranty"
          contents={[
            "11.1 - You have statutory warranty rights in accordance with the applicable law.",
          ]}
        />
        <Section
          title="12. No guarantees or future promises"
          contents={[
            "12.1 - You agree that your purchase of a 'The Kiss NFT' from our initial launch of 10,000 NFTs is all you are guaranteed to receive with your initial purchase, whether through primary or secondary channels. Any future benefits are ancillary to this purchase and not to be taken into consideration with your initial purchase.",
            "12.2 - 'The Kiss NFTs' were created purely as collectibles, not as investment vehicles or substitutes for cryptocurrency. We make absolutely no promise or guarantee that 'The Kiss NFTs' will subsequently retain monetary value in fiat, cash, or cryptocurrency.",
          ]}
        />
        <Section
          title="13. Liability"
          contents={[
            "13.1 - Belvedere tries to ensure the accuracy of the information displayed on this Website. All details and information on this Website are for non-binding general information only and are provided without any guarantee.",
          ]}
        />
        <Section
          title="14. Final provisions"
          contents={[
            "14.1 - Applicable law. These ToS and any agreement concluded between Belvedere and the user for the purchase of a 'The Kiss NFT' as well as any dispute arising out of or in connection to this relationship shall be governed by Austrian law with the exclusion of its conflict of law rules and the UN Convention on Contracts for the International Sale of Goods.",
            "14.2 - Jurisdiction. Any dispute arising out of or in connection to these ToS or the agreement concluded between Belvedere and the user for the purchase of a 'The Kiss NFT' is subject to the jurisdiction of the appropriate court in 1010 Vienna except for a claim against a consumer, in which case the appropriate court at the consumer’s domicile or habitual residence shall have jurisdiction.",
            "14.3 - The place of performance is Vienna.",
          ]}
        />

        <h2 className="mb-6 mt-6 break-words text-txt">
          APPENDIX I Information on Exercising the Right of Withdrawal pursuant
          to FAGG (Austrian Distance and Off-Premises Transactions Act)
        </h2>
        <Section
          title="1.  RIGHT OF WITHDRAWAL"
          contents={[
            <p>
              {`You have the right to withdraw from this contract within 14 days without giving any reason.`}
              <br />
              <br />
              {`The withdrawal will expire after 14 days from the day of the conclusion of the contract.`}
              <br />
              <br />
              {`To exercise the right of withdrawal, you must inform us (Österreichische Galerie Belvedere, Wissenschaftliche Anstalt öffentlichen Rechts, Prinz Eugen-Straße 27, 1030 Vienna, Austria, +43-1-79557-0, thekiss@belvedere.at) of your decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent post or e-mail). You may use the attached model withdrawal form but it is not obligatory.`}
              <br />
              <br />
              {`To meet the withdrawal deadline, it is sufficient for you to send the communication concerning your exercise of the right of withdrawal before the withdrawal period has expired.`}
              <br />
              <br />
              {`Effects of Withdrawal:`}
              <br />
              <br />
              {`If you withdraw from the contract we shall reimburse to you all payments received from you, including the costs of delivery (with the exception of the supplementary costs resulting from your choice of a type of delivery other than the least expensive type of standard delivery offered by us), without undue delay and in any event not later than 14 days from the day on which we are informed about your decision to withdrawfrom this contract. We will carry out such reimbursement using the same means of payment as you used for the initial transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of such reimbursement.`}
              <br />
              <br />
              {`We may withhold reimbursement until we have received the goods back or you have supplied evidence of having sent back the goods, whichever is the earliest.`}
              <br />
              <br />
              {`You shall transfer your The Kiss NFTs back to us to without undue delay and in any event not later than 14 days from the day on which you communicate your withdrawal from this contract to us. The deadline is met if you transfer your The Kiss NFTs before the period of 14 days has expired.`}
              <br />
              <br />
              {`You shall bear the direct costs of transferring The Kiss NFTs to us.`}
            </p>,
          ]}
        />
        <Section
          title="2.    MODEL WITHDRAWAL FORM "
          contents={[
            <p>
              {`(Complete and return this form only if you wish to withdraw from the contract)`}
              <br />
              <br />
              {`To`}
              <br />
              {`Österreichische Galerie Belvedere`}
              <br />
              {`Wissenschaftliche Anstalt öffentlichen Rechts`}
              <br />
              {`Prinz Eugen-Straße 27`}
              <br />
              {`1030 Vienna`}
              <br />
              {`Austria`}
              <br />
              {`thekiss@belvedere.at`}
              <br />
              <br />
              {`I/ we (*) hereby give notice that I/We (*) withdraw from my/our (*) contract of sale of the following goods (*)/for the provision of the following service (*):`}
              <br />
              <br />
              {`- Ordered on (*)/received on (*)`}
              <br />
              <br />
              {`- Name of consumer(s):`}
              <br />
              <br />
              {`- Address of consumer(s):`}
              <br />
              <br />
              {`- Signature of consumer(s) (only if this form is notified on paper):`}
              <br />
              <br />
              {`- Date:`}
              <br />
              <br />
              {`--------------`}
              <br />
              <br />
              {`(*) Delete as appropriate.`}
              <br />
              <br />
            </p>,
          ]}
        />
      </div>

      <div className="">
        <PageTitle title="Allgemeine Geschäftsbedingungen" />
        <Section
          title="1. Allgemeines"
          contents={[
            "1.1 - Die Österreichische Galerie Belvedere ist eine Wissenschaftliche Anstalt öffentlichen Rechts mit Sitz in Wien und der Geschäftsanschrift Prinz Eugen-Straße 27, 1030 Wien (im Folgenden “Belvedere“ genannt).",
            `1.2 - Diese Allgemeinen Geschäftsbedingungen ("AGB") gelten für die Nutzung der von Belvedere betriebenen und bereitgestellten Website thekiss.art (die "Website") und den Kauf von "The Kiss" NFTs über die Website.`,
            `1.3 - Das Belvedere bietet eine digitale Reproduktion des Werks "Der Kuss" von Gustav Klimt in Form einer Serie von nicht fälschbaren Wertmarken ("The Kiss NFT(s)") zum Verkauf an. Jede The Kiss NFT ist einzigartig und nicht reproduzierbar. Das Belvedere verwendet modernste Technologie, um die digitale Reproduktion von Gustav Klimts "Der Kuss" in ein 100x100-Raster zu unterteilen und das Kunstwerk in 10.000 (zehntausend) hochauflösende Stücke zu zerlegen, die als NFTs geprägt werden. Jedes NFT stellt ein Einzelstück der 10.000 Stücke umfassenden Sammlung dar.`,
          ]}
        />
        <Section
          title="2. Nutzung der Website"
          contents={[
            `2.1 - Die Website wird von Belvedere betrieben. Die Website kann grundsätzlich ohne Registrierung eingesehen werden.`,
            `2.2 - Die Website und alle Dienstleistungen, die über die Website bereitgestellt werden, werden "wie gesehen" und "wie verfügbar" ohne jegliche Garantie bereitgestellt.`,
            `2.3 - Sie dürfen die Website nicht für illegale oder unbefugte Zwecke nutzen, und Sie dürfen bei der Nutzung der Website nicht gegen Gesetze in Ihrer Gerichtsbarkeit verstoßen (einschließlich, aber nicht beschränkt auf Urheberrechtsgesetze).`,
          ]}
        />
        <Section
          title='3. Kauf von "The Kiss NFT"'
          contents={[
            `3.1 - Der Kauf von "The Kiss NFT" ist nur nach erfolgreicher Registrierung auf der Website möglich. Die Registrierung erfordert die Überprüfung Ihrer E-Mail-Adresse. Mit der Bestätigung Ihrer E-Mail-Adresse erklären Sie sich auch mit diesen AGB einverstanden.`,
            `3.2 - Die Registrierung auf der Website ist nur natürlichen Personen gestattet, sofern sie in dem Land, in dem sie ihren Wohnsitz haben, mindestens die Volljährigkeit erreicht haben.`,
            `3.3 - Die Registrierung auf der Website muss durch wahrheitsgemäße Angabe des vollständigen Namens erfolgen. Der Benutzer ist verpflichtet, seine persönlichen Daten vor dem Kauf von "The Kiss NFT" zu aktualisieren. Eine Registrierung mit falschen Daten ist nicht zulässig und kann zum Ausschluss von der Kaufphase von "The Kiss NFT" führen. Belvedere behält sich das Recht vor, Accounts, die mit einmaligen E-Mail-Adressen (sog. "Wegwerf-E-Mail-Adressen") angelegt wurden, zu löschen. Für die Folgen unvollständiger oder falscher Angaben haftet der Nutzer.`,
            `3.4 - Eine Person darf sich nur einmal als Nutzer auf der Website registrieren und bestätigt mit der Registrierung, dass sie noch nicht registriert ist.`,
            `3.5 - Sie haben kein Recht, "The Kiss NFT" zu kaufen. Das Belvedere hat das Recht, den Verkauf von "The Kiss NFT" an Sie ohne Angabe von Gründen abzulehnen. Alle bis zu diesem Zeitpunkt eingegebenen Daten werden von Belvedere gelöscht.`,
            `3.6 - "The Kiss NFTs" werden nach dem Zufallsprinzip zugeteilt, Sie haben kein Recht auf den Kauf eines oder mehrerer bestimmter "The Kiss NFTs". Die maximale von "The Kiss NFTs" pro Wallet beträgt 5 Stück. `,
          ]}
        />
        <Section
          title='4. Minting und Ausgabe von "The Kiss NFTs"'
          contents={[
            `4.1 - Das Belvedere ist der Emittent von 'The Kiss' NFTs. Mint" oder "Minting" von "The Kiss NFTs" bezieht sich auf Sie als Nutzer, der "The Kiss NFTs" kauft.`,
            `4.2 - "The Kiss NFTs" werden nur an Nutzer ausgegeben, die innerhalb von 24 Stunden nach Erhalt eines Kaufangebots die entsprechende Anzahl von "The Kiss NFTs" gekauft und bezahlt haben. Bitte beachten Sie, dass es zu einer Verzögerung bei der Aktualisierung Ihrer NFT kommen kann, wenn Sie per Banküberweisung oder PayPal zahlen. Die Übertragung der NFTs erfolgt jeden Freitag.`,
            `4.3 - "The Kiss NFTs" werden an die von Ihnen auf der Website angegebene Ethereum-Wallet-Adresse übertragen. Belvedere ist nicht verpflichtet, Ihre Ethereum-Wallet-Adresse zu überprüfen und übernimmt keinerlei Haftung, die sich aus einer falschen Ethereum-Wallet-Adresse ergibt. Durch die Übertragung der gekauften "The Kiss" NFTs an die von Ihnen auf der Website angegebene Ethereum-Wallet-Adresse hat das Belvedere seine Verpflichtung zur Ausgabe von "The Kiss NFTs" an Sie erfüllt.`,
          ]}
        />

        <Section
          title='5. Eigentum an "The Kiss NFTs" und Verantwortung für die Wallet des Käufers'
          contents={[
            `5.1 - Wenn Sie "The Kiss NFTs" kaufen, besitzen Sie einen bestimmten Teil des digitalisierten Kunstwerks. Das Eigentum wird auf der Ethereum-Blockchain für das einzelne Kunstwerk auf Sie übertragen. Jede "The Kiss NFT" ist mit einer eindeutigen Nummer gekennzeichnet und ist ein NFT auf der Ethereum-Blockchain. Das Eigentum am NFT wird vollständig durch den Smart Contract und die Bedingungen des Ethereum-Netzwerks geregelt.`,
            `5.2 - Die Benutzer sind allein und vollständig verantwortlich für die Sicherheit und Verwaltung ihrer eigenen privaten Ethereum-Wallets und die Validierung aller Transaktionen und Verträge, die nach dem Kauf von "The Kiss NFTs" generiert werden.`,
            `5.3 - Da der "The Kiss NFT"-Smart Contract auf dem Ethereum-Netzwerk läuft, gibt es keine Möglichkeit, Transaktionen mit "The Kiss NFTs" rückgängig zu machen, umzukehren oder wiederherzustellen.`,
          ]}
        />
        <Section
          title="6. Lizenz zur Verwendung von 'The Kiss NFTs'"
          contents={[
            `6.1 - Vorbehaltlich Ihrer fortgesetzten Einhaltung dieser AGB und unter der Voraussetzung der vollständigen Zahlung des Kaufpreises gewährt Ihnen Belvedere eine exklusive, weltweite, unbefristete, unwiderrufliche, nicht unterlizenzierbare und übertragbare Lizenz zur Nutzung der von Ihnen erworbenen 'The Kiss NFT(s)' (die 'Lizenz'). Insbesondere dürfen Sie Ihr 'The Kiss NFT' in Ihrer Wallet zur Verfügung stellen, es in Metaverse-Galerien zeigen, es herunterladen oder ausdrucken. Sie dürfen auch Ihr von Belvedere ausgestelltes Zertifikat ausdrucken. Die 'The Kiss NFTs' gewähren keine Rechte an dem analogen Kunstwerk.`,
            `6.2 - Das Eigentum an den von Ihnen gekauften "The Kiss NFTs" gibt Ihnen das Recht, Ihren Namen (und den Namen einer anderen Person, falls Sie dies wünschen) auf der Website in Bezug auf Ihre "The Kiss NFTs" anzugeben. Der Eintrag kann jederzeit geändert oder gelöscht werden. Der Eintrag stellt in keiner Weise den tatsächlichen Eigentumsstatus des entsprechenden 'The Kiss NFT' dar.`,
            `6.3 - Die Lizenz gilt nur in dem Umfang, in dem Sie weiterhin Eigentümer der von Ihnen erworbenen 'The Kiss NFTs' sind. Wenn Sie zu irgendeinem Zeitpunkt das Eigentum an Ihren 'The Kiss NFTs' auf eine andere Person übertragen (Schenkung, Weiterverkauf, Vererbung usw.), übertragen Sie die Lizenz auf Ihren rechtmäßigen Nachfolger, und Ihr rechtmäßiger Nachfolger erhält dieselbe Lizenz mit denselben Rechten und Beschränkungen, die Ihnen gewährt wurden. Wenn Sie Ihre 'The Kiss NFTs' aus irgendeinem Grund anderweitig veräußern, erlischt die Lizenz sofort und ohne Vorankündigung, und Sie haben kein weiteres Recht an Ihren 'The Kiss NFTs'.`,
            `6.4 - Die Lizenz endet sofort und ohne Vorankündigung, wenn ein Verkauf eines "The Kiss NFTs" aus irgendeinem Grund rückgängig gemacht wird`,
            `6.5 - Es ist Ihnen nicht gestattet, Ihre "The Kiss NFTs" in irgendeiner Weise zu verändern.`,
          ]}
        />
        <Section
          title="7. Rechte am geistigen Eigentum (IP-Rechte)"
          contents={[
            `7.1 - Abgesehen von den oben gewährten Rechten zur Nutzung der von Ihnen erworbenen "The Kiss NFTs" sind alle Inhalte, Informationen und Materialien auf der Website, einschließlich, aber nicht beschränkt auf Warenzeichen, Logos, Marken, Namen, Designs, Texte, Slogans, Grafiken, Bilder, Daten, Software, Dateien oder das gesamte Erscheinungsbild der Website, das ausschließliche Eigentum von Belvedere und/oder artèQ oder deren Lizenzgebern oder Vertragspartnern. Es wird Ihnen keine Lizenz für eines dieser Eigentumsrechte gewährt, es sei denn, dies ist in diesen AGB ausdrücklich angegeben. Sie verpflichten sich, keine Handlungen vorzunehmen, die diesen Eigentumsrechten zuwiderlaufen oder sie verletzen.`,
          ]}
        />
        <Section
          title="8. Widmung"
          contents={[
            `8.1 - Wenn Sie sich entscheiden, mit Ihrem 'The Kiss NFT' eine persönliche Erklärung abzugeben, wird das Belvedere Ihren Namen, eine Nachricht an einen Empfänger Ihrer Wahl und den Namen des Empfängers auf der Website [thekiss.art/search] neben Ihrem 'The Kiss' NFT' (die 'Widmung') veröffentlichen, bis Sie oder ein zukünftiger Eigentümer des jeweiligen 'The Kiss NFT' den Namen, die Nachricht an den Empfänger und den Namen des Empfängers entfernt oder ändert. Für weitere Informationen lesen Sie bitte den Abschnitt FAQ auf der Website.`,
            `8.2 - Ihre Widmung darf keine Informationen oder Formulierungen enthalten, die gegen das Gesetz verstoßen oder die Rechte Dritter verletzen (z. B. die Rechte des Empfängers der Nachricht). Für den Fall, dass Sie in Ihrer Widmung personenbezogene Daten eines Dritten veröffentlichen (z. B. den vollständigen Namen des Empfängers), verpflichten Sie sich, dessen Zustimmung einzuholen, bevor Sie Ihre Widmung vornehmen. Sollten Sie gegen die vorgenannten Regeln verstoßen, behält sich das Belvedere das Recht vor, Ihre Widmung jederzeit und ohne Vorankündigung zu löschen.`,
            `8.3 - Sie sind allein verantwortlich und haften in vollem Umfang gemäß dem geltenden Recht für die Informationen, die Sie in Ihre Widmung aufnehmen. Insbesondere haften Sie gegenüber dem Belvedere nach geltendem Recht für alle Schäden, die durch falsche, beleidigende, diskriminierende oder anderweitig rechtswidrige Informationen entstehen, die Sie in Ihre Widmung aufnehmen, einschließlich Verstößen gegen diese AGB und die geltenden Datenschutzgesetze.`,
            `8.4 - Das Belvedere haftet nicht für die Inhalte, die über die Widmung verbreitet werden. Darüber hinaus haftet das Belvedere nicht für Schäden, die durch diese Inhalte verursacht werden, es sei denn, diese Schäden sind die Folge eines vorsätzlichen Verhaltens der gesetzlichen Vertreter oder leitenden Angestellten des Belvedere. Das Belvedere hat keine Sorgfalts-, Schutz- oder Warnpflicht in Bezug auf die rechtmäßige Nutzbarkeit der Widmung. Das Belvedere ist in keinem Fall verpflichtet, die Inhalte der Widmung auf ihre Rechtskonformität zu überprüfen.`,
          ]}
        />
        <Section
          title="9. Gebühren, Zahlung"
          contents={[
            `9.1 - Sie können für Ihren Kauf von "The Kiss NFTs" in EUR oder in ETH bezahlen. Der Kaufpreis ist der auf der Website angegebene Preis, einschließlich Mehrwertsteuer.`,
            `9.2 - Wenn Sie sich für den Kauf eines "The Kiss NFTs" über unsere Website entscheiden, werden alle finanziellen Transaktionen, die Sie durchführen, ausschließlich von einem externen Zahlungsdienstleister oder über das Ethereum-Netzwerk abgewickelt. Der externe Dienstleister kann für seinen Service Gebühren verlangen. Für Zahlungen, die über das Ethereum-Netzwerk getätigt werden, wird Ihnen eine Gas Fee vom Ethereum-Netzwerk in Rechnung gestellt.`,
            `9.3 - Belvedere hat keinen Einblick in oder Kontrolle über Zahlungen oder Transaktionen im Ethereum-Netzwerk. Belvedere hat keine Möglichkeit, Transaktionen im Ethereum-Netzwerk rückgängig zu machen. Infolgedessen haften wir weder Ihnen als Nutzer noch einem Dritten gegenüber für Ansprüche, Schäden oder Verluste, die sich aus einer Transaktion, des Minting oder einem Kauf, den Sie tätigen, oder aus anderen Transaktionen, die Sie über das Ethereum-Netzwerk durchführen, ergeben können.`,
          ]}
        />
        <Section
          title="10. Lizenzgebühren"
          contents={[
            `10.1 - Für jeden weiteren Verkauf eines 'The Kiss NFT' erhält Belvedere einen Anteil des Nettoverkaufspreises in Höhe von 10% ('Royalties'). Unter dem Nettoverkaufspreis ist der Verkaufspreis zu verstehen, der bei einem späteren Kauf eines 'The Kiss NFT' ohne Mehrwertsteuer bezahlt wird. Jeder nachfolgende Verkäufer des NFT muss dies beim Wiederverkauf eines "The Kiss NFT" berücksichtigen und den Käufer entsprechend informieren.`,
          ]}
        />
        <Section
          title="11. Gewährleistung"
          contents={[
            `11.1 - Sie haben gesetzliche Gewährleistungsrechte nach dem geltenden Recht.`,
          ]}
        />
        <Section
          title="12. Keine Garantien oder Zukunftsversprechen"
          contents={[
            `12.1 - Sie erklären sich damit einverstanden, dass Ihr Kauf eines "The Kiss NFT" aus unserer anfänglichen Auflage von 10.000 NFTs alles ist, was Sie mit Ihrem Erstkauf garantiert erhalten, ob über primäre oder sekundäre Kanäle. Alle zukünftigen Vorteile sind eine Ergänzung zu diesem Kauf und werden bei Ihrem Erstkauf nicht berücksichtigt.`,
            `12.2 - "The Kiss NFTs" wurden ausschließlich als Sammlerstücke geschaffen, nicht als Anlageinstrumente oder Ersatz für Kryptowährungen. Wir geben keinerlei Versprechen oder Garantie, dass "The Kiss NFTs" später einen Geldwert in Fiat-, Bar- oder Kryptowährung behalten werden.`,
          ]}
        />
        <Section
          title="13. Haftung"
          contents={[
            `13.1 - Belvedere bemüht sich um die Richtigkeit der auf dieser Website dargestellten Informationen. Alle Angaben und Informationen auf dieser Website dienen nur der unverbindlichen allgemeinen Information und werden ohne jegliche Garantie zur Verfügung gestellt.`,
          ]}
        />
        <Section
          title="14. Schlussbestimmungen"
          contents={[
            `14.1 - Anwendbares Recht. Diese AGB und jeder zwischen Belvedere und dem Nutzer geschlossene Vertrag über den Kauf eines "The Kiss NFT" sowie alle Streitigkeiten, die sich aus oder im Zusammenhang mit dieser Beziehung ergeben, unterliegen österreichischem Recht unter Ausschluss der Verweisungsnormen und des UN-Kaufrechtsabkommens.`,
            `14.2 - Gerichtsstand. Für alle Streitigkeiten, die sich aus oder im Zusammenhang mit diesen AGB oder dem zwischen Belvedere und dem Nutzer abgeschlossenen Vertrag über den Kauf eines "The Kiss NFT" ergeben, ist das sachlich zuständige Gericht in 1010 Wien zuständig, mit Ausnahme einer Klage gegen einen Verbraucher, für die das sachlich zuständige Gericht am Wohnsitz oder gewöhnlichen Aufenthalt des Verbrauchers zuständig ist`,
            `14.3 - Erfüllungsort ist Wien.`,
          ]}
        />

        <h2 className="mb-6 mt-6 break-words text-txt">
          ANLAGE I Informationen zur Ausübung des Rücktrittsrechts gemäß FAGG
          (Fernabsatz- und Auswärtsgeschäftegesetz)
        </h2>
        <Section
          title="1.  WIDERRUFSRECHT"
          contents={[
            <p>
              {`Sie haben das Recht, binnen 14 Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.`}
              <br />
              <br />
              {`Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.`}
              <br />
              <br />
              {`Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Österreichische Galerie Belvedere, Wissenschaftliche Anstalt öffentlichen Rechts, Prinz Eugen-Straße 27, 1030 Wien, Österreich, +43 1 79557-0, thekiss@belvedere.at) mittels einer eindeutigen Erklärung (z.B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.`}
              <br />
              <br />
              {`Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.`}
              <br />
              <br />
              {`Folgen des Widerrufs`}
              <br />
              <br />
              {`Wenn Sie den Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen 14 Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.`}
              <br />
              <br />
              {`Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder bis Sie den Nachweis erbracht haben, dass Sie die Waren zurückgesandt haben, je nachdem, welches der frühere Zeitpunkt ist.`}
              <br />
              <br />
              {`Sie haben Ihre The Kiss NFTs unverzüglich und in jedem Fall spätestens binnen 14 Tagen ab dem Tag, an dem Sie uns über den Widerruf dieses Vertrags unterrichten, an uns zurück zu überweisen. Die Frist ist gewahrt, wenn Sie Ihre The Kiss NFTs vor Ablauf der Frist von 14 Tagen überweisen.`}
              <br />
              <br />
              {`Sie tragen die direkten Kosten für die Übermittlung der Kiss NFTs an uns.`}
            </p>,
          ]}
        />
        <Section
          title="2.    MUSTER-WIDERRUFSFORMULAR"
          contents={[
            <p>
              {`(Füllen Sie dieses Formular nur aus und senden Sie es zurück, wenn Sie den Vertrag widerrufen wollen)`}
              <br />
              <br />
              {`An`}
              <br />
              {`Österreichische Galerie Belvedere`}
              <br />
              {`Wissenschaftliche Anstalt öffentlichen Rechts`}
              <br />
              {`Prinz-Eugen-Straße 27`}
              <br />
              {`1030 Wien`}
              <br />
              {`Österreich`}
              <br />
              {`thekiss@belvedere.at`}
              <br />
              <br />
              {`Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)`}
              {/* {`Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Ware (*) bzw. über die Erbringung der folgenden Dienstleistung (*):`} */}
              <br />
              <br />
              {`- Bestellt am (*)/erhalten am (*)`}
              <br />
              <br />
              {`- Name des/der Verbraucher(s):`}
              <br />
              <br />
              {`- Anschrift des/der Verbraucher(s):`}
              <br />
              <br />
              {`- Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)`}
              <br />
              <br />
              {`- Datum`}
              <br />
              <br />
              {`--------------`}
              <br />
              <br />
              {`(*) Unzutreffendes streichen.`}
              <br />
              <br />
            </p>,
          ]}
        />
      </div>
    </Fragment>
  );
};

export default TosPage;
