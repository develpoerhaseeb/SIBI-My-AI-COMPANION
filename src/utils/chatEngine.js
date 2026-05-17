const RESPONSES = [
  'Neural pathways synchronized. Processing your request.',
  'Affirmative. All systems operational and standing by.',
  'I have analyzed the data stream. Here is my assessment.',
  'Command received. Executing protocol sequence now.',
  'My sensors detect optimal conditions for this operation.',
  'The quantum core is stable. Proceeding with analysis.',
  'Data integrity verified. Transmission complete.',
  'I am monitoring all subsystems. No anomalies detected.',
];

export function generateSibiResponse(userText) {
  const lower = userText.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi')) {
    return 'Greetings, operator. Neural link is stable. How may I serve you?';
  }
  if (lower.includes('status') || lower.includes('system')) {
    return 'All primary systems online. CPU, RAM, and network within nominal parameters.';
  }
  if (lower.includes('help')) {
    return 'Available commands: status check, system scan, diagnostics. Use quick actions in the SYSTEM STATUS panel.';
  }
  if (lower.includes('who are you')) {
    return 'I am SIBI — Sentient Intelligence Bio-Interface. Your AI companion and neural link operator.';
  }
  const idx = Math.floor(Math.random() * RESPONSES.length);
  return RESPONSES[idx];
}
