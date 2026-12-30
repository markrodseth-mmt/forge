import test from 'node:test';
import assert from 'node:assert/strict';
import {readyForReview} from './readiness.js';
const ready={status:'Finished',proposal_id:'P1',checks_passed:true,decision:'pending'};
test('ready proposal',()=>assert.equal(readyForReview(ready),true));
for(const patch of [{status:'Running'},{proposal_id:null},{checks_passed:false},{decision:'accepted'}]) test(JSON.stringify(patch),()=>assert.equal(readyForReview({...ready,...patch}),false));
