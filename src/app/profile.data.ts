// All the text shown on the portfolio lives in this one file.
// To change anything on the site, edit it here and save.

export interface Project {
  name: string;
  kind: 'Professional' | 'Personal';
  summary: string;
  points: string[];
  tech: string[];
  link?: string; // live demo or GitHub link, for personal projects
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Rutuja Jagtap',
  role: 'Angular Developer | Java Full Stack Developer',
  tagline:
    'I build fintech web applications with Angular and Java Spring Boot: real-time video KYC, digital lending and reusable web components.',
  location: 'Pune, Maharashtra, India',
  email: 'jagtaprutuja131@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rutuja-jagtap-209844226',
  // Add your personal GitHub profile link here, for example 'https://github.com/your-username'.
  // While this is empty, the GitHub buttons stay hidden.
  github: 'https://github.com/RutujaJagtap07',
  // Optional details. Anything left empty ('' or []) is simply not shown on the site.
  photo: '', // put a photo in the public folder and write its file name here, for example 'photo.jpg'
  noticePeriod: '60 days', // for example '30 days' or 'Immediate joiner'
  workPreference: 'Pune or remote', // for example 'Pune, hybrid or remote; open to relocation'
  languages: ['English', 'Hindi', 'Marathi'] as string[], // for example ['English', 'Hindi', 'Marathi']
  learning: '', // for example 'SQL and Spring Data JPA through a personal project'
  codingProfiles: [] as { label: string; url: string }[], // for example { label: 'LeetCode', url: 'https://leetcode.com/u/your-name' }
  certificates: [] as { title: string; issuer: string; year: string; link?: string }[],
  awards: [] as string[], // for example 'Spot Award, Lentra, 2025'

  resumes: [
    { label: 'Angular resume', file: 'resume/Rutuja_Jagtap_Angular_Developer.pdf' },
    { label: 'Full Stack resume', file: 'resume/Rutuja_Jagtap_Full_Stack_Developer.pdf' },
  ],

  stats: [
    { value: '4.3', label: 'years of experience' },
    { value: '14–21', label: 'Angular versions worked on' },
    { value: '5', label: 'role-based portals built' },
    { value: '7', label: 'Spring Boot microservices' },
  ],

  about: [
    'I am a Senior Software Engineer with 4.3 years of experience on production fintech products used by multiple enterprise lenders. Most of my work is on a Video KYC platform, where I build the Angular front ends and the Java Spring Boot services behind them.',
    'On the front end I work with Angular, TypeScript and RxJS, and I have delivered real-time video-call journeys on WebRTC with LiveKit and OpenVidu. On the back end I work with Spring WebFlux, MongoDB, Redis and Kafka, and I upgraded our services from Java 21 to 25 and Spring Boot 3 to 4.',
    'I enjoy owning a feature from the API and database through to the screen the user sees. I am looking for an Angular or Java Full Stack role where I can keep doing that at a larger scale.',
  ],

  skills: [
    {
      title: 'Frontend',
      items: [
        'Angular (v14–21)', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'NgRx', 'HTML5', 'CSS3', 'SCSS',
        'Angular Material', 'Angular CDK', 'Angular Elements', 'Responsive Design',
      ],
    },
    {
      title: 'Backend',
      items: ['Java (up to 25)', 'Spring Boot (3 and 4)', 'Spring WebFlux', 'Microservices', 'REST APIs', 'WebSocket'],
    },
    {
      title: 'Database and Messaging',
      items: ['MongoDB', 'PostgreSQL', 'Redis', 'Apache Kafka'],
    },
    {
      title: 'Real-time and Cloud',
      items: ['WebRTC', 'LiveKit', 'OpenVidu', 'AWS Rekognition', 'AWS Cognito', 'AWS Amplify'],
    },
    {
      title: 'Testing',
      items: ['Jasmine', 'Karma', 'JUnit'],
    },
    {
      title: 'Tools and DevOps',
      items: ['Git', 'GitLab CI/CD', 'Docker', 'Jenkins', 'Gradle', 'Maven', 'Postman'],
    },
  ] as SkillGroup[],

  experience: {
    company: 'Lentra',
    title: 'Senior Associate – Innovation',
    period: 'Sept 2022 – Present',
    place: 'Pune, Maharashtra',
    domain: 'Fintech: Video KYC, digital lending and credit decisioning products',
    points: [
      'Developed and maintained Angular applications for 4 Video KYC journeys across 5 role-based portals: customer, officer, auditor, tenant admin and super admin.',
      'Developed and enhanced 7 Java Spring Boot microservices on Spring WebFlux with reactive MongoDB, Redis and Kafka.',
      'Delivered real-time video-call features on WebRTC: camera switch, recording indicator, live captions, in-call chat and network-quality stats.',
      'Upgraded the back end from Java 21 to 25 and Spring Boot 3 to 4 across 8 Gradle modules.',
      'Strengthened authentication, secrets handling and logging across services.',
      'Wrote JUnit, Jasmine and Karma tests and released through Docker, Jenkins and GitLab CI/CD.',
    ],
  },

  projects: [
    {
      name: 'Video KYC Platform',
      kind: 'Professional',
      summary:
        'A platform that lets lenders verify customers over a live video call, covering self, assisted and officer-led journeys.',
      points: [
        'Built the customer journey: consent lobby, live video call, document upload and questionnaire.',
        'Integrated liveness detection, face match, guided PAN card capture and location checks.',
        'Created live call monitoring, a tenant configuration editor and auditor review screens with charts and PDF summaries.',
        'Implemented REST APIs for link generation, email verification, call scheduling and callbacks to client systems.',
        'Resolved 15+ responsive defects for phones and iOS.',
      ],
      tech: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'Java 25', 'Spring Boot 4', 'WebFlux', 'MongoDB', 'Redis', 'Kafka', 'LiveKit', 'WebRTC'],
    },
    {
      name: 'Active Liveness Web Component',
      kind: 'Professional',
      summary:
        'A face liveness check packaged as one custom element that any front-end framework can use.',
      points: [
        'Packaged the AWS Face Liveness flow as a framework-agnostic custom element with Angular Elements.',
        'Integrated it into three host frameworks: Angular, React and Flutter.',
      ],
      tech: ['Angular Elements', 'AWS Amplify', 'Amazon Rekognition', 'Cognito'],
    },
    {
      name: 'Loanways — Loan Processing System',
      kind: 'Professional',
      summary: 'Back-end services for loan processing and customer data workflows.',
      points: [
        'Developed Spring Boot microservices using reactive programming (Mono and Flux).',
        'Implemented centralized API auditing across 20+ internal REST APIs with structured logging.',
      ],
      tech: ['Java', 'Spring Boot', 'Spring WebFlux', 'REST APIs', 'PostgreSQL'],
    },
    {
      name: 'Viveka — Credit Decisioning Platform',
      kind: 'Professional',
      summary: 'My current project: messaging features for a credit decisioning platform.',
      points: [
        'Implemented WhatsApp Business messaging APIs: send, provider callbacks, an events API and a callback log, with unit tests.',
      ],
      tech: ['Rust', 'REST APIs', 'PostgreSQL'],
    },
    {
      name: 'Express Lab — Mobile Application',
      kind: 'Professional',
      summary: 'A mobile application for a lending journey.',
      points: ['Created reusable Flutter widgets with REST API integration and improved UI rendering performance.'],
      tech: ['Flutter', 'Dart', 'REST APIs'],
    },
    {
      name: 'This portfolio',
      kind: 'Personal',
      summary: 'A single-page site built with the latest Angular: standalone components, signals and the built-in control flow.',
      points: ['Responsive layout with light and dark themes and no UI library.'],
      tech: ['Angular', 'TypeScript', 'CSS'],
    },
    // Add your own projects here (for example the Loan Application Tracker) with a GitHub or live link:
    // { name: '...', kind: 'Personal', summary: '...', points: ['...'], tech: ['...'], link: 'https://...' },
  ] as Project[],

  education: [
    { title: 'Master of Computer Science', place: 'Savitribai Phule Pune University', year: '2022' },
    { title: 'B.Voc. in Software Development', place: 'Savitribai Phule Pune University', year: '2020' },
    { title: 'Java Full Stack Development Certification', place: 'Hefshine Institute', year: '' },
  ],
};
