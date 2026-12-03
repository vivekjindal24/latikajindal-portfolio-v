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
    title: "Introduction to Blockchain & Electronic Cash",
    fileName: "Blockchain-Unit-1.pptx",
    path: "/courses/blockchain/Blockchain-Unit-1.pptx",
  },
  {
    id: "unit-2",
    unit: "Unit II",
    title: "History of Blockchain",
    fileName: "Blockchain-Unit-2.pptx",
    path: "/courses/blockchain/Blockchain-Unit-2.pptx",
  },
  {
    id: "unit-3",
    unit: "Unit III",
    title: "Nakamoto Consensus",
    fileName: "Blockchain-Unit-3.pptx",
    path: "/courses/blockchain/Blockchain-Unit-3.pptx",
  },
  {
    id: "unit-4",
    unit: "Unit IV",
    title: "Blockchain Network",
    fileName: "Blockchain-Unit-4.pptx",
    path: "/courses/blockchain/Blockchain-Unit-4.pptx",
  },
  {
    id: "unit-5",
    unit: "Unit V",
    title: "Blockchain Applications: Financial Sector",
    fileName: "Blockchain-Unit-5.pptx",
    path: "/courses/blockchain/Blockchain-Unit-5.pptx",
  },
];