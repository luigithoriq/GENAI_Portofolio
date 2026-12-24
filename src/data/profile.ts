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
    'I am a master’s student in Artificial Intelligence at Chang Gung University and a research assistant at the university’s AI Center, where I fine-tune Qwen large language models.',
    'Before moving to Taiwan, I studied Informatics Engineering in Cirebon, Indonesia, and spent two and a half years keeping a university’s IT systems and academic data in order. I still enjoy building small web applications on the side.',
  ],
  interests: ['LLM fine-tuning', 'Medical AI', 'AIoT', 'Data preparation'],
};

export const education = [
  {
    period: '2026 to present',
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
    period: '2026 to present',
    title: 'Research Assistant',
    place: 'AI Center, Chang Gung University',
    detail: 'Fine-tune Qwen language models for AI Center research projects, run and monitor GPU training jobs, and document results for the team.',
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
  period: '2026 to present',
  role: 'Research Assistant',
  // Add specifics you are allowed to share: task/domain, model size, dataset, method (LoRA, full FT), results.
  summary:
    'Adapting open Qwen language models to the needs of AI Center research projects through fine-tuning.',
  work: [
    'Fine-tune Qwen models for research projects at the AI Center.',
    'Run and monitor GPU training jobs.',
    'Document training settings and results for the research team.',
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
        title: 'Diabetic Retinopathy Grading',
        subtitle: 'IDRiD 2026 class competition, 6th of 11 teams',
        context: 'Team project, Deep Learning Architecture',
        description:
          'Our team graded retinal photographs into five severity levels with ImageNet-pretrained CNNs. We compared backbones with 5-fold cross-validation on 413 labelled images. The final EfficientNetV2-S entry reached 73.8% accuracy on the hidden test set. The course baseline, a CNN trained from scratch, scored 54.8% on the validation split.',
        tools: ['PyTorch', 'timm', 'EfficientNetV2', 'ConvNeXt'],
      },
      {
        title: 'Chinese Handwriting Recognition',
        subtitle: 'A CNN for 4,803 character classes',
        context: 'Individual coursework, Deep Learning Architecture',
        description:
          'I built the data pipeline and a four-block CNN for 50×50 handwritten characters, after a small MNIST-style network reached only 6.7% on the same task. The larger model reached 97.7% test accuracy, with DenseNet-121 (95.5%) and ResNet-18 (95.2%) trained for fewer epochs as reference points.',
        tools: ['PyTorch', 'CNN', 'Data augmentation'],
      },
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
      {
        title: 'Scene Graph to Image',
        subtitle: 'Which graph encoder places objects best?',
        context: 'Course project, Graph Mining and Learning',
        status: 'Proposal',
        description:
          'A proposal to compare five encoders, from a plain MLP to relation-aware graph networks, on predicting where each object in a scene should go. A frozen image model then draws the picture from that layout.',
        tools: ['Graph neural networks', 'R-GCN', 'GAT', 'GLIGEN'],
      },
    ],
  },
  {
    term: 'Semester 1, Spring 2026',
    items: [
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
      {
        title: 'When Signed Tokens Still Fail',
        subtitle: 'JWT authorization bypass through weak claim checks',
        context: 'Team project, Cybersecurity',
        description:
          'A small demo of how a correctly signed login token can still be accepted by the wrong service, modelled on the published jwt-go vulnerability CVE-2020-26160, together with the stricter check that fixes it.',
        tools: ['JWT', 'Python', 'Access control'],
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
