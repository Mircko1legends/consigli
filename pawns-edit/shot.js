const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:500},deviceScaleFactor:2});
await p.goto('file://'+process.cwd()+'/banner.html');await p.waitForTimeout(1500);await p.screenshot({path:'pawns-edit-banner.png'});await b.close();})();
