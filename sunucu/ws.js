'use strict';
/* En küçük WebSocket sunucusu (RFC 6455): metin iletileri, ping/pong, kapanış. Ek paket gerekmez. */
const crypto=require('crypto');
function kabul(req,soket,bas,EN=4096){
 const an=req.headers['sec-websocket-key'];if(!an||!/websocket/i.test(req.headers.upgrade||'')||req.headers['sec-websocket-version']!='13'){soket.end('HTTP/1.1 400 Bad Request\r\n\r\n');return null}
 soket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(an+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');
 soket.setNoDelay(true);let tam=bas&&bas.length?Buffer.from(bas):Buffer.alloc(0),kapali=false,par=null;
 const yaz=(op,v)=>{if(kapali||soket.destroyed)return;const n=v.length,h=n<126?Buffer.from([128|op,n]):Buffer.from([128|op,126,n>>8,n&255]);soket.write(Buffer.concat([h,v]))};
 const w={son:Date.now(),olay:{},yolla(o){const v=Buffer.from(typeof o=='string'?o:JSON.stringify(o));if(v.length<65536)yaz(1,v)},ping(){yaz(9,Buffer.alloc(0))},
  kapat(kod=1000){if(kapali)return;yaz(8,Buffer.from([kod>>8,kod&255]));bitti();soket.end();setTimeout(()=>soket.destroy(),500).unref()}};
 const bitti=()=>{if(kapali)return;kapali=true;w.olay.kapandi&&w.olay.kapandi()};
 const oku=()=>{while(!kapali&&tam.length>=2){const b0=tam[0],b1=tam[1],op=b0&15;let n=b1&127,o=2;if(!(b1&128)||b0&112)return w.kapat(1002);if(n==126){if(tam.length<4)return;n=tam.readUInt16BE(2);o=4}else if(n==127)return w.kapat(1009);if(n>EN)return w.kapat(1009);if(tam.length<o+4+n)return;
   const m=tam.subarray(o,o+4),v=Buffer.from(tam.subarray(o+4,o+4+n));for(let i=0;i<n;i++)v[i]^=m[i&3];tam=tam.subarray(o+4+n);w.son=Date.now();
   if(op==8)return w.kapat();if(op==9){yaz(10,v);continue}if(op==10)continue;if(op==2)return w.kapat(1003);
   if(op==1&&par||op==0&&!par)return w.kapat(1002);par=par?Buffer.concat([par,v]):v;if(par.length>EN)return w.kapat(1009);if(b0&128){const s=par.toString('utf8');par=null;w.olay.ileti&&w.olay.ileti(s)}}};
 soket.on('data',d=>{tam=tam.length?Buffer.concat([tam,d]):d;if(tam.length>EN*4)return w.kapat(1009);oku()});soket.on('close',bitti);soket.on('error',()=>{bitti();soket.destroy()});setImmediate(oku);return w}
module.exports={kabul};
