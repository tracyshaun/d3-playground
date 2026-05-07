#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const YEAR = 2026;
const CONGRESS = 119;
const SESSION = 2;
const OUTPUT_ROOT = path.join('public', 'data', 'congress-votes', String(YEAR));

const chamberConfig = {
  house: {
    indexUrl: `https://clerk.house.gov/evs/${YEAR}/index.asp`,
    latestPattern: /<td[^>]*>\s*(\d{1,4})\s*<\/td>|href=["']ROLL_\d+\.asp["'][^>]*>\s*Roll Calls \d+ Thru (\d{1,4})/gi,
    rollUrl: (roll) => `https://clerk.house.gov/evs/${YEAR}/roll${String(roll).padStart(3, '0')}.xml`,
    fileName: (roll) => `roll${String(roll).padStart(3, '0')}.xml`,
  },
  senate: {
    indexUrl: `https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_${CONGRESS}_${SESSION}.htm`,
    latestPattern: /\((\d{5})\)/g,
    rollUrl: (roll) =>
      `https://www.senate.gov/legislative/LIS/roll_call_votes/vote${CONGRESS}${SESSION}/vote_${CONGRESS}_${SESSION}_${String(
        roll,
      ).padStart(5, '0')}.xml`,
    fileName: (roll) => `vote_${CONGRESS}_${SESSION}_${String(roll).padStart(5, '0')}.xml`,
  },
};

const fetchText = async (url) => {
  const response = await fetch(url, {
    headers: {
      'user-agent': 'd3-playground congressional vote data downloader (+https://github.com/)',
      accept: 'application/xml,text/xml,text/html;q=0.9,*/*;q=0.8',
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed ${response.status} ${response.statusText}: ${url}`);
  }

  return response.text();
};

const discoverLatestRoll = async (chamber, config) => {
  const html = await fetchText(config.indexUrl);
  const matches = [...html.matchAll(config.latestPattern)]
    .flatMap((match) => match.slice(1))
    .filter(Boolean)
    .map(Number);

  if (matches.length === 0) {
    throw new Error(`Unable to discover latest ${chamber} roll call from ${config.indexUrl}`);
  }

  return Math.max(...matches);
};

const downloadChamber = async (chamber, config) => {
  const chamberDir = path.join(OUTPUT_ROOT, chamber);
  await mkdir(chamberDir, { recursive: true });

  const latestRoll = await discoverLatestRoll(chamber, config);
  const files = [];

  for (let roll = 1; roll <= latestRoll; roll += 1) {
    const url = config.rollUrl(roll);
    const file = config.fileName(roll);
    const destination = path.join(chamberDir, file);
    const xml = await fetchText(url);

    await writeFile(destination, xml);
    files.push({ roll, file, sourceUrl: url });
    console.log(`Downloaded ${chamber} roll ${roll}/${latestRoll} -> ${destination}`);
  }

  return {
    chamber,
    latestRoll,
    count: files.length,
    indexUrl: config.indexUrl,
    files,
  };
};

const main = async () => {
  await mkdir(OUTPUT_ROOT, { recursive: true });

  const chambers = [];
  for (const [chamber, config] of Object.entries(chamberConfig)) {
    chambers.push(await downloadChamber(chamber, config));
  }

  const manifest = {
    year: YEAR,
    congress: CONGRESS,
    session: SESSION,
    generatedAt: new Date().toISOString(),
    sources: {
      house: 'Office of the Clerk, U.S. House of Representatives roll call XML',
      senate: 'U.S. Senate Legislative Information System roll call XML',
    },
    chambers,
  };

  const manifestPath = path.join(OUTPUT_ROOT, 'manifest.json');
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Wrote manifest -> ${manifestPath}`);
};

main().catch((error) => {
  console.error(error.message);
  if (error.cause) {
    console.error(error.cause.message);
  }
  process.exitCode = 1;
});
