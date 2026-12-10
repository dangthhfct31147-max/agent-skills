import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';

const args=process.argv.slice(2);
if(args.includes('--help')) {
  console.log('Usage: node inventory.mjs [--root DIRECTORY ...] [--output REPORT.json]\nRead-only skill metadata inventory. Default roots: ~/.agents/skills and CODEX_HOME/skills. Manifest hashes alone do not prove complete folders are duplicates.');
  process.exit(0);
}
const roots=[];let output;
for(let i=0;i<args.length;i++) {
  if(!['--root','--output'].includes(args[i]) || !args[i+1] || args[i+1].startsWith('--')) throw new Error('Expected --root DIRECTORY or --output FILE');
  const option=args[i],value=path.resolve(args[++i]);
  if(option==='--root') roots.push(value); else output=value;
}
if(!roots.length) roots.push(path.join(os.homedir(),'.agents','skills'),path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'skills'));
const skills=[],issues=[];
const ignored=new Set(['.git','node_modules','.venv','venv','.uv','__pycache__']);
function scan(dir,ancestors=new Set()) {
  let real,items;
  try { real=fs.realpathSync(dir);items=fs.readdirSync(dir,{withFileTypes:true}); }
  catch(e) { issues.push({path:dir,error:e.code});return; }
  if(ancestors.has(real.toLowerCase())) { issues.push({path:dir,error:'LINK_CYCLE'});return; }
  const next=new Set(ancestors).add(real.toLowerCase());
  for(const item of items) {
    if(ignored.has(item.name)) continue;
    const file=path.join(dir,item.name);
    if(item.isDirectory()) { scan(file,next);continue; }
    if(item.isSymbolicLink()) {
      try { if(fs.statSync(file).isDirectory()) {scan(file,next);continue;} }
      catch(e) {issues.push({path:file,error:e.code});continue;}
    }
    if(item.name.toLowerCase()!=='skill.md') continue;
    try {
      const body=fs.readFileSync(file,'utf8');
      const frontmatter=/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/.exec(body)?.[1];
      if(!frontmatter) { issues.push({path:file,error:'MISSING_FRONTMATTER'});continue; }
      const name=/^name:[ \t]*["']?(.+?)["']?\s*$/m.exec(frontmatter)?.[1];
      let description=/^description:[ \t]*(.*)$/m.exec(frontmatter)?.[1];
      if(/^[>|][-+]?\s*$/.test(description??'')) description=/^description:[^\n]*\n((?:[ \t]+[^\n]*(?:\n|$))*)/m.exec(frontmatter)?.[1]?.replace(/\s+/g,' ').trim();
      else description=description?.replace(/^["']|["']$/g,'');
      if(!name||!description) issues.push({path:file,error:'MISSING_NAME_OR_DESCRIPTION'});
      skills.push({name:name||path.basename(dir),description:description||'',path:file,bytes:Buffer.byteLength(body),sha256:crypto.createHash('sha256').update(body).digest('hex')});
    } catch(e) {issues.push({path:file,error:e.code||e.message});}
  }
}
for(const root of [...new Set(roots)]) scan(root);
const groups=Object.groupBy(skills,s=>s.name);
const duplicates=Object.entries(groups).filter(([,v])=>v.length>1).map(([name,v])=>({name,identicalManifests:new Set(v.map(s=>s.sha256)).size===1,paths:v.map(s=>s.path)}));
const report={roots,stats:{manifests:skills.length,uniqueNames:Object.keys(groups).length,duplicateGroups:duplicates.length,metadataChars:skills.reduce((n,s)=>n+s.name.length+s.description.length,0)},duplicates,issues,skills};
const json=JSON.stringify(report,null,2)+'\n';
if(output) { if(path.basename(output).toLowerCase()==='skill.md') throw new Error('Refusing to replace a SKILL.md manifest with a report');fs.writeFileSync(output,json); }
console.log(output?JSON.stringify({output,...report.stats,issues:issues.length}):json);
