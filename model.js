'use strict';
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const REGIONS=['North','South','East','West'];
const CHANNELS=['Retail','Wholesale','Online'];
const PRODUCTS=[
 {sku:'SKU-101',name:'Classic Oats 500g',category:'Breakfast',price:5.9,base:1320,margin:.27},
 {sku:'SKU-102',name:'Granola Mix 300g',category:'Breakfast',price:7.6,base:890,margin:.32},
 {sku:'SKU-201',name:'Coconut Water 330ml',category:'Beverages',price:2.6,base:2480,margin:.31},
 {sku:'SKU-202',name:'Citrus Sparkling 250ml',category:'Beverages',price:2.8,base:1790,margin:.28},
 {sku:'SKU-301',name:'Roasted Almonds 150g',category:'Snacks',price:6.2,base:1060,margin:.34},
 {sku:'SKU-302',name:'Crispy Rice Bites 90g',category:'Snacks',price:3.4,base:1670,margin:.29},
 {sku:'SKU-401',name:'Tomato Pasta Sauce 400g',category:'Pantry',price:4.8,base:1190,margin:.26},
 {sku:'SKU-402',name:'Extra Virgin Oil 250ml',category:'Pantry',price:10.5,base:560,margin:.24},
 {sku:'SKU-501',name:'Herbal Tea 20 bags',category:'Wellness',price:6.8,base:760,margin:.36},
 {sku:'SKU-502',name:'Protein Bar 55g',category:'Wellness',price:3.8,base:1460,margin:.37}
];
const CATS=[...new Set(PRODUCTS.map(p=>p.category))];
const round=n=>Math.round(n*100)/100, pct=(a,b)=>b?a/b*100:0, clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function random(seed){let x=seed>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;}}
function createData(){let rand=random(729103), rows=[], field=[]; const season=[.78,.84,.92,.98,1.02,.96,1.04,1.12,1.02,1.12,1.22,1.35];for(let m=0;m<12;m++)for(let ri=0;ri<4;ri++)for(let ci=0;ci<3;ci++){let region=REGIONS[ri],channel=CHANNELS[ci];let planned=Math.round((ci===2?115:460)*[1.2,1.01,.78,.92][ri]*(.9+.2*rand()));let visited=Math.round(planned*clamp(.70+rand()*.25+ri*.022,0,1));let productive=Math.round(visited*(.58+rand()*.28));let hours=round(visited*(.38+rand()*.17));let ontime=Math.round(visited*(.79+rand()*.18));field.push({month:m+1,region,channel,planned,visited,productive,hours,ontime});for(let pi=0;pi<PRODUCTS.length;pi++){let p=PRODUCTS[pi], factor=[1.24,1,.79,.91][ri]*[1,.78,.55][ci];let targetUnits=p.base*factor*season[m]*(1+.022*m);let units=Math.round(targetUnits*(.84+rand()*.31+(ri===0?.08:0)-(ri===2?.07:0)));let price=round(p.price*(ci===1?.86:ci===2?1.04:1));let sales=round(units*price),target=round(targetUnits*price),prior=round(sales/(1.055+rand()*.19-(ri===2?.085:0)));let returns=round(sales*(.012+rand()*.045+(pi===2?.019:0)+(ri===2?.012:0)));let damage=round(returns*(.32+rand()*.28)),expired=round((returns-damage)*(.37+rand()*.24)),other=round(returns-damage-expired);let stock=Math.round(units*(.26+rand()*.77)),safety=Math.round(units*.36),risk=Math.min(stock,Math.round(stock*(rand()*.14+(pi===2?.06:0))));let orders=Math.max(1,Math.round(units/(ci===2?5.2:17.5)));let grossProfit=round(sales*(p.margin+(.025-.05*rand())));rows.push({month:m+1,region,channel,sku:p.sku,product:p.name,category:p.category,sales,target,prior,units,orders,grossProfit,returns,damage,expired,other,stock,safety,risk});}}return {rows,field};}
const DATA=createData();
const keys=['sales','target','prior','units','orders','grossProfit','returns','damage','expired','other','stock','safety','risk','planned','visited','productive','hours','ontime'];
function aggregate(rows){return rows.reduce((acc,r)=>{for(let k of keys)acc[k]+=(r[k]||0);return acc;},Object.fromEntries(keys.map(k=>[k,0])));}
function getRows(f,field=false){return (field?DATA.field:DATA.rows).filter(r=>r.month>=f.from&&r.month<=f.to&&(f.region==='All'||r.region===f.region)&&(f.channel==='All'||r.channel===f.channel)&&(field||f.category==='All'||r.category===f.category)&&(field||!f.product||f.product==='All'||r.product===f.product));}
function group(rows,key,order){const values=order||[...new Set(rows.map(r=>r[key]))];return values.map(label=>({label,...aggregate(rows.filter(r=>r[key]===label))}));}
function snapshot(rows){const latest=Math.max(0,...rows.map(r=>r.month));return rows.filter(r=>r.month===latest);}
function toCSV(rows){if(!rows.length)return '';let keys=Object.keys(rows[0]);const esc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';return [keys.join(','),...rows.map(r=>keys.map(k=>esc(typeof r[k]==='number'?round(r[k]):r[k])).join(','))].join('\r\n');}
if(typeof module!=='undefined')module.exports={MONTHS,REGIONS,CHANNELS,CATS,PRODUCTS,DATA,aggregate,getRows,group,snapshot,pct,toCSV,round};
