import assert from 'node:assert/strict';
import test from 'node:test';
import type { ComponentType, ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import App, { generateBib, PUBLICATIONS } from './App';

const EXPECTED_ONLINE_DATES = [
  ['10.1016/j.ijar.2026.109878', '2026-11-17'],
  ['10.1016/j.patcog.2026.114879', '2026-09-09'],
  ['10.1016/j.ins.2026.124102', '2026-09-03'],
  ['10.1109/TKDE.2026.3755883', '2026-11-19'],
  ['10.1109/TNNLS.2026.3742896', '2026-10-21'],
  ['10.1109/TFUZZ.2026.3734595', '2026-09-16'],
  ['10.1016/j.ijar.2026.109811', '2026-08-25'],
  ['10.1016/j.ipm.2026.104853', '2026-04-29'],
  ['10.1016/j.ipm.2026.104757', '2026-03-19'],
  ['10.1016/j.knosys.2026.115717', '2026-03-06'],
  ['10.1016/j.inffus.2025.103460', '2025-07-04'],
  ['10.1109/TFUZZ.2025.3608935', '2025-09-12'],
  ['10.1109/TFUZZ.2025.3596689', '2025-08-07'],
  ['10.1016/j.neucom.2025.131152', '2025-08-07'],
  ['10.1016/j.asoc.2025.113464', '2025-06-21'],
  ['10.1016/j.fss.2025.109460', '2025-05-15'],
  ['10.1016/j.knosys.2025.113498', '2025-04-19'],
  ['10.1016/j.fss.2025.109368', '2025-03-12'],
  ['10.1109/TFUZZ.2024.3494864', '2024-11-08'],
  ['10.1016/j.eswa.2024.125705', '2024-11-10'],
  ['10.1016/j.ijar.2024.109320', '2024-11-06'],
  ['10.1016/j.ijar.2024.109271', '2024-08-22'],
  ['10.1016/j.asoc.2024.112111', '2024-08-14'],
  ['10.1016/j.asoc.2024.111779', '2024-05-19'],
  ['10.1016/j.fss.2024.108993', '2024-04-30'],
  ['10.1007/s10489-024-05368-3', '2024-03-13'],
  ['10.1016/j.ijar.2024.109149', '2024-02-22'],
  ['10.1016/j.topol.2024.108829', '2024-01-17'],
  ['10.1016/j.eswa.2023.122965', '2023-12-16'],
  ['10.1016/j.asoc.2023.111066', '2023-11-18'],
  ['10.1016/j.ijar.2023.109075', '2023-10-31'],
  ['10.1109/TETCI.2023.3300303', '2023-08-11'],
  ['10.1016/j.engappai.2023.106509', '2023-06-07'],
  ['10.1016/j.ins.2022.11.154', '2022-12-05'],
  ['10.1016/j.ins.2021.10.080', '2021-11-15'],
  ['10.1016/j.ijar.2022.03.002', '2022-03-14'],
  ['10.1007/s10489-022-03371-0', '2022-04-04'],
] as const;

const extractPublication = (html: string, doi: string) => {
  const start = html.indexOf(`<article data-publication-doi="${doi}"`);
  assert.notEqual(start, -1, `missing publication ${doi}`);

  const end = html.indexOf('</article>', start);
  assert.notEqual(end, -1, `publication ${doi} is not wrapped in an article`);
  return html.slice(start, end);
};

const extractPublicationOrder = (html: string) =>
  Array.from(
    html.matchAll(
      /<article data-publication-doi="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g,
    ),
  ).map(([, doi, publication]) => {
    const year = publication.match(/\((\d{4})\)/)?.[1];
    const onlineDate = publication.match(
      /data-online-date="(\d{4}-\d{2}-\d{2})"/,
    )?.[1];

    assert.ok(year, `${doi} is missing its publication year`);
    assert.ok(onlineDate, `${doi} is missing its online date`);
    return { doi, year, onlineDate };
  });

test('renders an accessible publication search control in the year toolbar', () => {
  const html = renderToStaticMarkup(<App />);

  assert.match(html, /data-publication-search="true"/);
  assert.match(html, /type="search"/);
  assert.match(html, /aria-label="Search publications"/);
  assert.match(html, /placeholder="Title \/ Author \/ Journal"/);
});

test('filters publications by title, author, and journal without case sensitivity', async () => {
  const appModule = (await import('./App')) as unknown as {
    filterPublications?: (
      publications: ReadonlyArray<{
        authors: string;
        doi: string;
        title: string;
        venue: string;
      }>,
      query: string,
    ) => ReadonlyArray<{ doi: string }>;
    PUBLICATIONS: ReadonlyArray<{
      authors: string;
      doi: string;
      title: string;
      venue: string;
    }>;
  };

  assert.equal(typeof appModule.filterPublications, 'function');
  const filterPublications = appModule.filterPublications;
  assert.ok(filterPublications);

  for (const [query, expectedDoi] of [
    ['SELF-REPRESENTATION DISCRIMINATIVE', '10.1016/j.ins.2026.124102'],
    ['  Yangchun Yin  ', '10.1016/j.ins.2026.124102'],
    ['Engineering Applications of Artificial Intelligence', '10.1016/j.engappai.2023.106509'],
  ] as const) {
    assert.deepEqual(
      filterPublications(appModule.PUBLICATIONS, query).map(item => item.doi),
      [expectedDoi],
      `query ${query} must match the expected publication`,
    );
  }

  assert.equal(filterPublications(appModule.PUBLICATIONS, 'no such publication').length, 0);
  assert.equal(filterPublications(appModule.PUBLICATIONS, '   ').length, appModule.PUBLICATIONS.length);
});

test('highlights every literal search match without changing its original casing', async () => {
  const appModule = (await import('./App')) as unknown as {
    highlightPublicationText?: (text: string, query: string) => ReactNode;
  };

  assert.equal(typeof appModule.highlightPublicationText, 'function');
  const highlightPublicationText = appModule.highlightPublicationText;
  assert.ok(highlightPublicationText);

  const repeatedMatch = renderToStaticMarkup(
    <>{highlightPublicationText('Mingjie Cai*, Mingjie Cai', '  mingjie cai  ')}</>,
  );
  assert.equal(
    repeatedMatch.match(/data-search-highlight="true"/g)?.length,
    2,
  );
  assert.match(repeatedMatch, />Mingjie Cai<\/mark>\*/);

  const literalSpecialCharacter = renderToStaticMarkup(
    <>{highlightPublicationText('Mingjie Cai*', 'Cai*')}</>,
  );
  assert.match(literalSpecialCharacter, />Cai\*<\/mark>/);

  const noQuery = renderToStaticMarkup(
    <>{highlightPublicationText('Pattern Recognition', '   ')}</>,
  );
  assert.doesNotMatch(noQuery, /data-search-highlight/);
});

test('renders all newly requested publications', () => {
  const html = renderToStaticMarkup(<App />);

  const patternRecognition = extractPublication(
    html,
    '10.1016/j.patcog.2026.114879',
  );
  assert.match(patternRecognition, /Liangzhou Chen, Mingjie Cai\*, Chaoqun Huang/);
  assert.match(patternRecognition, /Contrastive label enhancement-based multi-label feature selection/);
  assert.match(patternRecognition, /Pattern Recognition/);
  assert.match(patternRecognition, /183 \(2027\) 114879/);

  const informationSciences = extractPublication(
    html,
    '10.1016/j.ins.2026.124102',
  );
  assert.match(informationSciences, /Yangchun Yin, Ruihui Xu\*, Chaoqun Huang\*, Mingjie Cai/);
  assert.match(informationSciences, /Self-representation discriminative graph learning for supervised feature selection/);
  assert.match(informationSciences, /Information Sciences/);
  assert.match(informationSciences, /760 \(2027\) 124102/);

  const approximateReasoning = extractPublication(
    html,
    '10.1016/j.ijar.2026.109811',
  );
  assert.match(approximateReasoning, /Jiaxin Zhan, Chaoqun Huang, Mingjie Cai\*, Hamido Fujita/);
  assert.match(approximateReasoning, /Granular ball-based evolutionary game consensus for large-scale data with fuzzy social networks/);
  assert.match(approximateReasoning, /International Journal of Approximate Reasoning/);
  assert.match(approximateReasoning, /199 \(2026\) 109811/);
  assert.match(approximateReasoning, /github\.com\/JustinaZhan\/GBLSGDM/);

  const informationProcessing = extractPublication(
    html,
    '10.1016/j.ipm.2026.104853',
  );
  assert.match(informationProcessing, /Gongao Qi, Xiangnan Zhou\*, Chaoqun Huang/);
  assert.match(informationProcessing, /Label distribution-driven semantic discrimination enhanced hashing for cross-modal retrieval/);
  assert.match(informationProcessing, /Information Processing &amp; Management/);
  assert.match(informationProcessing, /63 \(2026\) 104853/);
  assert.match(informationProcessing, /github\.com\/GongaoQi\/L3DEH/);
});

test('renders the two newly requested IEEE early access publications', () => {
  const html = renderToStaticMarkup(<App />);

  const neuralNetworks = extractPublication(
    html,
    '10.1109/TNNLS.2026.3742896',
  );
  assert.match(neuralNetworks, /Manyu Wang, Chaoqun Huang, Mingjie Cai\*/);
  assert.match(neuralNetworks, /GDSMVC: Gated disentanglement with structural and semantic constraints for deep multiview clustering/);
  assert.match(neuralNetworks, /IEEE Transactions on Neural Networks and Learning Systems/);
  assert.match(neuralNetworks, /\(2027\) 1-12/);
  assert.match(neuralNetworks, /Online: 2026-10-21/);

  const fuzzySystems = extractPublication(
    html,
    '10.1109/TFUZZ.2026.3734595',
  );
  assert.match(fuzzySystems, /Jiaxin Zhan, Mingjie Cai\*, Chaoqun Huang/);
  assert.match(fuzzySystems, /Reinforcement learning integrated with K-means clustering for consensus optimization with fuzzy preference relations/);
  assert.match(fuzzySystems, /IEEE Transactions on Fuzzy Systems/);
  assert.match(fuzzySystems, /34 \(2026\) 3890-3904/);
  assert.match(fuzzySystems, /Online: 2026-09-16/);
});

test('renders the two attached publications with verified metadata', () => {
  const html = renderToStaticMarkup(<App />);

  const outlierDetection = extractPublication(
    html,
    '10.1016/j.ijar.2026.109878',
  );
  assert.match(outlierDetection, /Haoran Bian, Ruihui Xu\*, Chaoqun Huang\*, Mingjie Cai/);
  assert.match(outlierDetection, /SE-MGFPR: Symmetric-entropy-guided multi-granularity fuzzy similarity fusion for PageRank-based outlier detection/);
  assert.match(outlierDetection, /International Journal of Approximate Reasoning/);
  assert.match(outlierDetection, /201 \(2027\) 109878/);
  assert.match(outlierDetection, /Online: 2026-11-17/);

  const densityClustering = extractPublication(
    html,
    '10.1109/TKDE.2026.3755883',
  );
  assert.match(densityClustering, /Bin Yu\*, Mengyuan Jin, Mingjie Cai\*/);
  assert.match(densityClustering, /Density adaptive clustering via feature reconstructed information granules/);
  assert.match(densityClustering, /IEEE Transactions on Knowledge and Data Engineering/);
  assert.match(densityClustering, /\(2027\) 1-14/);
  assert.match(densityClustering, /Online: 2026-11-19/);
});

test('keeps the attached publications BibTeX aligned with their displayed metadata', () => {
  const densityClustering = PUBLICATIONS.find(
    publication => publication.doi === '10.1109/TKDE.2026.3755883',
  );
  const outlierDetection = PUBLICATIONS.find(
    publication => publication.doi === '10.1016/j.ijar.2026.109878',
  );

  assert.ok(densityClustering);
  assert.ok(outlierDetection);

  const densityBib = generateBib(densityClustering);
  assert.match(densityBib, /title=\{Density adaptive clustering via feature reconstructed information granules\}/);
  assert.match(densityBib, /journal=\{IEEE Transactions on Knowledge and Data Engineering\}/);
  assert.match(densityBib, /pages=\{1--14\}/);
  assert.match(densityBib, /doi=\{10\.1109\/TKDE\.2026\.3755883\}/);

  const outlierBib = generateBib(outlierDetection);
  assert.match(outlierBib, /title=\{\{SE-MGFPR\}: Symmetric-entropy-guided multi-granularity fuzzy similarity fusion for \{PageRank\}-based outlier detection\}/);
  assert.match(outlierBib, /volume=\{201\}/);
  assert.match(outlierBib, /pages=\{109878\}/);
  assert.match(outlierBib, /doi=\{10\.1016\/j\.ijar\.2026\.109878\}/);
});

test('renders a small online date after the links for every displayed publication', () => {
  const html = renderToStaticMarkup(<App />);

  assert.equal(
    (html.match(/data-online-date=/g) ?? []).length,
    EXPECTED_ONLINE_DATES.length,
  );

  for (const [doi, onlineDate] of EXPECTED_ONLINE_DATES) {
    const publication = extractPublication(html, doi);
    const dateAttributePosition = publication.indexOf(
      `data-online-date="${onlineDate}"`,
    );
    const datePosition = publication.lastIndexOf(
      '<time ',
      dateAttributePosition,
    );
    const finalLinkPosition = Math.max(
      publication.lastIndexOf('</a>'),
      publication.lastIndexOf('</button>'),
    );

    assert.notEqual(datePosition, -1, `${doi} has the wrong online date`);
    assert.ok(
      datePosition > finalLinkPosition,
      `${doi} must show its online date after its final link`,
    );
    assert.match(
      publication.slice(datePosition),
      new RegExp(`class="[^"]*text-\\[11px\\][^"]*text-slate-500[^"]*"[^>]*>Online: ${onlineDate}`),
      `${doi} must render its online date as accessible muted small text`,
    );
  }
});

test('sorts publication years descending and online dates descending within each year', () => {
  const publications = extractPublicationOrder(renderToStaticMarkup(<App />));

  for (let index = 1; index < publications.length; index += 1) {
    const previous = publications[index - 1];
    const current = publications[index];

    assert.ok(
      previous.year >= current.year,
      `${current.doi} (${current.year}) must not appear after an older publication year`,
    );

    if (previous.year === current.year) {
      assert.ok(
        previous.onlineDate >= current.onlineDate,
        `${current.doi} must appear after later online dates in ${current.year}`,
      );
    }
  }
});

test('omits the three removed 2024 publications', () => {
  const html = renderToStaticMarkup(<App />);

  for (const doi of [
    '10.1109/TFUZZ.2024.3397808',
    '10.1016/j.fss.2024.108860',
    '10.1016/j.inffus.2023.102137',
  ]) {
    assert.equal(html.indexOf(`data-publication-doi="${doi}"`), -1, `${doi} should be removed`);
  }
});

test('renders the verified page ranges from the published papers', () => {
  const html = renderToStaticMarkup(<App />);

  assert.match(
    extractPublication(html, '10.1109/TETCI.2023.3300303'),
    /8 \(2024\) 288-299/,
  );
  assert.match(
    extractPublication(html, '10.1016/j.ins.2022.11.154'),
    /622 \(2023\) 710-731/,
  );
  assert.match(
    extractPublication(html, '10.1016/j.ins.2021.10.080'),
    /583 \(2022\) 33-55/,
  );
});

test('keeps corrected publication years aligned with their BibTeX years', async () => {
  const html = renderToStaticMarkup(<App />);
  const engineeringApplications = extractPublication(
    html,
    '10.1016/j.engappai.2023.106509',
  );
  assert.match(engineeringApplications, /124 \(2023\) 106509/);

  const appModule = (await import('./App')) as unknown as {
    PUBLICATIONS?: ReadonlyArray<{
      authors: string;
      bib?: string;
      doi: string;
      pages?: string;
      title: string;
      venue: string;
      volume?: string;
      year: string;
    }>;
    generateBib?: (publication: {
      authors: string;
      bib?: string;
      pages?: string;
      title: string;
      venue: string;
      volume?: string;
      year: string;
    }) => string;
  };

  assert.ok(appModule.PUBLICATIONS, 'publication data must be reusable');
  assert.equal(typeof appModule.generateBib, 'function');

  for (const [doi, expectedYear] of [
    ['10.1016/j.engappai.2023.106509', '2023'],
  ] as const) {
    const publication = appModule.PUBLICATIONS.find((item) => item.doi === doi);
    assert.ok(publication, `missing publication ${doi}`);
    assert.equal(publication.year, expectedYear);
    assert.match(
      appModule.generateBib(publication),
      new RegExp(`year\\s*=\\s*\\{${expectedYear}\\}`),
      `${doi} must copy the same year shown on the page`,
    );
  }
});

test('groups members into teachers, PhD students, master students, and alumni', async () => {
  const appModule = (await import('./App')) as unknown as {
    GroupMembersPage?: ComponentType;
  };

  assert.equal(typeof appModule.GroupMembersPage, 'function');
  const GroupMembersPage = appModule.GroupMembersPage;
  assert.ok(GroupMembersPage);

  const html = renderToStaticMarkup(<GroupMembersPage />);
  const extractSection = (section: string) => {
    const start = html.indexOf(`<section data-member-section="${section}"`);
    assert.notEqual(start, -1, `missing ${section} member section`);
    const end = html.indexOf('</section>', start);
    assert.notEqual(end, -1, `${section} member section is not closed`);
    return html.slice(start, end);
  };

  const teachers = extractSection('teachers');
  const phdStudents = extractSection('phd-students');
  const masterStudents = extractSection('master-students');
  const alumni = extractSection('alumni');

  for (const name of ['Mingjie Cai', 'Chaoqun Huang', 'Feng Xu', 'Zhenhua Jia', 'Qiong Liu']) {
    assert.match(teachers, new RegExp(name));
  }
  assert.equal((teachers.match(/<img /g) ?? []).length, 5);
  assert.match(teachers, /href="https:\/\/chaoqunh\.github\.io"/);

  for (const name of [
    'Jiaxin Zhan',
    'Gongao Qi',
    'Ruihui Xu',
    'Liangzhou Chen',
    'Chenxing Jia',
    'Chutian Zhou',
    'Ziran Wang',
  ]) {
    assert.match(phdStudents, new RegExp(name));
  }
  assert.equal((phdStudents.match(/<img /g) ?? []).length, 7);
  assert.match(phdStudents, /href="https:\/\/justinazhan\.github\.io\/"/);
  assert.match(phdStudents, /src="\/images\/qigongao\.jpg"/);
  assert.match(phdStudents, /href="https:\/\/tctyqga\.github\.io"/);
  assert.match(phdStudents, /href="https:\/\/ruihuixucn\.github\.io\/"/);
  assert.match(phdStudents, /href="https:\/\/chenliangzhou0402\.github\.io\/"/);
  assert.match(phdStudents, /href="https:\/\/jchenxing\.github\.io\/"/);
  assert.match(phdStudents, /src="\/images\/wangziran\.jpg"/);
  assert.match(phdStudents, /href="https:\/\/github\.com\/Ragnaros3"/);
  assert.match(phdStudents, /href="https:\/\/chutianzhou\.github\.io\/"/);
  assert.ok(
    phdStudents.indexOf('Jiaxin Zhan') < phdStudents.indexOf('Gongao Qi') &&
      phdStudents.indexOf('Gongao Qi') < phdStudents.indexOf('Ruihui Xu'),
  );
  assert.ok(phdStudents.indexOf('Chutian Zhou') < phdStudents.indexOf('Ziran Wang'));

  for (const name of [
    'Haoran Bian',
    'Wuchong Zhang',
    'Xiaofei Liu',
    'Zhijie Tang',
    'Daochao Tian',
    'Qikai Wei',
  ]) {
    assert.match(masterStudents, new RegExp(name));
  }
  assert.doesNotMatch(masterStudents, /<img /);
  assert.doesNotMatch(masterStudents, /Shungang Jiang/);
  assert.doesNotMatch(masterStudents, /Ziran Wang/);
  assert.match(masterStudents, /<ul /);
  assert.equal((masterStudents.match(/<li /g) ?? []).length, 6);

  for (const name of [
    'Dan Yang',
    'Zhishan Wu',
    'Lu Gao',
    'Haichao Wang',
    'Mei Yan',
    'Dongying Qi',
    'Jiangyuan Wang',
    'Heng Lv',
    'Manyu Wang',
    'Mingzhe Yan',
    'Xufei Guo',
    'Yizhu Li',
  ]) {
    assert.match(alumni, new RegExp(name));
  }
  assert.doesNotMatch(alumni, /<img /);
  assert.match(alumni, /<ul /);
  assert.equal((alumni.match(/<li /g) ?? []).length, 12);
});
