import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const root=fileURLToPath(new URL('../',import.meta.url));
(async()=>{
 const b=await chromium.launch({headless:true});
 const page=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'}); let errors=[];
 page.setDefaultTimeout(60000); page.setDefaultNavigationTimeout(90000);
 page.on('pageerror',e=>errors.push(e.message));
 const origin=process.env.PIPO_SMOKE_URL || 'http://localhost:5173';
 await page.goto(origin,{waitUntil:'domcontentloaded'}); await page.locator('.compact-stage').waitFor({timeout:60000});
 await page.evaluate(()=>document.fonts.ready);
 await mkdir(join(root,'docs/screenshots'),{recursive:true});
 await page.screenshot({path:join(root,'docs/screenshots/landing.png'),timeout:60000,animations:'disabled'});
 const readmePath=join(root,'README.md');
 const readme=await readFile(readmePath,'utf8');
 if(readme.includes('<!-- LANDING_SCREENSHOT -->')) await writeFile(readmePath,readme.replace('<!-- LANDING_SCREENSHOT -->','![Pipo landing page — Graph playground](docs/screenshots/landing.png)'));
 console.log('Captured actual landing screenshot',await page.locator('.compact-stage').getAttribute('data-mode'));
 await page.goto(origin+'/profile',{waitUntil:'domcontentloaded'});await page.waitForURL('**/login');console.log('Protected route redirects to login');
 // Demo identity only; no production secrets or data.
 await page.goto(origin+'/signup',{waitUntil:'domcontentloaded'});await page.getByText('Demo mode — progress stays in this browser.').waitFor();await page.locator('#username').fill('v9_tester');await page.locator('#email').fill('v9@example.test');await page.locator('#password').fill('Password123');
 await page.getByRole('button',{name:'Create account',exact:true}).click();await page.waitForURL('**/dashboard');await page.locator('.rail-profile').click();await page.waitForURL('**/profile');await page.getByRole('heading',{name:'Your profile'}).waitFor();
 await page.locator('#profile-username').fill('bad name');await page.getByRole('button',{name:'Save changes'}).click();await page.getByText('Use 3–20 letters, numbers or underscores.',{exact:true}).waitFor();
 await page.locator('#profile-username').fill('jelly_tester');await page.getByRole('button',{name:'Save changes'}).click();await page.getByText('Username saved').waitFor();await page.reload({waitUntil:'domcontentloaded'});await page.getByRole('heading',{name:'jelly_tester'}).waitFor();
 console.log('Profile link, validation, update and reload passed');
 
 await page.goto(origin+'/learn/1/1',{waitUntil:'domcontentloaded'});await page.locator('.lesson-coach').waitFor();
 for(const width of [1440,1024,768,390,320]){
  await page.setViewportSize({width,height:800});await page.waitForTimeout(120);
  const g=await page.evaluate(()=>{let b=document.querySelector('.lesson-coach').getBoundingClientRect(),rail=document.querySelector('.player-rail'),dock=document.querySelector('.player-dock');return{left:b.left,right:b.right,bottom:b.bottom,rail:rail.getBoundingClientRect().right,dock:dock.getBoundingClientRect().top,viewport:innerWidth,height:innerHeight}});
  assert(g.left>=0 && g.right<=width+1);if(width>820)assert(g.left>=g.rail);else assert(g.bottom<g.dock);
  console.log('Coach viewport',width,g);
 }
 await page.getByRole('button',{name:'Hide Pipo'}).click();await page.locator('.lesson-coach').waitFor({state:'detached'});
 await page.locator('.top-profile').click();await page.waitForURL('**/profile');
 const mobile=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:innerWidth}));assert(mobile.scroll<=mobile.width+1);console.log('Mobile profile fits',mobile);
 await page.setViewportSize({width:390,height:844});
 await page.locator('.profile-settings').getByRole('button',{name:'Log out',exact:true}).click();await page.waitForURL(origin+'/');console.log('Profile sign-out passed');
 await page.setViewportSize({width:1440,height:900});await page.locator('.guest-login').click();await page.waitForURL('**/login');await page.locator('#email').fill('v9@example.test');await page.locator('#password').fill('Password123');await page.getByRole('button',{name:'Log in',exact:true}).click();await page.waitForURL('**/dashboard');await page.goto(origin+'/profile',{waitUntil:'domcontentloaded'});await page.getByRole('heading',{name:'jelly_tester'}).waitFor();
 console.log('Username persisted across sign-out/login');console.log('Page errors',errors);assert.equal(errors.length,0);await b.close();
})().catch(e=>{console.error(e);process.exit(1)})
