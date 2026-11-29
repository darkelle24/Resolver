'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const {createFileService}=require('./files.cjs');
async function fixture(t) {
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'resolver-files-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  const dialog={ open:{canceled:true,filePaths:[]}, save:{canceled:true}, async showOpenDialog(){return this.open;}, async showSaveDialog(){return this.save;} };
  return {root,dialog,service:createFileService(dialog,()=>({})), file:path.join(root,'event.json')};
}
test('canceled open/save never writes a file',async t=>{
  const f=await fixture(t); assert.equal(await f.service.open(),null);
  assert.equal(await f.service.save({name:'event.json',text:'{}'}),null);
  assert.deepEqual(await fs.readdir(f.root),[]);
});
test('native saves use selected files and allow invalid JSON drafts without executing content',async t=>{
  const f=await fixture(t); f.dialog.save={canceled:false,filePath:f.file};
  const saved=await f.service.save({name:'event.json',text:'{'});
  assert.equal(await fs.readFile(f.file,'utf8'),'{');
  const next=await f.service.save({id:saved.id,name:'event.json',text:'{"operation":"call","function":"arbitrary"}'});
  assert.equal(next.id,saved.id); assert.equal(JSON.parse(await fs.readFile(f.file,'utf8')).function,'arbitrary');
  await assert.rejects(f.service.save({id:'invented',name:'event.json',text:'{}'}),/no longer open/);
});
test('external edits block ordinary saves and repeated opens do not reset conflict detection',async t=>{
  const f=await fixture(t); await fs.writeFile(f.file,'1'); f.dialog.open={canceled:false,filePaths:[f.file]};
  const opened=await f.service.open(); await fs.writeFile(f.file,'2');
  assert.equal((await f.service.open()).id,opened.id);
  await assert.rejects(f.service.save({id:opened.id,name:'event.json',text:'3'}),/changed on disk/);
  assert.equal(await fs.readFile(f.file,'utf8'),'2');
});
test('Save as cancellation preserves the source; copies remain separately selectable',async t=>{
  const f=await fixture(t); await fs.writeFile(f.file,'1'); f.dialog.open={canceled:false,filePaths:[f.file]};
  const opened=await f.service.open();
  assert.equal(await f.service.save({id:opened.id,name:'copy.json',text:'2',saveAs:true}),null);
  const copy=path.join(f.root,'copy.json'); f.dialog.save={canceled:false,filePath:copy};
  await f.service.save({id:opened.id,name:'copy.json',text:'2',saveAs:true});
  assert.equal(await fs.readFile(f.file,'utf8'),'1'); assert.equal(await fs.readFile(copy,'utf8'),'2');
  assert.notEqual((await f.service.open()).id,opened.id);
});
test('project browsing lists text and JSON; previews do not grant save access',async t=>{
  const f=await fixture(t); await fs.mkdir(path.join(f.root,'mods')); await fs.mkdir(path.join(f.root,'node_modules'));
  await fs.writeFile(path.join(f.root,'mods','sword.json'),'{}'); await fs.writeFile(path.join(f.root,'node_modules','skip.json'),'{}'); await fs.writeFile(path.join(f.root,'readme.txt'),'text');
  f.dialog.open={canceled:false,filePaths:[f.root]}; const project=await f.service.project();
  assert.equal(project.files.length,2);
  const json=project.files.find(file=>file.name==='sword.json'), readme=project.files.find(file=>file.name==='readme.txt');
  assert.equal(json.relativePath,'mods/sword.json');
  assert.equal(await f.service.previewProjectFile(readme.id),'text');
  assert.equal(await f.service.previewProjectFile(json.id),'{}');
  await assert.rejects(f.service.save({id:json.id,name:json.name,text:'{}'}),/no longer open/);
  assert.equal((await f.service.projectFile(json.id)).text,'{}');
  await assert.rejects(f.service.projectFile(readme.id),/Choose a JSON file/);
  await assert.rejects(f.service.projectFile('../private.json'),/current project/);
  assert.equal((await f.service.project()).files.find(file=>file.name==='sword.json').id,json.id);
});
test('project preview rejects files above the read limit and returns no text for binary files',async t=>{
  const f=await fixture(t);
  await fs.writeFile(path.join(f.root,'binary.bin'),Buffer.from([0,255]));
  await fs.writeFile(path.join(f.root,'large.txt'),Buffer.alloc(2*1024*1024+1));
  f.dialog.open={canceled:false,filePaths:[f.root]};
  const project=await f.service.project();
  const id=name=>project.files.find(file=>file.name===name).id;
  assert.equal(await f.service.previewProjectFile(id('binary.bin')),null);
  await assert.rejects(f.service.previewProjectFile(id('large.txt')),/2 MiB/);
});
test('oversized files and invalid names are rejected; released capabilities cannot save',async t=>{
  const f=await fixture(t); await fs.writeFile(f.file,'x'.repeat(2*1024*1024+1)); f.dialog.open={canceled:false,filePaths:[f.file]};
  await assert.rejects(f.service.open(),/2 MiB/);
  await assert.rejects(f.service.save({name:'../escape.json',text:'{}'}),/filename/);
  await fs.writeFile(f.file,'{}'); const opened=await f.service.open(); f.service.release(opened.id);
  await assert.rejects(f.service.save({id:opened.id,name:'event.json',text:'3'}),/no longer open/);
});
test('saving over another open document is rejected',async t=>{
  const f=await fixture(t); const other=path.join(f.root,'other.json'); await fs.writeFile(f.file,'1'); await fs.writeFile(other,'2');
  f.dialog.open={canceled:false,filePaths:[f.file]}; const first=await f.service.open();
  f.dialog.open={canceled:false,filePaths:[other]}; await f.service.open(); f.dialog.save={canceled:false,filePath:other};
  await assert.rejects(f.service.save({id:first.id,name:'other.json',text:'3',saveAs:true}),/already open/);
  assert.equal(await fs.readFile(other,'utf8'),'2');
});
test('Save as checks canonical path aliases before writing to another open file',async t=>{
  const f=await fixture(t), other=path.join(f.root,'other.json'), alias=path.join(f.root,'alias');
  await fs.writeFile(f.file,'1'); await fs.writeFile(other,'2');
  await fs.symlink(f.root,alias,process.platform==='win32'?'junction':'dir');
  f.dialog.open={canceled:false,filePaths:[f.file]}; const opened=await f.service.open();
  f.dialog.open={canceled:false,filePaths:[other]}; await f.service.open();
  f.dialog.save={canceled:false,filePath:path.join(alias,'other.json')};
  await assert.rejects(f.service.save({id:opened.id,name:'other.json',text:'3',saveAs:true}),/already open/);
  assert.equal(await fs.readFile(other,'utf8'),'2');
});
test('failed writes leave the prior file intact and clean the sibling temporary file',async t=>{
  const f=await fixture(t); await fs.writeFile(f.file,'original'); f.dialog.open={canceled:false,filePaths:[f.file]};
  const faulty={...fs,async open(...args){const handle=await fs.open(...args);return {async writeFile(){await handle.writeFile('partial');throw new Error('Simulated disk full');},sync:()=>handle.sync(),close:()=>handle.close()};}};
  const service=createFileService(f.dialog,()=>({}),faulty), opened=await service.open();
  await assert.rejects(service.save({id:opened.id,name:'event.json',text:'new'}),/disk full/);
  assert.equal(await fs.readFile(f.file,'utf8'),'original'); assert.deepEqual(await fs.readdir(f.root),['event.json']);
});
test('project scan streams entries and stops without materializing an entire directory',async t=>{
  const f=await fixture(t); let yielded=0;
  const streaming={...fs,async opendir(){return (async function*(){for(let i=0;i<100000;i++){yielded++;yield {name:i+'.txt',isSymbolicLink:()=>false,isDirectory:()=>false,isFile:()=>true};}})();},async readdir(){throw new Error('Must stream directories');}};
  f.dialog.open={canceled:false,filePaths:[f.root]}; const service=createFileService(f.dialog,()=>({}),streaming);
  const project=await service.project(); assert.equal(project.truncated,true); assert.ok(yielded<=10001);
});
test('rejected long filenames do not consume document capabilities',async t=>{
  const f=await fixture(t);
  for(let i=0;i<33;i++) { const filename=path.join(f.root,String(i)+'x'.repeat(121)+'.json'); await fs.writeFile(filename,'{}'); f.dialog.open={canceled:false,filePaths:[filename]}; await assert.rejects(f.service.open(),/filename/); }
  await fs.writeFile(f.file,'{}'); f.dialog.open={canceled:false,filePaths:[f.file]}; assert.ok((await f.service.open()).id);
});

test('Save as validates the chosen filename before changing any file or capability',async t=>{
  const f=await fixture(t); await fs.writeFile(f.file,'1');
  f.dialog.open={canceled:false,filePaths:[f.file]}; const opened=await f.service.open();
  const long=path.join(f.root,'x'.repeat(121)+'.json');
  f.dialog.save={canceled:false,filePath:long};
  await assert.rejects(f.service.save({id:opened.id,name:'copy.json',text:'2',saveAs:true}),/filename/);
  await assert.rejects(f.service.save({name:'new.json',text:'3'}),/filename/);
  assert.deepEqual(await fs.readdir(f.root),['event.json']);
  await f.service.save({id:opened.id,name:'event.json',text:'4'});
  assert.equal(await fs.readFile(f.file,'utf8'),'4');
});
test('valid project paths beginning with two dots remain selectable',async t=>{
  const f=await fixture(t); await fs.mkdir(path.join(f.root,'..mods')); await fs.writeFile(path.join(f.root,'..mods','event.json'),'1'); await fs.writeFile(path.join(f.root,'..settings.json'),'2');
  f.dialog.open={canceled:false,filePaths:[f.root]}; const project=await f.service.project(); assert.equal(project.files.length,2);
  for(const file of project.files) assert.ok((await f.service.projectFile(file.id)).text);
});
