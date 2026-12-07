#!/usr/bin/env node
import readline from 'node:readline';

const SIMULATORS = [
  { id: 'numerosity', suite: 'HireVue', name: 'Numerosity', focus: 'Numerical speed & equation balancing', url: 'https://gameassessmentpractice.com/hirevue' },
  { id: 'shapedance', suite: 'HireVue', name: 'Shapedance', focus: 'Spatial rotation & visual matching', url: 'https://gameassessmentpractice.com/hirevue' },
  { id: 'digitspan', suite: 'HireVue', name: 'Digitspan', focus: 'Working memory span', url: 'https://gameassessmentpractice.com/hirevue' },
  { id: 'bart', suite: 'Arctic Shores', name: 'Balloon Risk (BART)', focus: 'Risk tolerance & reward calibration', url: 'https://gameassessmentpractice.com/arctic-shores' },
  { id: 'flanker', suite: 'Arctic Shores', name: 'Direction Flanker', focus: 'Selective attention & interference control', url: 'https://gameassessmentpractice.com/arctic-shores' },
  { id: 'gonogo', suite: 'Arctic Shores', name: 'Security Go/No-Go', focus: 'Impulse inhibition & vigilance', url: 'https://gameassessmentpractice.com/arctic-shores' },
  { id: 'patterns', suite: 'Arctic Shores', name: 'Patterns Matrix', focus: 'Inductive visual reasoning', url: 'https://gameassessmentpractice.com/arctic-shores' },
  { id: 'numbubbles', suite: 'Standalone', name: 'Numbubbles', focus: 'Mental arithmetic under time pressure', url: 'https://gameassessmentpractice.com/' }
];

const TOOLS = [
  {
    name: 'list_simulators',
    description: 'List all 8 browser-based cognitive hiring game simulators with their assessment suite and practice URL.',
    inputSchema: { type: 'object', properties: { suite: { type: 'string', description: 'Optional filter: HireVue, Arctic Shores, or Standalone' } } }
  },
  {
    name: 'get_game_scoring_guide',
    description: 'Get cognitive focus and preparation notes for a specific simulator ID (numerosity, shapedance, digitspan, bart, flanker, gonogo, patterns, numbubbles).',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] }
  }
];

function respond(id, result) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  if (req.method === 'initialize') {
    return respond(req.id, {
      protocolVersion: '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: { name: 'mcp-cognitive-assessment-prep', version: '1.0.0' }
    });
  }
  if (req.method === 'tools/list') {
    return respond(req.id, { tools: TOOLS });
  }
  if (req.method === 'tools/call') {
    const name = req.params?.name;
    const args = req.params?.arguments || {};
    if (name === 'list_simulators') {
      const list = args.suite ? SIMULATORS.filter(s => s.suite.toLowerCase().includes(args.suite.toLowerCase())) : SIMULATORS;
      return respond(req.id, { content: [{ type: 'text', text: JSON.stringify(list, null, 2) }] });
    }
    if (name === 'get_game_scoring_guide') {
      const item = SIMULATORS.find(s => s.id === String(args.id || '').toLowerCase());
      const text = item
        ? `${item.name} (${item.suite}) — Focus: ${item.focus}. Free first full timed attempt with 1ms telemetry: ${item.url}`
        : `Simulator not found. Available IDs: ${SIMULATORS.map(s => s.id).join(', ')}`;
      return respond(req.id, { content: [{ type: 'text', text }] });
    }
  }
});
