export const certifications = [
  {
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    date: 'Jul 2026',
    url: 'https://www.credly.com/badges/db1e4bd1-aca2-4a97-a4ef-6a32b1a8e601',
  },
  {
    name: 'Multi-Cloud Blue Team Analyst',
    issuer: 'CyberWarfare Labs',
    date: 'Apr 2026',
    url: 'https://labs.cyberwarfare.live/credential/achievement/69d4a30440705472a175935a',
  },
  {
    name: 'Introduction to OSINT',
    issuer: 'Blue Team',
    date: 'Apr 2026',
    url: null, // TODO: add link
  },
  {
    name: 'Introduction to IAM',
    issuer: 'BlackBerry',
    date: 'Dec 2025',
    url: null, // TODO: add link
  },
];

export const competitions = [
  {
    name: "Atur Kreatif '26 CTF",
    result: '2nd place',
    detail: 'Web exploitation and forensics. Team REDxPLOIT.',
    date: '2026',
  },
  {
    name: 'MCMC Intervarsity Cyber Forensics Challenge',
    result: '45 of 57 solved, 690 points',
    detail: `Memory forensics in Volatility, reading PowerShell used for UAC bypass, and
      reversing samples to find implants left behind and how they persisted and called home.`,
    date: '2025',
  },
];

export const education = [
  {
    school: 'USIM',
    qualification: 'BCompSc, Information Security & Assurance',
    period: 'Oct 2023 – Aug 2026',
    detail: "CGPA 3.47. Dean's List in semesters 4, 6 and 7.",
  },
  {
    school: 'USIM',
    qualification: 'Foundation in Accounting & Muamalat',
    period: 'Aug 2021 – Aug 2022',
    detail: 'CGPA 3.10',
  },
];

// `icon` maps to a key in the icon set at the top of src/pages/index.astro.
export const skills = [
  {
    group: 'Detection',
    icon: 'radar',
    items: 'Splunk and SPL, log correlation, MITRE ATT&CK, incident response basics',
  },
  {
    group: 'Forensics',
    icon: 'search',
    items: 'Volatility, FTK Imager, Wireshark, OSINT',
  },
  {
    group: 'Offensive',
    icon: 'target',
    items: 'Burp Suite, Nmap, Kali Linux',
  },
  {
    group: 'Cloud and code',
    icon: 'cloud',
    items: 'AWS EC2, CloudWatch, VPC Flow Logs, Python, MySQL, React, Linux and SSH, Git',
  },
];
