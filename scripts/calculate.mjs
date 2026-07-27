import { astro } from 'iztro';

function parseArgs() {
  const args = process.argv.slice(2);
  const p = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) {
      const key = args[i].replace(/^--/, '');
      p[key] = args[i + 1] !== undefined && !args[i + 1].startsWith('--') ? args[i + 1] : true;
      if (p[key] !== true) i++;
    }
  }
  return p;
}

function hourToTimeIndex(hour) {
  const h = parseInt(hour);
  if (isNaN(h) || h < 0 || h > 23) return 0;
  if (h >= 23 || h === 0) return 0;
  return Math.ceil(h / 2);
}

function main() {
  const p = parseArgs();

  if (!p.date || p.hour === undefined || !p.gender) {
    console.error('Usage: node calculate.mjs --date "2000-8-16" --hour 2 --gender female');
    console.error('  --date:   solar calendar YYYY-M-D');
    console.error('  --hour:   0-23 (24h, e.g. 2=03:00-04:59)');
    console.error('  --gender: male | female | 男 | 女');
    process.exit(1);
  }

  const timeIndex = hourToTimeIndex(p.hour);
  const genderStr = (p.gender === 'male' || p.gender === '男') ? '男' : '女';
  const a = astro.bySolar(p.date, timeIndex, genderStr, true, 'zh-CN');

  const palaces = a.palaces.map(palace => {
    const allStars = [
      ...(palace.majorStars || []).map(s => ({ name: s.name, type: 'major', brightness: s.brightness || '', mutagen: s.mutagen || '' })),
      ...(palace.minorStars || []).map(s => ({ name: s.name, type: 'minor', brightness: '', mutagen: '' })),
      ...(palace.adjectiveStars || []).map(s => ({ name: s.name, type: 'adjective', brightness: '', mutagen: '' })),
    ];

    return {
      index: palace.index,
      name: palace.name,
      branch: palace.earthlyBranch,
      stem: palace.heavenlyStem,
      stars: allStars,
      majorStars: palace.majorStars.map(s => s.name),
      isEmpty: typeof palace.isEmpty === 'function' ? palace.isEmpty() : false,
      daXianAges: palace.ages || null,
    };
  });

  const mingGong = palaces.find(p => p.name === '命宫');
  const mingIndex = a.palaces.findIndex(p => p.name === '命宫');
  const shenGong = palaces.find(p => {
    try { return p.index === a.palaces.findIndex(p2 => p2.isBodyPalace); }
    catch { return false; }
  });
  const bodyPalaceIndex = a.palaces.findIndex(p => p.isBodyPalace);
  const bodyPalace = bodyPalaceIndex >= 0 ? palaces[bodyPalaceIndex] : null;

  const sihua = {};
  for (const p of a.palaces) {
    for (const s of p.majorStars || []) {
      const m = s.mutagen;
      if (m && m !== '') {
        sihua[m] = sihua[m] || [];
        sihua[m].push({ star: s.name, palace: p.name });
      }
    }
  }

  const result = {
    meta: {
      date: p.date,
      hour: parseInt(p.hour),
      timeIndex: timeIndex,
      timeName: a.time,
      timeRange: a.timeRange,
      gender: genderStr,
      lunarDate: a.lunarDate,
      chineseDate: a.chineseDate,
    },
    mingGong: mingGong ? {
      name: mingGong.name,
      branch: mingGong.branch,
      stem: mingGong.stem,
      index: mingIndex,
    } : null,
    shenGong: bodyPalace ? {
      name: bodyPalace.name,
      branch: bodyPalace.branch,
      stem: bodyPalace.stem,
    } : null,
    wuxingJu: a.fiveElementsClass || null,
    soul: a.soul || null,
    bodyStar: a.body || null,
    sign: a.sign || null,
    zodiac: a.zodiac || null,
    palaces: palaces,
    sihua: sihua,
  };

  console.log(JSON.stringify(result, null, 2));
}

main();
