import LegalPage from "../components/LegalPage";

const sections = [
  {
    title: "1. Introduction",
    content:
      "This Privacy Policy explains how information may be collected, used, and handled when you visit this personal portfolio website or contact me through its available communication channels. The aim is to explain these practices clearly and help you make informed decisions about the information you choose to share.",
  },
  {
    title: "2. Information You May Provide",
    content:
      "You may choose to share personal information when contacting me through the website. The information requested depends on the communication method you use.",
    points: [
      "Name: To understand who is contacting me.",
      "Email address: To respond to your enquiry.",
      "Subject and message: To understand your requirements, questions, or project details.",
      "Additional information: Any details you voluntarily include in your message.",
      "WhatsApp communication: Information you choose to share when contacting me through WhatsApp.",
    ],
    note:
      "Please avoid sharing passwords, financial account details, identity documents, or other sensitive information through the portfolio contact form.",
  },
  {
    title: "3. How Your Information Is Used",
    content:
      "Information voluntarily provided through the portfolio may be used only for reasonable communication and website-related purposes, such as:",
    points: [
      "Responding to contact form submissions and general enquiries.",
      "Discussing potential freelance projects and collaboration opportunities.",
      "Understanding project requirements and preparing relevant information.",
      "Following up on an ongoing conversation when appropriate.",
      "Maintaining the security and proper functioning of the website.",
    ],
  },
  {
    title: "4. Contact Form and EmailJS",
    content:
      "The portfolio contact form may use EmailJS to send submitted messages to the configured email account. When you submit the form, the information entered into it may be processed by EmailJS and the associated email service to deliver the message.",
    points: [
      "Only submit information necessary for your enquiry.",
      "Your message may be stored in the receiving email account.",
      "EmailJS processes information according to its own service terms and privacy policy.",
      "The availability and security of the email delivery service depend partly on the third-party provider.",
    ],
    note:
      "Review the current EmailJS privacy documentation to understand its data processing and retention practices.",
  },
  {
    title: "5. WhatsApp and Other Communication Channels",
    content:
      "If you choose to contact me through WhatsApp, LinkedIn, GitHub, or another external platform, the information you share will also be handled under that platform's own privacy policy and terms. Opening an external communication link is your choice, and those services operate independently from this portfolio website.",
  },
  {
    title: "6. Cookies and Similar Technologies",
    content:
      "Your browser may store cookies or similar technologies when visiting websites. This portfolio may use browser storage or similar functionality where required for features such as remembering a display preference. This policy does not claim that advertising or analytics tracking is active. If analytics, advertising, or additional tracking technologies are introduced, this policy should be updated to explain them.",
  },
  {
    title: "7. Third-Party Links and Services",
    content:
      "The portfolio may link to external websites, hosting platforms, APIs, and other third-party services. Once you leave this website, the privacy practices of the external service apply. I cannot control how those services collect, store, or use your information.",
    points: [
      "GitHub may process information when you visit repositories or profiles.",
      "LinkedIn may process information when you visit a professional profile.",
      "WhatsApp applies its own policies when you use its communication service.",
      "Hosting and infrastructure providers may process technical information required to deliver the website.",
    ],
  },
  {
    title: "8. Data Sharing",
    content:
      "Personal information submitted through the contact form is not intended to be sold or rented. Information may be processed by service providers involved in delivering the website or communication services. Information may also be disclosed where required by applicable law or a valid legal request.",
  },
  {
    title: "9. Data Retention",
    content:
      "Information received through enquiries may remain in the receiving email account or communication history for as long as reasonably necessary to respond, maintain relevant business communication, or meet applicable legal obligations. Actual retention may also depend on the policies of third-party service providers and the settings of the accounts used.",
  },
  {
    title: "10. Information Security",
    content:
      "Reasonable technical and organizational measures should be used to protect information handled through the website and associated communication accounts. However, no internet transmission, email system, or electronic storage method can be guaranteed to be completely secure. Visitors should avoid submitting confidential or highly sensitive information through general enquiry forms.",
  },
  {
    title: "11. Your Choices and Privacy Requests",
    content:
      "You are not required to submit personal information simply to browse the public sections of this portfolio. If you choose to contact me, you can limit the information you provide to what is necessary for your enquiry.",
    points: [
      "You can choose not to use the contact form.",
      "You can contact me to request correction of information you previously submitted.",
      "You can request deletion of information held in communication records, subject to applicable legal requirements and third-party retention limitations.",
      "You can manage cookies through your browser settings.",
    ],
  },
  {
    title: "12. Children's Privacy",
    content:
      "This portfolio is intended as a general professional website and is not specifically directed towards children. I do not knowingly request personal information from children through this website. If you believe a child has submitted personal information, please contact me so the matter can be reviewed.",
  },
  {
    title: "13. Changes to This Privacy Policy",
    content:
      "This Privacy Policy may be updated when website features, communication tools, or information-handling practices change. The revised version will be published on this page with an updated revision date. Visitors are encouraged to review this page periodically.",
  },
  {
    title: "14. Contact Regarding Privacy",
    content:
      "If you have questions about this Privacy Policy, want to request correction or deletion of information you have shared, or need clarification about how an enquiry is handled, please contact me through the contact form or communication channels listed on this portfolio.",
  },
];

const PrivacyPolicy = () => {
  return (
    <LegalPage
      badge="PRIVACY & DATA PROTECTION"
      title="Privacy"
      highlightedTitle="Policy."
      description="Your privacy matters. This policy explains what information you may share when using this portfolio, how it may be used, and the choices available to you."
      lastUpdated="December 8, 2026"
      sections={sections}
      closingTitle="Your privacy matters."
      closingDescription="If you have a question about your information or this privacy policy, you can get in touch."
    />
  );
};

export default PrivacyPolicy;