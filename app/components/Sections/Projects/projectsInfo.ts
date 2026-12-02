type ProjectLink = {
  label: "Paper" | "Report" | "Spec" | "Code" | "Package" | "Site";
  url: string;
};

type Project = {
  title: string;
  description: string;
  links: ProjectLink[];
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Solidity Scale Codec",
    description: "An implementation of SCALE codec in Solidity.",
    links: [
      { label: "Code", url: "https://github.com/LucasGrasso/solidity-scale-codec" },
      { label: "Package", url: "https://www.npmjs.com/package/solidity-scale-codec" },
    ],
    tags: ["Blockchain", "Solidity", "Polkadot"],
  },
  {
    title: "AITNODE",
    description:
      "Adaptive Integration Time for Neural ODEs, learning how much computation each input needs.",
    links: [
      { label: "Paper", url: "https://github.com/LucasGrasso/AIT/blob/main/paper/aitnode.pdf" },
      { label: "Code", url: "https://github.com/LucasGrasso/AIT" },
      { label: "Site", url: "https://ait.lucasgrasso.com.ar/" },
    ],
    tags: ["Machine Learning", "Neural ODEs", "Python"],
  },
  {
    title: "K-Bandits",
    description:
      "K-bandits and concentration inequalities, my final project for the Probability Theory course at UBA.",
    links: [
      { label: "Report", url: "https://github.com/LucasGrasso/superproba-kbandits/blob/main/informe/final_superproba.pdf" },
      { label: "Code", url: "https://github.com/LucasGrasso/superproba-kbandits" },
      { label: "Site", url: "https://kbandits.lucasgrasso.com.ar" },
    ],
    tags: ["Machine Learning", "Probability", "Julia"],
  },
  {
    title: "Attention Is All You Need",
    description:
      "A simple Julia implementation of the attention mechanism, based on the paper by Vaswani et al. (2017).",
    links: [
      { label: "Code", url: "https://github.com/LucasGrasso/all-you-need-is-attention" },
    ],
    tags: ["Machine Learning", "Attention", "Julia"],
  },
  {
    title: "ERC-5516",
    description:
      "An interface for non-transferable, multi-owned NFTs binding to Ethereum accounts.",
    links: [
      { label: "Spec", url: "https://eips.ethereum.org/EIPS/eip-5516" },
      { label: "Code", url: "https://github.com/LucasGrasso/ERC-5516" },
    ],
    tags: ["Blockchain", "Solidity"],
  },
  {
    title: "GIC",
    description:
      "A First Order Logic based Programming language + SLD resolution engine.",
    links: [
      { label: "Code", url: "https://github.com/LucasGrasso/gic" },
    ],
    tags: ["Rust", "Logic Programming", "Interpreters"],
  },
];

const tags = projects.reduce((acc, project) => {
  project.tags.forEach((tag) => {
    if (!acc.includes(tag)) {
      acc.push(tag);
    }
  });
  return acc;
}, [] as string[]);

export { projects, type Project, type ProjectLink, tags };
