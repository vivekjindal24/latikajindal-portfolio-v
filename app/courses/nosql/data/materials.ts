export type CourseMaterial = {
  id: string;
  unit: string;
  title: string;
  fileName: string;
  path: string;
};

export const materials: CourseMaterial[] = [
  {
    id: "unit-1",
    unit: "Unit I",
    title: "Introduction to NoSQL Databases",
    fileName: "NoSQL-Unit-1.pptx",
    path: "/courses/nosql/NoSQL-Unit-1.pptx",
  },
  {
    id: "unit-2",
    unit: "Unit II",
    title: "Evaluating NoSQL: Technical and Business Evaluation",
    fileName: "NoSQL-Unit-2.pptx",
    path: "/courses/nosql/NoSQL-Unit-2.pptx",
  },
  {
    id: "unit-3",
    unit: "Unit III",
    title: "Key-Value and Document-Based Databases",
    fileName: "NoSQL-Unit-3.pptx",
    path: "/courses/nosql/NoSQL-Unit-3.pptx",
  },
  {
    id: "unit-4",
    unit: "Unit IV",
    title: "Column-Oriented and Graph-Based Databases",
    fileName: "NoSQL-Unit-4.pptx",
    path: "/courses/nosql/NoSQL-Unit-4.pptx",
  },
  {
    id: "unit-5",
    unit: "Unit V",
    title: "Search Engines and Elasticsearch",
    fileName: "NoSQL-Unit-5.pptx",
    path: "/courses/nosql/NoSQL-Unit-5.pptx",
  },
];
