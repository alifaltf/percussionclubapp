export const MAINBOARD_MEMBERS = [
  {
    image: { src: "/images/mainboard/member-1.jpg", alt: "President portrait" },
    name: "Full Name",
    position: "President",
    bio: "Leads the club's vision, oversees all activities, and represents IIUM Percussion Club at university and community events.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
  {
    image: { src: "/images/mainboard/member-2.jpg", alt: "Vice President portrait" },
    name: "Full Name",
    position: "Vice President",
    bio: "Supports the President in daily operations and steps in to coordinate the club whenever needed.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
  {
    image: { src: "/images/mainboard/member-3.jpg", alt: "Secretary portrait" },
    name: "Full Name",
    position: "Secretary",
    bio: "Manages club communications and documentation, keeping every member informed and organised.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
  {
    image: { src: "/images/mainboard/member-4.jpg", alt: "Treasurer portrait" },
    name: "Full Name",
    position: "Treasurer",
    bio: "Oversees the club's finances and budgeting, ensuring resources are used responsibly.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
  {
    image: { src: "/images/mainboard/member-5.jpg", alt: "Equipment Manager portrait" },
    name: "Full Name",
    position: "Equipment Manager",
    bio: "Maintains and manages all percussion instruments, ensuring they are performance-ready at all times.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
  {
    image: { src: "/images/mainboard/member-6.jpg", alt: "Music Director portrait" },
    name: "Full Name",
    position: "Music Director",
    bio: "Leads musical direction, rehearsals and performance arrangements for the club.",
    social: {
      instagram: "#",
      email: "#",
    },
  },
];

export const REAL_MAINBOARD_MEMBERS = MAINBOARD_MEMBERS.filter(
  (member) =>
    member.name.trim() !== "" &&
    member.name.trim() !== "Full Name",
);