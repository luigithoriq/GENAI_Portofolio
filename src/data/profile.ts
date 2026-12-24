// All website content lives here. Edit this file to change text; the layout reads from it.
// Empty strings ("") hide the related element instead of showing a broken link.

export const profile = {
  nameEN: 'Luigi Thoriq Kholis',
  nameCN: '路易吉',
  studentId: 'M1461038',
  program: 'M.S. in Artificial Intelligence',
  university: 'Chang Gung University',
  location: 'Taoyuan, Taiwan',
  // Put your photo in public/images/ and write the file name here, e.g. 'images/photo.jpg'
  photo: 'images/photo.jpg',
  bio: [
    'I am a master’s student in Artificial Intelligence at Chang Gung University and was a research assistant at the university’s AI Center until November 2026, where I fine-tuned Qwen large language models.',
    'Before moving to Taiwan, I studied Informatics Engineering in Cirebon, Indonesia, and spent two and a half years keeping a university’s IT systems and academic data in order. I still enjoy building small web applications on the side.',
  ],
  interests: ['LLM fine-tuning', 'Medical AI', 'AIoT', 'Data preparation'],
};

export const education = [
  {
    period: 'Feb 2026 to present',
    title: 'Master of Science in Artificial Intelligence',
    place: 'Chang Gung University, Taoyuan, Taiwan',
    detail:
      'Coursework: Deep Learning Architecture, Generative AI, Graph Mining and Learning, Machine Learning, Natural Language Processing, Multi-Agent Systems, AIoT, Reinforcement Learning, Medical Image Processing, Cybersecurity.',
  },
  {
    period: '2020 to 2024',
    title: 'Bachelor of Informatics Engineering',
    place: 'Muhammadiyah University of Cirebon, Indonesia',
    detail: 'GPA 3.48 / 4.00. Final project: a scheduling and administration system for community health centers.',
  },
];

export const experience = [
  {
    period: 'Oct 2026 to Nov 2026',
    title: 'Research Assistant',
    place: 'AI Center, Chang Gung University',
    detail: 'Fine-tuned Qwen language models for AI Center research projects, ran and monitored GPU training jobs, and documented results for the team.',
  },
  {
    period: 'Jan 2022 to Aug 2024',
    title: 'IT Support Specialist and Data Management',
    place: 'Muhammadiyah University of Cirebon',
    detail: 'Maintained IT infrastructure and academic information systems, and reorganized institutional databases and document storage.',
  },
  {
    period: 'Nov 2023 to Dec 2023',
    title: 'Software Developer Intern',
    place: 'PT Akbar Teknologi Gemilang, Cirebon',
    detail: 'Built modules for SI APIK, an administration system for community health centers (Puskesmas).',
  },
];

export const extras = {
  certifications: [
    'Certified Junior Web Programming, BNSP Indonesia (2024)',
    'Certified Digital Marketing, BNSP Indonesia (2024)',
  ],
  languages: ['Indonesian (native)', 'English (TOEFL ITP 530)'],
};

export const research = {
  title: 'Fine-tuning Qwen Large Language Models',
  lab: 'AI Center, Chang Gung University',
  period: 'Oct 2026 to Nov 2026',
  role: 'Research Assistant',
  // Add specifics you are allowed to share: task/domain, model size, dataset, method (LoRA, full FT), results.
  summary:
    'Adapted open Qwen language models to the needs of AI Center research projects through fine-tuning.',
  work: [
    'Fine-tuned Qwen models for research projects at the AI Center.',
    'Ran and monitored GPU training jobs.',
    'Documented training settings and results for the research team.',
  ],
  tools: ['Python', 'Qwen', 'GPU training'],
  link: '', // paper, poster, or lab page URL if one can be shared publicly
};

// Grouped by term, newest first. `status` is optional and only for work that is not finished yet.
export const projectGroups: {
  term: string;
  items: {
    title: string;
    subtitle: string;
    context: string;
    description: string;
    tools: string[];
    status?: string;
    link?: string;
  }[];
}[] = [
  {
    term: 'Semester 2, Fall 2026',
    items: [
      {
        title: 'Video Generation with Latent Diffusion',
        subtitle: 'Paper review and Stable Video Diffusion experiment',
        context: 'Individual presentation, Technical Literature Survey',
        description:
          'I reviewed the Video LDM paper (CVPR 2023) and tested its open successor, Stable Video Diffusion, on 15 generated clips. Varying one setting at a time showed that a higher motion setting adds movement but lowers consistency between frames, and that 10 sampling steps leave visible ghosting.',
        tools: ['Stable Video Diffusion', 'Diffusers', 'Python'],
      },
      {
        title: 'DoodleMood',
        subtitle: 'Turning rough sketches into finished images',
        context: 'Team project, Generative Artificial Intelligence',
        status: 'In progress',
        description:
          'A drawing app that will turn a doodle and a short description into an image that follows the sketch, running on a local GPU. I am responsible for the model pipeline, which combines SDXL with ControlNet.',
        tools: ['SDXL', 'ControlNet', 'LCM-LoRA', 'Python'],
      },
    ],
  },
  {
    term: 'Semester 1, Spring 2026',
    items: [
      {
        title: 'Image Generation with Latent Diffusion',
        subtitle: 'Paper review and Stable Diffusion experiment',
        context: 'Paper presentation, June 2026',
        description:
          'I reviewed the Latent Diffusion Models paper (CVPR 2022) and generated 13 images with Stable Diffusion v1.5 to see what the prompt, sampling steps, guidance scale, and seed each change. Going from 10 to 50 steps raised the time per image from 2.3 to 9.1 seconds on an RTX 4070. I judged image quality by eye, without a formal metric.',
        tools: ['Stable Diffusion v1.5', 'Diffusers', 'PyTorch', 'Python'],
      },
      {
        title: 'MedTwin CareBot',
        subtitle: 'Medication adherence monitoring for elderly patients',
        context: 'Team project, AIoT',
        description:
          'A software robot companion that watches a webcam feed with YOLOv8 to detect whether a patient is present and taking their pills. A digital twin of the patient estimates adherence risk, and MQTT pushes real-time alerts to a caregiver dashboard.',
        tools: ['YOLOv8', 'Digital twin', 'MQTT', 'Python'],
      },
      {
        title: 'Fintech Dark Pattern Detector',
        subtitle: 'Finding manipulative wording in financial apps',
        context: 'Team project, Natural Language Processing',
        description:
          'A web app and Chrome extension that read interface text, including text in screenshots, and flag seven kinds of manipulative wording. It scored 93.7% accuracy and 0.76 macro F1 on held-out pages. The rarest categories have too few examples to be reliable yet.',
        tools: ['TF-IDF', 'Logistic regression', 'Tesseract OCR', 'Chrome extension'],
        link: 'https://huggingface.co/spaces/zozozo1/fintechdarkpatterns',
      },
    ],
  },
  {
    term: 'Before graduate school',
    items: [
      {
        title: 'SI APIK',
        subtitle: 'Scheduling and administration system for community health centers',
        context: 'Internship and undergraduate final project, 2023 to 2024',
        description:
          'An information system for Puskesmas staff covering correspondence, activity documentation, budget tracking, and village and employee records. The prototype was later used internally at a health center.',
        tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
      },
    ],
  },
];

export const contact = {
  email: 'luigithoriq@gmail.com',
  linkedin: 'https://www.linkedin.com/in/luigithoriq',
  github: 'https://github.com/luigithoriq',
};
