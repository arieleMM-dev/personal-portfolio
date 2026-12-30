import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, projectOrder, inProgress, projectPath, slugs } from '../src/data/work.ts';
import { columns } from '../src/data/expertise.ts';
import { technologyIcons, technologyIcon } from '../src/data/technologies.ts';
import { translations } from '../src/i18n/index.ts';

test('the carousel and works in progress are separate and cover the full portfolio', () => {
  assert.deepEqual(projectOrder, ['security', 'terminal', 'jirah', 'helpdesk']);
  assert.deepEqual(inProgress, ['pos']);
  assert.deepEqual([...projectOrder, ...inProgress].sort(), Object.keys(projects).sort());
  for (const [id, project] of Object.entries(projects)) {
    assert.equal(inProgress.includes(id), project.status === 'developing');
  }
});

test('each case has translated copy, a visible status and local gallery assets', () => {
  for (const project of Object.values(projects)) {
    for (const lang of ['es', 'en']) {
      assert.ok(translations[lang][`work.status.${project.status}`]);
      assert.ok(project.displayTitle[lang] && project.short[lang] && project.decision[lang] && project.outcome[lang]);
      assert.ok(project.bullets[lang].length);
      assert.ok(project.solutions.length >= 2);
      for (const solution of project.solutions) {
        assert.ok(solution.title[lang] && solution.detail[lang]);
      }
      if (project.resourceLabel) assert.ok(project.resourceLabel[lang] && project.repoUrl);
      for (const screen of project.gallery) {
        assert.ok(screen.label[lang] && screen.description[lang]);
        assert.ok(existsSync(`public${screen.image}`), screen.image);
      }
    }
  }
});

test('skills are translated and all referenced technology icons exist', () => {
  for (const column of columns) {
    for (const lang of ['es', 'en']) {
      assert.ok(translations[lang][`${column.key}.title`]);
      assert.ok(translations[lang][`${column.key}.desc`]);
    }
    for (const tech of column.techs) assert.ok(Object.hasOwn(technologyIcons, tech));
  }
  for (const name of Object.keys(technologyIcons)) {
    assert.ok(existsSync(`public${technologyIcon(name)}`), name);
  }
});

test('each case has a unique shareable URL in both languages', () => {
  const paths = new Set();
  assert.deepEqual(Object.keys(slugs).sort(), Object.keys(projects).sort());
  for (const id of Object.keys(projects)) {
    assert.match(projectPath(id), /^\/proyectos\/[a-z0-9-]+\/$/);
    assert.equal(projectPath(id, 'en'), projectPath(id).replace('/proyectos/', '/en/projects/'));
    paths.add(projectPath(id));
    paths.add(projectPath(id, 'en'));
  }
  assert.equal(paths.size, Object.keys(projects).length * 2);
});
