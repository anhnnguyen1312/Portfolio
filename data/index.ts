export const navItems = [
  { name: 'Home', link: '#home' },
  { name: 'About', link: '#about' },
  //{ name: "Testimonials", link: "#testimonials" },
  { name: 'Experience', link: '#experience' },
  // { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: 'Driven by curiosity, focused on quality, and always eager to learn new things.',
    description: '',
    className: 'lg:col-span-3 md:col-span-1 md:row-span-4 lg:min-h-[60vh] ',
    imgClassName: 'w-full h-full',
    titleClassName: 'justify-end font-playfair',
    img: '/b1.svg',
    spareImg: '',
  },
  {
    id: 2,
    title: 'Every bug tells a story, I enjoy exploring edge cases and uncovering hidden bugs.',
    description: '',
    className: 'lg:col-span-2 md:col-span-1 md:row-span-2',
    imgClassName: '',
    titleClassName: 'justify-contain',
    img: '',
    spareImg: '',
  },
  {
    id: 3,
    title: 'My testing skills',
    description: 'I constantly try to improve',
    className: 'lg:col-span-2 md:col-span-1 md:row-span-2',
    imgClassName: '',
    titleClassName: 'justify-center font-playfair',
    img: '',
    spareImg: '',
  },
  {
    id: 4,
    title: 'My certification',
    description: 'IELTS: 6.0',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-1',
    imgClassName: '',
    titleClassName: 'justify-start font-playfair',
    img: '/grid.svg',
    spareImg: '/b4.svg',
  },

  {
    id: 5,
    title: 'Here are some of my skills',
    description: '',
    className: 'md:col-span-3 md:row-span-2',
    imgClassName: 'absolute right-0 bottom-0 md:w-96 w-60',
    titleClassName: 'justify-center md:justify-start lg:justify-center font-playfair',
    img: '',
    spareImg: '/grid.svg',
  },
  {
    id: 6,
    title: "Let's Do It Together!",
    description: '',
    className: 'lg:col-span-2 md:col-span-3 md:row-span-1',
    imgClassName: '',
    titleClassName: 'justify-center md:max-w-full max-w-60 text-center font-playfair',
    img: '',
    spareImg: '',
  },
];

// export const gridItems = [
//   {
//     id: 3,
//     title: "Do you want to start a project together?",
//     description: "",
//     className: "lg:col-span-2 md:col-span-3 md:row-span-1",
//     imgClassName: "",
//     titleClassName: "justify-center md:max-w-full max-w-60 text-center",
//     img: "",
//     spareImg: "",
//   },
//   {
//     id: 1,
//     title: "Tech enthusiast with a passion for development.",
//     description: "",
//     className: "lg:col-span-2 md:col-span-3 md:row-span-1",
//     imgClassName: "",
//     titleClassName: "justify-start",
//     img: "/grid.svg",
//     spareImg: "/b4.svg",
//   },

//   {
//     id: 2,
//     title: "Currently building a JS Animation library",
//     description: "The Inside Scoop",
//     className: "md:col-span-3 md:row-span-2",
//     imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
//     titleClassName: "justify-center md:justify-start lg:justify-center",
//     img: "/b5.svg",
//     spareImg: "/grid.svg",
//   },

//   {
//     id: 5,
//     title: "I'm very flexible with time zone communications",
//     description: "",
//     className: "lg:col-span-2 md:col-span-1 md:row-span-2",
//     imgClassName: "",
//     titleClassName: "justify-contain",
//     img: "",
//     spareImg: "",
//   },
//   {
//     id: 6,
//     title: "My tech stack",
//     description: "I
// ly try to improve",
//     className: "lg:col-span-2 md:col-span-1 md:row-span-2",
//     imgClassName: "",
//     titleClassName: "justify-center",
//     img: "",
//     spareImg: "",
//   },
//   {
//     id: 4,
//     title: "I prioritize client collaboration, fostering open communication ",
//     description: "",
//     className: "lg:col-span-3 md:col-span-1 md:row-span-4 lg:min-h-[60vh]",
//     imgClassName: "w-full h-full",
//     titleClassName: "justify-end",
//     img: "/b1.svg",
//     spareImg: "",
//   },

// ];
export const projects = [
  {
    id: 1,
    title: 'FindingHome',
    des: 'A Smart Find Home Website integrated recomendation & Dashboard system',
    img: '/project1.png',
    iconLists: ['/re.svg', '/tail.svg', '/codeigniter.png', '/postgres.png', '/python.png'],
    linkTitle: '/find-home-psi.vercel.app',
    link: 'https://find-home-psi.vercel.app/',
  },
  {
    id: 2,
    title: 'HealthBooking',
    des: 'A Booking Appoinment for HealthCare Website With Multi Language & Dashboard',
    img: '/project2.png',
    iconLists: ['/re.svg', '/nodejs2.png', '/ex.png', '/postgres.png', '/dock.svg'],
    linkTitle: '/health-booking-gamma.vercel.app',

    link: 'https://health-booking-gamma.vercel.app/home',
  },
  {
    id: 3,
    title: "Anh Nguyen's Portfolio",
    des: 'A Modern Portfolio using Next.js, TypeScript, TailwindCss, Framer Motion',
    img: '/portfolio.png',
    iconLists: ['/next.svg', '/tail.svg', '/ts.svg', '/fm.svg', '/vercel2.png'],
    linkTitle: 'https://portfolio-two-delta-78.vercel.app/',
    link: 'https://portfolio-two-delta-78.vercel.app/',
  },
  {
    id: 4,
    title: 'Deep Learning',
    des: 'Vietnamese language prediction by region using Convolutional Neural Network (CNN) ',
    img: '/p4.svg',
    iconLists: ['/python.png', '/keras.png', '/numpy.png', '/pandas.png', '/Matplotlib.png'],
    linkTitle: '/github.com/anhnnguyen1312/Deep-Learning',

    link: 'https://github.com/anhnnguyen1312/Deep-Learning',
  },
  {
    id: 5,
    title: "Bird's Nest Ecomercial Website",
    des: '  A Ecomercial Website for Bird Nest Product with Basic Features',
    img: '/birdNest.png',
    iconLists: ['/ts.svg', '/next.svg', '/vercel2.png', '/postgres.png'],
    linkTitle: '/github.com/anhnnguyen1312/birdNest',

    link: 'https://github.com/anhnnguyen1312/birdNest',
  },
  {
    id: 6,
    title: 'FindingHome Testing Project',
    des: 'Testing the FindingHome project with various testing tools and frameworks to ensure quality and reliability.',
    img: '/project1.png',
    iconLists: ['/ts.svg', '/pw.svg', '/pm.svg'],
    linkTitle: 'https://gitlab.com/Anhnguyen12/pw-findhome',

    link: 'https://gitlab.com/Anhnguyen12/pw-findhome',
  },
  {
    id: 7,
    title: 'SauceDemo Testing Project',
    des: 'Testing the SauceDemo project with various testing tools and frameworks to ensure quality and reliability.',
    img: '/sauceDemo.png',
    iconLists: ['/ts.svg', '/pw.svg', '/pm.svg'],
    linkTitle: 'https://gitlab.com/Anhnguyen12/saucedemo',

    link: 'https://gitlab.com/Anhnguyen12/saucedemo',
  },
];

export const workExperience = [
  {
    id: 1,
    company: 'FPT Telecom',
    position: 'Frontend Developer',
    title: 'Frontend Developer ',
    desc: 'Assisted in the development of a Design Flowchart website using React.js. Design UI/UX by Figma and build responsive website.',
    className: 'md:col-span-2',
    thumbnail: '/exp1.svg',
  },
];

export const socialMedia = [
  {
    id: 1,
    img: '/git.svg',
    href: 'https://github.com/anhnnguyen1312',
  },
  {
    id: 2,
    img: '/twit.svg',
    href: '',
  },
  {
    id: 3,
    img: '/link.svg',
    href: '',
  },
];
