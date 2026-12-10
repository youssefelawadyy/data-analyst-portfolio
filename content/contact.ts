export type ContactChannel = { label: string; href: string };

export const contactChannels: readonly [ContactChannel, ...ContactChannel[]] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/youssef-ahmed-36119924b/" },
  { label: "Email", href: "mailto:youssef.elawady03@gmail.com" },
  { label: "GitHub", href: "https://github.com/youssefelawadyy" },
];

export const footerIdentity = {
  name: "Youssef Ahmed",
  copyrightYear: 2026,
};
