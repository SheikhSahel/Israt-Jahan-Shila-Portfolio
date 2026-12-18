export const BEHANCE_PROFILE_URL = "https://www.behance.net/ishatjahanshila/";

export type Locale = "bn" | "en";
export type ProjectCategory = "3D Visual Design" | "Graphic Design" | "Fashion Design";

export const behanceProjects: Array<{
  slug: string;
  title: string;
  category: ProjectCategory;
  url: string;
  image: string;
}> = [
  {
    slug: "if-we-were-villains-book-cover",
    title: "If We Were Villains Book Cover",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192277149/If-We-Were-Villains-Book-Cover",
    image: "/images/portfolio/if-we-were-villains-book-cover.jpg",
  },
  {
    slug: "aesthetic-3d-background",
    title: "Aesthetic 3D background",
    category: "3D Visual Design",
    url: "https://www.behance.net/gallery/192281627/Aesthetic-3D-background",
    image: "/images/portfolio/aesthetic-3d-background.jpg",
  },
  {
    slug: "aesthetic-magazine-design",
    title: "Aesthetic Magazine Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/191996999/Aesthetic-Magazine-Design",
    image: "/images/portfolio/aesthetic-magazine-design.jpg",
  },
  {
    slug: "coquette-logo-design",
    title: "Coquette Logo Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192463327/Coquette-Logo-Design",
    image: "/images/portfolio/coquette-logo-design.jpg",
  },
  {
    slug: "modern-web-template",
    title: "Modern Web Template",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/191997311/Modern-Web-Template",
    image: "/images/portfolio/modern-web-template.jpg",
  },
  {
    slug: "aesthetic-vertical-business-card-design",
    title: "Aesthetic Vertical Business Card Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/191992151/Aesthetic-Vertical-Business-Card-Design",
    image: "/images/portfolio/aesthetic-vertical-business-card-design.jpg",
  },
  {
    slug: "aesthetic-landscape-design",
    title: "Aesthetic Landscape Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192275007/Aesthetic-Landscape-Design",
    image: "/images/portfolio/aesthetic-landscape-design.jpg",
  },
  {
    slug: "social-media-banner",
    title: "Social Media Banner",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192284103/Social-Media-Banner",
    image: "/images/portfolio/social-media-banner.jpg",
  },
  {
    slug: "certificate-design",
    title: "Certificate Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192276291/Certificate-Design",
    image: "/images/portfolio/certificate-design.jpg",
  },
  {
    slug: "the-black-hole-t-shirt-design",
    title: "The Black Hole T-Shirt Design",
    category: "Fashion Design",
    url: "https://www.behance.net/gallery/191994369/The-Black-Hole-T-Shirt-Design",
    image: "/images/portfolio/the-black-hole-t-shirt-design.jpg",
  },
  {
    slug: "label-design",
    title: "Label Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/192282123/Label-Design",
    image: "/images/portfolio/label-design.jpg",
  },
  {
    slug: "trendy-invoice-design",
    title: "Trendy Invoice Design",
    category: "Graphic Design",
    url: "https://www.behance.net/gallery/191994887/Trendy-Invoice-Design",
    image: "/images/portfolio/trendy-invoice-design.jpg",
  },
];

export const caseStudies = [
  {
    slug: "if-we-were-villains-book-cover",
    title: "If We Were Villains Book Cover",
    category: "Graphic Design",
    image: "/images/case-studies/if-we-were-villains-book-cover.jpg",
    imageWidth: 1400,
    imageHeight: 1400,
    url: "https://www.behance.net/gallery/192277149/If-We-Were-Villains-Book-Cover",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    slug: "aesthetic-3d-background",
    title: "Aesthetic 3D background",
    category: "3D Visual Design",
    image: "/images/case-studies/aesthetic-3d-background.jpg",
    imageWidth: 736,
    imageHeight: 1290,
    url: "https://www.behance.net/gallery/192281627/Aesthetic-3D-background",
    tools: ["Adobe Illustrator"],
  },
  {
    slug: "aesthetic-magazine-design",
    title: "Aesthetic Magazine Design",
    category: "Graphic Design",
    image: "/images/case-studies/aesthetic-magazine-design.jpg",
    imageWidth: 1400,
    imageHeight: 900,
    url: "https://www.behance.net/gallery/191996999/Aesthetic-Magazine-Design",
    tools: ["Adobe InDesign", "Adobe Photoshop"],
  },
  {
    slug: "the-black-hole-t-shirt-design",
    title: "The Black Hole T-Shirt Design",
    category: "Fashion Design",
    image: "/images/case-studies/the-black-hole-t-shirt-design.jpg",
    imageWidth: 1400,
    imageHeight: 1400,
    url: "https://www.behance.net/gallery/191994369/The-Black-Hole-T-Shirt-Design",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
  },
] as const;

export const siteContent = {
  bn: {
    brand: "ইসরাত জাহান শিলা",
    ui: {
      navigationLabel: "প্রধান নেভিগেশন",
      skipToContent: "মূল বিষয়বস্তুতে যান",
      switchToEnglish: "ইংরেজিতে দেখুন",
      switchToBangla: "বাংলায় দেখুন",
      switchToLight: "হালকা থিম চালু করুন",
      switchToDark: "গাঢ় থিম চালু করুন",
      openMenu: "মেনু খুলুন",
      closeMenu: "মেনু বন্ধ করুন",
      backToTop: "উপরে যান",
      location: "ঢাকা, বাংলাদেশ",
      homeBreadcrumb: "হোম",
      breadcrumbLabel: "ব্রেডক্রাম্ব",
      crestAria: "IJS সৃজনশীল মনোগ্রাম",
      crestEstablished: "ঢাকায় প্রতিষ্ঠিত",
      crestPractice: "সৃজনশীল চর্চা",
      crestDisciplines: ["ফ্যাশন", "গ্রাফিক", "মোশন"],
      heroSignature: "ঢাকা, বাংলাদেশ · ডিজাইনার ও শিক্ষার্থী",
      highlightsLabel: "মূল অর্জন",
      storyLabel: "গল্প",
      storyLocation: "শ্যামপুর, ঢাকা",
      storyArtLabel: "শিকড় থেকে সম্ভাবনা",
      disciplinesEyebrow: "নকশার ভাষা",
      milestonesLabel: "মাইলফলক",
      milestonesIntro: "প্রতিটি নতুন শুরুই ছিল নিজের ওপর আস্থার আরেকটি প্রকাশ।",
      collectionLabel: "কিউরেটেড সংগ্রহ",
      filterProjects: "কাজ ফিল্টার করুন",
      previewProject: "প্রকল্পের বিস্তারিত দেখুন",
      learningMap: "শেখার মানচিত্র",
      openForConnections: "পেশাগতভাবে উপলব্ধ",
    },
    nav: [
      { href: "/", label: "হোম" },
      { href: "/about", label: "পরিচিতি" },
      { href: "/journey", label: "জীবন ও শিক্ষাযাত্রা" },
      { href: "/work", label: "সৃজনশীল কাজ" },
      { href: "/credentials", label: "অর্জন ও যোগাযোগ" },
    ],
    footer: "সৃজনশীলতা, অধ্যবসায় ও পরিবারের প্রতি ভালোবাসায় গড়া এক যাত্রা।",
    notFound: {
      eyebrow: "৪০৪ · পৃষ্ঠা পাওয়া যায়নি",
      title: "এই পথটি খুঁজে পাওয়া গেল না।",
      description: "লিংকটি হয়তো বদলে গেছে বা পৃষ্ঠাটি আর নেই। হোমে ফিরে যান, অথবা সৃজনশীল কাজগুলো ঘুরে দেখুন।",
      home: "হোমে ফিরে যান",
      work: "সৃজনশীল কাজ দেখুন",
    },
    home: {
      eyebrow: "ফ্যাশন, গ্রাফিক্স ও থ্রিডি মোশন ডিজাইনার",
      title: "ঐতিহ্যের বুননে, ভবিষ্যতের নকশা।",
      intro:
        "আমি ইসরাত জাহান শিলা—ঢাকার একজন ফ্যাশন, গ্রাফিক ও থ্রিডি মোশন ডিজাইনার। সৃজনশীলতার প্রতি ভালোবাসা, আজীবন শেখার মানসিকতা এবং পরিবারের প্রতি গভীর যত্ন—এই তিনেই আমার পরিচয়।",
      ctaWork: "সৃজনশীল কাজ দেখুন",
      ctaJourney: "জীবন ও শিক্ষাযাত্রা",
      crestLabel: "নিজস্বতা · নকশা · সম্ভাবনা",
      highlights: [
        { value: "BSc & MSc", label: "ফ্যাশন ডিজাইন · NID" },
        { value: "A+ Grade", label: "গ্রাফিক ও থ্রিডি মোশন" },
        { value: "৩টি", label: "সৃজনশীল শাখা" },
        { value: "৪টি দেশ", label: "সংস্কৃতি ও আধ্যাত্মিক যাত্রা" },
      ],
      exploreEyebrow: "এক নজরে",
      exploreTitle: "আমার গল্পের বিভিন্ন অধ্যায়",
      explore: [
        { href: "/about", title: "পরিচিতি", text: "আমার গল্প, মূল্যবোধ ও সৃজনভাবনা" },
        { href: "/journey", title: "জীবন ও শিক্ষাযাত্রা", text: "ফিরে আসা, শেখা এবং এগিয়ে চলা" },
        { href: "/work", title: "সৃজনশীল কাজ", text: "ফ্যাশন থেকে ডিজিটাল শিল্পের জগৎ" },
        { href: "/credentials", title: "অর্জন ও যোগাযোগ", text: "শিক্ষা, সনদ এবং পেশাগত সংযোগ" },
      ],
    },
    about: {
      breadcrumb: "পরিচিতি",
      eyebrow: "আমার গল্প",
      title: "সৃজনশীলতার শিকড়, যত্নে গড়া জীবন।",
      intro:
        "শ্যামপুর, ঢাকায় আমার বেড়ে ওঠা। জীবনের নানা দায়িত্বের পাশাপাশি শেখা ও সৃষ্টির আকাঙ্ক্ষা আমাকে বারবার নতুন পথে এনেছে। পরিবার আমার জীবনের কেন্দ্র; নকশা আমার ভাবনাকে প্রকাশের ভাষা।",
      storyTitle: "যে মূল্যবোধে আমার পথচলা",
      storyText:
        "একজন নিবেদিত গৃহিণী ও পরিবারের মাতৃস্বরূপ হিসেবে প্রতিদিনের যত্ন, ধৈর্য ও সৌন্দর্যকে আমি কাছ থেকে দেখি। পোশাকের ঐতিহ্যবাহী নান্দনিকতা আর আধুনিক ডিজিটাল থ্রিডি মোশনের মিলনে খুঁজি নতুন গল্প বলার উপায়।",
      values: ["পরিবার ও যত্ন", "আজীবন শিক্ষা", "ঐতিহ্য ও নতুনত্ব"],
      disciplinesTitle: "তিনটি সৃজনশীল ভাষা",
      disciplines: [
        {
          title: "ফ্যাশন ডিজাইন",
          english: "Fashion Design & Couture",
          text: 'পোশাকের ধারণা, কাপড়ের বুনন ও ব্যবহারিক সৌন্দর্য নিয়ে কাজ। নিজের বুটিক "Fashion Tomorrow" প্রতিষ্ঠার মাধ্যমে নকশা ও উদ্যোক্তা জীবনের অভিজ্ঞতা অর্জন।',
          tags: ["পোশাকের ধারণা", "টেক্সটাইল", "কুট্যুর"],
        },
        {
          title: "গ্রাফিক ডিজাইন",
          english: "Graphic Design",
          text: "ব্র্যান্ড পরিচিতি, ভিজ্যুয়াল কম্পোজিশন, টাইপোগ্রাফি এবং ডিজিটাল প্রিন্ট ও সম্পাদকীয় বিন্যাসে স্বচ্ছ ও অর্থবহ যোগাযোগ।",
          tags: ["ব্র্যান্ডিং", "টাইপোগ্রাফি", "সম্পাদকীয়"],
        },
        {
          title: "থ্রিডি মোশন ডিজাইন",
          english: "3D Motion Design",
          text: "ত্রিমাত্রিক মডেল, স্থানিক আলো, কাইনেটিক টাইপোগ্রাফি ও অ্যানিমেশনের মাধ্যমে গতিশীল ভিজ্যুয়াল গল্প তৈরি।",
          tags: ["মডেলিং", "আলো", "অ্যানিমেশন"],
        },
      ],
    },
    journey: {
      breadcrumb: "জীবন ও শিক্ষাযাত্রা",
      eyebrow: "অধ্যবসায়ের পথ",
      title: "শেখার কোনো নির্দিষ্ট বয়স নেই।",
      intro:
        "প্রতিটি অধ্যায়ই আমাকে নতুন করে গড়েছে—পরিবারের দায়িত্ব থেকে শ্রেণিকক্ষে ফেরা, তারপর সৃজনশীলতার নতুন মাধ্যম আবিষ্কার।",
      milestones: [
        {
          year: "২০০০",
          title: "মাধ্যমিক স্কুল সার্টিফিকেট (SSC)",
          place: "শ্যামপুর বহুমুখী উচ্চ বিদ্যালয় ও কলেজ · শ্যামপুর, ঢাকা",
          text: "SSC সম্পন্ন করার পর বিয়ে এবং পরিবারের সঙ্গে জীবনের প্রথম অধ্যায় গড়ে তোলায় মনোযোগ দিই।",
        },
        {
          year: "২০০৮–২০০৯",
          title: "উচ্চশিক্ষায় প্রত্যাবর্তন (HSC)",
          place: "কবি নজরুল সরকারি কলেজ",
          text: "SSC-এর প্রায় এক দশক পর দৃঢ় সংকল্পে আনুষ্ঠানিক পড়াশোনায় ফিরে এসে HSC সম্পন্ন করি।",
        },
        {
          year: "বিশ্ববিদ্যালয়",
          title: "ফ্যাশন ডিজাইনে BSc ও MSc",
          place: "ন্যাশনাল ইনস্টিটিউট অব ডিজাইন (NID)",
          text: "ফ্যাশন ডিজাইনে স্নাতক ও স্নাতকোত্তর ডিগ্রি অর্জনের মাধ্যমে পোশাক, রূপ ও নির্মাণ সম্পর্কে গভীর জ্ঞান লাভ করি।",
        },
        {
          year: "উদ্যোক্তা অধ্যায়",
          title: '"Fashion Tomorrow" বুটিক',
          place: "ফ্যাশন উদ্যোক্তা",
          text: "নিজের বুটিক প্রতিষ্ঠা ও পরিচালনার মাধ্যমে পোশাক নকশা এবং বুটিক ব্যবস্থাপনায় হাতে-কলমে অভিজ্ঞতা অর্জন।",
        },
        {
          year: "ডিজিটাল ডিজাইন",
          title: "গ্রাফিক ও 3D মোশন ডিজাইন",
          place: "ক্রিয়েটিভ আইটি ইনস্টিটিউট",
          text: "দুই বিষয়ে পেশাদার প্রশিক্ষণ সম্পন্ন করে উভয় ক্ষেত্রেই A+ গ্রেড অর্জন করি; পাশাপাশি Behance-এ কাজ সাজিয়ে তুলি।",
        },
      ],
      travelsEyebrow: "দৃষ্টির সীমানা",
      travelsTitle: "ভ্রমণ, স্থাপত্য ও অনুপ্রেরণা",
      travelsText:
        "বাংলাদেশ থেকে সৌদি আরবে উমরাহ, মালয়েশিয়া, সিঙ্গাপুর ও দুবাই—বিভিন্ন সংস্কৃতি, স্থাপত্য ও মানুষের জীবন আমাকে নতুন রঙ, গঠন এবং গল্পের দিকে তাকাতে শেখায়।",
      countries: ["বাংলাদেশ", "সৌদি আরব · উমরাহ", "মালয়েশিয়া", "সিঙ্গাপুর", "দুবাই"],
    },
    work: {
      breadcrumb: "সৃজনশীল কাজ",
      eyebrow: "নির্বাচিত কাজ",
      title: "নিজের কাজ, নিজের গল্প।",
      intro:
        "Behance পোর্টফোলিও থেকে বেছে নেওয়া প্রকৃত কাজ—গ্রাফিক ডিজাইন, থ্রিডি ভিজ্যুয়াল, সম্পাদকীয় ও ফ্যাশন। প্রতিটি কাজের সম্পূর্ণ বিবরণ Behance-এ দেখুন।",
      filters: ["সব কাজ", "থ্রিডি ভিজ্যুয়াল", "গ্রাফিক ডিজাইন", "ফ্যাশন ডিজাইন"],
      categories: {
        visual: "থ্রিডি ভিজ্যুয়াল ডিজাইন",
        graphic: "গ্রাফিক ডিজাইন",
        fashion: "ফ্যাশন ডিজাইন",
      },
      caseStudyLink: "প্রকল্পের বিশ্লেষণ",
      searchLabel: "প্রকল্প খুঁজুন",
      searchPlaceholder: "প্রকল্পের নাম বা ধরন লিখুন",
      clearSearch: "অনুসন্ধান মুছুন",
      resultsLabel: "টি কাজ",
      noResults: "এই অনুসন্ধানে কোনো কাজ পাওয়া যায়নি।",
      resetFilters: "সব কাজ দেখুন",
      previousProject: "আগের প্রকল্প",
      nextProject: "পরের প্রকল্প",
      behanceEyebrow: "সম্পূর্ণ পোর্টফোলিও",
      behanceTitle: "আরও কাজ দেখুন Behance-এ",
      behanceText:
        "সৃজনশীল কাজের পূর্ণ সংগ্রহ ও নির্বাচিত প্রকল্পের বিস্তারিত জানতে আমার Behance পোর্টফোলিও দেখুন।",
      behanceButton: "Behance পোর্টফোলিও দেখুন",
      modalClose: "বন্ধ করুন",
      viewOnBehance: "Behance-এ প্রকল্পটি দেখুন",
    },
    credentials: {
      breadcrumb: "অর্জন ও যোগাযোগ",
      eyebrow: "শিক্ষা ও স্বীকৃতি",
      title: "অর্জন, অভিজ্ঞতা ও পেশাগত সংযোগ।",
      intro:
        "প্রতিটি সনদ আমার শেখার যাত্রার একটি মাইলফলক। আমার পেশাগত কাজ দেখতে বা সহযোগিতার জন্য Behance-এ সংযুক্ত হতে পারেন।",
      vaultTitle: "শিক্ষা ও সার্টিফিকেশন",
      credentials: [
        { title: "3D Motion Design", institution: "ক্রিয়েটিভ আইটি ইনস্টিটিউট", detail: "A+ গ্রেড · পেশাদার সার্টিফিকেশন" },
        { title: "Graphic Design", institution: "ক্রিয়েটিভ আইটি ইনস্টিটিউট", detail: "A+ গ্রেড · পেশাদার সার্টিফিকেশন" },
        { title: "ফ্যাশন ডিজাইনে MSc ও BSc", institution: "ন্যাশনাল ইনস্টিটিউট অব ডিজাইন (NID)", detail: "স্নাতকোত্তর ও স্নাতক ডিগ্রি" },
        { title: "উচ্চ মাধ্যমিক (HSC)", institution: "কবি নজরুল সরকারি কলেজ", detail: "উচ্চ মাধ্যমিক সার্টিফিকেট" },
        { title: "মাধ্যমিক (SSC)", institution: "শ্যামপুর বহুমুখী উচ্চ বিদ্যালয় ও কলেজ", detail: "মাধ্যমিক স্কুল সার্টিফিকেট" },
      ],
      connectEyebrow: "পেশাগত যোগাযোগ",
      connectTitle: "কাজের মাধ্যমে পরিচিত হই।",
      connectText:
        "ব্যক্তিগত যোগাযোগের তথ্য গোপন রাখা হয়েছে। পোর্টফোলিওর সম্পূর্ণ কাজ দেখতে, পেশাগতভাবে যোগাযোগ করতে বা সহযোগিতার সম্ভাবনা নিয়ে কথা বলতে Behance-এ আসুন।",
      connectButton: "Behance-এ সংযুক্ত হোন",
      privacyNote: "আপনার আগ্রহ ও সম্মানজনক যোগাযোগের জন্য ধন্যবাদ।",
    },
  },
  en: {
    brand: "Israt Jahan Shila",
    ui: {
      navigationLabel: "Main navigation",
      skipToContent: "Skip to main content",
      switchToEnglish: "Switch to English",
      switchToBangla: "View in Bangla",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      backToTop: "Back to top",
      location: "Dhaka, Bangladesh",
      homeBreadcrumb: "Home",
      breadcrumbLabel: "Breadcrumb",
      crestAria: "IJS creative monogram",
      crestEstablished: "EST. IN DHAKA",
      crestPractice: "CREATIVE PRACTICE",
      crestDisciplines: ["FASHION", "GRAPHIC", "MOTION"],
      heroSignature: "Dhaka, Bangladesh · Designer & lifelong learner",
      highlightsLabel: "Key highlights",
      storyLabel: "STORY",
      storyLocation: "SHYAMPUR, DHAKA",
      storyArtLabel: "ROOTED IN POSSIBILITY",
      disciplinesEyebrow: "DESIGN LANGUAGES",
      milestonesLabel: "MILESTONES",
      milestonesIntro: "Each new beginning was another way of believing in myself.",
      collectionLabel: "CURATED COLLECTION",
      filterProjects: "Filter projects",
      previewProject: "View project details",
      learningMap: "LEARNING, MAPPED",
      openForConnections: "OPEN TO PROFESSIONAL CONNECTIONS",
    },
    nav: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/journey", label: "Journey" },
      { href: "/work", label: "Creative Work" },
      { href: "/credentials", label: "Credentials" },
    ],
    footer: "A journey shaped by creativity, perseverance, and care for family.",
    notFound: {
      eyebrow: "404 · PAGE NOT FOUND",
      title: "This path couldn't be found.",
      description: "The link may have changed, or the page may no longer be here. Head home or explore the selected creative work.",
      home: "Back to home",
      work: "Explore creative work",
    },
    home: {
      eyebrow: "Fashion, Graphic & 3D Motion Designer",
      title: "Tradition in the weave. Possibility in the design.",
      intro:
        "I’m Israt Jahan Shila, a fashion, graphic, and 3D motion designer based in Dhaka. A love of creativity, a lifelong-learning spirit, and deep care for my family are at the heart of who I am.",
      ctaWork: "Explore Creative Portfolio",
      ctaJourney: "View Life & Academic Journey",
      crestLabel: "IDENTITY · DESIGN · POSSIBILITY",
      highlights: [
        { value: "BSc & MSc", label: "Fashion Design · NID" },
        { value: "A+ Grade", label: "Graphic & 3D Motion" },
        { value: "3 disciplines", label: "Creative practices" },
        { value: "4 countries", label: "Cultural & spiritual journeys" },
      ],
      exploreEyebrow: "Discover",
      exploreTitle: "Explore the chapters of my story",
      explore: [
        { href: "/about", title: "About", text: "My story, values, and creative philosophy" },
        { href: "/journey", title: "Life & Academic Journey", text: "Returning, learning, and moving forward" },
        { href: "/work", title: "Creative Work", text: "From fashion to the digital arts" },
        { href: "/credentials", title: "Credentials & Connect", text: "Education, certifications, and professional links" },
      ],
    },
    about: {
      breadcrumb: "About",
      eyebrow: "My story",
      title: "Creative roots. A life built with care.",
      intro:
        "I grew up in Shyampur, Dhaka. Alongside life’s responsibilities, the desire to learn and create has led me to new paths again and again. Family is at the centre of my life; design is how I express what I see.",
      storyTitle: "The values that guide me",
      storyText:
        "As a devoted homemaker and family matriarch, I see care, patience, and beauty in everyday life. I look for new ways to tell stories by bringing the heritage of fashion aesthetics together with contemporary digital 3D motion.",
      values: ["Family & care", "Lifelong learning", "Heritage & new ideas"],
      disciplinesTitle: "Three creative languages",
      disciplines: [
        {
          title: "Fashion Design",
          english: "Fashion Design & Couture",
          text: 'Garment concepts, textile sensibility, and considered function. Founding "Fashion Tomorrow" brought hands-on experience in design and entrepreneurship.',
          tags: ["Garment concepts", "Textiles", "Couture"],
        },
        {
          title: "Graphic Design",
          english: "Graphic Design",
          text: "Clear, thoughtful communication through brand identity, visual composition, typography, and digital print and editorial layouts.",
          tags: ["Branding", "Typography", "Editorial"],
        },
        {
          title: "3D Motion Design",
          english: "3D Motion Design",
          text: "Dynamic visual storytelling through three-dimensional modelling, spatial lighting, kinetic typography, and animation.",
          tags: ["Modelling", "Lighting", "Animation"],
        },
      ],
    },
    journey: {
      breadcrumb: "Life & Academic Journey",
      eyebrow: "A path of perseverance",
      title: "There is no age limit to learning.",
      intro:
        "Every chapter has shaped me anew—from family responsibilities to returning to the classroom, then discovering new ways to create.",
      milestones: [
        {
          year: "2000",
          title: "Secondary School Certificate (SSC)",
          place: "Shyampur Bohumukhi High School & College · Shyampur, Dhaka",
          text: "After completing my SSC, I married and focused on building the first chapter of life with my family.",
        },
        {
          year: "2008–2009",
          title: "Return to higher education (HSC)",
          place: "Kabi Nazrul Government College",
          text: "Nearly a decade after SSC, I returned to formal education with determination and completed my HSC.",
        },
        {
          year: "University years",
          title: "BSc & MSc in Fashion Design",
          place: "National Institute of Design (NID)",
          text: "Earned bachelor’s and master’s degrees in Fashion Design, gaining deeper knowledge of garments, form, and making.",
        },
        {
          year: "Entrepreneurial chapter",
          title: '"Fashion Tomorrow" boutique',
          place: "Fashion entrepreneur",
          text: "Founded and operated my own boutique, gaining hands-on experience in apparel design and boutique management.",
        },
        {
          year: "Digital design",
          title: "Graphic & 3D Motion Design",
          place: "Creative IT Institute",
          text: "Completed professional training in both disciplines with A+ grades, while curating a portfolio on Behance.",
        },
      ],
      travelsEyebrow: "Expanding perspective",
      travelsTitle: "Travel, architecture & inspiration",
      travelsText:
        "From Bangladesh to Umrah in Saudi Arabia, Malaysia, Singapore, and Dubai—different cultures, architecture, and everyday lives invite me to notice new colours, forms, and stories.",
      countries: ["Bangladesh", "Saudi Arabia · Umrah", "Malaysia", "Singapore", "Dubai"],
    },
    work: {
      breadcrumb: "Creative Work",
      eyebrow: "Selected work",
      title: "Real work. A personal point of view.",
      intro:
        "A curated selection of original Behance projects—graphic design, 3D visuals, editorial, and fashion. Open any project on Behance to explore its full presentation.",
      filters: ["All work", "3D Visual", "Graphic Design", "Fashion Design"],
      categories: {
        visual: "3D Visual Design",
        graphic: "Graphic Design",
        fashion: "Fashion Design",
      },
      caseStudyLink: "Explore case study",
      searchLabel: "Search projects",
      searchPlaceholder: "Search by title or discipline",
      clearSearch: "Clear search",
      resultsLabel: "projects",
      noResults: "No projects match that search.",
      resetFilters: "Show all projects",
      previousProject: "Previous project",
      nextProject: "Next project",
      behanceEyebrow: "Full portfolio",
      behanceTitle: "Discover more on Behance",
      behanceText:
        "Visit my Behance portfolio for a fuller collection of creative work and selected project details.",
      behanceButton: "View Behance Portfolio",
      modalClose: "Close",
      viewOnBehance: "View project on Behance",
    },
    credentials: {
      breadcrumb: "Credentials & Connect",
      eyebrow: "Education & recognition",
      title: "Learning, experience, and professional connection.",
      intro:
        "Each qualification marks a milestone in my learning journey. Explore my professional work or connect through Behance.",
      vaultTitle: "Education & certifications",
      credentials: [
        { title: "3D Motion Design", institution: "Creative IT Institute", detail: "A+ Grade · Professional certification" },
        { title: "Graphic Design", institution: "Creative IT Institute", detail: "A+ Grade · Professional certification" },
        { title: "MSc & BSc in Fashion Design", institution: "National Institute of Design (NID)", detail: "Master’s and bachelor’s degrees" },
        { title: "Higher Secondary (HSC)", institution: "Kabi Nazrul Government College", detail: "Higher Secondary Certificate" },
        { title: "Secondary (SSC)", institution: "Shyampur Bohumukhi High School & College", detail: "Secondary School Certificate" },
      ],
      connectEyebrow: "Professional connection",
      connectTitle: "Let the work introduce me.",
      connectText:
        "Personal contact details are kept private. To explore my full body of work, connect professionally, or discuss a possible collaboration, please visit Behance.",
      connectButton: "Connect on Behance",
      privacyNote: "Thank you for your interest and respectful connection.",
    },
  },
};

export const caseStudyContent = {
  bn: {
    breadcrumb: "সৃজনশীল কাজ",
    roleLabel: "ভূমিকা",
    role: "একক ডিজাইনার — সম্পূর্ণ কাজ নিজে করেছেন",
    toolsLabel: "Behance-এ উল্লেখিত সফটওয়্যার",
    finalArtworkLabel: "Behance থেকে নেওয়া চূড়ান্ত কাজ",
    visualAnalysisLabel: "চূড়ান্ত কাজের দৃশ্যপাঠ",
    visualAnalysisNote:
      "মূল brief বা প্রক্রিয়ার স্কেচ এই Behance প্রকল্পে পাওয়া যায়নি। নিচের ব্যাখ্যাটি কেবল প্রকাশিত চূড়ান্ত কাজের দৃশ্যমান বৈশিষ্ট্য নিয়ে; এটি মূল client brief বা অপ্রকাশিত design process-এর দাবি নয়।",
    softwareNote:
      "সফটওয়্যার তালিকা প্রকল্পের নিজস্ব Behance তথ্য থেকে নেওয়া। আলাদা কোনো প্রকল্পে ব্যবহৃত সাধারণ toolset এখানে ধরে নেওয়া হয়নি।",
    viewOnBehance: "Behance-এ মূল প্রকল্প দেখুন",
    backToWork: "সব কাজ দেখুন",
    caseStudies: {
      "if-we-were-villains-book-cover": {
        imageAlt: "গাঢ় অলংকৃত প্রচ্ছদে সাদা serif শিরোনাম ও কেন্দ্রীয় পাখির illustration-সহ বইয়ের mockup।",
        intro:
          "M. L. Rio-র If We Were Villains বইয়ের জন্য একটি প্রচ্ছদ ও হার্ডকভার mockup। মূল প্রকল্পের brief প্রকাশিত হয়নি; এই পৃষ্ঠায় শুধু দৃশ্যমান design-এর বিশ্লেষণ দেওয়া হয়েছে।",
        analysis:
          "প্রচ্ছদে গাঢ় charcoal পটভূমি ও অলংকৃত border নাটকীয়, সাহিত্যিক আবহ তৈরি করে। বড় সাদা serif অক্ষরে শিরোনামটি প্রথমে চোখে পড়ে; সংযত সোনালি লেখা ও কেন্দ্রীয় পাখির illustration সেই hierarchy-তে আলাদা focal point যোগ করে। নীলচে ধূসর mockup background কালো বইটিকে স্পষ্টভাবে আলাদা রাখে।",
        decisions: [
          "উচ্চ contrast-এর serif title-কে প্রচ্ছদের প্রধান visual hierarchy-তে রাখা হয়েছে।",
          "অলংকৃত border এবং উষ্ণ সোনালি accent গাঢ় cover-এ সূক্ষ্ম detail যোগ করে।",
          "কেন্দ্রীয় bird illustration typography-র নিচে স্বতন্ত্র focal point তৈরি করে।",
        ],
      },
      "aesthetic-3d-background": {
        imageAlt: "নীলচে lavender পটভূমিতে glossy cream bear-form ও star motif-এর পুনরাবৃত্ত 3D pattern।",
        intro:
          "Behance-এ প্রকাশিত একটি স্থির 3D visual composition। সেখানে কোনো motion sequence দেখানো হয়নি, তাই এটি 3D visual design হিসেবে শ্রেণিবদ্ধ—3D motion design নয়।",
        analysis:
          "শীতল নীলচে lavender পৃষ্ঠের ওপর glossy cream bear-form ও star motif বিভিন্ন আকারে পুনরাবৃত্ত হয়েছে। ছোট “BEAR” lettering-ও pattern-এর অংশ; কোমল রঙ, চকচকে material ও ছায়া মিলে playful, tactile অনুভূতি তৈরি করে।",
        decisions: [
          "একই bear motif-এর আকারে পরিবর্তন pattern-এ rhythm ও depth আনে।",
          "Glossy highlight ও ছায়া নরম পৃষ্ঠে ত্রিমাত্রিক অনুভূতি দেয়।",
          "সীমিত cool blue ও warm cream palette সব motif-কে এক visual family-তে রাখে।",
        ],
        toolNote:
          "এই নির্দিষ্ট Behance প্রকল্পে Adobe Illustrator উল্লেখ আছে। প্রকাশিত তথ্য 3D modeling বা rendering software-এর নাম জানায় না।",
      },
      "aesthetic-magazine-design": {
        imageAlt: "Monochrome fashion portrait, নরম নীল ও blush accent, এবং serif masthead-সহ magazine cover ও দুই পৃষ্ঠার spread।",
        intro:
          "Behance project-এ দেখানো fashion ও lifestyle magazine-এর cover এবং দুই পৃষ্ঠার editorial spread। মূল editorial brief প্রকাশিত হয়নি; নিচের বর্ণনা দৃশ্যমান layout-এর বিশ্লেষণ।",
        analysis:
          "সাদা ও ধূসর portrait photography-র সঙ্গে muted blue-gray এবং blush accent block ব্যবহার করে cover ও spread-কে একই visual language-এ রাখা হয়েছে। বড় serif masthead ও headline পাঠের প্রবেশপথ তৈরি করে; আলাদা মাপের ছবি ও text column spread-এ editorial rhythm দেয়।",
        decisions: [
          "বড় serif masthead cover-এ স্পষ্ট পরিচয় ও hierarchy তৈরি করে।",
          "Monochrome portrait-এর পাশে নরম রঙের block সংযত contrast যোগ করে।",
          "ছবি ও text column-এর অসম বিন্যাস spread-কে একঘেয়ে না রেখে পাঠযোগ্য রাখে।",
        ],
      },
      "the-black-hole-t-shirt-design": {
        imageAlt: "Blush রঙের T-shirt mockup-এর কেন্দ্রে গাঢ় cosmic ring artwork ও কাত করা BLACK HOLE lettering।",
        intro:
          "“The Black Hole” graphic একটি T-shirt mockup-এ উপস্থাপিত। Behance-এ garment বা production brief দেওয়া নেই; এই বিশ্লেষণ প্রকাশিত mockup-এর দৃশ্যমান design-এ সীমিত।",
        analysis:
          "নরম blush T-shirt-এর কেন্দ্রে গাঢ় cosmic artwork বসানো হয়েছে। ঘূর্ণায়মান ring ও speckled texture-এর বিপরীতে গোলাপি silhouette accent দেখা যায়; কাত করা “BLACK HOLE” lettering composition-এ গতি ও দৃঢ়তা যোগ করে।",
        decisions: [
          "কেন্দ্র-ভিত্তিক print placement টি-শার্টে artwork-কে স্পষ্টভাবে উপস্থাপন করে।",
          "গাঢ় ring, texture ও হালকা blush garment-এর contrast focal artwork-কে আলাদা করে।",
          "কাত করা display type এবং ছোট graphic detail-গুলো একই cosmic theme-কে সমর্থন করে।",
        ],
      },
    },
  },
  en: {
    breadcrumb: "Creative Work",
    roleLabel: "Role",
    role: "Sole designer — she completed the full project herself",
    toolsLabel: "Tools listed on Behance",
    finalArtworkLabel: "Final artwork from Behance",
    visualAnalysisLabel: "A visual reading of the final work",
    visualAnalysisNote:
      "The original brief and process sketches were not available on these Behance projects. The notes below describe only visible features of the published final artwork; they are not claims about an original client brief or undocumented design process.",
    softwareNote:
      "Project-specific software is taken from each project's Behance metadata. Tools listed for other work are not assumed here.",
    viewOnBehance: "View the original Behance project",
    backToWork: "Back to all work",
    caseStudies: {
      "if-we-were-villains-book-cover": {
        imageAlt: "A dark ornate book cover mockup with a large white serif title and centered bird illustration.",
        intro:
          "A cover and hardback mockup for M. L. Rio's If We Were Villains. The original project brief was not published; this page focuses on a visual reading of the available design.",
        analysis:
          "The dark charcoal cover and ornate border establish a dramatic, literary mood. Large white serif lettering gives the title first read, while restrained gold copy and a centered bird illustration create a secondary focal point. The cool gray mockup setting separates the black book and keeps attention on the cover.",
        decisions: [
          "High-contrast serif type gives the title the strongest visual hierarchy.",
          "An ornate border and warm gold accents add detail against the dark cover.",
          "The centered bird illustration provides a distinct focal point beneath the title.",
        ],
      },
      "aesthetic-3d-background": {
        imageAlt: "A repeating 3D pattern of glossy cream bear forms and stars on a cool blue-lavender background.",
        intro:
          "A static 3D visual composition published on Behance. No motion sequence is shown, so it is categorized here as 3D Visual Design rather than 3D Motion Design.",
        analysis:
          "Glossy cream bear forms and star motifs repeat at varied scales across a cool blue-lavender surface. Small “BEAR” lettering joins the pattern; the soft palette, reflective material, and shadows give the composition a playful, tactile quality.",
        decisions: [
          "Changing the scale of repeated bear motifs creates rhythm and depth.",
          "Glossy highlights and shadows suggest dimensional, soft forms.",
          "A limited cool-blue and warm-cream palette keeps the motifs visually cohesive.",
        ],
        toolNote:
          "Adobe Illustrator is listed on this specific Behance project. Its published metadata does not identify the 3D modeling or rendering software.",
      },
      "aesthetic-magazine-design": {
        imageAlt: "A magazine cover and two-page spread with monochrome fashion portraits, soft blue and blush blocks, and serif type.",
        intro:
          "A fashion and lifestyle magazine cover with a two-page editorial spread, as shown on Behance. The original editorial brief was not published; the notes here analyze the visible layout.",
        analysis:
          "Monochrome portrait photography is paired with muted blue-gray and blush accent blocks to connect the cover and spread. A large serif masthead and headline establish the reading entry point; varied image sizes and text columns create editorial rhythm across the spread.",
        decisions: [
          "A large serif masthead establishes identity and hierarchy on the cover.",
          "Soft color blocks add restrained contrast beside monochrome portraits.",
          "An asymmetric mix of photography and text columns keeps the spread readable and varied.",
        ],
      },
      "the-black-hole-t-shirt-design": {
        imageAlt: "A blush T-shirt mockup with dark cosmic ring artwork and angled BLACK HOLE lettering.",
        intro:
          "A “The Black Hole” graphic presented on a T-shirt mockup. No garment-construction or production brief is published on Behance; this reading is limited to the visible mockup.",
        analysis:
          "A dark cosmic artwork is centered on a soft blush T-shirt. Orbital rings and speckled texture contrast with pink silhouette accents, while the tilted “BLACK HOLE” lettering adds movement and emphasis.",
        decisions: [
          "Centered print placement presents the artwork clearly on the shirt.",
          "Dark rings and texture contrast with the light blush garment to focus attention.",
          "Angled display type and small graphic details reinforce the cosmic theme.",
        ],
      },
    },
  },
} as const;
