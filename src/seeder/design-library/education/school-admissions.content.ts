import { env } from "../../../config/env.js";
import type { SchoolContent } from "../../../modules/school/school.types.js";

/** Starting content of a School Admissions site; the school changes it in Shop → school sections. */
const picture = (path: string) => ({ mediaId: null, url: `${env.FRONTEND_URL}/template-assets/school-admissions/${path}` });
const document = (title: string, category: string) => ({ title, category, mediaId: null, url: "", size: "" });

export const SCHOOL_CONTENT: SchoolContent = {
  classes: [
    { name: "Pre-KG", seats: 30, applicationFee: 300, registrationFee: 2000, admissionFee: 15000 },
    { name: "LKG", seats: 40, applicationFee: 300, registrationFee: 2000, admissionFee: 18000 },
    { name: "UKG", seats: 40, applicationFee: 300, registrationFee: 2000, admissionFee: 18000 },
    { name: "Class I", seats: 40, applicationFee: 500, registrationFee: 2000, admissionFee: 25000 },
    { name: "Class II", seats: 8, applicationFee: 500, registrationFee: 2000, admissionFee: 25000 },
    { name: "Class III", seats: 6, applicationFee: 500, registrationFee: 2000, admissionFee: 25000 },
    { name: "Class IV", seats: 6, applicationFee: 500, registrationFee: 2000, admissionFee: 25000 },
    { name: "Class V", seats: 5, applicationFee: 500, registrationFee: 2000, admissionFee: 25000 },
    { name: "Class VI", seats: 8, applicationFee: 500, registrationFee: 2000, admissionFee: 28000 },
    { name: "Class VII", seats: 6, applicationFee: 500, registrationFee: 2000, admissionFee: 28000 },
    { name: "Class VIII", seats: 5, applicationFee: 500, registrationFee: 2000, admissionFee: 28000 },
    { name: "Class IX", seats: 10, applicationFee: 750, registrationFee: 2000, admissionFee: 30000 },
    { name: "Class X", seats: 2, applicationFee: 750, registrationFee: 2000, admissionFee: 30000 },
    { name: "Class XI – Science", seats: 40, applicationFee: 1000, registrationFee: 2000, admissionFee: 35000 },
    { name: "Class XI – Commerce", seats: 40, applicationFee: 1000, registrationFee: 2000, admissionFee: 32000 },
    { name: "Class XI – Humanities", seats: 30, applicationFee: 1000, registrationFee: 2000, admissionFee: 30000 },
  ],
  // Without a file the website offers "Request copy" instead of a download.
  downloads: [
    document("School Prospectus 2027–28", "Admissions"),
    document("Admission Guidelines 2027–28", "Admissions"),
    document("Fee Structure 2027–28", "Admissions"),
    document("Circular: Winter Break Schedule", "Circular"),
    document("Circular: Annual Day Rehearsals", "Circular"),
    document("Transport Routes & Stops", "Transport"),
    document("School Calendar 2026–27", "General"),
    document("Book List – Classes I to V", "Academics"),
  ],
  news: [
    {
      title: "Annual Day 2027 – \"Rhythms of India\"",
      category: "Upcoming",
      date: "2027-02-06",
      text: "Our 26th Annual Day celebration featuring classical dance, music and drama.",
      image: picture("images/arts.svg"),
    },
    {
      title: "Parent Workshop: Screen Time & Wellbeing",
      category: "Upcoming",
      date: "2027-01-10",
      text: "A workshop for parents of primary students led by our school counsellor.",
      image: picture("images/auditorium.svg"),
    },
    {
      title: "Annual Science Exhibition \"Curiosity 2026\"",
      category: "Event",
      date: "2026-12-05",
      text: "Students from Classes VI–XII presented 120+ working models on renewable energy, water conservation and robotics.",
      image: picture("images/lab.svg"),
    },
    {
      title: "Inter-School Football Champions",
      category: "Sports",
      date: "2026-11-22",
      text: "Our Under-14 team won the district inter-school football tournament held at the Kaloor stadium grounds.",
      image: picture("images/sports.svg"),
    },
    {
      title: "Admissions for 2027–28 Now Open",
      category: "Admissions",
      date: "2026-11-01",
      text: "Online applications are open for Pre-KG to Class IX and Class XI. Book a campus visit to meet our teachers.",
      image: picture("images/campus.svg"),
    },
    {
      title: "Kerala Piravi Celebrations",
      category: "Culture",
      date: "2026-11-01",
      text: "Students celebrated Kerala Piravi with Thiruvathira, Oppana and a Malayalam literary quiz.",
      image: picture("images/arts.svg"),
    },
  ],
  letter: {
    prefix: "ADM-",
    address: "School Campus, NH Bypass Road, Kakkanad, Kochi, Kerala 682030",
    yearStarts: "1 June 2027",
    orientation: "28 May 2027",
    note: "Please collect the uniform and book kit from the school store and complete the transport registration, if opted, before the orientation day.\n\nWelcome to our school family!",
    signatory: "Lakshmi Varma",
    role: "Principal",
  },
};
