export type PolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  approvalRequired?: boolean;
};

export const privacyPolicySections: PolicySection[] = [
  {
    title: "Scope of this draft",
    paragraphs: [
      "This draft describes the intended handling of information for SkillForge applications, enrollment, and student accounts. Application and student-account features are not part of the current public website build. Confirm that the final policy matches the actual systems and processes before publication.",
    ],
  },
  {
    title: "Information provided through applications and accounts",
    paragraphs: [
      "When these features are available, SkillForge may process information you provide for an application or student account. This may include identity and contact details, your existing knowledge, selected learning track, goals, guidance needs, enrollment status, and information needed to verify program payment.",
      "Student records may include program participation, learning progress, assignment responses, feedback, evaluation information, and other records needed to support the learning experience. Do not submit passwords or full payment-card credentials in application answers or project files.",
    ],
  },
  {
    title: "Uploaded files and project work",
    paragraphs: [
      "Files you upload or submit may be used to review your application, support your learning, provide feedback, and evaluate completed program requirements. Only share files you have permission to provide, and avoid including unrelated sensitive personal information.",
      "The final list of accepted file types, storage locations, access roles, and deletion process must be confirmed against the systems used before this draft is published.",
    ],
    approvalRequired: true,
  },
  {
    title: "How information is used",
    paragraphs: [
      "Application and enrollment information is intended to support manual application review, assessment of a suitable track and program, preparation of a program offer, enrollment and payment verification, and delivery of learning and feedback.",
      "Student records and submissions are intended to support program administration, learning activities, feedback, and final evaluation. Confirm the actual purposes and who can access each category before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Student records, access, and account security",
    paragraphs: [
      "Student records and submitted files should be restricted to the learner and SkillForge personnel whose authorized responsibilities require access. The actual access roles, permission controls, and review process must be verified before this statement is treated as operational policy.",
      "Keep account credentials private and contact SkillForge if you suspect unauthorized access. No security system can be described here as guaranteeing that information will never be accessed, lost, or disclosed. Confirm the account-security measures used by the finished platform before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Google Sheets metadata backup",
    paragraphs: [
      "Google Sheets may be used as an automated backup for application or enrollment metadata. It is a supporting metadata backup, not the primary database. The exact fields copied, access settings, and backup behavior should be confirmed before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Supporting third-party tools",
    paragraphs: [
      "Google Meet is used for weekly live sessions. Google Classroom and WhatsApp Community may support learning activities and communication. When you use these services, information you provide there is also handled under the respective service’s terms and privacy information. SkillForge should confirm which information is shared through each tool and for what purpose before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Retention and deletion",
    paragraphs: [
      "A specific retention period and deletion process have not been approved in this draft. SkillForge must confirm how long application records, student records, backups, and uploaded files are kept, and how deletion requests are handled, before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Privacy questions",
    paragraphs: [
      "For privacy-related inquiries, contact skillforge.careers.pk@gmail.com. Do not include passwords, payment credentials, or unnecessary sensitive information in your message.",
    ],
  },
];

export const termsSections: PolicySection[] = [
  {
    title: "Using the website",
    paragraphs: [
      "Use the SkillForge website for its intended informational and learning-related purposes. Do not interfere with the website, attempt unauthorized access, misuse another person’s account, or submit content that violates another person’s rights or applicable rules.",
      "Website descriptions are provided to explain SkillForge’s programs and process. Review the program information and offer that applies to your application before deciding whether to enroll.",
    ],
  },
  {
    title: "Applications, review, and offers",
    paragraphs: [
      "Applicants should provide accurate information about their current knowledge, preferred track, goals, and guidance needs. Applications are reviewed manually. Submitting an application does not guarantee selection or a program offer.",
      "If SkillForge makes a program offer, review its program, duration, price, and enrollment instructions. Enrollment proceeds after you accept the offer and complete the required enrollment steps and payment verification.",
    ],
  },
  {
    title: "Program payment and cancellation",
    paragraphs: [
      "Program prices are shown on the SkillForge pricing page and in the applicable program offer. Follow the payment instructions provided with your offer; payment must be verified as part of enrollment. This draft does not establish a payment method, refund entitlement, cancellation deadline, deduction, or payment-processing time.",
      "Refund and cancellation terms remain subject to business approval. See the refund policy draft for the unresolved items.",
    ],
  },
  {
    title: "Learner responsibilities",
    paragraphs: [
      "Learners are expected to provide accurate enrollment information, protect their account credentials, engage respectfully with other learners and mentors, and make a good-faith effort to complete the tasks and projects that apply to their program.",
      "Submit work that you created or are permitted to use. Do not misrepresent another person’s work as your own, share restricted learning materials without permission, or use SkillForge tools to disrupt or gain unauthorized access to a service.",
    ],
  },
  {
    title: "Intellectual property and project submissions",
    paragraphs: [
      "The ownership of SkillForge learning materials, learner-created projects, and submitted files—and any license or permission for SkillForge to store, review, display, or reuse those materials—has not been finalized. These rights and permissions require business approval before this section can be treated as a final term.",
    ],
    approvalRequired: true,
  },
  {
    title: "Platform access and acceptable use",
    paragraphs: [
      "Portal access is intended to be provided after enrollment and payment verification are complete. Learners should use their own account, keep credentials private, and use the platform only for their learning activities. Attempts to disrupt services, bypass access controls, or access another person’s records are not acceptable uses.",
      "The access period, account suspension or closure conditions, and process for handling access issues have not been finalized and require business approval.",
    ],
    approvalRequired: true,
  },
  {
    title: "Completion and certificates",
    paragraphs: [
      "Program completion depends on meeting the requirements that apply to the learner’s program and completing the final evaluation. Certificates are awarded only after those completion requirements and the evaluation are satisfied. No attendance percentage, grade threshold, or evaluation scoring rule is established by this draft.",
    ],
  },
  {
    title: "Employment and income expectations",
    paragraphs: [
      "SkillForge provides learning, practical project experience, feedback, and career-readiness guidance. It does not guarantee employment, job placement, income, or a particular career outcome.",
    ],
  },
  {
    title: "Questions",
    paragraphs: ["Questions about these draft terms may be sent to skillforge.careers.pk@gmail.com."],
  },
];

export const refundPolicySections: PolicySection[] = [
  {
    title: "Payment submission and verification",
    paragraphs: [
      "Follow the payment instructions provided with your program offer. Enrollment includes payment verification. The accepted payment methods, required proof, verification steps, and when a payment is treated as received must be confirmed before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Cancellation requests",
    paragraphs: [
      "The channel for submitting a cancellation request, applicable deadlines, and the effect of cancellation before or after learning begins have not been approved. These rules must be decided and published before learners rely on this policy.",
    ],
    approvalRequired: true,
  },
  {
    title: "Refund eligibility",
    paragraphs: [
      "Refund eligibility—including which circumstances or stages of a program may qualify—has not been finalized. No full, partial, or non-refundable outcome should be assumed from this draft.",
    ],
    approvalRequired: true,
  },
  {
    title: "Refund processing",
    paragraphs: [
      "The method and expected processing time for an approved refund have not been determined. Any processing timeline or required information must be approved before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Duplicate or incorrect payments",
    paragraphs: [
      "The review process and outcome for duplicate, excess, misdirected, or otherwise incorrect payments have not been approved. SkillForge must specify how these cases are verified and whether they result in a correction, transfer, refund, or another resolution before publication.",
    ],
    approvalRequired: true,
  },
  {
    title: "Deductions and charges",
    paragraphs: [
      "No refund deductions, administrative charges, or other adjustments are established by this draft. Any such amounts or conditions require explicit business approval before they are published.",
    ],
    approvalRequired: true,
  },
];
