// slot.sh node ideas/lib/topdf.mjs <page.html> <out.pdf>: a phone-sized PDF (390 x 844 px pages); fails if a picture is missing or anything is wider than the page
import fs from 'node:fs'; import { open } from '../../tools/props/cdp.mjs';
const [page, out] = process.argv.slice(2), P = await open(page, true), bad = [];
try {
  await P.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
  bad.push(...await P.ev(`(async()=>{const m=[];await Promise.all([...document.images].map(i=>i.decode().catch(()=>m.push('broken '+i.src))));const o=document.documentElement.scrollWidth-innerWidth;if(o>0)m.push(o+'px too wide');return m;})()`), ...P.errs);
  const r = await P.send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, generateDocumentOutline: true, generateTaggedPDF: true });
  if (r.error) bad.push(JSON.stringify(r.error)); else fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
} finally { await P.close(); } console.log(bad.length ? 'FIX\n' + bad.join('\n') : 'ok'); process.exit(bad.length ? 1 : 0);
