// Transient UI state only. Server remains the authority for reviewer scope.
const uuid=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
export function reviewController(api){
 let state={project:'',registrations:[],loading:false},generation=0,selection,busy=false;
 const intents=new Map();
 const current=()=>({...state,registrations:[...state.registrations]});
 const valid=turn=>turn===generation&&selection&&!selection.signal.aborted;
 async function select(project){
  if(typeof project!=='string'||!uuid.test(project))throw Error('invalid project');
  if(selection)selection.abort();selection=new AbortController();const signal=selection.signal,turn=++generation;
  state={project,registrations:[],loading:true};let cursor,items=[],seen=new Set();
  try{
   do {const page=await api.registrations(project,cursor,signal);if(!page||!Array.isArray(page.items)||!(page.nextCursor===null||typeof page.nextCursor==='string'))throw Error('invalid page');items.push(...page.items);cursor=page.nextCursor;if(cursor!==null){if(!cursor||seen.has(cursor)||seen.size>=100)throw Error('invalid cursor');seen.add(cursor)}}while(cursor!==null&&!signal.aborted);
   if(valid(turn))state={project,registrations:items,loading:false};
  }catch(e){if(valid(turn)){state={project,registrations:[],loading:false};throw e}}
  return current();
 }
 async function decide(id,decision){
  if(busy)throw Error('busy');
  const {project,registrations,loading}=state,turn=generation;
  if(loading||typeof id!=='string'||!uuid.test(id)||!['approve','reject'].includes(decision)||!registrations.some(r=>r.id===id&&r.projectId===project&&r.status==='pending'))throw Error('decision unavailable');
  const key=`${project}:${id}`,old=intents.get(key);if(old&&old!==decision)throw Error('previous decision pending');
  intents.set(key,decision);busy=true;
  try{
   const result=await api.decision(project,id,decision,selection.signal);
   if(!valid(turn))throw Error('project changed');
   if(!result||result.id!==id||result.projectId!==project||result.status!==(decision==='approve'?'approved':'rejected'))throw Error('invalid decision response');
   state={...state,registrations:state.registrations.map(r=>r.id===id?result:r)};intents.delete(key);return result;
  }finally{busy=false}
 }
 return Object.freeze({select,decide,current});
}
