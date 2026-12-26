// Minimal ZIP writer (stored, no compression) so LaTeX sources and their assets travel together
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function zipStore(files){const enc=new TextEncoder(),parts=[],central=[];let offset=0;
const bin=fields=>{const out=[];for(const [v,len] of fields)for(let i=0;i<len;i++)out.push(v>>>(8*i)&255);return new Uint8Array(out)};
for(const f of files){const name=enc.encode(f.name),data=typeof f.data==='string'?enc.encode(f.data):f.data;let c=~0;for(const b of data)c=CRC[(c^b)&255]^(c>>>8);c=~c>>>0;
const common=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[data.length,4],[data.length,4],[name.length,2],[0,2]];
parts.push(bin([[0x04034b50,4],...common]),name,data);central.push(bin([[0x02014b50,4],[20,2],...common,[0,2],[0,2],[0,2],[0,4],[offset,4]]),name);offset+=30+name.length+data.length}
const size=central.reduce((a,x)=>a+x.length,0);return new Blob([...parts,...central,bin([[0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[size,4],[offset,4],[0,2]])],{type:'application/zip'})}
