// CONFIDENTIALITY
// The i-City work is an internal employer system, not a personal repo.
// Keep it at the architecture level. No hostnames, repo paths, branch names,
// commit hashes or internal URLs. Ask i-City before publishing anything more
// specific than what is written here.

export const experience = [
  {
    company: 'i-City Sdn. Bhd.',
    role: 'Software Engineer Intern, MIS Team',
    period: 'Mar 2026 – Aug 2026',
    location: 'Shah Alam',
    note: 'A software engineering and QA role, not a security one.',
    work: [
      `Rebuilt a robot's browser control backend. It had been polling an unencrypted file;
        I moved it to a TLS/WSS gateway with authentication and a whitelist, so only approved
        commands are reachable instead of the robot's whole control surface.`,
      `Ran UAT on a mobile app release (85+ test cases) and a travel booking portal, using
        boundary value analysis across the pricing tiers. Found an OTP delivery bug on an
        unsupported API method and wrote it up with repro steps.`,
      `Git, GitLab and SSH for source control and deployment. Wrote the SOPs for device
        configuration and troubleshooting.`,
    ],
  },
];
