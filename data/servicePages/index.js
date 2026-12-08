// Content for each service page, one file per service, keyed by slug.
import aiMlAutomation from "./ai-ml-automation";
import appDevelopment from "./app-development";
import brandingDesign from "./branding-design";
import crmDevelopment from "./crm-development";
import customSoftwareDevelopment from "./custom-software-development";
import digitalMarketingSeo from "./digital-marketing-seo";
import websiteDevelopment from "./website-development";

export const servicePages = {
  "website-development": websiteDevelopment,
  "app-development": appDevelopment,
  "crm-development": crmDevelopment,
  "custom-software-development": customSoftwareDevelopment,
  "ai-ml-automation": aiMlAutomation,
  "digital-marketing-seo": digitalMarketingSeo,
  "branding-design": brandingDesign
};
