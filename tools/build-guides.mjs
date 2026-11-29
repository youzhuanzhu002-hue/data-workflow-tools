import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
// Build-only dependency supplied by the Work runtime; no browser dependencies.
let marked;
try { ({marked}=await import('marked')); }
catch { ({marked}=await import(pathToFileURL(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'marked/lib/marked.esm.js')))); }
const base='https://data-workflow-tools.pages.dev';
const sources=['docs/check-csv-before-merging.md','docs/compare-csv-snapshots-by-id.md','docs/validate-csv-with-rules.md','docs/fixed-price-quote-margin.md','samples/data-handoff-sample.md','samples/scope-change-sample.md','samples/experiment-traceability-sample.md'];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const source of sources){
 const slug=path.basename(source,'.md'), dest=`site/guides/${slug}`;
 let md=fs.readFileSync(source,'utf8');
 const title=md.split('\n')[0].replace(/^# /,'');
 const description=md.split('\n').find((line,i)=>i>0&&line.trim())||title;
 md=md.replaceAll('utm_source=github','utm_source=website').replaceAll('utm_medium=tutorial','utm_medium=guide');
 md=md.replaceAll('(../csv_preflight.py)','(/tools/csv-preflight/)').replaceAll('(../tools/margin-markup.html)','(/tools/margin-markup/)');
 md=md.replaceAll('(../example.csv)','(/examples/preflight.csv)');
 const body=marked.parse(md);
 fs.mkdirSync(dest,{recursive:true});
 fs.writeFileSync(`${dest}/index.html`,`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Data Workflow Tools</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${base}/guides/${slug}/"><meta property="og:title" content="${esc(title)}"><meta property="og:type" content="article"><meta property="og:url" content="${base}/guides/${slug}/"><link rel="stylesheet" href="/style.css"></head><body><a class="skip" href="#main">Skip to content</a><header><div class="wrap nav"><a class="brand" href="/"><span class="mark">DW</span> Data Workflow Tools</a><nav aria-label="Main"><a href="/#free">Free tools</a><a href="/#products">Products</a><a href="/#learn">Guides</a></nav></div></header><main id="main" class="wrap section reading"><article>${body}</article><p><a href="/#learn">← All guides</a> · <a href="/tools/csv-preflight/">Free CSV checker</a> · <a href="/tools/margin-markup/">Free margin calculator</a></p></main><footer><div class="wrap"><strong>Data Workflow Tools</strong><p>Created with AI assistance. Examples are synthetic. Optional paid resources are sold by the same creator through Gumroad.</p></div></footer></body></html>\n`);
 let index=fs.readFileSync('site/index.html','utf8');
 index=index.replace(`https://github.com/youzhuanzhu002-hue/data-workflow-tools/blob/main/${source}`,`/guides/${slug}/`);
 fs.writeFileSync('site/index.html',index);
}
for(const [slug,source] of [['csv-preflight','docs/check-csv-before-merging.md'],['margin-markup','docs/fixed-price-quote-margin.md']]){
 const file=`site/tools/${slug}/index.html`;
 fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(`https://github.com/youzhuanzhu002-hue/data-workflow-tools/blob/main/${source}`,`/guides/${path.basename(source,'.md')}/`));
}
const urls=['/','/tools/csv-preflight/','/tools/margin-markup/',...sources.map(s=>`/guides/${path.basename(s,'.md')}/`)];
fs.mkdirSync('site/examples',{recursive:true});
fs.copyFileSync('example.csv','site/examples/preflight.csv');
fs.writeFileSync('site/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(JSON.stringify({guide_pages:sources.length,sitemap_urls:urls.length}));
