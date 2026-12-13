export type Program = {
  slug: "forge-intern" | "forge-guided" | "forge-academy";
  name: string;
  price: string;
  billing: string;
  total?: string;
  duration: string;
  suitableFor: string;
  overview: string;
  guidance: string;
  training: string;
  features: string[];
  extension?: string;
};

export const programs: Program[] = [
  {
    slug: "forge-intern",
    name: "FORGE INTERN",
    price: "PKR 1,100",
    billing: "one-time",
    duration: "6 weeks",
    suitableFor: "Learners with existing foundational knowledge who are ready to practice independently.",
    overview: "A practical experience built around tasks and projects, with focused guidance along the way.",
    guidance: "Limited mentor guidance, with a weekly live Google Meet session.",
    training: "Designed for learners bringing foundational knowledge; the emphasis is on applying it to practical work.",
    features: [
      "Practical tasks and project work",
      "Weekly live Google Meet session",
      "GitHub and portfolio guidance",
      "Final evaluation",
    ],
    extension: "Extension of up to 2 additional weeks may be approved.",
  },
  {
    slug: "forge-guided",
    name: "FORGE GUIDED",
    price: "PKR 2,500",
    billing: "one-time",
    duration: "6 weeks",
    suitableFor: "Learners who want training and more frequent support while gaining internship-style practical experience.",
    overview: "A supported learning and project experience with regular check-ins and feedback.",
    guidance: "More frequent mentor guidance, regular progress check-ins, and feedback on project work, plus a weekly live Google Meet session.",
    training: "Includes training alongside practical, internship-style project experience.",
    features: [
      "Internship-style practical experience",
      "Regular progress check-ins and project feedback",
      "Weekly live Google Meet session",
      "GitHub and portfolio guidance",
      "Final evaluation",
    ],
    extension: "Extension of up to 4 additional weeks may be approved.",
  },
  {
    slug: "forge-academy",
    name: "FORGE ACADEMY",
    price: "PKR 6,500",
    billing: "per month",
    total: "PKR 19,500 standard total",
    duration: "3 months",
    suitableFor: "Beginners who want a structured path through foundations, practice and supervised projects.",
    overview: "A longer, structured learning path that starts with foundations and builds toward applied work.",
    guidance: "Structured support through the learning path, supervised projects, and a weekly live Google Meet session.",
    training: "Beginner-friendly foundations, practical exercises, and AI tools and modern workflows where relevant.",
    features: [
      "Structured beginner-friendly learning",
      "Foundations and practical exercises",
      "AI tools and modern workflows where relevant",
      "Supervised projects and career readiness",
      "Weekly live Google Meet session",
      "Final evaluation",
    ],
  },
];

export const certificatePolicy =
  "Certificates are awarded only after the program requirements are completed and the final evaluation is passed.";
