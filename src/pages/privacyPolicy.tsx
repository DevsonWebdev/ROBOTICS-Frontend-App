import Section from "../components/section";
import LgHeading from "../components/lgHeading";
import MdText from "../components/mdText";
import SmHeading from "../components/smHeading";
import SmText from "../components/smText";
import MdHeading from "../components/mdHeading";
import RoundedImg from "../components/roundedImg";
import Grid from "../layout/grid";
import GridCols from "../components/gridColumns";
import { FaMap } from "react-icons/fa";

import privacyPolicyData from "../assets/devData/privacy-policy.json";

function PrivacyPolicy() {
  const {
    contact,
    document,
    sections,
    complianceStandards,
    effectiveDate,
    lastUpdated,
    jurisdiction,
  } = privacyPolicyData;
  const intro = sections[0];
  const collectedData = sections[1];
  const dataUse = sections[2];
  const dataRentation = sections[3];
  const dataSharing = sections[4];
  const userRights = sections[5];
  const bioData = sections[6];
  const dataSecurity = sections[7];
  const dataTransfer = sections[8];
  const policyUpdates = sections[9];

  return (
    <Section styles="privacy-policy  bg-accent/20">
      <div className="w-full relative h-[20vh] before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:bg-dark/50 before:z-20">
        <RoundedImg
          src="/backgrounds/privacy.jpg"
          alt="privacy policy robot"
          styles="w-full indent-6 rounded-none h-[20vh] "
        />
        <LgHeading
          text={document}
          styles="text-white  absolute top-[50%] left-[50%]  [transform:translate(-50%,-50%)] z-50"
        />
      </div>
      <div className="w-full text-accent/90 mt-3 border-2 border-yellow-500 rounded-2xl p-4 bg-primary">
        <MdText
          text={`Please note carefully that this document was last updated on ${lastUpdated} and its effectiveness began on ${effectiveDate}.`}
          styles=" text-secondary indent-6"
        />
        <MdText
          text={`The jurisdications of this document are  ${jurisdiction}.`}
          styles="text-secondary indent-6"
        />
      </div>
      <div className="w-full p-3 bg-primary rounded-t-2xl mt-5 text-secondary">
        <MdHeading styles=" text-accent" text={intro.title} />
        <MdText text={`${intro.content}`} styles="indent-6" />

        <MdHeading styles=" text-accent" text={collectedData.title} />
        {collectedData.categories?.map((category, i) => (
          <div key={`category-${i + 1}`} className="ms-5">
            <SmHeading text={`${category.type}`} styles="text-accent" />
            <SmText text={`${category.description}`} styles="indent-6" />
            <SmText text={`${category.source}`} styles="indent-6" />
          </div>
        ))}

        <MdHeading styles=" text-accent" text={dataUse.title} />
        {dataUse.purposes?.map((purpose, i) => (
          <div key={`purpose-${i + 1}`} className="ms-5">
            <SmHeading text={`${purpose.purpose}`} styles="text-accent" />
            <SmText
              text={`${purpose.legalBasis}`}
              styles="font-bold underline indent-6"
            />
            <SmText text={`${purpose.description}`} styles="indent-6" />
          </div>
        ))}

        <MdHeading styles=" text-accent" text={dataRentation.title} />
        {dataRentation.retentionSchedule?.map((schedule, i) => (
          <div key={`purpose-${i + 1}`} className="ms-5">
            <SmHeading text={`${schedule.dataType}`} styles="text-accent" />
            <SmText text={`${schedule.retentionPeriod}`} styles="indent-6" />
          </div>
        ))}

        <MdHeading styles=" text-accent" text={dataSharing.title} />
        <SmText text={`${dataSharing.sharingPolicy}`} styles="" />
        {dataSharing.thirdParties?.map((thirdParty, i) => (
          <div key={`third-party-${i + 1}`} className="ms-5">
            <SmHeading text={`${thirdParty.party}`} styles="text-accent" />
            <SmText text={`${thirdParty.purpose}`} styles="" />
            <SmText
              text={` These include ${thirdParty.examples.map((example) => example)} `}
              styles=""
            />
            <SmText
              text={`This safeguards ${thirdParty.safeguards}`}
              styles=""
            />
          </div>
        ))}

        <MdHeading styles=" text-accent" text={userRights.title} />
        {userRights.rights?.map((right, i) => (
          <div key={`right-${i + 1}`} className="ms-5">
            <SmHeading text={`${right.right}`} styles="text-accent" />
            <SmText text={`${right.description}`} styles="" />
          </div>
        ))}
        <MdHeading styles=" text-accent" text={bioData.title} />
        <MdText text={`${bioData.content}`} styles="" />

        <MdHeading styles=" text-accent" text={dataSecurity.title} />
        <SmHeading text={`Measures`} styles="text-accent" />

        {dataSecurity.measures?.map((measure, i) => (
          <div key={`purpose-${i + 1}`} className="ms-5">
            <SmText text={`${measure}`} styles="" />
          </div>
        ))}

        <MdHeading styles=" text-accent" text={dataTransfer.title} />
        <MdText text={`${dataTransfer.content}`} styles="indent-6" />

        <MdHeading styles=" text-accent" text={policyUpdates.title} />
        <MdText text={`${policyUpdates.content}`} styles="indent-6" />
        <SmText
          text={`Policy updates shall be recieved via ${policyUpdates?.notificationChannels[0]},${policyUpdates?.notificationChannels[1]}  and ${policyUpdates?.notificationChannels[2]}.  `}
          styles=""
        />
        <Grid columnNumb="lg:grid-cols-2  mx-0 my-3  p-0 w-full">
          <GridCols styles="">
            <div className="w-full h-full  bg-primary p-3">
              <MdHeading styles=" text-accent" text="Complementary standards" />
              {complianceStandards?.map((standard, i) => (
                <div key={`standard-${i + 1}`} className="ms-5">
                  <SmText text={`${standard}`} styles="" />
                </div>
              ))}
            </div>
          </GridCols>
          <GridCols styles="">
            <div className="w-full h-full  bg-primary  p-3">
              <MdHeading styles=" text-accent" text="Contact author" />
              <a
                className="block mb-2 no-underline text-accent font-semibold "
                href={`mailto:${contact.email}`}
              >
                Email at {contact.email}
              </a>
              <a
                className="block mb-2 no-underline text-accent font-semibold "
                href={`tel:${contact.phone}`}
              >
                Call at {contact.phone}
              </a>
              <FaMap size={20} className="text-accent my-2" />
              <SmText text={`${contact.address}`} styles="indent-6" />
            </div>
          </GridCols>
        </Grid>
      </div>
    </Section>
  );
}

export default PrivacyPolicy;
