export interface AcademyVideoReview {
  id: string;
  ytId: string;
  title: string;
  reviewer: string;
  courseLabel: string;
  thumb: string;
}

export interface AcademyLesson {
  title: string;
  duration: string;
}

export interface AcademyChapter {
  label: string;
  title: string;
  lessons: AcademyLesson[];
}

export interface AcademyReview {
  quote: string;
  name: string;
  role?: string;
}

export interface AcademyFaq {
  q: string;
  a: string;
}

export interface AcademyHighlightCard {
  title: string;
  body: string;
  image?: string;
}

export interface AcademyCourse {
  slug: string;
  category: string;
  badge?: string;
  title: string;
  subtitle: string;
  description: string;
  cardThumb: string;
  heroImage: string;
  trailerYtId?: string;
  trailerLabel?: string;
  stats: string[];
  ratingText: string;
  learnersText: string;
  homeBullets: string[];
  ctaLabel: string;
  painPoints?: string[];
  highlightsTitle?: string;
  highlightsSubtitle?: string;
  highlights: AcademyHighlightCard[];
  chapters: AcademyChapter[];
  whatsIncluded: string[];
  videoReviews: AcademyVideoReview[];
  trailers?: AcademyVideoReview[];
  reviews: AcademyReview[];
  certificateTitle?: string;
  certificateNote?: string;
  faqs: AcademyFaq[];
  // Optional AI Masterclass extras
  beforeAfter?: { before: string[]; after: string[] };
  valueStack?: { item: string; desc: string; value: string; bonus?: boolean }[];
  totalValue?: string;
  payPrice?: string;
  registerIf?: string[];
  skipIf?: string[];
  runSheet?: { time: string; title: string; desc: string }[];
  // Optional AI Bootcamp stack
  techStack?: { name: string; desc: string }[];
}

export interface AcademyGuide {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  secondaryImage?: string;
  stats: string[];
  ctaLabel: string;
  secondaryCtaLabel?: string;
  highlightsTitle?: string;
  highlights?: { title: string; body: string }[];
  checklistTitle?: string;
  checklist?: string[];
  audience?: { label: string; title: string; body: string }[];
  authorNote?: string;
  quote?: { text: string; author: string };
}

export const ACADEMY_HERO_IMG = "/assets/academy/65e8a443d3a217849e428438_e28386fd53.png";
export const ACADEMY_LEARNERS_IMG = "/assets/academy/64c8245d4662e6db9dfb18d1_cbb943990a.png";
export const ACADEMY_INSTRUCTOR_IMG = "/assets/academy/6b0401426ffd6e3132f094ec_5cae39a643.webp";

export const ACADEMY_VIDEO_REVIEWS: AcademyVideoReview[] = [
  {
    id: "yt-rev-indrajeet",
    ytId: "mWC3sVaTBXA",
    title: "Student Video Review — Indrajeet S.",
    reviewer: "Indrajeet S.",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/student-review-indrajeet.webp",
  },
  {
    id: "yt-rev-drushti",
    ytId: "iTLpWdNIPqg",
    title: "Student Video Review — Drushti A.",
    reviewer: "Drushti A.",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/student-review-drushti.webp",
  },
  {
    id: "yt-rev-meenal",
    ytId: "mjKf03WJY9U",
    title: "Student Video Review — Meenal G.",
    reviewer: "Meenal G.",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/student-review-meenal.webp",
  },
  {
    id: "yt-rev-murli",
    ytId: "DCEY_uSaRFc",
    title: "Student Video Review — Murli N.",
    reviewer: "Murli N.",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/student-review-murli.webp",
  },
  {
    id: "yt-rev-swapnil",
    ytId: "adUyyF5Ifzo",
    title: "Student Video Review — Swapnil T.",
    reviewer: "Swapnil T.",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/student-review-swapnil.webp",
  },
];

export const ACADEMY_COURSE_TRAILERS: AcademyVideoReview[] = [
  {
    id: "yt-trailer",
    ytId: "PvTcmse6DDY",
    title: "The YouTube Blueprint — Official Course Trailer",
    reviewer: "Dhruv Rathee",
    courseLabel: "The YouTube Blueprint",
    thumb: "/assets/academy/trailer-youtube-blueprint.webp",
  },
  {
    id: "tm-trailer",
    ytId: "CJ5MqrgV6ks",
    title: "Master Time Management — Official Course Trailer",
    reviewer: "Dhruv Rathee",
    courseLabel: "Master Time Management",
    thumb: "/assets/academy/trailer-time-management.webp",
  },
  {
    id: "cgpt-trailer",
    ytId: "Ap0KLLIjpoE",
    title: "Master ChatGPT — Official Course Trailer",
    reviewer: "Dhruv Rathee",
    courseLabel: "Master ChatGPT",
    thumb: "/assets/academy/65e8a443d3a217849e42841c_2ec4182541.png",
  },
  {
    id: "cgpt-student-trailer",
    ytId: "VPObHJ3vR3U",
    title: "Master ChatGPT — Student Special Trailer",
    reviewer: "Dhruv Rathee",
    courseLabel: "Master ChatGPT",
    thumb: "/assets/academy/66ed548bdfba72ccface32aa_409f449293.webp",
  },
];

export const ACADEMY_HOME_REVIEWS: AcademyReview[] = [
  {
    name: "HARSH S.",
    quote:
      "The lessons were given and organised in a fantastic way. Dhruv has the capacity to maintain the audience's attention. If you would have included how ChatGPT could be utilized for more coding-related subjects, it would be more beneficial to me personally. But I am aware that this course needs to be more inclusive to appeal to all students.",
  },
  {
    name: "KRISHNAPREET S",
    quote:
      "I must say this was a life-changing course for me. Understanding the things which TRULY make me happy helped me identify the tasks that I should be focusing on for achieving long-term happiness. This course is especially for people who aren't satisfied with how they spend their 24 hours in the day, or for some reason have regrets. This course has the golden nuggets for that problem.",
  },
  {
    name: "PRITHU H.",
    quote:
      "The entire course was so well-structured. A much needed break from the toxic productivity culture. The work-life balance and the pillars of happiness Dhruv talked about was wonderful. Video production quality was up to the mark. Kudos to Dhruv!",
  },
  {
    name: "KEYUR KUMBHARE",
    quote:
      "This course proved to be a game changer and helped me a lot in killing my habit of procrastination. Really enjoyed the whole vibe of the course and how Dhruv kept it short and simple without missing anything. Thank you!",
  },
  {
    name: "BUSHRA KHAN R.",
    quote:
      "Extremely well structured, and very well presented. I believe the change that I would expect would be the change in the green screen. The BG could've been more simplistic otherwise I really love everything you guys do! Thanks to each and everyone in the team for making it possible!",
  },
  {
    name: "RAGHAV GOEL",
    quote:
      "I Believe conducting the course in Hindi Language was the best part. All the concepts were explained in a very simple easy to understand way. The prompt sheets prepared are also very useful for future use. Looking forward for more such creative courses by Dhruv.",
  },
  {
    name: "JED L.",
    quote:
      "Course is short, simple and to the point. Although I knew some of these things I never used or applied them. Now, after taking this course, I truly agree that it is the way I want to live my life going forward. Thank you so much!",
  },
  {
    name: "RAJNIKANT K.",
    quote:
      "I am very satisfied with your course. Now I am able to understand AI better than before. You have explained very well how we can use this tool to improve our lives.",
  },
];

export const ACADEMY_PILLARS = [
  {
    title: "REAL-WORLD SKILLS",
    desc: "We teach practical real-world skills that we truly believe can have a positive impact on your life.",
  },
  {
    title: "ON-DEMAND COURSE VIDEOS",
    desc: "You can watch our courses on a mobile or computer as many times as you like, with lifetime access.",
  },
  {
    title: "EFFECTIVE FORMAT",
    desc: "Learn in the engaging format that Dhruv Rathee educational videos are known and loved for.",
  },
  {
    title: "STUDENT SATISFACTION",
    desc: "We care about your learning, development, and experience.",
  },
  {
    title: "COMPLETION CERTIFICATE",
    desc: "A certificate of completion lets you show off your accomplishment.",
  },
];

export const ACADEMY_CHANNELS = [
  {
    name: "Dhruv Rathee",
    handle: "@dhruvrathee",
    subs: "25M+ Subscribers",
    videos: "540+ Videos",
    url: "https://www.youtube.com/@dhruvrathee",
  },
  {
    name: "Dhruv Rathee Vlogs",
    handle: "@DhruvRatheeVlogs",
    subs: "2M+ Subscribers",
    videos: "189 Videos",
    url: "https://www.youtube.com/@DhruvRatheeVlogs",
  },
  {
    name: "Dhruv Rathee Shorts",
    handle: "@DRshorts",
    subs: "4M+ Subscribers",
    videos: "233 Videos",
    url: "https://www.youtube.com/@DRshorts",
  },
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    slug: "youtube",
    category: "CONTENT CREATION",
    title: "The YouTube Blueprint: Make Content Creation Your Career!",
    subtitle: "Make Content Creation Your Career!",
    description:
      "Have you ever dreamt of becoming a Youtuber? This is your blueprint to getting there. Whether you want to take up content creation as a full time career or a part-time job, this all-in-one course is your perfect plan of action. Learn to ideate, script, film, and edit amazing videos. Then understand the secret to getting lakhs of followers and making money as a content creator. It's time to live your dream life!",
    cardThumb: "/assets/academy/65e8a443d3a217849e42845f_6d099f8fdb.png",
    heroImage: "/assets/academy/65e8a443d3a217849e42845f_6d099f8fdb.png",
    trailerYtId: "VPObHJ3vR3U",
    trailerLabel: "Watch Trailer",
    stats: ["7.5 Hours of video content", "7 Chapters", "Hindi with English Subtitles"],
    ratingText: "4.9+ (600+ Ratings)",
    learnersText: "10,000+ Learners on Dhruv Rathee Academy",
    homeBullets: [
      "Find your niche based on your passion and skills.",
      "Learn to ideate, script, film, and edit videos.",
      "Understand the secret to getting lakhs of followers.",
      "Discover ways to earn money as a creator.",
    ],
    ctaLabel: "Join Now",
    highlightsTitle: "Learn The Secrets to Success",
    highlightsSubtitle: "Unlocking the Keys to Crafting Compelling and Captivating Digital Content.",
    highlights: [
      {
        title: "Find your Niche and come up with Great Ideas",
        body: "The biggest challenge that any new content creator faces is competition. There are so many other YouTubers out there. How can you stand out? The trick is to carve your own niche and come out at the top. I teach you how exactly to do this. As a bonus, I also provide you with 20 amazing niche ideas which exponentially increase your chances of success.",
        image: "/assets/academy/65e8a443d3a217849e42845a_f8901a2c76.png",
      },
      {
        title: "Learn to Film and Edit like a Pro On Your Smartphone",
        body: "Don't worry, you don't need to buy expensive equipment when starting out. All you need is your smartphone. I will teach you not just to film aesthetic videos but also edit complete videos. I showcase this with both free video editing software on phone and professional video editing software on computer.",
        image: "/assets/academy/65e8a443d3a217849e42846d_6cac31eab2.png",
      },
      {
        title: "Unlock Monetization and Secrets to YouTube Success",
        body: "Why do some YouTubers become great while others don't? Based on my 10 years of experience as a Youtuber, I will teach you exactly why. You will also learn multiple ways to make money in this career, from the easiest to the best. I want you to be able to make this your full time profession.",
        image: "/assets/academy/65e8a443d3a217849e42846e_538b254940.png",
      },
    ],
    chapters: [
      {
        label: "Chapter 1 — Module 1",
        title: "Let's get Started",
        lessons: [
          { title: "Welcome Video", duration: "08:54" },
          { title: "Should You Quit Your Job?", duration: "04:28" },
          { title: "The Harsh Truths About Social Media Careers", duration: "08:51" },
        ],
      },
      {
        label: "Chapter 2 — Module 2",
        title: "Crafting Your Unique Voice",
        lessons: [
          { title: "The Ultimate Purpose", duration: "03:27" },
          { title: "Finding Your Niche", duration: "03:27" },
          { title: "Researching Video Topics", duration: "10:01" },
          { title: "Making The Hook", duration: "19:10" },
          { title: "The Secret Of Scripting", duration: "16:24" },
        ],
      },
      {
        label: "Chapter 3 — Module 3",
        title: "The Filmmaker Within",
        lessons: [
          { title: "Dynamic Of Shooting Videos", duration: "18:37" },
          { title: "Basics Of Filming Techniques", duration: "16:04" },
          { title: "Organizing Your Footage", duration: "13:51" },
          { title: "Mastering Lighting", duration: "17:15" },
          { title: "Perfecting The Audio", duration: "15:05" },
        ],
      },
      {
        label: "Chapter 4 — Module 4",
        title: "The Video Editing Suite",
        lessons: [
          { title: "Comparing The Best Free & Paid Softwares", duration: "11:12" },
          { title: "Fundamentals Of Video Editing", duration: "21:06" },
          { title: "The Editor's Secret Guide", duration: "15:35" },
          { title: "Edit With Me: Vlog Edit Walkthrough", duration: "34:23" },
        ],
      },
      {
        label: "Chapter 5 — Module 5",
        title: "Decoding Analytics",
        lessons: [
          { title: "Choosing Your Platform", duration: "18:23" },
          { title: "The Best Publishing Time: When To Post?", duration: "05:19" },
          { title: "The CRE Formula", duration: "24:06" },
        ],
      },
      {
        label: "Chapter 6 — Module 6",
        title: "Earning Money as a Content Creator",
        lessons: [
          { title: "From Hobby To Career", duration: "10:54" },
          { title: "Understanding Adsense And CPM Rates", duration: "22:13" },
          { title: "Brand Deals And Sponsorships", duration: "12:56" },
          { title: "How To Get Sponsors?", duration: "17:19" },
          { title: "Affiliate Marketing", duration: "07:42" },
          { title: "Donations As A Stream Of Income", duration: "08:06" },
          { title: "The Top Secret: Best Way To Make Money!", duration: "15:34" },
        ],
      },
      {
        label: "Chapter 7 — Module 7",
        title: "Road to a Million Followers",
        lessons: [
          { title: "Understanding The Pace Of Youtube Success", duration: "15:37" },
          { title: "Mastering The Two Pillars Of Growth", duration: "12:23" },
          { title: "Dealing With Negativity And Trolls", duration: "18:20" },
          { title: "Facing The Challenges Of This Career", duration: "16:23" },
          { title: "Conclusion", duration: "08:09" },
        ],
      },
    ],
    whatsIncluded: [
      "Single user license",
      "Easy payment method",
      "Full Access of Course including any updates in future",
      "Learn Anytime, Anywhere",
      "New chapters unlock every week",
      "24/7 Instant Email Support",
      "Best Value Price",
      "Certificate of Course Completion",
    ],
    videoReviews: ACADEMY_VIDEO_REVIEWS,
    trailers: [ACADEMY_COURSE_TRAILERS[0]],
    reviews: [
      {
        name: "Sanjay Y.",
        quote:
          "This course covered many aspects that other YouTubers typically overlook when making videos. The insights and strategies provided were practical and comprehensive, helping me understand the intricacies of growing and managing a successful YouTube channel. I highly recommend this course to anyone serious about becoming a YouTuber.",
      },
      {
        name: "Ajish R.",
        quote:
          "The course was outstanding and extremely beneficial. I learned a great deal and have successfully improved the quality of my YouTube channel's videos as a result.",
      },
      {
        name: "Rahul P.",
        quote:
          "Thank you very much for such an awesome and amazing 'YouTube Blueprint Course.' I learned a lot of things from this course, and I regard you as my 'Guru' for my YouTube journey.",
      },
      {
        name: "Aniket D.",
        quote:
          "Maine kaafie savings se is course ko kharida aur ye mujhe worth it laga. Chapter 6 bohot helpful hai. Maine apna YouTube channel bhi khola hai aur ek video pe kaam bhi suru kar diya hai. Aab sach much lag raha hai mera career ban jayega!",
      },
      {
        name: "Faizan M.",
        quote: "You told me the secrets I could never have found online. Thank you very much, Dhruv.",
      },
      {
        name: "Amneet S.",
        quote:
          "I have learnt so much on how the YouTube Algorithm works. Why some videos don't get views and a lot of other useful information.",
      },
    ],
    certificateTitle: "Become Creatorship Certified",
    certificateNote:
      "Students who complete the course curriculum are awarded with a signed Creatorship certificate from Dhruv Rathee.",
    faqs: [
      {
        q: "Will Dhruv Rathee teach the class himself?",
        a: "Yes, this course is made up of pre-recorded video lessons by Dhruv Rathee.",
      },
      {
        q: "What is the time validity of this course?",
        a: "When you buy the course, every week a new chapter will unlock. Once all chapters are unlocked, you will have lifetime access to the course, as long as the course is being operated and sold.",
      },
      {
        q: "Will I get a certificate, as proof of my learning?",
        a: "Yes! You will receive a digital 'Certificate of Completion.' We can't wait for you to proudly share your achievements with your friends and family.",
      },
      {
        q: "Which language is this course taught in?",
        a: "The course is taught in Hindi with English subtitles.",
      },
      {
        q: "I am facing problems with payment processing when buying this course, what should I do?",
        a: "All payment methods including UPI, Debit Card, Credit Card, Netbanking, EMI etc. are available for Indian audience. People outside India can pay through their cards via Stripe. TagMango handles payments — reach out to support@tagmango.com.",
      },
      {
        q: "Which currency will I be charged in?",
        a: "Users from India are charged in INR. If you are paying from outside India, you will be charged in USD or EUR.",
      },
    ],
  },
  {
    slug: "chatgpt",
    category: "AI",
    badge: "NEW 2025 UPDATES: July 2025 (+2 hrs added)",
    title: "Master ChatGPT: Transform Your Life With AI Chatbots",
    subtitle: "Transform Your Life With AI Chatbots",
    description:
      "Artificial Intelligence is changing the world. Learn to use the power of ChatGPT at its full potential to level up your productivity at work, school and at home. Discover the basics of machine learning and prompt engineering.",
    cardThumb: "/assets/academy/65e8a443d3a217849e42841c_2ec4182541.png",
    heroImage: "/assets/academy/65e8a443d3a217849e42841c_2ec4182541.png",
    trailerYtId: "Ap0KLLIjpoE",
    trailerLabel: "Watch Trailer",
    stats: ["10.5 Hours of video content", "9 Chapters", "Hindi with English Subtitles"],
    ratingText: "4.7+ (5500+ Ratings)",
    learnersText: "10,000+ Happy Learners on Dhruv Rathee Academy",
    homeBullets: [
      "Understand AI, Machine Learning and Prompt Engineering.",
      "Learn to use ChatGPT at school, university, work, and at home.",
      "Prompt sheet resources to help you get started with AI Chatbots.",
      "Get ahead and prepare yourself for the skills of the future.",
    ],
    ctaLabel: "Join Now",
    highlightsTitle: "Inside Master ChatGPT",
    highlightsSubtitle: "Structured for school & college students, homemakers, business owners, and employees.",
    highlights: [
      {
        title: "What is this Course?",
        body: "This is a groundbreaking course on AI chatbots with a special focus on ChatGPT. I will teach you practical step-by-step techniques to use ChatGPT in your work life, studies and at home along with giving you a deep understanding of the basic concepts of Artificial Intelligence, Machine Learning and Prompt Engineering.",
        image: "/assets/academy/65e8a443d3a217849e428429_a4475ae11e.png",
      },
      {
        title: "Who should Join?",
        body: "The course is organised into distinct chapters — one specially designed for school and college students, one for homemakers and general users, and one for business owners and employees. If you fall into any of these groups, you will find the course extremely beneficial.",
        image: "/assets/academy/65e8a443d3a217849e42842e_796e88bd6b.png",
      },
      {
        title: "Prepare Yourself for the Future",
        body: "Artificial Intelligence technologies will become as common as computers and smartphones in the coming years. This is your chance to get ahead and prepare yourself for the coming future.",
        image: "/assets/academy/65e8a443d3a217849e42841d_28f273d0ee.png",
      },
    ],
    chapters: [
      {
        label: "WELCOME",
        title: "Welcome to the course!",
        lessons: [{ title: "Introduction", duration: "02:25" }],
      },
      {
        label: "CHAPTER 1",
        title: "Introduction to Artificial Intelligence",
        lessons: [
          { title: "What Is AI and Machine Learning?", duration: "06:19" },
          { title: "Understanding AI Chatbots", duration: "07:23" },
          { title: "What Makes ChatGPT Special?", duration: "02:28" },
          { title: "The RLHF Method Explained", duration: "07:13" },
        ],
      },
      {
        label: "CHAPTER 2",
        title: "Chatbots and Prompt Engineering",
        lessons: [
          { title: "ChatGPT vs Bing AI vs Google Bard", duration: "04:44" },
          { title: "What Is Prompt Engineering?", duration: "04:52" },
          { title: "Understanding Tokens", duration: "09:23" },
          { title: "Temperature and Other Parameters", duration: "13:34" },
          { title: "Toolkit for Best Results", duration: "09:08" },
        ],
      },
      {
        label: "CHAPTER 3",
        title: "ChatGPT for Learning and Education",
        lessons: [
          { title: "How Foolish Students use ChatGPT?", duration: "02:14" },
          { title: "Studying for Exams", duration: "24:33" },
          { title: "Solving Maths & Science Queries", duration: "11:32" },
          { title: "Studying Abroad", duration: "08:15" },
          { title: "Career Counseling and Motivation", duration: "07:02" },
        ],
      },
      {
        label: "CHAPTER 4",
        title: "ChatGPT in Your Personal Life",
        lessons: [
          { title: "Food and Diet Planning", duration: "17:57" },
          { title: "Health and Fitness", duration: "10:25" },
          { title: "Travel Planning", duration: "11:27" },
          { title: "Creative Storytelling", duration: "08:19" },
        ],
      },
      {
        label: "CHAPTER 5",
        title: "ChatGPT for Businesses and Employees",
        lessons: [
          { title: "Application: Your AI Business Coach", duration: "11:43" },
          { title: "Marketing & Listing your Business", duration: "13:34" },
          { title: "Market Research and Analysis", duration: "11:25" },
          { title: "Customer Feedback Management", duration: "15:01" },
          { title: "Jobs and Interview Preparation", duration: "09:18" },
        ],
      },
      {
        label: "CHAPTER 6",
        title: "Dangers and Limitations of ChatGPT",
        lessons: [
          { title: "Limitations & Biases of LLMs", duration: "12:08" },
          { title: "Should We Be Scared of AI?", duration: "05:29" },
          { title: "Congratulations - What's Next?", duration: "04:05" },
        ],
      },
      {
        label: "CHAPTER 7",
        title: "Bonus Workshop",
        lessons: [
          {
            title: "Unlock ChatGPT's Full Potential - My Workshop at 1Billion Summit in Dubai",
            duration: "56:33",
          },
        ],
      },
      {
        label: "CHAPTER 8",
        title: "Multi-Modal Capabilities",
        lessons: [
          { title: "Introduction to Multimodality", duration: "02:06" },
          { title: "How ChatGPT Vision Works?", duration: "12:09" },
          { title: "Cheaper Alternative to ChatGPT Plus", duration: "01:59" },
          { title: "Image Generation with DALLE-3", duration: "17:49" },
          { title: "Voice Talk with GPT", duration: "11:05" },
          { title: "Advanced Data Analytics (ADA)", duration: "29:17" },
          { title: "Web Browsing with ChatGPT", duration: "16:34" },
          { title: "Creating your own GPTs", duration: "17:58" },
        ],
      },
      {
        label: "CHAPTER 9",
        title: "Rise of Advanced AI Models",
        lessons: [
          { title: "AI Chatbots in 2025: Which is the Best?", duration: "16:27" },
          { title: "The Methods of Reasoning (CoT, ToT Explained)", duration: "25:53" },
          { title: "Overview of Top Reasoning Models", duration: "32:04" },
          { title: "Introduction to Deep Research", duration: "20:20" },
          { title: "Deep Dive into Deep Research Tools", duration: "28:58" },
        ],
      },
    ],
    whatsIncluded: [
      "Instructed by Dhruv Rathee",
      "Easy payment method",
      "10.5 Hours of Course Content",
      "Lifetime course access",
      "Learn anytime, anywhere",
      "24/7 instant email support",
      "Certificate of Completion",
    ],
    videoReviews: [],
    trailers: [ACADEMY_COURSE_TRAILERS[2], ACADEMY_COURSE_TRAILERS[3]],
    reviews: [
      {
        name: "RAVI J.",
        role: "NEET aspirant",
        quote:
          "As a NEET aspirant, this course is very useful for me. For my daily life this course is also beneficial for me. My father is a business man cuz of this course I help my father in business. From my bottom of my heart thank you Dhruv Rathee and your team.",
      },
      {
        name: "PRIYADARSHANI MAHI",
        quote:
          "This outstanding AI learning course has left me thoroughly impressed. The simple language made complex topics easy to understand, and the practical techniques provided were incredibly useful. Whether you're a beginner or have some background in AI, this course is a must-try.",
      },
      {
        name: "MOHD YASEEN",
        quote:
          "I greatly appreciate this course, it has left a lasting impression on me. I now possess a comprehensive understanding of how to effectively utilize ChatGPT.",
      },
      {
        name: "PRIYA",
        quote:
          "I Believe conducting the course in Hindi Language was the best part. All the concepts were explained in a very simple easy to understand way. The prompt sheets prepared are also very useful for future use.",
      },
      {
        name: "HASSAN",
        quote:
          "Got good understanding of how ChatGPT works, what are its limitations, prompts can be made customized as per the viewers requirements. Overall, it was really good exposure, thank you Dhruv Rathee!",
      },
      {
        name: "NAVEEN N.",
        quote:
          "I loved the course every bit of it, Dhruv Sir covers almost everything, Dhruv Sir is a person who can teach complex things with simplicity, Thanks.",
      },
    ],
    certificateTitle: "Level up Your Life With ChatGPT",
    certificateNote:
      "On completion of your course, you'll also receive a Certificate of Completion to your name from Dhruv Rathee Academy.",
    faqs: [
      {
        q: "Will Dhruv Rathee teach the class himself?",
        a: "Yes, this course is made up of pre-recorded video lessons by Dhruv Rathee.",
      },
      {
        q: "Is this course for me?",
        a: "Whether you're a student, an employee, or a homemaker, this course is designed to appeal to individuals from all walks of life, regardless of their background or profession.",
      },
      {
        q: "Will I have access to the video recording once the course is over?",
        a: "Yes! You have lifetime access to everything in this course – including the video lessons, resources and access to your discussions.",
      },
      {
        q: "Will I get a certificate, as proof of my learning?",
        a: "Yes! You will receive a digital 'Certificate of Completion.'",
      },
      {
        q: "In which language will the course be taught?",
        a: "The course is taught in Hindi with English subtitles.",
      },
      {
        q: "Which currency will I be charged in?",
        a: "Users from India are charged in INR. If you are paying from outside India, you will be charged in USD or EUR.",
      },
    ],
  },
  {
    slug: "time-management",
    category: "PRODUCTIVITY",
    title: "Master Time Management: The Ultimate Guide",
    subtitle: "How to Do a Million Things All at Once",
    description:
      "Take your productivity to the next level while maximizing your happiness and life satisfaction. Fully updated from ground up with new worksheets and now available in Hindi with English subtitles, this course teaches you how to effectively plan your day, track your time, achieve your goals, and live your dream life. Start the transformation today.",
    cardThumb: "/assets/academy/66ed548bdfba72ccface32aa_409f449293.webp",
    heroImage: "/assets/academy/66ed548bdfba72ccface32aa_409f449293.webp",
    trailerYtId: "VPObHJ3vR3U",
    trailerLabel: "Watch Trailer",
    stats: ["2.5 Hours of video content", "4 Modules + 4 Worksheets", "Hindi with English Subtitles"],
    ratingText: "4.8+ (600+ Ratings)",
    learnersText: "10,000+ Happy Learners",
    homeBullets: [
      "Practical tips to manage your time and boost productivity",
      "Assignments & 4 downloadable worksheets to help you practice",
      "Balance your life and spend time on the things you love.",
    ],
    ctaLabel: "Join Now",
    painPoints: [
      "Feeling Overwhelmed with Work?",
      "Struggling to Focus?",
      "Unhappy with Your Life?",
      "Suffering from Procrastination?",
      "Not Achieving Your Goals?",
    ],
    highlightsTitle: "Many Problems. One Solution.",
    highlightsSubtitle: "Let me show you how to fully take control of your life.",
    highlights: [
      {
        title: "What is this Course?",
        body: "This is a groundbreaking time management and productivity course that will transform the way you work and live. I will teach you my personal secrets and the practical, step-by-step techniques that I use to achieve exponential productivity.",
        image: "/assets/academy/66f11763c40f09b12c6ef52b_055b7a63f6.png",
      },
      {
        title: "What Will You Learn?",
        body: "You will learn how to live every single day of your life to your true potential. This is not a philosophical or a 'spiritual' course, but rather a hands-on approach to help achieve your goals.",
        image: "/assets/academy/66f118777597662dabdd9a97_53485d3b37.png",
      },
      {
        title: "Never Burnout Ever Again!",
        body: "I will teach you to organise yourself and truly maximize your productivity without the toxic hustle culture advice. So don't worry, you won't be told to wake up at 5am or work 12 hours a day here :)",
        image: "/assets/academy/66f118981882005b68407370_1acf453ba1.png",
      },
    ],
    chapters: [
      {
        label: "Module 1",
        title: "Building Your Dream Life",
        lessons: [
          { title: "Introduction To The Course", duration: "03:53" },
          { title: "What Makes You Happy?", duration: "18:19" },
          { title: "Balancing Your Life", duration: "08:02" },
          { title: "The Ultimate Dream", duration: "11:03" },
          { title: "Goal Creation", duration: "05:00" },
          { title: "Homework", duration: "02:14" },
          { title: "Worksheet (1 Of 4)", duration: "9 pgs" },
        ],
      },
      {
        label: "Module 2",
        title: "The Illusion of Time",
        lessons: [
          { title: "The 24 Hours That Define You", duration: "12:04" },
          { title: "Saving Time Vs Wasting Time", duration: "05:32" },
          { title: "Don't Swim Against The Flow", duration: "06:25" },
          { title: "Homework", duration: "01:57" },
          { title: "Worksheet (2 Of 4)", duration: "6 pgs" },
        ],
      },
      {
        label: "Module 3",
        title: "Maximizing Your Productivity",
        lessons: [
          { title: "Maximizing Output With Minimal Effort", duration: "00:44" },
          { title: "Why You Always Need A Deadline!", duration: "05:39" },
          { title: "The Secret To 10x Productivity", duration: "01:22" },
          { title: "Rule Of The One", duration: "11:25" },
          { title: "Balancing Your Pillars", duration: "05:16" },
          { title: "The Hidden Power In Your Environment", duration: "02:51" },
          { title: "Homework", duration: "03:06" },
          { title: "Worksheet (3 Of 4)", duration: "1 pg" },
        ],
      },
      {
        label: "Module 4",
        title: "Stopping Procrastination Forever",
        lessons: [
          { title: "The Social Media Monster", duration: "07:59" },
          { title: "Throw Away Your TV", duration: "07:55" },
          { title: "The Golden Currency Of Attention", duration: "04:49" },
          { title: "Just Do It!", duration: "04:10" },
          { title: "Learn To Be Bored", duration: "04:22" },
          { title: "Living An Intentional Life", duration: "02:37" },
          { title: "Any Questions?", duration: "01:31" },
          { title: "Worksheet (4 Of 4)", duration: "1 pg" },
        ],
      },
    ],
    whatsIncluded: [
      "Easy payment method",
      "Lifetime Access of the Course",
      "Learn Anytime, Anywhere",
      "Guaranteed Best Pricing from the Market",
      "24/7 Instant Email Support",
      "4 Downloadable Action Worksheets",
      "Signed Certificate of Completion",
    ],
    videoReviews: [],
    trailers: [ACADEMY_COURSE_TRAILERS[1]],
    reviews: [
      {
        name: "Hardeep S.",
        quote:
          "So the course is just as great as Dhruv Rathee himself, I like the way he explains things by showing his own life experiences and yeah that will help me a lot for sure, mainly the day 3 and 4 part will help me beat procrastination.",
      },
      {
        name: "Krishnapreet S",
        quote:
          "Course is short, simple and to the point. Although I knew some of these things I never used or applied them. Now, after taking this course, I truly agree that it is the way I want to live my life going forward. Thank you so much!",
      },
      {
        name: "Prithu H.",
        quote:
          "The entire course was so well-structured. A much needed break from the toxic productivity culture. The work-life balance and the pillars of happiness Dhruv talked about was wonderful. Video production quality was up to the mark. Kudos to Dhruv!",
      },
      {
        name: "Bushra Khan R.",
        quote:
          "The nine pillars of happiness mentioned in the first module, I really liked! This course truly helped me because I am a housewife and I have 2 kids and all day I planned my work and did it fast. Thanks a lot.",
      },
      {
        name: "Keyur Kumbhare",
        quote:
          "This course proved to be a game changer and helped me a lot in killing my habit of procrastination. Really enjoyed the whole vibe of the course and how Dhruv kept it short and simple without missing anything.",
      },
      {
        name: "Jed L.",
        quote:
          "I must say this was a life-changing course for me. Understanding the things which TRULY make me happy helped me identify the tasks that I should be focusing on for achieving long-term happiness.",
      },
    ],
    certificateTitle: "Become the Master of Your Time",
    certificateNote:
      "Students who complete the course curriculum are awarded with a signed certificate from Dhruv Rathee.",
    faqs: [
      {
        q: "Will Dhruv Rathee teach the class himself?",
        a: "Yes, this course is made up of pre-recorded video lessons by Dhruv Rathee.",
      },
      {
        q: "In which language will the course be taught?",
        a: "There are two versions of the course. One is in English and the other is in Hindi with English subtitles.",
      },
      {
        q: "Will I have access to the video recording once the course is over?",
        a: "Yes! You have lifetime access to everything in this course – including the video lessons, resources and access to your discussions.",
      },
      {
        q: "Will it really change my life?",
        a: "If you complete all the homework exercises given in the course, I truly believe that you will notice a significant transformation in your way of life and work.",
      },
    ],
  },
  {
    slug: "aimasterclass",
    category: "LIVE WORKSHOP",
    badge: "LIVE · SUN 27 DEC · 6:00 PM IST · IN HINDI",
    title: "The AI Masterclass, live with Dhruv Rathee",
    subtitle: "In just 3 hours, learn to use AI better than 99% of people.",
    description:
      "In just 3 hours, learn to use AI better than 99% of people. Live with Dhruv Rathee, in Hindi. Recording + bonus PDFs + certificate included.",
    cardThumb: "/assets/academy/6b040143e3f8e1f96116ab79_35e078c842.webp",
    heroImage: "/assets/academy/6b040143e3f8e1f96116ab79_35e078c842.webp",
    stats: ["2 lakh+ students till date", "92% satisfaction rate", "30+ AI tools shown live"],
    ratingText: "92% Satisfaction (11,900+ ratings)",
    learnersText: "2 lakh+ students till date",
    homeBullets: [
      "Build and publish a real website live — without code.",
      "Make songs, lip-synced AI videos, decks, and realistic images.",
      "Includes full recording, 23-page AI Tools Directory, Prompt Cheat Sheet & Certificate (₹499).",
    ],
    ctaLabel: "Book my seat — ₹499",
    beforeAfter: {
      before: [
        "Three hours on a presentation that could take four minutes",
        "Paying someone for a poster, a website, a voiceover",
        "Wondering how far behind you already are, and not asking anyone",
      ],
      after: [
        "Slides, posters, songs and videos you made yourself",
        "A website of your own, live on the internet, built without code",
        "30+ tools, and you know which one to open for which job",
      ],
    },
    highlightsTitle: "Six Extraordinary Skills",
    highlightsSubtitle: "That you will learn in just 3 hours.",
    highlights: [
      {
        title: "01 — Build a real website, live",
        body: "Describe it in plain Hindi and watch it get built. Then publish it and open it on your phone before the section ends. It is Dhruv's favourite part, and the longest one in the class.",
        image: "/assets/academy/6b040143d4ac03eaf26057a9_00d77c312a.webp",
      },
      {
        title: "02 — Make a full song from one line",
        body: "Type one sentence and get a complete Hindi song back. Then take any lyrics you like and turn them into a different genre, live in the class.",
        image: "/assets/academy/6b040143b6fdded88f5debea_47770670df.webp",
      },
      {
        title: "03 — Make a photo talk, in your voice",
        body: "Turn your own still photo into a moving clip, give it your cloned voice with matching lip movement, then dub the whole thing into English in one click.",
        image: "/assets/academy/6b040143077c13c0ce276bbc_41a5877c58.webp",
      },
      {
        title: "04 — Turn one sentence into a deck",
        body: "Get a full presentation built and designed while you watch. You will also turn messy notes into clean charts, and any PDF or textbook into a podcast.",
        image: "/assets/academy/6b04014318f53bae7e99ea2f_fb912cbb68.webp",
      },
      {
        title: "05 — Create images that look real",
        body: "A simple framework that makes AI pictures look like real photos. Edit photos just by describing the change, put correct Hindi text inside images, and restore old family photos.",
        image: "/assets/academy/6b040143f5e493b0f8c5b35a_386ababe34.webp",
      },
      {
        title: "06 — Set AI up so it knows you",
        body: "Two simple frameworks. One turns any question into an expert answer. The other teaches AI about you, so you don't have to repeat yourself every time.",
        image: "/assets/academy/6b0409f717e7383e828022b8_b7e9e5c9be.webp",
      },
    ],
    valueStack: [
      {
        item: "The live class itself",
        desc: "See every tool used on a real task, in Hindi, and try it on your own screen at the same time.",
        value: "₹2,999",
      },
      {
        item: "Full session recording",
        desc: "Rewatch it any time, even if you miss the live class.",
        value: "₹1,999",
        bonus: true,
      },
      {
        item: "The AI Tools Directory",
        desc: "23 pages on which tools are free, how far each free plan goes, and which few are worth paying for.",
        value: "₹1,499",
        bonus: true,
      },
      {
        item: "The Prompt Cheat Sheet",
        desc: "Three fill-in templates you paste and edit, so writing a good prompt takes seconds.",
        value: "₹1,499",
        bonus: true,
      },
      {
        item: "Certificate of completion",
        desc: "Add it to your CV and LinkedIn.",
        value: "₹499",
        bonus: true,
      },
    ],
    totalValue: "₹8,495",
    payPrice: "₹499",
    registerIf: [
      "You keep meaning to learn AI and keep putting it off",
      "You are a student who wants to do better in projects, applications and research",
      "Writing, slides, reports or design take up most of your work week",
      "You have used ChatGPT a few times but feel you are missing most of it",
      "You want it taught in Hindi, slowly, with everything shown on screen",
    ],
    skipIf: [
      "You already build with AI every day and want deep technical training",
      "You want a certificate for your CV and nothing else",
      "You are hoping to make money from AI without spending a single evening learning it",
      "You are not willing to open your own laptop and try things as they are shown",
    ],
    runSheet: [
      {
        time: "00:00",
        title: "Prompting the right way",
        desc: "Where AI stands today, then two frameworks you will use every day. One turns a simple question into an expert answer. The other teaches AI who you are.",
      },
      {
        time: "00:35",
        title: "Getting your work done",
        desc: "A full presentation from one sentence, messy notes turned into clean charts, and your own textbook or PDF turned into a podcast.",
      },
      {
        time: "01:00",
        title: "Building without code",
        desc: "Dhruv's favourite part, and the longest. Build and publish a real website live, and open it on your phone. Then apps, custom domains and payments.",
      },
      {
        time: "01:40",
        title: "Break, 15 minutes",
        desc: "Grab some chai. The creative half starts next.",
      },
      {
        time: "01:55",
        title: "Images that look real",
        desc: "The image framework, editing photos by describing the change, Hindi text inside images, restoring old family photos, and how to spot a fake.",
      },
      {
        time: "02:20",
        title: "Songs and voice",
        desc: "A full Hindi song from one line, any lyrics turned into a new genre, and your own voice cloned in Hindi and English.",
      },
      {
        time: "02:35",
        title: "Video and your own AI film",
        desc: "Turn a photo into a moving clip, add lip sync, dub it into English, and see how a short AI film is made, shot by shot.",
      },
      {
        time: "03:00",
        title: "Live Q&A",
        desc: "Your questions, answered live: tools, careers or your own work.",
      },
    ],
    chapters: [],
    whatsIncluded: [
      "Live 3-hour Hindi session with Dhruv Rathee",
      "Full session recording",
      "23-page AI Tools Directory PDF",
      "Prompt Cheat Sheet templates",
      "Certificate of completion",
    ],
    videoReviews: [],
    reviews: [
      {
        name: "Ravi J.",
        role: "NEET aspirant",
        quote:
          "As a NEET aspirant, this course is very useful for me. For my daily life this course is also beneficial for me. My father is a business man, cuz of this course I help my father in business.",
      },
      {
        name: "Shweta Y.",
        role: "22, pharmacy student",
        quote:
          "Image to videos generation....mujhe bhut achha laga ..bhut kuch sikhne ko mila ..mai bachelor pharmacy ki student hu ..thank u so much dhruv rathee sir.",
      },
      {
        name: "Yasmin K.",
        role: "63, retired",
        quote:
          "It was a wonderful AI Masterclass with very useful information for a person of my age group. I have started my youtube channel after I retired and this AI Class was very helpful.",
      },
      {
        name: "Neetu B.",
        role: "32, homemaker",
        quote:
          "I will start using AI to create videos and audio immediately, especially to create better and more creative videos for my content. Everything was perfect. The content and pace were excellent.",
      },
      {
        name: "Shivshankar K.",
        role: "20, student",
        quote:
          "Using AI to build websites and writing effective prompts. I will start using these skills immediately to create landing pages and optimize my work.",
      },
      {
        name: "Monisha M.",
        role: "41, teacher",
        quote:
          "I want to make my website after this class — I will definitely make my website by using this knowledge.",
      },
    ],
    faqs: [
      {
        q: "I am not technical at all. Will I keep up?",
        a: "Yes. This class is made for you. You don't install anything or write any code. If you can use WhatsApp and a browser, you can follow every step.",
      },
      {
        q: "Can I watch the class on my phone?",
        a: "Yes. It opens in your phone's browser, and nothing needs to be installed. The recording plays on your phone as well.",
      },
      {
        q: "What language is it in?",
        a: "Hindi. Tool names and menus are in English, but everything is explained in Hindi. The PDFs are in English so you can copy and paste prompts directly.",
      },
      {
        q: "I might not be free on Sunday evening. Should I still register?",
        a: "Yes. Everyone gets the full recording, so you can watch it whenever it suits you.",
      },
      {
        q: "Do I need to pay for AI subscriptions to follow along?",
        a: "No. Most tools in the class have a free version, and the Tools Directory lists which ones you can use for free and up to what limit.",
      },
      {
        q: "I have taken a previous AI Masterclass. Is this the same?",
        a: "No. This is AI Masterclass 4.0, so if you attended an earlier version like 2.0 or 3.0, it will be a completely new class for you.",
      },
    ],
  },
  {
    slug: "aibootcamp",
    category: "LIVE BOOTCAMP",
    badge: "COMING SOON · ONLINE · HINGLISH",
    title: "Making Apps & Games with AI",
    subtitle: "Live Bootcamp by Dhruv Rathee",
    description:
      "Learn to build apps, websites and games with AI. In this 3.5-hour bootcamp, you'll build along live with Dhruv Rathee and an IIT Bombay alumni. This is the most valuable upskilling you can get in today's time, especially as a person from a non-technical background.",
    cardThumb: "/assets/academy/6a3e825a46e7aa5225c9687b_240a39ad6c.jpg",
    heroImage: "/assets/academy/6a3e725846e7aa5225be7d7c_e5bd1e3a77.avif",
    stats: ["3.5-Hour Live Bootcamp", "Online · Hinglish", "FREE Starter AI Credits Included"],
    ratingText: "Verified Builder Badge Included",
    learnersText: "Live with Dhruv Rathee + IIT Bombay Alumni",
    homeBullets: [
      "Build an Animated Portfolio Website with an AI chatbot.",
      "Build Two Playable Games & an AI Productivity App live.",
      "Master VS Code, Python, Mesh API, Lovable, and Cursor.",
    ],
    ctaLabel: "Join Waitlist!",
    highlightsTitle: "What you will build",
    highlightsSubtitle: "Three real projects. Three different tools. One bootcamp.",
    highlights: [
      {
        title: "Animated Portfolio Website",
        body: "Create your own animated website powered by an AI chatbot. Your app answers career questions in real time.",
        image: "/assets/academy/6a3e825a46e7aa5225c9687b_240a39ad6c.jpg",
      },
      {
        title: "Two Simple Games",
        body: "Build two games of different difficulty levels from scratch. Learn core logic, graphics, and interactivity, then ship something playable.",
        image: "/assets/academy/6a3e825bd9aa7109b75d6ee1_02600464b5.jpg",
      },
      {
        title: "AI Productivity App",
        body: "A productivity extension that summarizes pages, answers questions, and adapts to any use case with AI.",
        image: "/assets/academy/6a3e825a28825f59d4dd7012_58dd45e11a.jpg",
      },
    ],
    techStack: [
      { name: "VS Code", desc: "You'll learn the basics of VS Code for writing, debugging, and shipping code fast." },
      { name: "Python", desc: "You'll learn the basics of Python, the language behind most AI and automation." },
      { name: "Mesh API", desc: "You'll learn the basics of Mesh API for integrating AI into apps and websites." },
      { name: "Lovable", desc: "You'll learn the basics of Lovable for building and shipping web apps with AI." },
      { name: "Cursor", desc: "You'll learn the basics of Cursor, the AI editor that writes code with you." },
    ],
    chapters: [],
    whatsIncluded: [
      "Think like a builder — turn any idea into a shippable AI product",
      "Ship a real app, website, and game live on the call",
      "Go from idea to live in minutes",
      "Get FREE starter AI credits (GPT, Claude, Gemini & Llama)",
      "Earn a verified builder badge tied to your shipped project",
      "Full session recording to rewatch anytime",
    ],
    videoReviews: [],
    reviews: ACADEMY_HOME_REVIEWS.slice(0, 6),
    faqs: [
      {
        q: "Will Dhruv teach the bootcamp himself?",
        a: "Yes. The live kickoff and the Q&A will be led by Dhruv directly.",
      },
      {
        q: "Will I get a recording?",
        a: "Yes, you get the recording of the live sessions so you can rewatch anytime.",
      },
      {
        q: "Do I need to know how to code?",
        a: "Some basics help, but every track starts from scratch and you build along live. If you can follow step-by-step, you can ship.",
      },
      {
        q: "What tools will I be using?",
        a: "You'll work with leading AI models like GPT, Claude, Gemini and Llama, plus Mesh API, Lovable, VS Code, Cursor and Python. Starter credits are included.",
      },
      {
        q: "Will I get a certificate or badge?",
        a: "You'll earn a verified builder badge, a credential tied to the project you actually ship, not just a certificate of attendance.",
      },
    ],
  },
];

export const ACADEMY_GUIDES: AcademyGuide[] = [
  {
    slug: "100-careers-ebook",
    badge: "FREE E-BOOK",
    title: "100 Careers Nobody Told You About",
    subtitle: "A free visual guide to 100 real careers you were never told about, organized by personality type.",
    description:
      "Each one includes what the job is, how to explore it this week, and what it costs to start.",
    coverImage: "/assets/academy/69e9d6d0c7601023db89a982_f496f9308e.webp",
    stats: ["21 Pages", "100 Careers", "Language: English"],
    ctaLabel: "Download Now",
  },
  {
    slug: "to-hell-with-that-job",
    badge: "E-BOOK + AUDIOBOOK",
    title: "To Hell With That Job!",
    subtitle: "Discover your passion and turn it into your profession.",
    description:
      "Are you stuck in a toxic job, with long work hours, uninspiring work and lots of stress? Or are you jobless and trying hard to enter such a toxic job? This ebook will guide you to discover your passion and turn it into your profession.",
    coverImage: "/assets/academy/69369ee265ae85fc2da2087a_45bb510b46.png",
    stats: ["430 Pages", "7 Hours Audio", "Hindi and English (both)"],
    ctaLabel: "Buy Now",
    checklistTitle: "We Know It's Not Easy",
    checklist: [
      "There is societal pressure and your internal fears",
      "You have to pay EMI on your flat and car loan",
      "You don't know what your passion is",
      "You are used to taking instructions",
      "You have never started any enterprise on your own",
      "How will you sustain yourself?",
    ],
    highlightsTitle: "What's Included",
    highlights: [
      {
        title: "eBook in English",
        body: "430 pages of actionable insights to discover your passion and build a life you love.",
      },
      {
        title: "eBook in Hindi",
        body: "430 pages in Hindi — we've got you covered if you prefer reading in Hindi.",
      },
      {
        title: "Audiobook in Hindi",
        body: "7 hours of audio to transform your commute into a career-changing journey.",
      },
    ],
    authorNote:
      "Vijeta Dahiya quit three jobs and turned his passion into his profession. His unique insights are now summed up in this ebook.",
  },
  {
    slug: "beyond-parenting",
    badge: "THE COMPLETE HANDBOOK",
    title: "Beyond Strict Parenting",
    subtitle: "A Practical Guide for Parents and Adult Children",
    description:
      "The ultimate roadmap to authoritative parenting — learn how to set healthy boundaries, build trust, and encourage independence while raising confident, resilient children. Combining research-backed insights with practical advice, this guide helps break unhealthy cycles and build stronger family relationships.",
    coverImage: "/assets/academy/6a32f5893c7150c6d3e1f46b_5f18eec4e9.avif",
    stats: ["58 Pages", "30+ Practical Exercises", "English & Hindi"],
    ctaLabel: "Download Now",
    checklistTitle: "Be Honest — Does any of this sound like you?",
    checklist: [
      "You rehearse what you'll say before you call your parents.",
      "Your body tenses the moment a parent's name shows up on your phone.",
      "You've never made one big life decision fully on your own terms.",
      "When something good happens, you feel relief before you feel happy.",
    ],
    highlightsTitle: "What's Inside — Everything Parents and Children Should Know",
    highlights: [
      {
        title: "Understand Where You Stand",
        body: "Discover how strict parenting may still be affecting your confidence, decisions, relationships, and sense of self.",
      },
      {
        title: "Have the Conversations You Keep Avoiding",
        body: "Practical framework for talking to your parents about career, money, marriage, boundaries, and 'log kya kahenge'.",
      },
      {
        title: "Heal Yourself",
        body: "Guided exercises and reflection prompts to work through guilt, fear, people-pleasing, and perfectionism.",
      },
      {
        title: "Understand Your Parents",
        body: "Why they turned out the way they did: their circumstances, their society, and what they went through themselves.",
      },
      {
        title: "Learn Authoritative Parenting",
        body: "Four principles, the habits worth changing, and what to say when you get it wrong, so your child grows up feeling safe.",
      },
      {
        title: "Build a New Future",
        body: "Create healthier habits, stronger boundaries, and a clearer vision for the family relationships you want moving forward.",
      },
    ],
    audience: [
      {
        label: "THE ADULT CHILD",
        title: "If you grew up with strict parenting.",
        body: "The strictness still shows up in how you make decisions, how you talk to your parents, and how much of yourself you hide from them.",
      },
      {
        label: "THE PARENT",
        title: "If you're raising kids now.",
        body: "You want to raise a child who feels secure, grows up to be confident and actually talks to you.",
      },
    ],
    quote: {
      text: "The next generation of Indians will grow up to be more confident, more empathetic, and more loving towards their family if they have the right guidance.",
      author: "Dhruv Rathee",
    },
  },
  {
    slug: "ebooks",
    badge: "E-BOOK",
    title: "The Power of Universe",
    subtitle: "Commentary by Dhruv Rathee · Written by Vijeta Dahiya",
    description:
      "Does the Law of attraction actually work? Is it possible to harness the power of universe to achieve your dreams? What is the secret behind auras and other such mysteries? Read 'The Power of Universe' by Vijeta Dahiya and find out.",
    coverImage: "/assets/academy/6634b3b8bd31e9e068535024_c997d12f44.png",
    stats: ["77 Pages", "1.5 hours of reading", "Hindi and English (both)"],
    ctaLabel: "Buy Now",
  },
  {
    slug: "flood-survival-guide",
    badge: "FREE PUBLIC SAFETY PDF",
    title: "Flood Survival Guide",
    subtitle: "Compiled from official NDMA, IMD, NDRF, NCDC and WHO guidance",
    description:
      "What to do before, during and after the flood — compiled from official NDMA, IMD, NDRF, NCDC and WHO guidance. Free to download and share in Hindi and English.",
    coverImage: "/assets/academy/6634b3b8bd31e9e068535024_26a6e7a250.png",
    stats: ["NDMA / IMD / NDRF / WHO", "Free Public Guide", "Hindi & English PDFs"],
    ctaLabel: "Download Hindi PDF",
    secondaryCtaLabel: "Download English PDF",
  },
  {
    slug: "the-fabric-scorecard",
    badge: "INDIA · 2026 · NO EMAIL REQUIRED",
    title: "The Fabric Scorecard",
    subtitle: "Everything you need to judge fabric quality in seconds.",
    description:
      "Everything you need to judge fabric quality in seconds — grab the full PDF below. No email, no waiting.",
    coverImage: "/assets/academy/6a7d79f41df0409ef2d8e17a_246bbcecf9.avif",
    secondaryImage: "/assets/academy/6a7d944371398ce7fc595455_a5b78b6530.avif",
    stats: ["Instant PDF", "No Email Required", "English & Hindi"],
    ctaLabel: "Download English PDF",
    secondaryCtaLabel: "Download Hindi PDF",
  },
];
