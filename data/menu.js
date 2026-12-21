export const menuItems = [
  {
    id: 4,
    href: "/about-us",
    tKey: "nav.menu.aboutUs",
  },
  {
    id: 1,
    tKey: "nav.menu.whatWeOffer",
    subItems: [
      {
        href: "/services/custom-ecommerce-shopify-development-services",
        tKey: "home13.services.items.ecommerce.title",
      },
      {
        href: "/services/custom-development-services",
        tKey: "home13.services.items.customDevelopment.title",
      },
      {
        href: "/services/crm-and-erp-solutions",
        tKey: "home13.services.items.crmErp.title",
      },
      {
        href: "/services/Salesforce-consulting-and-implementation",
        tKey: "home13.services.items.salesforce.title",
      },
      {
        href: "/services/zoho-consulting-and-implementation",
        tKey: "home13.services.items.zoho.title",
      },
      {
        href: "/services/digital-marketing-services",
        tKey: "home13.services.items.marketing.title",
      },
    ],
  },
  {
    id: 3,
    href: "/blogg",
    tKey: "footer.links.blog",
  },
  // Resources dropdown — commented out; Blog is a top-level link instead
  // {
  //   id: 2,
  //   tKey: "nav.menu.resources",
  //   subItems: [
  //     {
  //       href: "/blogg",
  //       tKey: "footer.links.blog",
  //     },
  //     {
  //       href: "/contact-us",
  //       tKey: "nav.menu.contactUs",
  //     },
  //   ],
  // },
  {
    id: 5,
    href: "/contact-us",
    tKey: "nav.menu.contactUs",
  },
];

export const pagesData = [
  {
    id: 1,
    header: "Main Pages",
    items: [
      {
        href: "/",
        label: "Home 01",
      },
      {
        href: "/home-2",
        label: "Home 02",
      },
      {
        href: "/home-3",
        label: "Home 03",
      },
      {
        href: "/home-4",
        label: "Home 04",
        // badge: {
        //   text: "New",
        //   className: "text-primary",
        // },
      },
      {
        href: "/home-5",
        label: "Home 05",
        // badge: {
        //   text: "New",
        //   className: "text-primary",
        // },
      },
      {
        href: "/home-6",
        label: "Home 06",
        // badge: {
        //   text: "New",
        //   className: "text-primary",
        // },
      },
      {
        href: "/rtl",
        label: "Home RTL",
        // badge: {
        //   text: "New",
        //   className: "text-primary",
        // },
      },
      {
        href: "/home-7",
        label: "Home 07",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/home-8",
        label: "Home 08",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/home-9",
        label: "Home 09",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/home-10",
        label: "Home 10",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
    ],
  },
  {
    id: 2,
    header: "Inner Pages",
    items: [
      {
        href: "/page-features",
        label: "Features",
      },
      {
        href: "/page-pricing",
        label: "Pricing",
      },
      {
        href: "/page-pricing-2",
        label: "Pricing 2",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/services",
        label: "Integrations",
      },
      {
        href: "/about-us",
        label: "About",
      },
      {
        href: "#",
        label: "Career",
      },
      {
        href: "/page-team",
        label: "Team",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "#-detail/2",
        label: "Job details",
      },
      {
        href: "/contact-us",
        label: "Contact",
      },
      {
        href: "/page-contact-2",
        label: "Contact v2",
      },
      {
        href: "#",
        label: "Services",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
    ],
  },
  {
    id: 3,
    header: "CMS Pages",
    items: [
      {
        href: "/blogg",
        label: "Modern",
      },
      {
        href: "/blog-classic",
        label: "Classic",
      },
      {
        href: "/blog-sidebar",
        label: "Sidebar",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/blog-sidebar-left",
        label: "Sidebar Left",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/blog-2cols",
        label: "Grid 2 cols",
      },
      {
        href: "/blog-3cols",
        label: "Grid 3 cols",
      },
      {
        href: "/blog-4cols",
        label: "Grid 4 cols",
      },
      {
        href: "/blog-category/Stratgy",
        label: "Category",
      },
      {
        href: "/blog-author/Amir Khan",
        label: "Author",
      },
      {
        href: "/blog-details/1",
        label: "Blog single",
      },
      {
        href: "/blog-details-2/2",
        label: "Blog single v2",
      },
      {
        href: "/blog-details-3/2",
        label: "Blog single v3",
      },
    ],
  },
  {
    id: 4,
    header: "Shop Pages",
    items: [
      {
        href: "/shop",
        label: "Grid 4 cols",
      },
      {
        href: "/shop-3",
        label: "Grid 3 cols",
      },
      {
        href: "/shop-2",
        label: "Grid 2 cols",
      },
      {
        href: "/shop-sidebar",
        label: "Grid with sidebar",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/shop-product-detail/2",
        label: "Product detail",
      },
      {
        href: "/shop-product-detail-2/2",
        label: "Product detail v2",
      },
      {
        href: "/shop-cart",
        label: "Cart",
      },
      {
        href: "/shop-cart-2",
        label: "Cart v2",
      },
      {
        href: "/shop-checkout",
        label: "Checkout",
      },
      {
        href: "/shop-checkout-2",
        label: "Checkout v2",
      },
      {
        href: "/shop-order",
        label: "Order confirmation",
      },
    ],
  },
  {
    id: 5,
    header: "Other pages",
    items: [
      {
        href: "/sign-in",
        label: "Sign in",
      },
      {
        href: "/sign-in-2",
        label: "Sign in v2",
      },
      {
        href: "/sign-up",
        label: "Sign up",
      },
      {
        href: "/sign-up-2",
        label: "Sign up v2",
      },
      {
        href: "/reset-password",
        label: "Reset password",
      },
      {
        href: "/reset-password-2",
        label: "Reset password v2",
      },
      {
        href: "/page-not-found",
        label: "404",
      },
      {
        href: "/coming-soon",
        label: "Coming Soon",
      },
      {
        href: "/page-terms",
        label: "Terms of service",
      },
      {
        href: "/page-privacy",
        label: "Privacy policy",
      },
    ],
  },
];

export const navItems = [
  { href: "#overview", label: "Overview", active: true },
  { href: "#features", label: "Features" },
  { href: "#how_it_works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#clients_feedback", label: "Reviews" },
  { href: "#insights", label: "Insights" },
];

export const mainPages = [
  {
    href: "/",
    alt: "Home - 01",
    src: "/assets/images/demos/screenshots/index.jpg",
    title: "Home 1",
  },
  {
    href: "/home-2",
    alt: "Home - 02",
    src: "/assets/images/demos/screenshots/index-2.jpg",
    title: "Home 2",
  },
  {
    href: "/home-3",
    alt: "Home - 03",
    src: "/assets/images/demos/screenshots/index-3.jpg",
    title: "Home 3",
  },
  {
    href: "/home-4",
    alt: "Home - 04",
    src: "/assets/images/demos/screenshots/index-4.jpg",
    title: "Home 4",
  },
  {
    href: "/page-features",
    alt: "Features",
    src: "/assets/images/demos/screenshots/page-features.jpg",
    title: "Features",
  },
  {
    href: "/page-pricing",
    alt: "Pricing",
    src: "/assets/images/demos/screenshots/page-pricing.jpg",
    title: "Pricing",
  },
  {
    href: "/services",
    alt: "Integrations",
    src: "/assets/images/demos/screenshots/page-integrations.jpg",
    title: "Integrations",
  },
  {
    href: "/about-us",
    alt: "About",
    src: "/assets/images/demos/screenshots/page-about.jpg",
    title: "About",
  },
];

export const othermenuItems = [
  { href: "#", icon: "unicon-wikis", title: "Career" },
  { href: "#-detail/2", icon: "unicon-wikis", title: "Job details" },
  { href: "/contact-us", icon: "unicon-wikis", title: "Contact" },
  { href: "/page-contact-2", icon: "unicon-wikis", title: "Contact v2" },
  { href: "/blogg", icon: "unicon-course", title: "Blog" },
  { href: "/blog-details/1", icon: "unicon-course", title: "Blog details" },
  {
    href: "/blog-details-2/2",
    icon: "unicon-course",
    title: "Blog details v2",
  },
  {
    href: "/blog-details-3/2",
    icon: "unicon-course",
    title: "Blog details v3",
  },
  { href: "/home-2", icon: "unicon-unlocked", title: "Sign up" },
  { href: "/home-3", icon: "unicon-unlocked", title: "Sign in" },
  { href: "/home-4", icon: "unicon-unlocked", title: "Reset Password" },
  { href: "/shop", icon: "unicon-shopping-cart", title: "Shop" },
  { href: "/shop-cart", icon: "unicon-shopping-cart", title: "Cart" },
  { href: "/shop-checkout", icon: "unicon-shopping-cart", title: "Checkout" },
  {
    href: "/shop-product-detail/2",
    icon: "unicon-shopping-cart",
    title: "Product detail",
  },
  {
    href: "/shop-order",
    icon: "unicon-shopping-cart",
    title: "Order confirmation",
  },
];
export const icons = [
  { href: "#", iconClass: "unicon-logo-medium icon-2" },
  { href: "#", iconClass: "unicon-logo-x-filled icon-2" },
  { href: "#", iconClass: "unicon-logo-instagram icon-2" },
  { href: "#", iconClass: "unicon-logo-pinterest icon-2" },
];
export const features = [
  {
    id: 1,
    iconClass: "unicon-store",
    tTitleKey: "home13.services.items.ecommerce.title",
    tDescKey: "nav.featureDesc.shopify",
    link: "/services/custom-ecommerce-shopify-development-services",
  },
  {
    id: 2,
    iconClass: "unicon-email",
    tTitleKey: "home13.services.items.customDevelopment.title",
    tDescKey: "nav.featureDesc.custom",
    link: "/services/custom-development-services",
  },
  {
    id: 3,
    iconClass: "unicon-magic-wand-filled",
    tTitleKey: "home13.services.items.crmErp.title",
    tDescKey: "nav.featureDesc.erp",
    link: "/services/crm-and-erp-solutions",
  },
  {
    id: 4,
    iconClass: "unicon-increase-level",
    tTitleKey: "home13.services.items.salesforce.title",
    tDescKey: "nav.featureDesc.salesforce",
    link: "/services/Salesforce-consulting-and-implementation",
  },
  {
    id: 5,
    iconClass: "unicon-shopping-catalog",
    tTitleKey: "home13.services.items.zoho.title",
    tDescKey: "nav.featureDesc.zoho",
    link: "/services/zoho-consulting-and-implementation",
  },
  {
    id: 6,
    iconClass: "unicon-blog",
    tTitleKey: "home13.services.items.marketing.title",
    tDescKey: "nav.featureDesc.marketing",
    link: "/services/digital-marketing-services",
  },
];
export const homeLinks = [
  {
    id: 1,
    href: "/",
    imgAlt: "Home - 01",
    imgSrc: "/assets/images/demos/screenshots/index.jpg",
    label: "SaaS",
  },
  {
    id: 2,
    href: "/home-2",
    imgAlt: "Home - 02",
    imgSrc: "/assets/images/demos/screenshots/index-2.jpg",
    label: "Startup",
  },
  {
    id: 3,
    href: "/home-3",
    imgAlt: "Home - 03",
    imgSrc: "/assets/images/demos/screenshots/index-3.jpg",
    label: "Software",
  },
  {
    id: 4,
    href: "/home-4",
    imgAlt: "Home - 04",
    imgSrc: "/assets/images/demos/screenshots/index-4.jpg",
    label: "Mobile Apps",
  },
  {
    id: 5,
    href: "/home-5",
    imgAlt: "Home - 05",
    imgSrc: "/assets/images/demos/screenshots/index-5.jpg",
    label: "Digital Agency",
  },
];
export const links = [
  {
    id: 1,
    href: "/contact-us",
    tKey: "nav.links.hireAnExpert",
    isInternal: true,
  },
  // {
  //   id: 2,
  //   href: "#",
  //   label: "Customer stories",
  //   isInternal: false,
  // },
  // {
  //   id: 3,
  //   href: "#",
  //   label: "Ressources",
  //   isInternal: false,
  // },
  {
    id: 4,
    href: "/blogg",
    tKey: "footer.links.blog",
    isInternal: true,
  },
  // {
  //   id: 5,
  //   href: "#",
  //   label: "Career",
  //   isInternal: true,
  // },
  {
    id: 6,
    // href: "/page-team",
    href: "/services",
    label: "All Services",
    isInternal: true,
  },
  {
    id: 7,
    href: "/contact-us",
    label: "Get in touch",
    isInternal: true,
  },
];

export const featurePageLinks = [
  {
    title: "Products",
    icon: "unicon-cube",
    items: [
      {
        icon: "icon-01.svg",
        title: "Email Template Builder",
        description: "Design personalized emails that convert",
      },
      {
        icon: "icon-02.svg",
        title: "Landing Page Builder",
        description: "Deliver the right message to the right user",
      },
      {
        icon: "icon-03.svg",
        title: "Reporting & analytics",
        description: "Track sales & campaign performance",
      },
      {
        icon: "icon-07.svg",
        title: "Chatbots, Free forever",
        description: "Track sales & campaign performance",
      },
    ],
    viewAllText: "View all products",
  },
  {
    title: "Professional Solutions",
    icon: "unicon-gamification",
    items: [
      {
        icon: "icon-04.svg",
        title: "AI-Powered Tools",
        description: "Say hello to your AI growth assistant",
      },
      {
        icon: "icon-05.svg",
        title: "E-commerce and retail",
        description: "Amplify the conversation across channels",
      },
      {
        icon: "icon-06.svg",
        title: "Large Community",
        description: "Our services offerings",
      },
      {
        icon: "icon-08.svg",
        title: "AI-Powered Automation",
        description: "Our services offerings",
      },
    ],
    viewAllText: "View all solutions",
  },
];
export const sections = [
  {
    title: "Get started is Easy!",
    links: [
      { href: "/contact-us", text: "Hire an Expert" },
      { href: "#", text: "Customer stories" },
      { href: "#", text: "Resources" },
      { href: "/blog-sidebar", text: "Blog" },
      { href: "#", text: "Career" },
      { href: "/contact-us", text: "Help Center" },
    ],
  },
  {
    title: "Terms and privacy",
    links: [
      { href: "/page-terms", text: "Terms of service" },
      { href: "/page-privacy", text: "Privacy Policy" },
    ],
  },
];
export const sections2 = [
  {
    title: "Automation",
    icon: "unicon-glyph-square-fill",
    items: [
      {
        icon: "unicon-checkmark",
        text: "To-Do List",
        description:
          "Managing multiple software and tools for different tasks.",
      },
      {
        icon: "unicon-chart-pie",
        text: "Reports",
        description: "The latest industry reports, updates and info.",
      },
      {
        icon: "unicon-increase-level",
        text: "Spreadsheets",
        description: "Suite of tools that cover all aspects of your business.",
      },
    ],
  },
  {
    title: "Teaming",
    icon: "unicon-glyph-circle-fill",
    items: [
      {
        icon: "unicon-chart-venn-diagram",
        text: "Collaboration",
        description:
          "Assign tasks, share files, and communicate with your team.",
      },
      {
        icon: "unicon-chat",
        text: "Chatbots",
        description:
          "Assign tasks, share files, and communicate with your team.",
      },
      {
        icon: "unicon-checkmark",
        text: "To-Do List",
        description:
          "Managing multiple software and tools for different tasks.",
      },
    ],
  },
  {
    title: "Use Case",
    icon: "unicon-glyph-caution",
    items: [
      {
        icon: "unicon-chart-pie",
        text: "Reports",
        description: "The latest industry reports, updates and info.",
      },
      {
        icon: "unicon-increase-level",
        text: "Spreadsheets",
        description: "Suite of tools that cover all aspects of your business.",
      },
      {
        icon: "unicon-chart-venn-diagram",
        text: "Collaboration",
        description:
          "Assign tasks, share files, and communicate with your team.",
      },
    ],
  },
];

export const sections3 = [
  {
    title: "Builder Tools",
    icon: "unicon-cube",
    items: [
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-01.svg",
        title: "Email Template Builder",
        description: "Design personalized emails that convert",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-02.svg",
        title: "Landing Page Builder",
        description: "Deliver the right message to the right user",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-03.svg",
        title: "Reporting & analytics",
        description: "Track sales & campaign performance",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-07.svg",
        title: "Chatbots, Free forever",
        description: "Track sales & campaign performance",
      },
    ],
    viewAllText: "View all products",
  },
  {
    title: "AI Solutions",
    icon: "unicon-gamification",
    items: [
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-04.svg",
        title: "AI-Powered Tools",
        description: "Say hello to your AI growth assistant",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-05.svg",
        title: "E-commerce and retail",
        description: "Amplify the conversation across channels",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-06.svg",
        title: "Large Community",
        description: "Our services offerings",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-08.svg",
        title: "AI-Powered Automation",
        description: "Our services offerings",
      },
    ],
    viewAllText: "View all solutions",
  },
  {
    title: "More Products",
    icon: "unicon-cube",
    items: [
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-01.svg",
        title: "Email Template Builder",
        description: "Design personalized emails that convert",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-02.svg",
        title: "Landing Page Builder",
        description: "Deliver the right message to the right user",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-03.svg",
        title: "Reporting & analytics",
        description: "Track sales & campaign performance",
      },
      {
        iconSrc: "/assets/images/custom-icons/home-8-icon-07.svg",
        title: "Chatbots, Free forever",
        description: "Track sales & campaign performance",
      },
    ],
    viewAllText: "View all products",
  },
];

export const sections4 = [
  {
    title: "Automation",
    icon: "unicon-glyph-square-fill",
    items: [
      {
        icon: "unicon-checkmark",
        title: "To-Do List",
        description:
          "Managing multiple software and tools for different tasks.",
      },
      {
        icon: "unicon-chart-pie",
        title: "Reports",
        description: "The latest industry reports, updates and info.",
      },
      {
        icon: "unicon-increase-level",
        title: "Spreadsheets",
        description: "Suite of tools that cover all aspects of your business.",
      },
    ],
  },
  {
    title: "Teaming",
    icon: "unicon-glyph-circle-fill",
    items: [
      {
        icon: "unicon-chart-venn-diagram",
        title: "Collaboration",
        description: "Assign tasks, share files with your team.",
      },
      {
        icon: "unicon-chat",
        title: "Chatbots",
        description: "Assign tasks, share files with your team.",
      },
      {
        icon: "unicon-checkmark",
        title: "To-Do List",
        description:
          "Managing multiple software and tools for different tasks.",
      },
    ],
  },
  {
    title: "Use Case",
    icon: "unicon-glyph-caution",
    items: [
      {
        icon: "unicon-chart-pie",
        title: "Reports",
        description: "The latest industry reports, updates and info.",
      },
      {
        icon: "unicon-increase-level",
        title: "Spreadsheets",
        description: "Suite of tools that cover all aspects of your business.",
      },
      {
        icon: "unicon-chart-venn-diagram",
        title: "Collaboration",
        description: "Assign tasks, share files with your team.",
      },
    ],
  },
];

export const categories = [
  {
    title: "Get started is Easy!",
    links: [
      { text: "Hire an Expert", href: "/contact-us" },
      { text: "Customer stories", href: "#" },
      { text: "Resources", href: "#" },
      { text: "Blog", href: "/blog-sidebar" },
      { text: "Career", href: "#" },
      { text: "Help Center", href: "/contact-us" },
    ],
  },
  {
    title: "Terms and privacy",
    links: [
      { text: "Terms of service", href: "/page-terms" },
      { text: "Privacy Policy", href: "/page-privacy" },
    ],
  },
];
