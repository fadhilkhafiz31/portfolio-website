// The main project. Nothing here goes beyond what you actually did.
//
// SCREENSHOTS: each step takes an optional `image`. Drop files in public/shots/
// and set the path (e.g. '/shots/splunk-bruteforce.png'). When `image` is null
// the step renders the `code` block instead, so the page works either way.

export const featured = {
  name: 'SecureBank',
  tagline: 'AWS attack and Splunk detection lab',
  repo: 'https://github.com/fadhilkhafiz31/aws-bruteforce-splunk/tree/feat/log-enrichment-postexploit',

  summary: `A bank login app on an EC2 instance behind Caddy. I attacked it from Kali,
    then wrote the detections for what I had just done. 54 login attempts, one success
    on attempt 52.`,

  steps: [
    {
      label: 'Attack',
      title: 'Brute force from Kali',
      body: `Plain Python against my own EC2 instance. The reverse proxy made it less plain:
        traffic arrives through Caddy, so the real source IP has to come out of forwarded
        headers. Read it off the connection instead and every attempt looks like it came
        from your own server.`,
      image: null, // e.g. '/shots/attack-terminal.png'
      alt: 'Terminal output from the brute force script',
      code: null,
    },
    {
      label: 'Logging',
      title: 'Logs built for querying',
      body: `Two destinations, a JSON file and a MySQL audit table. Every row carries event ID,
        severity, user agent, source IP and timestamp. I picked those fields by asking what a
        query would need later, not what was quick to write.`,
      image: null, // e.g. '/shots/mysql-audit-table.png'
      alt: 'MySQL audit table rows showing failed login attempts',
      code: null,
    },
    {
      label: 'Detection',
      title: 'Three detections in Splunk',
      body: `Each one mapped to a MITRE ATT&CK technique. The token replay case is the one
        worth arguing about: the token is valid, the session is real, and the only thing
        wrong is where it arrived from.`,
      image: null, // e.g. '/shots/splunk-token-replay.png'
      alt: 'Splunk search results for the token replay detection',
      code: `index=securebank sourcetype=auth
| stats values(src_ip) as ips
        dc(src_ip) as ip_count
        by session_token
| where ip_count > 1`,
    },
  ],

  detections: [
    {
      technique: 'T1110.001',
      name: 'Password guessing',
      logic: 'Failed logins per source IP over a rolling window',
    },
    {
      technique: 'T1078',
      name: 'Valid accounts',
      logic: 'A success that follows a burst of failures from the same IP',
    },
    {
      technique: 'T1550.001',
      name: 'Token replay',
      logic: 'A valid session token arriving from a different IP than it was issued to',
    },
  ],

  // Honest limitation. Keep this. It is the part interviewers ask about.
  caveat: `The thresholds are static. A real environment would need them tuned per user
    or per endpoint, and my traffic volume is too low to know what normal looks like.`,

  stack: [
    'AWS EC2',
    'CloudWatch',
    'VPC Flow Logs',
    'Splunk',
    'MySQL',
    'Caddy',
    'Kali Linux',
    'Python',
  ],
};
