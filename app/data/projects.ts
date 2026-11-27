export interface Project {
  title: string;
  description: string;
  image: string;
  url: string;
}

export const projects: Project[] = [
  {
    title: "Personal Portfolio and Blog site",
    description:
      "Developed the Modinvents website, specializing in custom hardware prototypes and rapid prototyping solutions, featuring a user-friendly design and a streamlined booking system for client consultations.",
    image: "/projects/modinvents.png",
    url: "https://modinvents.com/",
  },
  {
    title: "3D Digital Site",
    description:
      "Developed a dynamic 3D real estate site using Next.js and GSAP, featuring interactive animations and digital twin technology to showcase building agility and Web3 potential. The site provides an engaging user experience with smooth animations and a modern design.",
    image: "/projects/digitalsite.png",
    url: "https://kambohdiv.github.io/3d-site/",
  },
];
