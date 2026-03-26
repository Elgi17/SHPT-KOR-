
import { Program, ClassSchedule, DaySchedule, TeacherMap, ScheduleHour } from './types';

export const SCHOOL_INFO = {
  name: "Shkolla Profesionale Teknike Korçë",
  tagline: "Arsimim Cilësor për Sfidat e Së Ardhmes",
  address: "Rruga 'Fan S. Noli', Nr. 45, Korçë, Shqipëri",
  phone: "+355 69 218 7967",
  email: "shkollateknikekorce@gmail.com",
  established: 1972,
  social: {
    facebook: "https://www.facebook.com/share/1FZbS7PRnp/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/shkollaprofesionaleteknike?igsh=MnFlcnoyZXlsb282",
    maps: "https://maps.app.goo.gl/MAbf4N738Vpk6bxDA"
  }
};

export const TEACHERS_MAP: TeacherMap = {
  1: "Jilita Bimbli", 2: "Morena Liço", 3: "Zamira Çarka", 4: "Ornela Baçka", 5: "Kristina Buzo",
  6: "Ilda Agolli", 7: "Mirela Plasa", 8: "Eriola Kerenxhi", 9: "Dorian Kote", 10: "Agim Hajdin",
  11: "Robert Mara", 12: "Llazar Topi", 13: "Kristina Merolli", 14: "Kostanca Doku", 15: "Monika Sulari",
  16: "Monika Shedollari", 17: "Kostika Qirjo", 18: "Diana Andoni", 19: "Migena Prifti", 20: "Arjan Jorgji",
  21: "Danjel Drabaj", 22: "Etviola Sulollari", 24: "Erjola Blloku", 25: "Krostika Marko", 26: "Pranvera Zhurka",
  27: "Ilir Vangjeli", 28: "Aurla Prifti", 29: "Arta Shaneti", 30: "Sotiraq Dojce", 31: "Alketa Rota",
  32: "Anila Shore", 33: "Roland Isak", 34: "Marsid Yzo", 35: "Julian Marko", 36: "Klodiana Boshka",
  37: "Kristi Sheremeni", 38: "Thimaq Kotori", 39: "Jozaldo Sotiri", 40: "Ilir Mosko", 41: "Devis Pllaha",
  42: "Brunilda Dojce", 43: "Dhimitra Sopoti", 44: "Theodhor Tome", 45: "Joan Mitre", 46: "Roland Barjamllari",
  47: "Denisa Venetiku", 48: "Gabriel Kita", 49: "Ronaldo Gega", 50: "Sotiraq Taçi", 51: "Lorena Morava",
  52: "Instruktor SHMT", 54: "Jorida Mano", 55: "Eranda Terpini"
};

const placeholderDay: ScheduleHour[] = [
  {hour:1,teacherId:1,type:"Teori"},
  {hour:2,teacherId:2,type:"Teori"},
  {hour:3,teacherId:3,type:"Teori"},
  {hour:4,teacherId:4,type:"Praktikë"},
  {hour:5,teacherId:5,type:"Praktikë"},
  {hour:6,teacherId:5,type:"Praktikë"}
];

const generatePlaceholderSchedule = () => ({
  "hëne": placeholderDay,
  "marte": placeholderDay,
  "merkure": placeholderDay,
  "ejnte": placeholderDay,
  "premte": placeholderDay
});

export const CLASS_DATA: ClassSchedule = {
  "10M": generatePlaceholderSchedule(),
  "10 E": generatePlaceholderSchedule(),
  "10 N": generatePlaceholderSchedule(),
  "10 T1": {
    "hëne": [
      { hour: 1, teacherId: 12, type: "Teori" },
      { hour: 2, teacherId: 37, type: "Teori" },
      { hour: 3, teacherId: 25, type: "Teori" },
      { hour: 4, teacherId: 38, type: "Praktikë" },
      { hour: 5, teacherId: 38, type: "Praktikë" },
      { hour: 6, teacherId: 38, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 12, type: "Teori" },
      { hour: 2, teacherId: 14, type: "Teori" },
      { hour: 3, teacherId: 11, type: "Teori" },
      { hour: 4, teacherId: 25, type: "Teori" },
      { hour: 5, teacherId: 37, type: "Teori" },
      { hour: 6, teacherId: 22, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 12, type: "Teori" },
      { hour: 2, teacherId: 21, type: "Teori" },
      { hour: 3, teacherId: 4, type: "Teori" },
      { hour: 4, teacherId: 9, type: "Teori" },
      { hour: 5, teacherId: 11, type: "Teori" },
      { hour: 6, teacherId: 16, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 37, type: "Teori" },
      { hour: 2, teacherId: 21, type: "Teori" },
      { hour: 3, teacherId: 17, type: "Teori" },
      { hour: 4, teacherId: 9, type: "Teori" },
      { hour: 5, teacherId: 22, type: "Teori" },
      { hour: 6, teacherId: 37, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 4, type: "Teori" },
      { hour: 2, teacherId: 37, type: "Teori" },
      { hour: 3, teacherId: 37, type: "Teori" },
      { hour: 4, teacherId: 9, type: "Teori" },
      { hour: 5, teacherId: 16, type: "Teori" },
      { hour: 6, teacherId: 22, type: "Teori" }
    ]
  },
  "10 T2": {
    "hëne": [
      { hour: 1, teacherId: 11, type: "Teori" },
      { hour: 2, teacherId: 12, type: "Teori" },
      { hour: 3, teacherId: 4, type: "Teori" },
      { hour: 4, teacherId: 22, type: "Teori" },
      { hour: 5, teacherId: 14, type: "Teori" },
      { hour: 6, teacherId: 37, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 11, type: "Teori" },
      { hour: 2, teacherId: 12, type: "Teori" },
      { hour: 3, teacherId: 9, type: "Teori" },
      { hour: 4, teacherId: 38, type: "Praktikë" },
      { hour: 5, teacherId: 38, type: "Praktikë" },
      { hour: 6, teacherId: 38, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 37, type: "Teori" },
      { hour: 2, teacherId: 12, type: "Teori" },
      { hour: 3, teacherId: 37, type: "Teori" },
      { hour: 4, teacherId: 4, type: "Teori" },
      { hour: 5, teacherId: 9, type: "Teori" },
      { hour: 6, teacherId: 11, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 21, type: "Teori" },
      { hour: 2, teacherId: 17, type: "Teori" },
      { hour: 3, teacherId: 21, type: "Teori" },
      { hour: 4, teacherId: 16, type: "Teori" },
      { hour: 5, teacherId: 37, type: "Teori" },
      { hour: 6, teacherId: 9, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 22, type: "Teori" },
      { hour: 2, teacherId: 17, type: "Teori" },
      { hour: 3, teacherId: 21, type: "Teori" },
      { hour: 4, teacherId: 37, type: "Teori" },
      { hour: 5, teacherId: 37, type: "Teori" },
      { hour: 6, teacherId: 11, type: "Teori" }
    ]
  },
  "11M": generatePlaceholderSchedule(),
  "11 E": {
    "hëne": [
      { hour: 1, teacherId: 30, type: "Teori" },
      { hour: 2, teacherId: 31, type: "Teori" },
      { hour: 3, teacherId: 31, type: "Teori" },
      { hour: 4, teacherId: 30, type: "Teori" },
      { hour: 5, teacherId: 30, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 8, type: "Teori" },
      { hour: 2, teacherId: 20, type: "Teori" },
      { hour: 3, teacherId: 5, type: "Teori" },
      { hour: 4, teacherId: 30, type: "Teori" },
      { hour: 5, teacherId: 30, type: "Teori" },
      { hour: 6, teacherId: 31, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 5, type: "Teori" },
      { hour: 2, teacherId: 24, type: "Teori" },
      { hour: 3, teacherId: 17, type: "Teori" },
      { hour: 4, teacherId: 30, type: "Teori" },
      { hour: 5, teacherId: 30, type: "Teori" },
      { hour: 6, teacherId: 30, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 35, type: "Praktikë" },
      { hour: 2, teacherId: 35, type: "Praktikë" },
      { hour: 3, teacherId: 35, type: "Praktikë" },
      { hour: 4, teacherId: 35, type: "Praktikë" },
      { hour: 5, teacherId: 35, type: "Praktikë" },
      { hour: 6, teacherId: 35, type: "Praktikë" },
      { hour: 7, teacherId: 35, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 35, type: "Praktikë" },
      { hour: 2, teacherId: 35, type: "Praktikë" },
      { hour: 3, teacherId: 35, type: "Praktikë" },
      { hour: 4, teacherId: 35, type: "Praktikë" },
      { hour: 5, teacherId: 35, type: "Praktikë" },
      { hour: 6, teacherId: 35, type: "Praktikë" },
      { hour: 7, teacherId: 35, type: "Praktikë" }
    ]
  },
  "11 N": {
    "hëne": [
      { hour: 1, teacherId: 16, type: "Teori" },
      { hour: 2, teacherId: 24, type: "Teori" },
      { hour: 3, teacherId: 36, type: "Teori" },
      { hour: 4, teacherId: 36, type: "Teori" },
      { hour: 5, teacherId: 7, type: "Teori" },
      { hour: 6, teacherId: 40, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 36, type: "Teori" },
      { hour: 2, teacherId: 36, type: "Teori" },
      { hour: 3, teacherId: 40, type: "Teori" },
      { hour: 4, teacherId: 4, type: "Teori" },
      { hour: 5, teacherId: 4, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 36, type: "Teori" },
      { hour: 2, teacherId: 36, type: "Teori" },
      { hour: 3, teacherId: 36, type: "Teori" },
      { hour: 4, teacherId: 39, type: "Teori" },
      { hour: 5, teacherId: 39, type: "Teori" },
      { hour: 6, teacherId: 21, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 40, type: "Praktikë" },
      { hour: 2, teacherId: 40, type: "Praktikë" },
      { hour: 3, teacherId: 40, type: "Praktikë" },
      { hour: 4, teacherId: 40, type: "Praktikë" },
      { hour: 5, teacherId: 40, type: "Praktikë" },
      { hour: 6, teacherId: 40, type: "Praktikë" },
      { hour: 7, teacherId: 40, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 40, type: "Praktikë" },
      { hour: 2, teacherId: 40, type: "Praktikë" },
      { hour: 3, teacherId: 40, type: "Praktikë" },
      { hour: 4, teacherId: 40, type: "Praktikë" },
      { hour: 5, teacherId: 40, type: "Praktikë" },
      { hour: 6, teacherId: 40, type: "Praktikë" },
      { hour: 7, teacherId: 40, type: "Praktikë" }
    ]
  },
  "11 T": {
    "hëne": [
      { hour: 1, teacherId: 37, type: "Teori" },
      { hour: 2, teacherId: 36, type: "Teori" },
      { hour: 3, teacherId: 37, type: "Teori" },
      { hour: 4, teacherId: 37, type: "Teori" },
      { hour: 5, teacherId: 24, type: "Teori" },
      { hour: 6, teacherId: 4, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 4, type: "Teori" },
      { hour: 2, teacherId: 37, type: "Teori" },
      { hour: 3, teacherId: 37, type: "Teori" },
      { hour: 4, teacherId: 40, type: "Teori" },
      { hour: 5, teacherId: 36, type: "Teori" },
      { hour: 6, teacherId: 37, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 38, type: "Praktikë" },
      { hour: 2, teacherId: 38, type: "Praktikë" },
      { hour: 3, teacherId: 38, type: "Praktikë" },
      { hour: 4, teacherId: 38, type: "Praktikë" },
      { hour: 5, teacherId: 38, type: "Praktikë" },
      { hour: 6, teacherId: 38, type: "Praktikë" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 38, type: "Praktikë" },
      { hour: 2, teacherId: 38, type: "Praktikë" },
      { hour: 3, teacherId: 38, type: "Praktikë" },
      { hour: 4, teacherId: 38, type: "Praktikë" },
      { hour: 5, teacherId: 38, type: "Praktikë" },
      { hour: 6, teacherId: 38, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 21, type: "Teori" },
      { hour: 2, teacherId: 16, type: "Teori" },
      { hour: 3, teacherId: 7, type: "Teori" },
      { hour: 4, teacherId: 40, type: "Teori" },
      { hour: 5, teacherId: 40, type: "Teori" }
    ]
  },
  "10C1": {
    "hëne": [
      { hour: 1, teacherId: 27, type: "Praktikë" },
      { hour: 2, teacherId: 27, type: "Praktikë" },
      { hour: 3, teacherId: 27, type: "Praktikë" },
      { hour: 4, teacherId: 8, type: "Teori" },
      { hour: 5, teacherId: 11, type: "Teori" },
      { hour: 6, teacherId: 22, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 29, type: "Teori" },
      { hour: 2, teacherId: 8, type: "Teori" },
      { hour: 3, teacherId: 17, type: "Teori" },
      { hour: 4, teacherId: 32, type: "Teori" },
      { hour: 5, teacherId: 22, type: "Teori" },
      { hour: 6, teacherId: 11, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 10, type: "Teori" },
      { hour: 2, teacherId: 29, type: "Teori" },
      { hour: 3, teacherId: 15, type: "Teori" },
      { hour: 4, teacherId: 8, type: "Teori" },
      { hour: 5, teacherId: 22, type: "Teori" },
      { hour: 6, teacherId: 15, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 29, type: "Teori" },
      { hour: 3, teacherId: 4, type: "Teori" },
      { hour: 4, teacherId: 24, type: "Teori" },
      { hour: 5, teacherId: 28, type: "Teori" },
      { hour: 6, teacherId: 10, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 10, type: "Teori" },
      { hour: 2, teacherId: 28, type: "Teori" },
      { hour: 3, teacherId: 17, type: "Teori" },
      { hour: 4, teacherId: 20, type: "Teori" },
      { hour: 5, teacherId: 24, type: "Teori" },
      { hour: 6, teacherId: 4, type: "Teori" }
    ]
  },
  "10C2": {
    "hëne": [
      { hour: 1, teacherId: 13, type: "Teori" },
      { hour: 2, teacherId: 18, type: "Teori" },
      { hour: 3, teacherId: 22, type: "Teori" },
      { hour: 4, teacherId: 27, type: "Praktikë" },
      { hour: 5, teacherId: 27, type: "Praktikë" },
      { hour: 6, teacherId: 27, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 18, type: "Teori" },
      { hour: 2, teacherId: 9, type: "Teori" },
      { hour: 3, teacherId: 15, type: "Teori" },
      { hour: 4, teacherId: 17, type: "Teori" },
      { hour: 5, teacherId: 29, type: "Teori" },
      { hour: 6, teacherId: 13, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 32, type: "Teori" },
      { hour: 3, teacherId: 29, type: "Teori" },
      { hour: 4, teacherId: 10, type: "Teori" },
      { hour: 5, teacherId: 17, type: "Teori" },
      { hour: 6, teacherId: 9, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 29, type: "Teori" },
      { hour: 2, teacherId: 10, type: "Teori" },
      { hour: 3, teacherId: 24, type: "Teori" },
      { hour: 4, teacherId: 28, type: "Teori" },
      { hour: 5, teacherId: 20, type: "Teori" },
      { hour: 6, teacherId: 4, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 9, type: "Teori" },
      { hour: 2, teacherId: 10, type: "Teori" },
      { hour: 3, teacherId: 24, type: "Teori" },
      { hour: 4, teacherId: 17, type: "Teori" },
      { hour: 5, teacherId: 4, type: "Teori" },
      { hour: 6, teacherId: 28, type: "Teori" }
    ]
  },
  "11C1": {
    "hëne": [
      { hour: 1, teacherId: 29, type: "Teori" },
      { hour: 2, teacherId: 4, type: "Teori" },
      { hour: 3, teacherId: 7, type: "Teori" },
      { hour: 4, teacherId: 28, type: "Teori" },
      { hour: 5, teacherId: 32, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 17, type: "Teori" },
      { hour: 2, teacherId: 5, type: "Teori" },
      { hour: 3, teacherId: 32, type: "Teori" },
      { hour: 4, teacherId: 24, type: "Teori" },
      { hour: 5, teacherId: 27, type: "Teori" },
      { hour: 6, teacherId: 28, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 28, type: "Teori" },
      { hour: 2, teacherId: 20, type: "Teori" },
      { hour: 3, teacherId: 28, type: "Teori" },
      { hour: 4, teacherId: 34, type: "Teori" },
      { hour: 5, teacherId: 34, type: "Teori" },
      { hour: 6, teacherId: 27, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 50, type: "Praktikë" },
      { hour: 2, teacherId: 50, type: "Praktikë" },
      { hour: 3, teacherId: 50, type: "Praktikë" },
      { hour: 4, teacherId: 50, type: "Praktikë" },
      { hour: 5, teacherId: 50, type: "Praktikë" },
      { hour: 6, teacherId: 50, type: "Praktikë" },
      { hour: 7, teacherId: 50, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 50, type: "Praktikë" },
      { hour: 2, teacherId: 50, type: "Praktikë" },
      { hour: 3, teacherId: 50, type: "Praktikë" },
      { hour: 4, teacherId: 50, type: "Praktikë" },
      { hour: 5, teacherId: 50, type: "Praktikë" },
      { hour: 6, teacherId: 50, type: "Praktikë" },
      { hour: 7, teacherId: 50, type: "Praktikë" }
    ]
  },
  "11C2": {
    "hëne": [
      { hour: 1, teacherId: 7, type: "Teori" },
      { hour: 2, teacherId: 28, type: "Teori" },
      { hour: 3, teacherId: 34, type: "Teori" },
      { hour: 4, teacherId: 32, type: "Teori" },
      { hour: 5, teacherId: 29, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 28, type: "Teori" },
      { hour: 2, teacherId: 28, type: "Teori" },
      { hour: 3, teacherId: 4, type: "Teori" },
      { hour: 4, teacherId: 27, type: "Teori" },
      { hour: 5, teacherId: 20, type: "Teori" },
      { hour: 6, teacherId: 17, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 24, type: "Teori" },
      { hour: 2, teacherId: 27, type: "Teori" },
      { hour: 3, teacherId: 32, type: "Teori" },
      { hour: 4, teacherId: 28, type: "Teori" },
      { hour: 5, teacherId: 4, type: "Teori" },
      { hour: 6, teacherId: 34, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 52, type: "Praktikë" },
      { hour: 2, teacherId: 52, type: "Praktikë" },
      { hour: 3, teacherId: 52, type: "Praktikë" },
      { hour: 4, teacherId: 52, type: "Praktikë" },
      { hour: 5, teacherId: 52, type: "Praktikë" },
      { hour: 6, teacherId: 52, type: "Praktikë" },
      { hour: 7, teacherId: 52, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 52, type: "Praktikë" },
      { hour: 2, teacherId: 52, type: "Praktikë" },
      { hour: 3, teacherId: 52, type: "Praktikë" },
      { hour: 4, teacherId: 52, type: "Praktikë" },
      { hour: 5, teacherId: 52, type: "Praktikë" },
      { hour: 6, teacherId: 52, type: "Praktikë" },
      { hour: 7, teacherId: 52, type: "Praktikë" }
    ]
  },
  "12 M": {
    "hëne": [
      { hour: 1, teacherId: 33, type: "Praktikë" },
      { hour: 2, teacherId: 33, type: "Praktikë" },
      { hour: 3, teacherId: 33, type: "Praktikë" },
      { hour: 4, teacherId: 33, type: "Praktikë" },
      { hour: 5, teacherId: 33, type: "Praktikë" },
      { hour: 6, teacherId: 33, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 33, type: "Praktikë" },
      { hour: 2, teacherId: 33, type: "Praktikë" },
      { hour: 3, teacherId: 33, type: "Praktikë" },
      { hour: 4, teacherId: 33, type: "Praktikë" },
      { hour: 5, teacherId: 33, type: "Praktikë" },
      { hour: 6, teacherId: 33, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 50, type: "Praktikë" },
      { hour: 2, teacherId: 50, type: "Praktikë" },
      { hour: 3, teacherId: 50, type: "Praktikë" },
      { hour: 4, teacherId: 32, type: "Teori" },
      { hour: 5, teacherId: 3, type: "Teori" },
      { hour: 6, teacherId: 10, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 8, type: "Teori" },
      { hour: 2, teacherId: 26, type: "Teori" },
      { hour: 3, teacherId: 29, type: "Teori" },
      { hour: 4, teacherId: 10, type: "Teori" },
      { hour: 5, teacherId: 32, type: "Teori" },
      { hour: 6, teacherId: 32, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 29, type: "Teori" },
      { hour: 2, teacherId: 25, type: "Teori" },
      { hour: 3, teacherId: 26, type: "Teori" },
      { hour: 4, teacherId: 8, type: "Teori" },
      { hour: 5, teacherId: 3, type: "Teori" },
      { hour: 6, teacherId: 20, type: "Teori" }
    ]
  },
  "12 E": {
    "hëne": [
      { hour: 1, teacherId: 35, type: "Praktikë" },
      { hour: 2, teacherId: 35, type: "Praktikë" },
      { hour: 3, teacherId: 35, type: "Praktikë" },
      { hour: 4, teacherId: 35, type: "Praktikë" },
      { hour: 5, teacherId: 35, type: "Praktikë" },
      { hour: 6, teacherId: 35, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 35, type: "Praktikë" },
      { hour: 2, teacherId: 35, type: "Praktikë" },
      { hour: 3, teacherId: 35, type: "Praktikë" },
      { hour: 4, teacherId: 35, type: "Praktikë" },
      { hour: 5, teacherId: 35, type: "Praktikë" },
      { hour: 6, teacherId: 35, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 30, type: "Teori" },
      { hour: 2, teacherId: 30, type: "Teori" },
      { hour: 3, teacherId: 30, type: "Teori" },
      { hour: 4, teacherId: 31, type: "Teori" },
      { hour: 5, teacherId: 31, type: "Teori" },
      { hour: 6, teacherId: 31, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 31, type: "Teori" },
      { hour: 2, teacherId: 31, type: "Teori" },
      { hour: 3, teacherId: 8, type: "Teori" },
      { hour: 4, teacherId: 54, type: "Teori" },
      { hour: 5, teacherId: 11, type: "Teori" },
      { hour: 6, teacherId: 5, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 8, type: "Teori" },
      { hour: 3, teacherId: 25, type: "Teori" },
      { hour: 4, teacherId: 11, type: "Teori" },
      { hour: 5, teacherId: 54, type: "Teori" },
      { hour: 6, teacherId: 3, type: "Teori" }
    ]
  },
  "12 N": {
    "hëne": [
      { hour: 1, teacherId: 39, type: "Praktikë" },
      { hour: 2, teacherId: 39, type: "Praktikë" },
      { hour: 3, teacherId: 39, type: "Praktikë" },
      { hour: 4, teacherId: 39, type: "Praktikë" },
      { hour: 5, teacherId: 39, type: "Praktikë" },
      { hour: 6, teacherId: 39, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 39, type: "Praktikë" },
      { hour: 2, teacherId: 39, type: "Praktikë" },
      { hour: 3, teacherId: 39, type: "Praktikë" },
      { hour: 4, teacherId: 39, type: "Praktikë" },
      { hour: 5, teacherId: 39, type: "Praktikë" },
      { hour: 6, teacherId: 39, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 39, type: "Praktikë" },
      { hour: 2, teacherId: 39, type: "Praktikë" },
      { hour: 3, teacherId: 39, type: "Praktikë" },
      { hour: 4, teacherId: 5, type: "Teori" },
      { hour: 5, teacherId: 41, type: "Teori" },
      { hour: 6, teacherId: 41, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 9, type: "Teori" },
      { hour: 2, teacherId: 5, type: "Teori" },
      { hour: 3, teacherId: 11, type: "Teori" },
      { hour: 4, teacherId: 20, type: "Teori" },
      { hour: 5, teacherId: 54, type: "Teori" },
      { hour: 6, teacherId: 36, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 11, type: "Teori" },
      { hour: 2, teacherId: 9, type: "Teori" },
      { hour: 3, teacherId: 54, type: "Teori" },
      { hour: 4, teacherId: 39, type: "Teori" },
      { hour: 5, teacherId: 25, type: "Teori" },
      { hour: 6, teacherId: 39, type: "Teori" }
    ]
  },
  "12 C": {
    "hëne": [
      { hour: 1, teacherId: 50, type: "Praktikë" },
      { hour: 2, teacherId: 50, type: "Praktikë" },
      { hour: 3, teacherId: 50, type: "Praktikë" },
      { hour: 4, teacherId: 34, type: "Praktikë" },
      { hour: 5, teacherId: 34, type: "Praktikë" },
      { hour: 6, teacherId: 34, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 34, type: "Praktikë" },
      { hour: 2, teacherId: 34, type: "Praktikë" },
      { hour: 3, teacherId: 34, type: "Praktikë" },
      { hour: 4, teacherId: 34, type: "Praktikë" },
      { hour: 5, teacherId: 34, type: "Praktikë" },
      { hour: 6, teacherId: 34, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 34, type: "Praktikë" },
      { hour: 2, teacherId: 34, type: "Praktikë" },
      { hour: 3, teacherId: 34, type: "Praktikë" },
      { hour: 4, teacherId: 20, type: "Teori" },
      { hour: 5, teacherId: 8, type: "Teori" },
      { hour: 6, teacherId: 3, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 11, type: "Teori" },
      { hour: 2, teacherId: 8, type: "Teori" },
      { hour: 3, teacherId: 54, type: "Teori" },
      { hour: 4, teacherId: 34, type: "Praktikë" },
      { hour: 5, teacherId: 34, type: "Praktikë" },
      { hour: 6, teacherId: 34, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 25, type: "Teori" },
      { hour: 2, teacherId: 54, type: "Teori" },
      { hour: 3, teacherId: 11, type: "Teori" },
      { hour: 4, teacherId: 3, type: "Teori" },
      { hour: 5, teacherId: 34, type: "Praktikë" },
      { hour: 6, teacherId: 34, type: "Praktikë" }
    ]
  },
  "12 T": {
    "hëne": [
      { hour: 1, teacherId: 49, type: "Praktikë" },
      { hour: 2, teacherId: 49, type: "Praktikë" },
      { hour: 3, teacherId: 49, type: "Praktikë" },
      { hour: 4, teacherId: 49, type: "Praktikë" },
      { hour: 5, teacherId: 49, type: "Praktikë" },
      { hour: 6, teacherId: 49, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 49, type: "Praktikë" },
      { hour: 2, teacherId: 49, type: "Praktikë" },
      { hour: 3, teacherId: 49, type: "Praktikë" },
      { hour: 4, teacherId: 49, type: "Praktikë" },
      { hour: 5, teacherId: 49, type: "Praktikë" },
      { hour: 6, teacherId: 49, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 49, type: "Praktikë" },
      { hour: 2, teacherId: 49, type: "Praktikë" },
      { hour: 3, teacherId: 49, type: "Praktikë" },
      { hour: 4, teacherId: 37, type: "Teori" },
      { hour: 5, teacherId: 37, type: "Teori" },
      { hour: 6, teacherId: 5, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 5, type: "Teori" },
      { hour: 2, teacherId: 54, type: "Teori" },
      { hour: 3, teacherId: 37, type: "Teori" },
      { hour: 4, teacherId: 11, type: "Teori" },
      { hour: 5, teacherId: 8, type: "Teori" },
      { hour: 6, teacherId: 21, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 37, type: "Teori" },
      { hour: 2, teacherId: 40, type: "Teori" },
      { hour: 3, teacherId: 8, type: "Teori" },
      { hour: 4, teacherId: 54, type: "Teori" },
      { hour: 5, teacherId: 11, type: "Teori" },
      { hour: 6, teacherId: 25, type: "Teori" }
    ]
  },
  "13 M": {
    "hëne": [
      { hour: 1, teacherId: 18, type: "Teori" },
      { hour: 2, teacherId: 20, type: "Teori" },
      { hour: 3, teacherId: 24, type: "Teori" },
      { hour: 4, teacherId: 17, type: "Teori" },
      { hour: 5, teacherId: 3, type: "Teori" },
      { hour: 6, teacherId: 29, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 16, type: "Teori" },
      { hour: 2, teacherId: 18, type: "Teori" },
      { hour: 3, teacherId: 20, type: "Teori" },
      { hour: 4, teacherId: 7, type: "Teori" },
      { hour: 5, teacherId: 24, type: "Teori" },
      { hour: 6, teacherId: 27, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 54, type: "Teori" },
      { hour: 2, teacherId: 54, type: "Teori" },
      { hour: 3, teacherId: 27, type: "Teori" },
      { hour: 4, teacherId: 7, type: "Teori" },
      { hour: 5, teacherId: 26, type: "Teori" },
      { hour: 6, teacherId: 24, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 26, type: "Teori" },
      { hour: 2, teacherId: 51, type: "Teori" },
      { hour: 3, teacherId: 13, type: "Teori" },
      { hour: 4, teacherId: 3, type: "Teori" },
      { hour: 5, teacherId: 42, type: "Teori" },
      { hour: 6, teacherId: 29, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 32, type: "Praktikë" },
      { hour: 2, teacherId: 32, type: "Praktikë" },
      { hour: 3, teacherId: 32, type: "Praktikë" },
      { hour: 4, teacherId: 32, type: "Praktikë" },
      { hour: 5, teacherId: 32, type: "Praktikë" },
      { hour: 6, teacherId: 32, type: "Praktikë" }
    ]
  },
  "13C": {
    "hëne": [
      { hour: 1, teacherId: 24, type: "Teori" },
      { hour: 2, teacherId: 17, type: "Teori" },
      { hour: 3, teacherId: 12, type: "Teori" },
      { hour: 4, teacherId: 18, type: "Teori" },
      { hour: 5, teacherId: 13, type: "Teori" },
      { hour: 6, teacherId: 3, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 7, type: "Teori" },
      { hour: 2, teacherId: 16, type: "Teori" },
      { hour: 3, teacherId: 27, type: "Teori" },
      { hour: 4, teacherId: 12, type: "Teori" },
      { hour: 5, teacherId: 18, type: "Teori" },
      { hour: 6, teacherId: 15, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 27, type: "Teori" },
      { hour: 2, teacherId: 42, type: "Teori" },
      { hour: 3, teacherId: 54, type: "Teori" },
      { hour: 4, teacherId: 54, type: "Teori" },
      { hour: 5, teacherId: 27, type: "Teori" },
      { hour: 6, teacherId: 19, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 34, type: "Teori" },
      { hour: 2, teacherId: 34, type: "Teori" },
      { hour: 3, teacherId: 7, type: "Teori" },
      { hour: 4, teacherId: 42, type: "Teori" },
      { hour: 5, teacherId: 3, type: "Teori" },
      { hour: 6, teacherId: 19, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 27, type: "Praktikë" },
      { hour: 2, teacherId: 27, type: "Praktikë" },
      { hour: 3, teacherId: 27, type: "Praktikë" },
      { hour: 4, teacherId: 27, type: "Praktikë" },
      { hour: 5, teacherId: 27, type: "Praktikë" },
      { hour: 6, teacherId: 27, type: "Praktikë" }
    ]
  },
  "13 E": {
    "hëne": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 30, type: "Teori" },
      { hour: 3, teacherId: 18, type: "Teori" },
      { hour: 4, teacherId: 3, type: "Teori" },
      { hour: 5, teacherId: 17, type: "Teori" },
      { hour: 6, teacherId: 12, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 31, type: "Teori" },
      { hour: 3, teacherId: 12, type: "Teori" },
      { hour: 4, teacherId: 18, type: "Teori" },
      { hour: 5, teacherId: 15, type: "Teori" },
      { hour: 6, teacherId: 16, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 42, type: "Teori" },
      { hour: 2, teacherId: 7, type: "Teori" },
      { hour: 3, teacherId: 31, type: "Teori" },
      { hour: 4, teacherId: 3, type: "Teori" },
      { hour: 5, teacherId: 54, type: "Teori" },
      { hour: 6, teacherId: 54, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 30, type: "Teori" },
      { hour: 2, teacherId: 13, type: "Teori" },
      { hour: 3, teacherId: 42, type: "Teori" },
      { hour: 4, teacherId: 31, type: "Teori" },
      { hour: 5, teacherId: 7, type: "Teori" },
      { hour: 6, teacherId: 24, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 31, type: "Praktikë" },
      { hour: 2, teacherId: 31, type: "Praktikë" },
      { hour: 3, teacherId: 31, type: "Praktikë" },
      { hour: 4, teacherId: 31, type: "Praktikë" },
      { hour: 5, teacherId: 31, type: "Praktikë" },
      { hour: 6, teacherId: 31, type: "Praktikë" }
    ]
  },
  "13 N": {
    "hëne": [
      { hour: 1, teacherId: 22, type: "Teori" },
      { hour: 2, teacherId: 22, type: "Teori" },
      { hour: 3, teacherId: 41, type: "Teori" },
      { hour: 4, teacherId: 13, type: "Teori" },
      { hour: 5, teacherId: 12, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 20, type: "Teori" },
      { hour: 2, teacherId: 31, type: "Teori" },
      { hour: 3, teacherId: 12, type: "Teori" },
      { hour: 4, teacherId: 18, type: "Teori" },
      { hour: 5, teacherId: 15, type: "Teori" },
      { hour: 6, teacherId: 16, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 42, type: "Teori" },
      { hour: 2, teacherId: 7, type: "Teori" },
      { hour: 3, teacherId: 31, type: "Teori" },
      { hour: 4, teacherId: 3, type: "Teori" },
      { hour: 5, teacherId: 54, type: "Teori" },
      { hour: 6, teacherId: 54, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 30, type: "Teori" },
      { hour: 2, teacherId: 13, type: "Teori" },
      { hour: 3, teacherId: 42, type: "Teori" },
      { hour: 4, teacherId: 31, type: "Teori" },
      { hour: 5, teacherId: 7, type: "Teori" },
      { hour: 6, teacherId: 24, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 31, type: "Praktikë" },
      { hour: 2, teacherId: 31, type: "Praktikë" },
      { hour: 3, teacherId: 31, type: "Praktikë" },
      { hour: 4, teacherId: 31, type: "Praktikë" },
      { hour: 5, teacherId: 31, type: "Praktikë" },
      { hour: 6, teacherId: 31, type: "Praktikë" }
    ]
  },
  "13 T": {
    "hëne": [
      { hour: 1, teacherId: 40, type: "Teori" },
      { hour: 2, teacherId: 40, type: "Teori" },
      { hour: 3, teacherId: 16, type: "Teori" },
      { hour: 4, teacherId: 24, type: "Teori" },
      { hour: 5, teacherId: 18, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 40, type: "Teori" },
      { hour: 2, teacherId: 7, type: "Teori" },
      { hour: 3, teacherId: 18, type: "Teori" },
      { hour: 4, teacherId: 13, type: "Teori" },
      { hour: 5, teacherId: 12, type: "Teori" },
      { hour: 6, teacherId: 55, type: "Teori" },
      { hour: 7, teacherId: 55, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 7, type: "Teori" },
      { hour: 2, teacherId: 19, type: "Teori" },
      { hour: 3, teacherId: 40, type: "Teori" },
      { hour: 4, teacherId: 12, type: "Teori" },
      { hour: 5, teacherId: 36, type: "Teori" },
      { hour: 6, teacherId: 36, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 51, type: "Teori" },
      { hour: 2, teacherId: 16, type: "Teori" },
      { hour: 3, teacherId: 5, type: "Teori" },
      { hour: 4, teacherId: 5, type: "Teori" },
      { hour: 5, teacherId: 19, type: "Teori" },
      { hour: 6, teacherId: 42, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 38, type: "Praktikë" },
      { hour: 2, teacherId: 38, type: "Praktikë" },
      { hour: 3, teacherId: 38, type: "Praktikë" },
      { hour: 4, teacherId: 38, type: "Praktikë" },
      { hour: 5, teacherId: 38, type: "Praktikë" },
      { hour: 6, teacherId: 38, type: "Praktikë" }
    ]
  },
  "10 A": {
    "hëne": [
      { hour: 1, teacherId: 42, type: "Teori" },
      { hour: 2, teacherId: 15, type: "Teori" },
      { hour: 3, teacherId: 47, type: "Teori" },
      { hour: 4, teacherId: 6, type: "Teori" },
      { hour: 5, teacherId: 2, type: "Teori" },
      { hour: 6, teacherId: 19, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 42, type: "Teori" },
      { hour: 2, teacherId: 47, type: "Teori" },
      { hour: 3, teacherId: 47, type: "Teori" },
      { hour: 4, teacherId: 44, type: "Praktikë" },
      { hour: 5, teacherId: 44, type: "Praktikë" },
      { hour: 6, teacherId: 44, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 1, type: "Teori" },
      { hour: 2, teacherId: 18, type: "Teori" },
      { hour: 3, teacherId: 13, type: "Teori" },
      { hour: 4, teacherId: 14, type: "Teori" },
      { hour: 5, teacherId: 6, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 43, type: "Teori" },
      { hour: 2, teacherId: 2, type: "Teori" },
      { hour: 3, teacherId: 1, type: "Teori" },
      { hour: 4, teacherId: 6, type: "Teori" },
      { hour: 5, teacherId: 18, type: "Teori" },
      { hour: 6, teacherId: 15, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 1, type: "Teori" },
      { hour: 2, teacherId: 19, type: "Teori" },
      { hour: 3, teacherId: 18, type: "Teori" },
      { hour: 4, teacherId: 13, type: "Teori" },
      { hour: 5, teacherId: 15, type: "Teori" }
    ]
  },
  "10 B": {
    "hëne": [
      { hour: 1, teacherId: 2, type: "Teori" },
      { hour: 2, teacherId: 6, type: "Teori" },
      { hour: 3, teacherId: 19, type: "Teori" },
      { hour: 4, teacherId: 47, type: "Teori" },
      { hour: 5, teacherId: 47, type: "Teori" },
      { hour: 6, teacherId: 42, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 47, type: "Teori" },
      { hour: 2, teacherId: 42, type: "Teori" },
      { hour: 3, teacherId: 19, type: "Teori" },
      { hour: 4, teacherId: 45, type: "Praktikë" },
      { hour: 5, teacherId: 45, type: "Praktikë" },
      { hour: 6, teacherId: 45, type: "Praktikë" }
    ],
    "merkure": [
      { hour: 1, teacherId: 6, type: "Teori" },
      { hour: 2, teacherId: 1, type: "Teori" },
      { hour: 3, teacherId: 14, type: "Teori" },
      { hour: 4, teacherId: 18, type: "Teori" },
      { hour: 5, teacherId: 13, type: "Teori" },
      { hour: 6, teacherId: 43, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 14, type: "Teori" },
      { hour: 2, teacherId: 1, type: "Teori" },
      { hour: 3, teacherId: 2, type: "Teori" },
      { hour: 4, teacherId: 18, type: "Teori" },
      { hour: 5, teacherId: 6, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 18, type: "Teori" },
      { hour: 2, teacherId: 1, type: "Teori" },
      { hour: 3, teacherId: 15, type: "Teori" },
      { hour: 4, teacherId: 14, type: "Teori" },
      { hour: 5, teacherId: 13, type: "Teori" }
    ]
  },
  "11 A": {
    "hëne": [
      { hour: 1, teacherId: 10, type: "Teori" },
      { hour: 2, teacherId: 46, type: "Teori" },
      { hour: 3, teacherId: 6, type: "Teori" },
      { hour: 4, teacherId: 42, type: "Teori" },
      { hour: 5, teacherId: 43, type: "Teori" },
      { hour: 6, teacherId: 47, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 2, type: "Teori" },
      { hour: 2, teacherId: 46, type: "Teori" },
      { hour: 3, teacherId: 43, type: "Teori" },
      { hour: 4, teacherId: 47, type: "Teori" },
      { hour: 5, teacherId: 43, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 25, type: "Praktikë" },
      { hour: 2, teacherId: 25, type: "Praktikë" },
      { hour: 3, teacherId: 25, type: "Praktikë" },
      { hour: 4, teacherId: 25, type: "Praktikë" },
      { hour: 5, teacherId: 25, type: "Praktikë" },
      { hour: 6, teacherId: 25, type: "Praktikë" },
      { hour: 7, teacherId: 25, type: "Praktikë" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 25, type: "Praktikë" },
      { hour: 2, teacherId: 25, type: "Praktikë" },
      { hour: 3, teacherId: 25, type: "Praktikë" },
      { hour: 4, teacherId: 25, type: "Praktikë" },
      { hour: 5, teacherId: 25, type: "Praktikë" },
      { hour: 6, teacherId: 25, type: "Praktikë" },
      { hour: 7, teacherId: 25, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 19, type: "Teori" },
      { hour: 2, teacherId: 47, type: "Teori" },
      { hour: 3, teacherId: 14, type: "Teori" },
      { hour: 4, teacherId: 43, type: "Teori" },
      { hour: 5, teacherId: 2, type: "Teori" },
      { hour: 6, teacherId: 46, type: "Teori" }
    ]
  },
  "11 B": {
    "hëne": [
      { hour: 1, teacherId: 47, type: "Teori" },
      { hour: 2, teacherId: 43, type: "Teori" },
      { hour: 3, teacherId: 10, type: "Teori" },
      { hour: 4, teacherId: 46, type: "Teori" },
      { hour: 5, teacherId: 42, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 46, type: "Teori" },
      { hour: 2, teacherId: 43, type: "Teori" },
      { hour: 3, teacherId: 46, type: "Teori" },
      { hour: 4, teacherId: 2, type: "Teori" },
      { hour: 5, teacherId: 47, type: "Teori" },
      { hour: 6, teacherId: 43, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 48, type: "Praktikë" },
      { hour: 2, teacherId: 48, type: "Praktikë" },
      { hour: 3, teacherId: 48, type: "Praktikë" },
      { hour: 4, teacherId: 48, type: "Praktikë" },
      { hour: 5, teacherId: 48, type: "Praktikë" },
      { hour: 6, teacherId: 48, type: "Praktikë" },
      { hour: 7, teacherId: 48, type: "Praktikë" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 48, type: "Praktikë" },
      { hour: 2, teacherId: 48, type: "Praktikë" },
      { hour: 3, teacherId: 48, type: "Praktikë" },
      { hour: 4, teacherId: 48, type: "Praktikë" },
      { hour: 5, teacherId: 48, type: "Praktikë" },
      { hour: 6, teacherId: 48, type: "Praktikë" },
      { hour: 7, teacherId: 48, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 46, type: "Teori" },
      { hour: 2, teacherId: 6, type: "Teori" },
      { hour: 3, teacherId: 19, type: "Teori" },
      { hour: 4, teacherId: 2, type: "Teori" },
      { hour: 5, teacherId: 43, type: "Teori" },
      { hour: 6, teacherId: 14, type: "Teori" }
    ]
  },
  "12 A/MB": {
    "hëne": [
      { hour: 1, teacherId: 15, type: "Teori" },
      { hour: 2, teacherId: 10, type: "Teori" },
      { hour: 3, teacherId: 48, type: "Teori" },
      { hour: 4, teacherId: 19, type: "Teori" },
      { hour: 5, teacherId: 26, type: "Teori" },
      { hour: 6, teacherId: 48, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 55, type: "Teori" },
      { hour: 2, teacherId: 55, type: "Teori" },
      { hour: 3, teacherId: 48, type: "Teori" },
      { hour: 4, teacherId: 10, type: "Teori" },
      { hour: 5, teacherId: 9, type: "Teori" },
      { hour: 6, teacherId: 9, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 2, type: "Teori" },
      { hour: 2, teacherId: 46, type: "Teori" },
      { hour: 3, teacherId: 46, type: "Teori" },
      { hour: 4, teacherId: 46, type: "Teori" },
      { hour: 5, teacherId: 14, type: "Teori" },
      { hour: 6, teacherId: 2, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 44, type: "Praktikë" },
      { hour: 2, teacherId: 44, type: "Praktikë" },
      { hour: 3, teacherId: 44, type: "Praktikë" },
      { hour: 4, teacherId: 44, type: "Praktikë" },
      { hour: 5, teacherId: 44, type: "Praktikë" },
      { hour: 6, teacherId: 44, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 44, type: "Praktikë" },
      { hour: 2, teacherId: 44, type: "Praktikë" },
      { hour: 3, teacherId: 44, type: "Praktikë" },
      { hour: 4, teacherId: 44, type: "Praktikë" },
      { hour: 5, teacherId: 44, type: "Praktikë" },
      { hour: 6, teacherId: 44, type: "Praktikë" }
    ]
  },
  "12 B/MU": {
    "hëne": [
      { hour: 1, teacherId: 48, type: "Teori" },
      { hour: 2, teacherId: 2, type: "Teori" },
      { hour: 3, teacherId: 15, type: "Teori" },
      { hour: 4, teacherId: 10, type: "Teori" },
      { hour: 5, teacherId: 6, type: "Teori" },
      { hour: 6, teacherId: 6, type: "Teori" }
    ],
    "marte": [
      { hour: 1, teacherId: 48, type: "Teori" },
      { hour: 2, teacherId: 2, type: "Teori" },
      { hour: 3, teacherId: 10, type: "Teori" },
      { hour: 4, teacherId: 43, type: "Teori" },
      { hour: 5, teacherId: 19, type: "Teori" },
      { hour: 6, teacherId: 46, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 14, type: "Teori" },
      { hour: 2, teacherId: 43, type: "Teori" },
      { hour: 3, teacherId: 55, type: "Teori" },
      { hour: 4, teacherId: 55, type: "Teori" },
      { hour: 5, teacherId: 43, type: "Teori" },
      { hour: 6, teacherId: 46, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 54, type: "Praktikë" },
      { hour: 2, teacherId: 54, type: "Praktikë" },
      { hour: 3, teacherId: 54, type: "Praktikë" },
      { hour: 4, teacherId: 54, type: "Praktikë" },
      { hour: 5, teacherId: 54, type: "Praktikë" },
      { hour: 6, teacherId: 54, type: "Praktikë" }
    ],
    "premte": [
      { hour: 1, teacherId: 54, type: "Praktikë" },
      { hour: 2, teacherId: 54, type: "Praktikë" },
      { hour: 3, teacherId: 54, type: "Praktikë" },
      { hour: 4, teacherId: 54, type: "Praktikë" },
      { hour: 5, teacherId: 54, type: "Praktikë" },
      { hour: 6, teacherId: 54, type: "Praktikë" }
    ]
  },
  "13 A/WB": {
    "hëne": [
      { hour: 1, teacherId: 44, type: "Praktikë" },
      { hour: 2, teacherId: 44, type: "Praktikë" },
      { hour: 3, teacherId: 44, type: "Praktikë" },
      { hour: 4, teacherId: 44, type: "Praktikë" },
      { hour: 5, teacherId: 44, type: "Praktikë" },
      { hour: 6, teacherId: 44, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 44, type: "Teori" },
      { hour: 2, teacherId: 44, type: "Teori" },
      { hour: 3, teacherId: 44, type: "Teori" },
      { hour: 4, teacherId: 46, type: "Teori" },
      { hour: 5, teacherId: 42, type: "Teori" },
      { hour: 6, teacherId: 19, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 46, type: "Teori" },
      { hour: 2, teacherId: 13, type: "Teori" },
      { hour: 3, teacherId: 18, type: "Teori" },
      { hour: 4, teacherId: 2, type: "Teori" },
      { hour: 5, teacherId: 55, type: "Teori" },
      { hour: 6, teacherId: 55, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 46, type: "Teori" },
      { hour: 2, teacherId: 15, type: "Teori" },
      { hour: 3, teacherId: 6, type: "Teori" },
      { hour: 4, teacherId: 14, type: "Teori" },
      { hour: 5, teacherId: 12, type: "Teori" },
      { hour: 6, teacherId: 18, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 2, type: "Teori" },
      { hour: 2, teacherId: 12, type: "Teori" },
      { hour: 3, teacherId: 46, type: "Teori" },
      { hour: 4, teacherId: 46, type: "Teori" },
      { hour: 5, teacherId: 19, type: "Teori" },
      { hour: 6, teacherId: 6, type: "Teori" }
    ]
  },
  "13 B/MU": {
    "hëne": [
      { hour: 1, teacherId: 45, type: "Praktikë" },
      { hour: 2, teacherId: 45, type: "Praktikë" },
      { hour: 3, teacherId: 45, type: "Praktikë" },
      { hour: 4, teacherId: 45, type: "Praktikë" },
      { hour: 5, teacherId: 45, type: "Praktikë" },
      { hour: 6, teacherId: 45, type: "Praktikë" }
    ],
    "marte": [
      { hour: 1, teacherId: 45, type: "Teori" },
      { hour: 2, teacherId: 45, type: "Teori" },
      { hour: 3, teacherId: 45, type: "Teori" },
      { hour: 4, teacherId: 19, type: "Teori" },
      { hour: 5, teacherId: 48, type: "Teori" },
      { hour: 6, teacherId: 42, type: "Teori" }
    ],
    "merkure": [
      { hour: 1, teacherId: 55, type: "Teori" },
      { hour: 2, teacherId: 55, type: "Teori" },
      { hour: 3, teacherId: 43, type: "Teori" },
      { hour: 4, teacherId: 13, type: "Teori" },
      { hour: 5, teacherId: 2, type: "Teori" },
      { hour: 6, teacherId: 18, type: "Teori" }
    ],
    "ejnte": [
      { hour: 1, teacherId: 18, type: "Teori" },
      { hour: 2, teacherId: 46, type: "Teori" },
      { hour: 3, teacherId: 15, type: "Teori" },
      { hour: 4, teacherId: 12, type: "Teori" },
      { hour: 5, teacherId: 14, type: "Teori" },
      { hour: 6, teacherId: 6, type: "Teori" }
    ],
    "premte": [
      { hour: 1, teacherId: 12, type: "Teori" },
      { hour: 2, teacherId: 2, type: "Teori" },
      { hour: 3, teacherId: 43, type: "Teori" },
      { hour: 4, teacherId: 48, type: "Teori" },
      { hour: 5, teacherId: 6, type: "Teori" },
      { hour: 6, teacherId: 19, type: "Teori" }
    ]
  }
};

export const PROGRAMS: Program[] = [
  {
    id: "informatike",
    name: "Teknologji Informacioni (TIK)",
    icon: "fa-laptop-code",
    shortDescription: "Programim, zhvillim softueri dhe administrim rrjeti.",
    fullDescription: "Drejtimi i TIK në Shpt Korçë ofron një formim të plotë në botën e teknologjisë. Nxënësit mësojnë gjuhët më moderne të kodimit si Python, Java dhe JavaScript, menaxhimin e serverave dhe sigurinë kibernetike.",
    duration: "4 vjet",
    jobs: ["Zhvillues Softueri", "Administrator Rrjeti", "Teknik IT", "Web Designer"],
    subjects: ["Zhvillim Softueri", "Rrjeta Kompjuterike", "Sisteme Database", "Siguri Kibernetike"],
    features: ["4 Laboratore Moderne", "Partneritet me Vodafone", "Gara Kodimi"],
    gallery: [
      { image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800", caption: "Laboratori i Programimit" },
      { image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800", caption: "Siguria e Rrjetave" }
    ],
    testimonials: [{ name: "Ani Cika", role: "Software Developer", text: "Bazat që mora në Shptk ishin decizive për punësimin tim." }],
    stats: [{ icon: "fa-user-graduate", number: "95%", text: "Punësim" }, { icon: "fa-laptop", number: "4", text: "Laboratore" }]
  },
  {
    id: "elektroteknike",
    name: "Elektroteknikë",
    icon: "fa-bolt",
    shortDescription: "Instalime elektrike civile dhe industriale, automatizim.",
    fullDescription: "Nxënësit përgatiten për projektimin dhe mirëmbajtjen e sistemeve elektrike, rrjeteve të shpërndarjes dhe sistemeve moderne të automatizimit industrial.",
    duration: "4 vjet",
    jobs: ["Elektricist", "Teknik Automatizimi", "Projektues Rrjetesh", "Mirëmbajtës"],
    subjects: ["Instalime Elektrike", "Sisteme Automatizimi", "Elektronikë Fuqie", "Matje Elektrike"],
    features: ["Laborator Modern Elektrik", "Praktikë në OSSH", "Certifikim i Sigurisë"],
    gallery: [
      { image: "https://images.unsplash.com/photo-1621905252507-b354bc2d1d6c?q=80&w=800", caption: "Punime Elektrike" }
    ],
    testimonials: [{ name: "Eris Meta", role: "Teknik Elektro", text: "Shkolla më dha mjetet e duhura për të hapur biznesin tim." }],
    stats: [{ icon: "fa-plug", number: "92%", text: "Punësim" }, { icon: "fa-microchip", number: "3", text: "Laboratore" }]
  },
  {
    id: "mekanike",
    name: "Mekanikë",
    icon: "fa-gears",
    shortDescription: "Inxhinieri mekanike praktike, makineri CNC dhe projektim CAD.",
    fullDescription: "Specializohuni në përpunimin e metaleve, operimin e makinerive CNC (Computer Numerical Control) dhe projektimin e pjesëve mekanike përmes programeve CAD/CAM.",
    duration: "4 vjet",
    jobs: ["Operator CNC", "Teknik Mekanik", "Projektues CAD", "Mirëmbajtës Industrial"],
    subjects: ["Përpunim me CNC", "Mekatronikë", "Konstruksione Metalike", "CAD/CAM"],
    features: ["Makineri Moderne CNC", "Punëtori Metalike", "Software Inxhinierik"],
    gallery: [
      { image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=800", caption: "Operimi i CNC" },
      { image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800", caption: "Inxhinieri Praktike" }
    ],
    testimonials: [{ name: "Arben Malaj", role: "Operator CNC", text: "Shptk më mësoi se si të jem profesionist në një industri moderne." }],
    stats: [{ icon: "fa-tools", number: "6", text: "Punëtori" }, { icon: "fa-industry", number: "90%", text: "Praktikë" }]
  },
  {
    id: "ndertim",
    name: "Ndërtim",
    icon: "fa-trowel-bricks",
    shortDescription: "Teknik ndërtimi, topografi dhe menaxhim i kantiereve.",
    fullDescription: "Ky program ofron njohuri mbi teknikat e ndërtimit, përdorimin e materialeve moderne, topografinë dhe menaxhimer e proceseve të ndërtimit civil.",
    duration: "3-4 vjet",
    jobs: ["Teknik Ndërtimi", "Topograf", "Menaxher Kantieri", "Projektues"],
    subjects: ["Teknologji Ndërtimi", "Topografi", "Materiale Ndërtimi", "CAD Ndërtim"],
    features: ["Praktika në Kantier", "Laborator Materialesh", "Software Arkitekturor"],
    gallery: [{ image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=800", caption: "Kantier Ndërtimi" }],
    testimonials: [{ name: "Luan Hoxha", role: "Teknik Ndërtimi", text: "Ndërtimi është e ardhmja dhe Shptk është baza më e mirë." }],
    stats: [{ icon: "fa-helmet-safety", number: "88%", text: "Punësim" }, { icon: "fa-map-location", number: "100+", text: "Projekte" }]
  },
  {
    id: "transport",
    name: "Shërbime mjetesh transporti",
    icon: "fa-truck-fast",
    shortDescription: "Mekanikë auto, diagnozë kompjuterike dhe shërbime transporti.",
    fullDescription: "Nxënësit mësojnë riparimin dhe mirëmbajtjen e mjeteve të transportit, përdorimin e sistemeve të diagnozës moderne dhe menaxhimun e flotave.",
    duration: "3-4 vjet",
    jobs: ["Automekanik", "Diagnostikues", "Menaxher Transporti", "Teknik Fleet"],
    subjects: ["Motorët me Djegie", "Diagnozë Auto", "Sisteme Transmisioni", "Logjistikë"],
    features: ["Servis Modern Shkolle", "Software Diagnoze", "Partneritet me Koncesionarë"],
    gallery: [{ image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800", caption: "Servis Automjetesh" }],
    testimonials: [{ name: "Skerdi J.", role: "Automekanik", text: "Kam punësuar veten menjëherë pas shkollës." }],
    stats: [{ icon: "fa-car", number: "10+", text: "Mjete Praktike" }, { icon: "fa-wrench", number: "94%", text: "Punësim" }]
  },
  {
    id: "termohidraulika",
    name: "Termohidraulikë",
    icon: "fa-droplet",
    shortDescription: "Instalime ngrohje, kondicionimi dhe hidraulike.",
    fullDescription: "Ky program përgatit specialistë për projektimin dhe instalimin e sistemeve të ngrohjes, ftohjes dhe rrjeteve hidraulike moderne.",
    duration: "3-4 vjet",
    jobs: ["Teknik Termohidraulik", "Instalues Kondicionimi", "Mirëmbajtës Sistemiesh Ngrohje"],
    subjects: ["Sisteme Ngrohje", "Kondicionim Ajri", "Instalime Hidraulike", "Energji e Rinovueshme"],
    features: ["Laborator Modern", "Praktikë në Kompani Private", "Certifikim Profesional"],
    gallery: [{ image: "https://images.unsplash.com/photo-1581094288338-2314dddb79a1?q=80&w=800", caption: "Laboratori Hidraulik" }],
    testimonials: [{ name: "Genti P.", role: "Teknik Ngrohje", text: "Një drejtim me shumë kërkesë në treg." }],
    stats: [{ icon: "fa-temperature-half", number: "100%", text: "Kërkesë" }, { icon: "fa-faucet", number: "2", text: "Laboratore" }]
  },
  {
    id: "druri",
    name: "Përpunim Druri",
    icon: "fa-chair",
    shortDescription: "Dizajn mobiljesh, teknologji druri dhe prodhim artizanal e industrial.",
    fullDescription: "Programi i Përpunimit të Drurit kombinon traditën artizanale me teknologjinë moderne. Nxënësit mësojnë projektimin e mobiljeve (CAD), teknikat e prerjes dhe montimit, si dhe përdorimin e makinerive CNC për drurin.",
    duration: "3 vjet",
    jobs: ["Dizajner Mobiljesh", "Teknik i Përpunimit të Drurit", "Specialist CNC (Druri)", "Restaurues Mobiljesh"],
    subjects: ["Teknologji Druri", "Projektim Mobiljesh", "Makineri Përpunimi", "Restaurim Artizanal"],
    features: ["Punëtori e Kompletuar", "Prodhime Reale për Shkollën", "Fokus te Dizajni Modern"],
    gallery: [{ image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800", caption: "Punëtoria e Drurit" }, { image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800", caption: "Dizajn Interior" }],
    testimonials: [{ name: "Besmir K.", role: "Marangoz Profesional", text: "Druri është një material i mrekullueshëm që ofron mundësi të pafundme biznesi." }],
    stats: [{ icon: "fa-tree", number: "85%", text: "Punësim" }, { icon: "fa-couch", number: "150+", text: "Projekte" }]
  }
];

export const SCHEDULE: DaySchedule = {};
