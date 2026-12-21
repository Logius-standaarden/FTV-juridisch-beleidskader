import { loadRespecWithConfiguration } from "https://logius-standaarden.github.io/publicatie/respec/organisation-config.mjs";

loadRespecWithConfiguration({
  specStatus: "DEF",
  specType: "PR",
  pubDomain: "ftv",
  shortName: "juridisch",
  publishDate: "2026-12-21",
  publishVersion: "1.0.0",
  prevVersion: [],

  edDraftURI: "https://logius-standaarden.github.io/ftv-juridisch-beleidskader/",

  editors:
    [
      {
        name: "Stas Mironov",
        company: "Logius",
        companyURL: "https://logius.nl",
      },
      {
        name: "Bauke Rietveld",
        company: "Logius",
        companyURL: "https://logius.nl",
      }
    ],
  authors:
    [
      {
        name: "Wouter Diephuis",
        company: "Ministerie van Binnenlandse Zaken en Koninkrijksrelaties",
        companyURL: "https://www.rijksoverheid.nl/ministeries/ministerie-van-binnenlandse-zaken-en-koninkrijksrelaties",
      },
      {
        name: "Mirian van Ansem",
        company: "Ministerie van Binnenlandse Zaken en Koninkrijksrelaties",
        companyURL: "https://www.rijksoverheid.nl/ministeries/ministerie-van-binnenlandse-zaken-en-koninkrijksrelaties",
      }
    ],
  github: "https://github.com/Logius-standaarden/ftv-juridisch-beleidskader",
});
