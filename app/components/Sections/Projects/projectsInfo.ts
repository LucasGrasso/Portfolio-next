type Project = {
  title: string;
  description: string;
  url: string;
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Solidity Scale Codec",
    description: "An implementation of SCALE codec in Solidity.",
    url: "https://www.npmjs.com/package/solidity-scale-codec",
    tags: ["Blockchain", "Solidity", "Polkadot"],
  },
  {
    title: "AITNODE",
    description:
      "Adaptive Integration Time for Neural ODEs, learning how much computation each input needs.",
    url: "https://ait.lucasgrasso.com.ar/",
    tags: ["Machine Learning", "Neural ODEs", "Python"],
  },
  {
    title: "K-Bandits",
    description:
      "K-bandits and concentration inequalities, my final project for the Probability Theory course at UBA.",
    url: "https://kbandits.lucasgrasso.com.ar",
    tags: ["Machine Learning", "Probability", "Julia"],
  },
  {
    title: "Attention Is All You Need",
    description:
      "A simple Julia implementation of the attention mechanism, based on the paper by Vaswani et al. (2017).",
    url: "https://github.com/LucasGrasso/all-you-need-is-attention",
    tags: ["Machine Learning", "Attention", "Julia"],
  },
  {
    title: "ERC-5516",
    description:
      "An interface for non-transferable, multi-owned NFTs binding to Ethereum accounts.",
    url: "https://eips.ethereum.org/EIPS/eip-5516",
    tags: ["Blockchain", "Solidity"],
  },
  {
    title: "GIC",
    description:
      "A First Order Logic based Programming language + SLD resolution engine.",
    url: "https://github.com/LucasGrasso/gic",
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

export { projects, type Project, tags };
