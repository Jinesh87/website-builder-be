/**
 * Fashion Institute: the courses and workshops a new website starts with (admin → Shop → Courses / Workshops),
 * taken from the design's course and workshop pages. Fees, seats, batches and dates are samples.
 * Generated from the design; the institute edits them in admin.
 */
import type { InstituteCourse, InstituteWorkshop } from "../../../modules/institute/institute.types.js";
import { fashionAsset } from "./fashion-institute.design.js";

export const FASHION_COURSES: InstituteCourse[] = [
  {
    "id": "fashion-designing",
    "name": "Fashion Designing",
    "summary": "Design thinking, fashion illustration, pattern making and garment construction — from sketch to a finished collection.",
    "duration": "12 months",
    "eligibility": "Class 10 pass; no prior sewing needed",
    "mode": "Classroom, in-studio",
    "overview": "A complete programme for aspiring designers. You learn to research a theme, draw a collection, draft patterns, cut and construct garments, and present a portfolio of finished pieces.",
    "objectives": [
      "Build drawing and illustration skills for fashion",
      "Understand fabrics, colour and silhouette",
      "Draft, grade and adapt patterns",
      "Construct finished garments to professional standard"
    ],
    "syllabus": [
      {
        "title": "Foundations",
        "detail": "elements of design, colour theory, fabric study"
      },
      {
        "title": "Fashion illustration",
        "detail": "croquis, flats, rendering fabrics"
      },
      {
        "title": "Pattern making",
        "detail": "basic blocks, darts, sleeves, collars"
      },
      {
        "title": "Garment construction",
        "detail": "seams, finishes, fitting"
      },
      {
        "title": "Indian wear",
        "detail": "blouse, churidar, salwar, bridal wear"
      },
      {
        "title": "Collection & portfolio",
        "detail": "theme boards, final garments, presentation"
      }
    ],
    "outcomes": [
      "Design and illustrate a themed collection",
      "Draft and adapt patterns for real measurements",
      "Construct and finish garments independently",
      "Present a professional portfolio"
    ],
    "skills": [
      "Fashion illustration",
      "Pattern drafting",
      "Fabric cutting",
      "Machine and hand stitching",
      "Fitting and alterations",
      "Portfolio presentation"
    ],
    "practical": [
      "Weekly studio sewing sessions",
      "Measurement and fitting practice on live models",
      "Mood boards and colour stories",
      "Final collection showcase"
    ],
    "careers": [
      "Boutique designer or owner",
      "Design assistant",
      "Custom and bridal wear designer",
      "Freelance stylist"
    ],
    "batches": [
      "January 2027 · Weekday",
      "January 2027 · Weekend",
      "June 2027 · Weekday"
    ],
    "applicationFee": 500,
    "reservationFee": 2000,
    "fullFee": 48000,
    "seats": 20,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/courses/fashion-designing.jpg")
    },
    "featured": true,
    "productId": ""
  },
  {
    "id": "tailoring",
    "name": "Tailoring",
    "summary": "Professional stitching from measurements to finishing: blouses, churidars, kurtas, skirts and alterations.",
    "duration": "6 months",
    "eligibility": "Open to all; beginners welcome",
    "mode": "Classroom, in-studio",
    "overview": "A practical course for anyone who wants to stitch professionally or for family. Every class is at the machine, working from real measurements.",
    "objectives": [
      "Take accurate body measurements",
      "Draft and cut common garments",
      "Stitch with clean, durable finishes",
      "Handle alterations confidently"
    ],
    "syllabus": [
      {
        "title": "Machine handling",
        "detail": "threading, tension, maintenance"
      },
      {
        "title": "Measurements & drafting basics",
        "detail": ""
      },
      {
        "title": "Blouse stitching",
        "detail": "plain, princess cut, lining"
      },
      {
        "title": "Churidar & salwar stitching",
        "detail": ""
      },
      {
        "title": "Kurtas, skirts and children's wear",
        "detail": ""
      },
      {
        "title": "Alterations and finishing",
        "detail": ""
      }
    ],
    "outcomes": [
      "Stitch blouses and churidars to measure",
      "Cut fabric economically",
      "Run home-based tailoring orders"
    ],
    "skills": [
      "Measurement",
      "Drafting",
      "Cutting",
      "Machine stitching",
      "Finishing",
      "Alterations"
    ],
    "practical": [
      "Daily machine practice",
      "Stitch-along garment projects",
      "Customer-style fitting exercises"
    ],
    "careers": [
      "Home tailoring business",
      "Boutique tailor",
      "Alteration specialist"
    ],
    "batches": [
      "January 2027 · Weekday",
      "January 2027 · Weekend",
      "April 2027 · Weekday"
    ],
    "applicationFee": 500,
    "reservationFee": 2000,
    "fullFee": 18000,
    "seats": 20,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/courses/tailoring.jpg")
    },
    "featured": true,
    "productId": ""
  },
  {
    "id": "bridal-wear-designing",
    "name": "Bridal Wear Designing",
    "summary": "Design and construct bridal blouses, lehengas and gowns with embellishment and couture finishing.",
    "duration": "3 months",
    "eligibility": "Basic stitching knowledge recommended",
    "mode": "Classroom, in-studio",
    "overview": "A focused course on bridal and occasion wear, covering design, fitting and the finishing details that make a bridal garment.",
    "objectives": [
      "Design bridal looks to a brief",
      "Construct structured, lined garments",
      "Apply embellishment and finishing"
    ],
    "syllabus": [
      {
        "title": "Bridal trends and design brief",
        "detail": ""
      },
      {
        "title": "Bridal blouse patterns and padding",
        "detail": ""
      },
      {
        "title": "Lehenga and gown construction",
        "detail": ""
      },
      {
        "title": "Embellishment and hand finishing",
        "detail": ""
      }
    ],
    "outcomes": [
      "Complete one bridal outfit",
      "Handle bridal fittings"
    ],
    "skills": [
      "Bridal design",
      "Structured construction",
      "Embellishment",
      "Couture finishing"
    ],
    "practical": [
      "Bridal blouse project",
      "Final bridal outfit"
    ],
    "careers": [
      "Bridal boutique designer",
      "Bridal tailoring specialist"
    ],
    "batches": [
      "February 2027 · Weekday",
      "February 2027 · Weekend"
    ],
    "applicationFee": 500,
    "reservationFee": 2000,
    "fullFee": 22000,
    "seats": 15,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/courses/bridal-wear-designing.jpg")
    },
    "featured": true,
    "productId": ""
  },
  {
    "id": "blouse-churidar-stitching",
    "name": "Blouse & Churidar Stitching",
    "summary": "A short, practical course to master the two garments every tailor is asked for most.",
    "duration": "2 months",
    "eligibility": "Open to all",
    "mode": "Classroom, in-studio",
    "overview": "Learn to measure, draft, cut and stitch blouses and churidars that fit well.",
    "objectives": [
      "Measure and draft accurately",
      "Stitch well-fitting blouses and churidars"
    ],
    "syllabus": [
      {
        "title": "Measurements and drafting",
        "detail": ""
      },
      {
        "title": "Plain and lined blouses",
        "detail": ""
      },
      {
        "title": "Churidar tops and pants",
        "detail": ""
      },
      {
        "title": "Necklines, sleeves and finishing",
        "detail": ""
      }
    ],
    "outcomes": [
      "Stitch blouses and churidars to measure"
    ],
    "skills": [
      "Drafting",
      "Cutting",
      "Stitching"
    ],
    "practical": [
      "One garment per week"
    ],
    "careers": [
      "Home tailoring"
    ],
    "batches": [
      "Every month · Weekday",
      "Every month · Weekend"
    ],
    "applicationFee": 500,
    "reservationFee": 1000,
    "fullFee": 6500,
    "seats": 20,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/courses/blouse-churidar-stitching.jpg")
    },
    "featured": true,
    "productId": ""
  }
];

export const FASHION_WORKSHOPS: InstituteWorkshop[] = [
  {
    "id": "saree-draping",
    "name": "Saree Draping Styles",
    "date": "2027-01-09",
    "time": "10:00 am",
    "duration": "3 hours",
    "instructor": "Atelier faculty",
    "description": "Learn eight draping styles, from classic regional styles to contemporary pre-pleated drapes.",
    "fee": 600,
    "seats": 20,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/workshops/saree-draping.jpg")
    },
    "productId": ""
  },
  {
    "id": "blouse-masterclass",
    "name": "Designer Blouse Masterclass",
    "date": "2027-01-23",
    "time": "10:00 am",
    "duration": "1 day",
    "instructor": "Atelier faculty",
    "description": "Draft and stitch a princess-cut blouse with a designer back.",
    "fee": 1500,
    "seats": 15,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/workshops/blouse-masterclass.jpg")
    },
    "productId": ""
  },
  {
    "id": "upcycling",
    "name": "Upcycling Old Garments",
    "date": "2027-02-13",
    "time": "2:00 pm",
    "duration": "3 hours",
    "instructor": "Atelier faculty",
    "description": "Turn old sarees and shirts into bags, cushion covers and new garments.",
    "fee": 500,
    "seats": 20,
    "image": {
      "mediaId": null,
      "url": fashionAsset("images/workshops/upcycling.jpg")
    },
    "productId": ""
  }
];
