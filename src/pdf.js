import { jsPDF } from "jspdf";
import { INFO, CHECKS, PHOTO_GROUPS } from "./fields";

export function buildPdf({ f, company, logo, photos }) {
const d=new jsPDF({unit:"mm",format:"a4"});let y=15;
const need=h=>{if(y+h>282){d.addPage();y=15}};
const text=(t,size,bold,x=105,al="center")=>{d.setFont("helvetica",bold?"bold":"normal");d.setFontSize(size);d.text(t,x,y,{align:al})};
const head=(t,keep=20)=>{need(keep);y+=6;text(t,13,1,18,"left");y+=4};
if(logo){const p=d.getImageProperties(logo),r=Math.min(50/p.width,28/p.height);d.addImage(logo,"PNG",105-p.width*r/2,y,p.width*r,p.height*r);y+=p.height*r+10}
text(company,22,1);y+=8;text("Service Report",16,1);y+=4;
const table=rows=>rows.forEach(([a,b])=>{d.setFontSize(10);d.setFont("helvetica","normal");const L=d.splitTextToSize(b||"-",104),h=Math.max(8,L.length*4.5+3.5);need(h);d.setDrawColor(200);d.rect(18,y,70,h);d.rect(88,y,104,h);d.text(L,91,y+5.3);d.setFont("helvetica","bold");d.text(a,21,y+5.3);y+=h});
const val=([k,l])=>[l,f[k]];
head("Customer Information");table(INFO.slice(0,6).map(val));
head("System Information");table(INFO.slice(6).map(val));
head("Inspection Checklist");table(CHECKS.map((c,i)=>[c,f["c"+i]]));
[["Issues Identified","issues"],["Recommendations","recs"]].forEach(([h,k])=>{head(h);d.setFont("helvetica","normal");d.setFontSize(10);d.splitTextToSize(f[k]||"None",174).forEach(l=>{need(6);y+=4;d.text(l,18,y);y+=1})});
PHOTO_GROUPS.forEach((h,i)=>{head(h,95);if(!photos[i].length){y+=3;text("No Photos Available",10,0,18,"left");y+=3;return}
photos[i].forEach((p,n)=>{const c=n%2;if(!c)need(80);const r=Math.min(85/p.w,78/p.h);d.addImage(p.d,"JPEG",18+c*89,y,p.w*r,p.h*r);if(c||n==photos[i].length-1)y+=82})});
head("Customer Feedback",40);table([["Customer Satisfaction",f.sat],["Customer Name",f.name],["Supervisor Name",f.sup]]);
return d;
}
