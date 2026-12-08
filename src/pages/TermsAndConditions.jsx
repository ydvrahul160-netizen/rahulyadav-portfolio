import LegalPage from "../components/LegalPage";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing, browsing, or using this portfolio website, you acknowledge that you have read and understood these Terms and Conditions. These terms apply to all visitors and users of the website. If you do not agree with these terms, please discontinue using the website.",
  },
  {
    title: "2. Purpose of This Website",
    content:
      "This website is a personal professional portfolio intended to showcase web development skills, technical knowledge, projects, and services. It also provides visitors with ways to contact me for professional enquiries, collaboration, freelance opportunities, and project discussions. The information displayed is for general informational purposes and does not automatically create a professional or contractual relationship.",
  },
  {
    title: "3. Portfolio Projects and Demonstrations",
    content:
      "Projects displayed on this website are intended to demonstrate development skills and practical experience. Some projects may be personal practice projects, demonstrations, academic work, or projects developed as part of an internship or collaboration. A live demonstration does not guarantee uninterrupted availability, production-level reliability, or identical functionality across all devices.",
    points: [
      "Project descriptions are provided to explain their purpose and functionality.",
      "Some projects may use third-party APIs, libraries, frameworks, or services.",
      "Screenshots and demonstrations may not represent the latest version of a project.",
      "Project ownership and contribution details should be understood from the individual project information.",
    ],
  },
  {
    title: "4. Services, Pricing and Project Agreements",
    content:
      "Any services, packages, prices, or estimated timelines displayed on this website are provided for general information and discussion. Displayed prices are not a binding quotation or an unconditional offer to provide services. A project will proceed only after its requirements, scope, pricing, payment terms, timeline, and deliverables have been discussed and mutually confirmed.",
    points: [
      "The final price may vary depending on project complexity and requirements.",
      "Additional features or changes outside the agreed scope may require additional charges.",
      "Delivery timelines depend on the agreed scope and timely availability of required information and materials.",
      "Payment milestones, refunds, revisions, and project cancellation terms should be agreed upon before work begins.",
      "No service or project engagement is confirmed merely by submitting a contact form.",
    ],
  },
  {
    title: "5. User Responsibilities",
    content:
      "Visitors agree to use this website responsibly and in accordance with applicable laws. You must not attempt to interfere with the website's operation, compromise its security, misuse its contact facilities, or use the website for unlawful purposes.",
    points: [
      "Do not attempt unauthorized access to the website or its underlying systems.",
      "Do not submit malicious code, spam, fraudulent enquiries, or harmful content.",
      "Do not misuse contact information for harassment or unsolicited commercial communication.",
      "Do not copy or misrepresent another person's work as your own.",
    ],
  },
  {
    title: "6. Intellectual Property and Copyright",
    content:
      "Unless otherwise stated, original text, website design, visual presentation, and other original portfolio materials are the property of the portfolio owner. They may not be copied, republished, distributed, modified, or commercially reused without prior permission.",
    points: [
      "Third-party logos, trademarks, libraries, frameworks, and assets remain the property of their respective owners.",
      "Open-source software is governed by its applicable licence.",
      "A publicly accessible project or GitHub repository does not automatically grant permission to reuse every asset or brand element.",
      "Ownership and usage rights for client-specific deliverables should be defined separately in the relevant project agreement.",
    ],
  },
  {
    title: "7. External Websites and Third-Party Services",
    content:
      "This website may contain links to external platforms such as GitHub, LinkedIn, WhatsApp, hosting providers, and live project demonstrations. These platforms operate independently and have their own terms, privacy policies, and security practices. I do not control their availability, content, or policies.",
    note:
      "Before using an external service, please review its own terms and privacy policy.",
  },
  {
    title: "8. Accuracy and Website Availability",
    content:
      "Reasonable efforts are made to keep the portfolio information accurate and the website accessible. However, information may occasionally become outdated, and technical issues or third-party service interruptions may affect availability. No guarantee is made that every page, link, project, or feature will always function without interruption or error.",
  },
  {
    title: "9. Limitation of Liability",
    content:
      "To the extent permitted by applicable law, the portfolio owner will not be responsible for indirect or consequential losses arising solely from general use of this informational website, reliance on non-contractual information, or temporary unavailability of external services. Nothing in these terms excludes liability where such exclusion is not permitted by applicable law.",
  },
  {
    title: "10. Changes to This Website and Terms",
    content:
      "Website content, projects, services, features, and these Terms and Conditions may be updated or changed from time to time. The latest version of these terms will be published on this page with its revision date. Continued use of the website after an update means you have had an opportunity to review the revised terms.",
  },
  {
    title: "11. Applicable Law",
    content:
      "These terms are intended to be interpreted in accordance with applicable laws. Any dispute relating to a separately agreed professional project will also be subject to the terms of that specific agreement. Nothing in this section is intended to remove any rights that cannot legally be excluded.",
  },
  {
    title: "12. Contact Information",
    content:
      "For questions about these Terms and Conditions, website content, or a potential project, you can contact me using the contact form or communication channels provided on this portfolio website.",
  },
];

const TermsAndConditions = () => {
  return (
    <LegalPage
      badge="LEGAL INFORMATION"
      title="Terms &"
      highlightedTitle="Conditions."
      description="Please review these terms before using this website. They explain the conditions for accessing this portfolio, viewing its content, and enquiring about development services."
      lastUpdated="December 8, 2026"
      sections={sections}
      closingTitle="Need clarification?"
      closingDescription="If you have a question about these terms or want to discuss a project, feel free to get in touch."
    />
  );
};

export default TermsAndConditions;