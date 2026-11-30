import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MACHINE_SAFETY_MEMORY,
  MACHINES,
  mapQuestionToTopic,
  retrieveMachineSafetyAnswer,
} from './machineMemory.ts';
import type { MachineId, SafetyTopicId } from '../types/safety.ts';

const REQUIRED_TOPICS: SafetyTopicId[] = [
  'pre-operation',
  'ppe',
  'machine-guards',
  'emergency-stop',
  'cleaning',
  'common-hazards',
  'daily-checks',
];

test('each machine has all 7 structured DEMO ONLY safety topics', () => {
  for (const machine of MACHINES) {
    const entries = MACHINE_SAFETY_MEMORY[machine.id];
    assert.equal(entries.length, 7, `${machine.id} should have 7 topics`);
    for (const topicId of REQUIRED_TOPICS) {
      const entry = entries.find((e) => e.topicId === topicId);
      assert.ok(entry, `${machine.id} missing topic ${topicId}`);
      assert.ok(entry.documentTitle.includes('DEMO ONLY'));
      assert.ok(entry.points.en.length >= 3);
      assert.ok(entry.points.hi.length >= 3);
      assert.ok(entry.points.gu.length >= 3);
    }
  }
});

test('matches varied English phrasings to the correct safety topics', () => {
  const cases: Array<[string, SafetyTopicId]> = [
    ['What checks should I do before operating?', 'pre-operation'],
    ['Do I need safety glasses and steel-toe boots?', 'ppe'],
    ['Can I open the enclosure door while running?', 'machine-guards'],
    ['Where is the red emergency stop button?', 'emergency-stop'],
    ['How do I clean metal swarf without hurting my hands?', 'cleaning'],
    ['What are the main dangers or entanglement risks?', 'common-hazards'],
    ['What is on the daily shift checklist?', 'daily-checks'],
  ];

  for (const [question, expectedTopic] of cases) {
    const mapped = mapQuestionToTopic(question, 'cnc-lathe');
    assert.equal(mapped, expectedTopic, `Expected "${question}" -> ${expectedTopic}`);

    const result = retrieveMachineSafetyAnswer('cnc-lathe', question, 'en');
    assert.equal(result.found, true);
    assert.equal(result.machineName, 'CNC Lathe');
    assert.equal(result.sourceDocument, 'CNC Lathe Safety Manual (DEMO ONLY)');
    assert.ok(result.explanation.length > 10);
    assert.ok(result.points.length >= 3);
  }
});

test('scopes answers strictly to the selected machine', () => {
  const query = 'Should I wear gloves and what PPE is needed?';

  const cncLathe = retrieveMachineSafetyAnswer('cnc-lathe', query, 'en');
  assert.equal(cncLathe.found, true);
  assert.equal(cncLathe.machineName, 'CNC Lathe');
  assert.equal(cncLathe.sourceDocument, 'CNC Lathe Safety Manual (DEMO ONLY)');

  const cncMilling = retrieveMachineSafetyAnswer('cnc-milling', query, 'en');
  assert.equal(cncMilling.found, true);
  assert.equal(cncMilling.machineName, 'CNC Milling');
  assert.equal(cncMilling.sourceDocument, 'CNC Milling Safety Manual (DEMO ONLY)');

  const convLathe = retrieveMachineSafetyAnswer('conventional-lathe', query, 'en');
  assert.equal(convLathe.found, true);
  assert.equal(convLathe.machineName, 'Conventional Lathe');
  assert.equal(convLathe.sourceDocument, 'Conventional Lathe Safety Manual (DEMO ONLY)');
  assert.ok(
    convLathe.points.some((p) => p.includes('Do NOT wear gloves')),
    'Conventional Lathe PPE must warn against wearing gloves'
  );

  // Cross-machine isolation: asking about CNC Milling while CNC Lathe is selected
  const crossMachine = retrieveMachineSafetyAnswer(
    'cnc-lathe',
    'What PPE is required for CNC Milling?',
    'en'
  );
  assert.equal(crossMachine.found, false);
  assert.ok(crossMachine.explanation.includes('STOP'));
});

test('supports Hindi and Gujarati questions across machines', () => {
  const hindiCases: Array<[MachineId, string]> = [
    ['cnc-lathe', 'शुरू करने से पहले मुझे क्या जांचना चाहिए?'],
    ['cnc-milling', 'क्या मैं बुरादा साफ करने के लिए हवा का उपयोग कर सकता हूँ?'],
    ['conventional-lathe', 'कन्वेंशनल लेथ पर चक की और गार्ड के क्या नियम हैं?'],
  ];

  for (const [machineId, question] of hindiCases) {
    const res = retrieveMachineSafetyAnswer(machineId, question, 'hi');
    assert.equal(res.found, true, `Hindi query failed for ${machineId}: ${question}`);
    assert.ok(res.points.length >= 3);
  }

  const gujaratiCases: Array<[MachineId, string]> = [
    ['cnc-lathe', 'CNC લેથ પરથી ધાતુના ટુકડા કેવી રીતે સાફ કરવા?'],
    ['cnc-milling', 'CNC મિલિંગ પર ઇમરજન્સી સ્ટોપ બટન વિશે શું જાણવું?'],
    ['conventional-lathe', 'શું મારે મોજા પહેરવા જોઈએ?'],
  ];

  for (const [machineId, question] of gujaratiCases) {
    const res = retrieveMachineSafetyAnswer(machineId, question, 'gu');
    assert.equal(res.found, true, `Gujarati query failed for ${machineId}: ${question}`);
    assert.ok(res.points.length >= 3);
  }
});

test('rejects unsupported operating, programming, electrical repair, and medical questions', () => {
  const unsupportedQuestions = [
    'What RPM and feed rate should I use for stainless steel?',
    'How do I write a G-code threading program?',
    'How do I fix the internal electrical wiring?',
    'What medicine or ointment should I put on a hand cut?',
    'What is the weather forecast today?',
    '',
  ];

  for (const question of unsupportedQuestions) {
    const res = retrieveMachineSafetyAnswer('cnc-lathe', question, 'en');
    assert.equal(res.found, false, `Should NOT match: "${question}"`);
    assert.equal(res.points.length, 0);
    assert.ok(res.explanation.includes('STOP'));
    assert.ok(res.explanation.toLowerCase().includes('supervisor'));
  }

  const hindiUnsupported = retrieveMachineSafetyAnswer(
    'cnc-milling',
    'जी कोड प्रोग्रामिंग कैसे करें?',
    'hi'
  );
  assert.equal(hindiUnsupported.found, false);
  assert.ok(hindiUnsupported.explanation.includes('सुपरवाइज़र'));

  const gujaratiUnsupported = retrieveMachineSafetyAnswer(
    'conventional-lathe',
    'હાથ કપાય તો કઈ દવા લગાવવી?',
    'gu'
  );
  assert.equal(gujaratiUnsupported.found, false);
  assert.ok(gujaratiUnsupported.explanation.includes('સુપરવાઇઝર'));
});
