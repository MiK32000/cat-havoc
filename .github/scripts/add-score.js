'use strict';
/*
 * Adds one run to records.json (the public Cat Havoc leaderboard).
 *
 * It is run by .github/workflows/leaderboard.yml when someone opens an issue whose title starts with "[score]".
 * The issue body is UNTRUSTED text from anyone on the internet: it is read from the ISSUE_BODY environment variable (never pasted into a
 * shell command), every field is checked strictly, and only the cleaned values are written. The answer for the issue comment is written to
 * result.txt, and this script always exits normally, so the workflow can reply whether the run was added or turned down.
 *
 * Usage (also how to test it by hand):  ISSUE_BODY="$(cat sample.txt)" node .github/scripts/add-score.js [path/to/records.json]
 */
const fs = require('fs');
const path = require('path');

const FILE = process.argv[2] || 'records.json';
const RESULT = process.env.RESULT_FILE || 'result.txt';
const KEEP = 50;           // runs kept per mode
const PER_NAME = 5;        // best runs kept per name per mode, so one person can't fill the whole board
const MAPS = { house: { items: 54 }, park: { items: 42 }, prison: { items: 54 } };     // how many breakable things each map has ("Break everything" scores exactly items x 10)
const RULES = {            // how each mode ranks, and what a believable run looks like
  classic: { cmp: (a, b) => b.points - a.points || b.time - a.time, check: r => r.time >= 1 && r.time <= 60.5 && r.points <= 1500 },
  break:   { cmp: (a, b) => a.time - b.time || b.points - a.points, check: r => r.points === MAPS[r.map].items * 10 && r.time >= 15 && r.time <= 3600 },
  endless: { cmp: (a, b) => b.time - a.time || b.points - a.points, check: r => r.time >= 1 && r.time <= 36000 && r.points <= 100000 },
};

function finish(message) { fs.writeFileSync(RESULT, message + '\n'); process.exit(0); }

const body = String(process.env.ISSUE_BODY || '').replace(/\r/g, '');
if (!/^cat-havoc-score v1$/m.test(body)) finish('Rejected: this does not look like a score from the game (the "cat-havoc-score v1" line is missing). Please use the **Submit to leaderboard** button in the game.');

const field = key => { const m = new RegExp('^' + key + ':[ \\t]*(.*?)[ \\t]*$', 'm').exec(body); return m ? m[1] : ''; };
const mode = field('mode'), map = field('map'), name = field('name').toUpperCase();
if (!RULES[mode]) finish('Rejected: unknown mode.');
if (!MAPS[map]) finish('Rejected: unknown map.');
if (!/^[A-Z]{1,5}$/.test(name)) finish('Rejected: the name must be 1 to 5 letters (A-Z).');
if (!/^\d{1,6}$/.test(field('points'))) finish('Rejected: the points must be a whole number.');
if (!/^\d{1,5}(\.\d)?$/.test(field('time'))) finish('Rejected: the time must be a number of seconds with at most one decimal.');
const run = { name, points: parseInt(field('points'), 10), time: Math.round(parseFloat(field('time')) * 10) / 10, map, date: new Date().toISOString().slice(0, 10) };
if (run.points % 10 !== 0) finish('Rejected: points are always a multiple of 10.');
if (!RULES[mode].check(Object.assign({ mode }, run))) finish('Rejected: those numbers are not possible in ' + mode + ' mode on the ' + map + ' map.');

let data;
try { data = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { data = {}; }
data = { version: 1, updated: data.updated || null, classic: data.classic || [], break: data.break || [], endless: data.endless || [] };
const key = r => [r.name, r.map, r.points, r.time].join('|');
if (data[mode].some(r => key(r) === key(run))) finish('This exact run is already on the leaderboard.');

data[mode].push(run);
data[mode].sort(RULES[mode].cmp);
const perName = {};
data[mode] = data[mode].filter(r => (perName[r.name] = (perName[r.name] || 0) + 1) <= PER_NAME).slice(0, KEEP);
data.updated = new Date().toISOString();
fs.mkdirSync(path.dirname(path.resolve(FILE)), { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

const rank = data[mode].findIndex(r => key(r) === key(run)) + 1;
const label = { classic: 'Classic', break: 'Break everything', endless: 'Endless' }[mode];
const stat = mode === 'classic' ? run.points + ' points' : run.time.toFixed(1) + ' seconds';
finish(rank
  ? 'Added to the leaderboard! **' + name + '** is #' + rank + ' in ' + label + ' (' + stat + ' on the ' + map + ' map). It shows up in the game within a few minutes.'
  : 'Thanks! That run was not added: it is not one of the best ' + PER_NAME + ' runs for the name ' + name + ', or not good enough for the top ' + KEEP + ' of ' + label + ' yet.');
