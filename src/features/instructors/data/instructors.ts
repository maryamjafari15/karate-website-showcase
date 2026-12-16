
export interface Instructor {
  id: number;
  name: string;
  rank: string;
  role: string;
  experience: string;
  image: string;
  description: string;
}

export const headInstructor: Instructor = {
  id: 1,
  name: "Master Name",
  rank: "8th Dan Black Belt",
  role: "Head Instructor",
  experience: "30+ Years of Experience",
  image: "/images/instructors/head-instructor.jpg",
  description:
    "Dedicated to preserving traditional karate values and developing the next generation of martial artists.",
};

export const seniorInstructors: Instructor[] = [
  {
    id: 2,
    name: "Instructor Name",
    rank: "5th Dan Black Belt",
    role: "Senior Instructor",
    experience: "20 Years Experience",
    image: "/images/instructors/head-instructor.jpg",
    description:
      "Focused on technical development and traditional karate training.",
  },
  {
    id: 3,
    name: "Instructor Name",
    rank: "5th Dan Black Belt",
    role: "Senior Instructor",
    experience: "18 Years Experience",
    image: "/images/instructors/head-instructor.jpg",
    description:
      "Passionate about teaching discipline, technique and respect.",
  },
];
