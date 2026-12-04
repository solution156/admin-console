// Disposable Go fixture only; these are synthetic actor labels, never site tokens.
import assert from 'node:assert/strict';import {enableRevision} from '../web/admin/actions.mjs';import {apiRequest} from '../web/client.mjs';
const [origin,phase,project,offering]=process.argv.slice(2);const u=new URL(origin);
assert.equal(u.protocol,'http:');assert.equal(u.hostname,'127.0.0.1');assert.equal(u.origin,origin);assert.equal(phase,'grant');
const request=actor=>(path,opts)=>apiRequest(path,actor,opts,(path,init)=>fetch(new URL(path,u),init));
await assert.rejects(enableRevision(request('member'),project,offering),/404:/);
await assert.rejects(enableRevision(request('admin-via-portal'),project,offering),/404:/);
await enableRevision(request('admin'),project,offering);
