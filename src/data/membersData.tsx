export interface Member {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    whatsapp: string;
    instagram: string;
    snapchat: string;
    twitter: string;
  };
}

export const unionMembers: Member[] = [
  {
    id: 1,
    name: "USMAN ISAMU",
    role: "Chairperson of the Occasion",
    image: "/members_pics/1.jpeg",
    bio: "He leads our main meetings, guides our team's direction, and makes sure all of our biggest projects and plans turn out successful.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 2,
    name: "FARIDA SULAIMAN",
    role: "Lady Chairperson of the Occasion",
    image: "/members_pics/2.jpeg",
    bio: "Works closely alongside the chairperson to guide the team, ensuring every member is included and that our community hits its key goals.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 3,
    name: "UMAR AHMAD BALA",
    role: "Treasurer of the Occasion",
    image: "/members_pics/3.jpeg",
    bio: "In charge of managing the money, tracking all accounts, and keeping our community's budget organized, clear, and safe.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 4,
    name: "USMAN MUTTAKA",
    role: "Secretary General of the Occasion",
    image: "/members_pics/4.jpeg",
    bio: "Handles all our official files, takes down notes during meetings, and keeps our paperwork well-organized so everything runs smoothly.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  // {
  //   id: 5,
  //   name: "SADIQ ABBA SANI",
  //   role: "Auditor General",
  //   image: "/members_pics/5.jpg",
  //   bio: "Checks our expenses and financial records carefully to make sure every single naira is spent correctly and accounted for.",
  //   socials: {
  //     whatsapp: "https://wa.me/2348000000000",
  //     instagram: "https://instagram.com",
  //     snapchat: "https://snapchat.com",
  //     twitter: "https://twitter.com",
  //   },
  // },
  // {
  //   id: 6,
  //   name: "LUBABATU YAZID",
  //   role: "Lady Vice Chairperson",
  //   image: "/members_pics/6.jpg",
  //   bio: "Supports the main chairpersons with day-to-day tasks, helps lead our sub-committees, and works to keep our community growing.",
  //   socials: {
  //     whatsapp: "https://wa.me/2348000000000",
  //     instagram: "https://instagram.com",
  //     snapchat: "https://snapchat.com",
  //     twitter: "https://twitter.com",
  //   },
  // },
  {
    id: 7,
    name: "AISHA MUSA",
    role: "Lady General Secretary",
    image: "/members_pics/7.jpeg",
    bio: "Helps manage our scheduling, coordinates group messages, and ensures that announcements get out to the entire team on time.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 8,
    name: "HABIB SHEHU",
    role: "Public Relation Officer (PRO 1)",
    image: "/members_pics/8.jpeg",
    bio: "Handles our public image, creates digital flyers, and makes sure news and updates are shared quickly across all our social platforms.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 9,
    name: "SAIFULLAHI MURTALA",
    role: "Public Relation Officer (PRO 2)",
    image: "/members_pics/9.jpeg",
    bio: "Works with PRO 1 to manage our outreach, keep members engaged, and make sure our community stays well-informed.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 10,
    name: "ABDULLAHI ABBAS",
    role: "Media Crew Officer",
    image: "/members_pics/10.jpeg",
    bio: "Takes photos and videos at our events, organizes our online gallery, and looks after all our event media files.",
    socials: {
      whatsapp: "https://wa.me/2348000000000",
      instagram: "https://instagram.com",
      snapchat: "https://snapchat.com",
      twitter: "https://twitter.com",
    },
  },
];
