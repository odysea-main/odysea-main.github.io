export interface Fellow {
  name: string;
  image: string;     // '' to show initials instead
  link?: string;     // LinkedIn URL; no icon is shown if omitted
}

export interface Project {
  title: string;
  fellows: string[];     // must match names in the fellows array exactly
  artifactUrl?: string;  // repo, code, etc.
  slidesUrl?: string;
}

export const fellows: Fellow[] = [
  { name: 'Neleh Tok', image: 'assets/fellows/neleh.jpg', link: 'https://www.linkedin.com/in/nelehtok/' },
  { name: 'Shing Yee', image: 'assets/fellows/shing_yee.jpg', link: 'https://www.linkedin.com/in/shing-yee-chan/' },
  { name: 'Lavanya Ramanujan', image: 'assets/fellows/lavanya.jpg', link: 'https://www.linkedin.com/in/lavanya-rr' },
  { name: 'Thu Tran', image: 'assets/fellows/thu.jpg', link: 'https://www.linkedin.com/in/doanthu249/' },
  { name: 'Gregory', image: 'assets/fellows/gregory.jpg', link: 'https://www.linkedin.com/in/g-loh' },
  { name: 'Yash Chowdhary', image: 'assets/fellows/yash.jpg', link: 'https://www.linkedin.com/in/yash-chowdhary/' },
  { name: 'Johannes Choo', image: 'assets/fellows/johannes.jpg', link: 'https://www.linkedin.com/in/jhanschoo' },
  { name: 'Chandini Manoharan', image: 'assets/fellows/chandini.jpg', link: 'https://www.linkedin.com/in/chandini-manoharan/' },
  { name: 'William Hartono', image: 'assets/fellows/william.jpg', link: 'https://www.linkedin.com/in/whartono' },
  { name: 'Ann-Marie Ng', image: 'assets/fellows/ann_marie.jpg', link: 'https://www.linkedin.com/in/ann-marie-ng-7bb167117/' },
];


export const projects: Project[] = [
  {
    title: 'Explainable AI for Computer Vision Models',
    fellows: ['Neleh Tok', 'Shing Yee'],
    artifactUrl: 'https://github.com/shingurding/odysea-xai-cv',
    slidesUrl: 'https://docs.google.com/presentation/d/1CntPDF6THHNXgoO3WCEpIP3hyuLlUpU0R4bhni86eig/edit?usp=sharing',
  },
  {
    title: 'Protecting Voices from AI Scraping: Technical and Governance Approaches',
    fellows: ['Lavanya Ramanujan'],
    slidesUrl: 'https://docs.google.com/presentation/d/16X1YYS3bzZ6DohyacTZ_3VuRfr6V1JIxsMD9ZC4yqbs/edit?usp=drivesdk',
  },
  {
    title: 'Suppressing Sycophancy in LLM Judges: Does It Help or Hurt Their Other Biases?',
    fellows: ['Thu Tran'],
    artifactUrl: 'https://anonymous.4open.science/r/sycophancy-bias-sideeffects-release-1C6C/README.md',
    slidesUrl: 'https://zenodo.org/records/24489861',
  },
  {
    title: "When the AI Goes Off-Script: Can 'Character Stability' Solve the AI Agent Liability problem?",
    fellows: ['Gregory'],
    slidesUrl: 'https://drive.google.com/file/d/1t_Fxztwvvs19I-kYnNzR0JjLavOf6Y3y/view?usp=sharing',
  },
  {
    title: 'Conditional Steering to Reduce Sycophancy in Language Models',
    fellows: ['Yash Chowdhary'],
    artifactUrl: 'https://github.com/yash-chowdhary/odysea-capstone',
  },
  {
    title: 'Formalizing That Aixicomp Under Minimal Reward Produces A Sequence Of Actions That Contains Every Finite String',
    fellows: ['Johannes Choo'],
    artifactUrl: 'https://github.com/jhanschoo/aixi-disjunctive-lean',
    slidesUrl: 'https://github.com/jhanschoo/aixi-disjunctive-lean/blob/main/README.md',
  },
  {
    title: 'Beyond the Algorithm: Making Sense of AI Alignment',
    fellows: ['Chandini Manoharan'],
  },
  {
    title: 'When AI Auditors Get It Wrong: Evaluating Evidence Grounding in Agentic AI Systems',
    fellows: ['William Hartono'],
    artifactUrl: 'https://github.com/wholidi/Urielle-AIMS-Audit-Reliability',
  },
  {
    title: 'From Opportunity to Collusion: When Do LLM Agent Coalitions Actually Cause Harm?',
    fellows: ['Ann-Marie Ng'],
    artifactUrl: 'https://github.com/reelaughs/odysea-coalition-study',
    slidesUrl: 'https://drive.google.com/file/d/1ZfSaeFyIs7cEUVyB4y2ZopOQMU3rfFCe/view?usp=sharing',
  },
];