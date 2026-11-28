// Devises proposées dans les Réglages, avec les pays et territoires qui les utilisent
// (codes pays ISO 3166 ; les noms des pays sont traduits par le navigateur).
// Toutes les devises officielles ISO 4217 en circulation, plus quelques monnaies locales non ISO.
window.CURRENCY_REGIONS = {
  EUR: "FR BE LU DE AT IT ES PT NL IE FI GR CY MT SK SI EE LV LT HR BG AD MC SM VA ME XK GP MQ GF RE YT PM BL MF AX TF",
  USD: "US EC SV PA TL FM MH PW ZW PR GU AS VI MP BQ TC VG IO UM",
  GBP: "GB GS", CHF: "CH LI", CAD: "CA", AUD: "AU CX CC NF NR KI TV HM", NZD: "NZ CK NU PN TK", JPY: "JP", CNY: "CN",
  AED: "AE", AFN: "AF", ALL: "AL", AMD: "AM", AOA: "AO", ARS: "AR", AWG: "AW", AZN: "AZ", BAM: "BA", BBD: "BB", BDT: "BD",
  BGN: "", BHD: "BH", BIF: "BI", BMD: "BM", BND: "BN", BOB: "BO", BRL: "BR", BSD: "BS", BTN: "BT", BWP: "BW", BYN: "BY", BZD: "BZ",
  CDF: "CD", CLP: "CL", COP: "CO", CRC: "CR", CUP: "CU", CVE: "CV", CZK: "CZ", DJF: "DJ", DKK: "DK GL FO", DOP: "DO", DZD: "DZ",
  EGP: "EG", ERN: "ER", ETB: "ET", FJD: "FJ", FKP: "FK", GEL: "GE", GHS: "GH", GIP: "GI", GMD: "GM", GNF: "GN", GTQ: "GT", GYD: "GY",
  HKD: "HK", HNL: "HN", HTG: "HT", HUF: "HU", IDR: "ID", ILS: "IL PS", INR: "IN", IQD: "IQ", IRR: "IR", ISK: "IS", JMD: "JM", JOD: "JO",
  KES: "KE", KGS: "KG", KHR: "KH", KMF: "KM", KPW: "KP", KRW: "KR", KWD: "KW", KYD: "KY", KZT: "KZ", LAK: "LA", LBP: "LB", LKR: "LK",
  LRD: "LR", LSL: "LS", LYD: "LY", MAD: "MA EH", MDL: "MD", MGA: "MG", MKD: "MK", MMK: "MM", MNT: "MN", MOP: "MO", MRU: "MR", MUR: "MU",
  MVR: "MV", MWK: "MW", MXN: "MX", MYR: "MY", MZN: "MZ", NAD: "NA", NGN: "NG", NIO: "NI", NOK: "NO SJ BV", NPR: "NP", OMR: "OM",
  PAB: "PA", PEN: "PE", PGK: "PG", PHP: "PH", PKR: "PK", PLN: "PL", PYG: "PY", QAR: "QA", RON: "RO", RSD: "RS", RUB: "RU", RWF: "RW",
  SAR: "SA", SBD: "SB", SCR: "SC", SDG: "SD", SEK: "SE", SGD: "SG", SHP: "SH", SLE: "SL", SOS: "SO", SRD: "SR", SSP: "SS", STN: "ST",
  SVC: "SV", SYP: "SY", SZL: "SZ", THB: "TH", TJS: "TJ", TMT: "TM", TND: "TN", TOP: "TO", TRY: "TR", TTD: "TT", TWD: "TW", TZS: "TZ",
  UAH: "UA", UGX: "UG", UYU: "UY", UZS: "UZ", VES: "VE", VND: "VN", VUV: "VU", WST: "WS",
  XAF: "CM CF TD CG GQ GA", XCD: "AG DM GD KN LC VC AI MS", XCG: "CW SX", XOF: "BJ BF CI GW ML NE SN TG", XPF: "PF NC WF",
  YER: "YE", ZAR: "ZA", ZMW: "ZM", ZWG: "ZW",
  // Monnaies locales hors ISO 4217 (adossées à une autre devise)
  GGP: "GG", JEP: "JE", IMP: "IM", FOK: "FO", KID: "KI", TVD: "TV",
};

// Noms français pour les devises que certains navigateurs ne connaissent pas.
window.CURRENCY_NAMES_FR = {
  XCG: "Florin caribéen", ZWG: "Or du Zimbabwe (ZiG)", SLE: "Leone sierra-léonais", VES: "Bolivar vénézuélien", STN: "Dobra santoméen",
  MRU: "Ouguiya mauritanien", BGN: "Lev bulgare (remplacé par l’euro en 2026)",
  GGP: "Livre de Guernesey", JEP: "Livre de Jersey", IMP: "Livre de l’île de Man", FOK: "Couronne féroïenne",
  KID: "Dollar de Kiribati", TVD: "Dollar de Tuvalu",
};

// Symboles pour les monnaies hors ISO (le navigateur ne les connaît pas).
window.CURRENCY_SYMBOLS = { GGP: "£", JEP: "£", IMP: "£", FOK: "kr", KID: "$", TVD: "$" };

// Noms d'usage courant (îles, régions, villes, anciens noms) pour la recherche.
window.CURRENCY_ALIASES = {
  EUR: "europe zone euro corse martinique guadeloupe guyane reunion mayotte hollande allemagne",
  USD: "dollar americain etats unis amerique usa hawai porto rico guam samoa americaines zimbabwe",
  GBP: "angleterre ecosse pays de galles irlande du nord royaume uni grande bretagne londres sterling",
  XPF: "tahiti polynesie nouvelle caledonie wallis futuna nouméa papeete franc pacifique cfp",
  XOF: "franc cfa afrique de l ouest uemoa dakar abidjan",
  XAF: "franc cfa afrique centrale cemac douala libreville",
  XCD: "antilles caraibes est antigua barbuda dominique grenade saint kitts nevis sainte lucie saint vincent anguilla montserrat",
  XCG: "antilles neerlandaises curacao saint martin",
  AED: "dubai abou dhabi emirats", CNY: "chine yuan renminbi rmb", HKD: "hong kong", MOP: "macao", TWD: "taiwan formose",
  KRW: "coree du sud seoul", KPW: "coree du nord", RUB: "russie", INR: "inde roupie", CHF: "suisse liechtenstein",
  CZK: "tchequie republique tcheque", MKD: "macedoine", BAM: "bosnie", MMK: "birmanie myanmar", SZL: "eswatini swaziland",
  CDF: "congo kinshasa rdc", VES: "venezuela", TRY: "turquie", ZAR: "afrique du sud rand", ISK: "islande",
  DKK: "groenland feroe", NOK: "svalbard", NZD: "iles cook niue tokelau pitcairn", AUD: "nauru norfolk christmas",
  ILS: "israel palestine shekel", STN: "sao tome", CVE: "cap vert", KMF: "comores", MGA: "madagascar ariary",
  GGP: "guernesey", JEP: "jersey", IMP: "ile de man", FOK: "feroe", KID: "kiribati", TVD: "tuvalu",
};

window.POPULAR_CURRENCIES = ["EUR", "USD", "GBP", "CHF", "CAD", "AUD", "JPY", "CNY", "INR", "BRL", "MXN", "MAD", "DZD", "TND", "XOF", "XAF", "AED", "TRY"];
