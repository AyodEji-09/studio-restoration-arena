import { aboutPage } from "./documents/aboutPage";
import { eventsPage } from "./documents/eventsPage";
import getInvolvedPage from "./documents/getInvolvedPage";
import { homePage } from "./documents/homePage";
import inviteSomeonePage from "./documents/inviteSomeonePage";
import joinFellowshipCenterPage from "./documents/joinFellowshipCenterPage";
import joinTeamPage from "./documents/joinTeamPage";
import { sermonsPage } from "./documents/sermonsPage";
import { ministersSection } from "./objects/aboutObject/ministersSection";
import { whoWeAreSectionAbout } from "./objects/aboutObject/whoWeAreSectionAbout";
import { blockContent } from "./objects/common/blockContent";
import { contactItem } from "./objects/common/contactItem";
import { footer } from "./objects/common/footer";
import { navigation } from "./objects/common/navigation";
import { pastor } from "./objects/common/pastor";
import { pastorDocument } from "./objects/common/pastorDocument";
import { programCard } from "./objects/common/programCard";
import { valueCard } from "./objects/common/valueCard";
import { event } from "./objects/eventObjects/event";
import { eventCategory } from "./objects/eventObjects/eventCategory";
import { contactSection } from "./objects/homeObjects/contactSection";
import { heroSection } from "./objects/homeObjects/heroSection";
import { programsSection } from "./objects/homeObjects/programSection";
import { valueSection } from "./objects/homeObjects/valueSection";
import { welcomeSection } from "./objects/homeObjects/welcomeSection";
import { whoWeAreSection } from "./objects/homeObjects/whoWeAreSection";
import { sermon } from "./objects/sermonObjects/sermon";
import { sermonCategory } from "./objects/sermonObjects/sermonCategory";

export const schemaTypes = [
    homePage,
    aboutPage,
    sermonsPage,
    eventsPage,
    inviteSomeonePage,
    joinTeamPage,
    joinFellowshipCenterPage,
    getInvolvedPage,
    heroSection,
    welcomeSection,
    valueSection,
    whoWeAreSection,
    programsSection,
    contactSection,
    whoWeAreSectionAbout,
    ministersSection,
    sermon,
    sermonCategory,
    event,
    eventCategory,
    contactItem,
    programCard,
    valueCard,
    pastor,
    pastorDocument,
    blockContent,
    navigation,
    footer
]
