import outsoureProjectImg from "../assets/images/projects/outsource media_screenshot.png";
export interface Project {
  name: string;
  description: string;
  details: string;
  tech: string[];
  image?: string;
  github: string;
  demo: string;
  category: "Full Stack" | "Frontend" | "Backend";
}
// Descriptions come from your resume. URLs are placeholders: replace them (use '' to hide a button).
export const projects: Project[] = [
  {
    name: "AI-Powered Warehouse Management System",
    category: "Backend",
    description:
      "Microservices WMS with five services, role-based security and Kafka-driven inventory flows.",
    details:
      "Five microservices with role-based security (Spring Security + Keycloak), service discovery with Eureka, routing through an API Gateway, inter-service calls via OpenFeign, and Kafka-driven goods receipt, quantity validation, put-away and inventory updates stored in PostgreSQL.",
    tech: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Microservices",
      "Apache Kafka",
      "PostgreSQL",
      "Eureka",
      "API Gateway",
      "OpenFeign",
      "Keycloak",
    ],

    github: "https://github.com/your-username/REPLACE-wms-repo",
    demo: "",
  },
  {
    name: "Outsource Media",
    category: "Frontend",
    description: "Responsive website for a photo and video editing team.",
    details:
      "Responsive layouts and reusable components showcasing the team’s creative services and portfolio across devices, with modern UI design and user-friendly navigation.",
    tech: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
    image: outsoureProjectImg,
    github: "https://github.com/ThizisRKP/Task-16---OutSource-Media-Website",
    demo: "https://outsourcemedia.netlify.app/",
  },
];
