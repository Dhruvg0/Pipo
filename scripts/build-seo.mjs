// Generate route-specific, crawler-readable HTML metadata from Vite's built entry.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { publicPages, SITE_URL } from '../seo/pages.mjs'
const output = new URL('../dist/', import.meta.url)
const entry = await readFile(new URL('index.html', output), 'utf8')
const escape = (value) => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function update(html, path, page) {
  const u = SITE_URL + path
  return html.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_,a,b)=>a+escape(page.description)+b)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_,a,b)=>a+u+b)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_,a,b)=>a+escape(page.title)+b)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_,a,b)=>a+escape(page.description)+b)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_,a,b)=>a+u+b)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_,a,b)=>a+escape(page.title)+b)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_,a,b)=>a+escape(page.description)+b)
}
await mkdir(new URL('seo-pages/',output),{recursive:true})
for(const [path,page] of Object.entries(publicPages)){
  const filename = path === '/' ? 'index.html' : 'seo-pages/'+path.slice(1)+'.html'
  await writeFile(new URL(filename, output), update(entry,path,page))
}
console.log('Generated metadata for',Object.keys(publicPages).length,'public pages.')
