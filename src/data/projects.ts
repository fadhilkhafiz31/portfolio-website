// Secondary projects. SecureBank is in featured.ts, kept separate on purpose.

export const projects = [
  {
    name: 'SmartStockAI',
    context: 'Final year project, solo',
    repo: 'https://github.com/fadhilkhafiz31/fyp-ims-ai',
    summary: `Inventory system with a chat layer. React and Firestore, with live stock
      updates over onSnapshot, and Dialogflow ES handling the questions. API keys stay
      server side in Cloud Functions rather than shipping to the browser.`,
    stack: ['React', 'Firebase', 'Firestore', 'Cloud Functions', 'Dialogflow ES'],
  },
  {
    name: 'Nmap vulnerability scanner',
    context: 'Ethical Hacking coursework, group project',
    repo: 'https://github.com/fadhilkhafiz31/vulnscan-report',
    summary: `CLI tool that runs Nmap TCP and UDP scans with service detection and turns
      the output into an HTML report. My part was the lxml parser that reads Nmap's XML
      and the Jinja2 templates that render it.`,
    stack: ['Python', 'Nmap', 'lxml', 'Jinja2'],
  },
];
