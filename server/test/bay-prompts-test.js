#!/usr/bin/env node
'use strict';
// Data regression: every whole-bay (-ALL) target in bay-targets/bay-manifest.json has a complete, unique bay prompt.
// Run: node server/test/bay-prompts-test.js   (regenerate data with: node tools/build_bay_prompts.js)
const path = require('path'), ROOT = path.resolve(__dirname, '..', '..');
const M = require(path.join(ROOT, 'bay-targets/bay-manifest.json')), P = require(path.join(ROOT, 'src/assets/bay-imagery/bay-prompts.json')).bays;
const res = []; const check = (n, ok, x) => { res.push(ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok || x == null ? '' : '  -> ' + x)); };
const ids = M.filter((t) => t.whole).map((t) => t.id), keys = Object.keys(P);
check('436 whole-bay targets in manifest', ids.length === 436, ids.length);
check('every -ALL id has a prompt', ids.every((i) => P[i]), ids.filter((i) => !P[i]).slice(0, 5).join(','));
check('no prompts for unknown ids', keys.every((k) => ids.includes(k)), keys.filter((k) => !ids.includes(k)).slice(0, 5).join(','));
const REQ = ['id', 'bayId', 'location', 'category', 'shortDescription', 'detailedDescription', 'imagePrompt', 'confidence', 'aspectRatio'];
const bad = keys.filter((k) => REQ.some((f) => typeof P[k][f] !== 'string' || !P[k][f].trim()) || !(P[k].shelfCount >= 0) || !(P[k].pixelWidth > 0));
check('required fields present and non-empty', bad.length === 0, bad.slice(0, 5).join(','));
check('ids match keys', keys.every((k) => P[k].id === k));
check('confidence values valid', keys.every((k) => ['confirmed', 'inferred', 'proposed', 'generated-fallback'].includes(P[k].confidence)));
const len = keys.filter((k) => P[k].shortDescription.length > 80 || P[k].imagePrompt.length < 600 || P[k].imagePrompt.length > 3500 || P[k].detailedDescription.length < 60);
check('lengths sane (short <=80, prompt 600-3500, detail >=60)', len.length === 0, len.slice(0, 5).map((k) => k + ':' + P[k].imagePrompt.length).join(','));
check('every prompt names its bay, aspect ratio and the existing-structure rule', keys.every((k) => P[k].imagePrompt.includes(P[k].bayId) && P[k].imagePrompt.includes(P[k].aspectRatio) && /already exist/.test(P[k].imagePrompt) && /Avoid:/.test(P[k].imagePrompt)));
check('no shelf target IDs in prompts', keys.every((k) => !/-S\d+\b/.test(P[k].imagePrompt)));
const dup = keys.length - new Set(keys.map((k) => P[k].imagePrompt)).size; check('no two prompts identical', dup === 0, dup);
const body = keys.length - new Set(keys.map((k) => P[k].imagePrompt.split('\n').filter((l) => !/^This is |Loose Change Depot bay/.test(l)).join('\n'))).size;
const conf = {}; keys.forEach((k) => { conf[P[k].confidence] = (conf[P[k].confidence] || 0) + 1; });
console.log('confidence:', JSON.stringify(conf), '| prompts identical apart from bay ID/position line:', body, '| fallback:', keys.filter((k) => P[k].confidence === 'generated-fallback').join(', '));
const fs = require('fs'); check('file under export limit (4.4 MB)', fs.statSync(path.join(ROOT, 'src/assets/bay-imagery/bay-prompts.json')).size < 4.4e6);
console.log(`${res.filter(Boolean).length}/${res.length} passed`); process.exit(res.every(Boolean) ? 0 : 1);
