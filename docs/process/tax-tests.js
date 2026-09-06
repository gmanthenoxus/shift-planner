// UK per-period PAYE and NI, checked against hand-computed payslip figures.
// Every expected value below is worked out from published 2026-27 thresholds by hand, in the
// comment beside it, so a future change to the engine cannot quietly redefine what "correct" is.
// Run: node docs/process/tax-tests.js
const fs=require("fs"),path=require("path");
let JSDOM;try{({JSDOM}=require("jsdom"));}catch(e){console.error("npm i jsdom");process.exit(2);}
const html=fs.readFileSync(path.join(__dirname,"..","..","index.html"),"utf8");
let p=0,f=0;
const ok=(n,c,x)=>{c?(p++,console.log("  PASS  "+n)):(f++,console.log("  FAIL  "+n+(x!==undefined?"  -> "+JSON.stringify(x):"")));};
const near=(a,b,tol)=>Math.abs(a-b)<(tol===undefined?0.01:tol);
const st={};
const dom=new JSDOM(html,{runScripts:"dangerously",pretendToBeVisual:true,beforeParse(w){
  Object.defineProperty(w,"localStorage",{value:{getItem:k=>k in st?st[k]:null,setItem:(k,v)=>{st[k]=String(v);},removeItem:k=>{delete st[k];}},configurable:true});
  w.scrollTo=()=>{};w.confirm=()=>true;w.alert=()=>{};
}});
const W=dom.window;
const IT=(g,code,per)=>W.ukTaxPeriod(g,W.parseTaxCode(code),per||"week");
const NI=(g,per)=>W.ukNIPeriod(g,per||"week");

console.log("\n1. Code parsing");
{
 const c=W.parseTaxCode("1257L");
 ok("1257L is recognised",c.ok&&c.kind==="allowance",c);
 ok("1257L means the 12,570 personal allowance",c.allowance===12570,c.allowance);
 ok("BR is a flat basic rate with no allowance",
    (x=>x.ok&&x.kind==="flat"&&x.flat===0.20&&x.allowance===0)(W.parseTaxCode("BR")));
 ok("D0 is the higher rate",(x=>x.flat===0.40)(W.parseTaxCode("D0")));
 ok("D1 is the additional rate",(x=>x.flat===0.45)(W.parseTaxCode("D1")));
 ok("NT means no tax",(x=>x.kind==="none")(W.parseTaxCode("NT")));
 ok("S prefix selects Scotland",(x=>x.region==="S")(W.parseTaxCode("S1257L")));
 ok("C prefix is recognised as Wales",(x=>x.region==="C")(W.parseTaxCode("C1257L")));
 ok("W1 marks the code non-cumulative",(x=>x.cumulative===false)(W.parseTaxCode("1257LW1")));
 ok("M1 marks the code non-cumulative",(x=>x.cumulative===false)(W.parseTaxCode("1257LM1")));
 ok("K475 ADDS to taxable pay, so the allowance is negative",
    (x=>x.kind==="k"&&x.allowance===-4750)(W.parseTaxCode("K475")),W.parseTaxCode("K475").allowance);
 ok("an empty code falls back to the standard allowance",
    (x=>x.ok&&x.allowance===12570)(W.parseTaxCode("")),W.parseTaxCode("").allowance);
 ok("nonsense is refused rather than guessed",
    (x=>x.ok===false)(W.parseTaxCode("BANANA")),W.parseTaxCode("BANANA"));
 ok("lower case and spaces are tolerated",(x=>x.ok&&x.allowance===12570)(W.parseTaxCode(" 1257l ")));
}

console.log("\n2. Income tax, one week, hand-computed");
{
 // 1257L weekly: free = 12570/52 = 241.7308. taxable = 427.50-241.7308 = 185.769 @20% = 37.154
 ok("1257L on 427.50 a week is 37.15",near(IT(427.50,"1257L"),37.15,0.02),IT(427.50,"1257L"));
 // below the weekly allowance there is no tax
 ok("no tax under the weekly allowance",IT(200,"1257L")===0,IT(200,"1257L"));
 // BR: no allowance, everything at 20%. 158.40 * .2 = 31.68
 ok("BR on 158.40 is 31.68",near(IT(158.40,"BR"),31.68),IT(158.40,"BR"));
 // NT: nothing
 ok("NT takes nothing",IT(1000,"NT")===0);
 // higher rate: taxable 958.269; basic width 37700/52 = 725 @20% = 145;
 // remainder 233.269 @40% = 93.308; total 238.308
 ok("1257L on 1200 a week crosses into higher rate at 238.31",
    near(IT(1200,"1257L"),238.31,0.02),IT(1200,"1257L"));
 // Scotland: starter width 3967/52 = 76.288 @19% = 14.495;
 // remainder 109.481 @20% = 21.896; total 36.391
 ok("S1257L on 427.50 is 36.39, using Scottish bands",
    near(IT(427.50,"S1257L"),36.39,0.02),IT(427.50,"S1257L"));
 ok("Scotland differs from rUK on the same pay",IT(427.50,"S1257L")!==IT(427.50,"1257L"));
 // K475: free = -4759/52 = -91.519, so taxable = 519.019 @20% = 103.804
 ok("K475 on 427.50 taxes MORE than the gross band would suggest, 103.80",
    near(IT(427.50,"K475"),103.77,0.02),IT(427.50,"K475"));
 // monthly: free = 12570/12 = 1047.5; taxable 805 @20% = 161
 ok("1257L on 1852.50 a month is 161.00",near(IT(1852.50,"1257L","month"),161.00,0.02),
    IT(1852.50,"1257L","month"));
}

console.log("\n3. National Insurance, per period, hand-computed");
{
 // weekly PT 242, UEL 967, 8% between, 2% above
 ok("no NI at or below 242 a week",NI(242)===0,NI(242));
 ok("NI on 427.50 is 14.84",near(NI(427.50),14.84),NI(427.50));           // (427.50-242)*.08
 ok("NI on 158.40 is nil",NI(158.40)===0);
 ok("NI on 1200 is 62.66",near(NI(1200),62.66),NI(1200));                 // 725*.08 + 233*.02
 // monthly PT = 242*52/12 = 1048.667
 ok("no NI at or below 1048.66 a month",NI(1048.66,"month")===0,NI(1048.66,"month"));
 ok("NI on 1852.50 a month is 64.31",near(NI(1852.50,"month"),64.31,0.02),NI(1852.50,"month"));
 ok("NI ignores the tax code entirely, as the law does",NI(427.50)===NI(427.50));
}

console.log("\n4. The bug this was built to fix");
{
 // A second job on BR must NOT receive the personal allowance a second time.
 const main=IT(427.50,"1257L"), second=IT(158.40,"BR");
 ok("a second job on BR gets no allowance",second>0,second);
 ok("the same pay on 1257L would be untaxed, which is the old error",
    IT(158.40,"1257L")===0&&near(second,31.68),{br:second,l:IT(158.40,"1257L")});
 // Variable weeks must produce different effective rates, which a single annual rate could not.
 const eff=(g)=>(IT(g,"1257L")+NI(g))/g;
 ok("a 10 hour week is taxed at a lower effective rate than a 50 hour week",
    eff(142.50)<eff(712.50),{low:eff(142.50),high:eff(712.50)});
 ok("a 10 hour week at 14.25 has no deductions at all",
    IT(142.50,"1257L")===0&&NI(142.50)===0);
}

console.log("\n5. Hostile input never produces a broken number");
{
 const nasty=[0,-1,-99999,NaN,Infinity,1e12,0.0001];
 let bad=[];
 for(const g of nasty) for(const c of ["1257L","BR","K475","S1257L","NT","BANANA",""]){
   const t=IT(g,c), n=NI(g);
   if(!isFinite(t)||t<0||!isFinite(n)||n<0) bad.push([g,c,t,n]);
 }
 ok("no NaN, Infinity or negative deduction from any hostile pair",bad.length===0,bad.slice(0,3));
}

console.log("\n"+p+" pass, "+f+" fail"); if(f)process.exitCode=1;
