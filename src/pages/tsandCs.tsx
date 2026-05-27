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

import data from "../assets/devData/termsAndconditions.json";
function TsAndCs() {
  const {
    contact,
    document,
    sections,
    complianceReferences,
    effectiveDate,
    lastUpdated,
    jurisdiction,
  } = data;
  const acceptance = sections[0];
  const definitionsData = sections[1];
  const licenseData = sections[2];
  const operationsData = sections[3];
  const intellectual = sections[4];
  const prohibitions = sections[5];
  const servicesAvailabiltiy = sections[6];
  const warranty = sections[7];
  const limitations = sections[8];
  const ideminification = sections[9];
  const termination = sections[10];
  const disputes = sections[11];
  const exports = sections[12];
  const amends = sections[13];

  return (
    <Section styles="privacy-policy  bg-accent/20">
      <div className="w-full relative h-[20vh] before:absolute before:top-0 before:bottom-0 before:left-0 before:right-0 before:bg-dark/50 before:z-20">
        <RoundedImg
          src="/backgrounds/terms.jpg"
          alt="privacy policy robot"
          styles="w-full  rounded-none h-[20vh]  "
        />
        <LgHeading
          text={document}
          styles="text-white  absolute top-[50%] left-[50%]  [transform:translate(-50%,-50%)] z-50"
        />
      </div>
      <div className="w-full text-accent/90 mt-3 border-2 border-yellow-500  rounded-2xl p-4 bg-primary">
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
        <div className="acceptance w-full">
          <MdHeading styles=" text-accent" text={acceptance.title} />
          <MdText text={`${acceptance.content}`} styles="indent-6" />
        </div>

        <div className="defintions w-full">
          <MdHeading styles=" text-accent" text={definitionsData.title} />
          {definitionsData.definitions?.map((definition, i) => (
            <div key={`definition-${i + 1}`} className="ms-5">
              <SmHeading text={`${definition.term}`} styles="text-accent" />
              <SmText text={`${definition.meaning}`} styles="indent-6" />
            </div>
          ))}
        </div>

        <div className="license w-full">
          <MdHeading styles=" text-accent" text={licenseData.title} />
          <SmText text={`${licenseData.licenseType}`} styles="indent-6" />
          <SmHeading text="Grants" styles="text-accent" />
          {licenseData.grants?.map((grant, i) => (
            <div key={`grant-${i + 1}`} className="ms-5">
              <SmText text={`${grant}`} styles="indent-6" />
            </div>
          ))}

          <SmHeading text="Restrictions" styles="text-accent" />
          {licenseData.restrictions?.map((restriction, i) => (
            <div key={`restriction-${i + 1}`} className="ms-5">
              <SmText text={`${restriction}`} styles="indent-6" />
            </div>
          ))}
        </div>

        <div className="operations-date w-full">
          <MdHeading styles=" text-accent" text={operationsData.title} />
          {operationsData.obligations?.map((obligation, i) => (
            <div key={`purpose-${i + 1}`} className="ms-5">
              <SmHeading
                text={`${obligation.obligation}`}
                styles="text-accent"
              />
              <SmText text={`${obligation.description}`} styles="indent-6" />
            </div>
          ))}
        </div>

        <div className="intellectuals w-full">
          <MdHeading styles=" text-accent" text={intellectual.title} />
          <SmText text={`${intellectual.ownership}`} styles="indent-6" />
          {intellectual.ipItems?.map((item, i) => (
            <div key={`inteli-item-${i + 1}`} className="ms-5">
              <SmText text={`${item}`} styles="indent-6" />
            </div>
          ))}
          <SmHeading text="User generated data" styles="text-accent" />
          <SmText
            text={`${intellectual.userGeneratedContent}`}
            styles="indent-6"
          />
        </div>
        <div className="prohibtions w-full">
          <MdHeading styles=" text-accent" text={prohibitions.title} />
          {prohibitions.prohibited?.map((prob, i) => (
            <div key={`prob-${i + 1}`} className="ms-5">
              <SmText text={`${prob}`} styles="indent-6" />
            </div>
          ))}
        </div>

        <div className="services-avail w-full">
          <MdHeading styles=" text-accent" text={servicesAvailabiltiy.title} />
          <SmHeading text="Uptime commitment" styles="text-accent" />
          <MdText text={`${servicesAvailabiltiy.uptimeCommitment}`} styles="" />
          <SmHeading text="Maintenance" styles="text-accent" />
          <MdText
            text={`${servicesAvailabiltiy.maintenanceWindows}`}
            styles="indent-6"
          />
          <SmHeading text="Update" styles="text-accent" />
          <div className="ms-5 updates">
            <SmText
              text={`${servicesAvailabiltiy.updates?.firmware}`}
              styles="indent-6"
            />
            <SmText
              text={`${servicesAvailabiltiy.updates?.emergencyPatches}`}
              styles="indent-6"
            />
            <SmText
              text={`${servicesAvailabiltiy.updates?.platform}`}
              styles="indent-6"
            />
          </div>
        </div>

        <div className="warranty w-full">
          <MdHeading styles=" text-accent" text={warranty.title} />
          <SmHeading text="Hardware warranty" styles="text-accent" />
          <SmText
            text={`The duration is  ${warranty.hardwareWarranty?.duration}`}
            styles="indent-6"
          />
          <SmText
            text={`The coverage of  ${warranty.hardwareWarranty?.coverage}`}
            styles="indent-6"
          />
          <SmHeading text="Warranty exclusions " styles="text-accent" />
          {warranty.hardwareWarranty?.exclusions?.map((excls, i) => (
            <div key={`warranty-hardwre-exculs-${i + 1}`} className="ms-5">
              <SmText text={`${excls}`} styles="indent-6" />
            </div>
          ))}
          <SmHeading text="Software disclaimer" styles="text-accent" />
          <SmText text={` ${warranty.softwareDisclaimer}`} styles="indent-6" />
          <SmHeading text="Safety disclaimer" styles="text-accent" />
          <SmText text={`${warranty.safetydisclaimer}`} styles="indent-6" />
        </div>

        <div className="limitations w-full">
          <MdHeading styles=" text-accent" text={limitations.title} />
          <MdText text={`${limitations.cap}`} styles="" />
          <SmHeading text="Exclusions " styles="text-accent" />
          {limitations.exclusions?.map((excls, i) => (
            <div key={`limitation-exculs-${i + 1}`} className="ms-5">
              <SmText text={`${excls}`} styles="indent-6" />
            </div>
          ))}
          <SmHeading text="Exeptions" styles="text-accent" />
          <SmText text={` ${limitations.exceptions}`} styles="indent-6" />
        </div>
        <div className="indeminification w-full">
          <MdHeading styles=" text-accent" text={ideminification.title} />
          <MdText text={`${ideminification.content}`} styles="indent-6" />
        </div>
        <div className="w-full termination">
          <MdHeading styles=" text-accent" text={termination.title} />

          <SmHeading text="Termination by RobX " styles="text-accent" />
          {termination.terminationByRobX?.map((termin, i) => (
            <div key={`terminations-${i + 1}`} className="ms-5">
              <SmText text={`${termin}`} styles="indent-6" />
            </div>
          ))}
          <SmHeading text="Termination by operator" styles="text-accent" />
          <SmText
            text={` ${termination.terminationByoperator}`}
            styles="indent-6"
          />
          <SmHeading text="Effect of termination" styles="text-accent" />
          <SmText
            text={`${termination.effectOfTermination}`}
            styles="indent-6"
          />
        </div>
        <div className="disputes-resolution w-full">
          <MdHeading styles=" text-accent" text={disputes.title} />
          {disputes.process?.map((process) => (
            <div key={`process-${process.step}`} className="ms-5">
              <SmHeading text={`${process.method}`} styles="text-accent" />
              <SmText text={`${process.description}`} styles="indent-6" />
            </div>
          ))}
        </div>
        <div className="epxorts w-full">
          <MdHeading styles=" text-accent" text={exports.title} />
          <MdText text={`${exports.content}`} styles="indent-6" />
        </div>
        <div className="amends w-full">
          <MdHeading styles=" text-accent" text={amends.title} />
          <MdText text={`${amends.content}`} styles="indent-6" />
        </div>
        <Grid columnNumb="lg:grid-cols-2  mx-0 my-3  p-0 w-full">
          <GridCols styles="">
            <div className="w-full h-full  bg-primary p-3">
              <MdHeading styles=" text-accent" text="Complementary standards" />
              {complianceReferences?.map((standard, i) => (
                <div key={`standard-${i + 1}`} className="ms-5">
                  <SmText text={`${standard}`} styles="indent-6" />
                </div>
              ))}
            </div>
          </GridCols>
          <GridCols styles="">
            <div className="w-full h-full  bg-primary  p-3">
              <MdHeading styles=" text-accent" text="Contact author" />
              <SmText text={contact.legaDepartment} styles="" />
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
              <SmText text={`${contact.address}`} styles="" />
            </div>
          </GridCols>
        </Grid>
      </div>
    </Section>
  );
}

export default TsAndCs;
