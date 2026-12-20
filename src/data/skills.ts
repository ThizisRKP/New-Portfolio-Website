export type Category = "Frontend" | "Backend" | "Database" | "Tools";
export interface Skill {
  name: string;
  percentage: number;
  category: Category;
}
// Edit percentages here. They are self-assessed display values, not verified scores.
export const skills: Skill[] = [
  { name: "HTML5", percentage: 95, category: "Frontend" },
  { name: "CSS", percentage: 90, category: "Frontend" },
  { name: "JavaScript (ES6+)", percentage: 80, category: "Frontend" },
  { name: "TypeScript", percentage: 75, category: "Frontend" },
  { name: "React.js", percentage: 82, category: "Frontend" },
  { name: "Tailwind CSS", percentage: 90, category: "Frontend" },
  { name: "Java", percentage: 87, category: "Backend" },
  { name: "Spring Boot", percentage: 88, category: "Backend" },
  { name: "Apache Kafka", percentage: 75, category: "Frontend" },
  { name: "Node.js", percentage: 71, category: "Backend" },
  { name: "Express.js", percentage: 75, category: "Backend" },
  { name: "MongoDB", percentage: 85, category: "Database" },
  { name: "MySQL", percentage: 85, category: "Database" },
  { name: "PostgreSQL", percentage: 85, category: "Database" },
  { name: "Git & GitHub", percentage: 85, category: "Tools" },
];
export const categories: ("All" | Category)[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];
