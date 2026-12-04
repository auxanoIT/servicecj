import assert from 'node:assert/strict';
import {serviceGroups,businessIndustries} from '../src/data/business.ts';
assert.deepEqual(serviceGroups.map(g=>g.title),['Laptop & Desktop Sales','Computer Repairs & Upgrades','IT Equipment Maintenance','Printer & Copier Support','Networking & IT Infrastructure','CCTV & Security Solutions','IT Consultancy & Technical Support']);
for(const [slug,count] of [['upgrades-maintenance',6],['network-infrastructure',8],['cctv-security',6],['technical-support',8]]){const group=serviceGroups.find(g=>g.slug===slug);assert.equal(group.items.length,count,slug);assert.equal(new Set(group.items.map(i=>i.title)).size,count,'Duplicate subservice in '+slug);}
assert(serviceGroups.find(g=>g.slug==='cctv-security').items.every(i=>i.text.includes('subject to confirmation')));
const paths=['/services','/industries','/resources/insights',...serviceGroups.flatMap(g=>['/services/'+g.slug,...g.items.map(i=>'/services/'+g.slug+'/'+i.slug)]),...businessIndustries.map(i=>'/industries/'+i.slug)];
assert.equal(new Set(paths).size,paths.length,'Navigation paths must be unique');
let checked=0;for(const path of paths){const response=await fetch('http://localhost:3100'+path);assert.equal(response.status,200,path);checked++;}
console.log('PASS: '+checked+' unique navigation destinations returned HTTP 200.');
