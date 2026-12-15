import qatarFlag from "../assets/eiev-home-logos-icons/flags/qa.svg";
import saudiArabiaFlag from "../assets/eiev-home-logos-icons/flags/sa.svg";
import uaeFlag from "../assets/eiev-home-logos-icons/flags/ae.svg";

const assets = {
  flags: {
    ae: uaeFlag,
    qa: qatarFlag,
    sa: saudiArabiaFlag,
  },
};

const events = [
  {
    id: 1, round: "RD 01", race: "Desert Endurance Championship",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2026-12-18", category: "Endurance", status: "Scheduled", ridersClip: true,
  },
  {
    id: 2, round: "RD 02", race: "Arabian Endurance Challenge",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2026-12-22", category: "Endurance", status: "Scheduled", ridersClip: false,
  },
  {
    id: 3, round: "RD 03", race: "International Endurance Cup",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2026-11-10", category: "Endurance", status: "Scheduled", ridersClip: true,
  },
  {
    id: 4, round: "RD 04", race: "International Show Jumping",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2026-12-20", category: "Jumping", status: "Scheduled", ridersClip: false,
  },
  {
    id: 5, round: "RD 05", race: "Arabian Jumping Tour",
    country: "Saudi Arabia", city: "Jeddah", flag: assets.flags.sa,
    date: "2026-12-24", category: "Jumping", status: "Ready", ridersClip: true,
  },
  {
    id: 6, round: "RD 06", race: "Dubai Flat Racing Festival",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2026-12-26", category: "Flat Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 7, round: "RD 07", race: "Arabian Flat Racing Cup",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2026-12-28", category: "Flat Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 8, round: "RD 08", race: "UAE Camel Racing Festival",
    country: "UAE", city: "Al Ain", flag: assets.flags.ae,
    date: "2026-12-30", category: "Camel Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 9, round: "RD 09", race: "Al Wathba Desert Endurance",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2027-01-05", category: "Endurance", status: "Scheduled", ridersClip: false,
  },
  {
    id: 10, round: "RD 10", race: "Riyadh International Endurance",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-01-08", category: "Endurance", status: "Ready", ridersClip: true,
  },
  {
    id: 11, round: "RD 11", race: "Qatar Desert Riders Cup",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-01-12", category: "Endurance", status: "Scheduled", ridersClip: false,
  },
  {
    id: 12, round: "RD 12", race: "Sharjah Endurance Challenge",
    country: "UAE", city: "Sharjah", flag: assets.flags.ae,
    date: "2027-01-16", category: "Endurance", status: "Ready", ridersClip: true,
  },
  {
    id: 13, round: "RD 13", race: "Jeddah Arabian Endurance",
    country: "Saudi Arabia", city: "Jeddah", flag: assets.flags.sa,
    date: "2027-01-20", category: "Endurance", status: "Scheduled", ridersClip: false,
  },
  {
    id: 14, round: "RD 14", race: "Doha International Endurance",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-01-24", category: "Endurance", status: "Ready", ridersClip: true,
  },
  {
    id: 15, round: "RD 15", race: "Dubai Show Jumping Masters",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2027-01-07", category: "Jumping", status: "Scheduled", ridersClip: false,
  },
  {
    id: 16, round: "RD 16", race: "Abu Dhabi Jumping Classic",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2027-01-14", category: "Jumping", status: "Ready", ridersClip: true,
  },
  {
    id: 17, round: "RD 17", race: "Saudi Arabian Jumping Cup",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-01-19", category: "Jumping", status: "Scheduled", ridersClip: false,
  },
  {
    id: 18, round: "RD 18", race: "Qatar International Jumping",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-01-23", category: "Jumping", status: "Ready", ridersClip: true,
  },
  {
    id: 19, round: "RD 19", race: "Sharjah Equestrian Jumping",
    country: "UAE", city: "Sharjah", flag: assets.flags.ae,
    date: "2027-01-28", category: "Jumping", status: "Scheduled", ridersClip: false,
  },
  {
    id: 20, round: "RD 20", race: "Jeddah Show Jumping Festival",
    country: "Saudi Arabia", city: "Jeddah", flag: assets.flags.sa,
    date: "2027-02-02", category: "Jumping", status: "Ready", ridersClip: true,
  },
  {
    id: 21, round: "RD 21", race: "Dubai Racing Carnival",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2027-01-09", category: "Flat Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 22, round: "RD 22", race: "Meydan Winter Racing Cup",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2027-01-17", category: "Flat Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 23, round: "RD 23", race: "Riyadh Horse Racing Classic",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-01-21", category: "Flat Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 24, round: "RD 24", race: "Qatar Winter Racing Festival",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-01-26", category: "Flat Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 25, round: "RD 25", race: "Abu Dhabi Racing Trophy",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2027-02-04", category: "Flat Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 26, round: "RD 26", race: "Jeddah Arabian Racing Cup",
    country: "Saudi Arabia", city: "Jeddah", flag: assets.flags.sa,
    date: "2027-02-09", category: "Flat Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 27, round: "RD 27", race: "Al Ain Camel Racing Festival",
    country: "UAE", city: "Al Ain", flag: assets.flags.ae,
    date: "2027-01-11", category: "Camel Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 28, round: "RD 28", race: "Liwa Camel Racing Cup",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2027-01-18", category: "Camel Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 29, round: "RD 29", race: "Riyadh Camel Racing Championship",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-01-25", category: "Camel Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 30, round: "RD 30", race: "Qatar Camel Racing Festival",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-02-01", category: "Camel Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 31, round: "RD 31", race: "Sharjah Camel Racing Cup",
    country: "UAE", city: "Sharjah", flag: assets.flags.ae,
    date: "2027-02-08", category: "Camel Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 32, round: "RD 32", race: "Jeddah Camel Racing Challenge",
    country: "Saudi Arabia", city: "Jeddah", flag: assets.flags.sa,
    date: "2027-02-15", category: "Camel Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 33, round: "RD 33", race: "Al Wathba Endurance Masters",
    country: "UAE", city: "Abu Dhabi", flag: assets.flags.ae,
    date: "2027-02-12", category: "Endurance", status: "Scheduled", ridersClip: false,
  },
  {
    id: 34, round: "RD 34", race: "Desert Crown Endurance",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-02-18", category: "Endurance", status: "Ready", ridersClip: true,
  },
  {
    id: 35, round: "RD 35", race: "Gulf Equestrian Jumping Tour",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-02-14", category: "Jumping", status: "Scheduled", ridersClip: false,
  },
  {
    id: 36, round: "RD 36", race: "Emirates Show Jumping Cup",
    country: "UAE", city: "Dubai", flag: assets.flags.ae,
    date: "2027-02-21", category: "Jumping", status: "Ready", ridersClip: true,
  },
  {
    id: 37, round: "RD 37", race: "Arabian Peninsula Racing Cup",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-02-16", category: "Flat Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 38, round: "RD 38", race: "Gulf Flat Racing Championship",
    country: "Qatar", city: "Doha", flag: assets.flags.qa,
    date: "2027-02-23", category: "Flat Racing", status: "Ready", ridersClip: true,
  },
  {
    id: 39, round: "RD 39", race: "UAE National Camel Racing Cup",
    country: "UAE", city: "Al Ain", flag: assets.flags.ae,
    date: "2027-02-20", category: "Camel Racing", status: "Scheduled", ridersClip: false,
  },
  {
    id: 40, round: "RD 40", race: "Arabian Camel Racing Masters",
    country: "Saudi Arabia", city: "Riyadh", flag: assets.flags.sa,
    date: "2027-02-27", category: "Camel Racing", status: "Ready", ridersClip: true,
  },
];

export default events;

