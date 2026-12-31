export const portfolio = {
  name: 'Kawsar Anwar',
  callsign: 'Raven',
  location: 'Savar / Dhaka · Gopalganj, Bangladesh',
  degree: 'Final-year B.Sc. in Electrical & Electronic Engineering',
  institution: 'Gopalganj Science and Technology University',
  session: '21–22 session',
  email: {
    user: ['kawsar', '21eee033'].join('.'),
    domain: ['gstu', 'edu', 'bd'].join('.'),
  },
  disciplines: [
    { code: '01', title: 'Silicon verification', detail: 'SystemVerilog · UVM · assertions' },
    { code: '02', title: 'Edge intelligence', detail: 'TinyML · embedded inference · sensing' },
    { code: '03', title: 'Computational matter', detail: 'First-principles materials · optoelectronics' },
    { code: '04', title: 'Graduate research', detail: 'International fellowships · interdisciplinary labs' },
  ],
  projects: [
    {
      id: 'materials',
      index: '01 / THESIS',
      title: 'Matter, tuned at the halide site',
      summary: 'Computational study of mixed-halide InGeI(3-x)Br(x) and the layered compound Sr₃AsI₃.',
      detail:
        'A thesis direction at the intersection of structural stability and electronic behavior. The lab control below visualizes bromide substitution as a tunable composition rather than a static formula.',
      stack: ['Computational materials', 'InGeI(3-x)Br(x)', 'Sr₃AsI₃'],
      signal: 'RESEARCH / MATERIALS',
      accent: 'cyan',
    },
    {
      id: 'agent',
      index: '02 / AI SYSTEMS',
      title: 'A travel desk that can reason',
      summary: 'An AMD AI Academy travel and logistics agent built around structured tools and local inference.',
      detail:
        'PydanticAI orchestration, vLLM serving Qwen3-30B-A3B, and MCP integrations turn itinerary questions into traceable, structured actions.',
      stack: ['PydanticAI', 'vLLM · Qwen3-30B-A3B', 'MCP'],
      signal: 'AGENT SYSTEMS / 2025',
      accent: 'amber',
    },
    {
      id: 'gesture',
      index: '03 / COMPUTER VISION',
      title: 'A cursor, without the mouse',
      summary: 'A hand-gesture mouse that maps live landmarks to precise desktop input.',
      detail:
        'MediaPipe landmark tracking and OpenCV processing drive a PyAutoGUI control layer—an experiment in making camera-based interaction feel direct.',
      stack: ['MediaPipe', 'OpenCV', 'PyAutoGUI'],
      signal: 'INTERACTION / REAL TIME',
      accent: 'cyan',
    },
    {
      id: 'iot',
      index: '04 / EMBEDDED',
      title: 'Sensors, connected end to end',
      summary: 'ESP32 / ESP8266 and DS18B20 sensing, visualized through Node-RED and Arduino workflows.',
      detail:
        'A practical embedded systems thread spanning sensor acquisition, wireless microcontrollers, and readable monitoring dashboards.',
      stack: ['ESP32 · ESP8266', 'DS18B20', 'Node-RED · Arduino'],
      signal: 'HARDWARE / TELEMETRY',
      accent: 'amber',
    },
  ],
  builds: [
    { name: 'SYB', type: 'Independent build' },
    { name: 'SPC', type: 'Independent build' },
    { name: 'RefunderX', type: 'Product experiment' },
    { name: 'TBEI + TICI', type: 'Industrial training' },
  ],
  leadership: [
    {
      period: 'NOW',
      role: 'General Secretary',
      group: 'Physics & Science Society Club (PSSC)',
      note: 'Building the systems that help a curious campus community meet, learn, and make.',
    },
    {
      period: 'FORMER',
      role: 'Class Representative',
      group: 'EEE · 21–22 session',
      note: 'A student-facing role in the everyday coordination of an engineering cohort.',
    },
    {
      period: '2026',
      role: 'Co-organizer',
      group: 'Electro Surge-2026',
      note: 'Helping bring the university’s engineering community together around its flagship event.',
    },
  ],
  notes: [
    { label: 'On repeat', value: 'Folk & soft rock' },
    { label: 'A line to return to', value: 'Jibanananda Das' },
    { label: 'Side quest', value: 'Building a chess tracker' },
    { label: 'Learning now', value: 'Mandarin, one character at a time' },
  ],
} as const

export const emailAddress = () => `${portfolio.email.user}@${portfolio.email.domain}`
