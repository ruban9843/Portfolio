import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECTS,
  SKILL_GROUPS,
  filterProjects,
  filterSkillGroups,
  validateContactForm,
  validateEmail,
} from './portfolioData';

test('filterSkillGroups filters accurately by category and supports All', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'All').length, SKILL_GROUPS.length);

  const genAiOnly = filterSkillGroups(SKILL_GROUPS, 'Generative AI');
  assert.equal(genAiOnly.length, 1);
  assert.equal(genAiOnly[0].category, 'Generative AI');
  assert.ok(genAiOnly[0].items.includes('MCP'));
});

test('filterProjects filters accurately by category and supports All', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 3);

  const ragProjects = filterProjects(PROJECTS, 'RAG');
  assert.equal(ragProjects.length, 1);
  assert.equal(ragProjects[0].id, 'notebooklm-rag-platform');
});

test('validateEmail rejects empty and malformed inputs and accepts valid addresses', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('ruban@invalid').valid, false);
  assert.equal(validateEmail('ruban984301@gmail.com').valid, true);
});

test('validateContactForm enforces name, email, and message rules', () => {
  const invalid = validateContactForm({
    name: 'R',
    email: 'bad',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Priya Nair',
    email: 'priya@acme.ai',
    message: 'Would love to discuss an Agentic AI engineering role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
