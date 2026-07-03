import { POLITICAL } from "./bank/political";
import { COMTAX } from "./bank/comtax";
import { CIVIL } from "./bank/civil";
import { LABOR, CRIMINAL } from "./bank/laborcrim";
import { REMEDIAL } from "./bank/remedial";

export const SUBJECTS = [
  { key: "remedial", label: "Remedial & Ethics", short: "REM·ETH", weight: 25 },
  { key: "civil", label: "Civil & Land Titles", short: "CIVIL", weight: 20 },
  { key: "comtax", label: "Commercial & Tax", short: "COM·TAX", weight: 20 },
  { key: "political", label: "Political & PIL", short: "POLI", weight: 15 },
  { key: "labor", label: "Labor Law", short: "LABOR", weight: 10 },
  { key: "criminal", label: "Criminal Law", short: "CRIM", weight: 10 },
];

export const BANK = [
  ...REMEDIAL,
  ...CIVIL,
  ...COMTAX,
  ...POLITICAL,
  ...LABOR,
  ...CRIMINAL,
];
