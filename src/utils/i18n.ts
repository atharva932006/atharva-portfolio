export type Language = "en" | "mr";

export interface TranslationDictionary {
  navHome: string;
  navAbout: string;
  navVentures: string;
  navSkills: string;
  navTimeline: string;
  navContact: string;
  
  heroGreeting: string;
  heroName: string;
  heroSub: string;
  heroBtnContact: string;
  heroBtnProfile: string;
  
  aboutTitle: string;
  aboutJourney: string;
  aboutFocusTitle: string;
  aboutGrowth: string;
  aboutStatBusinesses: string;
  aboutStatCustomers: string;
  aboutStatSupport: string;
  aboutStatFocus: string;
  
  skillsTitle: string;
  skillsSubtitle: string;
  
  venturesTitle: string;
  venturesSubtitle: string;
  venture1Desc: string;
  venture2Desc: string;
  venture3Desc: string;
  viewVenture: string;
  
  timelineTitle: string;
  timelineSubtitle: string;
  timelineRole1: string;
  timelineRole1Desc: string;
  timelineRole2: string;
  timelineRole2Desc: string;
  timelineRole3: string;
  timelineRole3Desc: string;
  
  contactTitle: string;
  contactSubtitle: string;
  contactFormName: string;
  contactFormEmail: string;
  contactFormSubject: string;
  contactFormMsg: string;
  contactFormBtn: string;
  contactFormSending: string;
  contactFormSuccess: string;
  contactFormError: string;
  contactInfoLocation: string;
  contactInfoEmail: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navVentures: "Ventures",
    navSkills: "Skills",
    navTimeline: "Timeline",
    navContact: "Contact",
    
    heroGreeting: "Hi, I'm",
    heroName: "Atharva Rakesh Chaurasiya",
    heroSub: "Building businesses, creating opportunities, and delivering exceptional customer experiences.",
    heroBtnContact: "Let's Talk",
    heroBtnProfile: "Business Profile",
    
    aboutTitle: "Entrepreneurial Journey",
    aboutJourney: "A visionary business leader and operations specialist, I drive growth across multi-faceted domains including premium e-commerce design, tourist fleet management, and B2B corporate travel transport networks. With a relentless focus on client satisfaction, efficiency, and logistical execution, I transform operational challenges into streamlined profitable ventures.",
    aboutFocusTitle: "Core Competencies",
    aboutGrowth: "Strategic growth through technology, scaling assets, and establishing solid local operations.",
    aboutStatBusinesses: "Active Businesses",
    aboutStatCustomers: "Customers Served",
    aboutStatSupport: "Support Operations",
    aboutStatFocus: "Growth Focus",
    
    skillsTitle: "Core Expertise",
    skillsSubtitle: "Professional skillsets forged through direct business operations and scaling ventures.",
    
    venturesTitle: "Featured Ventures",
    venturesSubtitle: "Explore the businesses I own and actively scale to deliver top-tier market value.",
    venture1Desc: "Premium e-commerce development agency providing tailored digital storefronts, Shopify integrations, and online business growth services.",
    venture2Desc: "Luxury and corporate travel solutions offering premium rental fleets, experienced chauffeur arrangements, and tourist transport coordination.",
    venture3Desc: "Comprehensive B2B enterprise travel logistics, daily staff transportation networks, and customized transport operations.",
    viewVenture: "Visit Venture",
    
    timelineTitle: "The Journey",
    timelineSubtitle: "An evolving chronicle of scaling operations, starting ventures, and academic learning.",
    timelineRole1: "Entrepreneur & Business Owner",
    timelineRole1Desc: "Active director of Webbazar.shop, private transport operations, and travel consulting projects. Managing end-to-end strategy, client relations, and growth.",
    timelineRole2: "Travel & Transport Operations",
    timelineRole2Desc: "Directed fleet management, localized routing, vendor negotiations, and 24/7 client coordination across Panvel and greater Maharashtra.",
    timelineRole3: "Student & Business Learner",
    timelineRole3Desc: "Acquiring theoretical insights while directly applying advanced e-commerce, digital marketing, and operations management strategies to live companies.",
    
    contactTitle: "Initiate Alliance",
    contactSubtitle: "Get in touch for joint ventures, fleet bookings, e-commerce builds, or strategic corporate consulting.",
    contactFormName: "Your Name",
    contactFormEmail: "Your Email",
    contactFormSubject: "Subject",
    contactFormMsg: "Your Message",
    contactFormBtn: "Send Corporate Inquiry",
    contactFormSending: "Sending...",
    contactFormSuccess: "Thank you. Your message has been received.",
    contactFormError: "Something went wrong. Please try again.",
    contactInfoLocation: "Panvel, Maharashtra, India",
    contactInfoEmail: "atharvachourasiya932006@gmail.com",
  },
  mr: {
    navHome: "मुख्यपृष्ठ",
    navAbout: "माझ्याबद्दल",
    navVentures: "व्यवसाय",
    navSkills: "कौशल्ये",
    navTimeline: "प्रवास",
    navContact: "संपर्क",
    
    heroGreeting: "नमस्कार, मी",
    heroName: "अथर्व राकेश चौरासिया",
    heroSub: "व्यवसाय उभारणी करणे, नवीन संधी निर्माण करणे आणि ग्राहकांना उत्कृष्ट अनुभव देणे हे माझे ध्येय आहे.",
    heroBtnContact: "चला बोलूया",
    heroBtnProfile: "व्यवसाय प्रोफाइल",
    
    aboutTitle: "उद्योजकीय प्रवास",
    aboutJourney: "एक कल्पक व्यावसायिक आणि ऑपरेशन्स तज्ञ म्हणून, मी ई-कॉमर्स डिझाईन, टुरिस्ट फ्लीट मॅनेजमेंट आणि बी२बी ट्रॅव्हल ट्रान्सपोर्ट ऑपरेशन्स यांसारख्या विविध क्षेत्रांमध्ये व्यवसाय वाढवत आहे. आमचे प्राधान्य ग्राहकांचे समाधान, कार्यक्षमता आणि लॉजिस्टिक अंमलबजावणीवर असते.",
    aboutFocusTitle: "मुख्य क्षमता",
    aboutGrowth: "तंत्रज्ञानाच्या साहाय्याने धोरणात्मक वाढ करणे आणि उत्कृष्ट स्थानिक ऑपरेशन्स स्थापित करणे.",
    aboutStatBusinesses: "सक्रिय व्यवसाय",
    aboutStatCustomers: "सेवा दिलेले ग्राहक",
    aboutStatSupport: "२४/७ सपोर्ट ऑपरेशन्स",
    aboutStatFocus: "वाढ केंद्रित",
    
    skillsTitle: "मुख्य कौशल्ये",
    skillsSubtitle: "थेट व्यावसायिक ऑपरेशन्स आणि वाढत्या उपक्रमांतून मिळवलेले व्यावसायिक कौशल्य संच.",
    
    venturesTitle: "प्रमुख उपक्रम",
    venturesSubtitle: "बाजारपेठेत उच्च-स्तरीय मूल्य देण्यासाठी मी चालवत असलेल्या आणि वाढवत असलेल्या व्यवसायांचे अन्वेषण करा.",
    venture1Desc: "सानुकूल डिजिटल स्टोअरफ्रंट्स, शॉपीफाय इंटिग्रेशन आणि ऑनलाइन बिझनेस ग्रोथ सेवा प्रदान करणारी प्रीमियम ई-कॉमर्स एजन्सी.",
    venture2Desc: "प्रीमियम भाड्याने फ्लीट, अनुभवी ड्रायव्हर व्यवस्था आणि पर्यटक वाहतूक समन्वय देणारे लक्झरी ट्रॅव्हल सोल्यूशन्स.",
    venture3Desc: "बी२बी एंटरप्राइझ ट्रॅव्हल लॉजिस्टिक्स, कर्मचाऱ्यांची वाहतूक आणि सानुकूलित कॉर्पोरेट वाहतूक ऑपरेशन्स.",
    viewVenture: "भेट द्या",
    
    timelineTitle: "माझा प्रवास",
    timelineSubtitle: "ऑपरेशन्स स्केल करणे, नवीन उपक्रम सुरू करणे आणि बिझनेस शिकण्याचा प्रगतीशील प्रवास.",
    timelineRole1: "उद्योजक आणि व्यवसाय मालक",
    timelineRole1Desc: "Webbazar.shop, खाजगी वाहतूक ऑपरेशन्स आणि ट्रॅव्हल कन्सल्टिंग प्रोजेक्ट्सचे सक्रिय व्यवस्थापन.",
    timelineRole2: "प्रवास आणि वाहतूक ऑपरेशन्स",
    timelineRole2Desc: "पनवेल आणि महाराष्ट्रातील फ्लीट मॅनेजमेंट, वाहतूक मार्ग नियोजन आणि २४/७ ग्राहक समन्वयाचे काम.",
    timelineRole3: "विद्यार्थी आणि बिझनेस लर्नर",
    timelineRole3Desc: "थेट कंपन्यांमध्ये प्रगत ई-कॉमर्स, डिजिटल मार्केटिंग आणि ऑपरेशन्स व्यवस्थापन धोरणे लागू करत बिझनेसचे शिक्षण घेणे.",
    
    contactTitle: "संपर्क साधा",
    contactSubtitle: "नवीन उपक्रम, फ्लीट बुकिंग, ई-कॉमर्स डेव्हलपमेंट किंवा व्यावसायिक सल्ल्यासाठी संपर्क साधा.",
    contactFormName: "तुमचे नाव",
    contactFormEmail: "तुमचा ईमेल",
    contactFormSubject: "विषय",
    contactFormMsg: "तुमचा संदेश",
    contactFormBtn: "चौकशी पाठवा",
    contactFormSending: "पाठवत आहे...",
    contactFormSuccess: "धन्यवाद. तुमचा संदेश यशस्वीरित्या प्राप्त झाला आहे.",
    contactFormError: "काहीतरी चुकले. कृपया पुन्हा प्रयत्न करा.",
    contactInfoLocation: "पनवेल, महाराष्ट्र, भारत",
    contactInfoEmail: "atharvachourasiya932006@gmail.com",
  },
};
