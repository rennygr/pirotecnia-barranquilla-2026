const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:600},deviceScaleFactor:1.5});
for(const c of ['COMBO-N01','COMBO-N02','COMBO-N03','COMBO-N04']){await p.goto('file://'+__dirname+'/'+c+'.html');await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:__dirname+'/'+c+'.png'});}
await b.close();})();
