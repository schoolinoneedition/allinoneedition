'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const origin='https://allinoneedition.vercel.app';
const routes=new Map();
for(const route of config.rewrites||[]){
  assert.ok(!routes.has(route.source),'Duplicate rewrite: '+route.source);
  routes.set(route.source,route.destination);
  if(route.destination.endsWith('.html')&&route.destination.startsWith('/')){
    assert.ok(fs.existsSync(path.join('.',route.destination.slice(1))),'Missing rewrite target: '+route.destination);
  }
}
const located=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
assert.ok(located.length>0,'Sitemap has no URLs');
assert.equal(new Set(located.map(u=>u.href)).size,located.length,'Duplicate sitemap URLs');
for(const url of located){
  assert.equal(url.origin,origin,'Unexpected sitemap host');
  assert.equal(url.search,'','Sitemap should not contain temporary query strings');
  const target=url.pathname==='/'?'/index.html':routes.get(url.pathname);
  assert.ok(target&&target.endsWith('.html'),'Sitemap path has no local HTML route: '+url.pathname);
  assert.ok(fs.existsSync(path.join('.',target.slice(1))),'Missing sitemap target: '+target);
}
console.log('Verified '+routes.size+' rewrites and '+located.length+' public sitemap entries.');
