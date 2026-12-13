export type FaqCategory = "Getting started" | "Programs & pricing" | "Learning experience" | "Completion & outcomes";

export type FaqEntry = {
  question: string;
  answer: string;
  category: FaqCategory;
};

export const faqCategories: FaqCategory[] = [
  "Getting started",
  "Programs & pricing",
  "Learning experience",
  "Completion & outcomes",
];

export const faqs: FaqEntry[] = [
  {
    category: "Getting started",
    question: "Is SkillForge suitable for beginners?",
    answer: "Forge Academy is structured for beginners and starts with foundations. Forge Guided includes training with frequent guidance. Forge Intern is intended for learners who already have foundational knowledge.",
  },
  {
    category: "Getting started",
    question: "Do I need prior experience to apply?",
    answer: "Not for every program. Forge Academy is beginner-friendly, while Forge Intern expects some existing foundational knowledge. SkillForge reviews your current knowledge and goals before recommending a program.",
  },
  {
    category: "Getting started",
    question: "How does application review and selection work?",
    answer: "Applications are reviewed manually. SkillForge considers your existing knowledge, preferred track, goals, and guidance requirements before preparing a suitable program offer. Submitting an application does not guarantee selection.",
  },
  {
    category: "Getting started",
    question: "What happens after I receive a program offer?",
    answer: "You can review the offer and decide whether to accept it. After acceptance, you complete enrollment and payment verification. SkillForge then provides portal access so you can begin learning.",
  },
  {
    category: "Programs & pricing",
    question: "What is the difference between Forge Intern, Forge Guided, and Forge Academy?",
    answer: "Forge Intern is a six-week practical experience for learners with foundational knowledge and limited guidance. Forge Guided is a six-week training and internship-style practical experience with more frequent mentor guidance, check-ins, and project feedback. Forge Academy is a three-month structured, beginner-friendly learning path with foundations and supervised projects.",
  },
  {
    category: "Programs & pricing",
    question: "How much do the programs cost?",
    answer: "Forge Intern is PKR 1,100 one-time. Forge Guided is PKR 2,500 one-time. Forge Academy is PKR 6,500 per month for three months, with a standard total of PKR 19,500.",
  },
  {
    category: "Programs & pricing",
    question: "How long does each program last?",
    answer: "Forge Intern and Forge Guided each run for six weeks. Forge Academy runs for three months.",
  },
  {
    category: "Programs & pricing",
    question: "Can a program be extended?",
    answer: "An extension is subject to approval. Forge Intern may be extended by up to two additional weeks, and Forge Guided by up to four additional weeks. No extension policy is specified here for Forge Academy.",
  },
  {
    category: "Learning experience",
    question: "What is the difference between training and internship-style experience?",
    answer: "Training provides structured instruction and practice. Internship-style experience emphasizes applying knowledge to practical tasks and projects. Forge Guided combines training with project experience and more frequent guidance. Forge Intern focuses on applying existing foundational knowledge with limited guidance.",
  },
  {
    category: "Learning experience",
    question: "Are there weekly live sessions?",
    answer: "Yes. All three programs include a weekly live Google Meet session.",
  },
  {
    category: "Learning experience",
    question: "Will I get assignments and practical projects?",
    answer: "Programs include practical tasks, exercises, or projects appropriate to their structure. Actual assignments and projects may vary by program, track, and learner level.",
  },
  {
    category: "Learning experience",
    question: "Which communication and learning tools are used?",
    answer: "Weekly live sessions use Google Meet. WhatsApp Community supports communication, and Google Classroom is a supporting learning tool. These tools complement the SkillForge learning experience.",
  },
  {
    category: "Learning experience",
    question: "Will I get help developing GitHub and a portfolio?",
    answer: "GitHub and portfolio guidance are included in Forge Intern and Forge Guided. The exact activities and deliverables depend on the program and completed work.",
  },
  {
    category: "Completion & outcomes",
    question: "When is a certificate awarded?",
    answer: "Certificates are awarded only after program requirements are completed and the final evaluation is passed.",
  },
  {
    category: "Completion & outcomes",
    question: "Does SkillForge guarantee a job or income?",
    answer: "No. SkillForge supports practical learning, project experience, and career readiness. It does not guarantee employment, job placement, or income.",
  },
];
