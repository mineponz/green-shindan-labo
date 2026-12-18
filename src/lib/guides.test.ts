import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  GUIDES,
  GUIDE_CATEGORIES,
  findGuide,
  otherGuides,
  validateGuides,
  guidesByCategory,
  latestGuides,
  type Guide,
} from './guides.ts';
import { PLANTS } from './plants.ts';

const PLANT_SLUGS = PLANTS.map((p) => p.slug);

const sampleGuide: Guide = {
  slug: 'sample-guide',
  title: 'サンプル記事',
  navLabel: 'サンプル',
  description: 'テスト用',
  summary: 'テスト用',
  lead: '私がテスト用に書いたリード文です。',
  relatedPlants: ['pachira'],
  publishedDate: '2026-01-01',
  category: 'care',
};

// --- データの形式 -------------------------------------------------------

test('GUIDES に形式エラーがない（relatedPlants が実在する植物を指している）', () => {
  assert.deepEqual(validateGuides(GUIDES, PLANT_SLUGS), []);
});

test('GUIDES は決定した51本を過不足なく持つ', () => {
  assert.deepEqual(
    GUIDES.map((g) => g.slug).sort(),
    [
      'after-purchase',
      'airflow',
      'bedroom-plants',
      'beginner-mistakes',
      'bring-indoors',
      'care-calendar',
      'christmas-plants',
      'cold-wave',
      'condensation',
      'dead-or-alive',
      'desk-plants',
      'display-by-plant',
      'display-ideas',
      'entrance-tree',
      'fertilizer',
      'first-plant',
      'gift-plants',
      'grow-light',
      'hanging-plants',
      'heater-placement',
      'hyakkin-plants',
      'hydroculture',
      'kitchen-bathroom-plants',
      'large-plants',
      'leaf-cleaning',
      'leaf-problems',
      'long-weekend',
      'low-light-plants',
      'new-year-lucky-plants',
      'new-year-plant-care',
      'pest-control',
      'pet-safe-plants',
      'plant-diary',
      'plant-diseases',
      'plant-name-id',
      'pot-guide',
      'propagation',
      'pruning',
      'rainy-days',
      'repotting',
      'room-makeover',
      'root-rot',
      'seasonal-care',
      'small-room',
      'soil',
      'soil-disposal',
      'starter-tools',
      'straight-growth',
      'sunbathing',
      'temperature-swings',
      'thermo-hygrometer',
      'travel-watering',
      'watering',
      'window-cold',
      'window-direction',
      'winter-buying',
      'winter-humidity',
      'winter-slowdown',
      'year-end-cleaning',
    ]
  );
});

test('validateGuides: 重複slug・不正なslugを検出する', () => {
  const duplicated = validateGuides([sampleGuide, { ...sampleGuide, title: '別記事' }]);
  assert.ok(duplicated.some((e) => e.includes('duplicate slug')));

  const invalid = validateGuides([{ ...sampleGuide, slug: 'Sample_Guide' }]);
  assert.ok(invalid.some((e) => e.includes('invalid slug')));
});

test('validateGuides: 空のタイトル・リード文を検出する', () => {
  const errors = validateGuides([{ ...sampleGuide, title: '  ', lead: '' }]);
  assert.ok(errors.some((e) => e.includes('empty title')));
  assert.ok(errors.some((e) => e.includes('empty lead')));
});

test('validateGuides: 実在しない植物へのリンクを検出する', () => {
  const errors = validateGuides([{ ...sampleGuide, relatedPlants: ['does-not-exist'] }], PLANT_SLUGS);
  assert.ok(errors.some((e) => e.includes('unknown related plant')));
});

test('validateGuides: 不正な日付を検出する', () => {
  const errors = validateGuides([{ ...sampleGuide, publishedDate: '2026/01/01' }]);
  assert.ok(errors.some((e) => e.includes('invalid publishedDate')));
});

test('validateGuides: 未知のカテゴリを検出する', () => {
  const errors = validateGuides([{ ...sampleGuide, category: 'unknown' as Guide['category'] }]);
  assert.ok(errors.some((e) => e.includes('unknown category')));
});

test('validateGuides: カテゴリ未設定を検出する', () => {
  const { category, ...withoutCategory } = sampleGuide;
  const errors = validateGuides([withoutCategory as Guide]);
  assert.ok(errors.some((e) => e.includes('missing category')));
});

// --- カテゴリ ------------------------------------------------------------

test('GUIDES の全記事がGUIDE_CATEGORIESのいずれかのカテゴリを持つ', () => {
  const knownKeys = new Set(GUIDE_CATEGORIES.map((c) => c.key));
  for (const guide of GUIDES) {
    assert.ok(knownKeys.has(guide.category), `${guide.slug} のカテゴリが不正: ${guide.category}`);
  }
});

test('guidesByCategory: 全カテゴリを持ち、GUIDESと同じ総数になる', () => {
  const groups = guidesByCategory(GUIDES);
  assert.equal(groups.length, GUIDE_CATEGORIES.length);
  const total = groups.reduce((sum, g) => sum + g.guides.length, 0);
  assert.equal(total, GUIDES.length);
});

test('guidesByCategory: 各カテゴリ内はGUIDESの並び順を保つ', () => {
  const groups = guidesByCategory(GUIDES);
  for (const group of groups) {
    const expectedOrder = GUIDES.filter((g) => g.category === group.category.key).map((g) => g.slug);
    assert.deepEqual(
      group.guides.map((g) => g.slug),
      expectedOrder
    );
  }
});

// --- 文章のトーン -------------------------------------------------------

test('各記事のリード文に一人称「私」が入っている（AIっぽい説明調にしないための固定）', () => {
  // 本人からの明示指示。書き換えるときも人称と語りかけの調子は残す
  // （vault: 3-resources/knowledge/feedback-affili-lab-article-tone）
  for (const guide of GUIDES) {
    assert.ok(guide.lead.includes('私'), `${guide.slug} のリード文に「私」が無い`);
    assert.ok(guide.lead.includes('ます') || guide.lead.includes('です'), `${guide.slug} のリード文がですます調でない`);
  }
});

// --- 取り出し -----------------------------------------------------------

test('findGuide: 存在するslugを取得でき、無いものはundefined', () => {
  assert.equal(findGuide('pest-control')?.navLabel, '観葉植物の虫対策ガイド');
  assert.equal(findGuide('does-not-exist'), undefined);
});

test('otherGuides: 自分以外のガイドを返す', () => {
  const others = otherGuides('pest-control');
  assert.equal(others.length, GUIDES.length - 1);
  assert.ok(!others.some((g) => g.slug === 'pest-control'));
});

test('otherGuides: limitを渡すと先頭から件数を絞る', () => {
  const limited = otherGuides('pest-control', 4);
  assert.equal(limited.length, 4);
  assert.ok(!limited.some((g) => g.slug === 'pest-control'));
});

// --- 新着 -----------------------------------------------------------------

test('latestGuides: publishedDateの降順で返す', () => {
  const guides: Guide[] = [
    { ...sampleGuide, slug: 'a', publishedDate: '2026-01-01' },
    { ...sampleGuide, slug: 'b', publishedDate: '2026-03-01' },
    { ...sampleGuide, slug: 'c', publishedDate: '2026-02-01' },
  ];
  assert.deepEqual(
    latestGuides(3, guides).map((g) => g.slug),
    ['b', 'c', 'a']
  );
});

test('latestGuides: 同じpublishedDateは配列順（GUIDESの並び順）でタイブレークする', () => {
  const guides: Guide[] = [
    { ...sampleGuide, slug: 'first', publishedDate: '2026-09-12' },
    { ...sampleGuide, slug: 'second', publishedDate: '2026-09-12' },
    { ...sampleGuide, slug: 'older', publishedDate: '2026-09-01' },
  ];
  // 同日なら配列に書いた順（first→second）を保つ。並び替えのたびに順番が揺れない。
  assert.deepEqual(
    latestGuides(2, guides).map((g) => g.slug),
    ['first', 'second']
  );
});

test('latestGuides: 実際のGUIDESで新着3本を出すと first-plant → care-calendar → small-room になる', () => {
  assert.deepEqual(
    latestGuides(3).map((g) => g.slug),
    ['first-plant', 'care-calendar', 'small-room']
  );
});

test('latestGuides: nより記事数が少ない場合は全件を新しい順で返す', () => {
  const guides: Guide[] = [
    { ...sampleGuide, slug: 'a', publishedDate: '2026-01-01' },
    { ...sampleGuide, slug: 'b', publishedDate: '2026-02-01' },
  ];
  const result = latestGuides(5, guides);
  assert.equal(result.length, 2);
  assert.deepEqual(result.map((g) => g.slug), ['b', 'a']);
});

test('latestGuides: nが0なら空配列を返す', () => {
  assert.deepEqual(latestGuides(0), []);
});
