import test from 'node:test';import assert from 'node:assert/strict';import {estimate,inspection} from './model.mjs';
const base={material:'asphalt',area:1800,pitch:6,waste:10,rate:3,labor:2,extras:500};
test('slope and material quantity',()=>{const x=estimate(base);assert.equal(x.surface,2013);assert.equal(x.quantity,2215);assert.equal(x.totalCents,1117100);});
test('flat geometry and zero waste',()=>{const x=estimate({...base,pitch:0,waste:0});assert.equal(x.surface,1800);assert.equal(x.quantity,1800);});
test('waste does not inflate labor',()=>assert.equal(estimate({...base,waste:30}).laborCents,estimate({...base,waste:0}).laborCents));
test('integer cents',()=>assert.equal(estimate({...base,pitch:0,waste:0,area:100,rate:1.01,labor:0.01,extras:0}).totalCents,10200));
test('invalid values rejected',()=>{for(const p of [{pitch:13},{material:'x'},{area:99},{waste:31},{rate:1.001},{labor:-1},{extras:NaN}])assert.throws(()=>estimate({...base,...p}));});
test('inspection validates notes and date',()=>{const x={reason:'Routine inspection',date:'2028-02-29',notes:'Inspect flashing'};assert.match(inspection(x),/not sent or booked/);assert.throws(()=>inspection({...x,date:'2027-02-29'}));assert.throws(()=>inspection({...x,notes:' '}));});
