// Admin transport methods use the DB-03 contract; the API enforces actor scope.
const idPattern=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
const codePattern=/^[a-z][a-z0-9-]{0,62}@[1-9][0-9]{0,8}$/;
const id=v=>{if(typeof v!=='string'||!idPattern.test(v))throw TypeError('Invalid UUID');return v};
const code=v=>{if(typeof v!=='string'||!codePattern.test(v))throw TypeError('Invalid version');return v};
const cursorPath=(path,cursor)=>{if(cursor===undefined||cursor==='')return path;if(typeof cursor!=='string'||cursor.length>160)throw TypeError('Invalid cursor');return `${path}?cursor=${encodeURIComponent(cursor)}`};
const exact=(value,required,optional=[])=>value!==null&&typeof value==='object'&&!Array.isArray(value)&&required.every(k=>Object.hasOwn(value,k))&&Object.keys(value).every(k=>required.includes(k)||optional.includes(k));
const text=(s,max)=>typeof s==='string'&&s.trim().length>0&&new TextEncoder().encode(s).length<=max;
function publication(value){
 if(!exact(value,['profile','terms','instanceLimit'],['price'])||!exact(value.profile,['code','digest'])||!codePattern.test(value.profile.code)||typeof value.profile.code!=='string'||typeof value.profile.digest!=='string'||!/^[0-9a-f]{64}$/.test(value.profile.digest)||!text(value.terms,4096)||!Number.isInteger(value.instanceLimit)||value.instanceLimit<1||value.instanceLimit>2147483647)throw TypeError('Invalid publication');
 if(value.price!==undefined&&value.price!==null&&(!exact(value.price,['amount','currency','unit'])||typeof value.price.amount!=='string'||!/^[0-9]{1,12}(?:\.[0-9]{1,6})?$/.test(value.price.amount)||typeof value.price.currency!=='string'||!/^[A-Z]{3}$/.test(value.price.currency)||!text(value.price.unit,64)))throw TypeError('Invalid price');
 return value;
}
export function validatePublication(version,value){code(version);return publication(value)}
export function adminApi(request){
 const root='/v1/admin',project=p=>`${root}/projects/${id(p)}`,registration=(p,r)=>`${project(p)}/registrations/${id(r)}`,pkg=c=>`${root}/package-versions/${code(c)}`;
 const json=(path,value)=>request(path,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(value)});
 return Object.freeze({
  projects:(cursor,signal)=>request(cursorPath(`${root}/projects`,cursor),{signal}),
  registrations:(p,cursor,signal)=>request(cursorPath(`${project(p)}/registrations`,cursor),{signal}),
  registration:(p,r,signal)=>request(registration(p,r),{signal}),
  decision:(p,r,value,signal)=>{if(value!=='approve'&&value!=='reject')throw TypeError('Invalid decision');return request(`${registration(p,r)}/decision`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({decision:value}),signal})},
  packages:(cursor,signal)=>request(cursorPath(`${root}/package-versions`,cursor),{signal}),
  package:(c,signal)=>request(pkg(c),{signal}),
  publish:(c,value)=>json(pkg(c),validatePublication(c,value)),
  retire:(c,signal)=>request(`${pkg(c)}/retirement`,{method:'PUT',signal}),
 });
}
