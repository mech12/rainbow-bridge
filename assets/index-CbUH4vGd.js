import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as ee,T as te,U as y,V as ne,W as re,X as ie,Y as ae,Z as oe,_ as b,a as se,at as ce,b as le,c as x,d as ue,et as S,f as de,g as C,h as w,i as fe,it as T,j as pe,k as me,l as he,m as E,n as ge,nt as _e,o as ve,ot as D,p as ye,q as be,r as xe,rt as Se,s as Ce,t as we,tt as Te,u as Ee,v as De,w as O,x as Oe,y as ke,z as k}from"./three-DmMCSrB3.js";import{t as Ae}from"./vendor-BJF47x8a.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var je=.5,Me={grass:6989903,sand:0xd8c088,stone:9403226,stoneTop:0xc2ad82,wall:0x9c978e,snowball:!1},Ne=2*je,Pe=6,Fe=1,Ie=-.12,Le=class{width;depth;start=new D;group=new O;cells=[];crates=new Map;broken=[];crateTotal;actors=[];wallMesh;openFront=!1;walls=[];trees=[];treeParts=[];doors=new Map;targets=new Map;roofs=[];blocks=[];blockStarts=[];plates=new Map;onPlate=()=>{};style;get palette(){return this.style}constructor(e,t={}){this.style={...Me,...t},this.depth=e.length,this.width=e[0].length;for(let t=0;t<this.depth;t++){let n=e[t];if(n.length!==this.width)throw Error(`지도 ${t}번째 줄 길이가 다르다`);for(let e=0;e<this.width;e++){let r=n[e];this.cells.push(ze(r)),r===`S`&&this.start.set(e+.5,0,t+.5),r===`P`&&this.blockStarts.push([e,t])}}this.build(),this.buildBlocks(),this.crateTotal=this.crates.size}get cratesLeft(){return this.crates.size}kindAt(e,t){return e<0||t<0||e>=this.width||t>=this.depth?null:this.cells[t*this.width+e].kind}dustAt(e,t){let n=this.kindAt(Math.floor(e),Math.floor(t));if(!n||n===`water`)return null;let r=this.style,i=n===`grass`||n===`tree`?r.grass:n===`sand`?r.sand:n===`wall`?r.wall:r.stoneTop;return new w(i).lerp(new w(0xffffff),.35).getHex()}addRoof(e,t){let[n,r,i,a]=e,s=i-n,c=a-r,l=Math.min(s,c)*.4+.7,u=new f({color:t,flatShading:!0,transparent:!0}),d=new C(1,1,4,1);d.rotateY(Math.PI/4);let p=new o(d,u);p.scale.set((s+.5)/Math.SQRT2,l,(c+.5)/Math.SQRT2),p.position.y=l/2+.12;let m=new o(new x(s+.5,.12,c+.5),u);m.position.y=.06;let h=new O;h.add(p,m),h.position.set(n+s/2,Pe*je,r+c/2),h.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(h),this.roofs.push({x0:n,z0:r,x1:i,z1:a,group:h,mat:u,opacity:1})}topAt(e,t){let n=Math.floor(e),r=Math.floor(t);return n<0||r<0||n>=this.width||r>=this.depth?1/0:this.cells[r*this.width+n].top}setWall(e,t,n){this.cells[t*this.width+e].top=n?1/0:0}cellAt(e,t){let n=Math.floor(e),r=Math.floor(t);return n<0||r<0||n>=this.width||r>=this.depth?null:this.cells[r*this.width+n]}ballTop(e,t){let n=this.cellAt(e,t);return n?n.kind===`water`?Ie:n.top:1/0}isWater(e,t){return this.cellAt(e,t)?.kind===`water`}isCrate(e,t){return this.cellAt(e,t)?.kind===`crate`}isTarget(e,t){return this.cellAt(e,t)?.kind===`target`}hitTarget(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.targets.get(r*this.width+n);return!i||i.lit?null:(this.lightTarget(n,r),`${n},${r}`)}lightTarget(e,t){let n=this.targets.get(t*this.width+e);n&&(n.lit=!0,n.lamp.color.setHex(n.bell?0xffd75a:5169258),n.lamp.emissive.setHex(n.bell?9067024:1997358))}styleBells(e){for(let t of e){let[e,n]=t.split(`,`).map(Number),r=this.targets.get(n*this.width+e);if(!r)continue;for(let e of r.parts)e.removeFromParent();let i=new f({color:8016434,flatShading:!0}),a=new f({color:0xa8743a,emissive:0,flatShading:!0}),s=new O;for(let e of[-1,1]){let t=new o(new x(.1,1.1,.1),i);t.position.set(e*.36,.55,0),s.add(t)}let c=new o(new x(.86,.1,.12),i);c.position.y=1.1;let l=[[.02,0],[.3,0],[.27,.06],[.22,.2],[.19,.38],[.15,.46],[.02,.5]].map(([e,t])=>new ce(e,t)),u=new o(new h(l,16),a);u.position.y=.52;let d=new o(new S(.06,8,6),i);d.position.y=.5,s.add(c,u,d),s.position.set(e+.5,0,n+.5),s.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(s),r.parts=[],r.lamp=a,r.bell=!0,r.lit&&this.lightTarget(e,n)}}isBlock(e,t){let n=Math.floor(e),r=Math.floor(t);return this.blocks.some(e=>e.x===n&&e.z===r)}tryPush(e,t,n,r){let i=this.blocks.find(n=>n.x===Math.floor(e)&&n.z===Math.floor(t));if(!i||i.t<1)return!1;let a=i.x+n,o=i.z+r,s=this.cellAt(a+.5,o+.5);return!s||s.top!==0||![`grass`,`sand`,`plate`].includes(s.kind)||this.actors.some(e=>Math.abs(e.x-(a+.5))<.8&&Math.abs(e.z-(o+.5))<.8)?!1:(this.placeBlock(i,a,o,!0),this.updatePlates(!0),!0)}blockPositions(){return this.blocks.map(e=>[e.x,e.z])}setBlocks(e){this.blocks.forEach((t,n)=>{let r=e[n];r&&this.placeBlock(t,r[0],r[1],!1)}),this.updatePlates(!1)}resetBlocks(){this.setBlocks(this.blocks.map(e=>e.home))}placeBlock(e,t,n,r){this.cells[e.z*this.width+e.x].top=0,e.from.copy(e.mesh.position),e.x=t,e.z=n,this.cells[n*this.width+t].top=Ne,e.t=+!r,r||e.mesh.position.set(t+.5,Ne/2,n+.5)}updatePlates(e){for(let t of this.plates.values()){let n=this.blocks.some(e=>e.x===t.x&&e.z===t.z);n!==t.pressed&&(t.pressed=n,t.mat.color.setHex(n?4636768:0xc0503a),t.mesh.position.y=n?.01:.04,e&&this.onPlate(`${t.x},${t.z}`,n))}}resetTargets(){for(let e of this.targets.values())e.lit=!1,e.lamp.color.setHex(e.bell?0xa8743a:0xd83a2a),e.lamp.emissive.setHex(e.bell?0:4852230)}litTargets(){return[...this.targets.values()].filter(e=>e.lit).map(e=>[e.x,e.z])}closedDoorAt(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.doors.get(r*this.width+n);return i&&!i.open?`${n},${r}`:null}closedDoors(){return[...this.doors.values()].filter(e=>!e.open).map(e=>({id:`${e.x},${e.z}`,center:new D(e.x+.5,0,e.z+.5)}))}openDoor(e,t,n=!1){let r=Math.floor(t)*this.width+Math.floor(e),i=this.doors.get(r);return!i||i.open?!1:(i.open=!0,n&&(i.sink=1),this.cells[r].top=0,!0)}openedDoors(){return[...this.doors.values()].filter(e=>e.open).map(e=>[e.x,e.z])}get brokenCrates(){return[...this.broken]}update(e,t){let n=this.openFront;this.openFront=!1;let r=new g,i=!1;for(let e of this.walls){let a=this.inFront(e.x,e.z,t)||n&&(n===`all`||(n===`near`?this.inFront(e.x,e.z,t,12,8):e.x+1>=this.width||e.z+1>=this.depth));if(a!==e.cut){e.cut=a,i=!0;for(let t=Fe;t<Pe;t++)a?r.makeScale(0,0,0):r.makeTranslation(e.x+.5,t*je+je/2,e.z+.5),this.wallMesh.setMatrixAt(e.index+t,r)}}i&&(this.wallMesh.instanceMatrix.needsUpdate=!0);let a=!1,o=new g().makeScale(1,.12,1),s=new g;if(this.trees.forEach((e,n)=>{let r=this.inFront(e.x,e.z,t);if(r!==e.cut){e.cut=r,a=!0;for(let t of this.treeParts)s.copy(e.m),r&&s.multiply(o),t.im.setMatrixAt(n,s.multiply(t.local))}}),a)for(let e of this.treeParts)e.im.instanceMatrix.needsUpdate=!0;for(let n of this.doors.values()){let r=this.inFront(n.x,n.z,t)?Fe/Pe:1;n.scale+=(r-n.scale)*Math.min(1,e*10),n.open&&(n.sink=Math.min(1,n.sink+e*1.2)),n.mesh.scale.y=n.scale*(1-n.sink)+.001}this.updateRoofs(e,t);for(let t of this.blocks){if(t.t>=1)continue;t.t=Math.min(1,t.t+e*4);let n=t.t*t.t*(3-2*t.t);t.mesh.position.set(t.from.x+(t.x+.5-t.from.x)*n,Ne/2,t.from.z+(t.z+.5-t.from.z)*n),this.style.snowball&&(t.mesh.rotation.x+=(t.z+.5-t.from.z)*e*8,t.mesh.rotation.z-=(t.x+.5-t.from.x)*e*8)}}updateRoofs(e,t){let n=1.2;for(let r of this.roofs){let i=t.x>r.x0-n&&t.x<r.x1+n&&t.z>r.z0-n&&t.z<r.z1+n,a=this.walls.some(e=>e.cut&&e.x>=r.x0&&e.x<r.x1&&e.z>=r.z0&&e.z<r.z1);r.opacity+=((i||a?0:1)-r.opacity)*Math.min(1,e*6),r.mat.opacity=r.opacity,r.mat.depthWrite=r.opacity>.95,r.group.visible=r.opacity>.02,r.group.traverse(e=>{e.isMesh&&(e.castShadow=r.opacity>.5)})}}isCut(e,t){return this.walls.some(n=>n.x===e&&n.z===t&&n.cut)}inFront(e,t,n,r=6,i=2.4){let a=e+.5-n.x,o=t+.5-n.z,s=a+o,c=a-o;return s>.3&&s<r&&Math.abs(c)<i}breakCrate(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.cellAt(e,t);if(!i||i.kind!==`crate`)return null;i.kind=`grass`,i.top=0,this.broken.push([n,r]);let a=r*this.width+n,o=this.crates.get(a);return o&&(this.group.remove(o),this.crates.delete(a)),new D(n+.5,Ne/2,r+.5)}buildBlocks(){let e=new f({color:9077880,flatShading:!0}),t=new f({color:0xb0a898,flatShading:!0});for(let[n,r]of this.blockStarts){let i=new O,s=new o(new x(.9,Ne,.9),e),c=new o(new x(.7,.04,.7),t);if(c.position.y=.52,this.style.snowball){let e=new f({color:0xf6f9fd,flatShading:!0}),t=new o(new a(.46,1),e);t.scale.y=.95;let n=new o(new a(.14,0),e);n.position.set(.3,.22,.18);let r=new o(new a(.11,0),e);r.position.set(-.22,-.1,-.34),i.add(t,n,r)}else i.add(s,c);i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i.position.set(n+.5,Ne/2,r+.5),this.group.add(i),this.cells[r*this.width+n].top=Ne,this.blocks.push({x:n,z:r,home:[n,r],mesh:i,from:i.position.clone(),t:1})}this.updatePlates(!1)}build(){let e=new x(1,je,1),t=new f({flatShading:!0}),n=0;for(let e of this.cells)n+=1,e.kind===`stone`&&(n+=Math.round(e.top/je));let r=this.cells.filter(e=>e.kind===`wall`).length*Pe;this.wallMesh=new i(e,t,r),this.wallMesh.castShadow=!0,this.wallMesh.receiveShadow=!0;let a=0,s=new i(e,t,n);s.castShadow=!0,s.receiveShadow=!0;let c=new g,l=new w,u=0,p=(e,t,n,r,i)=>{c.makeTranslation(e+.5,t+je/2,n+.5),s.setMatrixAt(u,c),l.setHex(r).offsetHSL(0,0,(Ue(e,t,n)-.5)*i),s.setColorAt(u,l),u++},m=He(),h=[],_=[],v=Ve();for(let e=0;e<this.depth;e++)for(let t=0;t<this.width;t++){let n=this.cells[e*this.width+t],r=n.kind===`sand`?this.style.sand:n.kind===`water`?2838382:this.style.grass;if(p(t,-.5,e,r,.06),n.kind===`stone`){let r=Math.round(n.top/je);for(let n=0;n<r;n++)p(t,n*je,e,n===r-1?this.style.stoneTop:this.style.stone,.05)}else if(n.kind===`wall`){this.walls.push({x:t,z:e,index:a,cut:!1});for(let n=0;n<Pe;n++)c.makeTranslation(t+.5,n*je+je/2,e+.5),this.wallMesh.setMatrixAt(a,c),this.wallMesh.setColorAt(a,l.setHex(this.style.wall).offsetHSL(0,0,(Ue(t,n,e)-.5)*.08)),a++}else if(n.kind===`door`){let n=Be(Pe*je);n.position.set(t+.5,0,e+.5),this.group.add(n),this.doors.set(e*this.width+t,{x:t,z:e,mesh:n,open:!1,scale:1,sink:0})}else if(n.kind===`tree`){let n=new g().compose(new D(t+.5,0,e+.5),new d().setFromAxisAngle(Re,Ue(t,0,e)*Math.PI*2),new D().setScalar(.85+Ue(e,1,t)*.35));h.push(n),this.trees.push({x:t,z:e,m:n,cut:!1})}else if(n.kind===`plate`){let n=new f({color:0xc0503a}),r=new o(new x(.78,.08,.78),n);r.position.set(t+.5,.04,e+.5),r.receiveShadow=!0,this.group.add(r),this.plates.set(e*this.width+t,{x:t,z:e,pressed:!1,mesh:r,mat:n})}else if(n.kind===`target`){let n=new o(new x(.62,Ne,.62),new f({color:6974066,flatShading:!0}));n.position.set(t+.5,Ne/2,e+.5);let r=new f({color:0xd83a2a,emissive:4852230}),i=new o(new b(.26,.26,.14,16),r);i.position.set(t+.5,1.07,e+.5);for(let e of[n,i])e.castShadow=!0,e.receiveShadow=!0;this.group.add(n,i),this.targets.set(e*this.width+t,{x:t,z:e,lamp:r,lit:!1,parts:[n,i]})}else if(n.kind===`crate`){let n=v.clone();n.position.set(t+.5,0,e+.5),n.rotation.y=(Ue(t,2,e)-.5)*.3,this.group.add(n),this.crates.set(e*this.width+t,n)}else n.kind===`water`&&_.push(new g().makeTranslation(t+.5,-.12,e+.5))}if(s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),this.wallMesh.instanceColor&&(this.wallMesh.instanceColor.needsUpdate=!0),this.group.add(s,this.wallMesh),h.length)for(let e of m.children){let t=new i(e.geometry,e.material,h.length),n=new g().makeTranslation(0,e.position.y,0);h.forEach((e,r)=>t.setMatrixAt(r,new g().multiplyMatrices(e,n))),this.treeParts.push({im:t,local:n}),t.castShadow=!0,t.receiveShadow=!0,this.group.add(t)}if(_.length){let e=new i(new x(1,.05,1),new f({color:5219289,transparent:!0,opacity:.75}),_.length);_.forEach((t,n)=>e.setMatrixAt(n,t)),this.group.add(e)}}},Re=new D(0,1,0);function ze(e){if(e===`.`||e===`S`)return{kind:`grass`,top:0};if(e===`=`)return{kind:`sand`,top:0};if(e===`#`)return{kind:`wall`,top:1/0};if(e===`T`)return{kind:`tree`,top:1/0};if(e===`~`)return{kind:`water`,top:1/0};if(e===`B`)return{kind:`crate`,top:Ne};if(e===`D`)return{kind:`door`,top:1/0};if(e===`O`)return{kind:`target`,top:Ne};if(e===`X`)return{kind:`plate`,top:0};if(e===`P`)return{kind:`grass`,top:0};if(e>=`1`&&e<=`9`)return{kind:`stone`,top:Number(e)*je};throw Error(`모르는 지도 글자: "${e}"`)}function Be(e){let t=new O,n=new f({color:9067051,flatShading:!0}),r=new f({color:3881792,flatShading:!0});for(let r=-1;r<=1;r++){let i=new o(new x(.31,e,.7),n);i.position.set(r*.32,e/2,0),t.add(i)}for(let n of[e*.25,e*.7]){let e=new o(new x(1,.1,.76),r);e.position.y=n,t.add(e)}let i=new o(new x(.16,.2,.84),new f({color:0xe0b84a}));return i.position.y=e*.42,t.add(i),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t}function Ve(){let e=new O,t=new f({color:0xb07a3c,flatShading:!0}),n=new f({color:7226912,flatShading:!0}),r=new o(new x(.84,.96,.84),t);r.position.y=Ne/2,e.add(r);for(let[t,r]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let i=new o(new x(.12,Ne,.12),n);i.position.set(t*.42,Ne/2,r*.42),e.add(i)}for(let t of[.08,.92]){let r=new o(new x(.9,.1,.9),n);r.position.y=t,e.add(r)}return e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e}function He(){let e=new O,t=new o(new b(.1,.14,.8,6),new f({color:8016434,flatShading:!0}));t.position.y=.4;let n=new f({color:4164154,flatShading:!0}),r=new o(new C(.55,1,7),n);r.position.y=1.1;let i=new o(new C(.4,.8,7),n);i.position.y=1.6;for(let n of[t,r,i])n.castShadow=!0,n.receiveShadow=!0,e.add(n);return e}function Ue(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}var We={story:{name:`이야기`,note:`적이 느리고 약하다. 놀이 시간이 길고 몇 번 더 틀려도 된다`,foe:.75,hit:1,guard:2.4,choke:3,time:1.5,last:.7,miss:2},normal:{name:`보통`,note:`처음 만든 그대로`,foe:1,hit:0,guard:1.2,choke:1.5,time:1,last:1,miss:0},hard:{name:`도전`,note:`적이 빠르고 놀이 시간이 짧다. 덜 틀려야 한다`,foe:1.2,hit:0,guard:1.2,choke:1.2,time:.8,last:1.25,miss:-1}},Ge=[`story`,`normal`,`hard`],Ke=`lba-web-level`,qe=new Set([`hose`,`freeze`,`sprout`]),Je=new Set([`paint`]),Ye=[`misses`,`lives`,`wet`,`falls`],Xe=()=>{try{let e=localStorage.getItem(Ke);return Ge.includes(e)?e:`normal`}catch{return`normal`}},Ze=new class{id=Xe();base=[];get now(){return We[this.id]}bind(e){for(let t of Object.values(e))for(let[e,n]of Object.entries(t)){if(!n||typeof n!=`object`||!(`on`in n))continue;let t=n;typeof t.time==`number`&&!Je.has(e)&&this.base.push({def:t,field:`time`,was:t.time,kind:qe.has(e)?`last`:`time`});for(let e of Ye)typeof t[e]==`number`&&this.base.push({def:t,field:e,was:t[e],kind:`miss`})}this.apply()}apply(){let e=this.now;for(let t of this.base)t.def[t.field]=t.kind===`miss`?Math.max(1,t.was+e.miss):Math.round(t.was*(t.kind===`time`?e.time:e.last))}set(e){this.id=e;try{localStorage.setItem(Ke,e)}catch{}this.apply()}change(e){this.set(Ge[(Ge.indexOf(this.id)+e+Ge.length)%Ge.length])}clock(e){return e>=10?Math.round(e*this.now.time):e}},Qe=[{id:`normal`,key:`Digit1`,label:`일반`,action:`살펴보기`,color:`#7fc8ff`,speed:2.6,turn:3.2,crouch:!1,throw:{speed:6,up:4,bounces:3}},{id:`athletic`,key:`Digit2`,label:`운동`,action:`점프`,color:`#8be08b`,speed:5,turn:4,crouch:!1,throw:{speed:8,up:6.5,bounces:3}},{id:`aggressive`,key:`Digit3`,label:`공격`,action:`박치기`,color:`#ff8a7a`,speed:2.8,turn:4.2,crouch:!1,throw:{speed:12,up:1.2,bounces:2}},{id:`discreet`,key:`Digit4`,label:`은밀`,action:`앉아 숨기(누르는 동안)`,color:`#c9a6ff`,speed:1.2,turn:2.4,crouch:!0,throw:{speed:4,up:2.2,bounces:1}}];function $e(e){return Qe.find(t=>t.id===e)}var et=.28,tt=je+.05,nt=-.45,rt=.6,it=1.6,at=-20,ot=6,st=.25,ct=.75,lt=.62,ut=new ce(-1,-1).normalize(),dt=new ce(1,-1).normalize(),ft=class{speedMul=1;canSwim=!1;swimming=!1;object=new O;position=new D;heading=0;mode=`tank`;behaviour=$e(`normal`);onGround=!0;hiding=!1;maxLife=10;life=10;maxMagic=10;magic=10;invuln=0;knock=new ce;vy=0;walkPhase=0;punchTimer=-1;cooldown=0;parts;character=null;constructor(e){this.position.copy(e),this.parts=ht(),this.object.add(this.parts.root),this.sync()}setCharacter(e){this.object.remove(this.parts.root),this.object.add(e.root),this.character=e,this.lying&&e.die()}hurt(e,t){if(this.invuln>0||this.life<=0)return!1;this.life=Math.max(0,this.life-e),this.invuln=Ze.now.guard;let n=this.position.x-t.x,r=this.position.z-t.z,i=Math.hypot(n,r)||1;return this.knock.set(n/i*6,r/i*6),this.hiding=!1,this.character?.emote(`No`,!0),!0}lying=!1;playDeath(){this.lying=!0,this.character?.die()}unpose(e=!1){this.lying&&(this.lying=!1,this.character?.revive(),e&&this.character?.emote(`StandUp`,!0))}emote(e){this.character?.emote(e,!0)}gesture(e){this.character?.gesture(e)}set talking(e){this.character&&(this.character.face.talking=e)}get face(){return this.character?.face}get resting(){return this.character?.resting??!1}revive(){this.life=this.maxLife,this.magic=this.maxMagic,this.invuln=1.5,this.lying=!1,this.character?.revive()}teleport(e,t,n,r){let i=r.topAt(e,t);this.position.set(e,Number.isFinite(i)?i:0,t),this.heading=n,this.vy=0,this.onGround=!0,this.hiding=!1,this.punchTimer=-1,this.knock.set(0,0),this.sync()}ride(e,t,n,r=0){this.position.copy(e),this.heading=t,this.hiding=!1,this.character?.update(n,{speed:r,running:!1,onGround:!0,jumped:!1,crouch:0}),(this.character?.root??this.parts.root).visible=!0,this.sync()}push(e,t,n){this.canStand(n,this.position.x+e,this.position.z)&&(this.position.x+=e),this.canStand(n,this.position.x,this.position.z+t)&&(this.position.z+=t)}forward(){return new ce(Math.sin(this.heading),Math.cos(this.heading))}handPosition(e=new D){let t=this.forward(),n=this.hiding?.5:this.behaviour.crouch?.75:.95;return e.set(this.position.x+t.x*.35,this.position.y+n,this.position.z+t.y*.35)}playBark(){this.character?.emote(`Bark`,!0)}playThrow(){this.character?.emote(`Throw`,!0)}update(e,t,n){let r={punchAt:null,inspected:!1,jumped:!1,landed:!1,swung:!1},i=Qe.find(e=>t.wasPressed(e.key));i&&(this.behaviour=i);let a=this.behaviour;this.cooldown=Math.max(0,this.cooldown-e),this.hiding=a.id===`discreet`&&this.onGround&&t.isDown(`Space`);let o=0;if(!this.hiding){if(this.mode===`tank`){let n=+!!t.isDown(`ArrowLeft`,`KeyA`)-!!t.isDown(`ArrowRight`,`KeyD`);this.heading+=n*a.turn*e,t.isDown(`ArrowUp`,`KeyW`)?o=a.speed:t.isDown(`ArrowDown`,`KeyS`)&&(o=-Math.min(it,a.speed))}else{let n=+!!t.isDown(`ArrowRight`,`KeyD`)-!!t.isDown(`ArrowLeft`,`KeyA`),r=+!!t.isDown(`ArrowUp`,`KeyW`)-!!t.isDown(`ArrowDown`,`KeyS`);if(n!==0||r!==0){let t=dt.x*n+ut.x*r,i=dt.y*n+ut.y*r,s=Math.atan2(t,i);this.heading=mt(this.heading,s,12*e),o=a.speed}}}o*=this.speedMul,this.swimming=this.canSwim&&n.isWater(this.position.x,this.position.z),this.swimming&&(o*=rt),this.punchTimer>=0&&(o=0);let s=o*e,c=this.position.x+Math.sin(this.heading)*s,l=this.position.z+Math.cos(this.heading)*s;if(this.canStand(n,c,this.position.z)&&(this.position.x=c),this.canStand(n,this.position.x,l)&&(this.position.z=l),this.knock.lengthSq()>.01){let t=this.position.x+this.knock.x*e,r=this.position.z+this.knock.y*e;this.canStand(n,t,this.position.z)&&(this.position.x=t),this.canStand(n,this.position.x,r)&&(this.position.z=r),this.knock.multiplyScalar(Math.exp(-e*9))}this.invuln=Math.max(0,this.invuln-e);let u=this.character?.root??this.parts.root;u.visible=this.invuln===0||Math.floor(this.invuln*14)%2==0;let d=!1;if(t.wasPressed(`Space`)&&this.onGround&&this.cooldown===0&&(a.id===`athletic`&&!this.swimming?(this.vy=ot,this.onGround=!1,d=!0,r.jumped=!0):a.id===`aggressive`?(this.character?.emote(`Punch`,!0),this.punchTimer=st,r.swung=!0,this.cooldown=.55):a.id===`normal`&&(this.character?.emote(`Yes`),r.inspected=!0,this.cooldown=.8)),this.punchTimer>=0&&(this.punchTimer-=e,this.punchTimer<0)){let e=this.forward();r.punchAt=new D(this.position.x+e.x*ct,this.position.y+.6,this.position.z+e.y*ct)}let f=this.groundAt(n,this.position.x,this.position.z);this.onGround&&this.position.y>f+.01&&(this.onGround=!1),this.onGround?this.position.y=f:(this.vy+=at*e,this.position.y+=this.vy*e,this.position.y<=f&&(this.vy<-3&&(r.landed=!0),this.position.y=f,this.vy=0,this.onGround=!0));let p=this.hiding?2:+!!a.crouch;return this.character?this.character.update(e,{speed:o,running:a.id===`athletic`,onGround:this.onGround,jumped:d,crouch:p}):(this.animate(e,Math.abs(o),a.id===`athletic`),this.parts.root.scale.y=p===2?.6:p===1?.82:1),this.sync(),r}top(e,t,n){let r=e.topAt(t,n);return r===1/0&&this.canSwim&&e.isWater(t,n)?nt:r}canStand(e,t,n){for(let[r,i]of pt)if(this.top(e,t+r*et,n+i*et)>this.position.y+tt)return!1;for(let r of e.actors){let e=Math.hypot(this.position.x-r.x,this.position.z-r.z),i=Math.hypot(t-r.x,n-r.z);if(i<lt&&i<e)return!1}return!0}groundAt(e,t,n){let r=-1/0;for(let[i,a]of pt){let o=this.top(e,t+i*et,n+a*et);o<=this.position.y+tt&&(r=Math.max(r,o))}return r===-1/0?0:r}animate(e,t,n){let r=this.parts;if(t>.01&&this.onGround){this.walkPhase+=e*(4+t*2.2);let i=Math.sin(this.walkPhase)*(n?.9:.6);r.legL.rotation.x=i,r.legR.rotation.x=-i,r.armL.rotation.x=-i*.8,r.armR.rotation.x=i*.8,r.body.position.y=.72+Math.abs(Math.cos(this.walkPhase))*.04}else if(!this.onGround)r.legL.rotation.x=.5,r.legR.rotation.x=-.3,r.armL.rotation.x=-1.2,r.armR.rotation.x=-1.2;else{this.walkPhase+=e*2;for(let e of[r.legL,r.legR,r.armL,r.armR])e.rotation.x*=.8;r.body.position.y=.72+Math.sin(this.walkPhase)*.012}}sync(){this.object.position.copy(this.position),this.object.rotation.y=this.heading}},pt=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];function mt(e,t,n){let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+m.clamp(r,-n,n)}function ht(){let e=e=>new f({color:e,flatShading:!0}),t=e(1578e4),n=e(0xd9732b),r=e(3951211),i=e(2959910),s=e(3124890),c=new O,l=t=>{let n=new O;n.position.set(t,.42,0);let i=new o(new x(.14,.42,.16),r);i.position.y=-.21;let a=new o(new x(.16,.08,.24),e(5913122));return a.position.set(0,-.4,.04),n.add(i,a),n},u=l(.1),d=l(-.1),p=new O;p.position.y=.72;let m=new o(new b(.17,.24,.5,7),n),h=new o(new T(.15,.05,5,8),s);h.rotation.x=Math.PI/2,h.position.y=.24;let g=new o(new a(.2,1),t);g.position.y=.48;let _=new o(new C(.22,.26,7),i);_.position.y=.66;let v=new o(new x(.05,.05,.08),t);v.position.set(0,.47,.2);let ee=e=>{let r=new O;r.position.set(e,.2,0);let i=new o(new x(.1,.36,.1),n);i.position.y=-.18;let a=new o(new x(.1,.1,.1),t);return a.position.y=-.4,r.add(i,a),r},te=ee(.25),y=ee(-.25);return p.add(m,h,g,_,v,te,y),c.add(u,d,p),c.traverse(e=>{e instanceof o&&(e.castShadow=!0)}),{root:c,body:p,legL:u,legR:d,armL:te,armR:y}}var gt=class{camera;target=new D;viewHeight=13;offset=new D(1,.95,1).normalize().multiplyScalar(40);recentering=!1;ndc=new D;held=!1;framed=!1;home=0;constructor(e){this.camera=new ne(-1,1,1,-1,.1,200),this.target.copy(e),this.resize(),window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`wheel`,e=>{this.viewHeight=m.clamp(this.viewHeight*(1+e.deltaY*.001),6,28),this.resize()},{passive:!0})}snap(e){this.target.copy(e),this.recentering=!1}recenter(){this.recentering=!0}frame(e,t){if(!t?.length||window.innerWidth>=window.innerHeight)return this.framed&&(this.framed=!1,this.setView(this.home),this.recentering=!0),!1;this.framed||(this.framed=!0,this.home=this.viewHeight);let n=Math.sin(Math.atan2(.95,Math.SQRT2)),r=t.map(([e,t])=>(e-t)/Math.SQRT2),i=t.map(([e,t])=>-(e+t)/Math.SQRT2*n),[a,o,s,c]=[Math.min(...r),Math.max(...r),Math.min(...i),Math.max(...i)+1.6],l=window.innerWidth/window.innerHeight,u=m.clamp(Math.max((o-a+1.8)/l,(c-s+1)/.49),this.home,30),d=1-Math.exp(-e*4);this.setView(this.viewHeight+(u-this.viewHeight)*d);let f=(a+o)/2,p=((s+c)/2-u*.075)/n;return this.target.lerp(new D((f-p)/Math.SQRT2,this.target.y,(-f-p)/Math.SQRT2),d),!0}update(e,t){this.ndc.copy(t).project(this.camera),this.framed||this.held?this.recentering=!1:(Math.abs(this.ndc.x)>.6||Math.abs(this.ndc.y)>.6)&&(this.recentering=!0),this.recentering&&(this.target.lerp(t,1-Math.exp(-e*5)),this.target.distanceTo(t)<.05&&(this.recentering=!1)),this.camera.position.copy(this.target).add(this.offset),this.camera.lookAt(this.target)}setView(e){Math.abs(e-this.viewHeight)<.001||(this.viewHeight=e,this.resize())}resize(){let e=window.innerWidth/window.innerHeight,t=this.viewHeight/2;this.camera.left=-t*e,this.camera.right=t*e,this.camera.top=t,this.camera.bottom=-t,this.camera.updateProjectionMatrix()}},_t={isDown:()=>!1,wasPressed:()=>!1},vt={0:`Space`,1:`Enter`,2:`KeyF`,3:`Digit1`,4:`PadPrev`,5:`PadNext`,6:`KeyG`,7:`KeyR`,8:`KeyV`,9:`Escape`,12:`ArrowUp`,13:`ArrowDown`,14:`ArrowLeft`,15:`ArrowRight`},yt=.45,bt=class{held=new Set;pressed=new Set;padHeld=new Set;onPadConnect=()=>{};constructor(){window.addEventListener(`keydown`,e=>{[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault(),this.held.has(e.code)||this.pressed.add(e.code),this.held.add(e.code)}),window.addEventListener(`keyup`,e=>this.held.delete(e.code)),window.addEventListener(`blur`,()=>this.held.clear()),window.addEventListener(`gamepadconnected`,e=>this.onPadConnect(e.gamepad.id))}pollGamepad(){let e=navigator.getGamepads?.().find(e=>e&&e.connected),t=new Set;if(e){e.buttons.forEach((e,n)=>{e.pressed&&vt[n]&&t.add(vt[n])});let[n=0,r=0]=e.axes;n<-.45&&t.add(`ArrowLeft`),n>yt&&t.add(`ArrowRight`),r<-.45&&t.add(`ArrowUp`),r>yt&&t.add(`ArrowDown`)}for(let e of t)this.padHeld.has(e)||this.pressed.add(e);this.padHeld=t}virtualHeld=new Set;setVirtual(e,t){t&&!this.virtualHeld.has(e)?(this.pressed.add(e),this.virtualHeld.add(e)):t||this.virtualHeld.delete(e)}inject(e){this.pressed.add(e)}isDown(...e){return e.some(e=>this.held.has(e)||this.padHeld.has(e)||this.virtualHeld.has(e))}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear()}},xt=new D(1,0,0),St=new D(0,1,0),Ct=new D(0,0,1),wt=new d,Tt=new D,Et=e=>{let t=e.material?.color;return!!t&&t.r+t.g+t.b<.03},Dt=class{talking=!1;eyes=[];tail=[];ears=[];head;saved=new d;t=Math.random()*10;blinkT=1+Math.random()*4;twitchT=3+Math.random()*6;wagT=0;perkT=0;nod=0;shut=0;constructor(e){this.head=e.getObjectByName(`head`);let t=e.getObjectByName(`hips`),n=e=>({mesh:e,pos:e.position.clone(),quat:e.quaternion.clone(),scaleY:e.scale.y}),r=(this.head?.children??[]).filter(e=>e.isMesh),i=r.filter(e=>Et(e)&&Math.abs(e.position.x)>.1&&Math.abs(e.position.x)<.3&&e.position.z>.22);for(let e of r)e.scale.x<.14&&i.some(t=>Math.hypot(t.position.x-e.position.x,t.position.y-e.position.y)<.07&&e.position.z>t.position.z-.06)&&this.eyes.push(n(e));let a=(e,t)=>{let r=n(e),i=Math.sign(r.pos.x);this.ears.push({...r,side:i,flop:t,pivot:t?r.pos.clone().add(Tt.set(-i*.06,.2,0)):r.pos.clone().add(Tt.set(0,-.14,0))})},o=r.filter(e=>e.name.startsWith(`Sphere`)&&Math.abs(e.position.x)>.35&&e.scale.y>e.scale.x*1.5),s=r.filter(e=>e.name.startsWith(`Cone`)&&Math.abs(e.position.x)>.17&&e.position.y>.6);o.length===2?o.forEach(e=>a(e,!0)):(s.length===2||s.length===4)&&s.forEach(e=>a(e,!1));for(let e of t?.children??[])e.isMesh&&e.position.z<-.25&&Math.abs(e.position.x)<.05&&e.scale.x<.3&&this.tail.push(n(e))}wag(e=2.5){this.wagT=Math.max(this.wagT,e)}perk(e=1.4){this.perkT=Math.max(this.perkT,e)}get wagging(){return this.wagT>0}get perking(){return this.perkT>0}before(){this.head?.quaternion.copy(this.saved)}after(e,t=!1){this.t+=e,this.blinkT-=e,this.blinkT<-.14&&(this.blinkT=Math.random()<.2?.12:2+Math.random()*4);let n=t||this.blinkT<0?1:0;if(n!==this.shut){this.shut=n;for(let e of this.eyes)e.mesh.scale.y=e.scaleY*(n?.12:1)}if(this.head&&(this.saved.copy(this.head.quaternion),this.nod+=(+!!this.talking-this.nod)*Math.min(1,e*8),this.nod>.01&&(this.head.quaternion.multiply(wt.setFromAxisAngle(xt,this.nod*(.05+.07*Math.sin(this.t*9)))),this.head.quaternion.multiply(wt.setFromAxisAngle(Ct,this.nod*.07*Math.sin(this.t*2.3))))),this.tail.length&&(this.wagT>0||this.tail[0].mesh.quaternion.angleTo(this.tail[0].quat)>.001)){this.wagT=Math.max(0,this.wagT-e);let t=this.wagT>0?Math.sin(this.t*17)*.55*Math.min(1,this.wagT*3):0;wt.setFromAxisAngle(St,t);for(let e of this.tail)this.turn(e,Tt.set(0,.2,-.24),wt)}if(this.ears.length){this.twitchT-=e,this.twitchT<-.25&&(this.twitchT=4+Math.random()*8);let t=this.twitchT<0?Math.sin(-this.twitchT/.25*Math.PI)*.35:0;this.perkT=Math.max(0,this.perkT-e);let n=this.perkT>0?Math.min(1,this.perkT*5):0;for(let e of this.ears){let r=Math.max(n,e.side>0?t:0);wt.setFromAxisAngle(e.flop?Ct:xt,e.flop?e.side*r*.75:r*.4),this.turn(e,Tt.copy(e.pivot),wt)}}}turn(e,t,n){e.mesh.position.copy(e.pos).sub(t).applyQuaternion(n).add(t),e.mesh.quaternion.copy(n).multiply(e.quat)}};function Ot(e){e.updateMatrixWorld(!0);let t=new Dt(e);At(e,new Set([...t.eyes,...t.ears,...t.tail].map(e=>e.mesh))),Mt(e)}function kt(e,t){let n=new Ee;for(let r of t){let t=e.getAttribute(r),i=t.itemSize,a=r===`skinIndex`?new Uint16Array(t.count*i):new Float32Array(t.count*i);for(let e=0;e<t.count;e++)for(let n=0;n<i;n++)a[e*i+n]=t.getComponent(e,n);n.setAttribute(r,new he(a,i))}let r=e.index;return r&&n.setIndex(Array.from(r.array)),n}function At(e,t){let n=new Map;e.traverse(e=>{let r=e;if(!r.isMesh||r.isSkinnedMesh||t.has(r)||r.children.length||!r.parent||Array.isArray(r.material))return;let i=`${r.parent.uuid} ${r.material.uuid}`;n.set(i,[...n.get(i)??[],r])});for(let e of n.values()){if(e.length<2)continue;let t=[`position`,`normal`,...e.every(e=>e.geometry.getAttribute(`uv`))?[`uv`]:[]],n=e.map(e=>(e.updateMatrix(),kt(e.geometry,t).applyMatrix4(e.matrix))),r=fe(n);if(!r)continue;let i=new o(r,e[0].material);i.name=`merged_${e[0].name}`,e[0].parent.add(i);for(let t of e)t.removeFromParent()}}var jt=(e,t)=>e.elements.every((e,n)=>Math.abs(e-t.elements[n])<.002);function Mt(t){let n=new Map;t.traverse(e=>{let t=e;if(!t.isSkinnedMesh||Array.isArray(t.material)||t.children.length)return;let r=`${t.parent?.uuid} ${t.material.uuid}`;n.set(r,[...n.get(r)??[],t])});for(let t of n.values()){if(t.length<2)continue;let n=t[0],r=n.skeleton.bones,i=n.skeleton.boneInverses.map(e=>e.clone().invert()),a=[],o=[];for(let e of t){let t=e.skeleton;if(t.bones.length!==r.length||t.bones.some((e,t)=>e!==r[t]))continue;let s=r=>n.bindMatrix.clone().invert().multiply(i[r]).multiply(t.boneInverses[r]).multiply(e.bindMatrix),c=s(0);t.boneInverses.every((e,t)=>jt(s(t),c))&&(a.push(kt(e.geometry,[`position`,`normal`,`uv`,`skinIndex`,`skinWeight`]).applyMatrix4(c)),o.push(e))}if(a.length<2)continue;let s=fe(a);if(!s)continue;let c=new e(s,n.material);c.name=`merged_${n.name}`,c.position.copy(n.position),c.quaternion.copy(n.quaternion),c.scale.copy(n.scale),n.parent.add(c),c.bind(n.skeleton,n.bindMatrix);for(let e of o)e.removeFromParent()}}var Nt=[`Jump`,`Wave`,`Yes`,`No`,`ThumbsUp`,`Punch`,`Throw`,`Death`,`StandUp`,`Bark`,`SitDown`],Pt={Throw:`Punch`,StandUp:`Yes`,Bark:`Yes`},Ft=.2,It=.7,Lt=new Map,Rt=e=>void zt(e).catch(()=>{});function zt(e){let t=Lt.get(e);return t||(t=new ge().setMeshoptDecoder(we).loadAsync(e).then(t=>(e.includes(`/cast/`)&&Ot(t.scene),t)),Lt.set(e,t),t.catch(()=>Lt.delete(e))),t}var Bt=class e{root;face;height;spinT=0;rest=!1;mixer;actions=new Map;current;oneShot=null;wasOnGround=!0;dead=!1;mats=[];walkSpeed;runSpeed;maxRate;static async load(t,n,r={}){let i=typeof r==`number`?{tint:r}:r,[a,o]=await Promise.all([zt(t),i.anims?zt(i.anims):null]),s=xe(a.scene);return new e(s,o?o.animations:a.animations,n,i)}constructor(e,t,n,r){let i=r.tint;this.walkSpeed=r.walkSpeed??2.2,this.runSpeed=r.runSpeed??5,this.maxRate=r.maxRate??1/0;let a=new Ce().setFromObject(e),o=n/(a.max.y-a.min.y);e.scale.setScalar(o),e.position.y=-a.min.y*o,e.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0,t.receiveShadow=!0;let e=t.material.clone();t.material=e,i!==void 0&&e.name===`Main`&&e.color.setHex(i),this.mats.includes(e)||this.mats.push(e)}}),this.height=n,this.face=new Dt(e);for(let e of this.face.eyes)e.mesh.castShadow=!1;this.root=new O,this.root.add(e),this.mixer=new ve(e);let s=new Map(t.map(e=>[e.name,e])),c=new Set([...t.map(e=>e.name),...Object.keys(r.clips??{})]);for(let e of c){let t=s.get(r.clips?.[e]??e);if(!t)continue;let n=this.mixer.clipAction(t);Nt.includes(e)&&(n.setLoop(p,1),n.clampWhenFinished=!0),this.actions.set(e,n)}this.current=this.action(`Idle`),this.current.play(),this.mixer.addEventListener(`finished`,e=>{e.action===this.oneShot&&e.action!==this.actions.get(`Jump`)&&(this.oneShot=null)})}emote(e,t=!1){if(this.oneShot&&!t||(this.stand(),this.oneShot===this.actions.get(`Jump`)&&t))return;let n=this.action(e);this.oneShot=n,n===this.current?n.reset().play():this.fadeTo(n,.08)}gesture(e){e===`Wag`?this.face.wag():e===`Perk`?this.face.perk():!this.spinT&&!this.rest&&(this.spinT=It,this.face.wag(1.7))}stand(){this.spinT=0,this.rest=!1,this.root.rotation.y=0}get resting(){return this.rest||this.spinT>0}die(){this.dead=!0,this.fadeTo(this.action(`Death`),.1)}revive(){this.dead=!1,this.oneShot=null,this.fadeTo(this.action(`Idle`),.1)}fade(e){for(let t of this.mats)t.transparent=e<1,t.opacity=e,t.depthWrite=e>=1}glow(e,t){for(let n of this.mats)n.emissive.setHex(e).multiplyScalar(t)}sitting=!1;get clipName(){let e=[...this.actions].filter(([,e])=>e===this.current).map(([e])=>e);return e.find(e=>!e.includes(`_`))??e[0]}update(e,t){if(this.dead){this.face.before(),this.mixer.update(e),this.face.after(e,!0);return}let n=Math.abs(t.speed)>.05;this.resting&&(n||t.jumped||!t.onGround||t.crouch)&&this.stand(),this.spinT>0&&(this.spinT=Math.max(0,this.spinT-e),this.root.rotation.y=(1-this.spinT/It)*Math.PI*2,this.spinT||(this.stand(),this.rest=!0));let r=this.rest?2:t.crouch;if(t.jumped||!t.onGround&&this.wasOnGround?(this.oneShot=this.action(`Jump`),this.fadeTo(this.oneShot,.1)):(t.onGround&&!this.wasOnGround||this.oneShot&&n&&t.onGround&&this.oneShot!==this.actions.get(`Punch`))&&(this.oneShot=null),this.wasOnGround=t.onGround,!this.oneShot&&(r!==2||n||!this.sitting)){if(!n)this.fadeTo(this.action(`Idle`)),this.current.timeScale=1;else if(t.running&&t.speed>0)this.fadeTo(this.action(`Running`)),this.current.timeScale=Math.min(this.maxRate,t.speed/this.runSpeed);else{this.fadeTo(this.action(`Walking`));let e=t.speed/this.walkSpeed;this.current.timeScale=Math.sign(e)*Math.min(this.maxRate,Math.abs(e))}}let i=this.actions.get(`SitDown`),a=this.actions.get(`SitIdle`),o=r===2&&!n&&t.onGround&&!this.oneShot&&!!i&&!!a;o&&(this.current!==i&&this.current!==a?this.fadeTo(i,.15):this.current===i&&!i.isRunning()&&this.fadeTo(a,.2)),this.sitting=o;let s=o?1:r===2?.62:r===1?.82:1;this.root.scale.y+=(s-this.root.scale.y)*Math.min(1,e*12),this.face.before(),this.mixer.update(e),this.face.after(e)}action(e){let t=this.actions.get(e)??(Pt[e]?this.actions.get(Pt[e]):void 0);if(!t)throw Error(`모델에 "${e}" 애니메이션이 없다`);return t}fadeTo(e,t=Ft){e===this.current?e.loop===2200&&!e.isRunning()&&e.reset().play():(e.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(t).play(),this.current.fadeOut(t),this.current=e)}},Vt=e=>`./models/${e}`,Ht=Vt(`RobotExpressive.glb`),Ut={Walking:`Walking_A`,Running:`Running_A`,Jump:`Jump_Full_Short`,Wave:`Cheer`,Yes:`Interact`,No:`Hit_B`,ThumbsUp:`Cheer`,Dance:`Cheer`,Punch:`Unarmed_Melee_Attack_Punch_A`,Throw:`Throw`,Death:`Death_A`,StandUp:`Lie_StandUp`,Bark:`Bark`,SitDown:`Sit_Floor_Down`,SitIdle:`Sit_Floor_Idle`};function A(e,t){return{file:Vt(`cast/${e}.glb`),height:t,opts:{anims:Vt(`cast/anims.glb`),clips:Ut,walkSpeed:.4*t,runSpeed:.75*t,maxRate:2.4}}}var Wt=A(`retriever`,1.45),Gt={toby:A(`hedgehog`,1.3),guard:A(`shepherd`,1.5),mina:A(`tabby`,1.4),hanul:A(`husky`,1.45),mori:A(`cat`,1.3),camel:A(`camel`,1.7),mom:A(`mom`,1.75),dad:A(`dad`,1.85),kid:A(`famkid`,1.25),gull:A(`gull`,1.2),collie:A(`collie`,1.45),crane:A(`crane`,1.6),dane:A(`dane`,1.95),neuru:A(`turtle`,1.35),palbang:A(`octopus`,1.4),tb1:A(`turtle`,.55),tb2:A(`turtle`,.55),tb3:A(`turtle`,.55),gullA:A(`gull`,1),gullB:A(`gull`,1),mouse:A(`mouse`,.75),snowfox:A(`arcticfox`,.8),bunny:A(`rabbit`,.85),keeper:A(`bulldog`,1.15),pelican:A(`pelican`,1.35),mk1:A(`meerkat`,.55),mk2:A(`meerkat`,.55),mk3:A(`meerkat`,.55),squirrel:A(`squirrel`,.7),saluki:A(`saluki`,1.05),saluki_g:A(`saluki`,1.05),lumi:A(`squid`,1),sq1:A(`squid`,.55),sq2:A(`squid`,.55),sq3:A(`squid`,.55),sq1h:A(`squid`,.55),sq2h:A(`squid`,.55),sq3h:A(`squid`,.55),deum:A(`newfie`,1.8),otter:A(`otter`,1),bee:A(`bee`,1.05),hen:A(`hen`,1.2),corgi:A(`corgi`,1.15),beagle:A(`beagle`,1.25),raccoon:A(`raccoon`,1.05),raccoon_s:A(`raccoon`,1.05),haetae:A(`haetae`,1.75),chihua:A(`chihuahua`,.75),mole:A(`mole`,1.1),molek1:A(`mole`,.6),molek1p:A(`mole`,.6),molek2:A(`mole`,.6),molek2p:A(`mole`,.6),molek3:A(`mole`,.6),molek3p:A(`mole`,.6),elephant:A(`elephant`,1.9),unicorn:A(`unicorn`,1.55),dalma:A(`dalmatian`,1.7),kitten:A(`tabby`,.75),dachs:A(`dachshund`,1.1),dachs_b:A(`dachshund`,1.1),dragon:A(`dragon`,2.1),phoenix:A(`phoenix`,1.4),hound:A(`bloodhound`,1.5),cub_ash:A(`bear_ash`,.85),cub:A(`bear`,.85),lamb:A(`sheep`,.7),sheep1:A(`sheep`,1.15),sheep2:A(`sheep`,1.15),sheep3:A(`sheep`,1.15),sheep4:A(`sheep`,1.15),isul:A(`doe`,1.55),moonowl:A(`owl`,.85),owlet:A(`owl`,.75),owl:A(`owl`,1.35),owl_g:A(`owl`,1.35),pip:A(`child`,1.05),ora:A(`granny`,1.3),ru:A(`shrimp`,1.45),mill:A(`jindo`,1.45),nuul:A(`wolf`,1.45),mulgyeol:A(`wolf`,1.35),mulgyeol_c:A(`wolf`,1.35),sol:A(`wolf`,1.5),byeol:A(`wolf`,1.3),byeol_l:A(`wolf`,1.3),saebyeok:A(`wolf`,1.4),smith:A(`bulldog`,1.4),dotori:A(`hamster`,1.1),kong:A(`hamster`,.9),hamr1:A(`hamster`,1),hamr2:A(`hamster`,1.05),raham:A(`lion_king`,1.7),sand:A(`fennec`,1.15),tok:A(`meerkat`,1),tik:A(`meerkat`,.95),eunbit:A(`wolf_silver`,1.6),yeoul:A(`fox`,1.2),saesun:A(`fawn`,.95),bau:A(`st_bernard`,1.55),beom:A(`tiger`,1.75),peng1:A(`penguin`,.8),peng2:A(`penguin`,.75),peng3:A(`penguin`,.7),peng1h:A(`penguin`,.8),slider:A(`penguin`,.85),postpeng:A(`penguin`,1.15),peng2h:A(`penguin`,.75),peng3h:A(`penguin`,.7),mongsil:A(`samoyed`,1.35),jae:A(`jae_ash`,1.4),jaepup:A(`jae`,.7),ashpup:A(`jae_ash`,.7),jae7:A(`jae`,1.4),f_toby:A(`hedgehog`,1.3),f_kong:A(`hamster`,.9),f_raham:A(`lion_king`,1.7),raham_g:A(`lion_king`,1.7),f_eunbit:A(`wolf_silver`,1.6),f_bau:A(`st_bernard`,1.55),f_guard:A(`shepherd`,1.5),f_beom:A(`tiger`,1.75),f_mina:A(`tabby`,1.4)},Kt=A(`wolf_ash`,1.4),qt={wolf:{ash:Kt,restored:A(`wolf`,1.4)},hamster:{ash:A(`hamster_ash`,.95),restored:A(`hamster`,.95)},lion:{ash:A(`lion_ash`,1.55),restored:A(`lion`,1.55)},wild:{ash:A(`wolf`,1.45),restored:A(`wolf`,1.45)},bear:{ash:A(`bear_ash`,1.75),restored:A(`bear`,1.75)},husky:{ash:A(`husky_ash`,1.45),restored:A(`husky`,1.45)},gull:{ash:A(`gull_ash`,1.2),restored:A(`gull`,1.2)},urchin:{ash:A(`hedgehog_ash`,1.25),restored:A(`hedgehog`,1.25)}};[Wt,Kt,A(`wolf`,1.4),qt.hamster.ash,qt.lion.ash,qt.lion.restored,qt.bear.ash,qt.bear.restored,qt.husky.ash,qt.husky.restored,qt.gull.ash,qt.urchin.ash,...Object.values(Gt)].map(e=>e.file);var Jt=-.22,Yt=null;function Xt(){if(!Yt){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(150,220,255,0.9)`),n.addColorStop(.4,`rgba(90,170,255,0.35)`),n.addColorStop(1,`rgba(60,120,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Yt=new ue(e)}let e=new Te(new _e({map:Yt,blending:2,depthWrite:!1,transparent:!0}));return e.scale.setScalar(1.6),e.position.y=.7,e}var Zt=1.5,Qt=1.9,$t=class{def;object=new O;position=new D;heading;character=null;placeholder;wp=0;away=!1;shyT=0;route=null;routeDone=null;puppeted=!1;bob=Math.random()*6;constructor(e){this.def=e,this.position.set(e.at[0],e.float?Jt:0,e.at[1]),this.heading=e.heading??0,this.placeholder=new o(new de(.25,.7,4,8),new f({color:e.color})),this.placeholder.position.y=.6,this.placeholder.castShadow=!0,this.object.add(this.placeholder),e.float&&this.object.add(Xt()),this.sync(),e.if&&this.setAway(!0)}get name(){return this.def.name}setCharacter(e){this.object.remove(this.placeholder),this.object.add(e.root),this.character=e}emote(e){this.character?.emote(e,!0)}gesture(e){this.character?.gesture(e)}set talking(e){this.character&&(this.character.face.talking=e)}get tall(){return this.character?.height??1.4}get face(){return this.character?.face}walkRoute(e,t){this.route=e.slice(),this.routeDone=t}get walking(){return this.route!==null}setAway(e){this.away=e,this.object.visible=!e,e&&(this.route=null,this.routeDone=null)}puppet(e,t,n,r){this.puppeted=!0,this.position.copy(e),this.heading=t,this.character?.update(r,{speed:n,running:!1,onGround:!0,jumped:!1,crouch:0}),this.sync()}release(){this.puppeted=!1}update(e,t,n){if(this.away||this.puppeted)return;let r=t.x-this.position.x,i=t.z-this.position.z,a=0;if(this.route&&!n){let t=this.route[0];if(t){let n=t[0]-this.position.x,r=t[1]-this.position.z,i=Math.hypot(n,r);if(i<.08)this.route.shift();else{this.heading=en(this.heading,Math.atan2(n,r),8*e),a=Zt;let t=Math.min(i,Zt*e);this.position.x+=n/i*t,this.position.z+=r/i*t}}else{let e=this.routeDone;this.route=null,this.routeDone=null,e?.()}}else if(n||Math.hypot(r,i)<Qt)this.heading=en(this.heading,Math.atan2(r,i),6*e);else if(this.def.track&&this.def.track.length>1){let[t,n]=this.def.track[this.wp],r=t-this.position.x,i=n-this.position.z,o=Math.hypot(r,i);if(o<.08)this.wp=(this.wp+1)%this.def.track.length;else if(this.heading=en(this.heading,Math.atan2(r,i),5*e),Math.cos(this.heading-Math.atan2(r,i))>.7){a=Zt;let t=Math.min(o,Zt*e);this.position.x+=r/o*t,this.position.z+=i/o*t}}this.def.float&&(this.bob+=e,this.position.y=Jt+Math.sin(this.bob*2.2)*.05),this.character?.update(e,{speed:a,running:!1,onGround:!0,jumped:!1,crouch:0}),this.sync()}sync(){this.object.position.copy(this.position),this.object.rotation.y=this.heading}};function en(e,t,n){let r=Math.atan2(Math.sin(t-e),Math.cos(t-e));return e+m.clamp(r,-n,n)}var tn=`lba-web-haptic`,nn={tap:[12],hit:[18],strong:[30],hurt:[45],win:[25,40,25,40,60]},rn=new class{haptic=!0;get canBuzz(){return dn&&`vibrate`in navigator}calm=!1;stop=0;shakeT=0;shakeAmp=0;squashes=[];constructor(){try{this.haptic=localStorage.getItem(tn)!==`0`}catch{}}toggleHaptic(){this.haptic=!this.haptic;try{localStorage.setItem(tn,this.haptic?`1`:`0`)}catch{}this.buzz(`hit`)}buzz(e){this.canBuzz&&this.haptic&&navigator.vibrate([...nn[e]])}hit(e,t=!1){this.stop=Math.max(this.stop,t?.085:.05),this.squash(e,t?.34:.24),t&&this.shake(.07,.16),this.buzz(t?`strong`:`hit`)}hurt(){this.stop=Math.max(this.stop,.07),this.shake(.13,.24),this.buzz(`hurt`)}bump(){this.stop=Math.max(this.stop,.04),this.shake(.05,.12),this.buzz(`hit`)}squash(e,t,n=.26){let r=this.squashes.find(t=>t.o===e);r?(r.t=0,r.amount=t,r.dur=n):this.squashes.push({o:e,base:e.scale.clone(),t:0,dur:n,amount:t})}shake(e,t){this.calm||(this.shakeAmp=e,this.shakeT=t)}step(e){let t=e;return this.stop>0&&(this.stop-=t,e*=.06),this.shakeT=Math.max(0,this.shakeT-t),this.squashes=this.squashes.filter(e=>{e.t+=t;let n=Math.min(1,e.t/e.dur),r=n<1?e.amount*Math.cos(n*Math.PI*2.2)*(1-n)**1.4:0;return e.o.scale.set(e.base.x*(1+r*.6),e.base.y*(1-r),e.base.z*(1+r*.6)),n<1}),e}jolt(e,t){if(this.shakeT<=0||this.calm)return;let n=this.shakeAmp*Math.min(1,this.shakeT/.12);e.position.x+=Math.sin(t*.11)*n,e.position.y+=Math.cos(t*.137)*n}get state(){return{stop:Math.max(0,this.stop),shake:this.shakeT,squashed:this.squashes.length}}},an=.35,on=200,sn=[Math.PI/2,2*Math.PI/3,5*Math.PI/6,Math.PI],cn=30,ln=100;function un(e){return e.replace(/<b>Space<\/b>/g,`<b>행동</b>`).replace(/<b>1<\/b> 일반 모드로 바꾸면/g,`행동 버튼을 길게 눌러 <b>1 일반</b>으로 바꾸면`).replace(/Space를/g,`"행동" 버튼을`).replace(/Space로/g,`"행동" 버튼으로`).replace(/Space가/g,`"행동" 버튼이`).replace(/Space는/g,`"행동" 버튼은`).replace(/Space/g,`"행동" 버튼`).replace(/\(R\)/g,`("짖기" 버튼)`).replace(/\(G\)/g,`("냄새" 버튼)`).replace(/은밀 모드\(4\)/g,`은밀 모드`)}var dn=matchMedia(`(pointer: coarse)`).matches||new URLSearchParams(location.search).has(`touch`),fn=class{input;enabled=dn;onFirstUse=()=>{};used=!1;potionShown=``;constructor(e){if(this.input=e,!this.enabled)return;document.body.classList.add(`touch`);let t=document.createElement(`div`);t.id=`touch`,t.innerHTML=`
      <div class="stick"><div class="knob"></div></div>
      <button data-key="Escape" class="menu">☰</button>
      <div class="potions">
        <button data-key="KeyQ" class="potion life" aria-label="하트 물약">❤<b>0</b></button>
        <button data-key="KeyE" class="potion magic" aria-label="마법 물약">💧<b>0</b></button>
      </div>
      <div class="buttons">
        <button data-key="KeyG" class="small sniff">냄새</button>
        <button data-key="KeyR" class="small bark">짖기</button>
        <button data-key="KeyF" class="ball">공</button>
        <button class="big act" aria-label="행동 (길게 누르면 행동 모드 고르기)"><b>행동</b><small></small></button>
      </div>
      <div class="fan">${Qe.map((e,t)=>`<div class="opt" data-mode="${e.id}" style="--c:${e.color}"><span>${t+1}</span>${e.label}</div>`).join(``)}</div>`,document.body.appendChild(t),this.setupStick(t.querySelector(`.stick`),t.querySelector(`.knob`));for(let e of t.querySelectorAll(`button[data-key]`))this.setupButton(e);this.actBtn=t.querySelector(`button.act`),this.fan=t.querySelector(`.fan`),this.setupAct(this.actBtn,this.fan),document.getElementById(`hud`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),document.getElementById(`hud`).classList.toggle(`open`)}),document.getElementById(`dialog`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.input.setVirtual(`Space`,!0),setTimeout(()=>this.input.setVirtual(`Space`,!1),90)})}actBtn=null;fan=null;modeShown=``;get fanOpen(){return!!this.fan?.classList.contains(`open`)}setMode(e){if(!this.actBtn||e===this.modeShown)return;this.modeShown=e;let t=Qe.find(t=>t.id===e);if(t){this.actBtn.querySelector(`small`).textContent=t.action.replace(/\(.*\)/,``),this.actBtn.style.setProperty(`--c`,t.color);for(let t of this.fan.querySelectorAll(`.opt`))t.classList.toggle(`cur`,t.dataset.mode===e)}}setupAct(e,t){let n=[...t.querySelectorAll(`.opt`)];n.forEach((e,t)=>{let n=sn[t];e.style.transform=`translate(-50%, -50%) translate(${Math.cos(n)*ln}px, ${-Math.sin(n)*ln}px)`});let r=-1,i=0,a=-1,o=0,s=0,c=(e,t)=>{let r=e-o,i=s-t;if(a=-1,Math.hypot(r,i)>cn){let e=Math.atan2(i,r),t=1/0;sn.forEach((n,r)=>{let i=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)));i<t&&(t=i,a=r)}),t>.7&&(a=-1)}n.forEach((e,t)=>e.classList.toggle(`hot`,t===a))},l=()=>{t.classList.remove(`open`),document.getElementById(`touch`)?.classList.remove(`fanning`),n.forEach(e=>e.classList.remove(`hot`))};e.addEventListener(`pointerdown`,n=>{n.preventDefault(),r=n.pointerId;try{e.setPointerCapture(r)}catch{}e.classList.add(`on`),this.input.setVirtual(`Space`,!0),a=-1,clearTimeout(i),i=window.setTimeout(()=>{let n=e.getBoundingClientRect();o=n.left+n.width/2,s=n.top+n.height/2,t.style.left=`${o}px`,t.style.top=`${s}px`,t.classList.add(`open`),document.getElementById(`touch`)?.classList.add(`fanning`),rn.buzz(`tap`)},on)}),e.addEventListener(`pointermove`,e=>{e.pointerId===r&&t.classList.contains(`open`)&&c(e.clientX,e.clientY)});let u=n=>{if(n.pointerId===r){if(r=-1,clearTimeout(i),e.classList.remove(`on`),this.input.setVirtual(`Space`,!1),t.classList.contains(`open`)&&a>=0){let e=`Digit${a+1}`;this.input.setVirtual(e,!0),setTimeout(()=>this.input.setVirtual(e,!1),90)}l()}};e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u)}setPotions(e,t){if(!this.enabled)return;let n=`${e}/${t}`;if(n!==this.potionShown){this.potionShown=n;for(let[n,r]of[[`life`,e],[`magic`,t]]){let e=document.querySelector(`#touch .potion.${n}`);e&&(e.querySelector(`b`).textContent=String(r),e.classList.toggle(`empty`,r<=0))}}}setupButton(e){let t=e.dataset.key,n=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add(`on`),this.input.setVirtual(t,!0)},r=()=>{e.classList.remove(`on`),this.input.setVirtual(t,!1)};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)}setupStick(e,t){let n=-1,r={ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1},i=(e,t)=>{let n={ArrowUp:t<-.35,ArrowDown:t>an,ArrowLeft:e<-.35,ArrowRight:e>an};for(let e of Object.keys(n))n[e]!==r[e]&&(r[e]=n[e],this.input.setVirtual(e,n[e]))},a=r=>{if(r.pointerId!==n)return;let a=e.getBoundingClientRect(),o=a.width/2,s=r.clientX-(a.left+o),c=r.clientY-(a.top+o),l=Math.hypot(s,c);l>o&&(s=s/l*o,c=c/l*o),t.style.transform=`translate(${s}px, ${c}px)`,i(s/o,c/o)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),n=t.pointerId,e.setPointerCapture(n),this.used||(this.used=!0,this.onFirstUse()),a(t)}),e.addEventListener(`pointermove`,a);let o=e=>{e.pointerId===n&&(n=-1,t.style.transform=``,i(0,0))};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o)}},j=[{name:`빨강`,color:0xe8413c},{name:`주황`,color:0xf28c28},{name:`노랑`,color:0xf5d33b},{name:`초록`,color:5028442},{name:`파랑`,color:4034272},{name:`남색`,color:4149168},{name:`보라`,color:9457864}],pn=[{n:1,heart:`그리움`,place:`토비의 정원`,flag:`done`},{n:2,heart:`자존심`,place:`바람 협곡`,flag:`ch2`},{n:3,heart:`기다림`,place:`바람 언덕`,flag:`done5`},{n:4,heart:`소속`,place:`옛 공장 터 · 깊은 숲`,flag:`ch4`},{n:5,heart:`책임`,place:`바닷가 마을 · 등대섬`,flag:`done3`},{n:6,heart:`희생`,place:`눈 덮인 산`,flag:`ch6`},{n:7,heart:`용서`,place:`구름 목장`,flag:`ch7`}],mn=e=>pn.map(t=>!!t.flag&&e(t.flag)),hn=new w(9080212),gn=.45,_n=class{group=new O;bands=[];fill=j.map(()=>0);constructor(e){j.forEach((t,n)=>{let r=e-n*gn-gn/2,i=new f({color:hn.clone(),transparent:!0,opacity:.55,emissive:0,depthWrite:!1}),a=new o(new T(r,gn/2,6,64,Math.PI),i);a.scale.z=.5,a.renderOrder=2,this.group.add(a),this.bands.push(i)});let t=new f({color:0xe6e1d6,flatShading:!0}),n=e-j.length*gn/2;for(let e of[-1,1]){let r=new o(new b(.9,1.15,.9,8),t);r.position.set(e*n,.2,0),r.castShadow=!0,this.group.add(r)}this.group.name=`rainbow-bridge`}setFill(e,t){this.fill[e]=t;let n=this.bands[e],r=new w(j[e].color);n.color.copy(hn).lerp(r,t),n.emissive.copy(r).multiplyScalar(.45*t),n.opacity=.55+.4*t}snap(e){j.forEach((t,n)=>this.setFill(n,+!!e[n]))}update(e,t){j.forEach((n,r)=>{let i=+!!t[r];if(this.fill[r]===i)return;let a=i>this.fill[r]?Math.min(i,this.fill[r]+e/1.5):i;this.setFill(r,a)})}},vn={potionLife:`하트 물약`,potionMagic:`마법 물약 병`,tuft:`잿빛 털뭉치`},yn=class{shells=0;bag={potionLife:0,potionMagic:0,tuft:0};snapshot(){return{shells:this.shells,bag:{...this.bag}}}restore(e){this.shells=e?.shells??0,this.bag={potionLife:0,potionMagic:0,tuft:0,...e?.bag??{}}}bagLabel(){return Object.keys(this.bag).filter(e=>this.bag[e]>0).map(e=>`${vn[e]} ${this.bag[e]}`).join(` · `)}},bn=(e,t,n)=>({...n,blocked:()=>e.has(t)?`이미 가지고 있다`:null,buy:()=>e.set(t)});function xn(e,t){for(let t=0;t<j.length;t++)e.clear(`scarf:${t}`);e.clear(`scarf:rainbow`),t&&e.set(t)}var Sn=e=>(e.charCodeAt(e.length-1)-44032)%28==0?`${e}로`:`${e}으로`,Cn=(e,t)=>!!pn[t].flag&&e.has(pn[t].flag),wn=e=>!e.has(`scarf:rainbow`)&&j.every((t,n)=>!e.has(`scarf:${n}`)),Tn={nuul:{title:`너울의 물약 가게`,offers:(e,t)=>[{name:`하트 물약`,desc:`가방에 넣어 두었다가 Q로 마신다 — 생명력 +5`,price:5,buy:()=>e.bag.potionLife++},{name:`마법 물약 병`,desc:`가방에 넣어 두었다가 E로 마신다 — 마법 +6`,price:5,buy:()=>e.bag.potionMagic++},bn(t,`has:necklace`,{name:`조개 목걸이`,desc:`바다가 지켜 주는 목걸이 — 최대 생명력 +2 (하나뿐)`,price:18})],bids:[{good:`tuft`,price:5},{good:`potionLife`,price:2},{good:`potionMagic`,price:2}]},smith:{title:`무쇠의 대장간`,offers:(e,t)=>[bn(t,`has:hardball`,{name:`단단한 공`,desc:`테니스공 속에 쇠심을 넣는다 — 공에 맞으면 잿빛이 두 배로 털린다`,price:12}),bn(t,`has:gloves`,{name:`가죽 어깨받이`,desc:`박치기가 묵직해진다 — 박치기 세기 +1`,price:10}),bn(t,`has:boots`,{name:`가벼운 장화`,desc:`발이 가벼워진다 — 걷기 · 달리기 빠르기 +10%`,price:8})],bids:[{good:`tuft`,price:4}]},snack:{title:`도토리의 간식 가게`,offers:(e,t)=>[{name:`꿀 비스킷`,desc:`바로 먹는다 — 90초 동안 걷기 · 달리기 빠르기 +25%`,price:4,buy:()=>t.eat(`biscuit`)},{name:`구운 생선`,desc:`바로 먹는다 — 90초 동안 마법이 두 배 빨리 찬다`,price:4,buy:()=>t.eat(`fish`)},{name:`든든한 주먹밥`,desc:`바로 먹는다 — 생명력 · 마법을 가득 채운다`,price:8,buy:()=>t.eat(`riceball`)}],bids:[],noBids:`여긴 먹는 것만 팔아. 물건을 팔려면 너울이나 무쇠에게 가 봐!`},rebuild:{title:`콩의 들판 가꾸기`,offers:(e,t)=>[[`fix:sunflower`,`해바라기 밭`,`토비가 돌보는 정원 가운데 꽃밭에 해바라기를 심는다`,14],[`fix:bench`,`연못가 쉼터`,`정원 연못가에 쉬어 갈 벤치를 놓는다`,12],[`fix:lamp`,`다리 길 등불`,`정원 북쪽, 다리로 가는 길에 등불을 세운다`,20],[`fix:pots`,`바닷가 꽃 화분`,`바닷가 마을 집 앞에 꽃 화분을 놓는다`,18],[`fix:flowers`,`다리 발치 꽃길`,`구름 목장 가운데 길 양옆에 일곱 빛깔 꽃을 심는다`,30]].map(([e,n,r,i])=>({name:n,desc:r,price:i,blocked:()=>t.has(e)?`이미 했다 — 들판에 가서 보자`:null,buy:()=>t.set(e)})),bids:[],noBids:`여긴 들판을 가꾸는 데 조가비를 모으는 곳이야. 팔 것은 너울이나 무쇠에게!`},dreambox:{title:`달무리의 꿈 배달`,offers:(e,t)=>[[`dreamset:photo`,`사진 액자`,`공을 물고 웃는 보리 사진 — 책장 위에`,20],[`dreamset:pot`,`창가 화분`,`보리가 냄새 맡기 좋아하던 꽃 — 소파 곁에`,25],[`dreamset:bowl`,`보리의 밥그릇`,`빨간 밥그릇과 파란 물그릇, 뼈다귀 하나 — 거실 벽 앞에`,30],[`dreamset:mobile`,`종이별 모빌`,`아이가 접은 일곱 빛깔 별 — 거실 천장에`,35],[`dreamset:leash`,`산책 줄과 공`,`늘 걸려 있던 빨간 줄 — 탁자 곁에, 언제든 나갈 수 있게`,40]].map(([e,n,r,i])=>({name:n,desc:r,price:i,blocked:()=>t.has(e)?`이미 보냈다 — 꿈에 가서 보자`:null,buy:()=>t.set(e)})),bids:[],noBids:`나는 꿈으로 보내기만 해. 꿈에서 가져오는 건 안 된대.`},dye:{title:`오라 할머니의 목도리 물들이기`,offers:(e,t)=>[...j.map((e,n)=>({name:`${Sn(e.name)} 물들이기`,desc:`${pn[n].n}장 「${pn[n].heart}」에서 다리에 돌아온 빛깔`,price:8,blocked:()=>Cn(t,n)?t.has(`scarf:${n}`)?`지금 이 빛깔이다`:null:`아직 다리에 이 빛깔이 돌아오지 않았다`,buy:()=>xn(t,`scarf:${n}`)})),{name:`무지개 줄무늬로 뜨기`,desc:`일곱 빛깔을 모두 넣어 줄무늬로 다시 뜬다`,price:25,blocked:()=>j.every((e,n)=>Cn(t,n))?t.has(`scarf:rainbow`)?`지금 이 무늬다`:null:`일곱 빛깔이 다 돌아와야 뜰 수 있다`,buy:()=>xn(t,`scarf:rainbow`)},{name:`처음 빛깔(회색)로`,desc:`물을 빼서 처음 그대로`,price:1,blocked:()=>wn(t)?`지금 회색이다`:null,buy:()=>xn(t,null)}],bids:[],noBids:`할미는 물건을 사들이진 않는단다. 팔 것은 너울이나 무쇠에게 가져가렴.`},rescue:{title:`바우 구조대 물품`,offers:(e,t)=>[bn(t,`has:whistle`,{name:`구조 호루라기`,desc:`구조대가 쓰는 호루라기 — 짖기를 더 자주(다시 짖기까지 1.6 → 1.1초)`,price:22}),bn(t,`has:blanket`,{name:`구조대 담요`,desc:`어깨에 두르면 따뜻하다 — 생명력이 8초에 1씩 저절로 찬다`,price:26}),{name:`하트 물약`,desc:`가방에 넣어 두었다가 Q로 마신다 — 생명력 +5`,price:5,buy:()=>e.bag.potionLife++}],bids:[{good:`tuft`,price:5}]},sand:{title:`틱의 사막 잡화`,offers:(e,t)=>[bn(t,`has:goggles`,{name:`모래 안경`,desc:`바람 속에서도 코와 눈이 맑다 — 냄새 맡기를 더 자주 · 더 멀리(3 → 1.5초, 18 → 26칸)`,price:20}),bn(t,`has:amulet`,{name:`사막 부적`,desc:`햇빛을 머금은 돌 — 최대 마법 +2`,price:24}),{name:`마법 물약 병`,desc:`가방에 넣어 두었다가 E로 마신다 — 마법 +6`,price:5,buy:()=>e.bag.potionMagic++}],bids:[{good:`tuft`,price:4}]}},En=class{el;wallet;hooks;active=!1;tab=`buy`;sel=0;offers=[];bids=[];def=Tn.nuul;openedAt=0;msg=``;title=``;constructor(e,t,n){this.el=e,this.wallet=t,this.hooks=n,e.addEventListener(`click`,e=>{if(!this.active)return;let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act;n===`close`?this.close():n===`buy`||n===`sell`?(this.tab=n,this.sel=0,this.render()):(this.sel=Number(n),this.trade())})}open(e){this.def=Tn[e]??Tn.nuul,this.offers=this.def.offers(this.wallet,this.hooks),this.bids=this.def.bids,this.title=this.def.title,this.tab=`buy`,this.sel=0,this.msg=e===`smith`?`쇠는 뜨거울 때 두드려야지. 뭐가 필요하냐?`:e===`snack`?`갓 구운 거야! 뭐 먹을래?`:`무엇이 필요해?`,this.active=!0,this.openedAt=performance.now(),this.el.classList.add(`show`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`)}update(e){if(!this.active||performance.now()-this.openedAt<250)return;let t=this.rows();if(e.wasPressed(`Escape`))return this.close();[`ArrowLeft`,`KeyA`,`ArrowRight`,`KeyD`].some(t=>e.wasPressed(t))&&(this.tab=this.tab===`buy`?`sell`:`buy`,this.sel=0),(e.wasPressed(`ArrowUp`)||e.wasPressed(`KeyW`))&&(this.sel=(this.sel+t-1)%t),(e.wasPressed(`ArrowDown`)||e.wasPressed(`KeyS`))&&(this.sel=(this.sel+1)%t),(e.wasPressed(`Space`)||e.wasPressed(`Enter`))&&this.trade(),this.render()}rows(){return Math.max(1,this.tab===`buy`?this.offers.length:this.bids.length)}trade(){let e=this.wallet;if(this.tab===`buy`){let t=this.offers[this.sel],n=t.blocked?.();if(n)return this.fail(n);if(e.shells<t.price)return this.fail(`조가비가 ${t.price-e.shells}개 모자라`);e.shells-=t.price,t.buy(),this.msg=this.def===Tn.snack?`${t.name}, 맛있게 먹어!`:this.def===Tn.smith?`${t.name}, 잘 써라. 단단히 만들었다.`:`${t.name}, 여기 있어! 고마워.`,this.hooks.sound(`pickup`)}else{let t=this.bids[this.sel];if(!t)return this.fail(this.def.noBids??`사들이는 물건이 없어`);if(e.bag[t.good]<=0)return this.fail(`${vn[t.good]}이(가) 없는걸`);e.bag[t.good]--,e.shells+=t.price,this.msg=`${vn[t.good]}, 조가비 ${t.price}개에 살게.`,this.hooks.sound(`blip`)}this.render()}fail(e){this.msg=e,this.hooks.sound(`deny`),this.render()}render(){let e=this.wallet,t=this.tab===`buy`?this.offers.map((t,n)=>{let r=t.blocked?.();return Dn(n,n===this.sel,t.name,t.desc,`${t.price}`,!!r||e.shells<t.price)}):this.bids.length?this.bids.map((t,n)=>Dn(n,n===this.sel,vn[t.good],`가지고 있는 것 ${e.bag[t.good]}개`,`+${t.price}`,e.bag[t.good]<=0)):[`<div class="item dim"><div><small>${this.def.noBids??``}</small></div></div>`];this.el.innerHTML=`<div class="box">
      <div class="head">${this.title}<span class="purse">조가비 <b>${e.shells}</b></span></div>
      <div class="tabs"><span data-act="buy" class="${this.tab===`buy`?`on`:``}">사기</span><span data-act="sell" class="${this.tab===`sell`?`on`:``}">팔기</span></div>
      <div class="list">${t.join(``)}</div>
      <div class="msg">${this.msg}</div>
      <div class="help">${dn?`줄을 눌러 <b>${this.tab===`buy`?`사기`:`팔기`}</b> · 위 탭으로 사기 · 팔기 바꾸기 · <b data-act="close">닫기</b>`:`<b>← →</b> 사기 · 팔기 <b>↑ ↓</b> 고르기 <b>Space</b> ${this.tab===`buy`?`사기`:`팔기`} <b data-act="close">Esc</b> 닫기`}</div>
    </div>`}};function Dn(e,t,n,r,i,a){return`<div class="item${t?` on`:``}${a?` dim`:``}" data-act="${e}">
    <div><b>${n}</b><small>${r}</small></div><span class="price">조가비 ${i}</span></div>`}var On=.13,kn=-16,An=11,jn=3,Mn=.72;function Nn(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#cfe33e`,t.fillRect(0,0,128,64);for(let e=0;e<700;e++)t.fillStyle=Math.random()<.5?`rgba(255,255,190,0.35)`:`rgba(120,140,20,0.25)`,t.fillRect(Math.random()*128,Math.random()*64,1,1);t.strokeStyle=`#f6f8ea`,t.lineWidth=5,t.beginPath();for(let e=0;e<=128;e++){let n=64*(.5+.3*Math.sin(e/128*Math.PI*4));e===0?t.moveTo(e,n):t.lineTo(e,n)}t.stroke();let n=new ue(e);return n.colorSpace=ae,n}var Pn=class{object=new O;state=`held`;pos=new D;vel=new D;bounces=0;maxBounces=0;time=0;trail=[];history=[];core;onHitCrate=()=>{};hitTest=()=>!1;onHitTarget=()=>{};onSplash=()=>{};onBounce=()=>{};constructor(){let e=new o(new S(On,16,12),new f({map:Nn(),emissive:3818512}));e.castShadow=!0,this.core=e;let t=new o(new a(On*1.7,1),new l({color:0xe8f56a,transparent:!0,opacity:.12,depthWrite:!1})),n=new y(0xffd96a,2.5,3.5,2);this.object.add(e,t,n),this.object.visible=!1;for(let e=0;e<6;e++){let t=new o(new a(On*(.8-e*.1),1),new l({color:0xe6f27a,transparent:!0,opacity:.45-e*.07,depthWrite:!1}));t.visible=!1,this.trail.push(t)}}get objects(){return[this.object,...this.trail]}get ready(){return this.state===`held`}get stateLabel(){return this.state===`held`?`손에 있음`:this.state===`flying`?`날아가는 중`:`돌아오는 중`}reset(){this.state=`held`,this.history=[],this.object.visible=!1;for(let e of this.trail)e.visible=!1}touch(e,t,n){e.isCrate(t,n)?this.onHitCrate(t,n):e.isTarget(t,n)&&this.onHitTarget(t,n)}throw(e,t,n,r){this.state===`held`&&(this.pos.copy(e),this.vel.set(t*r.speed,r.up,n*r.speed),this.bounces=0,this.maxBounces=r.bounces,this.time=0,this.state=`flying`,this.history=[],this.object.visible=!0)}update(e,t,n){if(this.state===`held`){this.object.visible=!1;for(let e of this.trail)e.visible=!1}else{if(this.state===`flying`){let n=Math.max(1,Math.ceil(this.vel.length()*e/.08));for(let r=0;r<n&&this.state===`flying`;r++)this.step(e/n,t);this.time+=e,this.time>jn&&(this.state=`returning`)}else{let t=n.clone().sub(this.pos),r=t.length();r<.3?this.state=`held`:this.pos.addScaledVector(t.normalize(),Math.min(r,An*e))}if(this.state===`flying`){let t=Math.hypot(this.vel.x,this.vel.z);if(t>.01){let n=new D(this.vel.z,0,-this.vel.x).normalize();this.core.rotateOnWorldAxis(n,t*e/On)}}this.object.position.copy(this.pos),this.history.unshift(this.pos.clone()),this.history.length>this.trail.length*2&&this.history.pop(),this.trail.forEach((e,t)=>{let n=this.history[(t+1)*2];e.visible=!!n&&this.state!==`held`,n&&e.position.copy(n)})}}step(e,t){this.vel.y+=kn*e;let n=this.pos.clone().addScaledVector(this.vel,e);if(this.hitTest(n)){this.pos.copy(n),this.state=`returning`;return}let r=(e,r)=>t.ballTop(e,r)>n.y-On+.02,i=n.x+Math.sign(this.vel.x)*On,a=n.z+Math.sign(this.vel.z)*On,o=r(i,this.pos.z),s=r(this.pos.x,a),c=!o&&!s&&r(i,a);(o||s||c)&&this.onBounce(n,Math.hypot(this.vel.x,this.vel.z)),(o||c)&&(this.touch(t,i,c?a:this.pos.z),this.vel.x*=-.8,n.x=this.pos.x),(s||c)&&(this.touch(t,c?i:this.pos.x,a),this.vel.z*=-.8,n.z=this.pos.z);let l=t.ballTop(n.x,n.z);if(n.y-On<l&&this.vel.y<0){if(t.isWater(n.x,n.z)&&l===-.12){this.onSplash(n.clone().setY(Ie)),this.pos.copy(n),this.state=`returning`;return}this.touch(t,n.x,n.z),n.y=l+On,this.onBounce(n,-this.vel.y),this.vel.y=-this.vel.y*Mn,this.vel.x*=.92,this.vel.z*=.92,this.bounces++,(this.bounces>this.maxBounces||Math.abs(this.vel.y)<1)&&(this.state=`returning`)}this.pos.copy(n)}},Fn=class{group=new O;particles=[];shardGeo=new x(.16,.06,.12);dropGeo=new a(.05,0);puffGeo=new a(.12,1);scentTrail(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.max(4,Math.min(24,Math.round(n*1.6)));for(let n=1;n<=r;n++){let i=n/r,a=new D(e.x+(t.x-e.x)*i,.55+Math.sin(i*Math.PI)*.5,e.z+(t.z-e.z)*i),s=new l({color:n%2?0xd8f27a:0xffe08a,transparent:!0,depthWrite:!1,fog:!1}),c=new o(this.dropGeo,s);c.scale.setScalar(1.6),this.spawn(c,a,new D((Math.random()-.5)*.2,.25,(Math.random()-.5)*.2),1.6+i*2.2,-.01,!0)}for(let e=0;e<10;e++){let n=new l({color:0xe8f59a,transparent:!0,depthWrite:!1,fog:!1}),r=e/10*Math.PI*2;this.spawn(new o(this.dropGeo,n),new D(t.x,.5,t.z),new D(Math.cos(r)*.5,.9,Math.sin(r)*.5),3.5,-.02,!0)}}sparkle(e){for(let t=0;t<6;t++){let n=new l({color:t%3?0xffe28a:0xffffff,transparent:!0,depthWrite:!1,fog:!1}),r=Math.random()*Math.PI*2,i=e.clone().add(new D(Math.cos(r)*.4,.1+Math.random()*.5,Math.sin(r)*.4));this.spawn(new o(this.dropGeo,n),i,new D(Math.cos(r)*.2,.8+Math.random()*.8,Math.sin(r)*.2),1.4+Math.random()*.6,-.02,!0)}}rings=[];ringGeo=new u(.86,1,48).rotateX(-Math.PI/2);crateBurst(e){for(let t=0;t<14;t++){let n=new f({color:t%3?0xb07a3c:7226912,transparent:!0}),r=new D((Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*5);this.spawn(new o(this.shardGeo,n),e,r,1.1)}}impact(e,t,n,r=!1,i=!0){let a=new o(this.dropGeo,new l({color:0xfff4c8,transparent:!0,depthWrite:!1,fog:!1}));a.scale.setScalar(r?5.5:4),i&&this.spawn(a,e,new D,.1,0,!0);for(let i=0;i<(r?12:7);i++){let r=new f({color:i%3?n:0xfff0b0,transparent:!0}),a=new o(this.shardGeo,r);a.scale.setScalar(.55+Math.random()*.35);let s=new D(t.x*(2+Math.random()*2)+(Math.random()-.5)*2.4,1.4+Math.random()*2.4,t.z*(2+Math.random()*2)+(Math.random()-.5)*2.4);this.spawn(a,e,s,.55)}}dust(e,t,n=2,r=.35){for(let i=0;i<n;i++){let n=new o(this.puffGeo,new l({color:t,transparent:!0,depthWrite:!1}));n.scale.setScalar(.45+Math.random()*.4);let i=Math.random()*Math.PI*2,a=new D(e.x+Math.cos(i)*.12,e.y+.08,e.z+Math.sin(i)*.12);this.spawn(n,a,new D(Math.cos(i)*r,.5+Math.random()*.4,Math.sin(i)*r),.42,.02,!0)}}snowPuff(e){for(let t=0;t<10;t++){let t=new l({color:0xffffff,transparent:!0}),n=Math.random()*Math.PI*2,r=new D(Math.cos(n)*1.5,1.5+Math.random()*1.5,Math.sin(n)*1.5);this.spawn(new o(this.dropGeo,t),e,r,.5)}}splash(e){for(let t=0;t<12;t++){let t=new l({color:0xbfe6ff,transparent:!0}),n=Math.random()*Math.PI*2,r=new D(Math.cos(n)*1.2,2.5+Math.random()*2,Math.sin(n)*1.2);this.spawn(new o(this.dropGeo,t),e,r,.6)}}ashLift(e){for(let t=0;t<26;t++){let n=new l({color:t%2?7040629:0x9a9ca3,transparent:!0,depthWrite:!1}),r=Math.random()*Math.PI*2,i=.6+Math.random()*1.4,a=e.clone().add(new D(Math.cos(r)*.25,.2+Math.random()*1.1,Math.sin(r)*.25)),s=new o(this.puffGeo,n);s.scale.setScalar(.6+Math.random()*.9),this.spawn(s,a,new D(Math.cos(r)*i,.4+Math.random()*.8,Math.sin(r)*i),1.3+Math.random()*.5,-.04,!0)}for(let t=0;t<16;t++){let n=new l({color:t%3?0xffe28a:0xffffff,transparent:!0,depthWrite:!1}),r=Math.random()*Math.PI*2,i=e.clone().add(new D(Math.cos(r)*.35,.1+Math.random()*.4,Math.sin(r)*.35));this.spawn(new o(this.dropGeo,n),i,new D(Math.cos(r)*.3,1.4+Math.random()*1.2,Math.sin(r)*.3),1.2+Math.random()*.6,-.02,!0)}}barkRing(e,t){for(let[n,r]of[[0,0xffd479],[.12,0xffffff]]){let i=new l({color:r,transparent:!0,opacity:.8,depthWrite:!1,side:2}),a=new o(this.ringGeo,i);a.position.set(e.x,e.y+.08,e.z),a.scale.setScalar(.01),this.group.add(a),this.rings.push({mesh:a,t:-n,dur:.45,radius:t})}}clear(){for(let e of this.particles)this.group.remove(e.mesh),e.mesh.material.dispose();this.particles=[];for(let e of this.rings)this.group.remove(e.mesh),e.mesh.material.dispose();this.rings=[]}update(e){this.rings=this.rings.filter(t=>{t.t+=e;let n=Math.max(0,t.t/t.dur);return t.mesh.scale.setScalar(Math.max(.01,t.radius*Math.min(1,n))),t.mesh.material.opacity=.8*(1-Math.min(1,n)),n<1||(this.group.remove(t.mesh),t.mesh.material.dispose(),!1)});for(let t of this.particles)t.life-=e,t.vel.y-=14*t.grav*e,t.airy&&t.vel.multiplyScalar(Math.exp(-e*1.8)),t.mesh.position.addScaledVector(t.vel,e),!t.airy&&t.mesh.position.y<.03&&(t.mesh.position.y=.03,t.vel.multiplyScalar(.6)),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.material.opacity=Math.min(1,t.life/(t.maxLife*.4));let t=this.particles.filter(e=>e.life<=0);for(let e of t)this.group.remove(e.mesh),e.mesh.material.dispose();this.particles=this.particles.filter(e=>e.life>0)}spawn(e,t,n,r,i=1,a=!1){e.position.copy(t),e.castShadow=!a,this.group.add(e);let o=new D(Math.random()*10,0,Math.random()*10);this.particles.push({mesh:e,vel:n,spin:o,life:r,maxLife:r,grav:i,airy:a})}},In=[`heart`,`flask`,`shell`,`tuft`],Ln=.6,Rn={shell:0xffcf8a,heart:0xff6a8a,flask:6990079,tuft:0xdfe4ee},zn=0xffe08a,Bn=e=>!In.includes(e),Vn=null,Hn=null;function Un(){if(Vn)return Vn;let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.25,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Vn=new ue(e),Vn}function Wn(){if(Hn)return Hn;let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=(e,n,r,i)=>{let a=t.createLinearGradient(e,n,r,i);return a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.5,`rgba(255,255,255,1)`),a.addColorStop(1,`rgba(255,255,255,0)`),a};return t.fillStyle=n(0,16,32,16),t.fillRect(0,14,32,4),t.fillStyle=n(16,0,16,32),t.fillRect(14,0,4,32),Hn=new ue(e),Hn}var Gn=(e,t,n=1)=>new _e({map:e,color:t,transparent:!0,opacity:n,depthWrite:!1,blending:2});function Kn(e){let t=Rn[e]??zn,n=Bn(e),r=new O,i=new Te(Gn(Un(),t,.75));i.scale.setScalar(n?.95:.7);let a=new o(new u(.26,.32,24),new l({color:t,transparent:!0,opacity:.6,depthWrite:!1,blending:2,side:2}));a.rotation.x=-Math.PI/2,a.position.y=-.4;let s=[0,1,2].map(()=>{let e=new Te(Gn(Wn(),0xffffff,.9));return e.scale.setScalar(.16),e});r.add(i,a,...s);let c=null;if(n){let e=new b(.12,.2,2.4,12,1,!0),n=new w(t),i=[],a=e.attributes.position;for(let e=0;e<a.count;e++){let t=1-(a.getY(e)+1.2)/2.4;i.push(n.r*t,n.g*t,n.b*t)}e.setAttribute(`color`,new ee(i,3)),c=new o(e,new l({vertexColors:!0,transparent:!0,opacity:.35,depthWrite:!1,blending:2,side:2})),c.position.y=.8,r.add(c)}return{group:r,flare:i,ring:a,stars:s,beam:c}}function qn(e){e.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose(),e.material?.dispose()})}function Jn(e){return e===`key`?$n():e===`pearl`?cr():e===`heart`?er():e===`flask`?tr():e===`lens`?sr():e===`chip`?rr():e===`bell`?or():e===`egg`?ar():e===`acorn`?ir():e===`ring`?nr():e===`m_box`?ur():e===`m_bread`?dr():e===`m_collar`?fr():lr()}var Yn=class{group=new O;list=[];pops=[];spawn(e,t,n,r=0){let i=e===`shell`?Xn():e===`tuft`?Zn():Jn(e),a=new D(t,r+.45,n);i.position.copy(a),i.scale.setScalar(.001),this.group.add(i);let o=Kn(e);o.group.position.copy(a),o.group.scale.setScalar(.001),this.group.add(o.group),this.list.push({id:e,mesh:i,fx:o,base:a,grow:0,t:Math.random()*6})}update(e){for(let t of this.list){t.t+=e,t.grow=Math.min(1,t.grow+e*3);let n=1+Math.sin(t.grow*Math.PI)*.4;t.mesh.scale.setScalar(t.grow*n),t.mesh.rotation.y=t.t*2,t.mesh.position.y=t.base.y+Math.sin(t.t*3)*.08;let r=t.fx;r.group.scale.setScalar(t.grow),r.flare.position.y=t.mesh.position.y-t.base.y;let i=!!r.beam;r.flare.scale.setScalar((i?.95:.7)*(1+Math.sin(t.t*2.6)*.12)),r.flare.material.opacity=.6+Math.sin(t.t*2.6)*.15;let a=t.t%1.6/1.6;r.ring.scale.setScalar(.6+a*1.4),r.ring.material.opacity=.6*(1-a),r.stars.forEach((e,n)=>{let r=t.t*1.4+n*Math.PI*2/3;e.position.set(Math.cos(r)*.3,.05+Math.sin(t.t*2+n)*.12,Math.sin(r)*.3);let i=Math.max(0,Math.sin(t.t*4+n*2.1));e.scale.setScalar(.06+i*.14),e.material.opacity=i}),r.beam&&(r.beam.material.opacity=.28+Math.sin(t.t*1.8)*.08)}for(let t of this.pops){t.t+=e;let n=t.t/.4;t.sprite.scale.setScalar(.5+n*1.6),t.sprite.material.opacity=Math.max(0,1-n)}this.pops=this.pops.filter(e=>e.t<.4||(this.group.remove(e.sprite),e.sprite.material.dispose(),!1))}hasNear(e,t,n=.35){return this.list.some(r=>Math.hypot(r.base.x-e,r.base.z-t)<n)}snapshot(){return this.list.map(e=>({id:e.id,at:[e.base.x,e.base.z]}))}clear(){for(let e of this.list)this.group.remove(e.mesh),this.group.remove(e.fx.group),qn(e.fx);this.list=[]}take(e){let t=this.list.findIndex(t=>t.grow>.6&&Math.hypot(t.base.x-e.x,t.base.z-e.z)<Ln&&Math.abs(t.base.y-.45-e.y)<1);if(t<0)return null;let[n]=this.list.splice(t,1);this.group.remove(n.mesh),this.group.remove(n.fx.group),qn(n.fx);let r=new Te(Gn(Un(),Rn[n.id]??zn,1));return r.position.copy(n.mesh.position),this.group.add(r),this.pops.push({sprite:r,t:0}),n.id}};function Xn(){let e=new O,t=new k({color:0xffc9b0,roughness:.45,emissive:3807760,side:2}),n=new o(new E(.17,12,Math.PI*.15,Math.PI*.7),t);n.rotation.x=-.35;let r=new k({color:0xe8957a});for(let e=0;e<5;e++){let t=new o(new x(.012,.15,.012),r),i=Math.PI*(.25+e*.125);t.position.set(Math.cos(i)*.08,Math.sin(i)*.08,.005),t.rotation.z=i-Math.PI/2,n.add(t)}return e.add(n),Qn(e)}function Zn(){let e=new O,t=new k({color:9277592,roughness:1});for(let[n,r,i]of[[-.06,0,.1],[.06,.02,.09],[0,.08,.08]]){let s=new o(new a(i,1),t);s.position.set(n,r,0),e.add(s)}return Qn(e)}function Qn(e){return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}function $n(){let e=new O,t=new k({color:0xf2c14e,metalness:.6,roughness:.3,emissive:4862720}),n=new o(new T(.11,.035,6,12),t);n.position.y=.16;let r=new o(new x(.05,.3,.05),t);r.position.y=-.05;let i=new o(new x(.1,.04,.05),t);i.position.set(.06,-.16,0);let a=i.clone();return a.position.y=-.09,e.add(n,r,i,a),Qn(e)}function er(){let e=new O,t=new k({color:0xff4d6a,emissive:6950688,roughness:.4});for(let n of[-.07,.07]){let r=new o(new S(.09,12,8),t);r.position.set(n,.05,0),e.add(r)}let n=new o(new C(.155,.2,12),t);return n.rotation.z=Math.PI,n.position.y=-.08,e.add(n),Qn(e)}function tr(){let e=new O,t=new o(new S(.12,12,10),new k({color:5213439,emissive:1060986,transparent:!0,opacity:.85,roughness:.1})),n=new o(new b(.04,.05,.12,8),new k({color:0xd8e6ff}));n.position.y=.15;let r=new o(new b(.045,.045,.05,8),new f({color:9067051}));return r.position.y=.23,e.add(t,n,r),Qn(e)}function nr(){let e=new O,t=new o(new T(.13,.035,8,20),new k({color:0xf2c14e,metalness:.7,roughness:.25})),r=new o(new n(.07),new k({color:5941503,emissive:1723018}));return r.position.y=.16,e.add(t,r,new y(9095423,1.8,2.5,2)),Qn(e)}function rr(){let e=new O,t=new o(new b(.15,.15,.03,24),new k({color:0xc9ced6,metalness:.7,roughness:.35,emissive:2303531}));t.scale.z=1.35;let n=new o(new T(.05,.012,8,16),new k({color:0xd8dde4,metalness:.8}));n.rotation.x=Math.PI/2,n.position.z=-.24;let r=new o(new T(.17,.025,6,24,Math.PI*1.3),new k({color:0xb8322a}));return r.rotation.x=Math.PI/2,r.position.z=-.42,e.add(t,n,r),e.rotation.x=.5,e.add(new y(9109418,1.5,2.5,2)),Qn(e)}function ir(){let e=new O,t=new o(new S(.1,16,12),new k({color:0xb06a2a,roughness:.45,emissive:2757640}));t.scale.set(1,1.3,1),t.position.y=-.03;let n=new o(new S(.115,16,8,0,Math.PI*2,0,Math.PI/2),new k({color:6965800,roughness:.9}));n.position.y=.05;let r=new o(new b(.015,.02,.07,6),new k({color:4862488}));return r.position.y=.16,e.add(t,n,r),Qn(e)}function ar(){let e=new O,t=new o(new S(.12,18,14),new k({color:0xfff3dc,roughness:.55,emissive:3812888}));t.scale.set(1,1.3,1),e.add(t);for(let[t,n,r]of[[.08,.05,.08],[-.09,-.02,.06],[.02,.1,-.11]]){let i=new o(new S(.018,6,4),new k({color:0xb08050}));i.position.set(t,n,r),e.add(i)}return e.add(new y(0xfff0c0,1.2,2.2,2)),Qn(e)}function or(){let e=new O,t=new k({color:0xd9a63a,metalness:.75,roughness:.3,emissive:3811848}),n=new o(new b(.06,.15,.22,16,1,!0),t);n.material.side=2;let r=new o(new S(.06,12,8),t);r.position.y=.11;let i=new o(new S(.035,8,6),t);i.position.y=-.1;let a=new o(new T(.06,.015,6,14),new k({color:0xc0392b}));return a.position.y=.19,e.add(n,r,i,a,new y(0xffd27a,1.5,2.5,2)),Qn(e)}function sr(){let e=new O,t=new o(new b(.17,.17,.08,20),new k({color:0xbfe8ff,emissive:3828360,transparent:!0,opacity:.85,roughness:.05}));t.rotation.x=Math.PI/2;let n=new o(new T(.18,.03,6,20),new k({color:0xf2c14e,metalness:.6,roughness:.3}));return e.add(t,n,new y(0xcfefff,2,3,2)),Qn(e)}function cr(){let e=new O,t=new o(new S(.2,10,6,0,Math.PI*2,0,Math.PI/2),new k({color:0xf0b8a0,roughness:.6,side:2,flatShading:!0}));t.rotation.x=Math.PI,t.scale.y=.5;let n=new o(new S(.1,16,12),new k({color:0xffffff,emissive:8952234,metalness:.3,roughness:.1}));return n.position.y=.04,e.add(t,n,new y(0xdfefff,2,3,2)),Qn(e)}function lr(){let e=new O,t=new o(new n(.18,0),new k({color:0xff6a5a,emissive:9445400,metalness:.2,roughness:.15,flatShading:!0}));return t.scale.y=1.4,e.add(t,new y(0xff8a70,1.5,2.5,2)),Qn(e)}function ur(){let e=new O,t=new f({color:0xb08850,emissive:2759688,side:2}),n=new f({color:8018484,emissive:1576452}),r=(t,n,r,i,a,s,c,l=0,u=0)=>{let d=new o(new x(t,n,r),i);d.position.set(a,s,c),d.rotation.set(u,0,l),e.add(d)};r(.4,.02,.3,n,0,-.12,0);for(let e of[-1,1])r(.4,.22,.02,t,0,-.01,e*.15),r(.02,.22,.3,t,e*.2,-.01,0),r(.14,.015,.3,t,e*.26,.08,0,-e*.5),r(.41,.07,.025,n,0,-.09,e*.15);return e.add(new y(0xa8c8ff,1.5,2.6,2)),Qn(e)}function dr(){let e=new O,t=new o(new S(.17,18,12,0,Math.PI),new f({color:0xc8843c,emissive:3808776}));t.scale.set(1.25,.8,1);let n=new o(new E(.165,20),new f({color:0xf8e8c4,emissive:4865056}));return n.scale.set(1.25,.8,1),n.rotation.y=Math.PI,e.add(t,n),e.add(new y(0xffd890,1.5,2.6,2)),Qn(e)}function fr(){let e=new O,t=new o(new T(.17,.035,8,26),new f({color:4159688,emissive:1058888}));t.rotation.x=Math.PI/2-.35;let n=new o(new b(.06,.06,.015,16),new f({color:0xe0c060,emissive:4864008}));n.rotation.x=Math.PI/2-.2,n.position.set(0,-.12,.17);let r=new o(new x(.07,.07,.05),new f({color:0xc9ced6}));return r.position.set(.17,0,0),e.add(t,n,r),e.add(new y(9091327,1.8,2.6,2)),Qn(e)}var pr=38,mr=class{pages=[];shown=0;el;nameEl;textEl;speaker=null;onType=()=>{};constructor(e){this.el=e,this.el.innerHTML=`<div class="name"></div><div class="text"></div><div class="more">${dn?`눌러서 ▶`:`Space ▶`}</div>`,this.nameEl=this.el.querySelector(`.name`),this.textEl=this.el.querySelector(`.text`)}get active(){return this.pages.length>0}get typing(){return this.active&&this.shown<this.pages[0].text.length}open(e,t,n,r){this.speaker=e,this.pages.push(...r.map(e=>({name:t,color:n,text:e}))),this.pages.length===r.length&&(this.shown=0),this.el.classList.add(`show`),this.render()}update(e,t){if(!this.active)return;let n=this.pages[0],r=this.shown>=n.text.length;if(t.wasPressed(`Space`)||t.wasPressed(`Enter`)){if(!r)this.shown=n.text.length;else if(this.pages.shift(),this.shown=0,!this.active){this.el.classList.remove(`show`),this.speaker=null;return}}else if(!r){let t=Math.floor(this.shown/3);this.shown=Math.min(n.text.length,this.shown+e*pr),Math.floor(this.shown/3)!==t&&this.onType()}this.render()}close(){this.pages=[],this.shown=0,this.speaker=null,this.el.classList.remove(`show`)}render(){let e=this.pages[0];e&&(this.nameEl.textContent=e.name,this.nameEl.style.color=e.color,this.textEl.textContent=e.text.slice(0,Math.floor(this.shown)),this.el.classList.toggle(`ready`,this.shown>=e.text.length))}},hr=class{rules;host;flags=new Set;queue=[];done=new Set;constructor(e,t){this.rules=e,this.host=t}fire(e){let t=this.rules.find(t=>t.on===e&&!(t.once&&this.done.has(t))&&this.check(t.if));return t?(this.done.add(t),this.queue.push(...t.do),this.run(),!0):!1}listens(e){return this.rules.some(t=>t.on===e)}update(){this.run()}snapshot(){return{flags:[...this.flags],done:[...this.done].filter(e=>e.once).map(e=>e.id)}}restore(e){this.flags.clear();for(let t of e.flags)this.flags.add(t);this.done.clear();let t=new Map(this.rules.map(e=>[e.id,e]));for(let n of e.done){let e=t.get(n);e&&this.done.add(e)}this.queue=[]}check(e=[]){return e.every(e=>e.startsWith(`!`)?!this.flags.has(e.slice(1)):this.flags.has(e))}run(){for(;this.queue.length&&!this.host.busy();){let e=this.queue.shift();`say`in e?(e.mark&&this.host.mark(e.say,e.mark),this.host.say(e.say,e.lines)):`mark`in e?this.host.mark(e.mark,e.icon):`set`in e?this.flags.add(e.set):`clear`in e?this.flags.delete(e.clear):`toast`in e?this.host.toast(e.toast):`spawn`in e?this.host.spawn(e.spawn,e.at[0],e.at[1]):`open`in e?this.host.open(e.open[0],e.open[1]):`emote`in e?this.host.emote(e.emote,e.clip):`go`in e?this.host.go(e.go,e.at[0],e.at[1],e.heading??0,e.via):`time`in e?this.host.setTime(e.time):`melody`in e?this.host.melody(e.melody):`unlight`in e?this.host.unlight():`shop`in e?this.host.shop(e.shop):`shells`in e?this.host.shells(e.shells):`howl`in e?this.host.howl():`sled`in e?this.host.sled(e.sled):`cut`in e?this.host.cut(e.cut):`finale`in e?this.host.finale():`heal`in e?this.host.heal():`timer`in e?this.host.timer(e.timer,e.sec):`untimer`in e?this.host.untimer(e.untimer):`scatter`in e&&this.host.scatter()}}},gr=`# 잿빛 공장(ashworks) 장면 규칙 — 179단계. 6장과 7장 사이의 막간(docs/기획/08-잿빛-공장-세부기획.md).
# version: 규칙 판 번호. id는 저장의 열쇠라 바꾸지 않는다(README "규칙 YAML · 저장 하위 호환").
# 플래그: ash:in 들어옴 · ash:d2 수조 문 · ash:d3 분류실 문 · ash:c3 셋째 조각 상자 · ash:placed 조각을 올림(ash:p1 ~ p3) · ash:done 멈춤 · ash:gate 구름 목장 길
version: 140
scene: ashworks
rules:
  - id: ashworks.arrive
    on: arrive
    if: ["!ash:in"]
    do:
      - set: ash:in
      - say: me
        lines:
          - 공장 아래에 또 공장이 있었다. 바닥이 웅웅 울린다.
          - 벽에 낡은 목줄, 액자, 짝 잃은 장갑… 누군가 두고 간 물건들이 걸려 있다.

  # ── 모리(안내) ──
  - id: ashworks.talk:mori#late
    on: talk:mori
    if: [ash:done, ch7]
    do:
      - say: mori
        lines:
          - 불빛이 따뜻해졌네. 여기 걸린 것들도 이제 잊힌 게 아니야. 네가 봤잖아.
          - 그 목줄, 주인이 누군지 알지?
  - id: ashworks.talk:mori#done
    on: talk:mori
    if: [ash:done]
    do:
      - say: mori
        lines:
          - 불빛이 따뜻해졌네. 여기 걸린 것들도 이제 잊힌 게 아니야. 네가 봤잖아.
          - 북쪽 나무 사이가 트였을 거야. 가 봐. 재가 기다려 — 본인은 아니라고 하겠지만.
  - id: ashworks.talk:mori#placed
    on: talk:mori
    if: [ash:placed]
    do:
      - say: mori
        lines:
          - 조각을 다 올렸구나. 그럼 이제 할 일은 하나야.
          - 말하지 말고 곁에 앉아. 4 은밀 모드에서 Space를 누르고, 오래.
  - id: ashworks.talk:mori#met
    on: talk:mori
    if: [ash:mori]
    do:
      - say: mori
        lines:
          - 기억 조각은 셋이야. 벨트 동쪽 끝에 하나, 연기 통로 구석에 하나, 분류실 상자 속에 하나.
          - 벨트는 걸어서는 못 이겨. 2 운동 모드로 달려. 실려 오는 상자는 뛰어넘고.
          - 연기 속에서는 4 은밀 모드로 낮게. 상자 속 물건은… 네 코가 있잖아. G.
  - id: ashworks.talk:mori
    on: talk:mori
    do:
      - emote: mori
        clip: Wave
      - say: mori
        mark: "!"
        lines:
          - 왔네. 여기가 잿빛이 나오는 곳이야.
          - 사람들은 마법이니 저주니 하지만… 잿빛은 그냥, 버려진 기억이야. 아무도 찾으러 오지 않은 것들.
          - 맨 안쪽 화로 앞에 작은 그림자가 하나 있어. 그 애의 기억이 셋으로 흩어져 이 공장을 돌고 있지.
          - 벨트 동쪽 끝, 연기 통로 구석, 분류실 상자 속. 셋을 찾아서 안쪽 받침에 올려 줘.
      - set: ash:mori

  # ── B 벨트 방 ──
  - id: ashworks.enter:ride
    on: enter:ride
    once: true
    do:
      - toast: 벨트가 동쪽으로 흐른다 — 걸어서는 밀려난다. 2 운동 모드로 달리자
  - id: ashworks.pickup:m_box
    on: pickup:m_box
    do:
      - set: has:m_box
      - say: me
        lines:
          - 비에 젖은 종이 상자다. 바닥에 작은 발톱 자국이 잔뜩 나 있다.
          - (나가려던 자국이 아니다. 밖을 보려고 매달린 자국이다.)
      - cut: ash1
      - toast: 기억 조각 「젖은 종이 상자」를 찾았다

  # ── C 냉각 수조 ──
  - id: ashworks.enter:cool
    on: enter:cool
    once: true
    do:
      - toast: 물 한가운데 과녁이 있다 — 헤엄쳐 북쪽 단에 올라 공(F)으로 맞혀 보자
  - id: ashworks.target:8,12
    on: target:8,12
    do:
      - open: [10, 9]
      - set: ash:d2
      - toast: 어디선가 걸쇠가 풀렸다 — 북쪽 단 동쪽 문이 열렸다
  - id: ashworks.door:10,9
    on: door:10,9
    do:
      - say: me
        lines:
          - 손잡이가 없다. 문 위 전선이 물 한가운데 과녁으로 이어져 있다.

  # ── D 연기 통로 ──
  - id: ashworks.enter:smoke
    on: enter:smoke
    if: ["!ash:done"]
    once: true
    do:
      - toast: 매캐한 연기다 — 4 은밀 모드로 몸을 낮추자. 안쪽에서 파수꾼이 오간다
  - id: ashworks.spotted:aw4
    on: spotted:aw4
    if: ["!ash:done"]
    do:
      - toast: 파수꾼에게 들켰다! — 통로 앞으로 돌아왔다. 웅크려 걷고, 파수꾼이 등을 돌릴 때를 노리자
      - go: ashworks
        at: [9.4, 9.5]
        heading: 1.5707963267948966
  - id: ashworks.pickup:m_bread
    on: pickup:m_bread
    do:
      - set: has:m_bread
      - say: me
        lines:
          - 반으로 쪼갠 빵이다. 오래되어 돌처럼 굳었는데, 먹은 흔적이 없다.
          - (아까워서 못 먹은 걸까. 아니면… 같이 먹으려고 기다린 걸까.)
      - cut: ash2
      - toast: 기억 조각 「반쪽 빵」을 찾았다

  # ── E 기억 분류실 ──
  - id: ashworks.enter:sort
    on: enter:sort
    once: true
    do:
      - toast: 이름표 없는 상자가 잔뜩 쌓여 있다 — 냄새(G)로 찾아보자. 돌은 발판 쪽으로
  - id: ashworks.crate:25,10
    on: crate:25,10
    do:
      - spawn: m_collar
        at: [25.5, 10.5]
      - set: ash:c3
      - toast: 상자 속에서 파란 것이 굴러 나왔다!
  - id: ashworks.pickup:m_collar
    on: pickup:m_collar
    do:
      - set: has:m_collar
      - say: me
        lines:
          - 낡은 파란 목줄이다. 작은 강아지에게 맞는 크기. 한 번도 채운 적이 없는 것 같다.
          - 이름표에 삐뚤빼뚤한 글씨가 있다. "재".
      - cut: ash3
      - toast: 기억 조각 「낡은 파란 목줄」을 찾았다
  - id: ashworks.plate:24,13
    on: plate:24,13
    if: ["!ash:d3"]
    do:
      - open: [22, 7]
      - set: ash:d3
      - toast: 발판이 눌렸다 — 분류실 북쪽 문이 열렸다
  - id: ashworks.door:22,7
    on: door:22,7
    do:
      - say: me
        lines:
          - 바닥의 홈이 남쪽 발판까지 이어져 있다. 무거운 것을 올려 두면 열릴 것 같다.

  # ── F 심장 방 ──
  - id: ashworks.enter:core
    on: enter:core
    if: ["!ash:done"]
    once: true
    do:
      - say: me
        lines:
          - 커다란 화로다. 불은 없고 잿빛만 피어오른다.
          - 그 앞에… 작은 강아지 그림자가 웅크리고 있다.
  - id: ashworks.enter:stand
    on: enter:stand
    if: [has:m_box, has:m_bread, has:m_collar, "!ash:placed"]
    do:
      - set: ash:p1
      - set: ash:p2
      - set: ash:p3
      - set: ash:placed
      - say: me
        lines:
          - 받침 셋에 조각을 하나씩 올렸다. 젖은 상자, 반쪽 빵, 파란 목줄.
          - (그림자의 귀가 조금 움직였다. 곁에 가만히 앉아 보자.)
  - id: ashworks.enter:stand#less
    on: enter:stand
    if: ["!ash:placed"]
    do:
      - toast: 받침이 셋 있다 — 기억 조각이 아직 모자라다
  - id: ashworks.talk:ashpup#placed
    on: talk:ashpup
    if: [ash:placed]
    do:
      - say: ashpup
        mark: "…"
        lines:
          - …저거, 내 거야. 어떻게 찾았어.
  - id: ashworks.talk:ashpup
    on: talk:ashpup
    do:
      - say: ashpup
        mark: "…"
        lines:
          - …아직 모자라. 하나도 기억이 안 나.
          - 왜 기다렸는지도. 누구를 기다렸는지도.
  - id: ashworks.bark:heart
    on: bark:heart
    if: ["!ash:done"]
    do:
      - say: ashpup
        mark: "!"
        lines:
          - …무서워.
      - toast: 그림자가 더 작게 움츠러들었다
  - id: ashworks.sit:heart#late
    on: sit:heart
    if: [ash:placed, ch7, "!ash:done"]
    do:
      - say: me
        lines:
          - (아무 말 없이 그림자 곁에 앉았다. 등이 아주 작다.)
      - cut: ashend
      - set: ash:done
      - set: ash:gate
      - clear: has:m_box
      - clear: has:m_bread
      - say: me
        lines:
          - (그림자가 있던 자리가 따뜻하다. 파란 목줄만 내 앞에 남았다.)
          - (이건 재의 것이다. 구름 목장에 가져다주자.)
      - toast: ★ 잿빛 공장이 멈췄다 — 낡은 파란 목줄을 재에게
  - id: ashworks.sit:heart
    on: sit:heart
    if: [ash:placed, "!ash:done"]
    do:
      - say: me
        lines:
          - (아무 말 없이 그림자 곁에 앉았다. 등이 아주 작다.)
      - cut: ashend
      - set: ash:done
      - set: ash:gate
      - clear: has:m_box
      - clear: has:m_bread
      - say: me
        lines:
          - (그림자가 있던 자리가 따뜻하다. 파란 목줄만 내 앞에 남았다.)
          - (진짜 재는 구름 목장에 있다. 이 얘기를… 아니, 말보다 먼저 곁에 앉아 주자.)
      - toast: ★ 잿빛 공장이 멈췄다 — 구름 목장 가는 길이 트였다
  - id: ashworks.sit:heart#less
    on: sit:heart
    if: ["!ash:done"]
    do:
      - say: ashpup
        mark: "…"
        lines:
          - …아직 모자라.
  - id: ashworks.locked:factory
    on: locked:factory
    do:
      - toast: 위로 가는 계단이다 — 하지만 그림자를 두고 갈 수는 없다
`,_r=`# 땅콩의 굴(burrow) 장면 규칙 — 94단계. 바람 언덕 ↔ 깊은 숲 지름길.
# version: 규칙 판 번호. id는 저장의 열쇠라 바꾸지 않는다(README "규칙 YAML · 저장 하위 호환").
version: 85
scene: burrow
rules:
  - id: burrow.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 좁고 어둡다. 흙냄새가 코끝에 가득하다.
          - 몸을 낮추면 지나갈 만하다. 깊은 숲은 동쪽 끝이다.
  # 동쪽 끝까지 오면 지름길이 뚫린다(그 뒤로는 깊은 숲 쪽 구멍으로도 들어온다)
  - id: burrow.enter:through
    on: enter:through
    once: true
    do:
      - set: burrow:through
      - shells: 5
      - toast: 깊은 숲으로 가는 지름길이 뚫렸다!

  # ── 굴 탐험가 닥스훈트 땅콩(굴 안) ──
  # ── 123단계: 땅콩과 밧줄 줄다리기 — Space를 빠르게 눌러 빨간 리본을 내 쪽 끝까지(src/tug.ts, 지름길을 뚫은 뒤) ──
  # 163단계: 굴 속 냄새 길 찾기(src/dig.ts) — 줄다리기를 이긴 뒤. 두 놀이를 다 해 보면 번갈아 권한다(dig:again이 있을 때만 이쪽)
  - id: burrow.talk:dachs_b#digon
    on: talk:dachs_b
    if:
      - dig:on
    do:
      - say: dachs_b
        lines:
          - 동쪽 굴에서 아래로 내려가면 노란 발판이 있어. 냄새 자국이 짙어지는 쪽, 그쪽이야!
  - id: burrow.talk:dachs_b#digask
    on: talk:dachs_b
    if:
      - tug:won
      - "!dig:ask"
    do:
      - say: dachs_b
        lines:
          - 힘은 네가 세다 치고, 코는 어때? 동쪽 굴 아래로 새 굴을 팠거든. 내가 보물 셋을 묻어 놨는데… 어디였는지 까먹었어.
          - 냄새로 찾아 줄래? 하고 싶으면 한 번 더 말 걸어!
      - set: dig:ask
      - set: dig:again
  - id: burrow.talk:dachs_b#dig
    on: talk:dachs_b
    if:
      - dig:ask
      - dig:again
      - "!dig:won"
    do:
      - emote: dachs_b
        clip: Yes
      - say: dachs_b
        lines:
          - 깊은 숲 쪽 굴에서 아래로 내려가는 구멍이 있어. 노란 발판에서 시작이야. 100초 안에 셋!
          - 보물 가까이 가면 초록 냄새 자국이 피어올라. 점점 짙어지는 쪽으로 가서, 제일 짙은 데에 서 있으면 파낼 수 있어.
          - 굴은 구불구불하지만 빙 돌아 나오는 길도 있으니까 겁먹지 마!
      - set: dig:on
      - clear: dig:again
  - id: burrow.talk:dachs_b#digwon
    on: talk:dachs_b
    if:
      - dig:won
      - dig:again
    do:
      - say: dachs_b
        lines:
          - 보물을 새로 묻었어. 이번에도 어딘지 까먹었고! 찾아 줄래?
      - set: dig:on
      - clear: dig:again
  - id: burrow.talk:dachs_b#tugwon
    on: talk:dachs_b
    if:
      - tug:won
    do:
      - say: dachs_b
        lines:
          - 한 판 더! 이번엔 앞발에 힘 꽉 주고 있었다고. 물어!
      - set: tug:on
      - set: dig:again
  - id: burrow.talk:dachs_b#tug
    on: talk:dachs_b
    if:
      - tug:ask
    do:
      - emote: dachs_b
        clip: Yes
      - say: dachs_b
        lines:
          - 좋아! 밧줄 한쪽 끝을 물어. 가운데 빨간 리본이 네 쪽 끝까지 오면 네가 이기고, 내 쪽 끝까지 오면 내가 이기는 거야.
          - Space를 빠르게 눌러서 끌어와! 나는 숨 쉬듯이 세게 당겼다 살짝 쉬었다 하니까, 내가 세게 당길 때 더 빨리!
          - 굴 파느라 다진 앞발이다, 쉽지 않을걸?
      - set: tug:on
  - id: burrow.tug:win
    on: tug:win
    if:
      - tug:on
      - "!tug:won"
    do:
      - clear: tug:on
      - emote: dachs_b
        clip: No
      - say: dachs_b
        lines:
          - 으아, 끌려갔다! 짧은 다리라 버티는 건 자신 있었는데.
          - 굴 파다 나온 조가비야. 줄다리기 대장한테 줄게!
      - shells: 5
      - set: tug:won
      - toast: 땅콩과의 줄다리기에서 이겼다!
  - id: burrow.tug:win#2
    on: tug:win
    if:
      - tug:on
    do:
      - clear: tug:on
      - emote: dachs_b
        clip: ThumbsUp
      - say: dachs_b
        lines:
          - 또 졌다! 내일은 굴을 두 배로 파서 앞발을 단련해야겠어.
  - id: burrow.tug:lose
    on: tug:lose
    if:
      - tug:on
    do:
      - clear: tug:on
      - emote: dachs_b
        clip: Dance
      - say: dachs_b
        lines:
          - 내가 이겼다! 밧줄은 굴 탐험가한테 맡겨.
          - 내가 세게 당길 때 버티고, 쉴 때 확 끌어와 봐. 다시 하려면 말 걸어!
  - id: burrow.dig:win
    on: dig:win
    if:
      - dig:on
      - "!dig:won"
    do:
      - clear: dig:on
      - say: me
        lines:
          - (땅콩이 흙투성이로 달려왔다.)
      - say: dachs_b
        lines:
          - 셋 다 찾았어?! 그 낡은 목줄… 나를 처음 굴에 데려가 준 아저씨가 채워 준 거야. 잃어버린 줄 알았는데.
          - 고마워. 이건 굴 파다 나온 제일 예쁜 조가비들이야!
      - shells: 5
      - set: dig:won
      - toast: 땅콩의 보물 셋을 냄새로 찾아냈다!
  - id: burrow.dig:win#2
    on: dig:win
    if:
      - dig:on
    do:
      - clear: dig:on
      - say: dachs_b
        lines:
          - 또 다 찾았네! 너는 코가 굴 지도야.
  - id: burrow.talk:dachs_b
    on: talk:dachs_b
    if:
      - burrow:through
    do:
      - emote: dachs_b
        clip: Yes
      - say: dachs_b
        lines:
          - 뚫었다! 이제 바람 언덕에서 깊은 숲까지 한달음이야.
          - 짧은 다리로 땅을 파는 게 우리 닥스훈트 일이야. 길고 좁은 굴일수록 우리 몸에 딱 맞지.
          - 그런데 굴 다 팠더니 심심하다. 내 밧줄 장난감 있는데… 줄다리기 할래? 하고 싶으면 한 번 더 말 걸어!
      - set: tug:ask
  - id: burrow.talk:dachs_b#2
    on: talk:dachs_b
    do:
      - say: dachs_b
        lines:
          - 여기야! 저 앞에 무너진 돌 하나가 하나뿐인 길을 막았어.
          - 동쪽으로 그대로 밀면 굽은 데 박혀서 길이 아예 막혀. 그러면 밖에 나갔다 와. 그사이 내가 다시 치워 둘게.
          - 요령은 이거야. 돌 바로 앞에서 아래 옆굴로 돌아 들어가서, 돌을 위쪽 빈 홈으로 밀어 넣는 거지.
`,vr=`# 바닷가 동굴(cave) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 41
scene: cave
rules:
  - id: cave.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 등불 덕분에 발밑이 보인다. 안쪽 물웅덩이 쪽이 하얗게 빛난다.
          - …무언가 움직이는 소리가 난다. 조심하자. (4 은밀 모드로 숨거나 웅크려 지나갈 수 있다)
  # ── 124단계: 잠든 수정 — 빛 거울 다섯 개를 돌려 벽 틈의 빛을 수정에 닿게(src/beam.ts, 2장을 마친 뒤) ──
  - id: cave.arrive:beam
    on: arrive
    once: true
    if:
      - done2
    do:
      - say: me
        lines:
          - 서쪽 벽 틈으로 가는 빛줄기가 새어 든다. 바닥에 은빛 거울이 몇 개 서 있다.
          - 물웅덩이 너머 잠든 수정까지 빛을 꺾어 보낼 수 있을까? (거울 곁에서 Space — 돌릴 때마다 / → \\ → 옆으로)
  - id: cave.defeat:bot1
    on: defeat:bot1
    if:
      - bot2-down
    do:
      - set: bot1-down
      - toast: 동굴 늑대들의 잿빛을 모두 털어냈다!
  - id: cave.defeat:bot1#2
    on: defeat:bot1
    do:
      - set: bot1-down
      - toast: 늑대의 잿빛을 털어냈다
  - id: cave.defeat:bot2
    on: defeat:bot2
    if:
      - bot1-down
    do:
      - set: bot2-down
      - toast: 동굴 늑대들의 잿빛을 모두 털어냈다!
  - id: cave.defeat:bot2#2
    on: defeat:bot2
    do:
      - set: bot2-down
      - toast: 늑대의 잿빛을 털어냈다
  # 177단계: 진주는 큰 조개가 물고 있다 — 발소리가 닿으면 입을 다문다(src/trials.ts)
  - id: cave.pickup:pearl
    on: pickup:pearl
    do:
      - set: has:pearl
      - toast: 바다 진주를 얻었다
  - id: cave.beam:lit
    on: beam:lit
    once: true
    do:
      - say: me
        lines:
          - 빛이 거울을 세 번 꺾어 물웅덩이를 건너더니… 수정이 깨어나 동굴 안이 파랗게 밝아졌다!
          - 수정 밑에서 반짝이는 조가비를 찾았다.
      - shells: 5
      - set: beam:done
      - toast: 잠든 수정 — 빛이 닿았다!
  - id: cave.beam:lit#2
    on: beam:lit
    do:
      - toast: 수정이 다시 파랗게 빛난다
  # ── 153단계: 메아리 따라 짖기 — 동굴 늑대였던 물결을 되찾은 뒤(src/echo.ts) ──
  - id: cave.talk:mulgyeol_c#echoon
    on: talk:mulgyeol_c
    if:
      - echo:on
    do:
      - say: mulgyeol_c
        lines:
          - 수정 앞 노란 발판에 서! 수정이 울리는 박자를 듣고 Space로 똑같이 짖는 거야.
  - id: cave.talk:mulgyeol_c#echowon
    on: talk:mulgyeol_c
    if:
      - echo:won
      - echo:ask
    do:
      - emote: mulgyeol_c
        clip: Wave
      - say: mulgyeol_c
        lines:
          - 또 왔구나! 수정이 네 목소리를 기억하나 봐. 한 번 더 메아리 놀이 할래?
      - set: echo:on
  - id: cave.talk:mulgyeol_c#echo
    on: talk:mulgyeol_c
    if:
      - echo:ask
    do:
      - emote: mulgyeol_c
        clip: Yes
      - say: mulgyeol_c
        lines:
          - 저기 높은 돌 앞 파란 수정 보이지? 짖으면 메아리를 돌려주는 수정이야.
          - 노란 발판에 서면 수정이 먼저 박자를 울려. 잘 듣고 — 다 울리면 Space로 똑같은 박자로 짖어. 첫 짖음부터 박자를 맞추면 돼.
          - 세 판을 다 맞히면 성공! 세 번 어긋나면 처음부터야.
      - set: echo:on
  - id: cave.talk:mulgyeol_c
    on: talk:mulgyeol_c
    do:
      - say: mulgyeol_c
        lines:
          - 보리! 잿빛에 물들어 여기서 너를 쫓던 게 꿈만 같아. 미안했어.
          - 쉬는 날이면 여기 와서 메아리 놀이를 해. 안쪽 수정이 짖는 소리를 그대로 돌려주거든 — 같이 해 볼래?
      - set: echo:ask
  - id: cave.echo:win
    on: echo:win
    once: true
    do:
      - clear: echo:on
      - emote: mulgyeol_c
        clip: Dance
      - say: mulgyeol_c
        mark: "♪"
        lines:
          - 세 판 다! 수정이 네 박자를 그대로 따라 울렸어. 동굴이 노래하는 것 같았지?
          - 부두 일을 하고 받은 조가비야. 나를 되찾아 준 고마움도 담았어.
      - shells: 5
      - set: echo:won
      - toast: 물결과 메아리 따라 짖기 세 판을 마쳤다!
  - id: cave.echo:win#2
    on: echo:win
    do:
      - clear: echo:on
      - say: mulgyeol_c
        lines:
          - 또 해냈네! 이제 동굴 메아리 대장은 너야.
`,yr=`# 구름 목장(cloudfield) 장면 규칙 — 38단계. 7장 「용서」(보라), 마지막 장.
# version: 규칙 판 번호. id는 저장의 열쇠라 바꾸지 않는다(README "규칙 YAML · 저장 하위 호환").
version: 141
scene: cloudfield
rules:
  # 55단계: 쉼표가 든 대사를 [ … ] 한 줄 형식으로 썼던 것(토비 · 라함 · K-9)이 두 줄로 쪼개져 나왔다 — 따옴표 블록 형식으로 고침
  - id: cloudfield.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 발밑이 구름처럼 폭신하다.
          - 북쪽에… 무지개 다리가 바로 앞에 있다. 그런데 그 앞을 짙은 잿빛이 소용돌이친다.

  # ── 사모예드 몽실(안내) ──
  # ── 136단계: 몽실과 구름 땅따먹기 — 30초 동안 들판 칸을 밟아 제 빛깔로(src/paint.ts, 7장 뒤) ──
  - id: cloudfield.talk:mongsil#landon
    on: talk:mongsil
    if: [land:on]
    do:
      - say: mongsil
        lines:
          - 서쪽 아래 들판에 들어서면 셋 세고 시작이야! 내 칸도 밟으면 네 칸이 돼.
  - id: cloudfield.talk:mongsil#landwon
    on: talk:mongsil
    if: [land:won, land:ask]
    do:
      - emote: mongsil
        clip: Wave
      - say: mongsil
        lines:
          - 한 판 더? 이번엔 나도 안 봐준다!
      - set: land:on
  - id: cloudfield.talk:mongsil#land
    on: talk:mongsil
    if: [land:ask]
    do:
      - emote: mongsil
        clip: Yes
      - say: mongsil
        lines:
          - 좋아! 서쪽 아래 구름 들판에서 하자. 밟는 칸마다 네 발자국 빛깔이 남아 — 너는 금빛, 나는 연보라.
          - 30초 동안 더 많은 칸을 칠한 쪽이 이기는 거야. 내 칸도 밟으면 네 칸이 되고, 네 칸도 내가 밟으면 내 칸이야.
          - 나 구름 위에선 꽤 빠르다? 2 운동 모드로 달려도 돼. 들판에 들어서면 셋 세고 시작!
      - set: land:on
  - id: cloudfield.talk:mongsil#bridge
    on: talk:mongsil
    if:
      - ch7
      - "!crossed"
    do:
      - say: mongsil
        lines:
          - 다리가 다 빛나! 일곱 빛깔이야.
          - 건너, 보리. 다들 다리 앞에서 기다려. 다녀오면 나랑 놀자.
  - id: cloudfield.talk:mongsil
    on: talk:mongsil
    if: [ch7]
    do:
      - say: mongsil
        lines:
          - 다녀왔구나! 다리 너머 바람 냄새가 네 털에 묻어 있어.
          - …이제 급할 것 없지? 나랑 구름 땅따먹기 한 판 할래? (한 번 더 말 걸기)
      - set: land:ask
  - id: cloudfield.talk:mongsil#2
    on: talk:mongsil
    if: [c7met]
    do:
      - say: mongsil
        mark: "?"
        lines:
          - 짖어도, 달래도 안 됐지?
          - 은밀 모드(4)에서 Space를 누르고 있으면 웅크려 앉을 수 있어. 재 곁에서… 아무 말 없이, 오래.
  - id: cloudfield.talk:mongsil#3
    on: talk:mongsil
    do:
      - emote: mongsil
        clip: Wave
      - say: mongsil
        lines:
          - 여기까지 왔구나! 나는 이 구름 목장을 지키는 사모예드 몽실이야.
          - 여기는 무지개 다리 바로 앞. 저 잿빛 소용돌이가 다리를 막고 있어. 한가운데에 "재"가 있지.
          - 재는 아무도 가까이 못 오게 해. 짖으면 더 사나워지고.
          - …나도 버려졌었어. 그때 누가 아무 말 없이 내 곁에 그냥 앉아 줬으면 했지.
      - set: c7q

  # ── 들개 재(잿빛) ──
  - id: cloudfield.talk:jae
    on: talk:jae
    if: [c7met]
    do:
      - say: jae
        mark: "…"
        lines:
          - …아직도 안 갔나.
          - 말로 꼬드기려는 거면 그만둬. 다들 처음엔 그렇게 말했어.
  - id: cloudfield.talk:jae#2
    on: talk:jae
    do:
      - say: jae
        mark: "…"
        lines:
          - …또 왔나. 개 한 마리가.
          - 다리를 건너서 뭐 하게. 건너편엔 아무도 없어.
          - 날 기다린 녀석은 하나도 없었어. 비 오는 날 길가에서, 마지막까지.
          - 가. 네 빛깔 따위, 내 잿빛으로 다 덮어 줄 테니.
      - set: c7met
      - set: c7q
  # 짖으면 더 마음을 닫는다
  - id: cloudfield.bark:jaeside
    on: bark:jaeside
    if: [c7met, "!ch7"]
    do:
      - say: jae
        lines:
          - 그래, 짖어라. 다들 그랬지. 쫓아내려고.
      - toast: 짖는 것은 답이 아닌 것 같다 — 몽실이 무슨 말을 했더라
  # 곁에 앉으면 마음을 연다 — 마지막 선택
  # 180단계: 잿빛 공장에서 가져온 목줄을 내려놓는다
  - id: cloudfield.sit:jaeside#collar
    on: sit:jaeside
    if: [c7met, has:m_collar, "!ch7"]
    do:
      - say: me
        lines:
          - (아무 말 없이 재 곁에 앉았다. 바람이 차다. 재의 털이 떨린다.)
      - say: jae
        mark: "…"
        lines:
          - …왜 안 가.
      - say: me
        lines:
          - (대답 대신 조금 더 가까이 앉았다. 어깨가 닿았다.)
      - say: jae
        mark: "♥"
        lines:
          - …이상하네. 따뜻해.
      - say: me
        lines:
          - (낡은 파란 목줄을 재의 발 앞에 내려놓았다.)
      - clear: has:m_collar
      - set: jae:collar
      - say: jae
        mark: "!"
        lines:
          - …이 글씨. 그 애 거야.
          - 나를… 데리러 왔었어? 그 자리에서… 기다렸어?
          - 재. …그게 내 이름이야. 그 애가 지어 줬어. 잊은 줄 알았는데.
      - say: me
        lines:
          - 응, 재. 범 할아버지도 그랬어. 기다리는 자가 있다고.
          - 토비도, 라함도, 은빛도, 바우도… 다리 앞에서 네 이름을 불러 줄 거야. 나도.
      - say: jae
        mark: "…"
        lines:
          - …미안해. 다리를 덮어서. 모두를 미워해서.
          - 같이… 건너 줄래?
      - set: ch7
      - cut: ch7
      - toast: ★ 7장 「용서」 완료! — 재가 처음으로 꼬리를 흔들었다
      - shells: 8
      # 71단계: 시나리오의 7장 보상 "일곱 빛깔 목도리" — 보리의 목도리에 일곱 빛깔이 저절로 든다
      - clear: scarf:0
      - clear: scarf:1
      - clear: scarf:2
      - clear: scarf:3
      - clear: scarf:4
      - clear: scarf:5
      - clear: scarf:6
      - set: scarf:rainbow
      - toast: 보리의 목도리에 일곱 빛깔이 들었다

  # ── 마음을 연 재 ──
  # ── 125단계: 들개 재와 별 잇기 — '집' 별자리를 한붓그리기로(src/stars.ts, 다리를 건너 다녀온 뒤) ──
  - id: cloudfield.sit:jaeside
    on: sit:jaeside
    if: [c7met, "!ch7"]
    do:
      - say: me
        lines:
          - (아무 말 없이 재 곁에 앉았다. 바람이 차다. 재의 털이 떨린다.)
      - say: jae
        mark: "…"
        lines:
          - …왜 안 가.
      - say: me
        lines:
          - (대답 대신 조금 더 가까이 앉았다. 어깨가 닿았다.)
      - say: jae
        mark: "♥"
        lines:
          - …이상하네. 따뜻해.
          - 나도… 이름이 있었어. 아무도 불러 주지 않아서 잊어버렸지만.
      - say: me
        lines:
          - 재. 범 할아버지가 그랬어. 기다리는 자가 있다고.
          - 토비도, 라함도, 은빛도, 바우도… 다리 앞에서 네 이름을 불러 줄 거야. 나도.
      - say: jae
        mark: "…"
        lines:
          - …미안해. 다리를 덮어서. 모두를 미워해서.
          - 같이… 건너 줄래?
      - set: ch7
      - cut: ch7
      - toast: ★ 7장 「용서」 완료! — 재가 처음으로 꼬리를 흔들었다
      - shells: 8
      # 71단계: 시나리오의 7장 보상 "일곱 빛깔 목도리" — 보리의 목도리에 일곱 빛깔이 저절로 든다
      - clear: scarf:0
      - clear: scarf:1
      - clear: scarf:2
      - clear: scarf:3
      - clear: scarf:4
      - clear: scarf:5
      - clear: scarf:6
      - set: scarf:rainbow
      - toast: 보리의 목도리에 일곱 빛깔이 들었다

  # ── 마음을 연 재 ──
  # ── 125단계: 들개 재와 별 잇기 — '집' 별자리를 한붓그리기로(src/stars.ts, 다리를 건너 다녀온 뒤) ──
  # 180단계: 마음을 연 뒤에야 잿빛 공장을 다녀왔으면(옛 저장) 목줄을 건넨다
  - id: cloudfield.talk:jae7#collar
    on: talk:jae7
    if: [has:m_collar]
    do:
      - say: me
        lines:
          - (낡은 파란 목줄을 재의 발 앞에 내려놓았다.)
      - clear: has:m_collar
      - set: jae:collar
      - say: jae7
        mark: "!"
        lines:
          - …이 글씨. 그 애 거야. 내 이름을 지어 준 애.
          - 그날 나를 데리러 왔었구나. 나는 그것도 모르고, 아무도 안 기다렸다고…
          - 고마워, 보리. 이건 내가 하고 있을래.
      - emote: jae7
        clip: Wave
  - id: cloudfield.talk:jae7#starswon
    on: talk:jae7
    if:
      - stars:won
      - stars:ask
      - "!stars:on"
    do:
      - say: jae7
        lines:
          - 또 그려 줄래? 네가 그은 집, 몇 번을 봐도 좋아.
      - set: stars:on
  - id: cloudfield.talk:jae7#stars
    on: talk:jae7
    if:
      - stars:ask
      - "!stars:on"
    do:
      - say: jae7
        lines:
          - 별을 밟으면 거기서 시작이고, 다음 별을 밟을 때마다 선이 하나씩 그어져.
          - 한 번 그은 선은 다시 지나면 안 되고, 선이 없는 별로 건너뛰어도 안 돼. 그러면 별빛이 흩어져서 처음부터래.
          - 여덟 줄을 한 번에 다 이으면 집이 된대. …어디서 시작하느냐가 비결이라던데.
      - set: stars:on
  - id: cloudfield.talk:jae7#2
    on: talk:jae7
    if:
      - "crossed"
    do:
      - say: jae7
        mark: "♥"
        lines:
          - "다녀왔구나. …저 너머, 생각보다 따뜻하지?"
          - "나는 여기 조금 더 있을래. 아직 잿빛에 갇힌 녀석들이 있을지도 모르니까. 네가 그랬던 것처럼."
          - "…있잖아, 저 서쪽 구름에 별 다섯이 내려앉았어. 집 모양 별자리래. 나는 집이 어떻게 생겼는지 잘 몰라서… 네가 이어 줄래? (한 번 더 말 걸기)"
      - set: stars:ask
  # 93단계: 불사조 다시가 재의 잿더미에서 깨어난 뒤
  - id: cloudfield.talk:jae7#phoenix
    on: talk:jae7
    if:
      - phoenix:met
    do:
      - say: jae7
        mark: "?"
        lines:
          - 불새가… 내가 웅크리고 있던 자리에서 났다고?
          - 내 잿빛도 쓸모가 있었네. 네가 곁에 앉아 식지 않게 해 준 덕분이야.
  - id: cloudfield.talk:jae7
    on: talk:jae7
    do:
      - say: jae7
        lines:
          - 다리 발치에서 기다릴게. …같이 가자, 보리.

  # ── 다리 앞에 모인 친구들 ── (60단계: 다리를 건넌 뒤 대사 #2를 위에 더함)
  - id: cloudfield.talk:f_toby#2
    on: talk:f_toby
    if:
      - "crossed"
    do:
      - say: f_toby
        lines:
          - "정원은 걱정 마. 네가 돌아오면 언제든 꽃이 피어 있을 거야."
  - id: cloudfield.talk:f_toby
    on: talk:f_toby
    do:
      - say: f_toby
        lines:
          - "처음 만났을 때 다리는 회색이었는데. 봐, 이제 일곱 빛깔이야!"
  - id: cloudfield.talk:f_kong#2
    on: talk:f_kong
    if:
      - "crossed"
    do:
      - say: f_kong
        lines:
          - "그 손, 만났어? …아니, 대답 안 해도 돼. 꼬리가 다 말해 주네!"
  - id: cloudfield.talk:f_kong
    on: talk:f_kong
    do:
      - say: f_kong
        lines: [그리워하는 건 사랑했다는 뜻이랬지? 건너편에서도 잊지 마!]
  - id: cloudfield.talk:f_raham#2
    on: talk:f_raham
    if:
      - "crossed"
    do:
      - say: f_raham
        lines:
          - "왕이라도 고개 숙일 때를 알아야 하지. 그걸 가르쳐 준 게 개라니. 하하."
  - id: cloudfield.talk:f_raham
    on: talk:f_raham
    do:
      - say: f_raham
        mark: "♥"
        lines:
          - "…고맙다, 보리. 두 번째로 하는 말이다. 이제 쉽군."
  - id: cloudfield.talk:f_eunbit#2
    on: talk:f_eunbit
    if:
      - "crossed"
    do:
      - say: f_eunbit
        lines:
          - "어디를 다녀오든, 우리 무리의 자리는 비워 둔다. 울음소리가 들리면 와라."
  - id: cloudfield.talk:f_eunbit
    on: talk:f_eunbit
    do:
      - say: f_eunbit
        lines: [무리는 서로를 기다리는 자들이다. 재도 이제 우리 무리다.]
  - id: cloudfield.talk:f_bau#2
    on: talk:f_bau
    if:
      - "crossed"
    do:
      - say: f_bau
        lines:
          - "펭귄들이 썰매 타는 재미를 붙여서 큰일이야. 매일 태워 달래!"
  - id: cloudfield.talk:f_bau
    on: talk:f_bau
    do:
      - say: f_bau
        lines: [범 영감이 꼭대기에서 울음을 보냈어. 잘 가라고.]
  - id: cloudfield.talk:f_guard#2
    on: talk:f_guard
    if:
      - "crossed"
    do:
      - say: f_guard
        lines:
          - "보고: 다리 너머에서 보리 복귀. 이상 없음. 멍!"
  - id: cloudfield.talk:f_guard
    on: talk:f_guard
    do:
      - say: f_guard
        lines:
          - "보고: 다리 이상 없음. …수고했다, 친구. 멍!"
  # 71단계: 늙은 호랑이 범도 다리 앞에 왔다(6장)
  - id: cloudfield.talk:f_beom#2
    on: talk:f_beom
    if:
      - "crossed"
    do:
      - say: f_beom
        lines:
          - "허허, 다녀왔구나. 재 녀석 꼬리가 아까부터 멈추질 않는다."
          - "산은 늘 그 자리에 있다. 언제든 올라오너라."
  - id: cloudfield.talk:f_beom
    on: talk:f_beom
    do:
      - say: f_beom
        lines:
          - "산에서 내려온 지가 언제인지… 이 늙은이도 저 다리 빛깔을 보러 왔다."
          - "재 녀석을 부탁한다, 보리야. 기다리는 자가 있다고 내가 말하지 않았더냐."
  - id: cloudfield.talk:f_mina#2
    on: talk:f_mina
    if:
      - "crossed"
    do:
      - say: f_mina
        lines:
          - "돌아오는 길에 바다 냄새 났어? 다리 끝에서도 파도 소리가 들린대."
  - id: cloudfield.talk:f_mina
    on: talk:f_mina
    do:
      - say: f_mina
        lines: [바다 냄새 잊지 마! 건너편에도 바다가 있으면 좋겠다.]

  # ── 다리 발치 ──
  - id: cloudfield.enter:bridgefoot
    on: enter:bridgefoot
    if: ["!ch7"]
    do:
      - say: me
        lines:
          - 다리 발치를 짙은 잿빛이 막고 있다. 소용돌이 한가운데의 재를 그냥 두고는 건널 수 없다.
  - id: cloudfield.enter:bridgefoot#2
    on: enter:bridgefoot
    if: [ch7]
    do:
      - say: jae7
        mark: "…"
        lines:
          - …가자.
      - say: me
        lines:
          - (일곱 빛깔 다리 위로, 재와 나란히 한 걸음.)
      - set: crossed
      - finale: true
  # 58단계: 검은 고양이 모리 — 다리 발치에도 먼저 와 있다
  - id: cloudfield.talk:mori
    on: talk:mori
    if:
      - "crossed"
    do:
      - say: mori
        lines:
          - "건너갔다 왔다고? …다음엔 나도 데려가. 고양이는 원래 먼저 가 있어야 하거든."
  - id: cloudfield.talk:mori#2
    on: talk:mori
    if:
      - "ch7"
    do:
      - say: mori
        lines:
          - "그 들개가 꼬리를 흔들더라. 네가 짖지 않고 곁에 앉아 있어서야."
          - "칭찬은 한 번만 할게. 잘했어, 멍멍이."
  - id: cloudfield.talk:mori#3
    on: talk:mori
    do:
      - emote: mori
        clip: Wave
      - say: mori
        lines:
          - "여기까지 왔구나. 저 잿빛 소용돌이 한가운데에 들개가 있어."
          - "짖지 마. 저 녀석한텐 큰 소리가 다 \\"저리 가\\"로 들려."
  # 84단계: 다리 발치의 두루미 다리지기 하늬 · 그레이트 데인 수문장 산
  # ── 146단계: 두루미 하늬의 외발 사방치기 — 다리를 건너 다녀온 뒤(src/hop.ts) ──
  - id: cloudfield.talk:crane#hopon
    on: talk:crane
    if:
      - hop:on
    do:
      - say: crane
        lines:
          - "서쪽 놀이판 출발선에 서거라. 칸은 뛰어서만 옮겨 가고, 조약돌이 놓인 칸은 건너뛰는 게다."
  - id: cloudfield.talk:crane#hopwon
    on: talk:crane
    if:
      - hop:won
      - hop:ask
    do:
      - emote: crane
        clip: Wave
      - say: crane
        lines:
          - "또 하늘까지 가 보겠느냐? 조약돌은 내가 다시 던지마."
      - set: hop:on
  - id: cloudfield.talk:crane#hop
    on: talk:crane
    if:
      - hop:ask
    do:
      - emote: crane
        clip: Yes
      - say: crane
        lines:
          - "사방치기라 한다. 서쪽 구름에 그린 칸 여섯과, 맨 끝 둥근 하늘이 놀이판이지."
          - "내가 칸 하나에 조약돌을 던지면, 출발선에서 2 운동 모드로 Space를 눌러 한 칸씩 뛰어 건너거라. 조약돌 칸은 밟지 말고 건너뛰고."
          - "땅을 디딘 채 걸어서 칸을 넘거나, 칸을 빼먹거나, 금 밖에 내려앉으면 반칙이다. 하늘에 닿으면 그 판은 끝, 걸어 돌아와 다시 출발선에 서거라."
          - "세 판을 모두 하늘까지 가면 네가 이긴 게다. 반칙이 세 번이면 처음부터."
      - set: hop:on
  - id: cloudfield.talk:crane
    on: talk:crane
    if:
      - "crossed"
    do:
      - say: crane
        lines:
          - "다녀왔느냐. 다리는 언제나 여기 있다. 건너는 이가 있는 한."
          - "네가 다시 이어 놓은 빛깔은, 이제 아무도 지우지 못할 게다."
          - "참, 서쪽 구름에 사방치기 놀이판을 그려 두었다. 다리지기도 가끔은 한 발로 뛰고 싶은 법이지. 한 판 하겠느냐?"
      - set: hop:ask
  - id: cloudfield.talk:crane#2
    on: talk:crane
    if:
      - "ch7"
    do:
      - say: crane
        lines:
          - "보라가 돌아왔구나. 일곱 빛깔이 모두 이어졌다."
          - "이제 건너도 좋다. 재와 함께라면 더욱."
  - id: cloudfield.talk:crane#3
    on: talk:crane
    do:
      - say: crane
        lines:
          - "나는 이 다리를 지키는 두루미, 하늬다."
          - "다리는 일곱 빛깔이 모두 이어져야 건널 수 있지. 마지막 보라는… 저 소용돌이 한가운데 있구나."
  - id: cloudfield.talk:dane
    on: talk:dane
    if:
      - "crossed"
    do:
      - say: dane
        mark: "…"
        lines:
          - "…좋은 얼굴이 되었군. 건너갔다 온 자들은 다들 그런 얼굴을 하지."
  - id: cloudfield.talk:dane#2
    on: talk:dane
    if:
      - "ch7"
    do:
      - say: dane
        lines:
          - "재의 짐이 가벼워졌구나. 저 녀석, 처음으로 고개를 들고 다리를 보더군."
          - "지나가라, 보리. 빛의 언덕이 기다린다."
  - id: cloudfield.talk:dane#3
    on: talk:dane
    do:
      - say: dane
        lines:
          - "빛의 언덕 앞을 지키는 수문장, 그레이트 데인 산이다."
          - "이 다리는 마음의 짐을 내려놓은 자만 건넌다. 짐을 억지로 빼앗지는 않는다. 스스로 내려놓을 때까지 기다릴 뿐."

  # ── 93단계: 상상의 동물 — 구름 위의 오래된 용 미르 · 잿더미에서 깨어나는 불사조 다시 ──
  # 흐름: 미르(7장을 마친 뒤 "잿더미가 따뜻하면 불새가 깨어난다") → 재가 있던 자리에 불사조 다시 → 미르에게 알리면 한 번 축복(조가비 8)
  # ── 141단계: 오래된 용 미르의 천둥 방석 뺏기 — 폴짝 · 몽실 · 든든과 구름 방석 의자 뺏기(src/seats.ts, 미르의 축복 뒤) ──
  - id: cloudfield.talk:dragon#seaton
    on: talk:dragon
    if:
      - seat:on
    do:
      - say: dragon
        lines:
          - 동쪽 들판 구름 방석 곁으로 가거라. 천둥이 울리기 전엔 방석에 다가가지 말고.
  - id: cloudfield.talk:dragon#seatwon
    on: talk:dragon
    if:
      - seat:won
      - seat:ask
    do:
      - emote: dragon
        clip: Wave
      - say: dragon
        lines:
          - 허허, 친구들이 한 판 더 하자고 조르는구나. 다시 천둥을 울려 주마.
      - set: seat:on
  - id: cloudfield.talk:dragon#seat
    on: talk:dragon
    if:
      - seat:ask
    do:
      - emote: dragon
        clip: Yes
      - say: dragon
        lines:
          - 동쪽 들판에 구름 방석을 띄우마. 폴짝, 몽실, 든든이 함께 뛸 게다. 방석은 늘 하나 모자라지.
          - 모두 방석 둘레를 돌다가 내가 천둥을 울리면 빈 방석에 올라서거라. 천둥 전에 방석에 다가가면 반칙이다.
          - 판마다 방석이 하나씩 줄어든다. 세 판 끝까지 남으면 네가 이긴 게다.
      - set: seat:on
  - id: cloudfield.talk:dragon
    on: talk:dragon
    if:
      - mir:gift
    do:
      - say: dragon
        lines:
          - 재는 끝이 아니다. 불이 지나간 자리에 남은, 다시 시작할 씨앗이지.
          - 다리 건너에서 기다리는 이들도 그걸 안다. 가거라, 작은 개야.
          - 그런데 작은 것들이 뛰노는 걸 보는 게 이 늙은 용의 낙이다. 천둥 방석 뺏기를 해 보겠느냐? (한 번 더 말 걸기)
      - set: seat:ask
  - id: cloudfield.talk:dragon#gift
    on: talk:dragon
    if:
      - phoenix:met
    once: true
    do:
      - emote: dragon
        clip: Yes
      - say: dragon
        lines:
          - 다시를 만났구나. 천 년 만에 불새가 깨어났어.
          - 이 여의주는 바람과 비를 부르지만, 마음 하나 데우지는 못했지. 그 일은 늘 너 같은 작은 것들이 했다.
          - 여의주 빛을 조금 나눠 주마. 여행 끝까지 따뜻하기를.
      - shells: 8
      - set: mir:gift
      - toast: 오래된 용 미르의 축복을 받았다
  - id: cloudfield.talk:dragon#told
    on: talk:dragon
    if:
      - mir:told
    do:
      - say: dragon
        mark: "♥"
        lines:
          - 재가 웅크리고 있던 자리에 가 보아라. 아직 따뜻할 게다.
  - id: cloudfield.talk:dragon#ch7
    on: talk:dragon
    if:
      - ch7
    do:
      - emote: dragon
        clip: Wave
      - say: dragon
        lines:
          - 소용돌이가 걷혔구나. 짖지도, 싸우지도 않고 곁에 앉아서.
          - 오래된 이야기가 하나 있다. 잿더미가 식지 않고 따뜻하면, 거기서 불새가 깨어난다고.
          - 재가 웅크리고 있던 자리에 가 보아라.
      - set: mir:told
      - toast: 재가 웅크리고 있던 자리(들판 한가운데)에 가 보자
  - id: cloudfield.talk:dragon#met
    on: talk:dragon
    if:
      - c7met
    do:
      - say: dragon
        lines:
          - 나는 비를 불러 들판의 불을 끄곤 했다. 그런데 저 잿빛은 비로 씻기지 않더구나.
          - 슬픔은 이기는 것이 아니라 함께 견디는 것이다. 몽실이 한 말을 기억하거라.
  - id: cloudfield.talk:dragon#2
    on: talk:dragon
    do:
      - say: dragon
        mark: "…"
        lines:
          - …음. 오랜만에 작은 발소리가 들리는구나.
          - 나는 미르. 이 구름 위에서 천 년을 잤다. 무지개 다리가 처음 놓이던 날도 보았지.
          - 저 소용돌이 한가운데의 아이를 만나 보았느냐? 미움처럼 보이지만, 저건 오래 식지 않은 슬픔이다.
  - id: cloudfield.talk:phoenix
    on: talk:phoenix
    if:
      - phoenix:met
    do:
      - say: phoenix
        lines:
          - 나는 타서 없어질 때마다 다시 난다. 그래서 이름도 다시야.
          - 재에게 전해 줘. 재가 되었다고 끝난 게 아니라고.
  - id: cloudfield.talk:phoenix#2
    on: talk:phoenix
    do:
      - emote: phoenix
        clip: Wave
      - say: phoenix
        mark: "♥"
        lines:
          - …따뜻해. 누가 이 잿더미 곁에 오래 앉아 있었구나.
          - 나는 불사조 다시. 식지 않은 재 속에서 깨어나는 새야.
          - 차갑게 식은 재에서는 아무것도 나지 않아. 누군가 곁에서 온기를 나눠 줘야 다시 불이 붙지.
          - 미르 할아버지께 내가 깨어났다고 전해 줄래?
      - set: phoenix:met
      - toast: 불사조 다시가 깨어났다 — 미르에게 알리자

  # ── 112단계: 구름 토끼 폴짝의 술래잡기 — 30초 안에 달아나는 토끼를 잡기(src/chase.ts, 7장 뒤) ──
  - id: cloudfield.catch:bunny
    on: catch:bunny
    once: true
    if:
      - tag:on
    do:
      - untimer: tag
      - clear: tag:on
      - emote: bunny
        clip: Dance
      - say: bunny
        lines:
          - 으앗, 잡혔다! 헥헥… 구름 목장에서 나를 잡은 건 네가 처음이야!
          - 나는 깡충 뛰는 건 빠른데 오래는 못 뛰어. 쉬는 틈을 노렸지? 똑똑한 개구나.
          - 술래잡기 상이야. 구름 사이에 떨어져 있던 조가비!
      - shells: 5
      - set: tag:won
      - toast: 폴짝과의 술래잡기에서 이겼다!
  - id: cloudfield.catch:bunny#2
    on: catch:bunny
    if:
      - tag:on
    do:
      - untimer: tag
      - clear: tag:on
      - say: bunny
        lines:
          - 또 잡혔네! 네 발은 구름보다 가볍구나.
  - id: cloudfield.timeout:tag
    on: timeout:tag
    if:
      - tag:on
    do:
      - clear: tag:on
      - say: bunny
        mark: "?"
        lines:
          - 메롱, 30초 지났다! 나 못 잡았지?
          - 힌트 하나 줄까? 나는 한참 뛰고 나면 꼭 쉬어야 해. 그리고 구석에 몰리면 옆으로 빠져나가니까 조심해!
  - id: cloudfield.talk:bunny#on
    on: talk:bunny
    if:
      - tag:on
    do:
      - say: bunny
        lines:
          - 잡아 봐라~ 시간이 가고 있어!
  - id: cloudfield.talk:bunny#won
    on: talk:bunny
    if:
      - tag:won
    do:
      - say: bunny
        lines:
          - 한 판 더 할래? 이번엔 안 잡힐 거야. 30초!
      - scatter: true
      - set: tag:on
      - timer: tag
        sec: 30
      - toast: 술래잡기 시작! 30초 안에 폴짝을 잡자 — 2 운동 모드로 달리면 빠르다
  - id: cloudfield.talk:bunny#bridge
    on: talk:bunny
    if:
      - ch7
      - "!crossed"
    do:
      - say: bunny
        lines:
          - 안녕! 나는 구름 토끼 폴짝. 소용돌이가 사라져서 맘껏 뛸 수 있게 됐어!
          - 다들 다리 앞에서 널 기다려. 건너갔다 돌아오면… 그때 나랑 술래잡기 하자!
  - id: cloudfield.talk:bunny
    on: talk:bunny
    do:
      - emote: bunny
        clip: Wave
      - say: bunny
        lines:
          - 안녕! 나는 구름 토끼 폴짝. 잿빛 소용돌이가 사라져서 드디어 구름 목장에서 맘껏 뛰어놀 수 있게 됐어!
          - 그런데 같이 놀 친구가 없어. 너, 술래 해 줄래? 30초 안에 나를 잡으면 네가 이기는 거야.
          - 준비… 시작! 깡충!
      - scatter: true
      - set: tag:on
      - timer: tag
        sec: 30
      - toast: 술래잡기 시작! 30초 안에 폴짝을 잡자 — 2 운동 모드로 달리면 빠르다
  # ── 121단계: 골키퍼 불도그 든든과 공 몰기 — 45초 안에 공을 밀어 세 골(src/soccer.ts, 7장 뒤) ──
  - id: cloudfield.talk:keeper#on
    on: talk:keeper
    if:
      - soccer:on
    do:
      - say: keeper
        lines:
          - 말 걸어도 소용없다! 공을 몰고 와 봐!
  - id: cloudfield.talk:keeper#won
    on: talk:keeper
    if:
      - soccer:won
    do:
      - say: keeper
        lines:
          - 한 판 더! 이번엔 한 골도 안 내준다. 45초, 시작!
      - set: soccer:on
      - timer: soccer
        sec: 45
  - id: cloudfield.talk:keeper#bridge
    on: talk:keeper
    if:
      - ch7
      - "!crossed"
    do:
      - say: keeper
        lines:
          - 나는 구름 목장 골키퍼 든든이다. 골대를 세우는 중이지.
          - 먼저 다리부터 다녀와라. 재가 기다리잖아. 시합은 돌아와서 하자!
  - id: cloudfield.talk:keeper
    on: talk:keeper
    if:
      - ch7
    do:
      - emote: keeper
        clip: Wave
      - say: keeper
        lines:
          - 어이, 다리를 건너 온 멍멍이! 나는 구름 목장 골키퍼 든든이다. 구름 들판에 골대를 세웠지.
          - 저기 하얀 공 보이지? 몸으로 밀면 굴러가. 달리면서 밀면 더 멀리 가고. 저 솟은 구름 바위에 맞으면 튕기니 조심해.
          - 45초 안에 내 골문에 세 골을 넣으면 네가 이긴다. 나는 공을 따라 옆으로 움직이니까, 내가 없는 쪽을 노려!
      - set: soccer:on
      - timer: soccer
        sec: 45
  - id: cloudfield.soccer:win
    on: soccer:win
    if:
      - soccer:on
      - "!soccer:won"
    do:
      - untimer: soccer
      - clear: soccer:on
      - emote: keeper
        clip: No
      - say: keeper
        lines:
          - 으윽, 세 골이나! 내가 이 구름 목장에서 처음 진 거다.
          - 좋은 발이야. 이건 골키퍼 장갑 살 돈으로 모아 둔 조가비인데… 네가 가져라!
      - shells: 5
      - set: soccer:won
      - toast: 골키퍼 든든에게 세 골을 넣었다!
  - id: cloudfield.soccer:win#2
    on: soccer:win
    if:
      - soccer:on
    do:
      - untimer: soccer
      - clear: soccer:on
      - emote: keeper
        clip: ThumbsUp
      - say: keeper
        lines:
          - 또 세 골! 내일부터 몸을 더 날려야겠다.
  - id: cloudfield.timeout:soccer
    on: timeout:soccer
    if:
      - soccer:on
    do:
      - clear: soccer:on
      - emote: keeper
        clip: Dance
      - say: keeper
        lines:
          - 삐익! 시간 끝! 든든 골키퍼가 지켜 냈다!
          - 공을 내 앞으로만 몰지 마. 내가 따라오기 전에 반대쪽으로 꺾어서 밀어 봐. 다시 하려면 말 걸어!
  - id: cloudfield.stars:done
    on: stars:done
    once: true
    do:
      - clear: stars:on
      - emote: jae7
        clip: Dance
      - say: jae7
        lines:
          - 와… 이게 집이구나. 네모난 벽에, 뾰족한 지붕에, 가운데 엇갈린 들보까지.
          - 나도 언젠가 이런 데 들어가 볼 수 있을까. …고마워, 보리. 이건 내가 구름 속에서 주운 거야.
      - shells: 5
      - set: stars:won
      - toast: 재의 별자리 — '집'을 한 번에 이었다!
  - id: cloudfield.stars:done#2
    on: stars:done
    do:
      - clear: stars:on
      - emote: jae7
        clip: ThumbsUp
      - say: jae7
        lines:
          - 또 한 번에! 이제 눈 감고도 그리겠다.
  - id: cloudfield.land:win
    on: land:win
    once: true
    do:
      - clear: land:on
      - emote: mongsil
        clip: Dance
      - say: mongsil
        lines:
          - 졌다! 들판이 온통 금빛이야. 꼭 해 뜨는 구름 같아.
          - 이건 목장을 지키며 모아 둔 조가비야. 이긴 사람이 갖는 거지!
      - shells: 5
      - set: land:won
      - toast: 몽실과의 구름 땅따먹기에서 이겼다!
  - id: cloudfield.land:win#2
    on: land:win
    do:
      - clear: land:on
      - say: mongsil
        lines:
          - 또 졌어! 다음엔 꼭 이길 거야!
  - id: cloudfield.seat:win
    on: seat:win
    once: true
    do:
      - clear: seat:on
      - emote: dragon
        clip: Dance
      - say: dragon
        lines:
          - 천둥보다 빠른 개로구나. 허허허! 천 년을 살았어도 이리 즐거운 구경은 처음이다.
          - 여의주 빛을 조금 더 나눠 주마. 친구들과 나눠 가지거라.
      - shells: 5
      - set: seat:won
      - toast: 오래된 용 미르의 천둥 방석 뺏기에서 끝까지 남았다!
  - id: cloudfield.seat:win#2
    on: seat:win
    do:
      - clear: seat:on
      - say: dragon
        lines:
          - 또 남았구나! 폴짝이 다음엔 꼭 이기겠다며 귀를 세우는구나.
  - id: cloudfield.hop:win
    on: hop:win
    once: true
    do:
      - clear: hop:on
      - emote: crane
        clip: Dance
      - say: crane
        lines:
          - "세 판 모두 하늘까지 왔구나. 한 발로 서는 일이라면 두루미가 으뜸인 줄 알았더니."
          - "다리 발치에서 주운 조가비다. 건너는 이들이 흘리고 간 것이지. 받아 두거라."
      - shells: 5
      - set: hop:won
      - toast: 두루미 하늬의 외발 사방치기에서 세 판 모두 하늘까지 갔다!
  - id: cloudfield.hop:win#2
    on: hop:win
    do:
      - clear: hop:on
      - say: crane
        lines:
          - "또 하늘까지 왔구나. 다리를 건너는 걸음도 그리 가벼우면 좋겠다."
`,br=`# 바람 협곡(desert) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 83
scene: desert
rules:
  - id: desert.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 뜨거운 바람이 분다. 모래 언덕 너머에 오아시스가 반짝인다.
          - 서쪽은 붉은 바위 협곡이다. 그 안에서 모래바람이 휘몰아친다.
  # ── 177단계: 사자굴을 막은 모래바위 — 짖으면 금 간 바위가 메아리로 답한다(src/trials.ts) ──
  - id: desert.trial:done
    on: trial:done
    do:
      - set: tr:echo
      - say: me
        lines:
          - 와르르… 사자굴을 막던 모래바위가 무너졌다.
          - (눈앞이 안 보여도, 부르면 어디선가 대답이 온다.)
      - toast: 사자굴로 가는 길이 열렸다
  - id: desert.defeat:lion1
    on: defeat:lion1
    if: &a1
      - freed:lion1
      - freed:lion2
      - freed:lion3
    do:
      - toast: 사자굴이 조용해졌다 — 오아시스의 라함에게 돌아가자
  - id: desert.defeat:lion2
    on: defeat:lion2
    if: *a1
    do:
      - toast: 사자굴이 조용해졌다 — 오아시스의 라함에게 돌아가자
  - id: desert.defeat:lion3
    on: defeat:lion3
    if: *a1
    do:
      - toast: 사자굴이 조용해졌다 — 오아시스의 라함에게 돌아가자
  - id: desert.talk:sand
    on: talk:sand
    if:
      - ch2
      - "!has:sniff"
    do:
      - say: sand
        mark: "♥"
        lines:
          - 보리! 라함님한테 들었어. 고마워!
          - 답례로 사막여우의 비밀을 알려 줄게. 사막에선 눈보다 코가 지도야.
          - 숨을 짧게 세 번, 킁킁킁. 그리고 바람 속에서 제일 진한 냄새 하나만 붙잡아.
          - 숨겨진 조가비든 떨어진 물건이든, 냄새가 길을 그려 줄 거야.
      - emote: sand
        clip: Yes
      - set: has:sniff
      - toast: '냄새 맡기를 배웠다! — G (터치: "냄새" 버튼 · 게임패드: LT)'
  # ── 134단계: 모래의 보물찾기 — 발밑 고리 빛깔(따뜻해 · 차가워)을 보며 가만히 서서 파기(src/dune.ts, 2장 뒤) ──
  - id: desert.talk:sand#duneon
    on: talk:sand
    if:
      - dune:on
    do:
      - say: sand
        lines:
          - 내가 귀로 다 듣고 있어! 발밑 고리가 빨개지면 "뜨거워" — 거기서 가만히 서 있으면 파져.
  - id: desert.talk:sand#dunewon
    on: talk:sand
    if:
      - dune:won
      - dune:ask
    do:
      - emote: sand
        clip: Wave
      - say: sand
        lines:
          - 또 할래? 이번엔 더 깊이 묻어 둘게. 히히.
      - set: dune:on
  - id: desert.talk:sand#dune
    on: talk:sand
    if:
      - dune:ask
    do:
      - emote: sand
        clip: Yes
      - say: sand
        lines:
          - 좋아! 오아시스 남쪽 모래밭에 보물 셋을 몰래 묻어 둘게. 냄새는 안 돼 — 모래 속은 코로도 못 맡거든.
          - 대신 내가 큰 귀로 네 발소리를 듣고 알려 줄게. 멀면 "차가워", 가까우면 "따뜻해", 바로 위면 "뜨거워!" — 네 발밑 고리 빛깔도 바뀌어.
          - 가만히 1초 서 있으면 그 자리를 파. 헛파기가 여섯 번이면 내가 보물을 다시 묻을 거야. 셋 다 찾아 봐!
      - set: dune:on
  - id: desert.talk:sand#2
    on: talk:sand
    if:
      - ch2
    do:
      - say: sand
        lines:
          - 라함님이 요즘 웃으셔! 사자들이 다 돌아왔거든.
          - 왕이 "고맙다"고 하는 거, 나 처음 들었어. 히히.
          - 심심하면 나랑 모래 보물찾기 할래? (한 번 더 말 걸기)
      - set: dune:ask
  - id: desert.talk:sand#3
    on: talk:sand
    if:
      - c2path
    do:
      - say: sand
        lines:
          - 불빛만 따라가! 막다른 길로 들어서면 바람이 널 도로 밀어낼 거야.
  - id: desert.talk:sand#4
    on: talk:sand
    if:
      - c2raham
    do:
      - say: sand
        lines:
          - 거봐, 라함님은 도움을 안 받는다니까.
          - 그래도… 사자굴에 갇힌 건 라함님이 아끼던 무리야. 라함님 혼자서는 협곡 바람을 못 뚫어.
          - 협곡 어귀에서 망보는 미어캣 톡이 길을 알아. 톡에게 가 봐.
  - id: desert.talk:sand#5
    on: talk:sand
    do:
      - emote: sand
        clip: Wave
      - say: sand
        lines:
          - 어서 와, 개 친구! 나는 사막여우 모래야. 귀가 커서 바람 소리도 다 들려.
          - 여기는 바람 협곡. 사자 왕 라함님이 다스리는 곳이지.
          - 서쪽 협곡 끝 사자굴에서 라함님 무리가 잿빛에 물들었어.
          - 그런데 라함님은… 아무 도움도 받지 않겠대. 왕은 남에게 고개 숙이지 않는다나.
          - 오아시스 옆 바위 왕좌에 계셔. 말이라도 걸어 봐.
      - set: c2q
  # 104단계: 다람의 멀리 가는 편지(far:bag)
  - id: desert.talk:raham#far
    on: talk:raham
    if:
      - far:bag
      - "!far:raham"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 편지를 건넸다. 정원의 막내 햄스터 콩이 보낸 그림 편지다)
      - say: raham
        lines:
          - 막내 햄스터 콩이… 내 갈기를 해님처럼 그렸구나.
          - 왕관보다 이 그림이 낫군. 바위 왕좌 곁에 걸어 두겠다.
      - set: far:raham
      - toast: 라함에게 콩의 그림 편지를 전했다
  - id: desert.talk:raham
    on: talk:raham
    if:
      - ch2
    do:
      - say: raham
        mark: "…"
        lines:
          - …부탁하는 것도 용기더구나. 늦게 배웠다.
          - 오늘도 내 무리는 오아시스에서 물을 마신다. 네 덕이다, 보리.
  - id: desert.talk:raham#2
    on: talk:raham
    if: *a1
    do:
      - say: raham
        mark: "…"
        lines:
          - …돌아왔구나. 내 무리가.
      - emote: raham
        clip: No
      - say: raham
        lines:
          - 나는 왕이니까 혼자 지켜야 한다고 믿었다. 도움을 청하는 건 약한 자나 하는 일이라고.
          - 그 자존심 때문에 저 아이들을 협곡에 오래 두었다. 바람이 무서웠던 게 아니다. 고개 숙이는 게 무서웠던 거다.
          - 개야, 고맙다. …아니, 보리. 고맙다.
      - emote: raham
        clip: Yes
      - say: raham
        lines:
          - 이건 사자굴 깊은 곳에서 대대로 지켜 온 주황 빛 조각이다.
          - 하늘에 놓아다오. 이제 나도… 누군가에게 부탁할 줄 아는 왕이 되겠다.
          - …모래 녀석이 너에게 할 말이 있다더군. 그 녀석 코는 사막에서 제일이다.
      - set: ch2
      - cut: ch2
      - toast: ★ 2장 「자존심」 완료! — 라함이 처음으로 고맙다고 말했다
      - shells: 8
  - id: desert.talk:raham#3
    on: talk:raham
    if:
      - c2path
    do:
      - say: raham
        mark: "…"
        lines:
          - …협곡에 들어가려는 걸 안다. 쓸데없는 짓이다.
          - ……
          - …바람이 거세다. 불빛에서 눈을 떼지 마라.
  - id: desert.talk:raham#4
    on: talk:raham
    do:
      - say: raham
        mark: "!"
        lines:
          - 멈춰라. 너는 누구냐. …개로군.
          - 내 무리의 일은 내가 해결한다. 사자의 왕은 누구에게도 고개 숙이지 않는다.
          - 돌아가라.
      - set: c2raham
      - set: c2q
  # ── 113단계: 미어캣 톡의 동생 셋 — 2장 뒤, 흩어진 아기 미어캣을 하나씩 데려와 톡 곁에(tow) ──
  # ── 126단계: 무궁화 꽃이 피었습니다 — 망보는 미어캣 톡이 술래(src/mugung.ts, 아기 미어캣 셋을 찾아 준 뒤) ──
  - id: desert.talk:tok#mugwon
    on: talk:tok
    if:
      - mug:won
      - mug:ask
      - "!mug:on"
    do:
      - say: tok
        lines:
          - 한 판 더? 이번엔 더 빨리 돌아볼 거야. 삐익!
      - set: mug:on
  - id: desert.talk:tok#mug
    on: talk:tok
    if:
      - mug:ask
      - "!mug:on"
    do:
      - emote: tok
        clip: Wave
      - say: tok
        lines:
          - 좋아! 나는 북쪽 모래밭 동쪽 끝에 설게. 너는 서쪽 흰 줄에서 출발이야.
          - 내가 돌아서서 "무궁화 꽃이 피었습니다~" 하는 동안만 다가올 수 있어. 다 외면 휙 돌아볼 거야.
          - 그때 꼼지락하면 들킨 거야 — 출발선으로! 나를 건드리면 네가 이겨. 망보는 눈은 못 속인다, 삐익!
      - set: mug:on
  - id: desert.talk:tok#kitdone
    on: talk:tok
    if:
      - kit:done
    do:
      - say: tok
        lines:
          - 콩, 팥, 깨 — 셋 다 굴 앞에 있어. 이제 내가 망볼 때 동생들도 같이 서서 하늘을 봐. 삐익!
          - …있잖아, 동생들이 '무궁화 꽃이 피었습니다'를 하재. 망보기 대장인 내가 술래! 할래? (한 번 더 말 걸기)
      - set: mug:ask
  - id: desert.talk:tok#kitask
    on: talk:tok
    if:
      - kit:ask
    do:
      - say: tok
        lines:
          - 콩은 서쪽 골목, 팥은 남동쪽 끝, 깨는 북쪽 모래밭 쪽이었어. 말을 걸면 따라올 거야.
          - 한 번에 하나씩 부탁해. 둘이 같이 가면 서로 장난치느라 길을 잃거든!
  - id: desert.talk:tok#kit
    on: talk:tok
    if:
      - ch2
      - "!kit:ask"
    do:
      - emote: tok
        clip: Wave
      - say: tok
        lines:
          - 삐익! 개 친구, 큰일이야. 모래바람이 그치니까 내 동생 셋이 신나서 굴 밖으로 흩어져 버렸어.
          - 나는 망보는 미어캣이라 여기를 떠날 수가 없어. 하늘에서 매가 올지도 모르거든.
          - 콩은 서쪽 골목, 팥은 남동쪽 끝, 깨는 북쪽 모래밭 쪽이야. 하나씩 데려와 줄래?
      - set: kit:ask
      - toast: 아기 미어캣 셋을 하나씩 톡에게 데려가자
  - id: desert.talk:tok
    on: talk:tok
    if:
      - ch2
    do:
      - say: tok
        lines:
          - 모래바람이 그쳤어! 이제 협곡도 훤해. 삐익!
  - id: desert.talk:tok#2
    on: talk:tok
    if:
      - c2path
    do:
      - say: tok
        lines:
          - 불빛, 불빛만! 꺾이는 곳마다 내가 횃불을 꽂아 뒀어.
  - id: desert.talk:tok#3
    on: talk:tok
    if:
      - c2q
    do:
      - say: tok
        lines:
          - 사자굴에 가려고? 협곡은 모래바람이 불어서 한 치 앞도 안 보여.
          - 꺾이는 곳마다 우리 미어캣들이 횃불을 꽂아 뒀어. 불빛만 따라가.
          - 다른 길로 들어서면 바람이 널 도로 밀어낼 거야. 조심해, 개 친구!
      - set: c2path
      - toast: 협곡 길을 알았다 — 횃불을 따라가자
  - id: desert.talk:tok#4
    on: talk:tok
    do:
      - say: tok
        lines:
          - 삐익! 망보는 중이야. 낯선 개다, 낯선 개!
          - …모래한테 먼저 인사했어? 저기 오아시스 쪽에 있어.
  # 63단계: 틱은 사막 잡화 가게도 한다
  - id: desert.talk:tik#2
    on: talk:tik
    if:
      - "met:tik"
    do:
      - say: tik
        lines:
          - "어서 와! 오늘도 모래바람 냄새가 좋아."
      - shop: sand
  - id: desert.talk:tik
    on: talk:tik
    do:
      - say: tik
        lines:
          - 여기 위에서 보면 협곡이 꼭 미로 같아.
          - 서쪽 끝이 사자굴이야. 막다른 길이 세 군데나 있어!
          - "참, 나 장사도 해. 모래 안경이랑 사막 부적 — 조가비만 있으면!"
      - set: met:tik
      - shop: sand
  - id: desert.enter:mouth
    on: enter:mouth
    if:
      - "!c2path"
      - "!ch2"
    do:
      - say: me
        lines:
          - 모래바람이 너무 거세 한 발짝도 나아갈 수 없다.
          - (길을 아는 누군가가 필요하다.)
      - go: desert
        at:
          - 14.5
          - 15.5
        heading: 1.5707963267948966
  - id: desert.enter:lostA
    on: enter:lostA
    if:
      - "!ch2"
    do:
      - toast: 모래바람에 길을 잃었다… 정신을 차려 보니 협곡 어귀다. 횃불을 따라가자
      - go: desert
        at: &a2
          - 11.5
          - 15.5
        heading: -1.5707963267948966
  - id: desert.enter:lostB
    on: enter:lostB
    if:
      - "!ch2"
    do:
      - toast: 모래바람에 길을 잃었다… 정신을 차려 보니 협곡 어귀다. 횃불을 따라가자
      - go: desert
        at: *a2
        heading: -1.5707963267948966
  - id: desert.enter:lostC
    on: enter:lostC
    if:
      - "!ch2"
    do:
      - toast: 모래바람에 길을 잃었다… 정신을 차려 보니 협곡 어귀다. 횃불을 따라가자
      - go: desert
        at: *a2
        heading: -1.5707963267948966
  - id: desert.enter:den
    on: enter:den
    once: true
    do:
      - say: me
        lines:
          - 바람이 잦아든다. 바위굴 앞에 회색 사자 셋이 웅크리고 있다.
          - (짖어서 잿빛을 털어내자.)
  # 73단계: 낙타 할아버지 사구 — 모래 언덕에서 잃은 방울 찾기
  # ── 118단계: 대추야자 받기 — 사구가 나무를 흔들면 열 개가 떨어진다, 그림자 밑에서 일곱 개 받기(src/catch.ts, 방울을 찾아 준 뒤) ──
  - id: desert.talk:camel#dateon
    on: talk:camel
    if:
      - date:on
    do:
      - say: camel
        lines:
          - "허허, 나를 볼 때가 아니란다. 그림자를 보렴, 그림자를!"
  - id: desert.talk:camel#datewon
    on: talk:camel
    if:
      - date:won
    do:
      - say: camel
        lines:
          - "또 받아 보겠니? 이 늙은 목이 아직 쓸 만하단다. 자, 흔든다!"
      - set: date:on
  - id: desert.talk:camel#date
    on: talk:camel
    if:
      - date:ask
    do:
      - emote: camel
        clip: Yes
      - say: camel
        lines:
          - "좋아, 좋아. 내가 이 긴 목으로 나무를 흔들면 대추야자가 하나씩 떨어진단다. 열 개쯤 되겠지."
          - "떨어질 자리엔 그림자가 먼저 생겨. 그림자가 커지고 짙어지면 곧 떨어진다는 뜻이지 — 그 밑으로 달려가 받으렴."
          - "모래에 떨어지면 못 먹는단다. 일곱 개만 받아도 오늘 저녁은 잔치야!"
      - set: date:on
  - id: desert.date:win
    on: date:win
    if:
      - date:on
      - "!date:won"
    do:
      - clear: date:on
      - emote: camel
        clip: Dance
      - say: camel
        lines:
          - "허허허! 하나도 안 흘리다시피 했구나. 꼬마 개의 코만 좋은 줄 알았더니 발도 빠르구나."
          - "이건 대추야자 판 값으로 모아 둔 조가비란다. 받아 두렴."
      - shells: 5
      - set: date:won
      - toast: 사구의 대추야자를 받아 냈다!
  - id: desert.date:win#2
    on: date:win
    if:
      - date:on
    do:
      - clear: date:on
      - emote: camel
        clip: Yes
      - say: camel
        lines:
          - "또 잔치로구나! 미어캣들한테도 좀 나눠 줘야겠다."
  - id: desert.date:lose
    on: date:lose
    if:
      - date:on
    do:
      - clear: date:on
      - say: camel
        lines:
          - "아이고, 모래 맛 대추야자가 많구나. 괜찮다, 나무엔 아직 많이 달려 있단다."
          - "열매를 쫓지 말고 그림자를 보렴. 다음 그림자도 미리 봐 두고. 다시 하려면 말을 걸려무나."
  - id: desert.talk:camel
    on: talk:camel
    if:
      - "camel:done"
    do:
      - say: camel
        lines:
          - "딸랑, 딸랑… 이 소리가 있어야 모래바람 속에서도 길을 잃지 않는단다."
          - "언덕에 올라가 보렴. 사막 끝까지 보이지. 바람이 좋은 날엔 저 무지개 다리도 보인단다."
          - "참, 저 대추야자가 딱 익었구나. 내가 목으로 흔들 테니 떨어지는 걸 받아 줄 수 있겠니? 받아 주겠다면 한 번 더 말을 걸려무나."
      - set: date:ask
  - id: desert.talk:camel#2
    on: talk:camel
    if:
      - "has:bell"
    do:
      - emote: camel
        clip: Yes
      - say: camel
        mark: "!"
        lines:
          - "오오, 내 방울! 그 소리야, 그 소리!"
          - "고맙다, 꼬마 개야. 이 늙은 낙타의 길동무를 찾아 주었구나. 자, 오아시스 장사로 모은 조가비란다."
      - clear: has:bell
      - set: camel:done
      - toast: 낙타 할아버지에게 방울을 돌려주었다
      - shells: 10
  - id: desert.talk:camel#3
    on: talk:camel
    if:
      - "camel:q"
    do:
      - say: camel
        lines:
          - "방울은 남동쪽 모래 언덕 어딘가에 떨어졌을 게다. 가장 높은 언덕 위였던 것 같은데…"
          - "소리는 바람에 묻혀도 냄새는 남는 법이지. 코를 써 보렴(G)."
  - id: desert.talk:camel#4
    on: talk:camel
    do:
      - emote: camel
        clip: Wave
      - say: camel
        lines:
          - "허허, 여기까지 오는 손님은 오랜만이구나. 나는 사구, 사막을 건너는 늙은 낙타란다."
          - "어제 모래바람에 목에 걸었던 방울을 잃어버렸어. 그 소리가 없으니 길동무를 잃은 것 같구나."
          - "저 남동쪽 모래 언덕 어딘가에 있을 게다. 찾아 주겠니?"
      - set: camel:q
      - spawn: bell
        at: [18.5, 19.5]
  - id: desert.pickup:bell
    on: pickup:bell
    do:
      - set: has:bell
      - toast: 낙타 방울을 찾았다 — 딸랑
  # 103단계: 사막 달리기꾼 살루키 바람발 — 오아시스 남쪽에서 북동쪽 끝 바위(goal)까지 5초 안에(race:on · 초시계 race)
  - id: desert.enter:goal
    on: enter:goal
    once: true
    if:
      - race:on
    do:
      - untimer: race
      - emote: saluki_g
        clip: ThumbsUp
      - say: saluki
        lines:
          - 헥, 헥… 내 그림자를 밟을 뻔했어! 이 사막에서 나랑 나란히 달린 건 네가 처음이야.
          - 우리 살루키는 코 대신 눈으로 달려. 멀리 보고, 곧게 뛰지. 너는 코로 달리는 개인데도 곧게 왔구나.
          - 이건 달리기 상이야. 모래 언덕 너머에서 주운 조가비!
      - clear: race:on
      - set: race:won
      - shells: 5
      - toast: 바람발과의 달리기에서 이겼다!
  - id: desert.enter:goal#2
    on: enter:goal
    if:
      - race:on
    do:
      - untimer: race
      - say: saluki
        lines:
          - 또 해냈네! 오늘 바람이 네 편이야.
      - clear: race:on
  - id: desert.timeout:race
    on: timeout:race
    if:
      - race:on
    do:
      - clear: race:on
      - say: saluki
        lines:
          - 헥헥, 늦었어! 바람은 기다려 주지 않아. 운동 모드(2)로 곧게 달려 봐.
          - 다시 해 보고 싶으면 오아시스 남쪽으로 와. 출발점에서 기다릴게.
  - id: desert.talk:saluki_g
    on: talk:saluki_g
    do:
      - say: saluki_g
        lines:
          - 벌써 와 있지? 여기까지 와 봐! 시간이 가고 있어!
  - id: desert.talk:saluki
    on: talk:saluki
    if:
      - race:won
    do:
      - say: saluki
        lines:
          - 한 판 더? 좋아! 이번에도 북동쪽 끝 바위까지 5초야.
      - set: race:on
      - timer: race
        sec: 5
      - toast: 출발! 5초 안에 북동쪽 끝 바위까지
  - id: desert.talk:saluki#2
    on: talk:saluki
    do:
      - emote: saluki
        clip: Wave
      - say: saluki
        lines:
          - 안녕! 나는 살루키 바람발. 사막에서 제일 빠른 개 — 라고 다들 그러더라.
          - 그런데 잿빛 모래바람 뒤로는 같이 달려 줄 친구가 없어. 혼자 달리면 바람만 이기거든.
          - 나랑 한 판 할래? 여기서 북동쪽 끝 바위까지, 5초! 운동 모드(2)로 곧게 달리면 돼. 출발!
      - set: race:on
      - timer: race
        sec: 5
      - toast: 출발! 5초 안에 북동쪽 끝 바위까지

  # ── 113단계: 아기 미어캣 셋(콩 · 팥 · 깨) ──
  - id: desert.talk:mk1#home
    on: talk:mk1
    if:
      - mk1:home
    do:
      - say: mk1
        lines:
          - 형이 그러는데, 하늘에 그림자가 지나가면 무조건 굴로 쏙! 이래. 나도 이제 망볼 줄 알아!
  - id: desert.talk:mk1#f
    on: talk:mk1
    if:
      - mk1:f
    do:
      - say: mk1
        mark: "?"
        lines:
          - 졸졸 따라갈게! 톡 형한테 가는 거지?
  - id: desert.talk:mk1#busy
    on: talk:mk1
    if:
      - mk:carry
    do:
      - say: mk1
        lines:
          - 지금 다른 애 데려가는 중이지? 걔 먼저! 나는 여기서 모래 구멍 파고 있을게.
  - id: desert.talk:mk1#go
    on: talk:mk1
    if:
      - kit:ask
    do:
      - say: mk1
        lines:
          - 톡 형이 찾는다고? 히잉, 조금만 더 놀고 싶었는데… 알았어, 따라갈게!
      - set: mk1:f
      - set: mk:carry
      - toast: 아기 미어캣 콩이 따라온다 — 톡에게 데려가자
  - id: desert.talk:mk1
    on: talk:mk1
    do:
      - say: mk1
        lines:
          - 삐! 엄마가 모르는 개는 따라가지 말랬어. 톡 형이 오라고 하면 갈 거야!
  - id: desert.tow:mk1#3
    on: tow:mk1
    if:
      - kitc2
    do:
      - clear: mk1:f
      - clear: mk:carry
      - set: mk1:home
      - set: kitc3
      - set: kit:done
      - emote: tok
        clip: Dance
      - say: tok
        lines:
          - 셋 다 왔다! 콩, 팥, 깨, 한 줄로 서! …삐익, 하나도 안 빠졌어.
          - 고마워, 개 친구. 네 코랑 다리가 아니었으면 해 지기 전에 못 찾았을 거야.
          - 이건 미어캣 굴 깊은 곳에 모아 둔 조가비야. 망보는 미어캣의 보물!
      - shells: 5
      - toast: 아기 미어캣 셋을 모두 톡에게 데려다주었다!
  - id: desert.tow:mk1#2
    on: tow:mk1
    if:
      - kitc1
    do:
      - clear: mk1:f
      - clear: mk:carry
      - set: mk1:home
      - set: kitc2
      - toast: 아기 미어캣 2/3 — 하나 남았다
  - id: desert.tow:mk1
    on: tow:mk1
    do:
      - clear: mk1:f
      - clear: mk:carry
      - set: mk1:home
      - set: kitc1
      - toast: 아기 미어캣 1/3
  - id: desert.talk:mk2#home
    on: talk:mk2
    if:
      - mk2:home
    do:
      - say: mk2
        lines:
          - 형이 그러는데, 하늘에 그림자가 지나가면 무조건 굴로 쏙! 이래. 나도 이제 망볼 줄 알아!
  - id: desert.talk:mk2#f
    on: talk:mk2
    if:
      - mk2:f
    do:
      - say: mk2
        mark: "?"
        lines:
          - 졸졸 따라갈게! 톡 형한테 가는 거지?
  - id: desert.talk:mk2#busy
    on: talk:mk2
    if:
      - mk:carry
    do:
      - say: mk2
        lines:
          - 지금 다른 애 데려가는 중이지? 걔 먼저! 나는 여기서 모래 구멍 파고 있을게.
  - id: desert.talk:mk2#go
    on: talk:mk2
    if:
      - kit:ask
    do:
      - say: mk2
        lines:
          - 톡 형이 찾는다고? 히잉, 조금만 더 놀고 싶었는데… 알았어, 따라갈게!
      - set: mk2:f
      - set: mk:carry
      - toast: 아기 미어캣 팥이 따라온다 — 톡에게 데려가자
  - id: desert.talk:mk2
    on: talk:mk2
    do:
      - say: mk2
        lines:
          - 삐! 엄마가 모르는 개는 따라가지 말랬어. 톡 형이 오라고 하면 갈 거야!
  - id: desert.tow:mk2#3
    on: tow:mk2
    if:
      - kitc2
    do:
      - clear: mk2:f
      - clear: mk:carry
      - set: mk2:home
      - set: kitc3
      - set: kit:done
      - emote: tok
        clip: Dance
      - say: tok
        lines:
          - 셋 다 왔다! 콩, 팥, 깨, 한 줄로 서! …삐익, 하나도 안 빠졌어.
          - 고마워, 개 친구. 네 코랑 다리가 아니었으면 해 지기 전에 못 찾았을 거야.
          - 이건 미어캣 굴 깊은 곳에 모아 둔 조가비야. 망보는 미어캣의 보물!
      - shells: 5
      - toast: 아기 미어캣 셋을 모두 톡에게 데려다주었다!
  - id: desert.tow:mk2#2
    on: tow:mk2
    if:
      - kitc1
    do:
      - clear: mk2:f
      - clear: mk:carry
      - set: mk2:home
      - set: kitc2
      - toast: 아기 미어캣 2/3 — 하나 남았다
  - id: desert.tow:mk2
    on: tow:mk2
    do:
      - clear: mk2:f
      - clear: mk:carry
      - set: mk2:home
      - set: kitc1
      - toast: 아기 미어캣 1/3
  - id: desert.talk:mk3#home
    on: talk:mk3
    if:
      - mk3:home
    do:
      - say: mk3
        lines:
          - 형이 그러는데, 하늘에 그림자가 지나가면 무조건 굴로 쏙! 이래. 나도 이제 망볼 줄 알아!
  - id: desert.talk:mk3#f
    on: talk:mk3
    if:
      - mk3:f
    do:
      - say: mk3
        mark: "?"
        lines:
          - 졸졸 따라갈게! 톡 형한테 가는 거지?
  - id: desert.talk:mk3#busy
    on: talk:mk3
    if:
      - mk:carry
    do:
      - say: mk3
        lines:
          - 지금 다른 애 데려가는 중이지? 걔 먼저! 나는 여기서 모래 구멍 파고 있을게.
  - id: desert.talk:mk3#go
    on: talk:mk3
    if:
      - kit:ask
    do:
      - say: mk3
        lines:
          - 톡 형이 찾는다고? 히잉, 조금만 더 놀고 싶었는데… 알았어, 따라갈게!
      - set: mk3:f
      - set: mk:carry
      - toast: 아기 미어캣 깨이 따라온다 — 톡에게 데려가자
  - id: desert.talk:mk3
    on: talk:mk3
    do:
      - say: mk3
        lines:
          - 삐! 엄마가 모르는 개는 따라가지 말랬어. 톡 형이 오라고 하면 갈 거야!
  - id: desert.tow:mk3#3
    on: tow:mk3
    if:
      - kitc2
    do:
      - clear: mk3:f
      - clear: mk:carry
      - set: mk3:home
      - set: kitc3
      - set: kit:done
      - emote: tok
        clip: Dance
      - say: tok
        lines:
          - 셋 다 왔다! 콩, 팥, 깨, 한 줄로 서! …삐익, 하나도 안 빠졌어.
          - 고마워, 개 친구. 네 코랑 다리가 아니었으면 해 지기 전에 못 찾았을 거야.
          - 이건 미어캣 굴 깊은 곳에 모아 둔 조가비야. 망보는 미어캣의 보물!
      - shells: 5
      - toast: 아기 미어캣 셋을 모두 톡에게 데려다주었다!
  - id: desert.tow:mk3#2
    on: tow:mk3
    if:
      - kitc1
    do:
      - clear: mk3:f
      - clear: mk:carry
      - set: mk3:home
      - set: kitc2
      - toast: 아기 미어캣 2/3 — 하나 남았다
  - id: desert.tow:mk3
    on: tow:mk3
    do:
      - clear: mk3:f
      - clear: mk:carry
      - set: mk3:home
      - set: kitc1
      - toast: 아기 미어캣 1/3
  - id: desert.mug:win
    on: mug:win
    once: true
    do:
      - clear: mug:on
      - emote: tok
        clip: Dance
      - say: tok
        lines:
          - 으악, 잡혔다! 내가 돌아볼 때마다 돌멩이처럼 딱 서 있더라. 망보기 대장도 깜빡 속았어!
          - 이건 망보다가 모래 속에서 찾은 반짝이 조가비야. 술래를 이긴 개 친구한테 줄게. 삐익!
      - shells: 5
      - set: mug:won
      - toast: 무궁화 꽃이 피었습니다 — 술래 톡을 잡았다!
  - id: desert.mug:win#2
    on: mug:win
    do:
      - clear: mug:on
      - emote: tok
        clip: ThumbsUp
      - say: tok
        lines:
          - 또 잡혔어! 너 정말 돌멩이 흉내 잘 낸다.
  - id: desert.dune:win
    on: dune:win
    once: true
    do:
      - clear: dune:on
      - emote: sand
        clip: Dance
      - say: sand
        lines:
          - 셋 다 찾았어! 너 발바닥으로 땅 듣는 법을 금방 배웠구나.
          - 보물은 사실 내가 모아 둔 조가비야. 이건 진짜로 줄게!
      - shells: 5
      - set: dune:won
      - toast: 모래의 보물 셋을 모두 찾았다!
  - id: desert.dune:win#2
    on: dune:win
    do:
      - clear: dune:on
      - say: sand
        lines:
          - 또 다 찾았네! 이젠 내 귀보다 네 발이 더 밝은걸.
`,xr=`# 꿈 — 보리가 살던 집(dream) 장면 규칙 — 77단계
version: 89
scene: dream
rules:
  # 78단계: 이야기가 나아갈수록 꿈이 달라진다(둘째 꿈 — 4장 뒤, 셋째 꿈 — 다리를 건넌 뒤)
  - id: dream.arrive#3
    on: arrive
    if:
      - "crossed"
    do:
      - say: me
        lines:
          - "(우리 집이다. 창가에 내 방석이 깨끗하게 빨려 놓여 있다. 햇볕 냄새가 난다.)"
  - id: dream.arrive#2
    on: arrive
    if:
      - "dream1"
      - "ch4"
      - "!dream2"
    do:
      - say: me
        lines:
          - "(또 왔다, 우리 집. 탁자 위에 사진첩이 펼쳐져 있다. 사진 속에 내가 있다.)"
  - id: dream.arrive#4
    on: arrive
    if:
      - "dream1"
    do:
      - say: me
        lines:
          - "(또 왔다, 우리 집. 오늘도 다들 여기 있다.)"
  - id: dream.arrive
    on: arrive
    do:
      - say: me
        lines:
          - "(여기는… 우리 집이다. 거실 냄새, 소파, 창가의 내 방석.)"
          - "(가족이 있다. 그런데 엄마도 아빠도 나를 보지 못하는 것 같다.)"
  # 108단계: 보리의 발도장 편지가 꿈속 집에 닿았다
  - id: dream.talk:mom#reply
    on: talk:mom
    once: true
    if:
      - dream3
      - rep:sent
    do:
      - say: mom
        lines:
          - 여보, 이것 좀 봐. 오늘 아침 우편함에 이상한 편지가 있었어. 글씨는 하나도 없고… 발도장 하나.
          - 그런데 이상하지. 읽은 것 같아. 다 알아들은 것 같아.
      - say: dad
        mark: "…"
        lines:
          - …벤치에 가 봐야겠다. 오늘 저녁 산책은 조금 길게.
      - say: me
        lines:
          - (엄마가 편지를 가슴에 대고 창가 방석 쪽을 보며 웃었다.)
      - toast: 발도장 편지가 가족에게 닿았다
  - id: dream.talk:mom#bowl
    on: talk:mom
    once: true
    if:
      - dreamset:bowl
    do:
      - say: mom
        lines:
          - "밥그릇이 나와 있네. 씻어서 넣어 뒀었는데… 물도 담겨 있고."
          - "치우지 말아야겠다. 여기 있으니까 꼭 금방 올 것 같아서."
      - say: me
        lines:
          - "(물그릇에 코를 대 보았다. 집 냄새가 났다.)"
  - id: dream.talk:mom#3
    on: talk:mom
    if:
      - "crossed"
    do:
      - say: mom
        lines:
          - "보리 방석, 깨끗이 빨아서 창가에 뒀어. 보리가 좋아하던 자리잖아."
          - "이상하지, 요즘은 그 자리를 보면 웃음이 나."
  - id: dream.talk:mom#2
    on: talk:mom
    if:
      - "ch4"
    do:
      - say: mom
        lines:
          - "이 사진 봐. 처음 데려온 날이야. 이렇게 작았는데."
          - "…같이 걸었던 길을 걸으면, 아직도 옆에서 걷는 것 같아."
      - say: me
        lines:
          - "(엄마 무릎에 턱을 올렸다. 엄마가 사진첩을 덮지 않고 오래 보았다.)"
  - id: dream.talk:mom
    on: talk:mom
    do:
      - say: mom
        lines:
          - "보리 방석, 아직 못 치우겠어. 저녁 산책 시간만 되면 자꾸 현관을 보게 돼."
      - say: me
        lines:
          - "(엄마 손에 코를 대 보았다. 엄마가 잠깐 손을 쥐었다가, 이유도 모르고 웃었다.)"
  # 168단계: 달무리가 배달한 물건을 본 가족(한 번씩)
  - id: dream.talk:dad#photo
    on: talk:dad
    once: true
    if:
      - dreamset:photo
    do:
      - say: dad
        lines:
          - "어, 이 액자… 상자에 넣어 뒀는데. 누가 꺼냈지?"
          - "…공 물고 웃는 것 좀 봐. 그래, 이건 여기 있어야지."
  - id: dream.talk:dad#3
    on: talk:dad
    if:
      - "crossed"
    do:
      - say: dad
        lines:
          - "녀석 사진 액자를 새로 했어. 공 물고 웃는 사진으로."
          - "…그래, 잘 지내고 있을 거야. 그 녀석은 어디서든 친구를 사귀니까."
  - id: dream.talk:dad#2
    on: talk:dad
    if:
      - "ch4"
    do:
      - say: dad
        lines:
          - "산책 길에 다른 집 개가 꼬리를 흔들더라. 우리 보리 생각이 나서 한참 쓰다듬었지."
      - say: me
        lines:
          - "(아빠 손에서 낯선 개 냄새가 났다. 다정한 냄새였다.)"
  - id: dream.talk:dad
    on: talk:dad
    do:
      - say: dad
        lines:
          - "공원에 가면 아직도 공 튀는 소리가 들리는 것 같다니까. 그 녀석, 공만 보면 귀가 쫑긋했지."
      - say: me
        lines:
          - "(아빠 발치에 가만히 앉았다. 예전처럼.)"
  - id: dream.talk:kid#3
    on: talk:kid
    if:
      - "crossed"
      - "!dream3"
    do:
      - say: kid
        lines:
          - "보리야! 또 왔구나."
          - "있지, 나 이제 안 울어. 아빠가 그러는데, 언젠가 무지개 다리에서 다시 만난대."
      - say: me
        lines:
          - "(꼬리를 흔들었다. 다리를 건너 봤다고. 그 끝은 따뜻하고 환했다고.)"
      - say: kid
        lines:
          - "그럼 거기서 기다려 줘. 천천히 갈게. …아주 아주 천천히!"
          - "그때까지 친구들이랑 재밌게 놀아. 약속!"
      - say: me
        lines:
          - "(아이 손바닥에 앞발을 올렸다. 약속.)"
      - set: dream3
      - toast: 아이가 웃으며 「약속!」 하고 손을 흔든다
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
  # 107단계: 가족의 편지를 받은 뒤의 꿈
  - id: dream.talk:kid#letter
    on: talk:kid
    once: true
    if:
      - dream3
      - has:homeletter
    do:
      - say: kid
        lines:
          - 보리, 편지 받았어? 엄마가 무지개 다리 우체통에 넣으면 하늘까지 간댔어.
          - 내 글씨 삐뚤빼뚤했지? 다음엔 더 예쁘게 쓸게.
      - say: me
        lines:
          - (고개를 끄덕였다. 꼬리로 대답했다. 받았어, 다 읽었어.)
  # ── 159단계: 잠들기 전 양 세기(src/sheep.ts) — 다리를 건넌 뒤의 꿈(dream3)을 본 다음. 세는 동안 아이에게 말을 걸면 깨어난다 ──
  - id: dream.talk:kid#sheepon
    on: talk:kid
    if:
      - sheep:on
    do:
      - clear: sheep:on
      - say: kid
        lines:
          - 이제 갈 시간이야? …응. 또 와, 보리야. 잘 자.
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
  - id: dream.talk:kid#sheepwon
    on: talk:kid
    if:
      - sheep:won
    do:
      - say: kid
        mark: "…"
        lines:
          - …보리다! 오늘은 양을 몇 마리나 셀까?
          - 노란 발판에 서면 시작이야. 일어날 시간이 되면 나한테 말해 줘.
      - set: sheep:on
  - id: dream.talk:kid#sheep
    on: talk:kid
    if:
      - sheep:ask
    do:
      - say: kid
        lines:
          - 저기 하늘에 울타리 보이지? 구름 양이 하나씩 폴짝 넘어가. 몇 마리인지 세는 거야.
          - 까만 염소도 끼어들어! 뿔 난 애들은 세면 안 돼. 양만!
          - 다 넘어가면 숫자가 세 개 떠. 맞는 숫자에 서면 돼. 세 밤을 맞히면… 아마 나 잠들걸?
          - 노란 발판에 서면 시작이야. 일어날 시간이 되면 나한테 말해 줘.
      - set: sheep:on
  - id: dream.talk:kid#sheepask
    on: talk:kid
    if:
      - dream3
    do:
      - say: kid
        mark: "…"
        lines:
          - …보리다! 오늘도 와 줬구나.
          - 있잖아, 나 잠이 안 와. 예전엔 네가 옆에 있으면 금방 잤는데… 같이 양 세어 줄래? (한 번 더 말 걸기)
      - set: sheep:ask
  - id: dream.sheep:win
    on: sheep:win
    once: true
    do:
      - clear: sheep:on
      - say: kid
        mark: "…"
        lines:
          - …다 맞았어… 역시 보리는… 똑똑해…
          - (아이의 숨소리가 고르다. 잠든 손에 조가비 다섯 개가 쥐여 있었다.)
      - shells: 5
      - set: sheep:won
      - toast: 아이가 스르르 잠들었다 — 잠들기 전 양 세기
  - id: dream.sheep:win#2
    on: sheep:win
    do:
      - clear: sheep:on
      - say: kid
        mark: "…"
        lines:
          - …음냐… 양이… 구름이 됐어…
          - (아이가 웃으며 잠들었다.)
  - id: dream.talk:kid#2
    on: talk:kid
    if:
      - "ch4"
      - "dream1"
      - "!dream2"
    do:
      - say: kid
        lines:
          - "보리야! 엄마가 그러는데, 보리는 무지개 다리 건너 들판에서 친구들이랑 논대. 진짜야?"
      - say: me
        lines:
          - "(고개를 끄덕였다. 고슴도치 토비, 늑대 은빛, 사자 라함… 친구가 많이 생겼다고.)"
      - say: kid
        lines:
          - "다행이다! 혼자면 심심하잖아."
          - "나도 학교에서 새 친구 생겼어. 보리 얘기 해 줬어. 세상에서 제일 착한 개였다고."
      - set: dream2
      - toast: 아이가 친구 이야기를 하며 웃는다
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
  - id: dream.talk:kid#4
    on: talk:kid
    if:
      - "dream1"
    do:
      - say: kid
        mark: "…"
        lines:
          - "…보리다! 오늘도 와 줬구나."
          - "꿈에서라도 만나니까 좋아. 또 와!"
      - say: me
        lines:
          - "(아이 곁에 잠깐 엎드려 있었다. 숨소리가 고르다.)"
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
  - id: dream.talk:kid
    on: talk:kid
    do:
      - say: kid
        mark: "…"
        lines:
          - "…보리? 보리야!"
          - "꿈이지? 꿈이라도 좋아."
          - "거기서는 안 아파? 뒷다리… 이제 안 아파?"
      - say: me
        lines:
          - "(꼬리를 힘껏 흔들었다. 하나도 안 아프다고. 이제 마음껏 뛰어다닌다고.)"
      - say: kid
        lines:
          - "다행이다… 나 매일 너 생각해. 테니스공도 네 방석 옆에 그대로 있어."
      - say: me
        lines:
          - "(아이 뺨을 핥았다. 따뜻하고, 조금 짰다.)"
      - say: kid
        mark: "♥"
        lines:
          - "또 와 줘. 꿈에서라도. …보리야, 사랑해."
      - set: dream1
      - toast: 꿈에서 가족을 만났다 — 아이가 웃으며 손을 흔든다
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
`,Sr=`# 옛 공장 터(factory) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 140
scene: factory
rules:
  # 179단계: 여섯 빛깔을 모으고 오면 안쪽 방 바닥의 계단에서 연기가 난다
  - id: factory.arrive#ash
    on: arrive
    if: [done, ch2, done5, ch4, done3, ch6, "!ash:in"]
    once: true
    do:
      - say: me
        lines:
          - 인식표가 있던 안쪽 방에서 잿빛 연기가 샌다. 바닥에 계단이 열려 있다.
  - id: factory.locked:forest
    on: locked:forest
    do:
      - say: me
        lines:
          - 동쪽 담 너머로 숲이 보인다. 늑대 울음소리가 들린다.
          - (먼저 K-9의 인식표부터 찾자.)
  - id: factory.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 녹슨 기계 냄새가 난다. 안쪽에 굳게 닫힌 문이 있다.
          - 빨간 등이 달린 기둥이 셋… 과녁일까? 공으로 맞혀 보자.
  # ── 109단계: 생쥐 발명가 톱니의 신호 과녁 놀이 — tg:on이면 옛 과녁 규칙보다 먼저 센다(tg1 → tg2 → tg3) ──
  - id: factory.tg:3,3#3
    on: target:3,3
    if:
      - tg:on
      - tg2
    do:
      - set: t:3,3
      - set: tg3
      - untimer: tg
      - clear: tg:on
      - toast: 신호 3/3 — 모두 켜졌다!
      - timer: tgwin
        sec: 0.05
  - id: factory.tg:3,3#2
    on: target:3,3
    if:
      - tg:on
      - tg1
    do:
      - set: t:3,3
      - set: tg2
      - toast: 신호 2/3
  - id: factory.tg:3,3
    on: target:3,3
    if:
      - tg:on
    do:
      - set: t:3,3
      - set: tg1
      - toast: 신호 1/3
  - id: factory.tg:15,2#3
    on: target:15,2
    if:
      - tg:on
      - tg2
    do:
      - set: t:15,2
      - set: tg3
      - untimer: tg
      - clear: tg:on
      - toast: 신호 3/3 — 모두 켜졌다!
      - timer: tgwin
        sec: 0.05
  - id: factory.tg:15,2#2
    on: target:15,2
    if:
      - tg:on
      - tg1
    do:
      - set: t:15,2
      - set: tg2
      - toast: 신호 2/3
  - id: factory.tg:15,2
    on: target:15,2
    if:
      - tg:on
    do:
      - set: t:15,2
      - set: tg1
      - toast: 신호 1/3
  - id: factory.tg:7,11#3
    on: target:7,11
    if:
      - tg:on
      - tg2
    do:
      - set: t:7,11
      - set: tg3
      - untimer: tg
      - clear: tg:on
      - toast: 신호 3/3 — 모두 켜졌다!
      - timer: tgwin
        sec: 0.05
  - id: factory.tg:7,11#2
    on: target:7,11
    if:
      - tg:on
      - tg1
    do:
      - set: t:7,11
      - set: tg2
      - toast: 신호 2/3
  - id: factory.tg:7,11
    on: target:7,11
    if:
      - tg:on
    do:
      - set: t:7,11
      - set: tg1
      - toast: 신호 1/3
  - id: factory.target:7,11
    on: target:7,11
    if:
      - t:3,3
      - t:15,2
    do:
      - set: t:7,11
      - open:
          - 8
          - 3
      - toast: 과녁 세 개에 모두 불이 켜졌다 — 안쪽 문이 열렸다!
  - id: factory.target:7,11#2
    on: target:7,11
    do:
      - set: t:7,11
      - toast: 과녁에 불이 켜졌다
  - id: factory.target:3,3
    on: target:3,3
    if:
      - t:7,11
      - t:15,2
    do:
      - set: t:3,3
      - open:
          - 8
          - 3
      - toast: 과녁 세 개에 모두 불이 켜졌다 — 안쪽 문이 열렸다!
  - id: factory.target:3,3#2
    on: target:3,3
    do:
      - set: t:3,3
      - toast: 과녁에 불이 켜졌다
  - id: factory.target:15,2
    on: target:15,2
    if:
      - t:7,11
      - t:3,3
    do:
      - set: t:15,2
      - open:
          - 8
          - 3
      - toast: 과녁 세 개에 모두 불이 켜졌다 — 안쪽 문이 열렸다!
  - id: factory.target:15,2#2
    on: target:15,2
    do:
      - set: t:15,2
      - toast: 과녁에 불이 켜졌다
  - id: factory.door:8,3
    on: door:8,3
    do:
      - say: me
        lines:
          - 단단히 잠겨 있다. 문 위에 빨간 등 세 개가 그려져 있다 — 과녁에 모두 불을 켜야 하나 보다.
  - id: factory.pickup:chip
    on: pickup:chip
    do:
      - set: has:chip
      - toast: K-9의 낡은 인식표를 찾았다
  - id: factory.defeat:bot5
    on: defeat:bot5
    do:
      - toast: 늑대의 잿빛을 털어냈다

  # ── 95단계: 소방대장 달마시안 바둑 — 안쪽 방 낡은 보일러 불, 아기 고양이 깜냥 구하기(연기 속에서는 몸을 낮춘다) ──
  # ── 140단계: 소방대장 바둑의 물줄기 피하기 훈련 — 겨눈 자리의 파란 고리를 보고 비켜서며 30초(src/hose.ts, 불을 끈 뒤) ──
  - id: factory.talk:dalma#hoseon
    on: talk:dalma
    if:
      - hose:on
    do:
      - say: dalma
        lines:
          - 흰 선 안 마당으로 들어와! 파란 고리가 좁아지면 바로 그 자리에 물줄기가 떨어져.
  - id: factory.talk:dalma#hosewon
    on: talk:dalma
    if:
      - hose:won
      - hose:ask
    do:
      - emote: dalma
        clip: Wave
      - say: dalma
        lines:
          - 몸 좀 풀렸어? 이번엔 더 매섭게 겨눠 볼게. 한 판 더!
      - set: hose:on
  - id: factory.talk:dalma#hose
    on: talk:dalma
    if:
      - hose:ask
    do:
      - emote: dalma
        clip: Yes
      - say: dalma
        lines:
          - 소방대원은 물줄기가 어디로 오는지 먼저 봐야 해. 내가 물가 소화전 곁에서 서쪽 마당으로 물을 쏠게.
          - 겨눈 자리에는 파란 고리가 생겨. 고리가 좁아지면 물줄기가 떨어지니 얼른 비켜서! 나는 네가 가는 쪽을 미리 겨눠.
          - 30초 버티면 합격이야. 세 번 젖으면 다시! 흰 선 안 마당에 들어서면 시작할게.
      - set: hose:on
  - id: factory.talk:dalma
    on: talk:dalma
    if:
      - fire:out
    do:
      - say: dalma
        lines:
          - 불은 다 껐어. 보일러는 내가 꼼꼼히 막아 뒀으니 다시는 안 날 거야.
          - 기억해, 보리. 연기가 나면 몸을 낮추고, 혼자 숨지 말고, 큰 소리로 알리기!
          - 아 참, 소방대 물줄기 피하기 훈련 해 볼래? 물에 젖어도 괜찮다면! (한 번 더 말 걸기)
      - set: hose:ask
  - id: factory.talk:dalma#on
    on: talk:dalma
    if:
      - fire:on
    do:
      - say: dalma
        lines:
          - 연기는 위로 차올라. 몸을 낮추면(4 은밀 모드) 바닥 쪽 공기는 아직 마실 만해.
          - 깜냥은 안쪽 방 구석에 있어. 곁에 가서 잠깐 일어서 말을 걸면(1 일반 모드) 너를 따라올 거야. 나한테 데려와 줘!
  - id: factory.talk:dalma#2
    on: talk:dalma
    do:
      - emote: dalma
        clip: Wave
      - say: dalma
        mark: "!"
        lines:
          - 큰일이야! 공장 안쪽 방 낡은 보일러에서 불이 났어. 나는 바람 언덕 소방대장, 달마시안 바둑이야.
          - 아기 고양이 깜냥이 그 방에 숨어 들어갔다가 못 나오고 있어. 나는 몸이 커서 연기 속 좁은 문을 못 지나가.
          - 연기는 위로 차올라. 몸을 낮추고(4 은밀 모드) 들어가서 깜냥을 데려와 줘. 서서 걸으면 콜록거리다 쓰러져!
      - set: fire:on
      - open:
          - 8
          - 3
      - toast: 몸을 낮추고(4 은밀 모드) 안쪽 방의 깜냥을 데려오자
  # ── 132단계: 깜냥의 비눗방울 — 떨어지는 비눗방울을 머리로 열 번 이어 톡(src/bubble.ts, 불을 끈 뒤) ──
  - id: factory.talk:kitten#bubon
    on: talk:kitten
    if:
      - bub:on
    do:
      - say: kitten
        lines:
          - 땅에 동그란 그림자 보여? 그 위에 서 있으면 비눗방울이 네 머리에 톡 닿아!
  - id: factory.talk:kitten#bubwon
    on: talk:kitten
    if:
      - bub:won
      - bub:ask
    do:
      - emote: kitten
        clip: Wave
      - say: kitten
        mark: "?"
        lines:
          - 비눗물 아직 많아! 한 번 더 불어 줄까?
      - set: bub:on
  - id: factory.talk:kitten#bub
    on: talk:kitten
    if:
      - bub:ask
    do:
      - emote: kitten
        clip: Yes
      - say: kitten
        lines:
          - 신난다! 저기 바둑 아저씨 동쪽 트인 바닥에서 내가 비눗방울을 크게 불게.
          - 비눗방울은 천천히 내려오면서 옆으로 흘러가. 땅에 그림자가 생기니까 그 위에 서 있으면 네 머리에 톡 닿고 다시 떠올라.
          - 바닥에 닿으면 퐁 터져. 한 번도 안 터뜨리고 열 번 이어서 톡톡 하면 네가 이긴 거야! 톡할수록 빨리 흘러가니까 조심!
      - set: bub:on
  - id: factory.talk:kitten
    on: talk:kitten
    if:
      - fire:out
    do:
      - say: kitten
        lines:
          - 바둑 아저씨처럼 멋진 소방관이 될 거야. 그런데… 먼저 불장난은 안 하기로 약속했어.
          - 대신 바둑 아저씨가 소방 거품으로 비눗물을 만들어 줬어! 나랑 비눗방울 놀이 할래? (한 번 더 말 걸기)
      - set: bub:ask
  - id: factory.talk:kitten#follow
    on: talk:kitten
    if:
      - kit:follow
    do:
      - say: kitten
        lines:
          - 바짝 붙어서 따라갈게. 몸을 낮추는 거, 잊지 마!
  - id: factory.talk:kitten#2
    on: talk:kitten
    do:
      - say: kitten
        mark: "♥"
        lines:
          - 콜록… 따뜻해서 들어왔는데 갑자기 불이 붙었어. 무서워서 구석에 숨었더니 길을 모르겠어.
          - 너 따라가면 돼? …응, 같이 나가자.
      - set: kit:follow
      - toast: 깜냥이 따라온다 — 몸을 낮춘 채 바둑에게 데려가자
  # 깜냥을 바둑 곁에 데려오면 — 바둑이 불을 끈다
  - id: factory.tow:kitten
    on: tow:kitten
    once: true
    do:
      - clear: kit:follow
      - set: fire:out
      - emote: dalma
        clip: Yes
      - say: dalma
        lines:
          - 깜냥! 무사하구나. 보리, 정말 잘했어. 연기 속에서도 침착했지.
          - 이제 내 차례야. 쏴아아— …불길이 잦아든다. 다 꺼졌어!
          - 소방대가 주는 감사 수당이야. 다음에 또 불이 나면 너를 먼저 부를게.
      - shells: 6
      - toast: 공장의 불을 껐다!

  # ── 109단계: 생쥐 발명가 톱니 — 세 신호 과녁(3,3 · 15,2 · 7,11)을 공으로 20초 안에 모두 켜기 ──
  - id: factory.talk:mouse#on
    on: talk:mouse
    if:
      - tg:on
    do:
      - say: mouse
        lines:
          - 찍! 시간이 가고 있어! 담 안쪽 과녁은 높이 뜨는 공(2 운동 모드), 물 건너 과녁은 멀리 낮게 가는 공(3 공격 모드)이야!
  # ── 147단계: 톱니의 태엽 생쥐 — 눈가리개 쓰고 잡기(src/blind.ts). 신호 장치를 깨운 뒤(이미 깨운 저장은 말을 걸면 한 번) ──
  - id: factory.talk:mouse#miceask
    on: talk:mouse
    once: true
    if:
      - tg:won
      - "!mice:ask"
    do:
      - say: mouse
        lines:
          - 찍! 마침 잘 왔어. 새로 만든 태엽 생쥐가 있거든.
          - 눈가리개를 쓰고 "찍!" 소리만 듣고 잡아 보는 거야. 개 코랑 귀가 얼마나 좋은지 시험해 보고 싶어. 내 곁 노란 발판에 서면 시작!
      - set: mice:ask
  # ── 164단계: 톱니의 도미노(src/domino.ts) — 태엽 생쥐를 다 잡은 뒤. 신호 과녁과 번갈아 권한다(dom:again이 있을 때만 이쪽) ──
  - id: factory.talk:mouse#domon
    on: talk:mouse
    if:
      - dom:on
    do:
      - say: mouse
        lines:
          - 찍! 빈칸 앞뒤 도미노를 봐. 나란히 서 있으면 곧은 조각, 모퉁이면 굽은 조각이야. 잘못 놓았으면 다른 조각을 들고 다시 서!
  - id: factory.talk:mouse#domask
    on: talk:mouse
    if:
      - mice:won
      - "!dom:ask"
    do:
      - say: mouse
        lines:
          - 찍찍! 이번엔 큰 걸 만들고 있어. 도미노로 종을 울리는 장치야!
          - 그런데 조각이 군데군데 모자라. 조각이 나보다 커서 혼자는 못 옮기겠어. 도와줄래?
      - set: dom:ask
      - set: dom:again
  - id: factory.talk:mouse#dom
    on: talk:mouse
    if:
      - dom:ask
      - dom:again
      - "!dom:won"
    do:
      - emote: mouse
        clip: Yes
      - say: mouse
        lines:
          - 저 위 노란 발판에 서면 도미노 길을 깔게. 물음표가 빈칸이야.
          - 더미에서 조각을 하나씩 들고 와서 빈칸에 서면 놓여. 흰 건 곧은 조각, 주황은 굽은 조각!
          - 다 채우면 왼쪽 끝 주황 발판에서 첫 도미노를 밀어. 종까지 세 번 울리면 성공이야!
      - set: dom:on
      - clear: dom:again
  - id: factory.talk:mouse#domwon
    on: talk:mouse
    if:
      - dom:won
      - dom:again
    do:
      - say: mouse
        lines:
          - 도미노 길을 새로 그려 봤어. 이번에도 조각이 모자라! 해 볼래?
      - set: dom:on
      - clear: dom:again
  - id: factory.talk:mouse#won
    on: talk:mouse
    if:
      - tg:won
    do:
      - say: mouse
        lines:
          - 한 판 더 해 볼래? 내 신호 장치는 몇 번이고 다시 켤 수 있어. 이번에도 20초!
      - clear: tg1
      - clear: tg2
      - clear: tg3
      - unlight: true
      - set: dom:again
      - set: tg:on
      - timer: tg
        sec: 20
      - toast: 시작! 20초 안에 신호 과녁 셋에 모두 불을 켜자
  - id: factory.talk:mouse
    on: talk:mouse
    do:
      - emote: mouse
        clip: Wave
      - say: mouse
        lines:
          - 찍찍! 놀라지 마. 나는 생쥐 발명가 톱니야. 이 옛 공장에 남은 부품으로 이것저것 만들고 있지.
          - 저 빨간 과녁 셋, 원래는 공장 신호 장치였어. 셋이 한꺼번에 켜지면 기계가 깨어나도록 고쳐 놨는데… 내 팔로는 공을 멀리 못 던져.
          - 네가 해 줄래? 20초 안에 과녁 셋에 모두 불을 켜면 돼. 준비됐지? 시작!
      - clear: tg1
      - clear: tg2
      - clear: tg3
      - unlight: true
      - set: tg:on
      - timer: tg
        sec: 20
      - toast: 시작! 20초 안에 신호 과녁 셋에 모두 불을 켜자
  - id: factory.timeout:tg
    on: timeout:tg
    if:
      - tg:on
    do:
      - clear: tg:on
      - say: mouse
        lines:
          - 아이코, 20초가 지나서 장치가 멈췄어. 신호는 한꺼번에 켜져야 하거든.
          - 다시 하고 싶으면 나한테 말을 걸어 줘. 과녁 사이를 어떻게 돌지 먼저 생각해 두면 좋아!
  - id: factory.timeout:tgwin
    on: timeout:tgwin
    once: true
    do:
      - emote: mouse
        clip: Yes
      - say: mouse
        lines:
          - 끼릭끼릭 — 철컥! 들었어? 녹슨 톱니바퀴가 다시 돌기 시작했어!
          - 네 공은 정말 정확하구나. 이건 내 발명 상금이야 — 공장 바닥에서 모은 반짝이는 조가비!
          - 참, 새로 만든 태엽 생쥐도 있어! 눈가리개를 쓰고 "찍!" 소리만 듣고 잡아 보는 거야. 내 곁 노란 발판에 서면 시작!
      - shells: 5
      - set: tg:won
      - set: mice:ask
      - toast: 톱니의 신호 장치를 깨웠다!
  - id: factory.timeout:tgwin#2
    on: timeout:tgwin
    do:
      - say: mouse
        lines:
          - 또 해냈어! 이번엔 톱니바퀴가 더 힘차게 도는 것 같아.
  - id: factory.dom:win
    on: dom:win
    if:
      - dom:on
      - "!dom:won"
    do:
      - clear: dom:on
      - emote: mouse
        clip: Dance
      - say: mouse
        lines:
          - 댕— 댕— 댕! 세 번 다 울렸어! 작은 조각 하나가 옆을 밀고, 또 옆을 밀고… 결국 커다란 종이 울리는 거야.
          - 나 같은 작은 생쥐도 그런 거 아닐까? 헤헤. 이건 상금이야!
      - shells: 5
      - set: dom:won
      - toast: 톱니의 도미노로 종을 세 번 울렸다!
  - id: factory.dom:win#2
    on: dom:win
    if:
      - dom:on
    do:
      - clear: dom:on
      - emote: mouse
        clip: Yes
      - say: mouse
        lines:
          - 댕댕댕! 공장이 다시 살아난 것 같아.
  - id: factory.bub:win
    on: bub:win
    once: true
    do:
      - clear: bub:on
      - emote: kitten
        clip: Dance
      - say: kitten
        lines:
          - 열 번! 한 번도 안 터졌어! 너 머리로 비눗방울 받는 거 진짜 잘한다!
          - 이건 불 끈 날 바둑 아저씨가 준 반짝이 조가비야. 너한테 줄래. 같이 놀아 줘서 고마워!
      - shells: 5
      - set: bub:won
      - toast: 깜냥의 비눗방울을 열 번 이어 톡톡 했다!
  - id: factory.bub:win#2
    on: bub:win
    do:
      - clear: bub:on
      - emote: kitten
        clip: ThumbsUp
      - say: kitten
        lines:
          - 또 열 번! 비눗방울 대장이다!
  - id: factory.hose:win
    on: hose:win
    once: true
    do:
      - clear: hose:on
      - emote: dalma
        clip: Dance
      - say: dalma
        lines:
          - 합격! 한 방울도 아니고 겨우 몇 방울이네. 너는 오늘부터 바람 언덕 소방대 명예 대원이야.
          - 이건 대원 첫 월급… 이 아니라, 깜냥이 모아 둔 조가비야. 가져가!
      - shells: 5
      - set: hose:won
      - toast: 소방대장 바둑의 물줄기 피하기 훈련에 합격했다!
  - id: factory.hose:win#2
    on: hose:win
    do:
      - clear: hose:on
      - say: dalma
        lines:
          - 또 합격! 이 정도면 소방대 훈련 조교를 맡겨도 되겠어.
  - id: factory.mice:win
    on: mice:win
    once: true
    do:
      - emote: mouse
        clip: Dance
      - say: mouse
        lines:
          - 찍찍! 셋 다 잡았어? 눈을 가렸는데도! 역시 개의 귀는 내 발명품보다 낫구나.
          - 이건 태엽 생쥐를 만들고 남은 반짝이 조가비야. 시험을 도와준 값이야!
      - shells: 5
      - set: mice:won
      - toast: 눈가리개를 쓰고 톱니의 태엽 생쥐 셋을 모두 잡았다!
  - id: factory.mice:win#2
    on: mice:win
    do:
      - say: mouse
        lines:
          - 또 다 잡았네! 다음엔 소리를 더 작게 내는 생쥐를 만들어 볼게.
`,Cr=`# 깊은 숲(forest) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 85
scene: forest
rules:
  - id: forest.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 나무가 빽빽한 깊은 숲이다. 멀리서 늑대 울음이 들린다.
          - (K-9에게서 나던 냄새와 비슷한… 아니, 더 거칠고 자유로운 냄새다.)
  - id: forest.spotted:sentry1
    on: spotted:sentry1
    if:
      - "!c4pass"
    do:
      - toast: 파수꾼 늑대에게 들켰다! — 숲 어귀로 쫓겨났다. 웅크려 걷고, 파수꾼이 멀어질 때를 노리자
      - go: forest
        at: &a1
          - 2.5
          - 8.5
        heading: 1.5707963267948966
  - id: forest.spotted:sentry2
    on: spotted:sentry2
    if:
      - "!c4pass"
    do:
      - toast: 파수꾼 늑대에게 들켰다! — 숲 어귀로 쫓겨났다. 웅크려 걷고, 파수꾼이 멀어질 때를 노리자
      - go: forest
        at: *a1
        heading: 1.5707963267948966
  - id: forest.enter:rock
    on: enter:rock
    if:
      - "!c4pass"
    do:
      - set: c4pass
      - set: c4q
      - toast: 파수꾼의 눈을 피해 동쪽 바위에 닿았다!
  - id: forest.locked:snowmount
    on: locked:snowmount
    do:
      - say: me
        lines:
          - 나무 사이로 찬 바람이 불어온다. 저 너머는 눈 덮인 산이다.
          - (은빛 무리의 숲을 지나야 길이 열릴 것 같다.)
  # ── 177단계: 잠든 곰 곁의 새순을 소리 없이 데려온다 → 이슬 곁에 닿으면(src/trials.ts) ──
  - id: forest.trial:done
    on: trial:done
    do:
      - set: c4calf
      - say: isul
        mark: "♥"
        lines:
          - 새순아! 다친 데 없니? …고마워요. 발소리도 없이 우리 아이를 데려와 주다니.
          - 곰 아저씨는 원래 이 숲의 문지기였어요. 이제 아이가 곁에 없으니, 큰 소리로 깨워 잿빛을 털어 주세요.
      - toast: 이제 잠든 곰 곁에서 짖어(R) 깨우자
  - id: forest.defeat:bear1
    on: defeat:bear1
    do:
      - toast: 곰의 잿빛이 걷혔다 — 동쪽 바위의 은빛에게 돌아가자
  # ── 155단계: 여울의 달라진 것 찾기 — 4장 뒤 남쪽 들판(src/diff.ts) ──
  - id: forest.talk:yeoul#oddon
    on: talk:yeoul
    if:
      - odd:on
    do:
      - say: yeoul
        lines:
          - 들판 어귀 노란 발판에 서! 물건 여섯을 잘 봐 둬 — 내 꼬리가 휙 가리고 나면 하나가 달라져 있을 거야.
  - id: forest.talk:yeoul#oddwon
    on: talk:yeoul
    if:
      - odd:won
      - odd:ask
    do:
      - emote: yeoul
        clip: Wave
      - say: yeoul
        lines:
          - 흥, 이번엔 안 속을걸? …아니, 속을걸! 한 판 더 하자, 히히.
      - set: odd:on
  - id: forest.talk:yeoul#odd
    on: talk:yeoul
    if:
      - odd:ask
    do:
      - emote: yeoul
        clip: Yes
      - say: yeoul
        lines:
          - 바위 쪽에서 남쪽 들판으로 내려가는 어귀에 숲 물건 여섯을 늘어놨어. 버섯 · 솔방울 · 꽃 · 도토리 · 돌 · 산딸기.
          - 노란 발판에 서면 3초 동안 잘 봐 둬. 그다음 내 꼬리가 휙 가렸다 걷히면 — 하나가 달라져 있어. 빛깔이든, 모양이든, 자리든, 아예 없어졌든!
          - 8초 안에 그 물건에 다가가. 없어졌으면 빈자리로! 네 번 맞히면 네가 이긴 거고, 두 번 틀리면 처음부터야.
      - set: odd:on
  - id: forest.talk:yeoul
    on: talk:yeoul
    if:
      - ch4
    do:
      - say: yeoul
        lines:
          - 은빛 무리에 개가 들다니! 숲 동물들이 다 수군거려. 좋은 쪽으로, 히히.
          - 그런데 말이야, 눈 좋은 멍멍이 — 남쪽 들판 어귀에서 나랑 '달라진 것 찾기' 해 볼래? 여우 눈속임은 쉽지 않을걸?
      - set: odd:ask
  - id: forest.talk:yeoul#2
    on: talk:yeoul
    if:
      - c4pass
    do:
      - say: yeoul
        lines:
          - 파수꾼을 지나갔다며? 여우인 나보다 발이 조용하네!
  - id: forest.talk:yeoul#3
    on: talk:yeoul
    do:
      - say: yeoul
        mark: "!"
        lines:
          - 쉿! 목소리 낮춰. 여기는 은빛 무리의 숲이야.
          - 은빛은 길들여진 개를 무리로 안 받아. "사람 손에 밥 먹는 녀석"이라고.
          - 그래도 만나고 싶다면 동쪽 끝 바위까지 가야 해. 길목을 파수꾼 늑대 둘이 오가고 있어.
          - 들키면 쫓겨나. 웅크려 걷고(4 은밀 모드), 파수꾼이 숲 안쪽으로 멀어질 때를 노려.
      - set: c4q
  - id: forest.talk:eunbit
    on: talk:eunbit
    if:
      - ch4
    do:
      - say: eunbit
        lines:
          - 보리. 숲의 바람이 너를 무리로 기억한다.
          - 언제든 돌아와라. 여기도 네 자리다.
  - id: forest.talk:eunbit#2
    on: talk:eunbit
    if:
      - freed:bear1
    do:
      - say: eunbit
        mark: "…"
        lines:
          - …봤다. 잿빛 앞에서 꼬리를 말지 않더군.
          - 나는 너를 "사람의 개"라고 불렀다. 무리는 피로 정해진다고 믿었으니까.
      - emote: eunbit
        clip: No
      - say: eunbit
        lines:
          - 하지만 무리란 서로를 위해 이를 드러낼 줄 아는 자들이다.
          - 그 점에서… 너는 처음부터 우리였다.
      - emote: eunbit
        clip: Yes
      - howl: true
      - say: eunbit
        lines:
          - 보리, 은빛 무리의 이름으로 너를 받아들인다.
          - 이건 무리가 대대로 지켜 온 초록 빛 조각이다. 하늘에 놓아라. 그리고 숲에서는 소리 없이 걸어라.
      - set: ch4
      - set: has:silentpaw
      - cut: ch4
      - toast: ★ 4장 「소속」 완료! — 은빛 무리가 보리를 받아들였다
      - toast: 조용한 발을 얻었다 — 웅크려 걸으면 더 가까이 가도 들키지 않는다
      - shells: 8
  - id: forest.talk:eunbit#3
    on: talk:eunbit
    if:
      - c4bear
    do:
      - say: eunbit
        lines:
          - 잿빛 곰은 남쪽 빈터에서 자고 있다. 아이부터 소리 없이 빼내라. 이빨은 그다음이다.
          - 우리 무리는 잿빛이 두렵다. …부끄럽지만 사실이다.
  - id: forest.talk:eunbit#4
    on: talk:eunbit
    if:
      - c4pass
    do:
      - say: eunbit
        mark: "…"
        lines:
          - …파수꾼 눈을 피해 왔다고? 개 치고는 제법이군.
          - 하지만 발이 조용한 것만으로 무리가 되지는 않는다.
          - 남쪽 빈터에서 잿빛에 물든 곰이 아기 사슴을 붙잡아 둔 채 잠들었다. 시끄럽게 굴면 아이가 다친다.
          - 우리는 잿빛이 두렵다. 너는 어떤가, 사람의 개.
      - set: c4bear
  - id: forest.talk:eunbit#5
    on: talk:eunbit
    do:
      - say: eunbit
        mark: "…"
        lines:
          - …누구냐. 파수꾼은 뭘 하고 있었지.
  # ── 115단계: 아기 사슴 새순과 숨바꼭질 — 보리가 숨는다. 6초 세고 24초 찾기(src/seek.ts, 4장 뒤 · 곰 아저씨를 털어낸 뒤) ──
  - id: forest.talk:saesun#seekon
    on: talk:saesun
    if:
      - seek:on
    do:
      - say: saesun
        mark: "!"
        lines:
          - 쉿! 지금 숨바꼭질 중이에요. 말 걸면 들키잖아요!
  - id: forest.talk:saesun#seekwon
    on: talk:saesun
    if:
      - seek:won
    do:
      - say: saesun
        lines:
          - 한 번 더 해요! 이번엔 꼭 찾을 거예요. 빈터 안에 숨어야 해요 — 하나, 둘, 셋…
      - set: seek:on
      - timer: seek
        sec: 30
  - id: forest.talk:saesun#seek
    on: talk:saesun
    if:
      - ch4
      - freed:bear1
    do:
      - emote: saesun
        clip: Wave
      - say: saesun
        lines:
          - 멍멍이 아저씨! 엄마가 이제 빈터에서는 놀아도 된대요. 저랑 숨바꼭질해요!
          - 제가 술래예요. 여섯까지 세는 동안 이 빈터 안 어딘가에 숨으세요. 빈터 밖으로 나가면 반칙!
          - 웅크려 숨으면(4 은밀 모드에서 Space를 누르는 동안) 아주 가까이 가야 보여요. 서 있으면 멀리서도 다 보이고요. 30초 동안 안 들키면 아저씨가 이겨요!
      - set: seek:on
      - timer: seek
        sec: 30
  - id: forest.found:saesun
    on: found:saesun
    if:
      - seek:on
    do:
      - untimer: seek
      - clear: seek:on
      - emote: saesun
        clip: Dance
      - say: saesun
        mark: "!"
        lines:
          - 찾았다! 멍멍이 아저씨 꼬리가 다 보였어요!
          - 웅크려 숨고, 제가 지나가는 길에서는 멀리 떨어져 있어야 해요. 나무 뒤도 좋아요. 다시 하고 싶으면 말 걸어 주세요!
  - id: forest.seek:out
    on: seek:out
    if:
      - seek:on
    do:
      - untimer: seek
      - clear: seek:on
      - say: saesun
        lines:
          - 반칙이에요! 빈터 밖으로 나가면 안 돼요. 다시 해요!
  - id: forest.timeout:seek
    on: timeout:seek
    once: true
    if:
      - seek:on
    do:
      - clear: seek:on
      - emote: saesun
        clip: No
      - say: saesun
        lines:
          - 으앙, 못 찾겠다 꾀꼬리! 아저씨 어디 있어요?
          - …거기 있었어요? 바로 옆을 몇 번이나 지나갔는데! 숨바꼭질 대장이에요.
          - 이건 엄마가 연못에서 주워 준 반짝이 조가비예요. 아저씨 가지세요!
      - shells: 5
      - set: seek:won
      - toast: 새순과의 숨바꼭질에서 끝까지 안 들켰다!
  - id: forest.timeout:seek#2
    on: timeout:seek
    if:
      - seek:on
    do:
      - clear: seek:on
      - say: saesun
        lines:
          - 또 못 찾았어요! 아저씨는 숲의 그림자 같아요.
  - id: forest.talk:saesun
    on: talk:saesun
    if:
      - freed:bear1
    do:
      - say: saesun
        mark: "♥"
        lines:
          - 고마워요, 멍멍이 아저씨! 곰 아저씨도 원래는 착해요.
          - 이제 엄마한테 갈래요!
  - id: forest.talk:saesun#2
    on: talk:saesun
    do:
      - say: saesun
        lines:
          - 흐윽… 곰 아저씨가 이상해요. 눈이 빨개요.
          - 도와주세요…
  # 58단계: 검은 고양이 모리 — 숲 어귀의 안내자
  - id: forest.talk:mori
    on: talk:mori
    if:
      - "ch4"
    do:
      - say: mori
        lines:
          - "흥, 늑대들이 개를 무리로 받아들이다니. 오래 살고 볼 일이야… 아, 이미 다 살았지."
  - id: forest.talk:mori#2
    on: talk:mori
    if:
      - "c4pass"
    do:
      - say: mori
        lines:
          - "봤지? 파수꾼은 앞만 봐. 등 뒤는 늘 비어 있어. 고양이한테는 상식이야."
  - id: forest.talk:mori#3
    on: talk:mori
    if:
      - "met:mori"
    do:
      - say: mori
        lines:
          - "파수꾼 발밑에 깔린 빛이 보이지? 그 안에 들어가면 들켜."
          - "등 뒤로, 웅크려서. 두 번 말 안 해. …방금 두 번 했네."
  - id: forest.talk:mori#4
    on: talk:mori
    do:
      - emote: mori
        clip: Wave
      - say: mori
        mark: "?"
        lines:
          - "어머, 개가 이 숲엔 웬일이래?"
          - "나는 모리. 어디든 너보다 먼저 와 있는 고양이지."
          - "공짜 충고 하나. 파수꾼 늑대는 바라보는 쪽만 봐. 발밑에 깔린 빛을 피해서 등 뒤로 지나가."
          - "은밀 모드(4)로 웅크려 걸으면 더 가까이 가도 돼. …들켜도 나는 모르는 일이야."
      - set: met:mori
  # 72단계: 사슴 어미 이슬(새순의 엄마)
  - id: forest.talk:isul
    on: talk:isul
    if:
      - "ch4"
    do:
      - say: isul
        lines:
          - "은빛 무리가 너를 받아들였다지? 새순이가 그 얘기만 해요."
          - "숲은 이제 조용해요. 우리 둘이 함께 기다릴 수 있어서 다행이에요."
  - id: forest.talk:isul#2
    on: talk:isul
    if:
      - "freed:bear1"
      - "met:isul"
    do:
      - say: isul
        lines:
          - "새순이가 네 흉내를 낸대요. 멍! 하고요."
  - id: forest.talk:isul#3
    on: talk:isul
    if:
      - "freed:bear1"
    do:
      - say: isul
        mark: "♥"
        lines:
          - "새순이를 구해 줘서 고마워요. 곰도… 원래는 착한 아이였어요."
          - "작은 것이지만 받아 줘요. 빈터에서 주운 조가비예요."
      - set: met:isul
      - shells: 5
  - id: forest.talk:isul#4
    on: talk:isul
    do:
      - say: isul
        lines:
          - "남쪽 빈터에 우리 새순이가 있어요. 잿빛 곰이 그 앞을 막고 있어서 나올 수가 없어요…"
          - "다치게 하지 말고… 그 잿빛만 걷어 줄 수 있을까요?"
  # 72단계: 숲의 현자 부엉이(파수꾼 너머 바위 구역)
  # 104단계: 다람의 멀리 가는 편지(far:bag)
  - id: forest.talk:owl#far
    on: talk:owl
    if:
      - far:bag
      - "!far:owl"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 편지를 건넸다. 기억의 도서관 코끼리 코리가 보낸 것이다)
      - say: owl
        lines:
          - 코리… 백 년 전에 내가 빌려 간 별자리 책을 아직도 기억하는군. 코끼리는 잊지 않지.
          - 이 숲이 조용해지면 직접 돌려주러 가겠다고 전해 다오. 고맙다, 작은 집배원.
      - set: far:owl
      - toast: 부엉이에게 코리의 편지를 전했다
  - id: forest.talk:owl
    on: talk:owl
    if:
      - "crossed"
    do:
      - say: owl
        lines:
          - "호오… 다리 너머 바람 냄새가 나는구나."
          - "떠난 자는 잊히는 게 아니란다. 기다리는 자의 마음에 자리를 옮길 뿐이지."
  - id: forest.talk:owl#2
    on: talk:owl
    if:
      - "ch4"
    do:
      - say: owl
        lines:
          - "무리란 같은 피가 아니라 같은 기다림이란다. 은빛도 이제 그걸 알았겠지."
          - "남은 빛깔은 산 너머에 있다. 찬 바람이 불어오는 쪽이지."
  - id: forest.talk:owl#3
    on: talk:owl
    do:
      - say: owl
        lines:
          - "호오… 파수꾼의 등 뒤로 지나온 개라. 영리하구나."
          - "은빛은 강한 자를 믿지 않는다. 지키려는 자를 믿지. 잊지 마라."
  # 90단계: 추적자 블러드하운드 진득 — 잿빛에 물든 아기 곰 도담 찾기(hunt:on → 발자국 → 짖어 털어내기 hunt:freed → 데려오기 cub:follow → hunt:done)
  - id: forest.talk:hound
    on: talk:hound
    if:
      - hunt:done
    do:
      - say: hound
        lines:
          - 도담이는 내가 엄마 곰 굴까지 데려다줬어. 이젠 잿빛 냄새가 하나도 안 나더군.
          - 코는 길을 찾게 해 주지만, 다 찾은 다음엔 발이 필요해. 오늘은 네 발이 일했지.
  - id: forest.talk:hound#follow
    on: talk:hound
    if:
      - cub:follow
    do:
      - say: hound
        lines:
          - 그래, 천천히. 아기 곰은 걸음이 짧아. 내 곁까지만 데려와 줘.
  - id: forest.talk:hound#freed
    on: talk:hound
    if:
      - hunt:freed
    do:
      - say: hound
        lines:
          - 바람에 실려 온 냄새가 바뀌었어 — 잿빛이 걷혔구나! 잘했다.
          - 이제 도담이에게 말을 걸어 데려와 줘. 혼자 두면 또 길을 잃어.
  - id: forest.talk:hound#on
    on: talk:hound
    if:
      - hunt:on
    do:
      - say: hound
        lines:
          - 땅을 봐. 잿빛 발자국이 동쪽 바위 쪽으로 돌아 남쪽 빈터로 이어지지.
          - 발자국 끝 덤불에서 짖어(R) 잿빛을 털어내. 겁먹어 으르렁대도 물러서지 말고.
  - id: forest.talk:hound#start
    on: talk:hound
    do:
      - emote: hound
        clip: Wave
      - say: hound
        lines:
          - 킁… 킁. 아, 은빛 무리가 받아들였다는 개가 너로구나. 나는 추적자 블러드하운드 진득이야.
          - 내 코는 사흘 지난 발자국도 놓치지 않아. 그런데 이번 냄새는… 잿빛이 섞였어.
          - 엄마 곰의 아기 도담이가 잿빛에 물든 채 숲 어딘가로 숨어들었어. 발자국은 찾았는데, 난 짖어서 잿빛을 털어낼 줄 몰라.
          - 발자국을 따라가 줄래? 땅에 잿빛 발자국이 보일 거야.
      - set: hunt:on
      - toast: 땅의 잿빛 발자국을 따라가자 — 끝에서 짖으면(R) 잿빛이 걷힌다
  - id: forest.bark:cub
    on: bark:cub
    if:
      - hunt:on
      - "!hunt:freed"
    once: true
    do:
      - set: hunt:freed
      - toast: 아기 곰의 잿빛이 걷혔다!
  - id: forest.talk:cub_ash
    on: talk:cub_ash
    do:
      - say: cub_ash
        lines:
          - 으르릉… (잿빛이 짙게 끼어 있다. 덤불 앞에서 짖어(R) 털어내자.)
  # ── 135단계: 도담과 반딧불이 잡기 — 몸을 낮춰 살금살금 다가가 45초 안에 다섯(src/firefly.ts, 4장 뒤 도담을 찾아 준 뒤) ──
  - id: forest.talk:cub#fflyon
    on: talk:cub
    if:
      - ffly:on
    do:
      - say: cub
        mark: "!"
        lines:
          - 쉿! 쿵쿵 걸어가면 반딧불이가 놀라서 도망가. 몸을 낮추고(4) 살금살금!
  - id: forest.talk:cub#fflywon
    on: talk:cub
    if:
      - ffly:won
      - ffly:ask
    do:
      - emote: cub
        clip: Wave
      - say: cub
        lines:
          - 반딧불이 또 왔대! 한 번 더 잡으러 가자, 형아!
      - set: ffly:on
  - id: forest.talk:cub#ffly
    on: talk:cub
    if:
      - ffly:ask
    do:
      - emote: cub
        clip: Yes
      - say: cub
        lines:
          - 남쪽 빈터에 반딧불이가 여섯 마리 놀고 있어. 엄마 굴에 불빛을 달아 드리고 싶은데, 내가 가면 다 도망가.
          - 반딧불이는 겁이 많아서 쿵쿵 걸어오면 휙 날아가 버려. 몸을 낮추고(4 은밀 모드) 살금살금 다가가면 가만히 있어.
          - 빈터에 들어서면 45초야. 다섯 마리만 잡아 줘! 잡은 반딧불이는 나한테 날아올 거야.
      - set: ffly:on
  - id: forest.talk:cub
    on: talk:cub
    if:
      - hunt:done
    do:
      - emote: cub
        clip: Dance
      - say: cub
        lines:
          - 보리 형아! 엄마가 꿀을 잔뜩 줬어. 다음엔 나도 진득 아저씨처럼 냄새로 길 찾을 거야!
          - 아, 그리고 형아… 남쪽 빈터에 반딧불이가 왔대. 같이 잡으러 갈래? (한 번 더 말 걸기)
      - set: ffly:ask
  - id: forest.talk:cub#follow
    on: talk:cub
    if:
      - cub:follow
    do:
      - say: cub
        lines:
          - 형아 꼬리만 보고 갈게. 진득 아저씨한테 가자!
  - id: forest.talk:cub#2
    on: talk:cub
    do:
      - say: cub
        lines:
          - 어… 여기가 어디지? 머리가 뿌옇고 무서웠는데… 이제 좀 맑아.
          - 엄마 냄새를 쫓다가 잿빛 안개 속으로 들어갔나 봐. 형아가 데려다줄 거야?
      - set: cub:follow
      - toast: 도담이 뒤따라 온다 — 추적자 진득에게 데려가자
  - id: forest.tow:cub
    on: tow:cub
    once: true
    do:
      - clear: cub:follow
      - set: hunt:done
      - emote: hound
        clip: Yes
      - say: hound
        lines:
          - 도담아! 휴, 냄새가 깨끗하구나.
          - 고맙다, 보리. 내 코와 네 짖음이면 못 찾을 아이가 없겠어. 추적 수당이야, 받아 둬.
      - shells: 6
      - toast: 아기 곰 도담을 찾아 주었다!

  # ── 94단계: 땅콩의 굴(바람 언덕 지름길) — 안쪽 무너진 돌을 치우기 전에는 막혀 있다 ──
  - id: forest.locked:burrow
    on: locked:burrow
    do:
      - say: me
        lines:
          - 굴 구멍이다. 안쪽이 돌로 막혀 있는 것 같다.
          - 반대쪽 끝, 바람 언덕에서 들어가 봐야겠다.

  # ── 99단계: 겁 없는(척하는) 꼬마 치와와 콩알 — 파수꾼 늑대 길 너머 숲의 현자 부엉이에게 데려다준다 ──
  # ── 143단계: 꼬마 치와와 콩알이 술래인 얼음땡 — 새순 · 이슬이 얼면 보리가 닿아 녹여 주기(src/freeze.ts, 부엉이에게 다녀온 뒤) ──
  - id: forest.talk:chihua#frzon
    on: talk:chihua
    if:
      - frz:on
    do:
      - say: chihua
        lines:
          - 남쪽 빈터로 와! 들어오면 셋 세고 바로 쫓아간다!
  - id: forest.talk:chihua#frzwon
    on: talk:chihua
    if:
      - frz:won
      - frz:ask
    do:
      - emote: chihua
        clip: Wave
      - say: chihua
        lines:
          - 이번엔 진짜 빨리 달릴 거야! 한 판 더 하자!
      - set: frz:on
  - id: forest.talk:chihua#frz
    on: talk:chihua
    if:
      - frz:ask
    do:
      - emote: chihua
        clip: Yes
      - say: chihua
        lines:
          - 남쪽 빈터에서 새순이랑 이슬 아줌마랑 얼음땡 하자! 내가 술래야. 내가 닿으면 얼음이 돼서 꼼짝도 못 해.
          - 너는 얼어붙은 친구한테 가서 닿아 줘. 그럼 "땡!" 하고 다시 달릴 수 있어. 둘 다 한꺼번에 얼면 내가 이기는 거야.
          - 40초 버티면 너희가 이겨. 빈터에 들어오면 셋 세고 쫓아갈게!
      - set: frz:on
  - id: forest.talk:chihua
    on: talk:chihua
    if:
      - chi:done
    do:
      - say: chihua
        lines:
          - 나 아직도 작아. 그런데 이상하지, 이제 덜 떨려.
          - 무서운데도 가는 게 용기래. 그럼 나, 처음부터 용감했던 거네?
          - 참, 나 술래 하고 싶어! 새순이랑 이슬 아줌마랑 얼음땡 하자! (한 번 더 말 걸기)
      - set: frz:ask
  - id: forest.talk:chihua#follow
    on: talk:chihua
    if:
      - chi:follow
    do:
      - say: chihua
        lines:
          - 가, 가자고! 떠, 떨긴 누가 떨어? 이건 신나서 그러는 거야!
          - …그래도 늑대 아저씨들 눈에 안 띄게 살금살금 가 줘.
  - id: forest.talk:chihua#2
    on: talk:chihua
    do:
      - emote: chihua
        clip: Wave
      - say: chihua
        mark: "!"
        lines:
          - 멈춰라! 나는 이 숲에서 제일 용감한 치와와 콩알님이시다!
          - …음, 사실 부탁이 있어. 바위 구역의 현자 부엉이 할아버지한테 "더 커지는 법"을 물어보고 싶은데.
          - 가는 길에 파수꾼 늑대 아저씨들이 있잖아. 무, 무서운 건 아니고! 그냥 같이 가 줄 친구가 있으면 좋겠어.
      - set: chi:follow
      - toast: 콩알이 따라온다 — 파수꾼 눈을 피해 동쪽 바위 구역의 부엉이에게
  - id: forest.tow:chihua
    on: tow:chihua
    once: true
    do:
      - clear: chi:follow
      - set: chi:done
      - say: owl
        lines:
          - 호오, 늑대 길을 건너온 작은 손님이로구나. 더 커지는 법을 묻고 싶다고?
          - 콩알아, 몸이 커진다고 용감해지지 않는단다. 떨면서도 여기까지 온 그 발걸음, 그게 용기의 크기지.
      - say: chihua
        mark: "♥"
        lines:
          - …그럼 나, 벌써 엄청 큰 거네? 헤헤. 보리, 고마워! 이거 내 보물인데 너 줄게.
      - shells: 5
      - toast: 콩알을 부엉이에게 데려다주었다!
  # 106단계: 다람쥐 도토리 — 겨울 양식으로 묻어 둔 도토리 셋을 어디 묻었는지 잊었다(냄새로 찾기, G)
  - id: forest.talk:squirrel
    on: talk:squirrel
    if:
      - acorn:done
    do:
      - say: squirrel
        lines:
          - 이번 겨울엔 배고플 일 없겠어! 그래도 몇 개는 일부러 잊어버릴 거야.
          - 다람쥐가 잊어버린 도토리는 봄에 싹이 나서 참나무가 된대. 이 숲 나무 절반은 우리 할머니가 잊어버린 거래!
  - id: forest.talk:squirrel#2
    on: talk:squirrel
    if:
      - acorn3
    do:
      - say: me
        lines:
          - (도토리 셋을 내밀었다.)
      - emote: squirrel
        clip: Dance
      - say: squirrel
        lines:
          - 내 도토리! 하나, 둘, 셋! 냄새로 찾았다고? 코가 좋으면 잊어버려도 괜찮겠다!
          - 고마워. 이건 도토리 묻다가 파낸 조가비야. 나한텐 못 먹는 돌멩이거든.
      - clear: has:acorn
      - set: acorn:done
      - shells: 5
      - toast: 다람쥐 도토리에게 도토리 셋을 돌려주었다!
  - id: forest.talk:squirrel#3
    on: talk:squirrel
    if:
      - acorn:ask
    do:
      - say: squirrel
        lines:
          - 북동쪽 바위 틈이었나, 남쪽 연못가였나, 부엉이 할아버지 바위 근처였나… 셋 다였나?
          - 너는 코가 좋지? 냄새를 맡아 봐(G). 도토리 냄새는 고소해!
  - id: forest.talk:squirrel#4
    on: talk:squirrel
    do:
      - emote: squirrel
        clip: Wave
      - say: squirrel
        lines:
          - 찍찍! 나는 다람쥐 도토리. 이름도 도토리, 좋아하는 것도 도토리!
          - 잿빛 안개가 오기 전에 겨울 양식으로 도토리 셋을 묻어 뒀는데… 어디 묻었는지 하나도 생각이 안 나.
          - 다람쥐는 원래 잘 잊어버려. 같이 찾아 줄래? 숲 어딘가에 있을 거야.
      - set: acorn:ask
      - spawn: acorn
        at: [21.5, 5.5]
      - spawn: acorn
        at: [8.5, 17.5]
      - spawn: acorn
        at: [20.5, 14.5]
      - toast: 숲 어딘가에 묻힌 도토리 셋 — 냄새로 찾자(G)
  - id: forest.pickup:acorn#3
    on: pickup:acorn
    if:
      - acorn2
    do:
      - set: acorn3
      - toast: 도토리 3/3 — 다람쥐 도토리에게 가져가자
  - id: forest.pickup:acorn#2
    on: pickup:acorn
    if:
      - acorn1
    do:
      - set: acorn2
      - toast: 도토리 2/3
  - id: forest.pickup:acorn
    on: pickup:acorn
    do:
      - set: acorn1
      - set: has:acorn
      - toast: 도토리 1/3
  - id: forest.ffly:win
    on: ffly:win
    once: true
    do:
      - clear: ffly:on
      - emote: cub
        clip: Dance
      - say: cub
        lines:
          - 와아, 다섯 마리! 반짝반짝 내 둘레를 돌아! 엄마 굴이 오늘 밤엔 하나도 안 어둡겠다.
          - 이거 엄마가 꿀 단지 밑에 숨겨 둔 조가비야. 형아 주래!
      - shells: 5
      - set: ffly:won
      - toast: 도담과 반딧불이 다섯 마리를 잡았다!
  - id: forest.ffly:win#2
    on: ffly:win
    do:
      - clear: ffly:on
      - say: cub
        lines:
          - 또 다섯 마리! 형아는 발소리가 하나도 안 나!
  - id: forest.frz:win
    on: frz:win
    once: true
    do:
      - clear: frz:on
      - emote: chihua
        clip: Dance
      - say: chihua
        lines:
          - 헥헥… 졌다! 얼려도 얼려도 네가 다 녹여 버리잖아.
          - 그래도 술래 하니까 하나도 안 떨렸어. 이거 부엉이 할아버지가 용기 상으로 준 조가비인데, 너 줄게!
      - shells: 5
      - set: frz:won
      - toast: 콩알의 얼음땡에서 40초 동안 친구들을 지켜 냈다!
  - id: forest.frz:win#2
    on: frz:win
    do:
      - clear: frz:on
      - say: chihua
        lines:
          - 또 졌다… 다음엔 꼭 둘 다 얼려 버릴 테다!
  - id: forest.odd:win
    on: odd:win
    once: true
    do:
      - clear: odd:on
      - emote: yeoul
        clip: Yes
      - say: yeoul
        lines:
          - 네 번 다?! 여우 눈속임을 다 꿰뚫어 보다니… 멍멍이 눈이 이렇게 밝을 줄이야.
          - 자, 약속한 거. 숲에서 주운 반짝이는 조가비야. 히히, 아깝다.
      - shells: 5
      - set: odd:won
      - toast: 여울의 달라진 것 찾기를 해냈다!
  - id: forest.odd:win#2
    on: odd:win
    do:
      - clear: odd:on
      - say: yeoul
        lines:
          - 또 다 맞혔어! 다음엔 더 감쪽같이 바꿔 놓을 테다.
`,wr=`# 토비의 정원(garden) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 140
scene: garden
rules:
  - id: garden.talk:saebyeok
    on: talk:saebyeok
    if:
      - done4
    do:
      - say: saebyeok
        lines:
          - K-9 선배가 인식표를 되찾았다며 꼬리를 흔들더라. 처음 봤어!
          - 나도 언젠가 선배처럼 누군가의 이름을 지켜 주는 경비견이 될 거야.
  - id: garden.talk:saebyeok#2
    on: talk:saebyeok
    do:
      - say: saebyeok
        lines:
          - K-9 선배 밑에서 공장 터 문을 지키고 있어.
          - 공장 안 과녁은 높은 담 너머에도 있어. 운동 모드로 공을 높이 던져 봐.
      - emote: saebyeok
        clip: Yes
  - id: garden.talk:smith
    on: talk:smith
    if:
      - "!met:smith"
    do:
      - say: smith
        mark: "?"
        lines:
          - 흠. 리트리버로군. 공 던지는 걸 좋아하지?
          - 나는 무쇠. 이 정원 끝에서 쇠를 두드린 지 오래됐다. 불독은 한번 문 일은 놓지 않거든.
          - 잿빛에 물든 녀석들을 되돌리려면 공도 어깨도 단단해야 해. 조가비만 있으면 만들어 주지.
          - 잿빛 털뭉치도 가져와라. 풀무 틈을 막는 데 그만이다.
      - set: met:smith
      - shop: smith
  - id: garden.talk:smith#2
    on: talk:smith
    do:
      - say: smith
        lines:
          - 왔나. 불은 지펴 뒀다.
      - shop: smith
  # 172단계: 서장 연출(src/cuts.ts) → 짧은 혼잣말 → 해 보며 배우기(les:on, src/lessons.ts). 옛 저장에는 start가 오지 않는다
  - id: garden.start
    on: start
    once: true
    do:
      - cut: prologue
      - say: me
        mark: "…"
        lines:
          - …여기가 어디지? 저 커다란 다리는 왜 빛깔이 없을까.
          - (저기 고슴도치가 꽃을 돌보고 있다. 말을 걸어 보자.)
      - set: les:on
  - id: garden.defeat:ham1
    on: defeat:ham1
    if: &a1
      - freed:ham1
      - freed:ham2
      - freed:ham3
    do:
      - toast: 꽃밭이 조용해졌다… 연못 옆에 작은 햄스터 하나가 웅크리고 있다
  - id: garden.defeat:ham2
    on: defeat:ham2
    if: *a1
    do:
      - toast: 꽃밭이 조용해졌다… 연못 옆에 작은 햄스터 하나가 웅크리고 있다
  - id: garden.defeat:ham3
    on: defeat:ham3
    if: *a1
    do:
      - toast: 꽃밭이 조용해졌다… 연못 옆에 작은 햄스터 하나가 웅크리고 있다
  # 55단계: 뒤 장을 마친 뒤 토비 — 다리를 건넌 뒤 · 7장 · 여섯 빛깔 · 2장(바닷가 전)
  # ── 149단계: 토비의 꽃 배달 — 1장 뒤, 주문한 빛깔 꽃을 정원 친구들에게(src/flowers.ts) ──
  - id: garden.talk:toby#flwon
    on: talk:toby
    if:
      - flw:on
    do:
      - say: toby
        lines:
          - 내 곁 노란 발판에 서면 주문이 들어와. 머리 위 꽃 빛깔을 잘 보고, 화분에서 같은 빛깔을 물고 가!
  # 169단계: 장이 나아가며 나오는 대사 셋은 한 번씩, 꽃 배달 권유보다 먼저 — 꽃 배달을 한 번 이기면 끝까지 가려져 있었다
  - id: garden.talk:toby#10
    on: talk:toby
    once: true
    if:
      - "ch7"
      - "!crossed"
    do:
      - say: toby
        lines:
          - 일곱 빛깔이 다 돌아왔어! 여기서도 다리가 환하게 보여.
          - 재를 데리고 다리 발치로 가 봐. 다들 거기서 기다리고 있대.
  - id: garden.talk:toby#ash
    on: talk:toby
    once: true
    if: [done, ch2, done5, ch4, done3, ch6, "!ash:gate", "!ch7"]
    do:
      - say: toby
        lines:
          - 다리에 여섯 빛깔이 모였어! …그런데 이상하지. 정원 북쪽 잿빛은 오히려 더 짙어졌어.
          - 어젯밤엔 남쪽 숲길 너머 옛 공장 터에서 연기가 났대. 안쪽 방 바닥에 계단이 있다던데.
  - id: garden.talk:toby#11
    on: talk:toby
    once: true
    if:
      - "done"
      - "ch2"
      - "done5"
      - "ch4"
      - "done3"
      - "ch6"
      - "!ch7"
    do:
      - say: toby
        lines:
          - 다리에 여섯 빛깔이 모였어. 정원 북쪽 끝 잿빛 소용돌이가 엷어졌대.
          - 마지막 보라는… 아마 아직 마음을 닫고 있는 누군가에게 있을 거야.
  - id: garden.talk:toby#12
    on: talk:toby
    once: true
    if:
      - "done"
      - "ch2"
      - "!done2"
    do:
      - say: toby
        mark: "♥"
        lines:
          - 라함이 고맙다고 했다며? 그 사자가! 사막 바람이 다 놀랐겠다.
          - 동쪽 바닷가 마을에도 가 봤니? 어부 미나가 기다리고 있을 거야.
  - id: garden.talk:toby#flwwon
    on: talk:toby
    if:
      - flw:won
      - flw:ask
    do:
      - emote: toby
        clip: Wave
      - say: toby
        lines:
          - 또 꽃 주문이 밀렸어! 한 번 더 도와줄래? 이번에도 75초에 여섯 송이야.
      - set: flw:on
  - id: garden.talk:toby#flw
    on: talk:toby
    if:
      - flw:ask
    do:
      - emote: toby
        clip: Yes
      - say: toby
        lines:
          - 내 곁에 빨강 · 노랑 · 파랑 꽃 화분을 내놨어. 노란 발판에 서면 시작이야.
          - 꽃을 갖고 싶은 친구는 머리 위에 그 빛깔 꽃이 보이고, 발밑에 같은 빛깔 고리가 생겨. 화분에 가면 꽃을 한 송이 물고, 그 친구 곁에 가면 건네줘.
          - 한 번에 한 송이만 물 수 있어. 75초 안에 여섯 송이를 배달하면 성공! 뛰면(2 운동 모드) 빨라.
      - set: flw:on
  - id: garden.talk:toby#9
    on: talk:toby
    if:
      - "crossed"
    do:
      - say: toby
        lines:
          - 다리를 건넜다며? 빛의 언덕 바람이 여기까지 불어와. 꽃들이 다 그쪽으로 고개를 돌리더라.
          - 언제든 들러. 너 덕분에 이 정원은 다시 빛깔이 있어.
          - "그리고 부탁이 하나 있어. 정원 친구들이 꽃을 갖고 싶대 — 내 대신 꽃 배달 좀 해 줄래?"
      - set: flw:ask
  - id: garden.talk:toby
    on: talk:toby
    if:
      - done
    do:
      - say: toby
        lines:
          - 봐, 다리에 빨강이 돌아왔어! 여기서도 보여.
          - 동쪽 모래길 끝으로 나가면 바닷가 마을이야. 서쪽 바람 언덕 너머 바위틈에는 뜨거운 사막이 있대.
          - 다른 빛깔도 어딘가에서 널 기다리고 있을 거야.
          - "참, 막내 콩이 조가비를 모아 들판을 가꾸고 싶대. 조가비가 남으면 연못가의 콩에게 보태 줘."
          - "그리고 부탁이 하나 있어. 정원 친구들이 꽃을 갖고 싶대 — 내 대신 꽃 배달 좀 해 줄래?"
      - set: flw:ask
  - id: garden.talk:toby#2
    on: talk:toby
    if:
      - has:gem
    do:
      - emote: toby
        clip: Yes
      - say: toby
        lines:
          - 그게 붉은 빛 조각이야. 무지개 다리의 빨강이 담겨 있지.
          - 콩이 그리워하던 마음, 그리고 네가 곁에 있어 준 마음… 그게 빛을 깨운 걸 거야.
          - 자, 하늘에 대고 놓아줘.
      - clear: has:gem
      - set: done
      - cut: ch1
      - emote: toby
        clip: ThumbsUp
      - say: toby
        mark: "♥"
        lines:
          - 고마워, 보리. 동쪽 모래길 끝으로 나가면 바닷가 마을이 있어. 거기 어부 미나가 도움이 필요하대.
      - toast: ★ 1장 「그리움」 완료!
      - shells: 5
  - id: garden.talk:toby#3
    on: talk:toby
    if:
      - door
    do:
      - say: toby
        lines:
          - 문을 열었구나! 안쪽에 붉은 빛 조각이 있을 거야. 가져다줄래?
  - id: garden.talk:toby#4
    on: talk:toby
    if:
      - has:key
    do:
      - say: toby
        lines:
          - 콩이 내 열쇠를 갖고 있었구나! 창고는 왼쪽 위 돌담 건물이야.
          - 문 앞에서 살펴보면 열 수 있어. 안에 붉은 빛 조각을 넣어 뒀거든.
  - id: garden.talk:toby#5
    on: talk:toby
    if: *a1
    do:
      - say: toby
        mark: "♥"
        lines:
          - 아이들이 돌아왔어! 정말 고마워.
          - 막내 콩이 연못 옆에 웅크리고 있더라. 무슨 할 말이 있는 것 같아.
  - id: garden.talk:toby#6
    on: talk:toby
    if:
      - quest
      - has:bark
    do:
      - say: toby
        lines:
          - 남쪽 꽃밭이야. 겁먹은 아이들이니까… 다치게 하지 말고 잿빛만 털어 줘.
  - id: garden.talk:toby#7
    on: talk:toby
    if:
      - quest
    do:
      - say: toby
        lines:
          - K-9은 모래길을 따라 순찰하고 있어. 짖는 법부터 배워 와.
  - id: garden.talk:toby#8
    on: talk:toby
    do:
      - emote: toby
        clip: Wave
      - say: toby
        lines:
          - 어, 새 얼굴이네! 이제 막 들판에 왔구나. 나는 이 정원을 돌보는 토비야.
          - 여기는 "건너편 들판". 삶을 마친 동물들이 오는 곳이야. 걱정 마, 여기선 아픈 데가 다 나아.
          - 북쪽 하늘 보이지? 저게 무지개 다리야. 마음의 짐을 내려놓으면 저 다리를 건너 빛의 언덕으로 간대.
          - 그런데 잿빛 안개가 퍼지면서 빛깔이 하나씩 바래 버렸어. 이제 아무도 건너지 못해.
          - 큰일이 하나 더 있어. 남쪽 꽃밭의 햄스터 아이들이 안개에 닿아 잿빛에 물들어 버렸어.
          - 잿빛에 물든 동물은 해치는 게 아니야. 털어내 주면 돌아와.
          - 넌 개구나. 그럼 경비견 K-9에게 "마음을 전하는 짖기"를 배워 봐.
      - say: me
        lines:
          - (남쪽 꽃밭의 햄스터들… 먼저 K-9을 찾아가자.)
      - set: quest
  # 55단계: 다리를 건넌 뒤 콩
  - id: garden.talk:kong#3
    on: talk:kong
    if:
      - "crossed"
    do:
      - say: kong
        lines:
          - 너도 다리를 건넜구나… 저 끝에 그 손이 있었어?
          - 나는 여기서 해바라기씨를 모으면서 기다릴래. 그 아이가 오면, 같이 건널 거야.
      - shop: rebuild
  # 65단계: 콩은 열쇠를 돌려준 뒤 들판 가꾸기(가게 rebuild)를 맡는다
  - id: garden.talk:kong
    on: talk:kong
    if:
      - kong
    do:
      - say: kong
        mark: "…"
        lines:
          - …이제 괜찮아. 그 아이도 언젠가 여기 올 거야.
          - 그때까지 씩씩하게 기다릴래. 해바라기씨도 모아 두고!
          - "있지, 기다리는 동안 들판을 예쁘게 가꾸고 싶어. 조가비를 보태 주면 해바라기도 심고 등불도 세울 거야!"
      - shop: rebuild
  - id: garden.talk:kong#2
    on: talk:kong
    do:
      - say: kong
        mark: "…"
        lines:
          - …너, 개구나. 아까는 미안해. 무서워서 그랬어.
          - 나를 키우던 아이가 있었어. 매일 저녁 해바라기씨를 하나씩 손바닥에 올려 줬어.
          - 그 손이 너무 보고 싶어서… 울다 보니 어느새 안개 속에 들어가 있었어.
      - say: me
        lines:
          - (…나도 기억난다. 산책 끝에 내 머리를 쓰다듬던 손. 현관에서 내 이름을 부르던 목소리.)
          - (나는 콩 곁에 가만히 앉았다.)
      - emote: kong
        clip: Yes
      - say: kong
        mark: "♥"
        lines:
          - 토비 아저씨가 그랬어. 그리워하는 건 나쁜 게 아니래. 그건 사랑했다는 뜻이래.
          - 아, 맞다. 아까 도망치면서 토비 아저씨 창고 열쇠를 들고 왔어. 이거… 돌려줄게.
          - 창고 안에 "붉은 빛 조각"이 있대. 다리에 빨강을 돌려줄 수 있대.
      - set: has:key
      - set: kong
      - toast: 창고 열쇠를 받았다
  # 55단계: 뒤 장을 마친 뒤 K-9 — 다리를 건넌 뒤 · 4장
  - id: garden.talk:guard#10
    on: talk:guard
    if:
      - "crossed"
    do:
      - say: guard
        lines:
          - "보고: 다리 너머에서 바람이 분다. 이상 없음."
          - …친구, 언제든 돌아와라. 이 정원은 내가 지킨다. 멍.
  - id: garden.talk:guard#11
    on: talk:guard
    if:
      - "ch4"
    do:
      - say: guard
        lines:
          - 은빛 무리가 너를 받아들였다고 들었다.
          - 무리에 든다는 건 이름을 불러 주는 이가 있다는 거다. 나도 이제 안다.
  - id: garden.talk:guard
    on: talk:guard
    if:
      - done4
    do:
      - say: guard
        lines:
          - 이제 다 기억난다. 친구, 너를 이 정원의 명예 경비원으로 임명한다. 멍!
  - id: garden.talk:guard#2
    on: talk:guard
    if:
      - has:chip
    do:
      - emote: guard
        clip: Yes
      - say: guard
        lines:
          - 킁킁… 이 냄새는… 내 인식표다.
          - …기억났다. 나는 원래 그 공장을 지키던 경비견이었다. 정원으로 옮겨 온 뒤 인식표만 그곳에 남았지.
          - 고맙다, 친구. 이제 나는 내가 누구인지 안다.
      - clear: has:chip
      - set: done4
      - emote: guard
        clip: Dance
      - toast: ★ K-9이 자기가 누구인지 기억해 냈다 — 4장 「소속」의 절반. 공장 터 동쪽 숲에서 늑대 울음이 들린다
      - shells: 8
  - id: garden.talk:guard#3
    on: talk:guard
    if:
      - quest
      - "!has:bark"
      - "!done"
    do:
      - say: guard
        lines:
          - 토비에게 들었다. 꽃밭의 햄스터들 일이지.
          - 잘 들어라, 친구. 개의 목소리는 마음을 전한다.
          - 겁먹은 아이에게 큰 소리 하나는 "정신 차려, 괜찮아, 내가 여기 있어"라는 뜻이 된다.
          - 배에 힘을 주고 짧게, 한 번. 잿빛은 그 소리에 털려 나간다.
          - 단, 멀리까지 들린다. 다른 녀석들도 몰려올 테니 조심해라.
      - emote: guard
        clip: Yes
      - set: has:bark
      - toast: '짖기를 배웠다! — R (터치: "짖기" 버튼 · 게임패드: RT)'
  - id: garden.talk:guard#4
    on: talk:guard
    if:
      - has:bark
      - "!done"
    do:
      - say: guard
        lines:
          - 꽃밭은 남쪽이다. 짖고, 기다리고, 또 짖어라.
          - 한 번에 다 털어내려 하지 마라. 잿빛은 조금씩 걷힌다.
  - id: garden.talk:guard#5
    on: talk:guard
    if:
      - q4
    do:
      - say: guard
        lines:
          - 공장 터는 정원 남쪽 끝 숲길 너머다.
          - "조언: 높은 담 너머는 운동 모드로 공을 높이 — 담에서 여섯 걸음쯤 떨어져서 던져라."
          - 물 건너 먼 곳은 공격 모드로 공을 멀리 낮게.
  - id: garden.talk:guard#6
    on: talk:guard
    if:
      - done3
    do:
      - say: guard
        lines:
          - 친구, 섬의 등대 일은 들었다. 부탁이 하나 있다.
          - 나는 기억의 일부를 잃었다. 남쪽 옛 공장 터에 내 낡은 인식표가 있을 것이다. 그걸 보면 다 떠오를 것 같다.
          - 출입 허가를 내준다. 인식표를 찾아 다오.
      - set: q4
      - toast: 옛 공장 터 출입 허가를 받았다
  - id: garden.talk:guard#7
    on: talk:guard
    if:
      - done
    do:
      - say: guard
        lines:
          - "보고: 정원 이상 없음. 수고했다, 친구."
  - id: garden.talk:guard#8
    on: talk:guard
    if:
      - has:key
    do:
      - say: guard
        lines:
          - 킁킁. 그 열쇠에서 토비 냄새가 난다.
          - 창고 문은 왼쪽 위 돌담 건물이다.
  - id: garden.talk:guard#9
    on: talk:guard
    do:
      - say: guard
        lines:
          - 순찰 중이다. 멍.
          - 새로 왔나? 정원사 토비부터 만나 봐라. 꽃밭 가운데에 있다.
  - id: garden.crate:11,8
    on: crate:11,8
    do:
      - toast: 빈 상자였다 — 햄스터 털이 조금 묻어 있다
  - id: garden.crate:10,8
    on: crate:10,8
    do:
      - toast: 빈 상자였다
  - id: garden.pickup:key
    on: pickup:key
    do:
      - set: has:key
      - toast: 창고 열쇠를 얻었다
  - id: garden.pickup:gem
    on: pickup:gem
    do:
      - set: has:gem
      - toast: 붉은 빛 조각을 얻었다 — 손에 쥐니 따뜻하다
  - id: garden.door:7,5
    on: door:7,5
    if:
      - has:key
    do:
      - open:
          - 7
          - 5
      - clear: has:key
      - set: door
      - toast: 열쇠로 창고 문을 열었다
  - id: garden.door:7,5#2
    on: door:7,5
    do:
      - say: me
        lines:
          - 단단히 잠겨 있다. 열쇠가 필요하다.
  - id: garden.locked:factory
    on: locked:factory
    do:
      - say: me
        lines:
          - 숲길 너머에 녹슨 울타리가 있다. "출입 금지 — 경비견 K-9의 허가 필요"
  - id: garden.enter:room
    on: enter:room
    once: true
    do:
      - say: me
        lines:
          - 먼지 냄새가 나는 오래된 창고다. 안쪽에서 무언가 붉게 빛난다.
  # 38단계: 북쪽 끝 무지개 다리 쪽 길 — 여섯 빛깔을 모으기 전
  # 179단계: 여섯 빛깔을 모아도 잿빛 공장을 멈추기 전에는 막혀 있다
  - id: garden.locked:cloudfield#ash
    on: locked:cloudfield
    if: [done, ch2, done5, ch4, done3, ch6]
    do:
      - say: me
        lines:
          - 여섯 빛깔이 돌아왔는데 잿빛이 걷히기는커녕 더 짙어졌다.
          - 연기 냄새가 난다. 남쪽 숲길 너머… 옛 공장 터 안쪽 방이다.
  - id: garden.locked:cloudfield
    on: locked:cloudfield
    do:
      - say: me
        lines:
          - 북쪽 나무 사이로 무지개 다리의 발치가 보인다. 그 앞을 짙은 잿빛이 소용돌이치며 막고 있다.
          - (다리에 빛깔이 더 돌아와야 지나갈 수 있을 것 같다.)
  # 74단계: 정원에 온 사자 왕 라함 — 이야기가 나아갈수록 말이 바뀐다
  - id: garden.talk:raham_g
    on: talk:raham_g
    if:
      - "ch6"
    do:
      - say: raham_g
        lines:
          - "눈 덮인 산의 범 영감을 만났다지? 그 늙은 호랑이, 왕 중의 왕이다."
          - "…나도 언젠가 그렇게 늙고 싶군. 지킬 것을 지키면서."
  - id: garden.talk:raham_g#2
    on: talk:raham_g
    if:
      - "ch4"
    do:
      - say: raham_g
        lines:
          - "늑대 무리가 너를 받아들였다고? 흥, 그 거만한 늑대들이."
          - "…나도 사막에서 내 무리에게 처음으로 미안하다고 했다. 생각보다 목이 아프지 않더군."
  - id: garden.talk:raham_g#3
    on: talk:raham_g
    if:
      - "done5"
    do:
      - say: raham_g
        lines:
          - "저 언덕의 풍차가 다시 도는 소리가 여기까지 들린다. 기다림이 끝나는 소리지."
  - id: garden.talk:raham_g#4
    on: talk:raham_g
    do:
      - say: raham_g
        lines:
          - "왔구나, 보리. 사막을 떠나 본 건 처음이다. 왕은 자리를 비우면 안 된다고 믿었지."
          - "그런데 고맙다는 말을 하고 나니… 발이 가벼워지더군. 네가 다니는 길을 보러 왔다."
          - "이 돌 위가 사막의 바위 왕좌만큼은 아니어도 볕이 좋구나."
  # 88단계: 우체부 웰시코기 다람 — 잿빛 안개로 멈췄던 편지 셋(미나 · 하람 · 루)
  # 100단계: 명예 집배원에게 한 번 더 — 눈 덮인 산 우체국으로 가는 우편 가방
  # 107단계: 다리 너머에서 온 답장 — 다리를 건넌 뒤 다람이 제일 먼저 전하는 보리네 가족의 편지
  - id: garden.talk:corgi#home
    on: talk:corgi
    once: true
    if:
      - crossed
    do:
      - emote: corgi
        clip: Dance
      - say: corgi
        lines:
          - 보리! 제일 먼저 알려 준다고 했지? 다리 너머에서 답장이 왔어!
          - 받는 이는 보리, 보낸 이는… 보리네 가족이래. 무지개 다리 우체통으로 왔어.
      - say: me
        lines:
          - (편지에서 우리 집 냄새가 났다. 햇볕에 말린 방석 냄새.)
      - say: mom
        mark: "♥"
        lines:
          - 보리야, 잘 지내니? 엄마는 요즘 아침마다 네 방석 옆에서 커피를 마셔. 거기가 제일 따뜻하더라.
      - say: dad
        lines:
          - 산책길 벤치에 네 이름을 새겨 뒀다. 지나가는 개들이 꼭 거기서 한참 냄새를 맡더라.
      - say: kid
        lines:
          - 보리야! 약속 잊지 마. 나 천천히 갈게. 그동안 친구 많이 사귀어!
      - say: me
        lines:
          - (편지를 몇 번이고 다시 읽었다. 꼬리가 저절로 흔들렸다.)
      - set: has:homeletter
      - toast: 가족의 편지를 받았다
  # 108단계: 보리의 답장 — 추억 셋을 떠올리고(웅크려 앉기) 다람에게 발도장 편지를 맡긴다
  - id: garden.talk:corgi#repsent
    on: talk:corgi
    once: true
    if:
      - rep:sent
    do:
      - say: corgi
        lines:
          - 발도장 편지, 무지개 다리 우체통에 내 손으로 넣었어. 우체통이 반짝 빛나더라!
          - 다리 너머 우편길은 느리대. 그래도 꼭 닿아. 우체부가 보증해!
  - id: garden.talk:corgi#repsend
    on: talk:corgi
    if:
      - rep:ask
      - rep1
      - rep2
      - rep3
    do:
      - say: corgi
        lines:
          - 쓸 말, 다 떠올랐어? 그럼 여기 — 앞발에 잉크를 묻히고, 꾹!
      - say: me
        lines:
          - (아빠에게 — 그 벤치 냄새, 맡으러 갈게.)
          - (엄마에게 — 방석은 거기 그대로 둬. 햇볕 좋은 자리.)
          - (아이에게 — 천천히 와. 공 물고 기다릴게.)
          - (글씨는 하나도 없다. 발도장 하나. 그래도 다 들어 있다.)
      - say: corgi
        lines:
          - 완벽한 편지야. 이건 내가 직접 다리 너머 우체통까지 날라 줄게!
      - clear: rep:ask
      - set: rep:sent
      - toast: 발도장 편지를 다람에게 맡겼다
  - id: garden.talk:corgi#rephint
    on: talk:corgi
    if:
      - rep:ask
    do:
      - say: corgi
        lines:
          - 가족이랑 함께했던 자리를 떠올려 봐. 정원 연못 남쪽 산책길, 바닷가 마을 바다가 보이는 기슭, 바람 언덕 서쪽 둔덕 위.
          - 거기서 은밀 모드(4)로 Space를 눌러 가만히 웅크리고 있으면(3초) 쓸 말이 떠오를 거야.
  - id: garden.talk:corgi#repask
    on: talk:corgi
    if:
      - has:homeletter
      - "!rep:sent"
      - "!far:bag"
      - "!snow:bag"
      - "!snow:post"
    do:
      - say: corgi
        lines:
          - 답장 쓸 거지? …아, 글씨를 못 쓰는구나. 괜찮아! 우체부들 사이에선 발도장이 제일 진한 서명이야.
          - 대신 쓸 말을 먼저 떠올려 와. 가족이랑 함께했던 자리 셋 — 정원 연못 남쪽 산책길, 바닷가 기슭, 바람 언덕 서쪽 둔덕.
          - 은밀 모드(4)로 가만히 웅크리고 있으면(3초) 생각날 거야.
      - set: rep:ask
      - toast: 가족에게 보낼 답장 — 추억의 자리 셋에서 웅크려 떠올리자
  # 104단계: 명예 집배원의 마지막 가방 — 멀리 가는 편지 셋(범 · 부엉이 · 라함)
  - id: garden.talk:corgi#fardone
    on: talk:corgi
    once: true
    if:
      - far:done
    do:
      - say: corgi
        lines:
          - 범 할아버지가 목도리 하고 찍은 발도장 답장이 왔어! 부엉이랑 라함 왕도 답장을 보냈고.
          - 이제 들판 어디든 편지가 다녀. 그 길을 다 네가 열었어, 보리.
  - id: garden.talk:corgi#far
    on: talk:corgi
    if:
      - far:bag
      - far:beom
      - far:owl
      - far:raham
    do:
      - emote: corgi
        clip: Dance
      - say: corgi
        lines:
          - 눈 덮인 산 · 깊은 숲 · 바람 협곡까지! 내 다리로는 일 년은 걸렸을 거야.
          - 이건 마지막 배달 삯이야. 그리고 이 우체부 모자 깃털 — 명예 집배원의 표시야. 멍!
      - clear: far:bag
      - set: far:done
      - shells: 7
      - toast: 멀리 가는 편지 셋을 모두 전했다!
  - id: garden.talk:corgi#farhint
    on: talk:corgi
    if:
      - far:bag
    do:
      - say: corgi
        lines:
          - 눈 덮인 산 늙은 호랑이 범에게 솜솜의 목도리 소포, 깊은 숲 부엉이에게 코리의 편지, 바람 협곡 사자 왕 라함에게 콩의 그림 편지야.
  - id: garden.talk:corgi#snowdone
    on: talk:corgi
    once: true
    if:
      - snow:done
    do:
      - emote: corgi
        clip: Dance
      - say: corgi
        lines:
          - 펭달이 산 우편길이 열렸대! 아기 펭귄들 답장이 벌써 한 묶음 내려왔어.
          - 역시 명예 집배원이야. 멍!
  - id: garden.talk:corgi#snow
    on: talk:corgi
    if:
      - snow:bag
    do:
      - say: corgi
        lines:
          - 그 가방은 눈 덮인 산 우체국장 펭귄 펭달에게! 산 오두막 동쪽 빨간 우체통 옆에 있어.
  - id: garden.talk:corgi#farask
    on: talk:corgi
    if:
      - snow:done
      - "!far:done"
    do:
      - say: corgi
        lines:
          - 명예 집배원, 마지막 부탁이야! 멀리 가는 편지가 셋 모였어.
          - 솜솜이 범 할아버지께 뜬 목도리 소포, 도서관 코리가 부엉이에게 쓴 편지, 막내 콩이 라함 왕께 그린 그림 편지.
          - 눈 덮인 산 · 깊은 숲 · 바람 협곡 — 내 짧은 다리로는 꿈도 못 꿔. 부탁해!
      - set: far:bag
      - toast: 멀리 가는 편지 셋을 받았다 — 범 · 부엉이 · 라함에게
  - id: garden.talk:corgi#snowask
    on: talk:corgi
    if:
      - mail:done
      - "!snow:post"
      - "!snow:done"
    do:
      - say: corgi
        lines:
          - 명예 집배원! 부탁이 하나 더 있어. 눈 덮인 산 우체국으로 가는 우편 가방이야.
          - 산 위로는 내 짧은 다리가 눈에 다 파묻혀서… 우체국장 펭귄 펭달에게 전해 줄래?
      - set: snow:bag
      - toast: 설산 우편 가방을 받았다 — 눈 덮인 산 우체국장 펭달에게
  - id: garden.talk:corgi
    on: talk:corgi
    if:
      - "crossed"
      - mail:done
    do:
      - say: corgi
        lines:
          - 그 편지, 벌써 닳도록 읽었지? 다리 너머로도 길이 있다는 걸 이제 알았어.
          - 답장 쓸 거면 언제든 맡겨! 우체부 인생에서 제일 멋진 배달이었어.
  - id: garden.talk:corgi#2
    on: talk:corgi
    if:
      - mail:done
    do:
      - say: corgi
        lines:
          - 요즘 내 가방이 다시 무거워졌어. 좋은 일이지! 편지가 다닌다는 건 길이 열렸다는 거니까.
  - id: garden.talk:corgi#3
    on: talk:corgi
    if:
      - has:mail
      - mail:mina
      - mail:mill
      - mail:ru
    do:
      - emote: corgi
        clip: Dance
      - say: corgi
        lines:
          - 셋 다 전했어? 와, 내 짧은 다리로는 한 달은 걸렸을 거야!
          - 이건 우편 배달 삯이야. 그리고 이제 너도 명예 집배원이야. 멍!
      - clear: has:mail
      - set: mail:done
      - shells: 6
      - toast: 편지 셋을 모두 전했다!
  - id: garden.talk:corgi#4
    on: talk:corgi
    if:
      - has:mail
    do:
      - say: corgi
        lines:
          - 편지는 셋이야. 바닷가 마을 어부 미나, 바람 언덕 풍차지기 하람, 등대섬 등대지기 루.
          - 받는 이에게 말을 걸면 전해져. 다 전하면 나한테 와 줘!
  - id: garden.talk:corgi#5
    on: talk:corgi
    do:
      - emote: corgi
        clip: Wave
      - say: corgi
        lines:
          - 멍! 나는 들판 우체부 웰시코기 다람. 다리는 짧아도 길은 다 알아!
          - 잿빛 안개 때문에 길이 막혀서 편지가 잔뜩 쌓였어… 안개가 걷힌 곳부터 다시 돌리는 중이야.
          - 그런데 바닷가랑 바람 언덕이랑 등대섬까지는 내 짧은 다리로 너무 멀어. 이 셋만 대신 전해 줄 수 있어?
      - set: has:mail
      - toast: 편지 꾸러미를 받았다 — 미나 · 하람 · 루에게 전하자
  # 91단계: 노을 마을 수문장 해태 해솔(상상의 동물) — 북쪽 무지개 다리 문. 여섯 빛깔이 모이면 문을 여는 의식(haetae:bow)
  - id: garden.talk:haetae
    on: talk:haetae
    if:
      - crossed
    do:
      - say: haetae
        lines:
          - 다리를 건넜다 돌아온 개는 천 년 동안 처음이다. 방울이 저절로 울리더군.
          - 너는 옳고 그름보다 먼저 마음을 가렸다. 그것이 내가 가르칠 수 없는 것이지.
  - id: garden.talk:haetae#bow
    on: talk:haetae
    if:
      - haetae:bow
    do:
      - say: haetae
        lines:
          - 문은 열렸다. 마지막 빛깔, 보랏빛은 다리 발치의 구름 목장에 있다.
          - 그곳의 잿빛은 싸워서 걷히지 않는다. 곁에 앉아 기다려 주어라.
  - id: garden.talk:haetae#open
    on: talk:haetae
    if:
      - done
      - ch2
      - done5
      - ch4
      - done3
      - ch6
    once: true
    do:
      - emote: haetae
        clip: Yes
      - say: haetae
        lines:
          - 빨강, 주황, 노랑, 초록, 파랑, 남색… 여섯 빛깔이 네 발자국에 묻어 있구나.
          - 나는 해태 해솔. 옳은 자와 그른 자를 가려 이 문을 지켜 왔다. 너를 가릴 까닭은 이제 없다.
          - 노을 마을의 수문장으로서 무지개 다리의 문을 연다. 이 방울 소리를 잊지 마라 — 길을 잃으면 다시 울릴 것이다.
          - 다만 문 너머의 잿빛은 내가 삼킬 수 있는 불이 아니다. 잊힌 것들이 타는 연기지. 옛 공장 깊은 곳에서 올라온다.
      - set: haetae:bow
      - shells: 7
      - toast: 수문장 해태 해솔이 무지개 다리의 문을 열어 주었다
  - id: garden.talk:haetae#2
    on: talk:haetae
    if:
      - done
    do:
      - say: haetae
        lines:
          - 빛깔이 하나씩 돌아오는구나. 다리 위에 그 빛이 번지는 것이 여기서도 보인다.
          - 나는 해태 해솔. 옳고 그름을 가리는 짐승이자 불을 삼켜 마을을 지키는 수문장이다.
          - 여섯 빛깔을 모아 오너라. 그때 이 문을 열어 주겠다.
  - id: garden.talk:haetae#3
    on: talk:haetae
    do:
      - say: haetae
        mark: "!"
        lines:
          - 멈춰라, 어린 개야. 이 너머는 무지개 다리, 아직 네가 갈 곳이 아니다.
          - 너는 아직 잿빛이 무섭구나. 먼저 정원사 토비에게 가서 네가 할 일을 묻거라.

  # ── 98단계: 아기 두더지 꼬물(정원 연못가 둔덕) — 둔덕 앞에서 짖으면 고개를 내밀고, 말을 걸면 땅굴로 엄마에게 ──
  - id: garden.bark:mh1
    on: bark:mh1
    if:
      - mole:ask
      - "!mk1"
    do:
      - set: mk1
      - toast: 흙이 들썩 — 아기 두더지가 고개를 내밀었다
  - id: garden.talk:molek1p
    on: talk:molek1p
    do:
      - say: molek1p
        lines:
          - 깜짝이야! 굴을 파다 보니 엄마 냄새가 하나도 안 나서… 여기가 어디야?
          - 엄마가 정원에서 기다린다고? 땅굴로 금방 갈게. 고마워, 멍멍이!
      - set: mk1h
      - toast: 아기 두더지 꼬물가 땅굴로 엄마에게 돌아갔다

  # ── 98단계: 눈이 나쁜 엄마 두더지 꼼지 ──
  # ── 130단계: 두더지 잡기 — 구멍에서 고개를 내민 아기에게 닿기(src/whack.ts, 아기 셋을 찾아 준 뒤) ──
  - id: garden.talk:mole#whackon
    on: talk:mole
    if:
      - whack:on
    do:
      - say: mole
        lines:
          - 서쪽 풀밭 구멍 여섯 개 보이지? 그 둘레에 들어서면 아이들이 숨바꼭질을 시작할 거야.
  - id: garden.talk:mole#whackwon
    on: talk:mole
    if:
      - whack:won
      - whack:ask
    do:
      - emote: mole
        clip: Wave
      - say: mole
        lines:
          - 아이들이 또 놀자고 굴 속에서 꼼지락대네. 한 판 더 해 줄래?
      - set: whack:on
  - id: garden.talk:mole#whack
    on: talk:mole
    if:
      - whack:ask
    do:
      - emote: mole
        clip: Yes
      - say: mole
        mark: "♥"
        lines:
          - 고마워! 서쪽 풀밭에 아이들이 구멍을 여섯 개 파 놨어. 그 둘레에 들어서면 셋을 세고 시작이야.
          - 아이들이 구멍에서 고개를 쏙 내밀었다가 금방 쏙 들어가. 내민 동안 그 구멍 곁에 닿으면 잡은 거야.
          - 30초 안에 열 번 잡으면 네가 이겨. 갈수록 빨라지니까 2 운동 모드로 뛰는 게 좋을걸?
      - set: whack:on
  - id: garden.talk:mole
    on: talk:mole
    if:
      - mole:done
    do:
      - say: mole
        lines:
          - 셋 다 내 곁에 있어. 눈은 나빠도 냄새랑 숨소리로 다 알지.
          - 땅 밑 일은 우리한테 맡겨. 네 발밑이 늘 단단하도록 굴을 잘 다져 둘게.
          - 그런데 아이들이 너랑 놀고 싶대. 구멍에서 고개 내밀기 놀이 — 두더지 잡기 말이야. 해 줄래? (한 번 더 말 걸기)
      - set: whack:ask
  - id: garden.talk:mole#done
    on: talk:mole
    if:
      - mk1h
      - mk2h
      - mk3h
    once: true
    do:
      - emote: mole
        clip: Yes
      - say: mole
        lines:
          - 꼬물이, 꼬순이, 꼬미… 셋 다 왔구나! 아이고, 흙투성이들.
          - 나는 앞이 잘 안 보여서 짖는 소리만 듣고 기다렸어. 정말 고마워, 보리.
          - 굴을 파다 주운 반짝이는 것들이야. 우리한텐 쓸모가 없으니 너 가져.
      - set: mole:done
      - shells: 6
      - toast: 아기 두더지 셋이 모두 엄마 곁에 돌아왔다!
  - id: garden.talk:mole#ask
    on: talk:mole
    if:
      - mole:ask
    do:
      - say: mole
        lines:
          - 하나는 정원 연못가, 하나는 바닷가 모래밭, 하나는 바람 언덕 풍차 아래쯤에서 흙 냄새가 났어.
          - 흙더미 둔덕 앞에서 크게 짖어 줘(R). 그 소리를 들으면 고개를 내밀 거야.
  - id: garden.talk:mole#2
    on: talk:mole
    if:
      - done
    do:
      - emote: mole
        clip: Wave
      - say: mole
        lines:
          - 거기 누구야? 미안, 나는 눈이 나빠서 얼굴이 잘 안 보여. 엄마 두더지 꼼지야.
          - 우리 아기 셋이 굴을 파고 놀다가 너무 멀리 가 버렸어. 정원, 바닷가, 바람 언덕… 흙 위로 둔덕이 솟은 데가 있을 거야.
          - 둔덕 앞에서 크게 짖어 주면 아기들이 소리를 듣고 고개를 내밀 거야. 부탁해!
      - set: mole:ask
      - toast: 정원 · 바닷가 · 바람 언덕의 두더지 둔덕 앞에서 짖자(R)
  - id: garden.talk:mole#3
    on: talk:mole
    do:
      - say: mole
        lines:
          - 거기 누구야? 나는 눈이 나빠서… 목소리를 들려주면 알아볼 텐데.
          - 크게 짖을 줄 알게 되면 다시 와 줘. 부탁할 일이 있어.
  - id: garden.talk:molek1
    on: talk:molek1
    do:
      - say: molek1
        lines:
          - 엄마 곁이 제일 좋아. 다음엔 엄마 냄새가 나는 데까지만 팔 거야.
  - id: garden.talk:molek2
    on: talk:molek2
    do:
      - say: molek2
        lines:
          - 엄마 곁이 제일 좋아. 다음엔 엄마 냄새가 나는 데까지만 팔 거야.
  - id: garden.talk:molek3
    on: talk:molek3
    do:
      - say: molek3
        lines:
          - 엄마 곁이 제일 좋아. 다음엔 엄마 냄새가 나는 데까지만 팔 거야.
  # 108단계: 보리의 답장 — 추억 자리에서 웅크려 떠올리기
  - id: garden.sit:memwalk
    on: sit:memwalk
    if:
      - rep:ask
      - "!rep1"
    do:
      - say: me
        lines:
          - (여기 앉으니 생각난다. 아빠랑 저녁마다 걷던 길. 아빠는 꼭 벤치에 앉아 내 귀를 만졌다.)
          - (아빠에게 쓸 말이 생겼다 — 그 벤치 냄새, 맡으러 갈게.)
      - set: rep1
      - toast: 아빠와의 추억을 떠올렸다
  # ── 119단계: 콩의 언니 알밤 · 오빠 깨알과 줄넘기 — 2 운동 모드 Space로 줄이 발밑을 지날 때 뛰어 열 번(src/rope.ts, 1장 뒤) ──
  - id: garden.talk:hamr1#on
    on: talk:hamr1
    if:
      - rope:on
    do:
      - say: hamr1
        lines:
          - 줄 가운데로 들어와! 줄이 발밑으로 올 때 폴짝!
  - id: garden.talk:hamr1#won
    on: talk:hamr1
    if:
      - rope:won
    do:
      - say: hamr1
        lines:
          - 또 할래? 깨알이가 이번엔 더 빨리 돌린대. 들어와!
      - set: rope:on
  - id: garden.talk:hamr1
    on: talk:hamr1
    if:
      - done
    do:
      - emote: hamr1
        clip: Wave
      - say: hamr1
        lines:
          - 안녕, 멍멍이! 나는 콩의 언니 알밤, 저기 끝은 오빠 깨알이야. 안개가 걷혀서 우리도 나와 놀 수 있게 됐어.
          - 콩이랑 하던 줄넘기를 해 볼래? 우리가 줄을 돌릴 테니 두 사람 사이 가운데로 들어와.
          - 줄이 발밑을 지날 때 폴짝 뛰어야 해(2 운동 모드에서 Space). 땅에 발이 붙어 있으면 걸려! 한 번 넘을 때마다 조금씩 빨라져. 열 번이면 줄넘기 왕!
      - set: rope:on
  # ── 138단계: 깨알의 부탁 — 콩이 심은 새싹 다섯에 연못가에서 물을 길어 주기(src/sprout.ts, 1장 뒤) ──
  - id: garden.talk:hamr2#sprouton
    on: talk:hamr2
    if:
      - sprout:on
    do:
      - say: hamr2
        lines:
          - 연못 북쪽 가 파란 고리에서 물을 길어! 고개 숙인 새싹부터 먼저야.
  - id: garden.talk:hamr2#sproutwon
    on: talk:hamr2
    if:
      - sprout:won
      - sprout:ask
    do:
      - emote: hamr2
        clip: Wave
      - say: hamr2
        lines:
          - 새싹들이 또 목마르대! 한 번 더 부탁해도 돼?
      - set: sprout:on
  - id: garden.talk:hamr2#sprout
    on: talk:hamr2
    if:
      - sprout:ask
    do:
      - emote: hamr2
        clip: Yes
      - say: hamr2
        lines:
          - 콩이 서쪽 빈터에 해바라기 새싹 다섯 포기를 심었거든. 그런데 오늘 햇볕이 너무 세서 금방금방 말라.
          - 연못 북쪽 가 파란 고리에 서면 물뿌리개가 차. 세 번 줄 만큼이야. 고개를 숙인 새싹 곁에 서면 물을 줘.
          - 40초 동안 하나도 안 시들게 지켜 줘! 새싹마다 마르는 빠르기가 달라. 2 운동 모드로 달리면 편할 거야.
      - set: sprout:on
  - id: garden.talk:hamr2
    on: talk:hamr2
    if:
      - done
    do:
      - say: hamr2
        lines:
          - 나는 깨알. 줄 돌리는 건 내가 정원에서 제일 잘해! 콩은 아직 세 번밖에 못 넘어. 줄넘기는 알밤 언니한테 말 걸어.
          - 아 참, 콩이 심은 새싹들이 목말라해. 물 좀 같이 줄래? (한 번 더 말 걸기)
      - set: sprout:ask
  - id: garden.rope:trip
    on: rope:trip
    if:
      - rope:on
    do:
      - clear: rope:on
      - emote: hamr2
        clip: No
      - say: hamr2
        mark: "!"
        lines:
          - 앗, 걸렸다! 줄이 발밑에 올 때 뛰어야 해 — 땅을 스치는 소리가 나기 직전에!
          - 다시 하려면 알밤 언니한테 말 걸어.
  - id: garden.rope:out
    on: rope:out
    if:
      - rope:on
    do:
      - clear: rope:on
      - say: hamr1
        lines:
          - 어디 가! 줄 밖으로 나가면 끝이야. 다시 하려면 말 걸어 줘.
  - id: garden.rope:win
    on: rope:win
    if:
      - rope:on
      - "!rope:won"
    do:
      - clear: rope:on
      - emote: hamr1
        clip: Dance
      - emote: hamr2
        clip: Dance
      - say: hamr1
        lines:
          - 열! 우와, 진짜 열 번이나 넘었어! 콩한테 자랑해야지.
          - 이건 우리 셋이 꽃밭에서 모은 조가비야. 줄넘기 왕한테 줄게!
      - shells: 5
      - set: rope:won
      - toast: 알밤 · 깨알과 줄넘기 열 번!
  - id: garden.rope:win#2
    on: rope:win
    if:
      - rope:on
    do:
      - clear: rope:on
      - emote: hamr2
        clip: ThumbsUp
      - say: hamr2
        lines:
          - 또 열 번! 이제 내 팔이 먼저 지치겠어.
  - id: garden.whack:win
    on: whack:win
    once: true
    do:
      - clear: whack:on
      - emote: mole
        clip: Dance
      - say: molek1
        lines:
          - 으앙, 열 번이나 잡혔어! 보리 형아는 눈 감고도 우리 냄새를 맡나 봐.
      - say: mole
        lines:
          - 호호, 아이들이 이렇게 신난 건 처음이야. 이건 굴을 파다 나온 반짝이 조가비야. 받아 줘.
      - shells: 5
      - set: whack:won
      - toast: 두더지 잡기 — 30초 안에 열 번 잡았다!
  - id: garden.whack:win#2
    on: whack:win
    do:
      - clear: whack:on
      - emote: mole
        clip: ThumbsUp
      - say: molek1
        lines:
          - 또 잡혔다! 다음엔 더 빨리 숨을 거야!
  - id: garden.sprout:win
    on: sprout:win
    once: true
    do:
      - clear: sprout:on
      - emote: hamr2
        clip: Dance
      - say: hamr2
        lines:
          - 다섯 포기 다 살았어! 콩이 보면 엄청 좋아하겠다.
          - 이거 줄 돌리고 모은 조가비야. 해바라기가 피면 씨앗도 나눠 줄게!
      - shells: 5
      - set: sprout:won
      - toast: 콩의 새싹 다섯 포기를 지켜 냈다!
  - id: garden.sprout:win#2
    on: sprout:win
    do:
      - clear: sprout:on
      - say: hamr2
        lines:
          - 또 다 살렸네! 너는 정원사 토비 아저씨 다음가는 물 주기 명수야.
  - id: garden.flw:win
    on: flw:win
    once: true
    do:
      - clear: flw:on
      - emote: toby
        clip: Dance
      - say: toby
        mark: "♥"
        lines:
          - 여섯 송이 모두! 정원 구석구석에 꽃 냄새가 퍼졌어. 다들 너한테 고맙대.
          - 이건 꽃 값으로 받은 조가비야. 배달부 몫이지!
      - shells: 5
      - set: flw:won
      - toast: 토비의 꽃 배달 — 여섯 송이를 모두 배달했다!
  - id: garden.flw:win#2
    on: flw:win
    do:
      - clear: flw:on
      - say: toby
        lines:
          - 또 다 배달했네! 이러다 정원에 꽃이 모자라겠어.
  # ── 154단계: 부엉이의 기억 길 건너기 — 4장 뒤 숲의 현자 부엉이가 다리 문 곁에 온다(src/memwalk.ts) ──
  - id: garden.talk:owl_g#mwon
    on: talk:owl_g
    if:
      - mw:on
    do:
      - say: owl_g
        lines:
          - 노란 발판에 서면 길이 켜진다. 금빛 차례를 마음에 새기고, 꺼지면 그대로 밟아 가거라.
  - id: garden.talk:owl_g#mwwon
    on: talk:owl_g
    if:
      - mw:won
      - mw:ask
    do:
      - emote: owl_g
        clip: Wave
      - say: owl_g
        lines:
          - 허허, 또 왔느냐. 기억은 쓸수록 단단해지지. 한 번 더 걸어 보겠느냐?
      - set: mw:on
  - id: garden.talk:owl_g#mw
    on: talk:owl_g
    if:
      - mw:ask
    do:
      - emote: owl_g
        clip: Yes
      - say: owl_g
        lines:
          - 내 곁 풀밭에 돌판 열두 장이 보이느냐. 노란 발판에 서면 길이 한 칸씩 금빛으로 켜졌다가 꺼진단다.
          - 꺼지면 켜졌던 차례대로 밟아 북쪽 끝까지 건너거라. 밟은 길로 되돌아가는 건 괜찮지만, 길이 아닌 돌을 밟으면 삐끗이다.
          - 세 갈래 길을 다 건너면 된다. 세 번 삐끗하면 처음부터 — 서두르지 말고.
      - set: mw:on
  - id: garden.talk:owl_g
    on: talk:owl_g
    do:
      - say: owl_g
        lines:
          - 숲에서 보던 멍멍이로구나. 무지개 다리 문이 궁금해 구경 왔단다.
          - 다리를 건너려면 돌아올 길도 기억해야 하는 법. 내가 내는 기억 길 시험을 건너 보겠느냐?
      - set: mw:ask
  - id: garden.mw:win
    on: mw:win
    once: true
    do:
      - clear: mw:on
      - emote: owl_g
        clip: Yes
      - say: owl_g
        lines:
          - 세 갈래 길을 모두 건넜구나. 한 번 본 길을 잊지 않는 것 — 집으로 가는 길도 그렇게 기억하거라.
          - 숲에서 모아 둔 조가비다. 받아 두렴.
      - shells: 5
      - set: mw:won
      - toast: 부엉이의 기억 길을 모두 건넜다!
  - id: garden.mw:win#2
    on: mw:win
    do:
      - clear: mw:on
      - say: owl_g
        lines:
          - 또 건넜구나. 이 길도 네 발이 기억하겠다.
`,Tr=`# 바닷가 마을(harbor) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 86
scene: harbor
rules:
  - id: harbor.talk:nuul
    on: talk:nuul
    if:
      - "!met:nuul"
    do:
      - say: nuul
        lines:
          - 어, 너구나! 동굴에서 내 잿빛을 털어 준 친구.
          - 안개 속에 있을 땐 아무것도 기억나지 않았어. 그냥… 춥고, 화가 났어.
          - 이제 마을에서 물약 가게를 열었어. 값은 조가비로 받아 — 바닷가 모래밭이나 상자 속에서 찾을 수 있어.
          - 잿빛 털뭉치를 주우면 가져와. 안개를 걷어 내는 약에 쓰거든, 좋은 값에 살게!
      - set: met:nuul
      - shop: nuul
  - id: harbor.talk:nuul#2
    on: talk:nuul
    do:
      - say: nuul
        mark: "?"
        lines:
          - 어서 와! 오늘은 뭐가 필요해?
      - shop: nuul
  - id: harbor.talk:mulgyeol
    on: talk:mulgyeol
    if:
      - "!daily:mulgyeol"
    do:
      - say: mulgyeol
        lines:
          - 마침 잘 왔어! 아침 그물이 엉켜서 말이야… 같이 풀어 줄래?
          - (둘이서 그물을 풀고 생선 상자를 날랐다)
          - 휴, 덕분에 금방 끝났다! 품삯이야. 내일도 일손이 필요하면 부를게.
      - shells: 4
      - set: daily:mulgyeol
      - emote: mulgyeol
        clip: Wave
  - id: harbor.talk:mulgyeol#2
    on: talk:mulgyeol
    if:
      - done3
    do:
      - say: mulgyeol
        lines:
          - 등대가 다시 켜진 뒤로 밤바다가 무섭지 않아.
          - 미나 누나가 그러는데, 불빛이 있으면 길 잃은 배도 돌아온대. 우리처럼.
  - id: harbor.talk:mulgyeol#3
    on: talk:mulgyeol
    do:
      - say: mulgyeol
        lines:
          - 요즘 미나 누나네 부두에서 그물을 나르고 있어. 늑대 코가 생선 냄새엔 최고거든!
          - 등대섬에 가려면 부두 끝에서 누나에게 배를 태워 달라고 해. 밤에는 섬의 늑대들이 멀리 못 봐.
      - emote: mulgyeol
        clip: Yes
  - id: harbor.talk:dotori
    on: talk:dotori
    if:
      - "!met:dotori"
    do:
      - say: dotori
        lines:
          - 어서 와! 나는 도토리, 이 마을 간식 담당이야!
          - 볼주머니에 늘 뭔가 넣고 다녀서… 어느새 가게가 됐지 뭐야. 헤헤.
          - 꿀 비스킷을 먹으면 발이 빨라지고, 구운 생선을 먹으면 마법이 쑥쑥 차올라. 배고프면 주먹밥!
      - set: met:dotori
      - shop: snack
  - id: harbor.talk:dotori#2
    on: talk:dotori
    do:
      - say: dotori
        lines:
          - 방금 구웠어! 따끈따끈해.
      - shop: snack
  # 102단계: 빛의 물길을 따라 닿은 밤
  - id: harbor.arrive#way
    on: arrive
    once: true
    if:
      - sq:way
    do:
      - say: me
        lines:
          - (뱃전을 따라 파란 빛 넷이 끝까지 따라왔다. 부두에 닿자 빛이 하나씩 깜빡이고는 등대섬 쪽으로 돌아갔다.)
          - (등대는 먼 바다를, 루미 가족은 가까운 물길을. 밤바다가 하나도 무섭지 않았다.)
      - shells: 3
      - toast: 빛의 물길을 건넜다
  - id: harbor.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 바다 냄새! 부두 끝에 누가 서 있다.
  # 55단계: 뒤 장을 마친 뒤 미나 — 다리를 건넌 뒤 · 6장(등대 뒤)
  # 88단계: 우체부 다람의 편지 — 편지 꾸러미가 있으면 먼저 전한다
  - id: harbor.talk:mina#mail
    on: talk:mina
    if:
      - has:mail
      - "!mail:mina"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 편지를 건넸다.)
      - say: mina
        lines:
          - 나한테 편지가? …어머, 바다 건너 사는 언니 글씨야! 잿빛 안개 때문에 소식이 끊겼었는데.
          - "\\"미나야, 그물 손질은 여전히 엉망이니?\\" …흥, 여전하네. 고마워, 보리!"
      - set: mail:mina
      - toast: 미나에게 편지를 전했다
  - id: harbor.talk:mina#6
    on: talk:mina
    if:
      - "crossed"
    do:
      - say: mina
        lines:
          - 다리 너머 소식은 바다에도 닿았어. 어젯밤 파도가 일곱 빛깔로 반짝이더라.
          - 배는 언제든 띄워 줄게. 등대섬 루한테도 안부 전해 줘.
  - id: harbor.talk:mina#7
    on: talk:mina
    if:
      - "ch6"
      - "done3"
    do:
      - say: mina
        mark: "♥"
        lines:
          - 눈 덮인 산에서 아기 펭귄들을 구했다며? 구조대장 바우가 고맙다고 말린 생선을 한 상자 보내왔어!
          - …아, 섬에 가고 싶으면 말만 해.
  - id: harbor.talk:mina
    on: talk:mina
    if:
      - done3
    do:
      - say: mina
        mark: "♥"
        lines:
          - 어젯밤 등대 불빛 봤어? 이제 밤에도 배를 띄울 수 있어. 정말 고마워!
          - "참, 그 회색 목도리! 핍네 집 오라 할머니는 뜨개질 솜씨가 좋아. 다리에 돌아온 빛깔로 물들여 달라고 해 봐."
  - id: harbor.talk:mina#2
    on: talk:mina
    if:
      - done2
    do:
      - say: mina
        mark: "♥"
        lines:
          - 진주 덕분에 올해 고기잡이는 걱정 없겠어. 고마워!
          - 그런데 요즘 남쪽 등대섬 불이 꺼져 있어. 등대지기 할아버지가 걱정돼.
          - 내 배로 데려다줄게. 꽉 잡아!
      - toast: 미나의 배를 타고 등대섬으로
      - go: island
        at:
          - 10.5
          - 16.5
        heading: 3.141592653589793
        via: boat
  - id: harbor.talk:mina#3
    on: talk:mina
    if:
      - has:pearl
    do:
      - emote: mina
        clip: Yes
      - say: mina
        lines:
          - 이 빛… 동굴의 진주가 맞아!
          - 바다에 돌려주면 물고기들이 다시 돌아올 거야. 정말 고마워.
      - clear: has:pearl
      - set: done2
      - emote: mina
        clip: Dance
      - toast: ★ 바다의 진주를 되찾았다 — 5장 「책임」의 절반. 이제 등대섬으로
      - shells: 8
  - id: harbor.talk:mina#4
    on: talk:mina
    if:
      - q2
    do:
      - say: mina
        lines:
          - 동굴은 마을 북쪽 절벽 사이 길로 가면 돼. 등불을 꼭 들고 가!
          - 안에 잿빛에 물든 늑대들이 돌아다닌대. 짖기나 테니스공, 박치기로 잿빛을 털어내 줘!
  - id: harbor.talk:mina#5
    on: talk:mina
    do:
      - emote: mina
        clip: Wave
      - say: mina
        lines:
          - 어서 와, 여행자. 나는 어부 미나야.
          - 요즘 물고기가 통 안 잡혀. 북쪽 동굴 깊은 곳의 진주가 바다를 지켜 준다는데…
          - 동굴이 너무 어두워서 나는 못 들어가겠어. 이 등불을 줄게. 진주를 찾아다 줄래?
      - set: q2
      - set: has:lantern
      - toast: 등불을 얻었다
  # ── 145단계: 꼬마 핍의 "핍이 말하길" — 앞에 "핍이 말하길"이 붙을 때만 몸짓 따라 하기(src/says.ts, 2장 뒤) ──
  - id: harbor.talk:pip#sayson
    on: talk:pip
    if:
      - says:on
    do:
      - say: pip
        lines:
          - 내 앞 노란 발판에 서! "핍이 말하길"이 붙을 때만 따라 하는 거야!
  - id: harbor.talk:pip#sayswon
    on: talk:pip
    if:
      - says:won
      - says:ask
    do:
      - emote: pip
        clip: Wave
      - say: pip
        lines:
          - 이번엔 더 헷갈리게 할 거야! 한 판 더!
      - set: says:on
  - id: harbor.talk:pip#says
    on: talk:pip
    if:
      - says:ask
    do:
      - emote: pip
        clip: Yes
      - say: pip
        lines:
          - 내가 몸짓을 외치면 따라 해. 뛰어, 엎드려, 빙글 돌아, 한 걸음 걸어! 뛰기는 2 운동 모드, 엎드리기는 4 은밀 모드에서 Space야.
          - 그런데 "핍이 말하길"이 붙을 때만 따라 해야 돼. 그냥 "뛰어!"라고 하면 꼼짝 말기!
          - 여덟 번 맞히면 네가 이겨. 세 번 틀리면 처음부터! 부두 길 가운데 내 앞 노란 발판에 서면 시작이야.
      - set: says:on
  - id: harbor.talk:pip
    on: talk:pip
    if:
      - has:charm
    do:
      - say: pip
        lines:
          - 그거 할머니 부적이지? 할머니가 아끼던 건데! 잘 어울려.
          - 아, 맞다! 나랑 "핍이 말하길" 놀이 할래? 몸짓 따라 하기야!
      - set: says:ask
  - id: harbor.talk:pip#2
    on: talk:pip
    if:
      - done2
    do:
      - say: pip
        mark: "♥"
        lines:
          - 물고기가 돌아왔어! 너 진짜 최고야!
          - 할머니가 너 보고 싶대. 우리 집은 마을 왼쪽 위 큰 집이야!
          - 아, 맞다! 나랑 "핍이 말하길" 놀이 할래? 몸짓 따라 하기야!
      - set: says:ask
  - id: harbor.talk:pip#3
    on: talk:pip
    if:
      - has:lantern
    do:
      - say: pip
        lines:
          - 동굴에 가는 거야? 거긴 눈이 빨갛게 빛나는 회색 늑대가 산대!
  - id: harbor.talk:pip#4
    on: talk:pip
    do:
      - say: pip
        lines:
          - 난 핍! 부두 끝에 있는 미나 누나가 요즘 한숨만 쉬어.
          - 왼쪽 위 큰 집이 우리 집이야. 할머니가 계셔.
  - id: harbor.locked:cave
    on: locked:cave
    do:
      - say: me
        lines:
          - 안이 너무 어둡다. 불빛이 없으면 들어갈 수 없겠다.
  # 76단계: 헤엄쳐야만 닿는 작은 모래톱 · 갈매기 끼룩
  - id: harbor.enter:sandbar
    on: enter:sandbar
    once: true
    do:
      - set: seen:sandbar
      - say: me
        lines:
          - (헤엄쳐 건너왔다. 발밑이 모래다. 부두에서는 보이지 않던 작은 모래톱이다.)
  - id: harbor.talk:gull
    on: talk:gull
    if:
      - "crossed"
    do:
      - say: gull
        lines:
          - "끼룩! 다리 너머 하늘을 날아 봤는데 말이야, 거기도 바다 냄새가 나더라고!"
  - id: harbor.talk:gull#2
    on: talk:gull
    do:
      - say: gull
        lines:
          - "끼룩! 개가 여기까지 헤엄쳐 오다니. 이 모래톱은 나만 아는 곳이었는데."
          - "뱃사람의 비밀 하나 알려 줄까? 파도는 늘 돌아온다는 거. 떠난 것들도 그렇고."
          - "저기 반짝이는 조가비는 네 거야. 헤엄친 값이지!"
  # ── 110단계: 아기 바다거북 길 안내 — 밤 모래밭 둥지에서 바다까지, 배고픈 갈매기는 짖어서(R) 쫓는다 ──
  - id: harbor.talk:neuru#hatch-on
    on: talk:neuru
    if:
      - turtle:on
    do:
      - say: neuru
        lines:
          - 서두르지 마라, 아기들은 제 걸음으로 가야 힘이 붙는단다. 너는 갈매기만 맡아 주렴.
          - 갈매기가 다가오면 가까이 가서 짖어라(R). 겁 많은 녀석들이라 금방 날아가 버린다.
  - id: harbor.talk:neuru#hatched
    on: talk:neuru
    once: true
    if:
      - turtle:done
    do:
      - say: neuru
        lines:
          - 그 아기들, 지금쯤 먼바다 물살을 타고 있겠지. 바다거북 암컷은 다 자라면 자기가 태어난 바닷가로 알을 낳으러 돌아온단다.
          - 언젠가 돌아올 그 아이들이 이 모래밭을 기억할 게다. 짖는 소리가 듬직했던 개 한 마리도.
  - id: harbor.talk:neuru#hatch
    on: talk:neuru
    if:
      - done3
      - has:bark
      - "!turtle:done"
    do:
      - emote: neuru
        clip: Wave
      - say: neuru
        lines:
          - 젊은 개야, 마침 잘 왔다. 남서쪽 모래밭에 묻어 둔 알이 오늘 밤 깰 것 같구나. 해가 지면 아기 거북들이 바다로 기어 나갈 게다.
          - 아기 거북은 달빛이 비친 바다 쪽으로 간단다. 그런데 배고픈 갈매기들이 밤에도 모래밭을 노리지.
          - 갈매기에게 놀라면 아기들은 둥지로 도로 숨어 버린다. 갈매기가 다가오면 가까이 가서 짖어(R) 쫓아 주렴. 아기 거북 셋이 모두 바다에 닿을 때까지!
      - time: 21
      - clear: turtle:scared
      - set: turtle:on
      - toast: 밤이 되었다 — 아기 거북 셋이 바다에 닿도록 갈매기를 짖어서(R) 쫓자
  - id: harbor.hatch:scare
    on: hatch:scare
    do:
      - set: turtle:scared
      - toast: 아기 거북이 갈매기에 놀라 둥지로 돌아갔다 — 갈매기에게 짖자(R)
  - id: harbor.hatch:done
    on: hatch:done
    once: true
    do:
      - clear: turtle:on
      - set: turtle:done
      - emote: neuru
        clip: Yes
      - say: neuru
        lines:
          - 보았느냐, 저 작은 등딱지들이 파도를 넘어가는 걸. 셋 다 바다에 닿았구나.
          - 이 바다를 몇십 년 건너다 보면 저 아이들도 나만큼 늙고 느려지겠지. 허허, 그게 바다거북의 길이란다.
          - 고맙다, 젊은 개야. 모래밭에서 주운 조가비란다. 아기들이 남기고 간 선물이라 생각하렴.
      - shells: 5
      - toast: 아기 바다거북 셋을 바다까지 지켜 주었다!
  # 85단계: 최고령 거북 장로 느루 — 이 바닷가에서 가장 오래 기다린 거북
  - id: harbor.talk:neuru
    on: talk:neuru
    if:
      - "crossed"
    do:
      - say: neuru
        lines:
          - 허허… 다리를 건너간 개는 수없이 봤지만, 건너갔다가 인사하러 돌아온 개는 네가 처음이구나.
          - 나는 조금 더 여기 있으련다. 내 친구가 건너올 때 이 바닷가에 아무도 없으면 서운할 테니.
  - id: harbor.talk:neuru#2
    on: talk:neuru
    if:
      - has:swim
    do:
      - say: neuru
        lines:
          - 헤엄을 배웠다지? 허허, 거북보다 빠르진 않겠지만.
          - 바다는 서두르는 자를 먼저 지치게 한단다. 천천히, 숨을 고르며 가거라.
          - 부두 끝에서 남동쪽으로 물 두 칸… 갈매기 녀석이 숨겨 둔 모래톱이 있지. 나만 아는 줄 알았나 보더라.
  - id: harbor.talk:neuru#3
    on: talk:neuru
    do:
      - emote: neuru
        clip: Wave
      - say: neuru
        lines:
          - 어서 오너라, 젊은 개야. 나는 느루. 이 바닷가에서 제일 오래 산 거북이란다.
          - 내 친구 어부 할아버지가 먼저 떠난 지… 글쎄, 바닷물이 백 번은 바뀌었을 게다.
          - 기다림은 슬픈 게 아니란다. 다시 만나자는 약속을 오래 쥐고 있는 것뿐이지.
          - 등대섬에 가면 루와 문어 팔방에게 안부 전해 주렴. 둘 다 내 오랜 이웃이란다.
  # 86단계: 수상 구조대 뉴펀들랜드 듬직 · 아기 수달 퐁당(물 구조)
  - id: harbor.talk:deum
    on: talk:deum
    if:
      - "crossed"
    do:
      - say: deum
        lines:
          - 다리 너머까지 다녀왔다고? 허, 우리 구조대 일보다 큰일을 했군.
          - 퐁당이는 요즘 매일 헤엄 연습이야. 커서 구조대원이 된대. 네 덕분이지.
  - id: harbor.talk:deum#2
    on: talk:deum
    if:
      - otter:done
    do:
      - say: deum
        lines:
          - 바다는 넓고 우리 손은 늘 모자라. 오늘처럼 또 도와줄 거지?
          - 물에 들어갈 땐 하나만 기억해. 지치기 전에 돌아올 길을 먼저 본다.
  - id: harbor.talk:deum#3
    on: talk:deum
    if:
      - otter:tow
    do:
      - say: deum
        lines:
          - 그래, 그렇게! 퐁당이가 너를 놓치지 않게 천천히 내 곁까지 와 줘.
  - id: harbor.talk:deum#4
    on: talk:deum
    if:
      - has:swim
    do:
      - emote: deum
        clip: Wave
      - say: deum
        lines:
          - 헤엄을 배웠다고? 마침 잘 왔어! 나는 수상 구조대 듬직이야.
          - 저기 북동쪽 바다 한가운데 보여? 아기 수달 퐁당이가 물살에 떠밀려 가서 못 돌아오고 있어.
          - 나는 부두에서 다른 배를 지켜야 해서 자리를 못 비워. 헤엄쳐 가서 말을 걸어 주면 너를 따라올 거야.
      - set: q:otter
  - id: harbor.talk:deum#5
    on: talk:deum
    do:
      - say: deum
        lines:
          - 나는 수상 구조대 뉴펀들랜드 듬직. 이 큰 발에 물갈퀴가 있지. 물에 빠진 친구는 다 내가 건져 냈어.
          - 너는 아직 헤엄을 못 치는구나. 등대섬 루 할아버지가 헤엄을 잘 가르친다던데.
  # ── 129단계: 퐁당과 부표 고리 헤엄 시합 — 고리 넷을 차례로 지나 먼저 결승에(src/swimrace.ts, 구조 뒤) ──
  - id: harbor.talk:otter#swimon
    on: talk:otter
    if:
      - swim:on
    do:
      - say: otter
        lines:
          - 듬직 아저씨 앞 물에 흰 고리 보이지? 거기로 헤엄쳐 와! 셋 세면 출발이야.
  - id: harbor.talk:otter#swimwon
    on: talk:otter
    if:
      - swim:won
      - swim:ask
    do:
      - emote: otter
        clip: Wave
      - say: otter
        lines:
          - 형아, 한 번 더! 이번엔 나도 꼬리를 더 세게 저을 거야.
      - set: swim:on
  - id: harbor.talk:otter#swim
    on: talk:otter
    if:
      - swim:ask
    do:
      - emote: otter
        clip: Dance
      - say: otter
        lines:
          - 좋아! 듬직 아저씨 앞 물의 흰 고리에서 출발해서, 북동쪽 고리 1 → 남동쪽 고리 2 → 모래톱 곁 고리 3 → 남쪽 물의 '끝' 고리까지!
          - 노랗게 빛나는 고리가 다음 차례야. 하나라도 건너뛰면 안 돼.
          - 나 요즘 매일 연습해서 엄청 빨라. 형아도 2 운동 모드로 힘껏 저어야 할걸? 히히.
      - set: swim:on
  - id: harbor.talk:otter
    on: talk:otter
    if:
      - otter:done
    do:
      - emote: otter
        clip: Dance
      - say: otter
        lines:
          - 보리 형아! 나 오늘은 저기 말뚝까지 혼자 갔다 왔어. 물살이 세면 바로 돌아왔고!
          - 있잖아, 형아… 나랑 부표 고리 헤엄 시합 할래? 듬직 아저씨가 구조대원은 빨라야 한댔어. (한 번 더 말 걸기)
      - set: swim:ask
  - id: harbor.talk:otter#2
    on: talk:otter
    if:
      - otter:tow
    do:
      - say: otter
        lines:
          - 형아 꼬리만 보고 따라갈게! 듬직 아저씨한테 가자!
  - id: harbor.talk:otter#3
    on: talk:otter
    do:
      - say: otter
        lines:
          - 흐엥… 조개 따라 헤엄치다 보니 너무 멀리 와 버렸어. 팔이 너무 아파서 못 돌아가겠어…
          - 형아가 앞장서 줄 거야? 그럼 꼬리만 보고 따라갈게!
      - set: otter:tow
      - toast: 퐁당이가 뒤따라 헤엄친다 — 수상 구조대 듬직에게 데려가자
  - id: harbor.tow:otter
    on: tow:otter
    once: true
    do:
      - clear: otter:tow
      - set: otter:done
      - emote: deum
        clip: Yes
      - say: deum
        mark: "?"
        lines:
          - 퐁당아! 휴… 다친 데는 없지?
          - 고마워, 보리. 오늘부터 너도 우리 수상 구조대 명예 대원이야.
          - 이건 구조대 수당이야. 많지는 않지만 받아 둬.
      - shells: 6
      - toast: 아기 수달 퐁당을 구했다!
  # 89단계: 탐정 비글 초롱 — 사라진 말린 생선 사건(case:on → 냄새로 너구리 살금을 찾음 → case:caught → case:done)
  # ── 142단계: 탐정 비글 초롱의 등 뒤 리본 잡기 — 늘 돌아서는 초롱의 등 뒤로 돌아 꼬리 리본 잡기(src/tail.ts, 사건 뒤) ──
  - id: harbor.talk:beagle#tailon
    on: talk:beagle
    if:
      - tail:on
    do:
      - say: beagle
        lines:
          - 서쪽 길 남쪽 마당에서 기다릴게. 정면으로 오면 나는 뒷걸음질 쳐 버린다고!
  - id: harbor.talk:beagle#tailwon
    on: talk:beagle
    if:
      - tail:won
      - tail:ask
    do:
      - emote: beagle
        clip: Wave
      - say: beagle
        lines:
          - 그동안 목을 풀었거든. 이번엔 등 뒤를 안 내줄걸? 한 판 더!
      - set: tail:on
  - id: harbor.talk:beagle#tail
    on: talk:beagle
    if:
      - tail:ask
    do:
      - emote: beagle
        clip: Yes
      - say: beagle
        lines:
          - 서쪽 길 남쪽 마당으로 와. 내 꼬리에 빨간 리본을 달 테니 등 뒤로 돌아가서 잡아 봐.
          - 나는 늘 너를 보고 돌아설 거야. 그래도 한 번에 조금씩밖에 못 돌아. 빙 둘러 빨리 돌면 등이 보일걸? 2 운동 모드로 달리면 좋아.
          - 40초 안에 세 번! 한 번 잡힐 때마다 나는 더 빨리 돌아선다.
      - set: tail:on
  - id: harbor.talk:beagle
    on: talk:beagle
    if:
      - case:done
    do:
      - say: beagle
        lines:
          - 살금이는 요즘 미나 아줌마 배에서 그물을 손질하고 생선을 받아 가. 훔칠 까닭이 없어졌지.
          - 사건을 푸는 건 범인을 잡는 게 끝이 아니야. 다시는 그러지 않아도 되게 하는 데까지가 탐정 일이지.
          - 참, 탐정은 절대 등 뒤를 내주지 않아. 내 꼬리 리본을 잡아 볼래? (한 번 더 말 걸기)
      - set: tail:ask
  - id: harbor.talk:beagle#caught
    on: talk:beagle
    if:
      - case:caught
    once: true
    do:
      - emote: beagle
        clip: Yes
      - say: beagle
        lines:
          - 범인을 데려왔구나! 너구리 살금… 아기들 겨울 먹이가 모자랐다고?
          - 그럼 훔치는 대신 일을 하면 돼. 미나 아줌마가 그물 손질할 손이 모자라다던데, 내가 말해 둘게.
          - 보리, 네 코 덕분에 사건 해결이야. 탐정 수당이야, 받아 둬. 다음에도 부탁해, 조수님!
      - shells: 5
      - set: case:done
      - toast: 사라진 말린 생선 사건 해결!
  - id: harbor.talk:beagle#on
    on: talk:beagle
    if:
      - case:on
    do:
      - say: beagle
        lines:
          - 단서는 냄새뿐이야. 냄새(G)를 맡으면 말린 생선 냄새가 나는 쪽을 알 수 있어.
          - 발자국은 파도가 지웠지만 코는 속일 수 없지. 냄새를 따라가 봐!
  - id: harbor.talk:beagle#sniff
    on: talk:beagle
    if:
      - has:sniff
    do:
      - emote: beagle
        clip: Wave
      - say: beagle
        lines:
          - 오, 코를 쓸 줄 아는 친구구나! 나는 바닷가 마을 탐정 비글 초롱이야.
          - 요즘 밤마다 미나 아줌마가 말려 둔 생선이 하나씩 사라져. 발자국은 파도에 지워졌고 남은 건 냄새뿐이야.
          - 내 조수가 되어 줄래? 냄새(G)를 맡아 말린 생선 냄새를 쫓아 봐. 범인은 아직 이 마을 어딘가에 있어.
      - set: case:on
      - toast: 냄새 맡기(G)로 말린 생선 냄새를 쫓자
  - id: harbor.talk:beagle#2
    on: talk:beagle
    do:
      - say: beagle
        lines:
          - 나는 바닷가 마을 탐정 비글 초롱. 이 모자는 탐정의 상징이지.
          - 마침 풀어야 할 사건이 있는데… 냄새를 맡을 줄 아는 조수가 필요해. 사막의 사막여우가 냄새 맡는 법을 잘 가르친다던데.
  - id: harbor.talk:raccoon
    on: talk:raccoon
    do:
      - say: raccoon
        lines:
          - 히익! 여기까지 냄새로 찾아왔어? …들켰다.
          - 미안해. 굴에 아기들이 셋인데 겨울 먹이가 모자라서… 말린 생선 냄새가 너무 좋아서 그만.
          - 탐정한테 같이 가서 사과할게. 훔친 생선도 돌려줄 거야.
      - set: case:caught
      - toast: 너구리 살금이 탐정 초롱에게 사과하러 간다
  # ── 137단계: 살금의 찌 볼링 — 빨간 줄에서 마법 공으로 찌 핀 쓰러뜨리기(src/bowl.ts, 사건 뒤) ──
  - id: harbor.talk:raccoon_s#bowlon
    on: talk:raccoon_s
    if:
      - bowl:on
    do:
      - say: raccoon_s
        lines:
          - 빨간 줄에 서서 찌 쪽을 보고 공을 던져(F)! 3 공격 모드로 던지면 낮고 빠르게 굴러가.
  - id: harbor.talk:raccoon_s#bowlwon
    on: talk:raccoon_s
    if:
      - bowl:won
      - bowl:ask
    do:
      - emote: raccoon_s
        clip: Wave
      - say: raccoon_s
        mark: "?"
        lines:
          - 찌 다시 세워 놨어! 한 판 더 할래?
      - set: bowl:on
  - id: harbor.talk:raccoon_s#bowl
    on: talk:raccoon_s
    if:
      - bowl:ask
    do:
      - emote: raccoon_s
        clip: Yes
      - say: raccoon_s
        lines:
          - 헤헤, 여기 마을 길 동쪽에 낡은 낚시찌 여섯 개를 세모로 세워 놨어.
          - 내 곁 빨간 줄에 서서 찌 쪽을 보고 마법 공을 던지는 거야(F). 줄 밖에서 던지면 안 쳐 준다!
          - 세 판이고 판마다 공 두 개. 다 합쳐서 열두 개 넘게 쓰러뜨리면 네가 이긴 거야. 3 공격 모드 공이 낮고 빨라서 좋아.
      - set: bowl:on
  - id: harbor.talk:raccoon_s
    on: talk:raccoon_s
    if:
      - case:done
    do:
      - say: raccoon_s
        lines:
          - 그물 손질은 생각보다 재밌어. 일한 만큼 생선을 받으니까 떳떳하고.
          - 다음엔 내가 탐정 조수 할래. 나도 코는 좋거든!
          - 아, 쉬는 참에 만든 놀이가 있는데… 찌 볼링 해 볼래? (한 번 더 말 걸기)
      - set: bowl:ask
  - id: harbor.talk:raccoon_s#2
    on: talk:raccoon_s
    do:
      - say: raccoon_s
        lines:
          - 탐정님께 먼저 말씀드려 줄래? 나는 여기서 기다릴게…

  # ── 98단계: 아기 두더지 꼬순(바닷가 모래밭 둔덕) — 둔덕 앞에서 짖으면 고개를 내밀고, 말을 걸면 땅굴로 엄마에게 ──
  - id: harbor.bark:mh2
    on: bark:mh2
    if:
      - mole:ask
      - "!mk2"
    do:
      - set: mk2
      - toast: 흙이 들썩 — 아기 두더지가 고개를 내밀었다
  - id: harbor.talk:molek2p
    on: talk:molek2p
    do:
      - say: molek2p
        lines:
          - 깜짝이야! 굴을 파다 보니 엄마 냄새가 하나도 안 나서… 여기가 어디야?
          - 엄마가 정원에서 기다린다고? 땅굴로 금방 갈게. 고마워, 멍멍이!
      - set: mk2h
      - toast: 아기 두더지 꼬순가 땅굴로 엄마에게 돌아갔다
  # 108단계: 보리의 답장 — 추억 자리에서 웅크려 떠올리기
  - id: harbor.sit:memsea
    on: sit:memsea
    if:
      - rep:ask
      - "!rep2"
    do:
      - say: me
        lines:
          - (파도 소리. 엄마랑 바닷가에 가면, 엄마는 한참 바다만 봤다. 나는 엄마 발등에 턱을 올렸다.)
          - (엄마에게 쓸 말이 생겼다 — 방석은 거기 그대로 둬. 햇볕 좋은 자리.)
      - set: rep2
      - toast: 엄마와의 추억을 떠올렸다
  - id: harbor.swim:win
    on: swim:win
    once: true
    do:
      - clear: swim:on
      - emote: otter
        clip: Yes
      - say: otter
        lines:
          - 으아, 졌다! 형아 진짜 빠르다… 구조대원 할 만하네!
          - 이건 내가 바닷속에서 주운 반짝이 조가비야. 이긴 사람 거!
      - shells: 5
      - set: swim:won
      - toast: 퐁당과 헤엄 시합 — 고리 넷을 지나 먼저 들어왔다!
  - id: harbor.swim:win#2
    on: swim:win
    do:
      - clear: swim:on
      - emote: otter
        clip: ThumbsUp
      - say: otter
        mark: "?"
        lines:
          - 또 졌어! 그래도 나 아까보다 빨라졌지?
  - id: harbor.bowl:win
    on: bowl:win
    once: true
    do:
      - clear: bowl:on
      - emote: raccoon_s
        clip: Dance
      - say: raccoon_s
        mark: "!"
        lines:
          - 우와, 찌가 와르르! 너 공 던지는 솜씨가 탐정님 코만큼 대단한데?
          - 이건 그물 손질하고 받은 조가비야. 떳떳하게 번 거니까 받아도 돼!
      - shells: 5
      - set: bowl:won
      - toast: 살금의 찌 볼링에서 이겼다!
  - id: harbor.bowl:win#2
    on: bowl:win
    do:
      - clear: bowl:on
      - say: raccoon_s
        lines:
          - 또 와르르! 찌 세우느라 내 팔이 바쁘다, 헤헤.
  - id: harbor.tail:win
    on: tail:win
    once: true
    do:
      - clear: tail:on
      - emote: beagle
        clip: Dance
      - say: beagle
        lines:
          - 세 번이나! 탐정의 등 뒤를 잡다니, 너는 탐정보다 한 수 위야.
          - 이건 조수 특별 수당이야. 미행할 때도 오늘처럼 빙 둘러 가!
      - shells: 5
      - set: tail:won
      - toast: 탐정 비글 초롱의 리본을 세 번 잡았다!
  - id: harbor.tail:win#2
    on: tail:win
    do:
      - clear: tail:on
      - say: beagle
        lines:
          - 또 잡혔어! 꼬리에 눈을 하나 더 달아야겠는걸.
  - id: harbor.says:win
    on: says:win
    once: true
    do:
      - clear: says:on
      - emote: pip
        clip: Dance
      - say: pip
        lines:
          - 여덟 번이나! 하나도 안 속네. 할머니가 너는 귀가 밝은 개라더니 진짜다!
          - 이거 내 보물 조가비야. 미나 누나 배에서 주웠어. 너 줄게!
      - shells: 5
      - set: says:won
      - toast: 꼬마 핍의 "핍이 말하길"에서 여덟 번 맞혔다!
  - id: harbor.says:win#2
    on: says:win
    do:
      - clear: says:on
      - say: pip
        lines:
          - 또 다 맞혔어! 다음엔 할머니한테 더 어려운 몸짓을 배워 올 거야.
`,Er=`# 등대섬(island) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 85
scene: island
rules:
  - id: island.talk:sol
    on: talk:sol
    do:
      - say: sol
        lines:
          - 이 섬은 이제 내가 순찰해. 잿빛에 물든 동물이 또 오면 제일 먼저 짖을게.
          - 렌즈를 가져간 건… 정말 미안해. 그땐 빛이 너무 눈부셔서 견딜 수가 없었어.
      - emote: sol
        clip: No
  # ── 139단계: 등대지기 조수 별의 조개 숨기기 — 섞은 조개 셋 중 진주 든 것 고르기(src/cups.ts, 3장 뒤) ──
  - id: island.talk:byeol#cupson
    on: talk:byeol
    if:
      - cups:on
    do:
      - say: byeol
        lines:
          - 오두막 남쪽 모래 자국으로 와! 진주가 든 조개에서 눈을 떼면 안 돼.
  - id: island.talk:byeol#cupswon
    on: talk:byeol
    if:
      - cups:won
      - cups:ask
    do:
      - emote: byeol
        clip: Wave
      - say: byeol
        lines:
          - 이번엔 더 빨리 섞을 수 있을 것 같아. 한 판 더 할래?
      - set: cups:on
  - id: island.talk:byeol#cups
    on: talk:byeol
    if:
      - cups:ask
    do:
      - emote: byeol
        clip: Yes
      - say: byeol
        lines:
          - 오두막 남쪽 모래 자국에 조개를 하나씩 엎어 둘게. 진주는 그중 하나에만 넣고, 그다음 마구 섞을 거야.
          - 섞기가 끝나면 진주가 든 것 같은 조개 위에 잠깐 서 줘. 세 판 내리 맞히면 네가 이긴 거야. 판마다 더 많이, 더 빨리 섞어!
          - 틀리면 첫 판부터야. 렌즈 닦을 때처럼 눈을 크게 떠!
      - set: cups:on
  - id: island.talk:byeol
    on: talk:byeol
    if:
      - done3
    do:
      - say: byeol
        lines:
          - 루 아저씨한테 렌즈 닦는 법을 배우고 있어. 매일 반짝반짝하게!
          - 밤에 등대 불빛이 돌면 꼭 바다를 봐 줘. 내가 닦은 빛이야.
          - 아 참, 바닷가에서 큰 조개 셋이랑 진주를 하나 주웠어. 조개 숨기기 한 판 할래? (한 번 더 말 걸기)
      - set: cups:ask
  - id: island.talk:byeol#2
    on: talk:byeol
    do:
      - say: byeol
        lines:
          - 루 아저씨 등대 렌즈는 섬 가운데 오두막에 있어. 상자로 막아 뒀었지… 미안.
          - 부수면 큰 소리가 나니까, 남은 늑대가 있다면 조심해.
  - id: island.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 작은 섬이다. 꼭대기에 빨간 등대가 보인다.
          - 부두 옆에 누가 서 있다.
  # 55단계: 다리를 건넌 뒤 루
  # 88단계: 우체부 다람의 편지
  - id: island.talk:ru#mail
    on: talk:ru
    if:
      - has:mail
      - "!mail:ru"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 편지를 건넸다.)
      - say: ru
        lines:
          - 나한테? 허허, 등대지기한테 편지 오는 일은 드문데… 오, 먼저 떠난 내 늙은 개 해돌이 이야기를 들었다는 이웃이군.
          - "\\"다리 쪽 하늘에 등대 불빛 같은 별이 하나 생겼답니다.\\" …그래, 그 녀석이로구먼. 고맙네, 젊은이."
      - set: mail:ru
      - toast: 루에게 편지를 전했다
  # ── 161단계: 등대 빛으로 배 안내(src/pilot.ts) — 3장 뒤 루가 부탁한다. 우체부의 편지가 먼저다 ──
  - id: island.talk:ru#shipon
    on: talk:ru
    if:
      - ship:on
    do:
      - say: ru
        lines:
          - 섬 동쪽 노란 발판이 등대 손잡이 자리일세. 빛은 멈추지 않으니, 배를 지나칠 것 같으면 되돌리게!
  - id: island.talk:ru#shipwon
    on: talk:ru
    if:
      - ship:won
    do:
      - say: ru
        lines:
          - 오늘 밤에도 배 셋이 들어온다네. 등대지기 한 번 더 해 보겠나?
      - set: ship:on
      - time: 20
  - id: island.talk:ru#ship
    on: talk:ru
    if:
      - ship:ask
    do:
      - emote: ru
        clip: Yes
      - say: ru
        mark: "♥"
        lines:
          - 고맙네! 오늘 밤 배 셋이 안개 낀 물길로 들어온다네. 섬 동쪽 노란 발판에 서면 등대 빛을 움직일 수 있지.
          - 빛은 물길을 따라 쉬지 않고 흐른다네. Space를 누르면 거꾸로 돌지. 배는 빛 속에 있을 때만 앞으로 온다네.
          - 너무 오래 어두우면 배가 바위로 밀려가네. 배를 가운데 두고 왔다 갔다 비춰 주게!
      - set: ship:on
      - time: 20
  - id: island.talk:ru#6
    on: talk:ru
    if:
      - "crossed"
    do:
      - say: ru
        lines:
          - 다리를 건넜다고? 등대 꼭대기에서 보니 하늘 끝까지 빛깔이 이어져 있더군.
          - 길 잃은 배가 있으면 이 불빛이, 길 잃은 마음이 있으면 그 다리가 길잡이가 되겠지.
          - 그건 그렇고, 요즘 밤배가 늘어서 혼자서는 손이 모자라는구먼. 등대 빛 돌리는 일 좀 거들어 주겠나?
      - set: ship:ask
  - id: island.talk:ru
    on: talk:ru
    if:
      - has:ring
    do:
      - say: ru
        mark: "♥"
        lines:
          - 그 반지, 자네한테 더 잘 어울리는구먼. 밤마다 등대 불이 바다를 비춘다네. 고맙네!
          - 그건 그렇고, 요즘 밤배가 늘어서 혼자서는 손이 모자라는구먼. 등대 빛 돌리는 일 좀 거들어 주겠나?
      - set: ship:ask
  - id: island.talk:ru#2
    on: talk:ru
    if:
      - done3
    do:
      - say: ru
        mark: "♥"
        lines:
          - 밤마다 등대 불이 바다를 비춘다네. 고맙네!
          - 참, 등대 안 위층에 내가 젊을 때 끼던 마법 반지가 있네. 옛 발판 장치를 풀면 문이 열리지. 가져가게.
          - 그건 그렇고, 요즘 밤배가 늘어서 혼자서는 손이 모자라는구먼. 등대 빛 돌리는 일 좀 거들어 주겠나?
      - set: ship:ask
  - id: island.locked:lighthouse
    on: locked:lighthouse
    do:
      - say: me
        lines:
          - 등대 문이 잠겨 있다. 등대지기의 허락이 필요할 것 같다.
  - id: island.talk:ru#3
    on: talk:ru
    if:
      - has:lens
    do:
      - emote: ru
        clip: Yes
      - say: ru
        mark: "!"
        lines:
          - 오오, 내 렌즈! 흠집 하나 없구먼.
          - 오늘 밤부터 다시 불을 켤 수 있겠네. 정말 고맙네, 젊은이.
          - 등대지기는 불이 꺼져도 자리를 지키는 법이지. 자네 덕에 다시 내 몫을 하게 됐네.
          - "그리고 하나 더. 바닷가에 살려면 헤엄 정도는 알아야지. 물을 무서워 말게 — 개는 원래 헤엄을 잘 친다네."
      - clear: has:lens
      - set: done3
      - set: has:swim
      - time: 19.3
      - cut: ch5
      - toast: "헤엄을 배웠다! — 물에 들어가면 헤엄친다(느리지만 잿빛 늑대는 따라오지 못한다)"
      - emote: ru
        clip: Dance
      - toast: ★ 5장 「책임」 완료! — 등대에 다시 불이 켜졌다
      - shells: 8
  - id: island.talk:ru#4
    on: talk:ru
    if:
      - q3
    do:
      - say: ru
        lines:
          - 렌즈는 섬 가운데 오두막 안에 있네. 입구를 상자로 막아 놨지.
          - 상자를 부수면 큰 소리가 나. 저 녀석들은 눈은 몰라도 귀는 밝다네.
          - 테니스공을 멀리 던져 보게. 튕기는 소리를 듣고 그쪽으로 가 버릴 걸세.
  - id: island.talk:ru#5
    on: talk:ru
    do:
      - emote: ru
        clip: Wave
      - say: ru
        lines:
          - 손님이 다 오다니! 나는 등대지기 루라네.
          - 며칠 전 잿빛에 물든 늑대들이 와서 등대 렌즈를 떼어 갔어. 섬 가운데 오두막에 숨겨 뒀지.
          - 렌즈가 없으니 밤에 등대를 못 켠다네. 좀 찾아다 주겠나?
          - 조심하게. 그 늑대들은 뛰는 발소리나 물건 부서지는 소리를 들으면 확인하러 온다네. (4 은밀 모드는 소리가 안 난다)
      - set: q3
  - id: island.ship:win
    on: ship:win
    if:
      - ship:on
      - "!ship:won"
    do:
      - clear: ship:on
      - emote: ru
        clip: Dance
      - say: ru
        lines:
          - 셋 다 들어왔네! 저 뱃사람들은 누가 빛을 돌렸는지 모를 걸세. 등대지기 일이란 게 그런 거지.
          - 그래도 나는 안다네. 이건 부두에서 보내온 고마움일세.
      - shells: 5
      - set: ship:won
      - toast: 등대 빛으로 배 셋을 무사히 들였다!
  - id: island.ship:win#2
    on: ship:win
    if:
      - ship:on
    do:
      - clear: ship:on
      - emote: ru
        clip: Yes
      - say: ru
        lines:
          - 또 셋 다 들어왔구먼! 이제 나보다 빛을 잘 다루네.
  - id: island.pickup:lens
    on: pickup:lens
    do:
      - set: has:lens
      - toast: 등대 렌즈를 찾았다
  - id: island.defeat:bot3
    on: defeat:bot3
    do:
      - toast: 늑대의 잿빛을 털어냈다
  - id: island.defeat:bot4
    on: defeat:bot4
    do:
      - toast: 늑대의 잿빛을 털어냈다
  # 85단계: 등대 기술자 문어 팔방 — 여덟 팔로 등대 톱니를 고친다
  # ── 128단계: 팔방의 신호등 시험 — 깜빡인 등불 차례를 숫자 키로 따라 누르기(src/signal.ts, 등대 이야기 · 부리 할아버지 낚시 뒤) ──
  - id: island.talk:palbang#sigwon
    on: talk:palbang
    if:
      - sig:won
      - sig:ask
      - "!sig:on"
    do:
      - say: palbang
        lines:
          - 또 해 볼래? 이번엔 차례를 새로 섞었어. 히히!
      - set: sig:on
  - id: island.talk:palbang#sig
    on: talk:palbang
    if:
      - sig:ask
      - "!sig:on"
    do:
      - emote: palbang
        clip: Wave
      - say: palbang
        lines:
          - 좋아, 신호등 시험 시작! 내 머리 위 등불 넷 — 1 초록, 2 노랑, 3 빨강, 4 파랑이야.
          - 등불이 하나씩 깜빡이고 나면 같은 차례로 숫자 키를 눌러. 처음엔 셋, 맞힐 때마다 하나씩 늘어서 여섯까지!
          - 틀리면 같은 걸 다시 보여 줄게. 배를 부르는 신호는 눈이 좋아야 해!
      - set: sig:on
  - id: island.talk:palbang#sigask
    on: talk:palbang
    if:
      - done3
      - fish:won
      - "!sig:ask"
    do:
      - say: palbang
        lines:
          - 부리 할아버지가 그러던데, 네가 찌가 잠기는 걸 딱딱 맞혔다며? 눈이 좋구나!
          - 그럼 내 신호등 시험도 해 볼래? 등대가 배한테 보내는 신호를 기억하는 놀이야. (한 번 더 말 걸기)
      - set: sig:ask
  - id: island.talk:palbang
    on: talk:palbang
    if:
      - "crossed"
    do:
      - say: palbang
        lines:
          - 다리 끝에서도 우리 등대 불빛이 보였다고? 히히, 팔이 여덟 개라도 그건 못 만들어. 네가 만든 거야!
          - 요즘은 별이한테 톱니 기름칠을 가르치고 있어. 팔이 둘뿐이라 좀 느리지만.
  - id: island.talk:palbang#2
    on: talk:palbang
    if:
      - done3
    do:
      - emote: palbang
        clip: Yes
      - say: palbang
        lines:
          - 렌즈를 끼우고 톱니 여덟 개를 한꺼번에 맞췄지! 팔 여덟 개로 동시에! 밤마다 불빛이 도는 건 내 톱니 덕이야.
          - 아, 등대 안 위층 발판 장치도 내가 옛날에 만든 거야. 밟는 차례만 맞으면 문이 열려.
  - id: island.talk:palbang#3
    on: talk:palbang
    if:
      - has:lens
    do:
      - say: palbang
        lines:
          - 그거 렌즈 맞지?! 반짝반짝… 흠집도 없네!
          - 어서 루 아저씨한테 갖다 드려. 나는 톱니를 미리 돌려 놓을게!
  - id: island.talk:palbang#4
    on: talk:palbang
    do:
      - say: palbang
        lines:
          - 안녕! 나는 등대 기술자 팔방. 등대 꼭대기 톱니며 거울이며 다 내 여덟 팔이 고친 거야.
          - 그런데 렌즈가 없으면 톱니를 아무리 돌려도 빛이 안 나와… 렌즈는 섬 가운데 오두막에 있대.
          - 나는 땅에서 오래 못 걸어서 여기 부두에 붙어 있어. 대신 부탁할게!
  # 101단계: 밤바다의 반딧불오징어 루미 — 흩어진 아기 셋을 헤엄쳐 찾아 준다(sq:ask → sq1~3 → sq:done)
  # 102단계: 빛의 물길 — 아기 셋을 찾은 뒤 밤에 배를 타면 루미 가족이 곁을 따라 헤엄친다
  - id: island.escort
    on: escort
    once: true
    do:
      - set: sq:way
      - toast: 루미 가족이 파란 빛으로 밤바다에 물길을 그린다
  - id: island.talk:lumi#way
    on: talk:lumi
    if:
      - sq:done
      - "!sq:way"
    do:
      - say: lumi
        lines:
          - 밤에 미나의 배를 타고 나가 봐. 이번엔 우리가 네 물길을 밝혀 줄게.
          - 반짝 · 방울 · 깜빡도 배 옆에서 헤엄치고 싶어서 아까부터 들썩들썩해.
  - id: island.talk:lumi
    on: talk:lumi
    if:
      - sq:done
    do:
      - say: lumi
        lines:
          - 밤마다 우리 넷이 부두 둘레를 밝혀. 늦게 돌아오는 배가 길을 잃지 않게.
          - 등대가 먼 바다를 비추면, 우리는 가까운 물길을 비추는 거야.
  - id: island.talk:lumi#2
    on: talk:lumi
    if:
      - sq1
      - sq2
      - sq3
    do:
      - emote: lumi
        clip: Wave
      - say: lumi
        mark: "♥"
        lines:
          - 반짝 · 방울 · 깜빡… 셋 다 왔구나! 깜깜한 바다를 헤엄쳐 줘서 고마워, 보리.
          - 이건 바닥에서 주운 조가비야. 우리 빛이 닿는 곳마다 반짝이던 것들이지.
      - set: sq:done
      - shells: 6
      - toast: 아기 오징어 셋을 모두 찾았다!
  - id: island.talk:lumi#3
    on: talk:lumi
    if:
      - sq:ask
    do:
      - say: lumi
        lines:
          - 반짝은 동쪽 바위 바다, 방울은 서쪽 기슭, 깜빡은 북쪽 끝 바다 쪽에서 빛이 마지막으로 보였어.
          - 가까이 가서 말을 걸어 주면 내 빛을 따라 돌아올 거야.
  - id: island.talk:lumi#4
    on: talk:lumi
    if:
      - has:swim
    do:
      - say: lumi
        lines:
          - 안녕, 헤엄치는 멍멍이. 나는 반딧불오징어 루미야. 밤이면 몸에서 파란 빛이 나지.
          - 잿빛 안개가 바다를 덮었던 밤에 아기 셋이 놀라서 흩어졌어. 빛이 약해서 서로를 못 찾고 있어.
          - 나는 부두를 떠날 수 없어. 내가 떠나면 아이들이 돌아올 빛이 없거든. 네가 헤엄쳐서 찾아 줄래?
      - set: sq:ask
      - toast: 흩어진 아기 오징어 셋을 찾자 — 동쪽 · 서쪽 · 북쪽 바다
  - id: island.talk:lumi#5
    on: talk:lumi
    do:
      - say: lumi
        lines:
          - 안녕, 멍멍이. 나는 반딧불오징어 루미야. 밤이면 이 부두 곁에서 빛을 내.
          - 바다 멀리 흩어진 아이들이 있는데… 너는 아직 헤엄을 못 치는구나. 등대지기 루가 가르쳐 줄지도 몰라.
  - id: island.talk:sq1
    on: talk:sq1
    do:
      - say: sq1
        lines:
          - 엄마 빛이다…? 아니, 멍멍이다! 바위 사이에 숨어 있었어. 깜깜해서 무서웠어.
      - say: me
        lines:
          - (루미가 부두에서 기다려. 같이 가자.)
      - set: sq1
      - toast: 아기 오징어 반짝이 빛을 깜빡이며 부두 쪽으로 헤엄쳐 갔다
  - id: island.talk:sq1h
    on: talk:sq1h
    do:
      - say: sq1h
        mark: "!"
        lines:
          - 엄마 곁이 제일 밝아!
  - id: island.talk:sq2
    on: talk:sq2
    do:
      - say: sq2
        lines:
          - 기슭 얕은 물에 걸려서 꼼짝 못 했어. 엄마가 부두에서 기다린다고? 지금 갈래!
      - say: me
        lines:
          - (루미가 부두에서 기다려. 같이 가자.)
      - set: sq2
      - toast: 아기 오징어 방울이 빛을 깜빡이며 부두 쪽으로 헤엄쳐 갔다
  - id: island.talk:sq2h
    on: talk:sq2h
    do:
      - say: sq2h
        lines:
          - 나 이제 기슭엔 안 가. …내일만 빼고.
  - id: island.talk:sq3
    on: talk:sq3
    do:
      - say: sq3
        lines:
          - 여기가 북쪽 끝이야? 별을 따라왔는데 별은 너무 멀어…
          - 멍멍이 따라 엄마한테 갈래. 내 빛 깜빡깜빡 보여?
      - say: me
        lines:
          - (루미가 부두에서 기다려. 같이 가자.)
      - set: sq3
      - toast: 아기 오징어 깜빡이 빛을 깜빡이며 부두 쪽으로 헤엄쳐 갔다
  - id: island.talk:sq3h
    on: talk:sq3h
    do:
      - say: sq3h
        lines:
          - 나는 깜빡이라서 빛이 깜빡깜빡해. 고장 난 거 아니야!

  # ── 114단계: 펠리컨 할아버지 부리의 낚시 — 부두 끝에 서서 찌가 쑥 잠길 때 Space(src/fishing.ts, 등대 이야기 뒤) ──
  - id: island.fish:win
    on: fish:win
    once: true
    do:
      - clear: fish:on
      - emote: pelican
        clip: Dance
      - say: pelican
        lines:
          - 허허, 세 마리! 찌가 잠기는 걸 보자마자 채는구나. 낚시는 서두르지 않고 기다리다가, 때가 오면 망설이지 않는 거란다.
          - 이 물고기들은 내 부리 주머니에 담아 두었다가 아기 갈매기들한테 나눠 줘야겠다.
          - 자, 이건 네 몫이다. 물고기 배 속에서 나온… 아니, 바위틈에서 주운 조가비야!
      - shells: 5
      - set: fish:won
      - toast: 부리와의 낚시에서 세 마리를 낚았다!
  - id: island.fish:win#2
    on: fish:win
    do:
      - clear: fish:on
      - say: pelican
        lines:
          - 또 세 마리라니! 이러다 등대섬 물고기가 다 네 이름을 외우겠다.
  - id: island.fish:lose
    on: fish:lose
    do:
      - clear: fish:on
      - say: pelican
        lines:
          - 미끼가 다 떨어졌구나. 괜찮다, 나도 처음엔 한 마리도 못 낚았단다.
          - 찌가 살랑살랑할 땐 기다리고, 쑥 잠기는 그 순간에 바로 채는 거야. 다시 하고 싶으면 말을 걸거라.
  - id: island.talk:pelican#on
    on: talk:pelican
    if:
      - fish:on
    do:
      - say: pelican
        lines:
          - 부두 끝에 서면 찌를 던져 주마. 찌가 쑥 잠기면 바로 Space! 살랑거릴 때 채면 미끼만 날아간다.
  - id: island.talk:pelican#won
    on: talk:pelican
    if:
      - fish:won
    do:
      - say: pelican
        lines:
          - 또 해 볼 테냐? 미끼 다섯 개, 세 마리. 부두 끝으로 가거라.
      - set: fish:on
      - toast: 부두 끝에 서서 찌가 잠길 때 Space — 미끼 다섯으로 세 마리
  - id: island.talk:pelican
    on: talk:pelican
    do:
      - emote: pelican
        clip: Wave
      - say: pelican
        lines:
          - 어허, 젊은 개로구나. 나는 이 섬에서 제일 오래 낚시한 펠리컨, 부리란다. 등대 불이 다시 켜지니 물고기들도 돌아왔지.
          - 낚시 한번 해 보겠느냐? 부두 끝에 서면 내가 찌를 던져 주마. 미끼는 다섯 개, 세 마리를 낚으면 네가 이긴 거다.
          - 찌가 살랑살랑할 땐 기다리고, 쑥 잠기면 바로 Space! 너무 일찍 채도, 늦게 채도 미끼만 잃는다.
      - set: fish:on
      - toast: 부두 끝에 서서 찌가 잠길 때 Space — 미끼 다섯으로 세 마리
  - id: island.sig:win
    on: sig:win
    once: true
    do:
      - clear: sig:on
      - emote: palbang
        clip: Dance
      - say: palbang
        lines:
          - 여섯 개를 한 번에! 팔이 여덟 개인 나보다 눈이 좋은걸? 오늘부터 너는 명예 신호수야!
          - 이건 등대 톱니 사이에서 나온 반짝이 조가비야. 받아!
      - shells: 5
      - set: sig:won
      - toast: 팔방의 신호등 시험 — 여섯 개 차례를 모두 맞혔다!
  - id: island.sig:win#2
    on: sig:win
    do:
      - clear: sig:on
      - emote: palbang
        clip: ThumbsUp
      - say: palbang
        lines:
          - 또 다 맞혔어! 명예 신호수다워.
  - id: island.cups:win
    on: cups:win
    once: true
    do:
      - clear: cups:on
      - emote: byeol
        clip: Dance
      - say: byeol
        lines:
          - 세 판 다 맞혔어! 눈이 정말 좋구나. 루 아저씨가 등대지기 감이래도 믿겠어.
          - 이거 바닷가에서 진주 찾다가 같이 주운 조가비야. 가져가!
      - shells: 5
      - set: cups:won
      - toast: 별의 조개 숨기기에서 세 판 내리 진주를 찾았다!
  - id: island.cups:win#2
    on: cups:win
    do:
      - clear: cups:on
      - say: byeol
        lines:
          - 또 맞혔어! 다음엔 조개를 다섯 개로 늘려 볼까…
`,Dr=`# 기억의 도서관(library) 장면 규칙 — 97단계. 도서관장 코끼리 코리가 마친 장의 기억을 하나씩 들려준다.
# version: 규칙 판 번호. id는 저장의 열쇠라 바꾸지 않는다(README "규칙 YAML · 저장 하위 호환").
version: 83
scene: library
rules:
  - id: library.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 오래된 종이 냄새. 뒷벽 책장에 빈칸이 일곱 개 있다.

  # ── 160단계: 책 순서대로 꽂기(src/shelf.ts) — 세 번째 기억 뒤 코리가 권한다. 새 기억을 읽어 주는 말이 늘 먼저다 ──
  - id: library.talk:elephant#shelfon
    on: talk:elephant
    if:
      - shelf:on
    do:
      - say: elephant
        lines:
          - 서두르지 말거라. 가장 먼 길을 가야 할 책이 무엇인지 먼저 보는 거란다. 작은 책이 왼쪽, 큰 책이 오른쪽이다.
  # 일곱 권이 다 찬 순간
  - id: library.talk:elephant#all
    on: talk:elephant
    if: [mem:1, mem:2, mem:3, mem:4, mem:5, mem:6, mem:7]
    once: true
    do:
      - emote: elephant
        clip: Yes
      - say: elephant
        lines:
          - 마지막 칸까지 다 찼다. 코끼리는 잊지 않는다지만, 나도 이런 책장은 처음 본다.
          - 이건 도서관이 주는 작은 선물이다. 기억해 줘서 고맙다, 보리.
      - set: mem:all
      - shells: 10
      - toast: 기억의 책장 일곱 칸이 모두 찼다!
  # 처음 한 번 — 인사
  - id: library.talk:elephant#hello
    on: talk:elephant
    once: true
    do:
      - emote: elephant
        clip: Wave
      - say: elephant
        lines:
          - 어서 오너라. 나는 기억의 도서관장, 코끼리 코리다. 코끼리는 한 번 본 것을 잊지 않지.
          - 이 책장에는 이 들판에서 되찾은 마음들이 한 권씩 꽂힌단다. 네가 마친 이야기가 있으면 하나씩 읽어 주마.
          - 다시 말을 걸어 보거라.
  - id: library.talk:elephant#mem1
    on: talk:elephant
    if:
      - done
      - "!mem:1"
    do:
      - say: elephant
        lines:
          - 첫 번째 책, 빨강. 토비의 정원에서 잿빛에 물든 햄스터들을 너는 짖지 않고 한 마리씩 되돌렸지.
          - 막내 콩을 찾은 날, 창고에서 붉은 빛 조각이 떠올랐다. 그리움은 아픈 게 아니라 사랑했다는 증거란다.
      - set: mem:1
      - toast: 책장에 빨간 책이 꽂혔다 — 빨강 · 그리움
  - id: library.talk:elephant#mem2
    on: talk:elephant
    if:
      - ch2
      - "!mem:2"
    do:
      - say: elephant
        lines:
          - 두 번째 책, 주황. 모래 폭풍 협곡의 사자 왕 라함. 왕관보다 무거운 건 고개를 숙이는 일이었지.
          - 자존심을 내려놓은 사자가 오히려 더 크게 보이더구나.
      - set: mem:2
      - toast: 책장에 주황 책이 꽂혔다 — 주황 · 자존심
  - id: library.talk:elephant#mem3
    on: talk:elephant
    if:
      - done5
      - "!mem:3"
    do:
      - say: elephant
        lines:
          - 세 번째 책, 노랑. 바람 언덕 풍차지기 하람의 종 가락. 오지 않는 누군가를 위해 날마다 울리던 종이었지.
          - 기다림은 멈춰 있는 게 아니라 마음을 켜 두는 일이다.
      - set: mem:3
      - toast: 책장에 노란 책이 꽂혔다 — 노랑 · 기다림
  - id: library.talk:elephant#mem4
    on: talk:elephant
    if:
      - ch4
      - "!mem:4"
    do:
      - say: elephant
        lines:
          - 네 번째 책, 초록. 옛 공장 터의 낡은 인식표, 그리고 깊은 숲 은빛 무리의 시험.
          - 너는 혼자 앞서지 않고 무리와 함께 길을 찾았지. 함께 걷는 이가 있으면 그곳이 집이란다.
      - set: mem:4
      - toast: 책장에 초록 책이 꽂혔다 — 초록 · 소속
  - id: library.talk:elephant#mem5
    on: talk:elephant
    if:
      - done3
      - "!mem:5"
    do:
      - say: elephant
        lines:
          - 다섯 번째 책, 파랑. 동굴의 진주와 꺼진 등대의 렌즈. 바다 위 배들을 위해 불을 다시 밝혔지.
          - 책임은 누가 시켜서가 아니라, 누군가를 지키고 싶어서 지는 것이란다.
      - set: mem:5
      - toast: 책장에 파란 책이 꽂혔다 — 파랑 · 책임
  - id: library.talk:elephant#mem6
    on: talk:elephant
    if:
      - ch6
      - "!mem:6"
    do:
      - say: elephant
        lines:
          - 여섯 번째 책, 남색. 눈 덮인 산의 구조대장 바우와 아기 펭귄들, 그리고 길을 내준 늙은 호랑이 범.
          - 누군가를 위해 자기 것을 내어 준 마음은 눈 속에서도 꺼지지 않는다.
      - set: mem:6
      - toast: 책장에 남색 책이 꽂혔다 — 남색 · 희생
  - id: library.talk:elephant#mem7
    on: talk:elephant
    if:
      - ch7
      - "!mem:7"
    do:
      - say: elephant
        lines:
          - 일곱 번째 책, 보라. 구름 목장의 들개 재. 너는 짖지도 싸우지도 않고 곁에 앉아 기다렸지.
          - 용서는 상처를 지우는 게 아니라, 그 곁에 함께 앉아 주는 것이란다.
      - set: mem:7
      - toast: 책장에 보라 책이 꽂혔다 — 보라 · 용서
  - id: library.talk:elephant#shelfwon
    on: talk:elephant
    if:
      - shelf:won
    do:
      - say: elephant
        lines:
          - 바닥의 책들이 또 뒤섞였구나. 네 앞발이면 금방이지. 한 번 더 부탁하마.
      - set: shelf:on
  - id: library.talk:elephant#shelf
    on: talk:elephant
    if:
      - shelf:ask
    do:
      - emote: elephant
        clip: Wave
      - say: elephant
        mark: "♥"
        lines:
          - 고맙구나. 문 앞에 책들이 한 줄로 서 있을 게다. 왼쪽부터 작은 책, 오른쪽으로 갈수록 큰 책이 되게 세워 다오.
          - 두 책 사이의 파란 발판에 가만히 서 있으면 그 두 권이 자리를 바꾼단다. 또 바꾸려면 내려왔다가 다시 서고.
          - 바꿀 수 있는 횟수는 책 위에 적혀 있다. 세 줄을 다 세우면 된다. 노란 발판에서 시작하거라.
      - set: shelf:on
  # 일곱 권이 다 찬 뒤
  - id: library.talk:elephant
    on: talk:elephant
    if:
      - mem:all
    do:
      - say: elephant
        lines:
          - 일곱 빛깔이 다 꽂혔구나. 이 책장은 네가 걸어온 길 그 자체란다.
          - 잊지 않으면 떠난 것이 아니야. 언제든 다시 와서 읽고 가거라.
          - 그런데 나는 덩치가 커서 바닥에 쌓인 책은 잘 못 세운단다. 책 세우는 일을 좀 도와주겠니?
      - set: shelf:ask
  # 새로 읽어 줄 기억이 없을 때
  - id: library.talk:elephant#shelfask
    on: talk:elephant
    if:
      - mem:3
    do:
      - say: elephant
        lines:
          - 지금은 새로 읽어 줄 기억이 없구나. 빈칸은 네가 앞으로 걸어갈 길이다.
          - 그런데 나는 덩치가 커서 바닥에 쌓인 책은 잘 못 세운단다. 책 세우는 일을 좀 도와주겠니?
      - set: shelf:ask
  - id: library.talk:elephant#wait
    on: talk:elephant
    do:
      - say: elephant
        lines:
          - 지금은 새로 읽어 줄 기억이 없구나. 빈칸은 네가 앞으로 걸어갈 길이다.
          - 다음 빛깔을 찾으면 다시 오너라.
  - id: library.shelf:win
    on: shelf:win
    if:
      - shelf:on
      - "!shelf:won"
    do:
      - clear: shelf:on
      - emote: elephant
        clip: Yes
      - say: elephant
        lines:
          - 반듯하구나. 작은 책도 큰 책도 제자리가 있지. 서 있을 곳을 아는 책은 다시는 길을 잃지 않는단다.
          - 조가비를 받거라. 도서관 일꾼의 품삯이다.
      - shells: 5
      - set: shelf:won
      - toast: 코리의 책을 순서대로 꽂았다!
  - id: library.shelf:win#2
    on: shelf:win
    if:
      - shelf:on
    do:
      - clear: shelf:on
      - emote: elephant
        clip: Yes
      - say: elephant
        lines:
          - 또 반듯해졌구나. 코끼리의 기억에 네 이름을 한 번 더 적어 두마.
  # ── 120단계: 코리의 제자 아기 부엉이 소리와 책 짝 맞추기 — 바닥의 책 여덟 권을 밟아 뒤집어 같은 빛깔 넷 찾기, 틀려도 다섯 번까지(src/pairs.ts, 첫 기억 뒤) ──
  - id: library.talk:owlet#on
    on: talk:owlet
    if:
      - pairs:on
    do:
      - say: owlet
        lines:
          - 부엉! 책을 밟아서 뒤집어 봐. 어느 빛깔이 어디 있었는지 잘 기억해야 해!
  - id: library.talk:owlet#won
    on: talk:owlet
    if:
      - pairs:won
    do:
      - say: owlet
        lines:
          - 또 해 볼래? 이번엔 책을 새로 섞었어. 부엉!
      - set: pairs:on
  - id: library.talk:owlet
    on: talk:owlet
    if:
      - mem:1
    do:
      - emote: owlet
        clip: Wave
      - say: owlet
        lines:
          - 부엉! 나는 코리 선생님의 제자 소리야. 선생님처럼 다 기억하는 도서관장이 되고 싶어서 기억 놀이를 하고 있어.
          - 바닥에 엎어 둔 책 여덟 권 보이지? 같은 빛깔 책이 두 권씩 있어. 책을 밟으면 뒤집혀서 빛깔이 보여.
          - 두 권을 뒤집어 같은 빛깔이면 그대로 펼쳐 두고, 다르면 다시 엎어져. 틀려도 다섯 번까지! 여섯 번째로 틀리면 끝이야. 넷 다 찾아 봐!
      - set: pairs:on
  - id: library.pairs:win
    on: pairs:win
    if:
      - pairs:on
      - "!pairs:won"
    do:
      - clear: pairs:on
      - emote: owlet
        clip: Dance
      - say: owlet
        lines:
          - 부엉부엉! 넷 다 찾았어! 멍멍이는 코리 선생님만큼 기억을 잘하는구나.
          - 이건 선생님이 기억 놀이 상으로 주라고 맡긴 조가비야!
      - shells: 5
      - set: pairs:won
      - toast: 소리의 책 짝 맞추기를 해냈다!
  - id: library.pairs:win#2
    on: pairs:win
    if:
      - pairs:on
    do:
      - clear: pairs:on
      - emote: owlet
        clip: Yes
      - say: owlet
        lines:
          - 또 다 찾았어! 나도 언젠가 멍멍이처럼 할 거야.
  - id: library.pairs:lose
    on: pairs:lose
    if:
      - pairs:on
    do:
      - clear: pairs:on
      - say: owlet
        lines:
          - 부엉… 기회를 다 썼어. 뒤집었던 책의 빛깔과 자리를 함께 기억해 봐 — 처음 보는 책부터 뒤집는 것도 요령이야.
          - 다시 하려면 말 걸어 줘!
`,Or=`# 등대 안(lighthouse) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 38
scene: lighthouse
rules:
  - id: lighthouse.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 등대 안은 서늘하다. 바닥에 빨간 발판 두 개, 그 앞에 네모난 돌 두 개.
          - 돌을 밀어 발판에 올려 보자. (돌을 향해 계속 걸으면 민다)
  - id: lighthouse.plate:3,5
    on: plate:3,5
    if:
      - p:9,5
      - "!puzzle"
    do:
      - set: p:3,5
      - set: puzzle
      - open:
          - 7
          - 3
      - toast: 발판 두 개가 모두 눌렸다 — 위쪽 문이 열렸다!
  - id: lighthouse.plate:3,5#2
    on: plate:3,5
    do:
      - set: p:3,5
      - toast: 철컥 — 발판이 눌렸다
  - id: lighthouse.unplate:3,5
    on: unplate:3,5
    do:
      - clear: p:3,5
  - id: lighthouse.plate:9,5
    on: plate:9,5
    if:
      - p:3,5
      - "!puzzle"
    do:
      - set: p:9,5
      - set: puzzle
      - open:
          - 7
          - 3
      - toast: 발판 두 개가 모두 눌렸다 — 위쪽 문이 열렸다!
  - id: lighthouse.plate:9,5#2
    on: plate:9,5
    do:
      - set: p:9,5
      - toast: 철컥 — 발판이 눌렸다
  - id: lighthouse.unplate:9,5
    on: unplate:9,5
    do:
      - clear: p:9,5
  - id: lighthouse.door:7,3
    on: door:7,3
    do:
      - say: me
        lines:
          - 꿈쩍도 하지 않는다. 발판 두 개를 눌러야 열리나 보다.
  - id: lighthouse.pickup:ring
    on: pickup:ring
    do:
      - set: has:ring
      - toast: 마법 반지를 얻었다 — 최대 마법 +4
  # ── 151단계: 별의 거울 걸음 — 발판 수수께끼를 푼 뒤 등대지기 조수 별(src/twin.ts) ──
  - id: lighthouse.talk:byeol_l#twinon
    on: talk:byeol_l
    if:
      - twin:on
    do:
      - say: byeol_l
        lines:
          - 문 앞 노란 발판에 서면 시작이야. 노란 고리엔 너, 파란 고리엔 나!
  - id: lighthouse.talk:byeol_l#twinwon
    on: talk:byeol_l
    if:
      - twin:won
      - twin:ask
    do:
      - emote: byeol_l
        clip: Wave
      - say: byeol_l
        lines:
          - 렌즈를 닦았더니 거울이 더 반짝여. 한 번 더 해 볼래?
      - set: twin:on
  - id: lighthouse.talk:byeol_l#twin
    on: talk:byeol_l
    if:
      - twin:ask
    do:
      - emote: byeol_l
        clip: Yes
      - say: byeol_l
        lines:
          - 바닥 가운데 은빛 줄이 거울이야. 나는 네 거울 그림자 — 네가 앞뒤로 가면 나도 앞뒤로, 네가 왼쪽으로 가면 나는 오른쪽으로 가.
          - 노란 고리엔 네가, 파란 고리엔 내가 함께 서면 한 판이야. 세 판을 90초 안에!
          - 그런데 나는 은빛 깔개 밖으로 못 나가고, 빛 기둥에도 막혀. 내가 막힌 사이에 네가 더 걸으면 우리 자리가 어긋나지 — 그걸 잘 써 봐.
      - set: twin:on
  - id: lighthouse.talk:byeol_l
    on: talk:byeol_l
    do:
      - say: byeol_l
        lines:
          - 보리구나! 잿빛이 걷힌 뒤로 루 아저씨 등대 일을 돕고 있어.
          - 렌즈는 빛을 거꾸로 비추거든. 그래서 거울 걸음 연습을 해 — 나랑 같이 해 볼래?
      - set: twin:ask
  - id: lighthouse.twin:win
    on: twin:win
    once: true
    do:
      - clear: twin:on
      - emote: byeol_l
        clip: Dance
      - say: byeol_l
        lines:
          - 세 판 다! 거울인 나를 거꾸로 데리고 다니다니, 렌즈보다 네가 더 똑똑하다.
          - 루 아저씨가 모아 둔 조가비야. 연습 상대 품삯으로 받아 줘.
      - shells: 5
      - set: twin:won
      - toast: 별과 거울 걸음 세 판을 마쳤다!
  - id: lighthouse.twin:win#2
    on: twin:win
    do:
      - clear: twin:on
      - say: byeol_l
        lines:
          - 또 해냈네! 이제 거울 속에서도 길을 잃지 않겠어.
`,kr=`# 핍네 집(pip_house) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 88
scene: pip_house
rules:
  # ── 152단계: 오라 할머니의 조각보 맞추기 — 바다 부적을 받은 뒤 밤에 핍이 권한다(src/quilt.ts) ──
  - id: pip_house.talk:pip#qlton
    on: talk:pip
    if:
      - qlt:on
    do:
      - say: pip
        lines:
          - 빈칸 옆 조각에 가만히 서 있으면 스르르 밀려가! 식탁 위 견본이랑 똑같이 맞춰 줘.
  - id: pip_house.talk:pip#qltwon
    on: talk:pip
    if:
      - qlt:won
      - qlt:ask
    do:
      - emote: pip
        clip: Wave
      - say: pip
        lines:
          - 헤헤… 또 섞어 버렸어. 할머니 오시기 전에 한 번만 더 맞춰 줄래?
      - set: qlt:on
  - id: pip_house.talk:pip#qlt
    on: talk:pip
    if:
      - qlt:ask
    do:
      - emote: pip
        clip: Yes
      - say: pip
        lines:
          - 할머니 앞 바닥에 깔린 거 보여? 아홉 칸에 조각 여덟 장, 한 칸은 비어 있어.
          - 빈칸 옆 조각 위에 가만히 서 있으면 그 조각이 빈칸으로 스르르 밀려가. 제자리에 온 조각은 금실이 반짝여!
          - 식탁 위에 할머니가 만든 작은 견본이 있어. 그거랑 똑같이 — 왼쪽 위부터 점 하나, 둘, 셋… 오른쪽 아래가 빈칸이야.
      - set: qlt:on
  - id: pip_house.talk:pip#qltask
    on: talk:pip
    if:
      - has:charm
    do:
      - say: pip
        lines:
          - (하품) 밤에는 집에 있어야 한대. 할머니가 일찍 자래.
          - 그런데… 할머니 조각보로 놀다가 조각을 다 섞어 버렸어. 할머니가 보시기 전에 같이 맞춰 줄래?
      - set: qlt:ask
  - id: pip_house.talk:pip
    on: talk:pip
    do:
      - emote: pip
        clip: Wave
      - say: pip
        lines:
          - (하품) 밤에는 집에 있어야 한대. 할머니가 일찍 자래.
          - 내일 아침에 또 놀자! 잘 자!
  - id: pip_house.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 실례합니다… 아늑한 집이다. 난롯불 냄새가 난다.
  # 64단계: 부적을 받은 뒤 오라 할머니는 목도리를 물들여 준다(가게 dye)
  # 152단계: 조각보를 맞추는 동안 할머니는 살짝 거든다(물들이기 가게는 다 맞춘 뒤에)
  - id: pip_house.talk:ora#qlton
    on: talk:ora
    if:
      - qlt:on
    do:
      - say: ora
        lines:
          - 허허, 핍 녀석이 또 섞어 놨구나. 서두르지 말고 — 빈칸을 움직인다고 생각하면 쉽단다.
  # ── 162단계: 쿠키 굽기(src/bake.ts) — 조각보를 맞춘 뒤. cook:again이 있을 때만 놀이를 권해, 한 번 걸러 한 번은 목도리 가게가 열린다 ──
  - id: pip_house.talk:ora#cookon
    on: talk:ora
    if:
      - cook:on
    do:
      - say: ora
        lines:
          - 쪽지는 노란 발판 곁에 붙여 놨단다. 오븐은 금빛이 될 때까지 기다리고 — 너무 일찍 열면 설익는단다.
  - id: pip_house.talk:ora#cookask
    on: talk:ora
    if:
      - qlt:won
      - "!cook:ask"
    do:
      - say: ora
        lines:
          - 조각보도 맞췄으니, 이번엔 할미랑 쿠키를 구워 볼 테냐? 핍이 제일 좋아하는 거란다.
      - set: cook:ask
      - set: cook:again
  - id: pip_house.talk:ora#cook
    on: talk:ora
    if:
      - cook:ask
      - cook:again
      - "!cook:won"
    do:
      - emote: ora
        clip: Yes
      - say: ora
        lines:
          - 쪽지에 적힌 차례대로 재료 앞에 서면 그릇에 들어간단다. 쪽지는 노란 발판 곁에서만 보이니 잘 외우렴.
          - 다 넣으면 오븐이 켜지지. 불빛이 하얗다가 금빛이 되는데, 바로 그때 오븐 앞에 서서 꺼내야 한다. 늦으면 홀랑 타 버린단다.
          - 세 판만 구우면 된다. 자, 앞발부터 씻고!
      - set: cook:on
      - clear: cook:again
  - id: pip_house.talk:ora#cookwon
    on: talk:ora
    if:
      - cook:won
      - cook:again
    do:
      - say: ora
        lines:
          - 핍이 쿠키를 다 먹어 버렸지 뭐냐. 또 구워 볼 테냐?
      - set: cook:on
      - clear: cook:again
  - id: pip_house.talk:ora
    on: talk:ora
    if:
      - has:charm
    do:
      - say: ora
        lines:
          - 부적이 잘 어울리는구나. 바다가 너를 지켜 줄 게다.
          - "그 목도리… 빛깔이 하나도 없구나. 다리에 돌아온 빛깔이라면 할미가 떠서 물들여 주마."
          - "피곤하면 등잔 옆 방석에서 쉬어 가렴. 웅크리고 누우면… 보고 싶은 이들이 꿈에 찾아온단다."
      - shop: dye
      - set: cook:again
  - id: pip_house.talk:ora#2
    on: talk:ora
    if:
      - done2
    do:
      - emote: ora
        clip: Yes
      - say: ora
        lines:
          - 미나한테 들었다. 동굴의 진주를 찾아 바다에 돌려줬다지?
          - 이건 내가 젊을 때 지니던 바다 부적이란다. 이제 네가 가지렴.
      - set: has:charm
      - toast: 바다 부적을 얻었다 — 최대 생명력 +2
      - emote: ora
        clip: Wave
  - id: pip_house.talk:ora#3
    on: talk:ora
    if:
      - q2
      - "!ora-flask"
    do:
      - say: ora
        lines:
          - 동굴에 간다고? 거긴 잿빛 안개에 물든 늑대들이 돌아다녀. 나쁜 아이들이 아니라 마음을 잃은 거란다.
          - 그 녀석들은 눈만 좋지 귀는 어둡단다. 몸을 낮추고 살금살금 지나가면 바로 옆까지 가도 몰라. (4 은밀 모드)
          - 이 물약도 가져가렴. 마법이 바닥나면 마시고.
      - set: ora-flask
      - spawn: flask
        at:
          - 7.5
          - 4.5
  - id: pip_house.talk:ora#4
    on: talk:ora
    if:
      - q2
    do:
      - say: ora
        lines:
          - 몸을 낮추고 살금살금. 그리고 숨을 땐 꼼짝 말고. 기억하렴.
  - id: pip_house.talk:ora#5
    on: talk:ora
    do:
      - emote: ora
        clip: Wave
      - say: ora
        lines:
          - 어서 오렴. 나는 핍의 할미 오라란다.
          - 우리 핍이랑 놀아 줘서 고맙구나. 부두의 미나가 요즘 걱정이 많던데, 가 보렴.
  # 77단계: 등잔 옆 방석에 웅크려 잠들면 꿈 — 보리가 살던 집
  - id: pip_house.sit:cushion
    on: sit:cushion
    do:
      - say: me
        lines:
          - "(방석이 따뜻하다… 등잔 불빛이 흔들린다. 스르르 눈이 감긴다.)"
      - go: dream
        at: [6.5, 6.5]
        heading: 3.14159
  - id: pip_house.qlt:win
    on: qlt:win
    once: true
    do:
      - clear: qlt:on
      - emote: ora
        clip: Yes
      - say: ora
        lines:
          - 어머나, 조각보가 처음 그대로구나! 핍이 섞어 놓은 걸 네가 맞췄다고?
          - 이건 할미가 바느질 삯으로 모아 둔 조가비란다. 고맙구나.
      - shells: 5
      - set: qlt:won
      - toast: 오라 할머니의 조각보를 맞췄다!
  - id: pip_house.qlt:win#2
    on: qlt:win
    do:
      - clear: qlt:on
      - say: ora
        lines:
          - 또 맞췄구나. 이러다 할미보다 바느질 솜씨가 좋아지겠다.
  - id: pip_house.cook:win
    on: cook:win
    if:
      - cook:on
      - "!cook:won"
    do:
      - clear: cook:on
      - emote: ora
        clip: Dance
      - say: ora
        lines:
          - 어머나, 집 안에 고소한 냄새가 가득하구나! 핍이 부두에서부터 뛰어오겠어.
          - 맛은 손이 아니라 기다리는 마음이 낸단다. 이건 할미의 쿠키 단지에서 나온 조가비다.
      - shells: 5
      - set: cook:won
      - toast: 오라 할머니와 쿠키 세 판을 구웠다!
  - id: pip_house.cook:win#2
    on: cook:win
    if:
      - cook:on
    do:
      - clear: cook:on
      - emote: ora
        clip: Yes
      - say: ora
        lines:
          - 또 노릇노릇하구나. 이제 오븐은 너한테 맡겨도 되겠다.
  # ── 168단계: 꿈 배달부 부엉이 달무리 — 첫 꿈 뒤 방석 곁. 꿈속 보리네 집에 물건을 보낸다(가게 dreambox) ──
  - id: pip_house.talk:moonowl#hello
    on: talk:moonowl
    once: true
    do:
      - emote: moonowl
        clip: Wave
      - say: moonowl
        lines:
          - 부우… 쉿, 나는 꿈 배달부 달무리야. 방석에서 꾸는 꿈에 물건을 날라 주지.
          - 네가 다녀온 그 집, 네 물건은 다 치워져 있더라. 잊어서가 아니야. 보면 눈물이 나서 상자에 넣어 둔 거야.
          - 조가비를 주면 하나씩 꺼내 놓아 줄게. 식구들은 누가 했는지 모르겠지만… 꿈에서는 조금 웃을 거야.
      - shop: dreambox
  - id: pip_house.talk:moonowl
    on: talk:moonowl
    do:
      - say: moonowl
        mark: "?"
        lines:
          - 부우. 오늘은 무얼 꿈에 보낼까?
      - shop: dreambox
`,Ar=`# 눈 덮인 산(snowmount) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 86
scene: snowmount
rules:
  - id: snowmount.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 코끝이 시리다. 온 세상이 하얗다.
          - 위쪽 비탈에서 눈보라가 몰아친다. 아래에 작은 오두막이 보인다.
  # ── 144단계: 구조대장 바우 대신 아기 펭귄 셋 줄 세워 눈길 산책 — 깃발 문 셋을 돌아 오두막 문 앞으로(src/parade.ts, 6장 뒤) ──
  - id: snowmount.talk:bau#pwalkon
    on: talk:bau
    if:
      - pwalk:on
    do:
      - say: bau
        lines:
          - 아이들이 문 앞에서 기다려. 노란 고리가 있는 깃발 문부터 차례로! 뛰면 아이들이 놓쳐.
  - id: snowmount.talk:bau#pwalkwon
    on: talk:bau
    if:
      - pwalk:won
      - pwalk:ask
    do:
      - emote: bau
        clip: Wave
      - say: bau
        lines:
          - 아이들이 또 산책 가자고 졸라. 한 번 더 부탁해도 될까?
      - set: pwalk:on
  - id: snowmount.talk:bau#pwalk
    on: talk:bau
    if:
      - pwalk:ask
    do:
      - emote: bau
        clip: Yes
      - say: bau
        lines:
          - 아이들은 앞장선 발자국을 그대로 밟으며 줄줄이 따라와. 오두막 문 앞에서 기다리게 할게.
          - 깃발 문 셋을 차례로 지나 다시 문 앞으로 데려와 줘. 노란 고리가 다음 문이야. 60초 안에!
          - 단, 뛰면 안 돼(1 일반 모드로 걷기). 아이들이 놓치면 그 자리에 주저앉아. 그럼 돌아가서 곁에 서 줘.
      - set: pwalk:on
  - id: snowmount.talk:bau
    on: talk:bau
    if:
      - ch6
    do:
      - say: bau
        mark: "♥"
        lines:
          - 아이들이 난로 앞에서 잘 자. 고맙다, 보리.
          - 다리가 나으면 범 영감 대신 꼭대기에 올라가 볼 생각이야. 이번엔 내 차례지.
          - 그런데 다리 때문에 아이들 산책을 못 시켜 줘서 걱정이야. 네가 아이들을 데리고 눈길 산책 좀 해 줄래? (한 번 더 말 걸기)
      - set: pwalk:ask
  - id: snowmount.talk:bau#2
    on: talk:bau
    if:
      - rescued:peng1
      - rescued:peng2
      - rescued:peng3
      - c6beom
    do:
      - emote: bau
        clip: Yes
      - say: bau
        mark: "♥"
        lines:
          - 셋 다 왔구나! 고맙다, 보리. 정말 고맙다.
          - …사실 내 다리, 지난 눈보라 때 아기 토끼를 감싸 안고 구르다 다쳤어. 후회는 없어.
          - 내 것을 조금 내어 줘서 누군가 따뜻해진다면, 그건 잃은 게 아니거든.
          - 범 영감도 그래. 몇 해째 고개 꼭대기에서 혼자 바람을 막고 있지. 그 덕에 이 산이 아직 살아 있어.
      - say: bau
        lines:
          - 이건 구조대가 대대로 지켜 온 남색 빛 조각이야. 눈보라 밤하늘 색이지.
          - 하늘에 놓아 줘. 다리 건너편 누군가에게도 이 따뜻함이 닿게.
      - set: ch6
      - cut: ch6
      - toast: ★ 6장 「희생」 완료! — 아기 펭귄 셋이 오두막에서 몸을 녹인다
      - shells: 8
  - id: snowmount.talk:bau#3
    on: talk:bau
    if:
      - rescued:peng1
      - rescued:peng2
      - rescued:peng3
    do:
      - say: bau
        lines:
          - 셋 다 왔구나! …그런데 꼭대기 범 영감은 만나 봤니?
          - 셋째 아이가 영감 품에서 잤다던데. 인사는 드리고 와.
  - id: snowmount.talk:bau#4
    on: talk:bau
    if:
      - c6q
    do:
      - say: bau
        lines:
          - 눈보라 속에선 눈이 소용없어. 코를 믿어.
          - 아이들 냄새는 비린 바다 냄새야. 찾으면 오두막으로 내려보내 줘.
  - id: snowmount.talk:bau#5
    on: talk:bau
    do:
      - emote: bau
        clip: Wave
      - say: bau
        lines:
          - 어서 와, 개 친구. 나는 이 산 구조대장 바우야. 세인트버나드지.
          - 큰일이야. 얼음 호수에서 놀던 아기 펭귄 셋이 눈보라에 길을 잃었어.
          - 내가 가야 하는데… 다리가 이래서.
          - 네가 가 줄 수 있겠니? 눈보라 속에선 눈보다 코가 나아. 냄새를 맡을 줄 안다면(G) 금방 찾을 거야.
          - 조심해. 위쪽엔 잿빛에 물든 허스키들이 돌아다녀. 원래 우리 구조견이었는데…
      - set: c6q
  # 104단계: 다람의 멀리 가는 편지(far:bag)
  - id: snowmount.talk:beom#far
    on: talk:beom
    if:
      - far:bag
      - "!far:beom"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 작은 소포를 건넸다. 아기 펭귄 솜솜이 보낸 것이다)
      - say: beom
        mark: "…"
        lines:
          - …목도리? 솜솜이 떴다고. 코가 삐뚤빼뚤하군.
          - (범이 목도리를 천천히 목에 감는다.) …이 고개 바람이 오늘은 하나도 안 차구나.
      - set: far:beom
      - toast: 범에게 솜솜의 목도리를 전했다
  # ── 133단계: 범의 눈길 산책 — 앞장선 범의 발자국을 밟으며 따라가기(src/stroll.ts, 6장 뒤) ──
  - id: snowmount.talk:beom#walkon
    on: talk:beom
    if:
      - walk:on
    do:
      - say: beom
        lines:
          - 내 곁에 서라. 걷기 시작하면 내 발자국만 밟고 오너라. 눈이 금세 덮으니 너무 처지지 말고.
  - id: snowmount.talk:beom#walkwon
    on: talk:beom
    if:
      - walk:won
      - walk:ask
    do:
      - say: beom
        mark: "…"
        lines:
          - …또 걷고 싶으냐. 좋다, 늙은 다리도 가끔은 풀어 줘야지.
      - set: walk:on
  - id: snowmount.talk:beom#walk
    on: talk:beom
    if:
      - walk:ask
    do:
      - emote: beom
        clip: Yes
      - say: beom
        lines:
          - 눈보라가 그친 뒤로 이 비탈을 한 바퀴 도는 게 내 버릇이다. 고개에서 내려가 동쪽으로 돌아 눈사람 자리 위까지.
          - 내가 앞장서마. 눈 위에 내 발자국이 남는다 — 그 자리를 밟으며 따라오너라. 발자국은 눈에 곧 덮인다.
          - 스무 개를 밟으면 함께 걸은 걸로 치지. 너무 멀어지면 나는 고개로 돌아가 다시 기다린다.
      - set: walk:on
  - id: snowmount.talk:beom
    on: talk:beom
    if:
      - ch6
    do:
      - say: beom
        mark: "…"
        lines:
          - …재를 만나거든 전해라.
          - 기다리는 자가 있다고. 이 늙은 호랑이도 그중 하나라고.
          - …그 전에, 눈길 산책이나 같이 하겠느냐? 늙은이 발이 느리니 따라오기는 쉬울 게다. (한 번 더 말 걸기)
      - set: walk:ask
  - id: snowmount.talk:beom#2
    on: talk:beom
    if:
      - c6beom
    do:
      - say: beom
        lines:
          - 내 자리는 여기다. 이 고개에 바람이 들지 않게 막는 게 내 몫이지.
          - 아이를 데리고 내려가라. 나는 괜찮다.
  - id: snowmount.talk:beom#3
    on: talk:beom
    do:
      - say: beom
        mark: "…"
        lines:
          - …개로군. 이 눈보라를 뚫고 왔나.
          - 저 아이는 내 품에서 잠들었다. 데려가라.
      - say: beom
        lines:
          - 너, 무지개 다리를 다시 빛내고 있다는 그 개지?
          - 그렇다면 알아 둬라. 이 모든 잿빛 한가운데에는 "재"라는 들개가 있다.
          - 재는 길에서 혼자 생을 마쳤다. 아무도 이름을 불러 주지 않았지.
          - 그래서 믿는다. 아무도 자기를 기다리지 않는다고. 그 믿음이 안개가 되어 다리를 덮었다.
          - 재를 미워하지 마라. 그 녀석은… 그냥 추운 거다.
      - set: c6beom
      - set: c6q
      - toast: 범에게서 들개 "재"의 이야기를 들었다
  - id: snowmount.talk:peng1
    on: talk:peng1
    if:
      - rescued:peng2
      - rescued:peng3
    do:
      - &a1
        say: peng1
        lines:
          - 삐약… 삐약… 추워요…
          - 하얀 것만 보여서 길을 잃었어요.
      - &a2
        say: me
        lines:
          - (괜찮아. 바우 아저씨의 구조 썰매에 태워 줄게. 내리막을 미끄러지면 금방 오두막이야.)
      - sled: peng1
      - &a3
        set: rescued:peng1
  - id: snowmount.talk:peng1#2
    on: talk:peng1
    do:
      - *a1
      - *a2
      - sled: peng1
      - *a3
      - toast: 아기 펭귄이 구조 썰매를 타고 오두막으로 미끄러져 갔다
  # ── 177단계: 얼음 못 섬의 뽀득은 얼음에 갇혀 있다 — 헤엄쳐 가서 곁에서 두 번 짖는다(src/trials.ts) ──
  - id: snowmount.trial:done
    on: trial:done
    do:
      - set: tr:ice
      - emote: peng2
        clip: Wave
      - say: peng2
        mark: "♥"
        lines:
          - 푸하! 멍멍 소리가 얼음을 깼어요!
      - toast: 얼음이 깨졌다 — 뽀득에게 말을 걸자
  - id: snowmount.talk:peng2#ice
    on: talk:peng2
    if:
      - "!tr:ice"
      - "!rescued:peng2"
    do:
      - say: peng2
        mark: "…"
        lines:
          - (톡톡… 톡톡… 얼음 안에서 작은 부리로 두드리는 소리가 난다.)
      - say: me
        lines:
          - (얼음이 두껍다. 바로 곁에서 크게 짖으면(R) 깨질지도 모른다.)
  - id: snowmount.talk:peng2
    on: talk:peng2
    if:
      - rescued:peng1
      - rescued:peng3
    do:
      - &a4
        say: peng2
        lines:
          - 멍멍이다! 엄마가 멍멍이는 착하댔어요!
          - 발이 꽁꽁 얼었어요…
      - &a5
        say: me
        lines:
          - (괜찮아. 바우 아저씨의 구조 썰매에 태워 줄게. 내리막을 미끄러지면 금방 오두막이야.)
      - sled: peng2
      - &a6
        set: rescued:peng2
  - id: snowmount.talk:peng2#2
    on: talk:peng2
    do:
      - *a4
      - *a5
      - sled: peng2
      - *a6
      - toast: 아기 펭귄이 구조 썰매를 타고 오두막으로 미끄러져 갔다
  - id: snowmount.talk:peng3
    on: talk:peng3
    if:
      - rescued:peng1
      - rescued:peng2
    do:
      - &a7
        say: peng3
        lines:
          - 호랑이 할아버지 털 속은 따뜻했어요.
          - 할아버지는 왜 같이 안 내려가요?
      - &a8
        say: me
        lines:
          - (괜찮아. 바우 아저씨의 구조 썰매에 태워 줄게. 내리막을 미끄러지면 금방 오두막이야.)
      - sled: peng3
      - &a9
        set: rescued:peng3
  - id: snowmount.talk:peng3#2
    on: talk:peng3
    do:
      - *a7
      - *a8
      - sled: peng3
      - *a9
      - toast: 아기 펭귄이 구조 썰매를 타고 오두막으로 미끄러져 갔다
  # 100단계: 설산 우체국 — 남쪽 얼음 바다에서 온 편지
  - id: snowmount.talk:peng1h#mail
    on: talk:peng1h
    if:
      - snow:post
      - "!snl:1"
    do:
      - say: me
        lines:
          - (펭달이 맡긴 편지를 콩콩에게 건넸다.)
      - emote: peng1h
        clip: Dance
      - say: peng1h
        lines:
          - 엄마 글씨다! "콩콩아, 얼음 바다에 봄이 오면 데리러 갈게." 삐약!
          - 난로 앞에서 매일 읽을 거예요!
      - set: snl:1
      - toast: 콩콩에게 편지를 전했다
  - id: snowmount.talk:peng2h#mail
    on: talk:peng2h
    if:
      - snow:post
      - "!snl:2"
    do:
      - say: me
        lines:
          - (펭달이 맡긴 편지를 뽀득에게 건넸다.)
      - emote: peng2h
        clip: Dance
      - say: peng2h
        lines:
          - 아빠가 그린 물고기 그림이에요! 이만큼 큰 거 잡았대요!
          - 나도 커서 아빠보다 큰 거 잡을 거예요. 멍멍이 아저씨도 줄게요!
      - set: snl:2
      - toast: 뽀득에게 편지를 전했다
  - id: snowmount.talk:peng3h#mail
    on: talk:peng3h
    if:
      - snow:post
      - "!snl:3"
    do:
      - say: me
        lines:
          - (펭달이 맡긴 편지를 솜솜에게 건넸다.)
      - emote: peng3h
        clip: Dance
      - say: peng3h
        lines:
          - '"솜솜아, 목도리 뜨는 법은 할머니한테 배우렴." …할머니 편지도 들었어요!'
          - 이제 호랑이 할아버지 목도리, 진짜 예쁘게 뜰 수 있어요.
      - set: snl:3
      - toast: 솜솜에게 편지를 전했다
  - id: snowmount.talk:peng1h
    on: talk:peng1h
    do:
      - say: peng1h
        mark: "♥"
        lines:
          - 난로 따뜻해요! 삐약!
  - id: snowmount.talk:peng2h
    on: talk:peng2h
    do:
      - say: peng2h
        lines:
          - 멍멍이 아저씨 발자국 따라왔어요!
  - id: snowmount.talk:peng3h
    on: talk:peng3h
    do:
      - say: peng3h
        lines:
          - 호랑이 할아버지한테 목도리 떠 드릴 거예요.
  # ── 150단계: 펭달의 소포 쌓기 — 편지를 다 전한 뒤, 썰매 짐칸에 소포를 여덟 층(src/stack.ts) ──
  - id: snowmount.talk:postpeng#stkon
    on: talk:postpeng
    if:
      - stk:on
    do:
      - say: postpeng
        lines:
          - 우체국 앞 노란 발판에 서! 소포가 아래 소포 바로 위에 올 때 Space야.
  - id: snowmount.talk:postpeng#stkwon
    on: talk:postpeng
    if:
      - stk:won
      - stk:ask
    do:
      - emote: postpeng
        clip: Wave
      - say: postpeng
        lines:
          - 또 소포가 산더미야! 한 번 더 쌓아 줄래? 이번에도 여덟 층!
      - set: stk:on
  - id: snowmount.talk:postpeng#stk
    on: talk:postpeng
    if:
      - stk:ask
    do:
      - emote: postpeng
        clip: Yes
      - say: postpeng
        lines:
          - 우체국 앞에 썰매 짐칸을 내놨어. 노란 발판에 서면 시작이야.
          - 소포가 짐칸 위에서 좌우로 왔다 갔다 해. 아래 소포 바로 위에 왔을 때 Space를 누르면 툭 내려앉아.
          - 어긋나면 삐져나온 데는 잘려 나가서 위로 갈수록 좁아져. 하나도 안 겹치면 와르르! 여덟 층을 쌓으면 성공이야.
      - set: stk:on
  # 100단계: 설산 우체국장 펭귄 펭달 — 우체부 다람의 우편 가방(snow:bag) → 아기 펭귄 셋에게 편지(snow:post · snl:1~3) → snow:done
  - id: snowmount.talk:postpeng
    on: talk:postpeng
    if:
      - snow:done
    do:
      - say: postpeng
        lines:
          - 아이들이 답장을 쓰느라 난로 앞이 시끄러워. 좋은 소리지.
          - 봄이 오면 내가 직접 얼음 바다까지 배달할 거야. 펭귄은 헤엄이 빠르거든!
          - 그런데 겨울 소포가 산더미야. 썰매에 차곡차곡 쌓는 것 좀 도와줄래?
      - set: stk:ask
  - id: snowmount.talk:postpeng#2
    on: talk:postpeng
    if:
      - snow:post
      - snl:1
      - snl:2
      - snl:3
    do:
      - emote: postpeng
        clip: Wave
      - say: postpeng
        lines:
          - 셋 다 웃었다고? 그럼 이 산 우체국이 문을 연 보람이 있네.
          - 이건 배달 삯이야. 그리고 다람에게 전해 줘 — 산 우편길이 다시 열렸다고!
      - clear: snow:post
      - set: snow:done
      - shells: 6
      - toast: 설산 우체국 편지를 모두 전했다!
  - id: snowmount.talk:postpeng#3
    on: talk:postpeng
    if:
      - snow:post
    do:
      - say: postpeng
        lines:
          - 편지는 셋이야. 콩콩 · 뽀득 · 솜솜 — 다들 오두막 난로 앞에 있어.
          - 말을 걸면 전해져. 다 전하면 나한테 와 줘.
  - id: snowmount.talk:postpeng#4
    on: talk:postpeng
    if:
      - snow:bag
      - rescued:peng1
      - rescued:peng2
      - rescued:peng3
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 우편 가방을 건넸다.)
      - say: postpeng
        lines:
          - 다람의 가방이다! 눈보라에 산길이 막혀서 몇 달째 소식이 끊겼었지.
          - 어디 보자… 남쪽 얼음 바다에서 온 편지가 셋. 콩콩 · 뽀득 · 솜솜 앞이야. 아이들 엄마 아빠가 보냈구나.
          - 나는 우체국을 비울 수 없어. 오두막 아이들에게 네가 전해 줄래?
      - clear: snow:bag
      - set: snow:post
      - toast: 아기 펭귄 셋에게 갈 편지를 받았다
  - id: snowmount.talk:postpeng#5
    on: talk:postpeng
    if:
      - snow:bag
    do:
      - say: postpeng
        lines:
          - 다람의 가방이구나. 그런데 받을 아이들이… 아직 산 위에서 길을 잃었다고?
          - 바우 대장을 도와 아이들부터 찾아 줘. 편지는 그다음에 나누자.
  - id: snowmount.talk:postpeng#6
    on: talk:postpeng
    do:
      - say: postpeng
        lines:
          - 여기는 설산 우체국. 나는 우체국장 펭귄 펭달이야.
          - 눈보라 때문에 산 아래 우편길이 끊겼어. 정원 우체부 다람이 가방을 보내 주면 좋을 텐데.
  # 58단계: 검은 고양이 모리 — 먼저 와 있다
  - id: snowmount.talk:mori
    on: talk:mori
    if:
      - "ch6"
    do:
      - say: mori
        lines:
          - "펭귄들이 너를 \\"멍멍 아저씨\\"라고 부르더라. …안 웃었어. 진짜야."
  - id: snowmount.talk:mori#2
    on: talk:mori
    do:
      - emote: mori
        clip: Wave
      - say: mori
        lines:
          - "또 만났네. 말했잖아, 어디든 먼저 와 있다고."
          - "눈보라 속에선 눈이 소용없어. 네 코를 믿어(G)."
          - "꼭대기 바위굴의 늙은 호랑이한테도 가 봐. 들개 이야기를 알고 있으니까."
  # 63단계: 구조대원 하늘 — 바우 구조대 물품
  - id: snowmount.talk:hanul
    on: talk:hanul
    if:
      - "!met:hanul"
    do:
      - say: hanul
        lines:
          - "구조대원 하늘이야. 바우 대장님 밑에서 썰매를 끌지."
          - "구조대 물건을 조금 나눠 줄 수 있어. 호루라기는 멀리까지 울리고, 담요는 눈보라 속에서도 따뜻해."
      - set: met:hanul
      - shop: rescue
  - id: snowmount.talk:hanul#2
    on: talk:hanul
    do:
      - say: hanul
        lines:
          - "필요한 게 있으면 말해. 구조대는 서로 돕는 거니까."
      - shop: rescue
  # 69단계: "셋을 모두 찾았다"는 마지막 썰매가 오두막에 닿은 뒤에 판단한다(전에는 말을 건 순간 판단해서, 앞 썰매가 아직 가는 중이면 보통 알림이 나왔다)
  - id: snowmount.sled:done
    on: sled:done
    once: true
    if:
      - rescued:peng1
      - rescued:peng2
      - rescued:peng3
    do:
      - toast: 아기 펭귄 셋을 모두 찾았다! — 오두막의 바우에게 돌아가자

  # ── 111단계: 아기 북극여우 눈꽃의 눈사람 — 눈덩이 둘을 굴려 눈사람 자리 (13, 10) · (15, 10)에(6장 뒤, 눈보라가 그친 비탈) ──
  - id: snowmount.plate:13,10
    on: plate:13,10
    if:
      - sm:b
      - "!snow:done"
    do:
      - set: sm:a
      - set: snow:done
      - emote: snowfox
        clip: Dance
      - toast: 눈사람 둘이 섰다! 눈꽃에게 가 보자
  - id: snowmount.plate:13,10#2
    on: plate:13,10
    do:
      - set: sm:a
      - toast: 눈사람 자리에 눈덩이가 놓였다
  - id: snowmount.unplate:13,10
    on: unplate:13,10
    do:
      - clear: sm:a
  - id: snowmount.plate:15,10
    on: plate:15,10
    if:
      - sm:a
      - "!snow:done"
    do:
      - set: sm:b
      - set: snow:done
      - emote: snowfox
        clip: Dance
      - toast: 눈사람 둘이 섰다! 눈꽃에게 가 보자
  - id: snowmount.plate:15,10#2
    on: plate:15,10
    do:
      - set: sm:b
      - toast: 눈사람 자리에 눈덩이가 놓였다
  - id: snowmount.unplate:15,10
    on: unplate:15,10
    do:
      - clear: sm:b
  # ── 117단계: 아기 북극여우 눈꽃과 눈싸움 — 눈 선 아래에서 F로 세 번 맞히기, 세 번 맞으면 진다(src/snowfight.ts, 눈사람 뒤) ──
  - id: snowmount.talk:snowfox#fighton
    on: talk:snowfox
    if:
      - fight:on
    do:
      - say: snowfox
        lines:
          - 헤헤, 말 걸어서 쉬려는 거지? 안 속아! 받아라, 눈덩이!
  - id: snowmount.talk:snowfox#fightwon
    on: talk:snowfox
    if:
      - fight:won
    do:
      - say: snowfox
        lines:
          - 한 판 더! 이번엔 안 질 거야. 눈 선 넘어오면 반칙인 거 알지?
      - set: fight:on
  - id: snowmount.talk:snowfox#fight
    on: talk:snowfox
    if:
      - fight:ask
    do:
      - emote: snowfox
        clip: Wave
      - say: snowfox
        lines:
          - 눈사람 친구들이 심심하대. 그러니까… 눈싸움하자! 나는 저 비탈 위에서 던질게.
          - 멍멍이는 눈 선 아래에서만 던져야 해 — 나무 줄보다 위로 올라오면 반칙! 마법 공(F)으로 나를 세 번 맞히면 멍멍이가 이겨.
          - 내 눈덩이에 세 번 맞으면 내가 이기는 거야. 가만히 서 있으면 다 맞는다? 움직이거나 나무 뒤에 숨어!
      - set: fight:on
  - id: snowmount.fight:win
    on: fight:win
    if:
      - fight:on
      - "!fight:won"
    do:
      - clear: fight:on
      - emote: snowfox
        clip: No
      - say: snowfox
        lines:
          - 으아, 졌다! 털에 눈이 잔뜩 묻었어. 그래도 하나도 안 추워 — 진짜 재밌었어!
          - 이건 굴 깊숙이 숨겨 둔 보물 조가비야. 눈싸움 대장한테 줄게!
      - shells: 5
      - set: fight:won
      - toast: 눈꽃과의 눈싸움에서 이겼다!
  - id: snowmount.fight:win#2
    on: fight:win
    if:
      - fight:on
    do:
      - clear: fight:on
      - emote: snowfox
        clip: Yes
      - say: snowfox
        lines:
          - 또 졌어! 멍멍이 공은 꼭 눈덩이처럼 휘어서 날아와.
  - id: snowmount.fight:lose
    on: fight:lose
    if:
      - fight:on
    do:
      - clear: fight:on
      - emote: snowfox
        clip: Dance
      - say: snowfox
        lines:
          - 내가 이겼다! 멍멍이가 눈사람 같아졌어, 헤헤.
          - 눈덩이가 날아오면 옆으로 비켜! 나무 뒤에 숨으면 못 맞혀. 다시 하고 싶으면 말 걸어 줘!
  - id: snowmount.fight:out
    on: fight:out
    if:
      - fight:on
    do:
      - clear: fight:on
      - say: snowfox
        lines:
          - 반칙! 눈 선 넘어오면 안 된다고 했잖아. 다시 해!
  - id: snowmount.talk:snowfox#paid
    on: talk:snowfox
    if:
      - snow:paid
    do:
      - say: snowfox
        lines:
          - 눈사람 친구들은 밤에도 안 추워. 원래 눈이니까! 나도 털이 눈처럼 하얘서 같이 서 있으면 아무도 못 찾아.
          - 그런데 있잖아… 멍멍이, 눈싸움 할 줄 알아? 하고 싶으면 한 번 더 말 걸어 줘!
      - set: fight:ask
  - id: snowmount.talk:snowfox#done
    on: talk:snowfox
    if:
      - snow:done
    do:
      - emote: snowfox
        clip: Dance
      - say: snowfox
        lines:
          - 와아, 눈사람이 둘이나! 하나는 빨간 목도리, 하나는 파란 목도리야.
          - 엄마가 사냥 나가면 나 혼자 굴 앞을 지켰거든. 이제 둘이 같이 지켜 줄 거야.
          - 이건 고마워서 주는 거야. 눈 속에서 파낸 조가비!
      - shells: 5
      - set: snow:paid
      - toast: 눈꽃의 눈사람을 만들어 주었다!
  - id: snowmount.talk:snowfox#ask
    on: talk:snowfox
    if:
      - snow:ask
    do:
      - say: snowfox
        lines:
          - 눈덩이는 밀면 한 칸씩 굴러가. 뒤로는 못 끌어와서, 벽이나 구석에 붙으면 꼼짝 못 해.
          - 꼼짝 못 하게 되면 산을 내려갔다 오면 돼. 눈이 새로 와서 눈덩이가 처음 자리에 다시 생겨!
  - id: snowmount.talk:snowfox
    on: talk:snowfox
    do:
      - emote: snowfox
        clip: Wave
      - say: snowfox
        lines:
          - 안녕! 나는 아기 북극여우 눈꽃이야. 눈보라가 그쳐서 드디어 굴 밖에 나왔어.
          - 눈사람을 둘 만들고 싶은데, 눈덩이가 너무 무거워. 저기 눈덩이 둘 보이지?
          - 빨간 네모 두 칸이 눈사람 자리야. 눈덩이를 밀어서 굴려 올려 줄래? 둘 다 올리면 내가 머리를 얹을게!
      - set: snow:ask
      - toast: 눈덩이 둘을 밀어 눈사람 자리(빨간 네모)에 올리자
  # ── 122단계: 아기 펭귄 미끌의 얼음판 — 부딪힐 때까지 미끄러져 물고기 구멍에 딱 멈추기(src/ice.ts, 6장 뒤 북서쪽 비탈) ──
  - id: snowmount.talk:slider#won
    on: talk:slider
    if:
      - ice:won
    do:
      - say: slider
        lines:
          - 미끌미끌 대장! 또 해 봐. 다른 길로도 갈 수 있을까?
  - id: snowmount.talk:slider
    on: talk:slider
    if:
      - ch6
    do:
      - emote: slider
        clip: Wave
      - say: slider
        lines:
          - 안녕! 나는 미끌이야. 눈보라가 그치고 나니 이 비탈이 꽁꽁 얼어서 엄청 잘 미끄러져!
          - 얼음 위에서는 멈추고 싶어도 못 멈춰. 나무나 바위나 눈더미에 부딪혀야 서. 얼음 밖으로 미끄러져 나가면 거기서 다시 걸을 수 있고.
          - 저기 바위 곁에 물고기 구멍이 있어. 거기 딱 멈추면 물고기를 볼 수 있대. 나는 아직 한 번도 못 갔어… 어느 쪽부터 미끄러질지 잘 생각해 봐!
      - set: ice:ask
  - id: snowmount.ice:goal
    on: ice:goal
    once: true
    do:
      - emote: slider
        clip: Dance
      - say: slider
        mark: "!"
        lines:
          - 우와아! 물고기 구멍에 딱 멈췄어! 얼음 밑에 주황 물고기가 보여?
          - 이건 내가 얼음 위에서 주운 반짝이 조가비야. 미끌미끌 대장한테 줄게!
      - shells: 5
      - set: ice:won
      - toast: 미끌의 얼음판 — 물고기 구멍에 닿았다!
  - id: snowmount.ice:goal#2
    on: ice:goal
    do:
      - emote: slider
        clip: ThumbsUp
  - id: snowmount.walk:win
    on: walk:win
    once: true
    do:
      - clear: walk:on
      - emote: beom
        clip: Yes
      - say: beom
        mark: "…"
        lines:
          - …한 발도 어긋나지 않았구나. 재도 어릴 적엔 이렇게 내 뒤를 밟으며 걸었다.
          - 이건 남쪽 얼음 바다에서 펭달이 가져다준 조가비다. 늙은이한테는 쓸 데가 없으니 너 가져라.
      - shells: 5
      - set: walk:won
      - toast: 범과 눈길 산책을 마쳤다 — 발자국을 밟으며 끝까지!
  - id: snowmount.walk:win#2
    on: walk:win
    do:
      - clear: walk:on
      - say: beom
        lines:
          - 좋은 걸음이다. 다리가 한결 가볍구나.
  - id: snowmount.pwalk:win
    on: pwalk:win
    once: true
    do:
      - clear: pwalk:on
      - emote: bau
        clip: Dance
      - say: bau
        mark: "♥"
        lines:
          - 셋 다 줄 맞춰 돌아왔구나! 아이들 볼이 발그레해졌어. 고맙다, 보리.
          - 이건 썰매 고칠 때 쓰려고 모아 둔 조가비야. 네가 더 잘 쓰겠지.
      - shells: 5
      - set: pwalk:won
      - toast: 아기 펭귄 셋을 줄 세워 눈길 산책을 마쳤다!
  - id: snowmount.pwalk:win#2
    on: pwalk:win
    do:
      - clear: pwalk:on
      - say: bau
        lines:
          - 또 무사히! 이제 아이들이 네 발자국만 보면 줄을 선다니까.
  - id: snowmount.stk:win
    on: stk:win
    once: true
    do:
      - clear: stk:on
      - emote: postpeng
        clip: Dance
      - say: postpeng
        lines:
          - 여덟 층! 이 정도면 얼음 바다까지 한 번에 실어 가겠어.
          - 우체국 일을 도와준 품삯이야. 펭귄은 빚지고는 못 살거든!
      - shells: 5
      - set: stk:won
      - toast: 펭달의 소포를 여덟 층 쌓았다!
  - id: snowmount.stk:win#2
    on: stk:win
    do:
      - clear: stk:on
      - say: postpeng
        lines:
          - 또 여덟 층! 썰매가 가득 찼어. 봄이 오면 이걸 다 배달해야지.
`,jr=`# 바람 언덕(windhill) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 86
scene: windhill
rules:
  - id: windhill.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 바람이 시원한 언덕이다. 커다란 풍차가 멈춰 있고, 앞에 종이 세 개 서 있다.
  - id: windhill.locked:desert
    on: locked:desert
    do:
      - say: me
        lines:
          - 서쪽 바위틈으로 뜨거운 바람이 불어온다. 모래 냄새가 난다.
          - (먼저 정원 일부터 마무리하자.)
  # 55단계: 다리를 건넌 뒤 하람
  # 88단계: 우체부 다람의 편지
  - id: windhill.talk:mill#mail
    on: talk:mill
    if:
      - has:mail
      - "!mail:mill"
    do:
      - say: me
        lines:
          - (우체부 다람이 맡긴 편지를 건넸다.)
      - say: mill
        lines:
          - 편지라… 이 악보 그림은 내 옛 친구 솜씨군. 우리 둘이 지은 종 가락이 여기 적혀 있어.
          - 바람이 다시 불면 이 가락을 크게 울려 달래. 그 친구가 어디서든 들을 수 있게. 고맙네.
      - set: mail:mill
      - toast: 하람에게 편지를 전했다
  # ── 148단계: 하람의 바람 통나무 — 3장 뒤, 돌풍이 불 때 엎드려 버티며 세 번 건너기(src/gust.ts) ──
  - id: windhill.talk:mill#logon
    on: talk:mill
    if:
      - log:on
    do:
      - say: mill
        lines:
          - 통나무 동쪽 끝 노란 발판에 서. "휘이잉" 소리가 나면 4 은밀 모드로 Space를 꾹 — 엎드려서 바람을 보내는 거야.
  - id: windhill.talk:mill#logwon
    on: talk:mill
    if:
      - log:won
      - log:ask
    do:
      - emote: mill
        clip: Wave
      - say: mill
        lines:
          - 바람이 또 불어오네. 한 번 더 건너 볼래? 이번에도 40초야.
      - set: log:on
  - id: windhill.talk:mill#log
    on: talk:mill
    if:
      - log:ask
    do:
      - emote: mill
        clip: Yes
      - say: mill
        lines:
          - 들판 가운데 통나무 보이지? 동쪽 끝에서 서쪽 깃발까지, 다시 동쪽 끝, 또 서쪽 깃발 — 세 번 건너면 돼. 40초 안에!
          - 언덕 바람은 가끔 세차게 불어. "휘이잉" 소리가 나고 흰 바람 줄이 보이면, 4 은밀 모드로 Space를 꾹 눌러 엎드려. 바람이 지나가면 다시 걷고.
          - 서 있다 돌풍을 맞거나 통나무 옆으로 내려서면 떨어진 거야. 세 번 떨어지면 처음부터. 바람을 이기려 하지 말고, 기다려.
      - set: log:on
  - id: windhill.talk:mill#4
    on: talk:mill
    if:
      - "crossed"
    do:
      - say: mill
        lines:
          - 다리 쪽에서 부는 바람이 풍차를 더 힘차게 돌리네.
          - 기다린 보람이 있지? 바람도, 사람도… 개도.
      - melody:
          - 60
          - 64
          - 67
          - 72
      - say: mill
        lines:
          - 참, 들판에 통나무를 하나 눕혀 두었어. 바람이 셀 때 그 위를 건너 보는 놀이야 — 바람을 기다릴 줄 알면 넘어지지 않지. 해 볼래?
      - set: log:ask
  - id: windhill.talk:mill
    on: talk:mill
    if:
      - done5
    do:
      - say: mill
        mark: "♥"
        lines:
          - 들리니? 풍차가 바람을 노래하고 있어. 고마워!
      - melody: &a1
          - 64
          - 60
          - 67
      - say: mill
        lines:
          - 참, 들판에 통나무를 하나 눕혀 두었어. 바람이 셀 때 그 위를 건너 보는 놀이야 — 바람을 기다릴 줄 알면 넘어지지 않지. 해 볼래?
      - set: log:ask
  - id: windhill.talk:mill#2
    on: talk:mill
    if:
      - q5
    do:
      - say: mill
        lines:
          - 다시 들려줄게. 잘 들어 봐 — 가운데, 그다음 낮게, 마지막에 높게.
      - melody: *a1
  - id: windhill.talk:mill#3
    on: talk:mill
    do:
      - emote: mill
        clip: Wave
      - say: mill
        lines:
          - 안녕! 나는 풍차지기 하람이야.
          - 이 풍차는 종 세 개를 바람의 가락대로 울려야 깨어나. 그런데 나는 손이 닿지 않아서…
          - 가락은 이래. 잘 듣고, 테니스공이나 박치기로 같은 순서로 종을 울려 줘.
          - 아, 가운데 종에는 아기 새가 둥지를 틀었어. 쫓지 말고 곁에 웅크려 가만히 기다려 주면… 새가 알아서 자리를 내줄 거야. 나도 늘 그랬거든.
      - set: q5
      - melody: *a1
  # ── 177단계: 가운데 종에 둥지를 튼 아기 새(src/trials.ts) ──
  - id: windhill.trial:done
    on: trial:done
    do:
      - set: tr:bird
      - say: me
        lines:
          - 아기 새가 마음을 놓았다. 둥지를 물고 나무로 옮겨 간다.
          - (서두르지 않고 기다려 주면 되는 일도 있다.)
      - toast: 가운데 종이 다시 울릴 수 있게 되었다
  - id: windhill.target:9,6
    on: target:9,6
    if:
      - q5
      - "!bell1"
      - "!done5"
    do:
      - set: bell1
  - id: windhill.target:5,4
    on: target:5,4
    if:
      - bell1
      - "!bell2"
      - "!done5"
    do:
      - set: bell2
  - id: windhill.target:13,4
    on: target:13,4
    if:
      - bell2
      - "!done5"
    do:
      - set: done5
      - melody:
          - 60
          - 64
          - 67
          - 72
      - cut: ch3
      - toast: ★ 3장 「기다림」 완료! — 풍차가 돌기 시작했다
      - shells: 8
      - emote: mill
        clip: Dance
      - say: mill
        mark: "♥"
        lines:
          - 돌아간다! 바람이 다시 노래해. 정말 고마워!
          - 바람은 언젠가 다시 분다고… 그것만 믿고 매일 날개를 닦으며 기다렸어.
  - id: windhill.target:9,6#2
    on: target:9,6
    if:
      - done5
    do:
      - unlight: true
  - id: windhill.target:5,4#2
    on: target:5,4
    if:
      - done5
    do:
      - unlight: true
  - id: windhill.target:13,4#2
    on: target:13,4
    if:
      - done5
    do:
      - unlight: true
  - id: windhill.target:9,6#3
    on: target:9,6
    do:
      - clear: bell1
      - clear: bell2
      - unlight: true
      - toast: 가락이 맞지 않는다 — 처음부터 다시
  - id: windhill.target:5,4#3
    on: target:5,4
    do:
      - clear: bell1
      - clear: bell2
      - unlight: true
      - toast: 가락이 맞지 않는다 — 처음부터 다시
  - id: windhill.target:13,4#3
    on: target:13,4
    do:
      - clear: bell1
      - clear: bell2
      - unlight: true
      - toast: 가락이 맞지 않는다 — 처음부터 다시
  # 82단계: 양 떼 몰이 — 목양견 보더콜리 단비
  # 105단계: 단비의 몰이 대회 — 양을 다 몬 뒤(sheep:done), 흩어 놓은 양 넷을 45초 안에 다시 우리로(trial:on · 초시계 herd)
  - id: windhill.talk:collie#trialon
    on: talk:collie
    if:
      - trial:on
    do:
      - say: collie
        lines:
          - 시간이 가고 있어! 양 뒤로 돌아가서 우리 입구 쪽으로 짖어(R)!
  - id: windhill.talk:collie#trialask
    on: talk:collie
    once: true
    if:
      - sheep:done
    do:
      - say: collie
        lines:
          - 양들이 우리에서 편히 풀을 뜯어. 네 짖는 소리, 제법 목양견 같았어.
          - 그런데 말이야… 언덕 너머 목장 개들은 해마다 몰이 대회를 한대. 나랑 연습해 볼래? 다시 말을 걸면 시작이야.
      - set: trial:ask
  - id: windhill.talk:collie#trialagain
    on: talk:collie
    if:
      - trial:ask
      - trial:won
    do:
      - say: collie
        lines:
          - 한 판 더? 좋아, 이번에도 45초! 양을 흩어 놓을게.
      - set: trial:on
      - scatter: true
      - timer: herd
        sec: 45
      - toast: 몰이 대회 시작! 45초 안에 양 넷을 우리로
  - id: windhill.talk:collie#trial
    on: talk:collie
    if:
      - trial:ask
    do:
      - emote: collie
        clip: Wave
      - say: collie
        lines:
          - 좋아, 몰이 대회 연습! 내가 양을 들판에 흩어 놓을게. 45초 안에 넷 다 우리로 몰아 봐.
          - 서두르면 흩어지고, 느리면 시간이 없어. 양 뒤로 돌아가서 입구 쪽을 향해 짖어!
      - set: trial:on
      - scatter: true
      - timer: herd
        sec: 45
      - toast: 몰이 대회 시작! 45초 안에 양 넷을 우리로
  - id: windhill.talk:collie
    on: talk:collie
    if:
      - "sheep:done"
    do:
      - say: collie
        lines:
          - "양들이 우리에서 편히 풀을 뜯어. 네 짖는 소리, 제법 목양견 같았어."
          - "양을 모는 건 겁주는 게 아니야. 갈 길을 보여 주는 거지."
  - id: windhill.talk:collie#2
    on: talk:collie
    if:
      - "herd:q"
    do:
      - say: collie
        lines:
          - "양은 짖는 소리 반대쪽으로 달아나. 그러니 양 뒤로 돌아가서, 우리 입구 쪽을 향해 짖어(R)."
          - "너무 가까이 가면 옆으로 흩어져 버려. 조금 떨어져서, 하나씩."
  - id: windhill.talk:collie#3
    on: talk:collie
    do:
      - emote: collie
        clip: Wave
      - say: collie
        lines:
          - "안녕! 나는 단비, 이 언덕의 양을 지키는 목양견이야."
          - "바람에 문이 열려서 양들이 다 들판으로 나가 버렸어. 남서쪽 우리에 넷을 다시 몰아넣어야 하는데…"
          - "너도 개지? 같이 해 줄래? 양은 짖는 소리 반대쪽으로 달아나."
      - set: herd:q
  # 105단계: 몰이 대회 결과
  - id: windhill.herd:done#trial
    on: herd:done
    once: true
    if:
      - trial:on
    do:
      - untimer: herd
      - emote: collie
        clip: Dance
      - say: collie
        lines:
          - 시간 안에 넷 다! 이 정도면 언덕 너머 대회에 나가도 되겠어.
          - 이건 연습 상이야. 다음 대회 땐 나랑 한 팀 하자, 보리!
      - clear: trial:on
      - set: trial:won
      - shells: 6
      - toast: 몰이 대회 연습을 시간 안에 마쳤다!
  - id: windhill.herd:done#trial2
    on: herd:done
    if:
      - trial:on
    do:
      - untimer: herd
      - say: collie
        lines:
          - 또 시간 안에! 바람도 너한테 길을 비켜 주나 봐.
      - clear: trial:on
  - id: windhill.timeout:herd
    on: timeout:herd
    if:
      - trial:on
    do:
      - say: collie
        lines:
          - 삐익— 시간 끝! 괜찮아, 남은 양은 내가 몰아넣을게.
          - 다시 해 보고 싶으면 말을 걸어. 양은 서두르는 개보다 꾸준한 개를 따라가.
      - clear: trial:on
  - id: windhill.herd:done
    on: herd:done
    once: true
    if:
      - "herd:q"
    do:
      - set: sheep:done
      - toast: 양 넷이 모두 우리에 들어갔다!
      - say: collie
        mark: "♥"
        lines:
          - "와, 넷 다 들어갔어! 고마워. 이건 양털 깎아 판 조가비야."
      - shells: 10
  - id: windhill.talk:sheep1
    on: talk:sheep1
    do:
      - say: sheep1
        lines:
          - "매에—"
  - id: windhill.talk:sheep2
    on: talk:sheep2
    do:
      - say: sheep2
        lines:
          - "메에에…"
  - id: windhill.talk:sheep3
    on: talk:sheep3
    do:
      - say: sheep3
        lines:
          - "매애? (풀을 우물우물 씹는다)"
  - id: windhill.talk:sheep4
    on: talk:sheep4
    do:
      - say: sheep4
        lines:
          - "음매— 아니, 매에—"
  # 87단계: 꿀빛 들판 — 꿀벌 일꾼 나래
  - id: windhill.talk:bee
    on: talk:bee
    if:
      - "crossed"
    do:
      - say: bee
        lines:
          - 윙윙! 다리 너머 들판에도 꽃이 있대? 그럼 거기 꽃가루도 날라 줘야지!
          - 우리 일벌은 쉬는 법을 몰라. 근데 요즘은 가끔 풍차 날개 그늘에서 낮잠을 자. 비밀이야.
  - id: windhill.talk:bee#2
    on: talk:bee
    if:
      - done5
    once: true
    do:
      - emote: bee
        clip: Dance
      - say: bee
        lines:
          - 윙윙윙! 풍차가 도니까 바람이 돌아왔어! 꽃가루가 날리고, 들판이 다시 꿀빛이야!
          - 첫 꿀을 따면 바람을 돌려준 친구에게 주는 게 우리 벌들 약속이야. 자, 받아!
      - shells: 4
      - toast: 나래가 첫 꿀 값으로 조가비를 줬다
  - id: windhill.talk:bee#3
    on: talk:bee
    if:
      - done5
    do:
      - say: bee
        lines:
          - 바람이 불면 나는 일하고, 바람이 멎으면 나는 기다려. 기다리는 것도 일이라고 하람 아저씨가 그랬어.
  - id: windhill.talk:bee#4
    on: talk:bee
    do:
      - say: bee
        lines:
          - 윙… 나는 꿀벌 일꾼 나래. 풍차가 멈춰서 바람이 안 불어. 꽃가루를 날라야 하는데 날개만 아파.
          - 풍차지기 하람 아저씨가 흥얼거리는 가락대로 종을 울리면 풍차가 돈대. 네가 해 줄 수 있어?
  # 87단계: 암탉 꼬꼬 아줌마 — 잃어버린 달걀 셋
  # ── 131단계: 숟가락 달걀 나르기 — 흔들리지 않게 둥지에서 바구니로(src/spoon.ts, 달걀 셋을 찾아 준 뒤) ──
  - id: windhill.talk:hen#spoonon
    on: talk:hen
    if:
      - spoon:on
    do:
      - say: hen
        lines:
          - 내 곁 짚 둥지에서 숟가락에 달걀을 얹고, 북동쪽 나무 바구니까지 살살! 뛰면 떨어져, 꼬꼬.
  - id: windhill.talk:hen#spoonwon
    on: talk:hen
    if:
      - spoon:won
      - spoon:ask
    do:
      - emote: hen
        clip: Wave
      - say: hen
        lines:
          - 꼬꼬, 바람이 또 바구니를 흔들어서 달걀을 둥지로 도로 옮겼어. 한 번 더 옮겨 줄래?
      - set: spoon:on
  - id: windhill.talk:hen#spoon
    on: talk:hen
    if:
      - spoon:ask
    do:
      - emote: hen
        clip: Yes
      - say: hen
        mark: "♥"
        lines:
          - 고마워! 내 곁 짚 둥지에 달걀 셋이 있어. 둥지에 가면 숟가락에 하나씩 얹어 줄게.
          - 북동쪽 언덕 위 나무 바구니까지 하나씩 옮겨 줘. 첫 달걀을 얹은 때부터 30초야.
          - 조심! 달리거나(2 운동 모드) 홱 돌거나 뛰어오르면 달걀이 흔들흔들하다 떨어져. 흔들리면 잠깐 멈춰 서. 빈 숟가락으로 돌아올 땐 뛰어도 돼.
      - set: spoon:on
  - id: windhill.talk:hen
    on: talk:hen
    if:
      - hen:done
    do:
      - say: hen
        lines:
          - 꼬꼬! 우리 병아리들이 곧 깨어날 거야. 이름은 보리 하나, 보리 둘, 보리 셋으로 할까 봐.
          - 그런데 여긴 바람이 세서 둥지가 걱정이야. 북동쪽 바람막이 바구니로 달걀을 옮겨 줄래? 숟가락으로 살살 — 달걀 나르기야. (한 번 더 말 걸기)
      - set: spoon:ask
  - id: windhill.talk:hen#2
    on: talk:hen
    if:
      - egg3
    do:
      - emote: hen
        clip: Yes
      - say: hen
        mark: "♥"
        lines:
          - 꼬꼬댁! 셋 다 찾았구나! 금 간 데도 없고, 아직 따뜻해!
          - 바람이 세게 불던 날 굴러가 버렸지 뭐야. 고마워, 보리야. 이건 내 모이 값 모아 둔 거야.
      - set: hen:done
      - shells: 5
      - toast: 꼬꼬 아줌마의 달걀 셋을 찾아 주었다!
  - id: windhill.talk:hen#3
    on: talk:hen
    if:
      - q:egg
    do:
      - say: hen
        lines:
          - 달걀은 셋이야. 하나는 북쪽 구석, 하나는 풍차 발치 높은 데, 하나는 남쪽 구석으로 굴러간 것 같아.
          - 반짝반짝 빛나니까 금방 보일 거야. 깨지지 않게 살살!
  - id: windhill.talk:hen#4
    on: talk:hen
    do:
      - say: hen
        lines:
          - 꼬꼬… 꼬꼬댁! 큰일 났어! 바람에 내 달걀 셋이 굴러가 버렸어!
          - 하나는 북쪽 구석, 하나는 풍차 발치 높은 데, 하나는 남쪽 구석… 찾아 줄 수 있니?
      - set: q:egg
  - id: windhill.pickup:egg#3
    on: pickup:egg
    if:
      - egg2
    do:
      - set: egg3
      - toast: 달걀 3/3 — 꼬꼬 아줌마에게 가져가자
  - id: windhill.pickup:egg#2
    on: pickup:egg
    if:
      - egg1
    do:
      - set: egg2
      - toast: 달걀 2/3
  - id: windhill.pickup:egg
    on: pickup:egg
    do:
      - set: egg1
      - toast: 달걀 1/3

  # ── 94단계: 굴 탐험가 닥스훈트 땅콩 — 북동쪽 구멍(땅콩의 굴 → 깊은 숲 지름길) ──
  - id: windhill.talk:dachs
    on: talk:dachs
    if:
      - done4
    do:
      - emote: dachs
        clip: Wave
      - say: dachs
        lines:
          - 오, 숲길이 열렸다고? K-9 아저씨가 허락했구나!
          - 나는 굴 탐험가 닥스훈트 땅콩. 이 구멍에서 깊은 숲까지 굴을 파 뒀어. 빙 돌아가는 것보다 훨씬 가깝지.
          - 그런데 한가운데가 조금 무너졌어. 같이 가 보자. 먼저 들어가 있을게!
      - set: dig:open
      - toast: 북동쪽 구멍 — 땅콩의 굴이 열렸다
  - id: windhill.talk:dachs#2
    on: talk:dachs
    do:
      - say: dachs
        mark: "!"
        lines:
          - 쉿, 땅 파는 중이야. 나는 굴 탐험가 닥스훈트 땅콩.
          - 이 굴은 깊은 숲으로 이어져. 그런데 숲은 옛 공장 터의 K-9 아저씨가 허락해야 들어갈 수 있대.
          - 숲길이 열리면 다시 와. 지름길을 보여 줄게.
  - id: windhill.locked:burrow
    on: locked:burrow
    do:
      - say: me
        lines:
          - 누가 파다 만 굴 구멍이다. 흙으로 막혀 있다.

  # ── 96단계: 상상의 동물 — 밤의 유니콘 별빛(겁이 많다: 발소리가 닿으면 달아나고, 몸을 낮춰 다가가야 만난다) ──
  - id: windhill.startle:unicorn
    on: startle:unicorn
    do:
      - toast: 유니콘이 놀라 달아났다 — 몸을 낮추고(4 은밀 모드) 소리 없이 다가가자
  - id: windhill.talk:unicorn
    on: talk:unicorn
    if:
      - unicorn:met
    do:
      - heal: true
      - say: unicorn
        lines:
          - 또 왔구나, 조용한 발의 강아지야. 뿔빛으로 지친 몸을 씻어 줄게.
          - 기다림은 무거운 게 아니야. 별처럼, 누군가 올 때까지 빛을 꺼뜨리지 않는 일이지.
  - id: windhill.talk:unicorn#2
    on: talk:unicorn
    do:
      - emote: unicorn
        clip: Wave
      - heal: true
      - say: unicorn
        mark: "♥"
        lines:
          - …놀라지 않게 다가와 줬구나. 고마워. 나는 유니콘 별빛이야.
          - 나는 큰 발소리를 들으면 숨어 버려. 다들 나를 잡으려고 뛰어오니까.
          - 너는 몸을 낮추고 기다릴 줄 아는구나. 그런 마음에게만 뿔빛을 나눠 줄 수 있어.
          - 밤에 다시 오렴. 지친 몸과 마법을 언제든 채워 줄게.
      - set: unicorn:met
      - shells: 7
      - toast: 유니콘 별빛을 만났다 — 밤에 오면 생명 · 마법을 가득 채워 준다

  # ── 98단계: 아기 두더지 꼬미(바람 언덕 풍차 아래 둔덕) — 둔덕 앞에서 짖으면 고개를 내밀고, 말을 걸면 땅굴로 엄마에게 ──
  - id: windhill.bark:mh3
    on: bark:mh3
    if:
      - mole:ask
      - "!mk3"
    do:
      - set: mk3
      - toast: 흙이 들썩 — 아기 두더지가 고개를 내밀었다
  - id: windhill.talk:molek3p
    on: talk:molek3p
    do:
      - say: molek3p
        lines:
          - 깜짝이야! 굴을 파다 보니 엄마 냄새가 하나도 안 나서… 여기가 어디야?
          - 엄마가 정원에서 기다린다고? 땅굴로 금방 갈게. 고마워, 멍멍이!
      - set: mk3h
      - toast: 아기 두더지 꼬미가 땅굴로 엄마에게 돌아갔다
  # 108단계: 보리의 답장 — 추억 자리에서 웅크려 떠올리기
  - id: windhill.sit:memhill
    on: sit:memhill
    if:
      - rep:ask
      - "!rep3"
    do:
      - say: me
        lines:
          - (바람이 분다. 아이가 던진 공은 늘 엉뚱한 데로 날아갔다. 그래도 나는 늘 물어 왔다.)
          - (아이에게 쓸 말이 생겼다 — 천천히 와. 공 물고 기다릴게.)
      - set: rep3
      - toast: 아이와의 추억을 떠올렸다
  # ── 116단계: 아기 양 몽글의 노랑 연 — 2 운동 모드로 바람을 안고 달려 20초 동안 띄워 두기(src/kite.ts, 3장 뒤) ──
  - id: windhill.talk:lamb#kiteon
    on: talk:lamb
    if:
      - kite:on
    do:
      - say: lamb
        lines:
          - 멈추지 마요! 바람이 오는 쪽으로 달려야 연이 올라가요!
  - id: windhill.talk:lamb#kitewon
    on: talk:lamb
    if:
      - kite:won
    do:
      - say: lamb
        lines:
          - 또 날려 줄래요? 바람이 바뀌면 그쪽으로 몸을 돌려요 — 이번에도 스무 셀 동안!
      - set: kite:on
      - timer: kite
        sec: 20
  - id: windhill.talk:lamb#kite
    on: talk:lamb
    if:
      - done5
    do:
      - emote: lamb
        clip: Wave
      - say: lamb
        lines:
          - 매애~ 풍차가 다시 도니까 언덕에 바람이 돌아왔어요! 아빠가 만들어 준 노랑 연이 있는데, 저는 다리가 짧아서 금방 떨어져요.
          - 멍멍이 아저씨가 날려 줄래요? 2 운동 모드로 달려야 해요. 걷거나 서 있으면 연이 내려와요.
          - 꼭 바람이 오는 쪽을 향해 달려야 해요 — 바람을 등지면 연이 고꾸라져요. 바람은 자꾸 바뀌니까 잘 보세요. 스무 셀 동안 안 떨어뜨리면 아저씨가 연 날리기 대장!
      - set: kite:on
      - timer: kite
        sec: 20
  - id: windhill.kite:fall
    on: kite:fall
    if:
      - kite:on
    do:
      - untimer: kite
      - clear: kite:on
      - emote: lamb
        clip: No
      - say: lamb
        lines:
          - 아앗, 연이 풀밭에 떨어졌어요! 괜찮아요, 안 찢어졌어요.
          - 멈추지 말고, 바람이 오는 쪽으로 달려요. 다시 하고 싶으면 말 걸어 주세요!
  - id: windhill.timeout:kite
    on: timeout:kite
    once: true
    if:
      - kite:on
    do:
      - clear: kite:on
      - emote: lamb
        clip: Dance
      - say: lamb
        lines:
          - 와아, 풍차보다 높이 날았어요! 저 노랑 연, 하늘에 붙은 해님 같아요!
          - 이건 아빠랑 바닷가에 갔을 때 주운 조가비예요. 연 날리기 대장한테 드릴게요!
      - shells: 5
      - set: kite:won
      - toast: 몽글의 노랑 연을 20초 동안 하늘에 띄웠다!
  - id: windhill.timeout:kite#2
    on: timeout:kite
    if:
      - kite:on
    do:
      - clear: kite:on
      - emote: lamb
        clip: Yes
      - say: lamb
        lines:
          - 또 해냈어요! 바람이랑 아저씨랑 친구 같아요.
  - id: windhill.spoon:win
    on: spoon:win
    once: true
    do:
      - clear: spoon:on
      - emote: hen
        clip: Dance
      - say: hen
        lines:
          - 꼬꼬댁! 셋 다 금 하나 없이 바구니에 쏙! 숟가락 달걀 나르기 일등이야!
          - 이건 둥지 짚 속에 숨겨 둔 반짝이 조가비야. 병아리들이 깨어나면 꼭 보러 와!
      - shells: 5
      - set: spoon:won
      - toast: 꼬꼬 아줌마의 달걀 셋을 숟가락으로 다 옮겼다!
  - id: windhill.spoon:win#2
    on: spoon:win
    do:
      - clear: spoon:on
      - emote: hen
        clip: ThumbsUp
      - say: hen
        lines:
          - 또 하나도 안 떨어뜨렸네! 꼬꼬, 듬직해.
  - id: windhill.log:win
    on: log:win
    once: true
    do:
      - clear: log:on
      - emote: mill
        clip: Dance
      - say: mill
        lines:
          - 세 번 다 건넜구나! 바람이 불 땐 낮게, 멎으면 다시 앞으로. 그게 이 언덕에서 사는 법이야.
          - 풍차 날개 틈에 끼어 있던 조가비야. 바람이 어디선가 실어 왔나 봐. 네가 가져.
      - shells: 5
      - set: log:won
      - toast: 하람의 바람 통나무를 세 번 모두 건넜다!
  - id: windhill.log:win#2
    on: log:win
    do:
      - clear: log:on
      - say: mill
        lines:
          - 또 건넜네! 이젠 바람이 너를 기다려 주는 것 같아.
`,Mr=[{to:37,note:`규칙을 TS에서 YAML로 옮김 — 내용 · 플래그는 그대로라 옮길 것이 없다`,run:()=>{}},{to:38,note:`7장 구름 목장 규칙 · 정원 북쪽 잠김 혼잣말 추가, K-9의 엔딩 화면을 7장 마지막으로 옮김 — 옮길 것 없음`,run:()=>{}},{to:39,note:`55단계: 뒤 장을 마친 뒤 NPC 대사(토비 · 콩 · K-9 · 미나 · 루 · 하람) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:40,note:`58단계: 검은 고양이 모리(숲 · 눈 덮인 산 · 구름 목장) 대사 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:41,note:`59단계: 아기 펭귄 구조 규칙에 썰매 행동(sled) · 대사 고침 — 옮길 것 없음`,run:()=>{}},{to:42,note:`60단계: 다리를 건넌 뒤 재 · 친구 일곱의 인사 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:43,note:`63단계: 뒤 장 가게 — 틱의 사막 잡화 · 구조대원 하늘의 구조대 물품 새 규칙(틱 대사에 가게 더함) — 옮길 것 없음`,run:()=>{}},{to:44,note:`64단계: 오라 할머니가 목도리를 물들여 준다(ora 대사 · shop dye) — 옮길 것 없음`,run:()=>{}},{to:45,note:`65단계: 콩의 들판 가꾸기(kong 대사 · shop rebuild) — 옮길 것 없음`,run:()=>{}},{to:46,note:`66단계: 토비 · 미나 대사에 들판 가꾸기 · 목도리 물들이기 안내 한 줄 — 옮길 것 없음`,run:()=>{}},{to:47,note:`69단계: 펭귄 셋 알림을 sled:done 규칙으로 옮김(구조 규칙의 알림 줄 삭제) — 옮길 것 없음`,run:()=>{}},{to:48,note:`71단계: 7장을 마치면 목도리가 무지개(scarf:rainbow) · 다리 앞 범(f_beom) — 옮길 것 없음`,run:()=>{}},{to:49,note:`72단계: 깊은 숲 사슴 어미 이슬 · 숲의 현자 부엉이 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:50,note:`73단계: 사막 모래 언덕 · 낙타 할아버지 사구 방울 찾기 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:51,note:`74단계: 2장 뒤 정원에 온 라함(raham_g) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:52,note:`75단계: 5장(done3)을 마친 저장은 헤엄(has:swim)을 배운 것으로`,run:e=>{e.flags.includes(`done3`)&&!e.flags.includes(`has:swim`)&&e.flags.push(`has:swim`)}},{to:53,note:`76단계: 바닷가 모래톱(sandbar) · 갈매기 끼룩 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:54,note:`77단계: 꿈 장면(dream) · 핍네 집 방석(sit:cushion) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:55,note:`78단계: 진행에 따라 달라지는 꿈(dream2 · dream3) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:56,note:`82단계: 바람 언덕 양 떼 몰이(보더콜리 단비 · 양 넷 · herd:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:57,note:`84단계: 다리 발치 두루미 하늬 · 그레이트 데인 산 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:58,note:`85단계: 바닷가 거북 장로 느루 · 등대섬 문어 기술자 팔방 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:59,note:`86단계: 바닷가 물 구조(듬직 · 퐁당 · otter:tow · otter:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:60,note:`87단계: 바람 언덕 꿀벌 나래 · 암탉 꼬꼬 아줌마 · 달걀 셋(egg1 ~ egg3 · hen:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:61,note:`88단계: 우체부 다람의 편지 심부름(has:mail · mail:mina · mail:mill · mail:ru · mail:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:62,note:`89단계: 탐정 비글 초롱의 사라진 말린 생선 사건(case:on · case:caught · case:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:63,note:`90단계: 추적자 진득의 아기 곰 도담 찾기(hunt:on · hunt:freed · cub:follow · hunt:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:64,note:`91단계: 노을 마을 수문장 해태 해솔(haetae:bow) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:65,note:`93단계: 구름 목장의 오래된 용 미르 · 불사조 다시(mir:told · phoenix:met · mir:gift) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:66,note:`94단계: 땅콩의 굴(새 장면 burrow · dig:open · burrow:through) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:67,note:`95단계: 소방대장 바둑의 공장 불 끄기(fire:on · kit:follow · fire:out) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:68,note:`96단계: 밤의 유니콘 별빛(unicorn:met) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:69,note:`97단계: 기억의 도서관(새 장면 library · mem:1~7 · mem:all) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:70,note:`98단계: 엄마 두더지 꼼지의 아기 셋(mole:ask · mk1~3 · mk1h~3h · mole:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:71,note:`99단계: 꼬마 치와와 콩알을 부엉이에게(chi:follow · chi:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:72,note:`100단계: 설산 우체국(snow:bag · snow:post · snl:1~3 · snow:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:73,note:`101단계: 반딧불오징어 루미(sq:ask · sq1~3 · sq:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:74,note:`102단계: 빛의 물길(escort 이벤트 · sq:way) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:75,note:`103단계: 살루키 바람발 달리기(race:on · race:won · 초시계) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:76,note:`104단계: 다람의 멀리 가는 편지(far:bag · far:beom · far:owl · far:raham · far:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:77,note:`105단계: 단비의 몰이 대회(trial:ask · trial:on · trial:won · 초시계 herd) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:78,note:`106단계: 다람쥐 도토리(acorn:ask · acorn1~3 · has:acorn · acorn:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:79,note:`107단계: 다리 너머에서 온 답장(has:homeletter) 새 규칙 · 다람의 다리 건넌 뒤 대사 고침(id 그대로) — 옮길 것 없음`,run:()=>{}},{to:80,note:`108단계: 보리의 답장(rep:ask · rep1~3 · rep:sent) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:81,note:`109단계: 생쥐 발명가 톱니 신호 과녁 놀이(tg:on · tg1~3 · tg:won · 초시계 tg · tgwin) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:82,note:`110단계: 아기 바다거북 길 안내(turtle:on · turtle:scared · turtle:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:83,note:`111단계: 아기 북극여우 눈꽃의 눈사람(snow:ask · sm:a · sm:b · snow:done · snow:paid) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:84,note:`112단계: 구름 토끼 폴짝 술래잡기(tag:on · tag:won · 초시계 tag) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:85,note:`113단계: 미어캣 톡의 동생 셋(kit:ask · mk1~3:f · mk1~3:home · mk:carry · kitc1~3 · kit:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:86,note:`114단계: 펠리컨 할아버지 부리의 낚시(fish:on · fish:won · fish:win · fish:lose) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:87,note:`115단계: 아기 사슴 새순과 숨바꼭질(seek:on · seek:won · 초시계 seek · found:saesun · seek:out) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:88,note:`116단계: 아기 양 몽글의 연날리기(kite:on · kite:won · 초시계 kite · kite:fall) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:89,note:`117단계: 아기 북극여우 눈꽃과 눈싸움(fight:ask · fight:on · fight:won · fight:win · fight:lose · fight:out) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:90,note:`118단계: 낙타 할아버지 사구의 대추야자 받기(date:ask · date:on · date:won · date:win · date:lose) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:91,note:`119단계: 콩의 언니 알밤 · 오빠 깨알과 줄넘기(rope:on · rope:won · rope:win · rope:trip · rope:out) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:92,note:`120단계: 아기 부엉이 소리와 책 짝 맞추기(pairs:on · pairs:won · pairs:win · pairs:lose) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:93,note:`121단계: 골키퍼 불도그 든든과 공 몰기(soccer:on · soccer:won · 초시계 soccer · soccer:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:94,note:`122단계: 아기 펭귄 미끌의 얼음판(ice:goal · ice:won) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:95,note:`123단계: 굴 탐험가 땅콩과 밧줄 줄다리기(tug:ask · tug:on · tug:won · tug:win · tug:lose) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:96,note:`124단계: 바닷가 동굴 잠든 수정과 빛 거울(beam:lit · beam:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:97,note:`125단계: 들개 재와 별 잇기(stars:ask · stars:on · stars:won · stars:done) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:98,note:`126단계: 망보는 미어캣 톡과 무궁화 꽃이 피었습니다(mug:ask · mug:on · mug:won · mug:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:99,note:`128단계: 등대 기술자 팔방의 신호등 시험(sig:ask · sig:on · sig:won · sig:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:100,note:`129단계: 아기 수달 퐁당과 부표 고리 헤엄 시합(swim:ask · swim:on · swim:won · swim:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:101,note:`130단계: 엄마 두더지 꼼지네 아기 셋과 두더지 잡기(whack:ask · whack:on · whack:won · whack:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:102,note:`131단계: 암탉 꼬꼬 아줌마의 숟가락 달걀 나르기(spoon:ask · spoon:on · spoon:won · spoon:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:103,note:`132단계: 아기 고양이 깜냥의 비눗방울 튕기기(bub:ask · bub:on · bub:won · bub:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:104,note:`133단계: 늙은 호랑이 범의 눈길 산책(walk:ask · walk:on · walk:won · walk:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:105,note:`134단계: 사막여우 모래의 모래 보물찾기(dune:ask · dune:on · dune:won · dune:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:106,note:`135단계: 아기 곰 도담과 반딧불이 잡기(ffly:ask · ffly:on · ffly:won · ffly:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:107,note:`136단계: 사모예드 몽실과 구름 땅따먹기(land:ask · land:on · land:won · land:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:108,note:`137단계: 너구리 살금의 찌 볼링(bowl:ask · bowl:on · bowl:won · bowl:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:109,note:`138단계: 깨알의 부탁 — 콩의 새싹 물 주기(sprout:ask · sprout:on · sprout:won · sprout:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:110,note:`139단계: 별의 조개 숨기기(cups:ask · cups:on · cups:won · cups:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:111,note:`140단계: 소방대장 바둑의 물줄기 피하기 훈련(hose:ask · hose:on · hose:won · hose:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:112,note:`141단계: 오래된 용 미르의 천둥 방석 뺏기(seat:ask · seat:on · seat:won · seat:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:113,note:`142단계: 탐정 비글 초롱의 등 뒤 리본 잡기(tail:ask · tail:on · tail:won · tail:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:114,note:`143단계: 꼬마 치와와 콩알이 술래인 얼음땡(frz:ask · frz:on · frz:won · frz:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:115,note:`144단계: 아기 펭귄 줄 세워 눈길 산책(pwalk:ask · pwalk:on · pwalk:won · pwalk:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:116,note:`145단계: 꼬마 핍의 "핍이 말하길"(says:ask · says:on · says:won · says:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:117,note:`146단계: 두루미 하늬의 외발 사방치기(hop:ask · hop:on · hop:won · hop:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:118,note:`147단계: 톱니의 태엽 생쥐 — 눈가리개 쓰고 잡기(mice:ask · mice:won · mice:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:119,note:`148단계: 하람의 바람 통나무(log:ask · log:on · log:won · log:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:120,note:`149단계: 토비의 꽃 배달(flw:ask · flw:on · flw:won · flw:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:121,note:`150단계: 펭달의 소포 쌓기(stk:ask · stk:on · stk:won · stk:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:122,note:`151단계: 별의 거울 걸음(twin:ask · twin:on · twin:won · twin:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:123,note:`152단계: 오라 할머니의 조각보 맞추기(qlt:ask · qlt:on · qlt:won · qlt:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:124,note:`153단계: 메아리 따라 짖기(echo:ask · echo:on · echo:won · echo:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:125,note:`154단계: 부엉이의 기억 길 건너기(정원)(mw:ask · mw:on · mw:won · mw:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:126,note:`155단계: 여울의 달라진 것 찾기(odd:ask · odd:on · odd:won · odd:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:127,note:`158단계: 놀이 수첩 — 미끌의 얼음판에도 권유 표시(ice:ask) — 옮길 것 없음`,run:()=>{}},{to:128,note:`159단계: 꿈 — 잠들기 전 양 세기(sheep:ask · sheep:on · sheep:won · sheep:win) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:129,note:`160단계: 기억의 도서관 코리의 책 순서대로 꽂기 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:130,note:`161단계: 등대지기 루의 등대 빛으로 배 안내 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:131,note:`162단계: 오라 할머니와 쿠키 굽기 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:132,note:`163단계: 땅콩의 굴 속 냄새 길 찾기 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:133,note:`164단계: 생쥐 발명가 톱니의 도미노 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:134,note:`168단계: 꿈 배달부 달무리(dreamset:photo · pot · bowl · mobile · leash) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:135,note:`169단계: 토비 뒤 장 대사 한 번씩(자리만 옮김) · 구름 목장 놀이 셋은 다리를 건넌 뒤 권유(새 규칙 #bridge) — 옮길 것 없음`,run:()=>{}},{to:136,note:`172단계: 서장(cut) · 해 보며 배우기(les:*) — 새 게임에만 나온다. 옮길 것 없음`,run:()=>{}},{to:137,note:`173단계: 장의 절정 연출(cut: ch1 ~ ch7) — 장을 마치는 규칙에 연출만 더했다. 5장은 해가 진 뒤 알림이 나온다. 옮길 것 없음`,run:()=>{}},{to:138,note:`174단계: 대사에 머리 위 표시(mark) — 옮길 것 없음`,run:()=>{}},{to:139,note:`177단계: 장마다 능력 퍼즐(모래바위 · 아기 새 · 잠든 곰 · 조개 · 얼음 못) — 이미 지난 저장은 trial.skip이 건너뛰어 옮길 것이 없다`,run:()=>{}},{to:140,note:`179단계: 구름 목장 길은 잿빛 공장을 멈춰야 열린다 — 이미 구름 목장에 가 본 저장은 열어 둔다(ash:gate)`,run:e=>{(e.scene===`cloudfield`||e.stages?.cloudfield||[`c7q`,`c7met`,`ch7`,`crossed`].some(t=>e.flags.includes(t)))&&!e.flags.includes(`ash:gate`)&&e.flags.push(`ash:gate`)}},{to:141,note:`180단계: 잿빛 공장의 기억 셋(cut: ash1 ~ ash3 · ashend) · 재에게 목줄(jae:collar) 새 규칙 — 옮길 것 없음`,run:()=>{}}];function Nr(e,t){let n=new Set(Object.keys(e.stages??{}));return t.filter(e=>e.once).filter(e=>{let[t,...r]=e.on.split(`:`),i=r.join(`:`);return i===`start`||i===`arrive`&&n.has(t)}).map(e=>e.id)}var Pr={scene:`garden`,at:[6.5,10.5],heading:0};function Fr(e,t,n,r){if(!e||typeof e!=`object`||!Array.isArray(e.flags))return null;let i=e;if((i.v===1||!Array.isArray(i.done)||i.done.some(e=>typeof e!=`string`))&&(i.done=Nr(i,t),i.rulesVersion=36,i.v=2,delete i.rules),i.v!==2||(i.rulesVersion??0)>n)return null;for(let e of Mr)(i.rulesVersion??0)<e.to&&(e.run(i),i.rulesVersion=e.to);i.rulesVersion=n;let a=new Set(t.map(e=>e.id));return i.done=i.done.filter(e=>a.has(e)),r[i.scene]||Object.assign(i,Pr),i}var Ir=Object.assign({"./ashworks.yaml":gr,"./burrow.yaml":_r,"./cave.yaml":vr,"./cloudfield.yaml":yr,"./desert.yaml":br,"./dream.yaml":xr,"./factory.yaml":Sr,"./forest.yaml":Cr,"./garden.yaml":wr,"./harbor.yaml":Tr,"./island.yaml":Er,"./library.yaml":Dr,"./lighthouse.yaml":Or,"./pip_house.yaml":kr,"./snowmount.yaml":Ar,"./windhill.yaml":jr});function Lr(e,t=`규칙 파일`){let n=Ae(e),r=e=>Error(`${t}: ${e}`);if(!n||typeof n.version!=`number`)throw r(`version(숫자)이 없다`);if(typeof n.scene!=`string`)throw r(`scene이 없다`);if(!Array.isArray(n.rules))throw r(`rules 목록이 없다`);return n.rules.forEach((e,t)=>{if(typeof e.id!=`string`||!e.id)throw r(`${t}번째 규칙에 id가 없다`);if(typeof e.on!=`string`)throw r(`${e.id}: on이 없다`);if(!Array.isArray(e.do))throw r(`${e.id}: do 목록이 없다`);if(e.if!==void 0&&!Array.isArray(e.if))throw r(`${e.id}: if는 목록이어야 한다`);for(let t of e.do)if(`say`in t&&!(Array.isArray(t.lines)&&t.lines.every(e=>typeof e==`string`)))throw r(`${e.id}: say의 lines가 글 목록이 아니다 — ": "가 든 줄은 따옴표로 감싼다`)}),n}var Rr=Object.entries(Ir).map(([e,t])=>Lr(t,e)),zr=Object.fromEntries(Rr.map(e=>[e.scene,e.rules])),Br=Math.max(...Rr.map(e=>e.version),...Mr.map(e=>e.to));{let e=new Set;for(let t of Rr)for(let n of t.rules){if(e.has(n.id))throw Error(`규칙 id가 겹친다: ${n.id}`);e.add(n.id)}}function Vr(e){let t=zr[e];if(!t)throw Error(`src/rules/${e}.yaml이 없다`);return t}var Hr={r:.62,h:.55,shove:2.4},Ur=(e,t=0)=>new f({color:e,emissive:t}),Wr=(e,t,n,r,i=0,a=0,s=0)=>{let c=new o(new x(e,t,n),r);return c.position.set(i,a,s),c.castShadow=c.receiveShadow=!0,c};function Gr(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#2c2d35`,t.fillRect(0,0,64,64),t.fillStyle=`#3a3c46`,t.fillRect(0,0,5,64),t.strokeStyle=`#c9a24a`,t.lineWidth=6,t.beginPath(),t.moveTo(22,14),t.lineTo(42,32),t.lineTo(22,50),t.stroke();let n=new ue(e);return n.wrapS=n.wrapT=be,n.colorSpace=ae,n}function Kr(e,t){let n=new O;if(n.add(Wr(.5,.06,.08,Ur(6969928),0,1.32,0)),e%4==0){let e=new o(new T(.17,.035,8,20),t);e.position.set(0,1.08,.06),n.add(e)}else if(e%4==1)n.add(Wr(.36,.3,.05,t,0,1.08,.05),Wr(.26,.2,.06,Ur(0xb8c4cc),0,1.08,.055));else if(e%4==2)for(let e of[-1,1])n.add(Wr(.13,.24,.07,t,e*.1,1.1,.06),Wr(.05,.1,.06,t,e*.19,1.08,.06));else{let e=new o(new S(.14,12,10),t);e.position.set(0,1.1,.1),n.add(e)}return n}var qr=class{object=new O;scene=0;light=new y(0xffffff,0,12,1);rain;drops;umbrella=new O;bread;collar;box;folk=[];t=0;constructor(){let e=(e,t,n,r=0)=>(e.position.set(t,r,n),this.object.add(e),e);e(Wr(8,.1,.18,Ur(0xa8a49c)),0,.05,.05);for(let[t,n,r]of[[-2,.9,.5],[1.6,1.3,.65],[3,.6,.35]]){let i=new o(new E(r,20),new f({color:6981288,emissive:1714748}));i.rotation.x=-Math.PI/2,i.scale.y=.6,e(i,t,n,.02)}let n=new O;n.add(Wr(.1,2.2,.1,Ur(3817288),0,1.1,0),Wr(.3,.24,.3,Ur(0xfff0b0,0xc09040),0,2.2,0)),e(n,-3.2,-.5),this.box=Jn(`m_box`),Jr(this.box),this.box.scale.setScalar(2.6),e(this.box,-.9,-.75,.34);let r=new o(new C(.85,.42,8,1,!0),new f({color:0xe0b030,emissive:2760196,side:2}));r.position.y=1.12;let i=Wr(.04,1,.04,Ur(6965800),0,.62,0);this.umbrella.add(r,i),this.umbrella.rotation.set(-.12,0,.16),e(this.umbrella,-1.35,-1),this.bread=Jn(`m_bread`),Jr(this.bread),this.bread.scale.setScalar(.8),e(this.bread,-.35,.1,.16),this.collar=Jn(`m_collar`),Jr(this.collar),e(this.collar,-.9,-.2,.14);for(let t=0;t<4;t++){let n=new O,r=new f({color:[5923954,7103600,5791850,7367270][t],transparent:!0,opacity:.72}),i=new o(new b(.2,.33,1,10),r);i.position.y=1.05;let a=new o(new S(.19,12,10),r);a.position.y=1.75;let s=[-1,1].map(e=>Wr(.13,.6,.16,r,0,.3,e*.1));n.add(i,a,...s),e(n,0,1.1+t%2*.45),this.folk.push({obj:n,legs:s,x:0,v:0,on:!1})}this.drops=new Float32Array(900);for(let e=0;e<150;e++)this.drop(e,Math.random()*3.4);let a=new Ee;a.setAttribute(`position`,new he(this.drops,3)),this.rain=new pe(a,new t({color:0xa8c8e8,transparent:!0,opacity:.55})),this.rain.frustumCulled=!1,this.object.add(this.rain),this.light.position.set(.6,3.4,1.4),this.object.add(this.light),this.cue(`off`)}drop(e,t){let n=(Math.random()-.5)*7.6,r=(Math.random()-.5)*3.8;this.drops.set([n,t,r,n-.05,t+.28,r],e*6)}cue(e){let t=Number(e);if(t)this.scene=t,this.rain.visible=t===1,this.umbrella.visible=t>1,this.bread.visible=this.collar.visible=!1,this.light.color.setHex([0x9ab8e0,0xfff0d0,0xff9a5a][t-1]),this.light.intensity=[16,30,20][t-1];else if(e===`walk`)this.folk.forEach((e,t)=>Object.assign(e,{on:!0,x:t%2?4.6+t*.7:-4.6-t*.9,v:(t%2?-1:1)*(2.1+t*.25)}));else if(e===`dusk`)this.light.color.setHex(6977720);else if(e===`off`){this.scene=0,this.light.intensity=0;for(let e of this.folk)e.on=!1}else this[e].visible=!0;for(let e of this.object.children)e!==this.light&&!this.folk.some(t=>t.obj===e)&&![this.rain,this.umbrella,this.bread,this.collar].includes(e)&&(e.visible=this.scene>0);if(!this.scene)for(let e of[this.rain,this.umbrella,this.bread,this.collar])e.visible=!1}update(e){if(!this.scene)return void this.folk.forEach(e=>e.obj.visible=!1);this.t+=e;for(let t of this.folk)t.on&&(t.x+=t.v*e),t.obj.visible=t.on&&Math.abs(t.x)<4,t.obj.position.x=t.x,t.legs.forEach((e,t)=>e.position.x=Math.sin(this.t*9+t*Math.PI)*.16);if(this.rain.visible){for(let t=0;t<this.drops.length/6;t++)this.drops[t*6+1]-=8*e,this.drops[t*6+4]-=8*e,this.drops[t*6+1]<0&&this.drop(t,3.2+Math.random()*.4);this.rain.geometry.attributes.position.needsUpdate=!0}}};function Jr(e){for(let t of e.children.filter(e=>e.isPointLight))t.removeFromParent()}var Yr=class{d;world;has;object=new O;cargo=[];tex=[];set=[];puffs=[];fire;light;glows=[];hung=[];memory=new qr;forced=!1;t=0;warm;constructor(e,t,n){this.d=e,this.world=t,this.has=n,this.warm=+!!n(e.done);for(let t of e.belts){let[e,n,r,i]=t.area,a=Gr();a.repeat.set(r-e,i-n);let s=new o(new c(r-e,i-n),new f({map:a}));s.rotation.x=-Math.PI/2,s.position.set((e+r)/2,.02,(n+i)/2),s.receiveShadow=!0,this.object.add(s);for(let t of[e,r])this.object.add(Wr(.16,.05,i-n,Ur(0xc9a24a),t,.025,(n+i)/2));this.tex.push(a);let l=this.tex.length-1;[[.5,0],[2.5,4.4],[3.5,8.8]].forEach(([e,t])=>{let n=new O;n.add(Wr(.8,.42,.8,Ur(9071172),0,.21,0),Wr(.84,.06,.16,Ur(0xb0a080),0,.42,0));let r=Ur(9079440);this.glows.push(r);let i=new o(new T(.15,.04,8,18),r);i.position.set(0,.5,0),i.rotation.x=1.2,n.add(i),this.object.add(n),this.cargo.push({obj:n,belt:l,lane:e,u:t})})}let[r,i]=e.furnace;for(let e of[r-1,r])for(let n of[i-1,i])t.setWall(Math.floor(e),Math.floor(n),!0);let a=new O,s=Ur(3947076),l=new o(new b(.85,1.05,1.9,14),s);l.position.y=.95;let u=new o(new S(.86,14,8,0,Math.PI*2,0,Math.PI/2),s);u.position.y=1.88;let d=new o(new b(.24,.28,1.2,10),Ur(5591646));d.position.y=3,this.fire=new f({color:7829376,emissive:5263450});let p=new O;p.add(Wr(.95,.8,.14,Ur(2302506),0,.75,.95),Wr(.75,.6,.18,this.fire,0,.75,.97));for(let e of[-.2,0,.2])p.add(Wr(.05,.62,.22,s,e,.75,.98));p.rotation.y=Math.PI/4;for(let e of[.35,1.5]){let t=new o(new T(e<1?1.02:.9,.05,6,24),Ur(6973042));t.rotation.x=Math.PI/2,t.position.y=e,a.add(t)}a.add(l,u,d,p),a.traverse(e=>e.castShadow=!0),a.position.set(r,0,i),this.light=new y(9474208,5,9,1.4),this.light.position.set(r+1.2,1.3,i+1.2),this.object.add(a,this.light);for(let e=0;e<7;e++){let e=new o(new S(.34,10,8),new f({color:7105652,transparent:!0,opacity:.5,depthWrite:!1}));this.puffs.push(e),this.object.add(e)}[`m_box`,`m_bread`,`m_collar`].forEach((n,r)=>{let[i,a]=e.stands[r],s=new o(new b(.34,.42,.5,8),Ur(6972528));s.position.set(i,.25,a),s.castShadow=s.receiveShadow=!0;let c=new o(new T(.34,.035,6,20),Ur(0xc9a24a,3812360));c.rotation.x=Math.PI/2,c.position.set(i,.5,a);let l=Jn(n);Jr(l),l.position.set(i,.78,a),this.set.push(l),this.object.add(s,c,l),t.setWall(Math.floor(i),Math.floor(a),!0)}),e.lost.forEach(([e,t],n)=>{let r=Ur(9079440);this.glows.push(r);let i=Kr(n,r);i.position.set(e,0,t),this.hung.push({obj:i,ix:Math.floor(e),iz:Math.floor(t)-1}),this.object.add(i)}),this.memory.object.position.set(e.stage[0],0,e.stage[1]),this.object.add(this.memory.object),this.look(0)}get eye(){return this.memory.scene?this.memory.object.position:null}cue(e){e===`warm`?this.forced=!0:this.memory.cue(e)}settle(){this.memory.scene&&this.memory.cue(`off`),this.forced=!1}beltAt(e,t){return this.d.belts.find(({area:[n,r,i,a]})=>e>=n&&e<i&&t>=r&&t<a)??null}update(e,t,n,r){this.t+=e,this.memory.update(e),this.world.openFront=`near`;for(let e of this.hung)e.obj.visible=!this.world.isCut(e.ix,e.iz);this.d.belts.forEach((t,n)=>{r||(this.tex[n].offset.x-=t.speed*t.dir[0]*e%1)});for(let n of this.cargo){let i=this.d.belts[n.belt],[a,o,s]=i.area,c=s-a;r||(n.u=(n.u+i.speed*e)%c),n.obj.position.set(a+n.u,0,o+n.lane);let l=Math.min(n.u,c-n.u);if(n.obj.scale.setScalar(Math.max(.01,Math.min(1,l/.5))),r||!t)continue;let u=t.position.x-n.obj.position.x,d=t.position.z-n.obj.position.z;l>.4&&t.position.y<Hr.h&&Math.abs(u)<Hr.r&&Math.abs(d)<Hr.r&&t.push((i.speed+Hr.shove)*i.dir[0]*e,(Math.sign(d)||1)*1.2*e,this.world)}if(!r){let r=t?.onGround&&this.beltAt(t.position.x,t.position.z);r&&t.push(r.dir[0]*r.speed*e,r.dir[1]*r.speed*e,this.world);for(let t of n){let n=t.alive&&!t.airborne&&this.beltAt(t.position.x,t.position.z);if(!n)continue;let r=t.position.x+n.dir[0]*n.speed*.6*e;Number.isFinite(this.world.topAt(r+n.dir[0]*.3,t.position.z))&&(t.position.x=r)}}this.look(e)}look(e){let t=this.forced||this.has(this.d.done);this.warm=Math.max(0,Math.min(1,this.warm+(t?e/5:-e)));let n=this.warm,r=.85+.15*Math.sin(this.t*9)*Math.sin(this.t*5.3);this.fire.emissive.setHex(5263450).lerp(new w(0xff7a20),n).multiplyScalar(r),this.light.color.setHex(9474208).lerp(new w(0xff9a40),n),this.light.intensity=(5+14*n)*r,this.puffs.forEach((e,t)=>{let r=(this.t*.22+t/this.puffs.length)%1;e.position.set(this.d.furnace[0]+Math.sin(t*2+this.t*.5)*.4*r,3.5+r*2.6,this.d.furnace[1]+Math.cos(t*3)*.4*r),e.scale.setScalar(.5+r*1.6),e.material.opacity=.5*(1-r)*(1-n),e.visible=n<1}),this.set.forEach((e,t)=>{e.visible=this.has(this.d.pieces[t]),e.rotation.y=this.t*.6+t}),this.glows.forEach((e,t)=>{let r=Math.max(0,Math.min(1,n*this.glows.length-t));e.color.setHex(7829375).lerp(new w([5214168,0xd8a04a,0xc8584a,0x9ac84a][t%4]),r),e.emissive.setHex(0).lerp(new w([1854080,8015888,6955032,4218896][t%4]),r)})}},Xr=(e,t,n,r,i)=>({id:e,name:t,color:0x9a8670,at:r,heading:i,if:[`freed:${n}`]}),Zr={harbor:[Xr(`nuul`,`물약 가게 너울`,`bot1`,[16.5,5.5],-Math.PI/2),Xr(`mulgyeol`,`부두 일꾼 물결`,`bot2`,[14.5,13.5],Math.PI/2)],island:[Xr(`sol`,`섬 순찰 솔`,`bot3`,[6.5,12.5],Math.PI/2),Xr(`byeol`,`등대지기 조수 별`,`bot4`,[12.5,11.5],-Math.PI/2)],garden:[Xr(`saebyeok`,`공장 터 문지기 새벽`,`bot5`,[15.5,17.5],Math.PI)]},Qr={nuul:{name:`물약 가게 너울`,color:`#e6c79a`},mulgyeol:{name:`부두 일꾼 물결`,color:`#9ad7e6`},sol:{name:`섬 순찰 솔`,color:`#b8e69a`},byeol:{name:`등대지기 조수 별`,color:`#f0e08a`},saebyeok:{name:`공장 터 문지기 새벽`,color:`#c8b8f0`}},$r={snowmount:[{at:[14.5,17.5],heading:0,owner:`hanul`,kind:`potion`}],desert:[{at:[16.5,4.5],heading:0,owner:`tik`,kind:`snack`}],garden:[{at:[4.5,12.5],heading:0,owner:`smith`,kind:`smithy`}],harbor:[{at:[3.5,14.5],heading:Math.PI/2,owner:`dotori`,kind:`snack`}]},ei={snowmount:[{id:`hanul`,name:`구조대원 하늘`,color:0x9aa8b8,at:[14.5,16.5],heading:0}],garden:[{id:`smith`,name:`대장장이 무쇠`,color:0xc9a57a,at:[4.5,11.5],heading:0}],harbor:[{id:`dotori`,name:`간식 가게 도토리`,color:0xf0b060,at:[2.5,14.5],heading:Math.PI/2}]},ti={smith:{name:`대장장이 무쇠`,color:`#e0b080`},dotori:{name:`간식 가게 도토리`,color:`#ffb8c8`},hanul:{name:`구조대원 하늘`,color:`#b8d4f0`}},ni={id:`garden`,ashFog:[`done`],name:`토비의 정원`,map:[`TTTTTTTTTTTT=TTTTTTTTTTT`,`T......................T`,`T..#########...........T`,`T..#.B.....#..T....~~~.T`,`T..#..B....#.......~~~.T`,`T..####D####..=....~~~.T`,`T.........=.......======`,`T.........======.......T`,`T..T......BB..=........T`,`T.............=..44444.T`,`=.....S.......=..44444.T`,`T.............=..44444.T`,`T......T......=....3...T`,`T.............=....2...T`,`T...~~~.......====.1...T`,`T...~~~...........T....T`,`T......T....B..........T`,`T..........T........B..T`,`T......................T`,`TTTTTTTTTTT==TTTTTTTTTTT`],landmark:{kind:`zelkova`,at:[-3.4,13.5],low:3.2,scale:.85,drift:`leaf`},sky:0x9fd3f0,hemi:1.1,sun:1.6,music:`garden`,outdoor:!0,enemies:[{id:`ham1`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[3.5,17.5],track:[[3.5,17.5],[8.5,17.5]]},{id:`ham2`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[8.5,17.5],track:[[8.5,17.5],[8.5,18.5],[5.5,18.5]]},{id:`ham3`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[5.5,18.5],track:[[2.5,18.5],[6.5,18.5]]}],sprout:{on:`sprout:on`,beds:[[2.5,6.5],[6.5,6.5],[8.5,8.5],[2.5,9.5],[7,10.6]],well:[5.5,13.4],cap:3,time:40,drain:[1/18,1/13]},rope:{ends:[`hamr1`,`hamr2`],on:`rope:on`,goal:10},flowers:{on:`flw:on`,mark:[10.5,11.8],pots:[[11,10.6],[12,10.6],[13,10.6]],customers:[`mole`,`haetae`,`corgi`,`hamr1`,`hamr2`],goal:6,time:75},whack:{on:`whack:on`,holes:[[14,15.6],[15.5,15.6],[17,15.6],[14,17],[15.5,17],[17,17]],moles:[`molek1`,`molek2`,`molek3`],area:[13.3,15,17.7,17.6],time:30,goal:10},bridge:{at:[9,-2],radius:8},lights:[[9.5,6.5,0xffc070,!0],[16.5,8.5,0xffc070,!0]],roofs:[{area:[3,2,12,6],color:0x9a4a3a}],npcs:[...Zr.garden,...ei.garden,{id:`raham_g`,name:`사자 왕 라함`,color:0xd09040,at:[19.5,10.5],heading:-Math.PI/2,if:[`ch2`,`!ch7`],live:!0},{id:`corgi`,name:`우체부 다람`,color:0xe08a3a,at:[20.5,7.5],heading:Math.PI,if:[`done`],live:!0},{id:`haetae`,name:`수문장 해태 해솔`,color:3831464,at:[14.5,1.5],heading:-Math.PI/2},{id:`mole`,name:`엄마 두더지 꼼지`,color:4865594,at:[21.5,14.5],heading:-Math.PI/2},{id:`molek1`,name:`아기 두더지 꼬물`,color:4865594,at:[22.4,13.6],heading:-Math.PI/2,if:[`mk1h`],live:!0},{id:`molek2`,name:`아기 두더지 꼬순`,color:4865594,at:[22.4,15.4],heading:-Math.PI/2,if:[`mk2h`],live:!0},{id:`molek3`,name:`아기 두더지 꼬미`,color:4865594,at:[20.9,15.9],heading:-Math.PI/2,if:[`mk3h`],live:!0},{id:`molek1p`,name:`아기 두더지 꼬물`,color:4865594,at:[2.5,14.5],heading:Math.PI/2,if:[`mk1`,`!mk1h`],live:!0},{id:`hamr1`,name:`햄스터 언니 알밤`,color:0xe8a060,at:[13.6,18.3],heading:Math.PI/2,if:[`done`],live:!0},{id:`hamr2`,name:`햄스터 오빠 깨알`,color:0xd89050,at:[18.4,18.3],heading:-Math.PI/2,if:[`done`],live:!0},{id:`owl_g`,name:`숲의 현자 부엉이`,color:8018490,at:[14.6,5.3],heading:Math.PI/2,if:[`ch4`],live:!0},{id:`toby`,name:`정원사 토비`,color:5222506,at:[9.5,10.5],heading:-1.6},{id:`kong`,name:`막내 햄스터 콩`,color:0xf0a860,at:[3.5,16.5],heading:0,if:[`freed:ham1`,`freed:ham2`,`freed:ham3`],live:!0},{id:`guard`,name:`경비견 K-9`,color:5995478,at:[14.5,8.5],track:[[14.5,8.5],[14.5,14.5],[17.5,14.5],[14.5,14.5]]}],memwalk:{on:`mw:on`,cols:[15.5,16.5,17.5,18.5],rows:[4.5,3.5,2.5],start:[16.5,5.6],paths:[[1,5,6,10],[3,7,6,5,4,8,9],[0,4,5,1,2,3,7,6,10,11]],misses:3},items:[{id:`gem`,at:[9.5,3.5]},{id:`shell`,at:[16.5,1.5]},{id:`shell`,at:[21.5,17.5]}],decor:[{kind:`sunflower`,at:[8.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[9.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[10.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[11.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[12.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[8.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[9.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[10.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[11.5,13.5],if:[`fix:sunflower`]},{kind:`bench`,at:[5.5,16.35],heading:Math.PI,if:[`fix:bench`]},{kind:`bench`,at:[7.7,14.5],heading:-Math.PI/2,if:[`fix:bench`]},{kind:`lamp`,at:[11.4,1.4],if:[`fix:lamp`]},{kind:`lamp`,at:[13.6,1.4],if:[`fix:lamp`]},{kind:`lamp`,at:[12.4,3.6],if:[`fix:lamp`]},{kind:`lamp`,at:[13.6,4.6],if:[`fix:lamp`]},{kind:`molehill`,at:[2.5,14.5],if:[`mole:ask`,`!mk1h`]}],zones:{room:[4,3,11,5],mh1:[1,13,4,16],memwalk:[4,16,7,18]},exits:[{area:[23,6,24,7],to:`harbor`,at:[2.2,10.5],heading:Math.PI/2},{area:[0,10,1,11],to:`windhill`,at:[16.4,10.5],heading:-Math.PI/2},{area:[12,0,13,1],to:`cloudfield`,at:[11.5,20.2],heading:Math.PI,label:`무지개 다리`,if:[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`,`ash:gate`],lockedLabel:`잿빛이 막고 있다`},{area:[11,19,13,20],to:`factory`,at:[9,14.2],heading:Math.PI,if:[`q4`],lockedLabel:`K-9의 허가 필요`}],rules:Vr(`garden`),stalls:$r.garden},ri={id:`harbor`,ashFog:[`done2`],name:`바닷가 마을`,map:[`###########==###########`,`#..........==..........#`,`#..######...=..........#`,`T..######...=.....##...#`,`T..##=###...=.....##...#`,`T....=......=..........#`,`T....=T.....=......T...#`,`T...........=.........~~`,`T...##......=........~~~`,`T...#=......=.......~~~~`,`============......~~~~~~`,`T...........=....~~~~~~~`,`T...........=....1111~~~`,`T...........=...~~~~1~~~`,`T......T....=...~~~~1~~~`,`T...........====~~~~1~~~`,`T..............~~~~~~~~~`,`T.............~~~~~~~~==`,`TTTTTTTTTTTTT~~~~~~~~~==`,`~~~~~~~~~~~~~~~~~~~~~~~~`],landmark:{kind:`ship`,at:[18,-4.6],low:1.6,scale:.8,birds:!0},style:{grass:9418842,sand:0xe6d29a,wall:0xa8a090,stone:8020552,stoneTop:0x9c7c58},sky:0xbfe6ff,hemi:1.25,sun:1.7,music:`harbor`,ambient:`waves`,outdoor:!0,boat:{at:[21.5,15.5],heading:0},lights:[[13.5,4.5,0xffc070,!0],[11.5,9.5,0xffc070,!0],[13.5,13.5,0xffc070,!0],[16.5,11.5,0xffc070,!0]],roofs:[{area:[3,2,9,5],color:4157082},{area:[18,3,20,5],color:0xb0583a},{area:[4,8,6,10],color:6982202}],stalls:[{at:[15.5,5.5],heading:-Math.PI/2,owner:`nuul`},...$r.harbor],npcs:[...Zr.harbor,...ei.harbor,{id:`gull`,name:`갈매기 끼룩`,color:0xf0f0f0,at:[22.5,18.5],heading:Math.PI},{id:`deum`,name:`수상 구조대 듬직`,color:1710620,at:[16.5,10.5],heading:Math.PI/2},{id:`otter`,name:`아기 수달 퐁당`,color:8411194,at:[22.5,8.5],heading:-Math.PI/2},{id:`neuru`,name:`거북 장로 느루`,color:8035942,at:[10.5,14.5],heading:0},{id:`beagle`,name:`탐정 비글 초롱`,color:0xd88a3a,at:[10.5,7.5],heading:Math.PI/2},{id:`raccoon`,name:`너구리 살금`,color:9079434,at:[22.5,2.5],heading:Math.PI,if:[`case:on`,`!case:caught`],live:!0,scent:`말린 생선`,scentFirst:!0},{id:`raccoon_s`,name:`너구리 살금`,color:9079434,at:[13.5,8.5],heading:-Math.PI/2,if:[`case:caught`],live:!0},{id:`molek2p`,name:`아기 두더지 꼬순`,color:4865594,at:[8.5,13.5],heading:Math.PI/2,if:[`mk2`,`!mk2h`],live:!0},{id:`tb1`,name:`아기 거북`,color:6986330,at:[3.05,16.5],heading:Math.PI/2,if:[`turtle:on`],live:!0},{id:`tb2`,name:`아기 거북`,color:6986330,at:[3.5,16.8],heading:Math.PI/2,if:[`turtle:on`],live:!0},{id:`tb3`,name:`아기 거북`,color:6986330,at:[3.95,16.5],heading:Math.PI/2,if:[`turtle:on`],live:!0},{id:`gullA`,name:`배고픈 갈매기`,color:0xf0f0f0,at:[5.5,12.5],heading:0,if:[`turtle:on`],live:!0},{id:`gullB`,name:`배고픈 갈매기`,color:0xf0f0f0,at:[11.5,12.5],heading:0,if:[`turtle:on`],live:!0},{id:`mina`,name:`어부 미나`,color:0xd9663b,at:[20.5,15.5],heading:Math.PI},{id:`pip`,name:`꼬마 핍`,color:0xe0c040,at:[8.5,6.5],track:[[8.5,6.5],[8.5,11.5],[15.5,11.5],[15.5,6.5]],when:`day`,home:[5.5,4.5]}],items:[{id:`shell`,at:[22.5,17.5]},{id:`shell`,at:[23.5,18.5]},{id:`heart`,at:[23.5,17.5]}],shellSpots:[[8.5,16.5],[11.5,16.5],[13.5,17.5],[5.5,16.5],[1.5,17.5]],zones:{sandbar:[22,17,24,19],mh2:[7,12,10,15],memsea:[12,15,15,17]},hatch:{on:`turtle:on`,nest:[3.5,16.5],babies:[{id:`tb1`,to:[16.5,16.5]},{id:`tb2`,to:[15.5,17.6]},{id:`tb3`,to:[16.2,17.1]}],gulls:[`gullA`,`gullB`]},tow:{npc:`otter`,follow:`otter:tow`,done:`otter:done`,to:`deum`,home:[15.5,10.5],pause:`swim:on`},swimrace:{npc:`otter`,on:`swim:on`,start:[18.5,10.5],rings:[[22.5,8.5],[22.5,13.5],[22.5,16.5],[16.5,16.5]],speed:2},decor:[{kind:`pot`,at:[3.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[7.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[17.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[20.5,5.45],if:[`fix:pots`]},{kind:`molehill`,at:[8.5,13.5],if:[`mole:ask`,`!mk2h`]}],bowl:{on:`bowl:on`,line:[14.5,7.5],head:[17.5,7.5],racks:3,goal:12},tail:{npc:`beagle`,on:`tail:on`,center:[7.6,12.5],area:[5.2,11.2,10,13.8],turns:[2,2.6,3.2],time:40},says:{npc:`pip`,on:`says:on`,spot:[12.5,11.5],heading:0,goal:8,misses:3},exits:[{area:[0,10,1,11],to:`garden`,at:[21.6,6.5],heading:-Math.PI/2},{area:[11,0,13,1],to:`cave`,at:[8,9.6],heading:Math.PI,if:[`has:lantern`],lockedLabel:`등불 필요`},{area:[5,9,6,10],to:`library`,at:[6,6.2],heading:Math.PI,label:`기억의 도서관`},{area:[5,4,6,5],to:`pip_house`,at:[6,6.2],heading:Math.PI,label:`핍네 집`}],rules:Vr(`harbor`)},ii={id:`cave`,ashFog:[`done2`],name:`바닷가 동굴`,map:[`################`,`#......#.......#`,`#..B...#...~~..#`,`#......#...~~..#`,`#..##.....B....#`,`#..##..........#`,`#.......##.....#`,`#.B.....##..3..#`,`#..............#`,`#......==......#`,`#......==......#`,`#######==#######`],style:{grass:3881535,sand:5919048,wall:5591114,stone:4867648,stoneTop:6972506},sky:461069,hemi:.22,sun:.08,music:`cave`,ambient:`cave`,dark:!0,lights:[[1.5,1.5,0xff9a40],[14.5,8.5,0xff9a40]],npcs:[{id:`mulgyeol_c`,name:`부두 일꾼 물결`,color:0x9a8670,at:[14.5,9.5],heading:-Math.PI/2,if:[`freed:bot2`,`done2`],live:!0}],enemies:[{id:`bot1`,name:`잿빛 늑대`,at:[1.5,8.5],track:[[1.5,8.5],[1.5,1.5],[5.5,1.5],[1.5,1.5]]},{id:`bot2`,name:`잿빛 늑대`,at:[14.5,1.5],track:[[14.5,1.5],[14.5,5.5],[10.5,5.5],[14.5,5.5]]}],items:[{id:`pearl`,at:[13.5,2.5]},{id:`shell`,at:[14.5,.5]},{id:`shell`,at:[5.5,5.5]}],trial:{kind:`clam`,done:`has:pearl`,skip:[`has:pearl`,`done2`],at:[13.5,2.5]},zones:{},beam:{source:[1,8],dir:[1,0],mirrors:[{at:[6,8],shape:`\\`},{at:[9,8],shape:`/`},{at:[6,5],shape:`|`},{at:[8,5],shape:`\\`},{at:[11,5],shape:`|`}],target:[11,1],if:[`done2`]},echo:{on:`echo:on`,spot:[12.5,9.8],rock:[12.5,8.4],patterns:[[0,.5,1],[0,.5,.75,1.25],[0,.25,.5,1,1.5]],misses:3},exits:[{area:[7,11,9,12],to:`harbor`,at:[12,2.2],heading:0}],rules:Vr(`cave`)},ai={id:`pip_house`,name:`핍네 집`,map:[`############`,`#11...B...3#`,`#11.......3#`,`#....22...3#`,`#....22....#`,`#..........#`,`#..........#`,`#####..#####`],style:{grass:0x9a7048,sand:0x9a7048,wall:0xd8c8a8,stone:7031346,stoneTop:0xa07a52},sky:1709072,hemi:.75,sun:.55,music:`house`,lights:[[1.5,4.5,0xffb060],[9.5,6.5,0xffb060]],npcs:[{id:`ora`,name:`오라 할머니`,color:0x9a7ad0,at:[8.5,3.5],heading:-Math.PI/2},{id:`pip`,name:`꼬마 핍`,color:0xe0c040,at:[3.5,1.6],heading:Math.PI/2,when:`night`},{id:`moonowl`,name:`꿈 배달부 달무리`,color:0x9a8ac8,at:[3.5,3.3],heading:Math.PI/2,if:[`dream1`],live:!0}],items:[],quilt:{on:`qlt:on`,origin:[7.6,4.6],size:.9,sample:[6,4]},bake:{on:`cook:on`,start:[9,5.9],rounds:3,misses:3,openFront:!0,foods:[[3.6,5.8],[4.5,5.8],[5.4,5.8],[6.3,5.8],[7.2,5.8]],oven:[7.8,1.5],ovenPad:[7.8,2.45],table:[6,3.5]},zones:{cushion:[1,4,3,6]},exits:[{area:[5,7,7,8],to:`harbor`,at:[5.5,5.6],heading:0}],rules:Vr(`pip_house`)},oi=[`~~~~~~~~~~~~~~~~~~~~`,`~~~~TTTTTTTTT~~~~~~~`,`~~TT.........TT~~~~~`,`~~T.....99.....T~~~~`,`~T......99......T~~~`,`~T......==......T~~~`,`~T..#####.......T~~~`,`~T..#...#..B....T~~~`,`~T..#...#.......T~~~`,`~T..##B##...T...T~~~`,`~T..............T~~~`,`~T...T..........T~~~`,`~~T.......=.....T~~~`,`~~T.......=....T~~~~`,`~~~T......=...T~~~~~`,`~~~~TT....=..T~~~~~~`,`~~~~~~TTT.=TT~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`],si=(e,t,n,r)=>[{id:e,name:`길 잃은 ${t}`,color:0xf09c94,at:n,heading:0,if:[`sq:ask`,`!${e}`],live:!0,float:!0},{id:`${e}h`,name:t,color:0xf09c94,at:r,heading:-Math.PI/2,if:[e],live:!0,float:!0}],ci={id:`island`,ashFog:[`done3`],name:`등대섬`,map:oi,landmark:{kind:`whale`,at:[-4,9.5],birds:!0},style:{grass:0x9cc068,sand:0xe8d8a4,wall:0x9a8a72,stone:0xe8e4dc,stoneTop:0xc84a3a},sky:0xa9dcf5,hemi:1.2,sun:1.6,music:`island`,ambient:`waves`,roofs:[{area:[4,6,9,10],color:8018490}],outdoor:!0,beacon:{at:[9,4],y:4.5,if:[`done3`,`!ship:on`]},boat:{at:[11.5,18.5],heading:0,escort:{npcs:[`lumi`,`sq1h`,`sq2h`,`sq3h`],if:[`sq:done`]}},lights:[[11.5,15.5,0xffc070,!0]],npcs:[{id:`ru`,name:`등대지기 루`,color:5210064,at:[8.5,14.5],heading:0},{id:`pelican`,name:`펠리컨 할아버지 부리`,color:0xf4f4f0,at:[9.5,16.5],heading:Math.PI/2,if:[`done3`],live:!0},{id:`palbang`,name:`등대 기술자 문어 팔방`,color:0xdc5c6a,at:[12.5,14.5],heading:-Math.PI/2},...Zr.island,{id:`lumi`,name:`반딧불오징어 루미`,color:0xf09c94,at:[11.9,17],heading:-Math.PI/2,when:`night`,float:!0},...si(`sq1`,`아기 오징어 반짝`,[18.5,8.5],[13.4,16.6]),...si(`sq2`,`아기 오징어 방울`,[1.5,14.5],[13,17.6]),...si(`sq3`,`아기 오징어 깜빡`,[6.5,.6],[12.8,18.4])],enemies:[{id:`bot3`,name:`잿빛 늑대`,at:[2.5,5.5],track:[[2.5,5.5],[2.5,10.5]]},{id:`bot4`,name:`잿빛 늑대`,at:[13.5,4.5],track:[[13.5,4.5],[13.5,10.5]]}],items:[{id:`lens`,at:[6.5,7.5]}],shellSpots:[[4.5,11.5],[13.5,13.5],[9.5,15.5]],fish:{at:[12.5,17.3],spot:[10,16,11,18],on:`fish:on`,bait:5,goal:3},signal:{on:`sig:on`,at:[12.5,12.6],start:3,goal:6,if:[`done3`]},cups:{on:`cups:on`,slots:[[8.1,11.3],[9.5,11.3],[10.9,11.3]],swaps:[3,5,7],times:[.7,.55,.42]},pilot:{on:`ship:on`,start:[14.8,11.6],rounds:3,misses:3,lamp:[9,4.9,4],path:[[18.7,5.5],[18.8,10],[18.3,14],[16.6,16.8],[13.4,18.6]]},zones:{},exits:[{area:[10,19,11,20],to:`harbor`,at:[20.5,14.4],heading:Math.PI,label:`미나의 배 — 바닷가 마을`,via:`boat`},{area:[8,5,10,6],to:`lighthouse`,at:[6.5,9.2],heading:Math.PI,label:`등대 안`,if:[`done3`],lockedLabel:`등대지기의 허락 필요`}],rules:Vr(`island`)},li={id:`factory`,ashFog:[`done4`],name:`옛 공장 터`,map:[`##################`,`#33333#....#~~~~~#`,`#3...3#....#~~~O~#`,`#3.O.3##D###~~~~~#`,`#3...3.....~~~~~~#`,`#33333.....~~~~~~#`,`#..........~~~~~~#`,`#..........~~~~~~#`,`#................=`,`#..B.........B...#`,`#................#`,`#......O.##......#`,`#........##......#`,`#................#`,`#................#`,`########==########`],landmark:{kind:`chimney`,at:[12.5,-2.4],low:2.3,scale:.85,drift:`ash`},style:{grass:9079428,sand:0x9a9078,wall:6972512,stone:8018504,stoneTop:0x9a7a5a},sky:0xb4bcc0,hemi:1,sun:1.4,music:`factory`,ambient:`wind`,outdoor:!0,npcs:[{id:`dalma`,name:`소방대장 바둑`,color:0xf4f4f2,at:[12.5,13.5],heading:-Math.PI/2,if:[`ch4`],live:!0},{id:`mouse`,name:`생쥐 발명가 톱니`,color:0xa0a0a8,at:[4.5,12.5],heading:Math.PI/2,if:[`done4`]},{id:`kitten`,name:`아기 고양이 깜냥`,color:0xe8a050,at:[9.5,1.5],heading:0,if:[`fire:on`],live:!0}],storm:{area:[6,1,11,7],until:[`fire:out`],if:[`fire:on`],color:5592412,choke:!0},decor:[{kind:`stairs`,at:[10.5,1.5],if:[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`]},{kind:`fire`,at:[7.5,1.5],if:[`fire:on`,`!fire:out`]},{kind:`fire`,at:[10.5,2.5],if:[`fire:on`,`!fire:out`]}],tow:{npc:`kitten`,follow:`kit:follow`,done:`fire:out`,to:`dalma`,home:[11.4,14.4]},bubble:{on:`bub:on`,area:[13,10.2,16.6,13],goal:10},blind:{on:`mice:ask`,mark:[3,13.5],area:[1.5,12.2,16.5,14.8],spawns:[[7.5,14.3],[11.5,14.2],[15.5,12.8]],time:40},hose:{npc:`dalma`,on:`hose:on`,spot:[12.5,8.5],area:[1.5,6.2,10.5,9],time:30,wet:3},domino:{on:`dom:on`,start:[2.6,11.2],rounds:3,misses:3,openFront:`all`,grid:{at:[4,6],size:[6,3]},piles:{straight:[5.5,10.4],corner:[8.2,10.4]}},enemies:[{id:`bot5`,name:`잿빛 늑대`,at:[6.5,8.5],track:[[6.5,8.5],[14.5,8.5]]}],items:[{id:`chip`,at:[8.5,1.5]},{id:`shell`,at:[16.5,13.5]},{id:`shell`,at:[1.5,8.5]}],zones:{},exits:[{area:[10,1,11,2],to:`ashworks`,at:[13.9,23.8],heading:Math.PI,label:`잿빛 공장`,if:[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`],hidden:!0},{area:[8,15,10,16],to:`garden`,at:[12.5,18.4],heading:Math.PI},{area:[17,8,18,9],to:`forest`,at:[1.6,8.5],heading:Math.PI/2,label:`깊은 숲`,if:[`done4`],lockedLabel:`K-9의 이야기를 마친 뒤`}],rules:Vr(`factory`)},ui={id:`lighthouse`,ashFog:[`done3`],name:`등대 안`,map:[`#############`,`#####.....###`,`#####.....###`,`#######D#####`,`#...........#`,`#..X.....X..#`,`#...........#`,`#....P.P....#`,`#...........#`,`#...........#`,`######==#####`],style:{grass:9075304,sand:0x9a8a70,wall:0xe0dcd2,stone:6969928,stoneTop:0x9a8a70},sky:1315354,hemi:.7,sun:.5,music:`lighthouse`,lights:[[1.5,4.5,0xffb060],[11.5,9.5,0xffb060]],npcs:[{id:`byeol_l`,name:`등대지기 조수 별`,color:0x9a8670,at:[9.5,8],heading:-Math.PI/2,if:[`freed:bot4`,`puzzle`],live:!0}],twin:{npc:`byeol_l`,on:`twin:on`,axis:6.5,rug:[2,6.3,11,9.3],start:[5.2,9.2],pillars:[[4.5,7.6]],rounds:[[[3,8.5],[10,8.5]],[[10.5,8.8],[5.5,8.8]],[[2.5,6.6],[10.5,8.6]]],time:90},items:[{id:`ring`,at:[7.5,1.5]},{id:`shell`,at:[11.5,8.5]}],zones:{},exits:[{area:[6,10,8,11],to:`island`,at:[9.6,6.6],heading:0,label:`등대섬`}],blocksResetUnless:[`puzzle`],rules:Vr(`lighthouse`)},di=[`TTTTTTTTTTTTTTTTTT`,`T.......99.......T`,`T.......99.......T`,`T..T....11....T..T`,`T....O.......O...T`,`=................T`,`T...T....O...T...T`,`T................T`,`T...1111....1111.T`,`T11111...........T`,`T....1..T........=`,`T................T`,`T....1...........T`,`TTTTTTTTTTTTTTTTTT`],fi=`5,4`,pi=`9,6`,mi=`13,4`,hi={id:`windhill`,ashFog:[`done5`],name:`바람 언덕`,map:di,landmark:{kind:`balloon`,at:[-2.8,10.5],low:3.6,scale:.85,drift:`seed`},style:{grass:9420634,sand:0xd8c890,stone:0x9a8a70,stoneTop:0xb8a888,wall:0x9a9488},sky:0xa8d8f8,hemi:1.2,sun:1.7,music:`windhill`,outdoor:!0,ambient:`wind`,bells:{[fi]:60,[pi]:64,[mi]:67},windmill:{at:[9,3.05],y:3.4,if:[`done5`]},npcs:[{id:`mill`,name:`풍차지기 하람`,color:9071312,at:[11.5,9.5],heading:Math.PI},{id:`bee`,name:`꿀벌 일꾼 나래`,color:0xf0c030,at:[15.5,6.5],heading:-Math.PI/2},{id:`hen`,name:`암탉 꼬꼬 아줌마`,color:0xf8f4ec,at:[14.5,11.5],heading:-Math.PI/2},{id:`unicorn`,name:`유니콘 별빛`,color:0xf4f0ff,at:[2.5,2.5],heading:Math.PI/2,when:`night`,shy:2},{id:`molek3p`,name:`아기 두더지 꼬미`,color:4865594,at:[10.5,12.5],heading:Math.PI/2,if:[`mk3`,`!mk3h`],live:!0},{id:`dachs`,name:`굴 탐험가 땅콩`,color:9062944,at:[14.5,1.5],heading:Math.PI/2,if:[`!dig:open`],live:!0},{id:`lamb`,name:`아기 양 몽글`,color:0xfaf6ee,at:[4.5,1.5],heading:0,if:[`done5`],live:!0},{id:`collie`,name:`목양견 보더콜리 단비`,color:2236962,at:[7.5,11.5],heading:-Math.PI/2},{id:`sheep1`,name:`양`,color:0xf4f2ea,at:[12.5,11.5],heading:0},{id:`sheep2`,name:`양`,color:0xf4f2ea,at:[14.5,9.5],heading:0},{id:`sheep3`,name:`양`,color:0xf4f2ea,at:[10.5,7.5],heading:0},{id:`sheep4`,name:`양`,color:0xf4f2ea,at:[13.5,12.3],heading:0}],kite:{npc:`lamb`,on:`kite:on`},spoon:{on:`spoon:on`,nest:[15.5,10.6],basket:[16.5,3.5],count:3,time:30},gust:{npc:`mill`,on:`log:on`,from:[16.4,7.5],to:[10,7.5],spot:[16.5,8.7],times:3,falls:3,time:40},trial:{kind:`perch`,done:`tr:bird`,skip:[`done5`,`bell1`],bell:pi,at:[9.5,6.5],to:[13.5,6.5]},herd:{pen:[1,10,5,13],sheep:[`sheep1`,`sheep2`,`sheep3`,`sheep4`]},items:[{id:`shell`,at:[5.5,7.5]},{id:`shell`,at:[13.5,7.5]},{id:`egg`,at:[15.5,2.5]},{id:`egg`,at:[8.5,3.5]},{id:`egg`,at:[16.5,12.5]}],decor:[{kind:`hole`,at:[16.5,1.5],if:[]},{kind:`plug`,at:[16.5,1.5],if:[`!dig:open`]},{kind:`molehill`,at:[10.5,12.5],if:[`mole:ask`,`!mk3h`]}],zones:{mh3:[9,11,12,14],memhill:[4,8,8,9]},exits:[{area:[16,1,17,2],to:`burrow`,at:[1.6,4.5],heading:Math.PI/2,label:`땅콩의 굴`,if:[`dig:open`],lockedLabel:`흙으로 막혔다`},{area:[17,10,18,11],to:`garden`,at:[1.6,10.5],heading:Math.PI/2,label:`토비의 정원`},{area:[0,5,1,6],to:`desert`,at:[24.2,10.5],heading:-Math.PI/2,label:`바람 협곡`,if:[`done`],lockedLabel:`1장을 마친 뒤`}],rules:Vr(`windhill`)},gi={id:`desert`,ashFog:[`ch2`],name:`바람 협곡`,map:[`##########################`,`#=====1===###============#`,`#=1=======###============#`,`#=========###==3====11===#`,`#=========###============#`,`########==###============#`,`###=========#============#`,`###=========#===.....====#`,`###==#####==#===.~~~.=22=#`,`###==#####==#===.~~~.=22=#`,`###==########===.~~~.=22==`,`###======####===.....====#`,`###======####=1==========#`,`###==##==####============#`,`###==##==####==========2=#`,`###==##==================#`,`###==##============11====#`,`###==##==####==3==1======#`,`###==##==####====1221====#`,`#######==####===12321=1==#`,`#############====121=121=#`,`##########################`],landmark:{kind:`statue`,at:[19,-3.2],low:3,scale:.9,drift:`sand`},style:{grass:0x9fb85a,sand:0xe2c27a,stone:0xb0683a,stoneTop:0xd0905a,wall:0xb4643a},sky:0xf0d8a0,hemi:1.3,sun:2,music:`desert`,outdoor:!0,ambient:`wind`,storm:{area:[1,5,13,21],until:[`ch2`]},torches:[[10.5,14.5],[8.5,12.5],[5.5,12.5],[3.5,7.5],[8.5,5.5],[9.5,3.5]],stalls:$r.desert,npcs:[{id:`raham`,name:`사자 왕 라함`,color:0xd09040,at:[21.5,10.5],heading:-Math.PI/2},{id:`sand`,name:`사막여우 모래`,color:0xf0c890,at:[22.5,13.5],heading:-Math.PI/2},{id:`tok`,name:`미어캣 톡`,color:0xc0a070,at:[14.5,16.5],heading:-Math.PI/2},{id:`camel`,name:`낙타 할아버지 사구`,color:0xc8a070,at:[20.5,15.5],heading:-Math.PI/2},{id:`saluki`,name:`살루키 바람발`,color:0xe0c090,at:[17.5,12.5],heading:Math.PI,if:[`!race:on`],live:!0},{id:`saluki_g`,name:`살루키 바람발`,color:0xe0c090,at:[24.2,3.2],heading:-Math.PI*.75,if:[`race:on`],live:!0},{id:`tik`,name:`미어캣 틱`,color:0xc0a070,at:[16.5,3.5],heading:0},{id:`mk1`,name:`아기 미어캣 콩`,color:0xc8a878,at:[4.5,12.5],heading:Math.PI/2,if:[`ch2`],live:!0},{id:`mk2`,name:`아기 미어캣 팥`,color:0xc8a878,at:[23.5,19.5],heading:-Math.PI/2,if:[`ch2`],live:!0},{id:`mk3`,name:`아기 미어캣 깨`,color:0xc8a878,at:[15.5,1.5],heading:0,if:[`ch2`],live:!0}],enemies:[{id:`lion1`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[3.5,2.5],track:[[2.5,2.5],[5.5,2.5]]},{id:`lion2`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[6.5,3.5],track:[[6.5,3.5],[8.5,1.5]]},{id:`lion3`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[4.5,1.5],track:[[3.5,1.5],[7.5,1.5]]}],items:[{id:`shell`,at:[24.5,1.5]},{id:`heart`,at:[1.5,4.5]}],tow:[{npc:`mk1`,follow:`mk1:f`,done:`mk1:home`,to:`tok`,home:[11.5,15.5]},{npc:`mk2`,follow:`mk2:f`,done:`mk2:home`,to:`tok`,home:[12.5,15.5]},{npc:`mk3`,follow:`mk3:f`,done:`mk3:home`,to:`tok`,home:[11.5,16.5]}],decor:[{kind:`palm`,at:[18.5,14.5],if:[]}],catch:{npc:`camel`,on:`date:on`,at:[18.5,14.5],radius:2.5,total:10,goal:7},mugung:{npc:`tok`,on:`mug:on`,start:[13.5,5.5],spot:[24.3,5.5]},dune:{on:`dune:on`,area:[13,11,25,16],count:3,misses:6,avoid:[[18.5,14.5]]},trial:{kind:`echo`,done:`tr:echo`,skip:[`ch2`,`freed:lion1`,`freed:lion2`,`freed:lion3`],wall:[[8,5],[9,5]],cracks:[[3.4,8.4],[11.4,6.6]],area:[1,5,13,21],inside:[1,1,10,5]},zones:{mouth:[12,14,13,17],goal:[22,1,25,3],lostA:[7,18,9,20],lostB:[3,16,5,19],lostC:[10,8,12,10],den:[1,1,10,5]},exits:[{area:[25,10,26,11],to:`windhill`,at:[1.6,5.5],heading:Math.PI/2,label:`바람 언덕`}],rules:Vr(`desert`)},_i=[`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTT.TT`,`TTTTTTTTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT..22T`,`T....................22T`,`======.................T`,`T......................T`,`T.....TTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT....T`,`TTTTTTTTTT.TTT.TTTT....T`,`TTTTTTTTTTTTTTTTTTT...TT`,`TTTTTTTTTTTTTTTTTTT...TT`,`TTTTTTTT.......T......TT`,`TTTT~~~~....T.........TT`,`TTTT~~~~..............TT`,`TTTT~~~~.........T....TT`,`TTTTTTTT..............TT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`],vi=[[9,8.5],[11,8.5],[13,8.5],[15,8.5],[17,8.7],[18.8,9.6],[20.2,11],[20.5,12.6],[20.4,14.2],[19.8,15.6],[18.6,16.8],[17.2,17.6],[16.2,18.2]],yi=vi.map((e,t)=>{let n=vi[t+1]??[15.5,18.5];return{kind:`paw`,at:e,heading:Math.atan2(n[0]-e[0],n[1]-e[1]),if:[`hunt:on`,`!hunt:freed`]}}),bi={id:`forest`,ashFog:[`ch4`],name:`깊은 숲`,map:_i,landmark:{kind:`greattree`,at:[-4,5.2],low:3.4,scale:.75,drift:`glow`},style:{grass:5212732,sand:0x9a8a60,stone:8026738,stoneTop:0x9a9a90,wall:6973022},sky:0x9cc8b0,hemi:1,sun:1.3,music:`forest`,outdoor:!0,ambient:`wind`,npcs:[{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[4.5,10.5],heading:-Math.PI/2},{id:`yeoul`,name:`여우 여울`,color:0xe07a30,at:[3.5,6.5],heading:Math.PI/2},{id:`eunbit`,name:`늑대 우두머리 은빛`,color:0xd8dce4,at:[20.5,8.5],heading:-Math.PI/2},{id:`isul`,name:`사슴 어미 이슬`,color:0x9a6a40,at:[11.5,15.5],heading:-Math.PI/2},{id:`owl`,name:`숲의 현자 부엉이`,color:8018490,at:[22.5,12.5],heading:-Math.PI/2},{id:`saesun`,name:`아기 사슴 새순`,color:0xb07848,at:[9.5,15.5],heading:Math.PI/2},{id:`squirrel`,name:`다람쥐 도토리`,color:0xb86a30,at:[1.5,10.5],heading:Math.PI/2},{id:`chihua`,name:`꼬마 치와와 콩알`,color:0xe8c088,at:[5.5,5.5],heading:Math.PI/2},{id:`hound`,name:`추적자 진득`,color:0x9a5028,at:[7.5,8.5],heading:Math.PI/2,if:[`ch4`],live:!0},{id:`cub_ash`,name:`잿빛에 물든 아기 곰`,color:9079440,at:[15.5,18.5],heading:0,if:[`hunt:on`,`!hunt:freed`],live:!0},{id:`cub`,name:`아기 곰 도담`,color:9067056,at:[15.5,18.5],heading:0,if:[`hunt:freed`],live:!0}],decor:[...yi,{kind:`hole`,at:[1.5,5.5],if:[]},{kind:`plug`,at:[1.5,5.5],if:[`!burrow:through`]}],seek:{npc:`saesun`,on:`seek:on`,area:[8,15,22,20],count:6},firefly:{npc:`cub`,on:`ffly:on`,area:[8.5,15.2,21.5,19.6],count:6,goal:5,time:45},diff:{on:`odd:on`,mark:[19.5,15],items:[[18.3,16.2],[19.5,16.2],[20.7,16.2],[18.3,17.4],[19.5,17.4],[20.7,17.4]],rounds:4,misses:2},freeze:{seeker:`chihua`,runners:[`saesun`,`isul`],on:`frz:on`,area:[8.8,15.3,21.2,19.4],route:[[20.5,13],[20.5,15.5],[19.5,17.2]],time:40},tow:[{npc:`cub`,follow:`cub:follow`,done:`hunt:done`,to:`hound`,home:[6.3,8.5]},{npc:`chihua`,follow:`chi:follow`,done:`chi:done`,to:`owl`,home:[21.4,12.4],pause:`frz:on`}],enemies:[{id:`sentry1`,name:`파수꾼 늑대`,look:`wild`,sentry:!0,at:[10.5,4.5],track:[[10.5,4.5],[10.5,12.5]]},{id:`sentry2`,name:`파수꾼 늑대`,look:`wild`,sentry:!0,at:[14.5,12.5],track:[[14.5,12.5],[14.5,4.5]]},{id:`bear1`,name:`잿빛 곰`,look:`bear`,hp:6,speed:.8,at:[14.5,17.5],track:[[10.5,17.5],[19.5,17.5]]}],items:[{id:`shell`,at:[21.5,4.5]},{id:`heart`,at:[20.5,18.5]}],trial:{kind:`calf`,done:`c4calf`,skip:[`ch4`,`freed:bear1`],npc:`saesun`,spot:[18.2,17.4],bear:`bear1`,bearAt:[16.8,17],to:`isul`},zones:{rock:[19,4,23,13],cub:[13,17,18,20]},exits:[{area:[1,5,2,6],to:`burrow`,at:[20.2,6.5],heading:-Math.PI/2,label:`땅콩의 굴`,if:[`burrow:through`],lockedLabel:`안쪽이 막혀 있다`},{area:[0,8,1,9],to:`factory`,at:[16.2,8.5],heading:-Math.PI/2,label:`옛 공장 터`},{area:[21,3,22,4],to:`snowmount`,at:[11.5,20.2],heading:Math.PI,label:`눈 덮인 산`,if:[`ch4`],lockedLabel:`4장을 마친 뒤`}],rules:Vr(`forest`)},xi=[`TTTTTTTTTTTTTTTTTTTTTTTT`,`T.........3...3........T`,`T....T....3...3T...T...T`,`T.T.......3...3........T`,`T......T...2.2.......T.T`,`T......................T`,`T........T........23...T`,`T.............T....~~~~T`,`T...2..............~..~T`,`T..................~~~~T`,`T.....T......X.X2...T..T`,`T.T.......P............T`,`T....T..2........P.....T`,`T..........==.....T....T`,`T..#######.==..........T`,`T..#.....#.==..........T`,`T..#.....#.==...T....T.T`,`T..#.....#.==..........T`,`T..###.###.==......T...T`,`T..........==.T........T`,`T.T........==..........T`,`TTTTTTTTTTT==TTTTTTTTTTT`],Si=(e,t,n,r)=>[{id:e,name:`길 잃은 ${t}`,color:9080992,at:n,heading:0,if:[`!rescued:${e}`],live:!0,scent:`아기 펭귄`},{id:`${e}h`,name:t,color:9080992,at:r,heading:Math.PI,if:[`rescued:${e}`],live:!0}],Ci={id:`snowmount`,ashFog:[`ch6`],name:`눈 덮인 산`,map:xi,landmark:{kind:`icefall`,at:[17,-2.8],low:3.4,scale:.85},style:{grass:0xeef2f7,sand:0xd6dde6,stone:9082020,stoneTop:0xdde4ee,wall:8018496,snowball:!0},sky:0xc8d8ec,hemi:1.25,sun:1.5,music:`snowmount`,outdoor:!0,ambient:`wind`,snow:!0,storm:{area:[1,0,23,13],until:[`ch6`],color:0xeef3fa},sledTo:[6.5,18.5],roofs:[{area:[3,14,10,19],color:9058858}],lights:[[6.5,15.5,0xffa060]],stalls:$r.snowmount,npcs:[...ei.snowmount,{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[9.5,19.5],heading:Math.PI/2},{id:`bau`,name:`구조대장 바우`,color:0x9a5028,at:[5.5,16.5],heading:Math.PI/2},{id:`snowfox`,name:`아기 북극여우 눈꽃`,color:0xf4f6fa,at:[17.5,10.5],heading:-Math.PI/2,if:[`ch6`],live:!0},{id:`slider`,name:`아기 펭귄 미끌`,color:3159100,at:[10.5,8.5],heading:-Math.PI/2,if:[`ch6`],live:!0},{id:`beom`,name:`늙은 호랑이 범`,color:0xe08830,at:[12.5,2.5],heading:0},{id:`postpeng`,name:`우체국장 펭귄 펭달`,color:3159100,at:[19.5,15.5],heading:-Math.PI/2},...Si(`peng1`,`아기 펭귄 콩콩`,[3.5,6.5],[4.5,15.5]),...Si(`peng2`,`아기 펭귄 뽀득`,[20.5,8.5],[7.5,15.5]),...Si(`peng3`,`아기 펭귄 솜솜`,[11.5,2.5],[7.5,17.5])],enemies:[{id:`husky1`,name:`잿빛 허스키`,look:`husky`,hp:3,speed:1.1,at:[8.5,9.5],track:[[6.5,9.5],[15.5,9.5]]},{id:`husky2`,name:`잿빛 허스키`,look:`husky`,hp:3,speed:1.1,at:[17.5,4.5],track:[[17.5,3.5],[17.5,11.5]]},{id:`roller1`,name:`잿빛 고슴도치`,look:`urchin`,roll:!0,hp:4,freeWhen:[`ch6`],at:[17.5,19.5],track:[[15.5,19.5],[18.5,19.5]]}],items:[{id:`shell`,at:[21.5,1.5]},{id:`heart`,at:[8.5,1.5]}],trial:{kind:`ice`,done:`tr:ice`,skip:[`rescued:peng2`,`ch6`],npc:`peng2`,barks:2},decor:[{kind:`mailbox`,at:[20.4,14.6],if:[]},{kind:`snowhead`,at:[13.5,10.5],heading:.3,if:[`snow:done`,`sm:a`]},{kind:`snowhead`,at:[15.5,10.5],heading:-.3,if:[`snow:done`,`sm:b`]}],fight:{npc:`snowfox`,on:`fight:on`,line:[10.5,17.5,5.5],goal:3,lives:3},ice:{area:[1,1,10,10],rocks:[[6,1],[1,3],[5,6],[3,4]],goal:[4,7],if:[`ch6`]},stroll:{npc:`beom`,on:`walk:on`,path:[[12.5,2.5],[12.5,5.5],[21.5,5.5],[21.5,9.5],[14.5,9.5]],speed:1.3,goal:20},parade:{chicks:[`peng1h`,`peng2h`,`peng3h`],on:`pwalk:on`,start:[6.5,19.4],door:[6.5,17.6],gates:[[9.5,19.5],[16.5,18.5],[14.5,14.5]],home:[6.5,19.4],time:60},blocksResetUnless:[`snow:done`],stack:{on:`stk:on`,base:[21.5,12],mark:[21.5,13.4],goal:8},zones:{},exits:[{area:[11,21,13,22],to:`forest`,at:[21.5,4.6],heading:0,label:`깊은 숲`}],rules:Vr(`snowmount`)},wi=[`~~~~~~~~~~~~~~~~~~~~~~~~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~..11......==..........~`,`~..........==......11..~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~.....2....==..........~`,`~..........==....2.....~`,`~..........==..........~`,`~..........==........~.~`,`~..........==........~.~`,`~....11....==..........~`,`~..........==..........~`,`~..........==.....1....~`,`~.~~.......==..........~`,`~..........==..........~`,`~..........==..........~`,`~~~~~~~~~~~==~~~~~~~~~~~`],Ti=(e,t,n)=>({id:e,name:t,color:0xffffff,at:n,heading:0,if:[`ch7`],live:!0}),Ei={id:`cloudfield`,ashFog:[`ch7`],name:`구름 목장`,map:wi,landmark:{kind:`isles`,at:[-3.8,9],low:2.6,drift:`glow`},style:{grass:0xf3eef9,sand:0xe6dcf3,stone:14209e3,stoneTop:0xffffff,wall:0xcfc4e0},sky:0xd8c8f0,hemi:1.35,sun:1.4,music:`cloudfield`,outdoor:!0,ambient:`wind`,storm:{area:[3,3,21,14],until:[`ch7`],color:9079956},bridge:{at:[12,-2.5],radius:8},npcs:[{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[9.5,18.5],heading:Math.PI/2},{id:`crane`,name:`다리지기 두루미 하늬`,color:0xf4f4f6,at:[7.5,1.5],heading:Math.PI/2},{id:`dane`,name:`수문장 그레이트 데인 산`,color:0xc8a068,at:[16.5,1.5],heading:-Math.PI/2},{id:`dragon`,name:`오래된 용 미르`,color:4759696,at:[19.5,19.5],heading:-Math.PI/2},{id:`phoenix`,name:`불사조 다시`,color:0xf05020,at:[11.5,7.5],heading:0,if:[`ch7`,`mir:told`],live:!0},{id:`bunny`,name:`구름 토끼 폴짝`,color:0xf8f6fa,at:[5.5,7.5],heading:Math.PI/2,if:[`ch7`],live:!0},{id:`keeper`,name:`골키퍼 불도그 든든`,color:0xd8b088,at:[17,6.7],heading:Math.PI,if:[`ch7`],live:!0},{id:`mongsil`,name:`사모예드 몽실`,color:0xffffff,at:[13.5,17.5],heading:Math.PI},{id:`jae`,name:`들개 재`,color:6974064,at:[11.5,6.5],heading:0,if:[`!ch7`],live:!0},{id:`jae7`,name:`재`,color:0x9a7a5a,at:[12.5,3.5],heading:Math.PI,if:[`ch7`],live:!0},Ti(`f_toby`,`정원사 토비`,[8.5,3.5]),Ti(`f_kong`,`막내 햄스터 콩`,[7.5,4.5]),Ti(`f_raham`,`사자 왕 라함`,[15.5,3.5]),Ti(`f_eunbit`,`늑대 우두머리 은빛`,[14.5,2.5]),Ti(`f_bau`,`구조대장 바우`,[16.5,4.5]),Ti(`f_guard`,`경비견 K-9`,[9.5,2.5]),Ti(`f_mina`,`어부 미나`,[6.5,3.5]),Ti(`f_beom`,`늙은 호랑이 범`,[18.5,4.5])],enemies:[{id:`shade1`,name:`잿빛 늑대`,flank:!0,freeWhen:[`ch7`],at:[7.5,11.5],track:[[5.5,11.5],[9.5,11.5]]},{id:`shade3`,name:`잿빛 늑대`,flank:!0,freeWhen:[`ch7`],at:[4.5,13.5],track:[[3.5,13.5],[6.5,13.5]]},{id:`diver1`,name:`잿빛 갈매기`,look:`gull`,dive:!0,hp:3,freeWhen:[`ch7`],at:[19.5,14.5],track:[[19,13.5],[21,13.5],[21,15.5],[19,15.5]]},{id:`shade2`,name:`잿빛 늑대`,flank:!0,freeWhen:[`ch7`],at:[16.5,9.5],track:[[14.5,9.5],[19.5,9.5]]}],items:[{id:`shell`,at:[21.5,1.5]},{id:`heart`,at:[3.5,12.5]}],decor:[{kind:`flower`,at:[10.45,3.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,3.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,4.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,4.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,5.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,5.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,6.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,6.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,7.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,7.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,8.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,8.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,9.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,9.5],if:[`fix:flowers`]}],paint:{npc:`mongsil`,on:`land:on`,field:[2,12,9,20],start:[8.5,16.5],speed:2.2,time:30},chase:{npc:`bunny`,on:`tag:on`,area:[1,5,23,21]},soccer:{npc:`keeper`,on:`soccer:on`,field:[13,6,23,17],mouth:[15.5,18.5],spot:[16,14],goal:3},seats:{npcs:[`bunny`,`mongsil`,`keeper`],on:`seat:on`,center:[17.5,14.3],radius:1.2,walk:2.4},stars:{on:`stars:on`,stars:[[6.5,5.5],[9.5,5.5],[6.5,8.8],[9.5,8.8],[8,3]],edges:[[0,1],[0,2],[1,3],[2,3],[0,3],[1,2],[0,4],[1,4]],if:[`crossed`]},hop:{npc:`crane`,on:`hop:on`,start:[1.9,3.6],heading:0,spot:[3.4,2.8],stones:[2,4,6],misses:3},zones:{jaeside:[9,5,15,9],bridgefoot:[10,1,14,3]},exits:[{area:[11,21,13,22],to:`garden`,at:[12.5,1.6],heading:0,label:`토비의 정원`}],rules:Vr(`cloudfield`)},Di={id:`dream`,name:`꿈 — 우리 집`,map:[`############`,`#3...22...1#`,`#3...22....#`,`#..........#`,`#...2......#`,`#..........#`,`#..........#`,`#.....S....#`,`############`],style:{grass:0xb89068,sand:0xb89068,wall:0xe6d8f0,stone:9071242,stoneTop:0xc8a8c8},sky:2760768,hemi:.95,sun:.5,music:`dream`,lights:[[2.5,6.5,0xffd0a0],[9.5,2.5,0xffc8e0]],npcs:[{id:`mom`,name:`엄마`,color:0xd06070,at:[7.5,3.5],heading:Math.PI/2},{id:`dad`,name:`아빠`,color:5271712,at:[3.5,5.5],heading:Math.PI},{id:`kid`,name:`아이`,color:6332512,at:[9.5,2.5],heading:Math.PI/2}],sheep:{on:`sheep:on`,start:[6.5,5.3],lane:[3,10,6.5,.55],answers:[[5.3,6.5],[6.5,6.9],[7.7,6.5]],rounds:3,misses:2,openFront:!0},decor:[{kind:`photo`,at:[1.6,2.5],heading:Math.PI/4,if:[`dreamset:photo`]},{kind:`pot`,at:[7.3,1.4],if:[`dreamset:pot`]},{kind:`pot`,at:[7.75,1.4],if:[`dreamset:pot`]},{kind:`bowl`,at:[3.9,2.3],heading:Math.PI/4,if:[`dreamset:bowl`]},{kind:`mobile`,at:[7.6,5.4],if:[`dreamset:mobile`]},{kind:`leash`,at:[5.6,4.1],if:[`dreamset:leash`]}],items:[],zones:{},exits:[],rules:Vr(`dream`)},Oi={id:`burrow`,name:`땅콩의 굴`,map:[`######################`,`######################`,`####.....#############`,`####.###.##.##########`,`=....###...P....######`,`##.#####.#..###.######`,`##.############......=`,`#################.####`,`#...........#.....#.##`,`#.###.###.###.#####.##`,`#...#.......#.#.....##`,`###.#######.#.###.#.##`,`#.#.......#.#.....#.##`,`#.#.#.#.###.#####.#.##`,`#.#.#.#.......#.....##`,`#.#.#.#.#####.#.######`,`#.....#.............##`,`######################`],style:{grass:5916210,sand:7231032,wall:4864554,stone:8022616,stoneTop:0x9a8a72},sky:461069,hemi:.4,sun:.1,music:`burrow`,ambient:`cave`,dark:!0,lights:[[2.5,4.5,0xff9a40],[9.5,3.5,0xff9a40],[18.5,6.5,0xff9a40],[11.5,10.5,0xff9a40],[3.5,16.5,0xff9a40]],npcs:[{id:`dachs_b`,name:`굴 탐험가 땅콩`,color:9062944,at:[8.5,5.5],heading:Math.PI}],items:[{id:`shell`,at:[2.5,6.5]}],tug:{npc:`dachs_b`,on:`tug:on`,at:[10.9,4.5],npcAt:[12.5,4.5]},dig:{on:`dig:on`,start:[17.5,7.5],rounds:1,misses:1,openFront:`all`,maze:[1,8,20,17],count:3,time:100},zones:{through:[16,6,21,7]},exits:[{area:[0,4,1,5],to:`windhill`,at:[16.5,2.6],heading:0,label:`바람 언덕`},{area:[21,6,22,7],to:`forest`,at:[2.6,5.5],heading:Math.PI/2,label:`깊은 숲`}],blocksResetUnless:[`burrow:through`],rules:Vr(`burrow`)},ki=[`############`,`#3333333333#`,`#..........#`,`#..........#`,`#...1..1...#`,`#..........#`,`#..........#`,`#####..#####`],Ai=[`mem:1`,`mem:2`,`mem:3`,`mem:4`,`mem:5`,`mem:6`,`mem:7`].map((e,t)=>({kind:`books`,at:[1.5+t*1.5,1.5],if:[e]})),ji={garden:ni,harbor:ri,cave:ii,pip_house:ai,island:ci,factory:li,lighthouse:ui,windhill:hi,desert:gi,forest:bi,snowmount:Ci,cloudfield:Ei,dream:Di,burrow:Oi,library:{id:`library`,name:`기억의 도서관`,map:ki,style:{grass:9069636,sand:9069636,wall:0xe0d4bc,stone:5914152,stoneTop:8017462},sky:1709072,hemi:.8,sun:.6,music:`library`,lights:[[2.5,5.5,0xffc070],[9.5,5.5,0xffc070]],npcs:[{id:`elephant`,name:`도서관장 코끼리 코리`,color:0x9aa0b0,at:[5.9,3],heading:0},{id:`owlet`,name:`아기 부엉이 소리`,color:0xb89a70,at:[2.5,5.2],heading:Math.PI/2,if:[`mem:1`],live:!0}],pairs:{on:`pairs:on`,cards:[[1.6,2.4],[2.6,2.4],[3.6,2.4],[4.6,2.4],[1.6,3.4],[2.6,3.4],[3.6,3.4],[4.6,3.4]],misses:6},shelf:{on:`shelf:on`,start:[9.4,5],rounds:3,misses:3,openFront:!0,row:{at:[4.2,5.4],gap:.85,front:.75}},decor:Ai,items:[],zones:{},exits:[{area:[5,7,7,8],to:`harbor`,at:[5.5,10.6],heading:0,label:`바닷가 마을`}],rules:Vr(`library`)},ashworks:{id:`ashworks`,name:`잿빛 공장`,map:`############################,###......................###,###......................###,#==......................###,###......................###,###......................###,###......................###,######################D#####,#.........#.......#BB...BB.#,#.........D...#...#........#,#~~~~~~~~~#.#...#.#.B....B.#,#~~~~~~~~~#...#...#.....B..#,#~~~~~~~O~#.#.............B#,#....~~~~~#...#...#..P..X..#,##.#########################,#..........................#,#..........................#,#..........................#,#..........................#,#..........................#,#############==#############,#........#........##########,#........#........##########,#========#........##########,#========#...==...##########,#############==#############`.split(`,`),style:{grass:5592670,sand:7236194,wall:4867664,stone:5918808,stoneTop:8024184},sky:1315610,hemi:.62,sun:.5,music:`factory`,ambient:`cave`,dark:!0,lights:[[17.4,21.6,0xff9a40],[1.6,15.6,0xff9a40],[26.4,15.6,0xff9a40],[1.6,8.6,0x9ac8ff],[26.4,8.6,0xffb060],[15.5,1.5,0xff9a40]],npcs:[{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[16.5,22.5],heading:-Math.PI/2},{id:`ashpup`,name:`작은 그림자`,color:7829375,at:[7.5,3.5],heading:Math.PI/4,if:[`!ash:done`],live:!0}],storm:{area:[11,8,18,14],until:[`ash:done`],color:4473932,choke:!0},works:{belts:[{area:[8,15,20,20],dir:[1,0],speed:3.2}],furnace:[5,2],stands:[[10.5,2.5],[12.5,2.5],[14.5,2.5]],pieces:[`ash:p1`,`ash:p2`,`ash:p3`],done:`ash:done`,stage:[5,23],lost:[[11,21.2],[13,21.2],[15.5,21.2],[4,15.2],[6,15.2],[22.5,15.2],[24.5,15.2],[8.5,1.2],[17.5,1.2],[19.5,1.2],[21.5,1.2]]},checkpoints:{belt:{at:[13.9,22.2],heading:Math.PI},cool:{at:[2.5,13.4],heading:Math.PI},smoke:{at:[9.4,9.5],heading:Math.PI/2},sort:{at:[19.5,12.5],heading:Math.PI/2},core:{at:[22.5,5.5],heading:-Math.PI/2}},scents:[{name:`낡은 목줄`,at:[25.5,10.5],area:[18,8,27,14],if:[`!ash:c3`]}],enemies:[{id:`aw1`,name:`잿빛 늑대`,flank:!0,freeWhen:[`ash:done`],at:[23.5,16.5],track:[[22.5,16.5],[25.5,16.5]]},{id:`aw2`,name:`잿빛 늑대`,flank:!0,freeWhen:[`ash:done`],at:[24.5,18.5],track:[[25.5,18.5],[22.5,18.5]]},{id:`aw3`,name:`잿빛 갈매기`,look:`gull`,dive:!0,hp:3,freeWhen:[`ash:done`],at:[5.5,9],track:[[3,8.8],[8,8.8]]},{id:`aw4`,name:`파수꾼 늑대`,look:`wild`,sentry:!0,speed:.8,at:[15.5,8.5],track:[[15.5,8.5],[15.5,12.5]]},{id:`aw5`,name:`잿빛 고슴도치`,look:`urchin`,roll:!0,hp:4,freeWhen:[`ash:done`],at:[23.5,9.5],track:[[20.5,9.5],[25.5,9.5]]}],items:[{id:`m_box`,at:[25.5,17.5]},{id:`m_bread`,at:[17.5,8.5]},{id:`heart`,at:[1.5,18.5]},{id:`flask`,at:[17.5,13.5]},{id:`shell`,at:[24.5,1.5]}],blocksResetUnless:[`ash:d3`],zones:{heart:[6,2,10,6],stand:[10,1,15,5],ride:[8,15,20,20],belt:[1,15,27,20],cool:[1,8,10,14],smoke:[11,8,18,14],sort:[19,8,27,14],core:[3,1,25,7]},exits:[{area:[13,25,15,26],to:`factory`,at:[9.5,2.4],heading:Math.PI,label:`옛 공장 터`},{area:[1,3,2,4],to:`factory`,at:[9.5,2.4],heading:Math.PI,label:`위로 가는 계단`,if:[`ash:done`],hidden:!0}],rules:Vr(`ashworks`)}},Mi=`garden`,Ni=Object.values(ji).flatMap(e=>e.rules.map(t=>({...t,on:`${e.id}:${t.on}`}))),Pi={me:{name:`나`,color:`#ffd479`},toby:{name:`정원사 토비`,color:`#7fe09a`},kong:{name:`막내 햄스터 콩`,color:`#ffc08a`},hamr1:{name:`햄스터 언니 알밤`,color:`#ffc890`},hamr2:{name:`햄스터 오빠 깨알`,color:`#f0b070`},raham:{name:`사자 왕 라함`,color:`#ffb04a`},raham_g:{name:`사자 왕 라함`,color:`#ffb04a`},sand:{name:`사막여우 모래`,color:`#ffe0a8`},tok:{name:`미어캣 톡`,color:`#e0c890`},tik:{name:`미어캣 틱`,color:`#e0c890`},eunbit:{name:`늑대 우두머리 은빛`,color:`#e6ecf5`},yeoul:{name:`여우 여울`,color:`#ffa060`},saesun:{name:`아기 사슴 새순`,color:`#e8c098`},bau:{name:`구조대장 바우`,color:`#ffb080`},beom:{name:`늙은 호랑이 범`,color:`#ffb040`},peng1:{name:`아기 펭귄 콩콩`,color:`#c8d4ec`},peng2:{name:`아기 펭귄 뽀득`,color:`#c8d4ec`},peng3:{name:`아기 펭귄 솜솜`,color:`#c8d4ec`},peng1h:{name:`아기 펭귄 콩콩`,color:`#c8d4ec`},peng2h:{name:`아기 펭귄 뽀득`,color:`#c8d4ec`},peng3h:{name:`아기 펭귄 솜솜`,color:`#c8d4ec`},mongsil:{name:`사모예드 몽실`,color:`#f4f0ff`},ashpup:{name:`작은 그림자`,color:`#b8b8c8`},jae:{name:`들개 재`,color:`#a0a0a8`},jae7:{name:`재`,color:`#e0c09a`},f_toby:{name:`정원사 토비`,color:`#7fe09a`},f_kong:{name:`막내 햄스터 콩`,color:`#ffc08a`},f_raham:{name:`사자 왕 라함`,color:`#ffb04a`},f_eunbit:{name:`늑대 우두머리 은빛`,color:`#e6ecf5`},f_bau:{name:`구조대장 바우`,color:`#ffb080`},f_guard:{name:`경비견 K-9`,color:`#9db4ff`},f_mina:{name:`어부 미나`,color:`#ff9f7a`},f_beom:{name:`늙은 호랑이 범`,color:`#ffb040`},guard:{name:`경비견 K-9`,color:`#9db4ff`},mina:{name:`어부 미나`,color:`#ff9f7a`},pip:{name:`꼬마 핍`,color:`#ffe27a`},ora:{name:`오라 할머니`,color:`#c9b0ff`},ru:{name:`등대지기 루`,color:`#8fb8ff`},mill:{name:`풍차지기 하람`,color:`#c4aaff`},mori:{name:`검은 고양이 모리`,color:`#9be08a`},mom:{name:`엄마`,color:`#ffb0b8`},dad:{name:`아빠`,color:`#a8c0f0`},kid:{name:`아이`,color:`#b8f0a8`},isul:{name:`사슴 어미 이슬`,color:`#e8c098`},owl:{name:`숲의 현자 부엉이`,color:`#d8c090`},moonowl:{name:`꿈 배달부 달무리`,color:`#c8b8f0`},owlet:{name:`아기 부엉이 소리`,color:`#e8d0a0`},camel:{name:`낙타 할아버지 사구`,color:`#f0d090`},gull:{name:`갈매기 끼룩`,color:`#e8f0ff`},collie:{name:`목양견 보더콜리 단비`,color:`#e0e0e0`},lamb:{name:`아기 양 몽글`,color:`#fff4c0`},crane:{name:`다리지기 두루미 하늬`,color:`#ffd0d0`},dane:{name:`수문장 그레이트 데인 산`,color:`#f0d0a0`},neuru:{name:`거북 장로 느루`,color:`#c8e0a8`},palbang:{name:`등대 기술자 문어 팔방`,color:`#ffb0b8`},deum:{name:`수상 구조대 듬직`,color:`#ffb0a0`},otter:{name:`아기 수달 퐁당`,color:`#e0c8a8`},bee:{name:`꿀벌 일꾼 나래`,color:`#ffe070`},hen:{name:`암탉 꼬꼬 아줌마`,color:`#ffc8c8`},corgi:{name:`우체부 다람`,color:`#ffc890`},beagle:{name:`탐정 비글 초롱`,color:`#f0c890`},raccoon:{name:`너구리 살금`,color:`#d0d0d0`},raccoon_s:{name:`너구리 살금`,color:`#d0d0d0`},haetae:{name:`수문장 해태 해솔`,color:`#90c0f0`},chihua:{name:`꼬마 치와와 콩알`,color:`#ffd8a0`},postpeng:{name:`우체국장 펭귄 펭달`,color:`#d8e4f4`},slider:{name:`아기 펭귄 미끌`,color:`#bfe4ff`},tb1:{name:`아기 거북`,color:`#c8e8b0`},tb2:{name:`아기 거북`,color:`#c8e8b0`},tb3:{name:`아기 거북`,color:`#c8e8b0`},gullA:{name:`배고픈 갈매기`,color:`#f0f0f0`},gullB:{name:`배고픈 갈매기`,color:`#f0f0f0`},mouse:{name:`생쥐 발명가 톱니`,color:`#d8d8e8`},snowfox:{name:`아기 북극여우 눈꽃`,color:`#e8f2ff`},bunny:{name:`구름 토끼 폴짝`,color:`#e8d8ff`},keeper:{name:`골키퍼 불도그 든든`,color:`#f0c898`},pelican:{name:`펠리컨 할아버지 부리`,color:`#fff0c8`},mk1:{name:`아기 미어캣 콩`,color:`#f0d8a8`},mk2:{name:`아기 미어캣 팥`,color:`#f0d8a8`},mk3:{name:`아기 미어캣 깨`,color:`#f0d8a8`},squirrel:{name:`다람쥐 도토리`,color:`#ffc890`},saluki:{name:`살루키 바람발`,color:`#ffe0a8`},saluki_g:{name:`살루키 바람발`,color:`#ffe0a8`},byeol_l:{name:`등대지기 조수 별`,color:`#f0e08a`},mulgyeol_c:{name:`부두 일꾼 물결`,color:`#9ad7e6`},owl_g:{name:`숲의 현자 부엉이`,color:`#d8c090`},lumi:{name:`반딧불오징어 루미`,color:`#a8dcff`},sq1:{name:`아기 오징어 반짝`,color:`#a8dcff`},sq2:{name:`아기 오징어 방울`,color:`#a8dcff`},sq3:{name:`아기 오징어 깜빡`,color:`#a8dcff`},sq1h:{name:`아기 오징어 반짝`,color:`#a8dcff`},sq2h:{name:`아기 오징어 방울`,color:`#a8dcff`},sq3h:{name:`아기 오징어 깜빡`,color:`#a8dcff`},mole:{name:`엄마 두더지 꼼지`,color:`#e0c8c0`},molek1:{name:`아기 두더지 꼬물`,color:`#d8c0b8`},molek1p:{name:`아기 두더지 꼬물`,color:`#d8c0b8`},molek2:{name:`아기 두더지 꼬순`,color:`#d8c0b8`},molek2p:{name:`아기 두더지 꼬순`,color:`#d8c0b8`},molek3:{name:`아기 두더지 꼬미`,color:`#d8c0b8`},molek3p:{name:`아기 두더지 꼬미`,color:`#d8c0b8`},elephant:{name:`도서관장 코끼리 코리`,color:`#c8d0e8`},unicorn:{name:`유니콘 별빛`,color:`#e8d8ff`},dalma:{name:`소방대장 바둑`,color:`#ff9a8a`},kitten:{name:`아기 고양이 깜냥`,color:`#ffd090`},dachs:{name:`굴 탐험가 땅콩`,color:`#e0a070`},dachs_b:{name:`굴 탐험가 땅콩`,color:`#e0a070`},dragon:{name:`오래된 용 미르`,color:`#90e0c8`},phoenix:{name:`불사조 다시`,color:`#ffb070`},hound:{name:`추적자 진득`,color:`#e0a080`},cub_ash:{name:`잿빛에 물든 아기 곰`,color:`#a0a0a8`},cub:{name:`아기 곰 도담`,color:`#d8b088`},sheep1:{name:`양`,color:`#f4f2ea`},sheep2:{name:`양`,color:`#f4f2ea`},sheep3:{name:`양`,color:`#f4f2ea`},sheep4:{name:`양`,color:`#f4f2ea`},...Qr,...ti},Fi={key:`창고 열쇠`,gem:`붉은 빛 조각`,pearl:`바다 진주`,lens:`등대 렌즈`,egg:`달걀`,acorn:`도토리`,m_box:`젖은 종이 상자`,m_bread:`반쪽 빵`,m_collar:`낡은 파란 목줄`,mail:`편지 꾸러미`,homeletter:`가족의 편지`,chip:`K-9의 낡은 인식표`,bell:`낙타 방울`,ring:`마법 반지`,lantern:`등불`,charm:`바다 부적`,necklace:`조개 목걸이`,hardball:`단단한 공`,gloves:`가죽 어깨받이`,boots:`가벼운 장화`,whistle:`구조 호루라기`,blanket:`구조대 담요`,goggles:`모래 안경`,amulet:`사막 부적`};function Ii(e){if(e(`crossed`))return`무지개 다리를 건넜다. 언제든 들판으로 돌아와 친구들을 만날 수 있다`;if(e(`ch7`))return`모두가 기다리는 다리 발치(구름 목장 북쪽)로 — 재와 함께 무지개 다리를 건너자`;if(e(`c7met`))return`들개 재 곁에 가만히 앉아 보자 — 4 은밀 모드에서 Space를 누르고 있기`;if(e(`c7q`))return`잿빛 소용돌이 한가운데의 들개 재를 만나자`;if(e(`ash:gate`)&&[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`].every(e))return`잿빛이 옅어졌다 — 정원 북쪽 끝, 무지개 다리 쪽으로`;if(e(`ash:in`)){if(e(`ash:placed`))return`화로 앞 작은 그림자 곁에 가만히 앉아 보자 — 4 은밀 모드에서 Space를 누르고 있기`;let t=[`m_box`,`m_bread`,`m_collar`].filter(t=>e(`has:${t}`)).length;return t===3?e(`ash:d3`)?`기억 조각 셋을 심장 방 받침에 올리자 — 잿빛 공장 맨 북쪽`:`기억 조각 셋을 찾았다 — 분류실의 돌을 발판에 밀어 북쪽 문을 열자`:`잿빛 공장에 흩어진 기억 조각을 찾자 (${t}/3) — 벨트 동쪽 끝 · 연기 통로 구석 · 분류실 상자 속`}if([`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`].every(e))return`여섯 빛깔이 모였는데 잿빛이 짙어진다 — 옛 공장 터 안쪽 방에서 연기가 난다`;if(e(`c2q`)&&!e(`ch2`))return e(`freed:lion1`)&&e(`freed:lion2`)&&e(`freed:lion3`)?`사자굴이 조용해졌다 — 오아시스의 사자 왕 라함에게 돌아가자`:e(`c2path`)&&e(`tr:echo`)?`모래바위가 무너졌다 — 북쪽 사자굴로 들어가자`:e(`c2path`)?`횃불을 따라 모래바람 협곡을 지나 서쪽 끝 사자굴로 — 막다른 길은 조심`:e(`c2raham`)?`협곡 어귀(남서쪽)의 미어캣 톡에게 길을 묻자`:`오아시스 옆 바위 왕좌의 사자 왕 라함을 만나 보자`;if(e(`c4q`)&&!e(`ch4`))return e(`freed:bear1`)?`곰의 잿빛이 걷혔다 — 동쪽 바위의 늑대 우두머리 은빛에게 돌아가자`:e(`c4bear`)&&e(`c4calf`)?`새순은 엄마 곁에 있다 — 이제 남쪽 빈터의 잠든 잿빛 곰을 짖어서 깨워 털어내자`:e(`c4bear`)?`남쪽 빈터의 잠든 잿빛 곰 곁에서 새순을 소리 없이 데려와 엄마 이슬에게 — 4 은밀 모드`:e(`c4pass`)?`동쪽 바위의 늑대 우두머리 은빛에게 말을 걸자`:`파수꾼 늑대 둘의 눈을 피해 동쪽 끝 바위까지 — 4 은밀 모드로 웅크려, 파수꾼이 멀어질 때`;if(e(`c6q`)&&!e(`ch6`)){let t=e(`rescued:peng1`)&&e(`rescued:peng2`)&&e(`rescued:peng3`);return t&&e(`c6beom`)?`아기 펭귄 셋을 모두 찾았다 — 오두막의 구조대장 바우에게`:t?`고개 꼭대기 바위굴의 늙은 호랑이 범에게 인사를 드리자`:`눈보라 속에서 길 잃은 아기 펭귄 셋을 찾자 — 냄새 맡기(G)로 냄새를 따라가자`}if(e(`q5`)&&!e(`done5`)&&!e(`tr:bird`)&&!e(`bell1`))return`가운데 종에 아기 새가 둥지를 틀었다 — 곁에 웅크려(4 은밀 모드) 가만히 기다리자`;if(e(`q5`)&&!e(`done5`))return`풍차지기가 흥얼거린 가락 순서대로 종을 울리자 — 다시 듣고 싶으면 하람에게`;if(e(`ch6`)){if(!e(`done5`))return`정원 서쪽 끝 숲길 너머 바람 언덕 — 멈춘 풍차의 풍차지기 하람을 만나자`;if(!e(`ch2`))return`바람 언덕 서쪽 끝 바위틈 너머 사막 — 오아시스의 사자 왕 라함을 만나자`}return e(`ch4`)&&!e(`ch6`)?`깊은 숲 북동쪽 끝에서 찬 바람이 불어온다 — 눈 덮인 산으로`:e(`done4`)&&!e(`ch4`)?`옛 공장 터 동쪽 끝 깊은 숲에서 늑대 울음이 들린다 — 4장의 나머지 절반`:e(`done4`)?`자유롭게 돌아다녀 보자`:e(`has:chip`)?`낡은 인식표를 정원의 경비견 K-9에게 가져다주자`:e(`q4`)?`정원 남쪽 숲길 너머 옛 공장 터 — 과녁 셋에 불을 켜 안쪽 문을 열자`:e(`done3`)?`미나의 배로 마을에 돌아가, 정원의 경비견 K-9을 찾아가자 — 부탁이 있는 것 같다`:e(`has:lens`)?`등대 렌즈를 섬 부두의 등대지기 루에게 가져다주자`:e(`q3`)?`섬 가운데 오두막에서 등대 렌즈를 찾자 — 상자를 부수면 소리가 난다`:e(`done2`)&&!e(`has:charm`)?`핍네 집 오라 할머니를 찾아가 보자 · 부두 끝 미나가 배를 태워 준다`:e(`done2`)?`부두 끝 미나에게 말을 걸어 등대섬으로 가 보자`:e(`has:pearl`)?`진주를 부두 끝 어부 미나에게 가져다주자`:e(`q2`)?`등불을 들고 마을 북쪽 동굴에서 진주를 찾자`:e(`done`)?e(`ch2`)?`동쪽 모래길 끝으로 나가 바닷가 마을에 가 보자`:`동쪽 모래길 끝 바닷가 마을, 또는 서쪽 바람 언덕 너머 바위틈의 사막으로`:e(`has:gem`)?`붉은 빛 조각을 토비에게 가져다주자`:e(`door`)?`창고 안을 살펴보자`:e(`has:key`)?`창고 문(왼쪽 위 건물)을 열자 — 일반 모드 Space`:e(`freed:ham1`)&&e(`freed:ham2`)&&e(`freed:ham3`)?`연못 옆에 웅크린 막내 햄스터에게 말을 걸어 보자`:e(`quest`)&&e(`has:bark`)?`남쪽 꽃밭의 잿빛 햄스터 셋을 짖어서(R) 털어내자`:e(`quest`)?`경비견 K-9에게 짖는 법을 배우자 — 모래길을 순찰 중`:`정원사 토비에게 말을 걸어 보자 — 일반 모드 Space`}var Li={mom:{pitch:247,throat:1.12,pace:.42},child:{pitch:370,throat:1.3,pace:.3},dad:{pitch:131,throat:1,pace:.44}},Ri=`lba-web-mute`,zi=class{ctx=null;master=null;sfx=null;sfxVolume=Number(localStorage.getItem(`lba-web-sfx-vol`)??1);noiseBuf=null;muted=localStorage.getItem(Ri)===`1`;onUnlock=()=>{};constructor(){let e=()=>this.unlock();window.addEventListener(`keydown`,e),window.addEventListener(`pointerdown`,e)}unlock(){if(!this.ctx){let e=new AudioContext,t=e.createGain();t.gain.value=this.muted?0:.5,t.connect(e.destination);let n=e.createGain();n.gain.value=this.sfxVolume,n.connect(t),this.sfx=n;let r=e.createBuffer(1,e.sampleRate,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.ctx=e,this.master=t,this.noiseBuf=r,this.onUnlock(e,t)}this.ctx.state===`suspended`&&this.ctx.resume()}bell(e,t=0){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let n=440*2**((e-69)/12);this.tone(n,1.6,{type:`sine`,vol:.22,at:t}),this.tone(n*2.76,.6,{type:`sine`,vol:.06,at:t}),this.tone(n*5.4,.25,{type:`sine`,vol:.03,at:t})}melody(e,t=.5){e.forEach((e,n)=>this.bell(e,n*t))}ambGain=null;ambFilter=null;ambKind=`none`;ambT=0;dripT=0;setAmbient(e){if(this.ambKind=e,this.ctx&&!this.ambGain){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0,this.ambFilter=e.createBiquadFilter(),this.ambGain=e.createGain(),this.ambGain.gain.value=0,t.connect(this.ambFilter).connect(this.ambGain).connect(this.sfx),t.start()}}updateAmbient(e){if(this.ctx&&!this.ambGain&&this.setAmbient(this.ambKind),!this.ctx||!this.ambGain||!this.ambFilter)return;this.ambT+=e;let t=this.ctx.currentTime,n=this.ambKind;if(n===`waves`){let e=.5+.5*Math.sin(this.ambT*.9);this.ambFilter.type=`lowpass`,this.ambFilter.frequency.setTargetAtTime(380+e*500,t,.2),this.ambGain.gain.setTargetAtTime(.05+e*.09,t,.3)}else if(n===`wind`){let e=.5+.35*Math.sin(this.ambT*.53)+.15*Math.sin(this.ambT*1.7);this.ambFilter.type=`bandpass`,this.ambFilter.Q.value=1.4,this.ambFilter.frequency.setTargetAtTime(500+e*900,t,.3),this.ambGain.gain.setTargetAtTime(.04+e*.08,t,.4)}else if(n===`cave`){if(this.ambFilter.type=`lowpass`,this.ambFilter.frequency.setTargetAtTime(160,t,.3),this.ambGain.gain.setTargetAtTime(.05,t,.4),this.dripT-=e,this.dripT<=0&&(this.dripT=1.5+Math.random()*3,!this.muted&&this.ctx.state===`running`)){let e=1400+Math.random()*900;this.tone(e,.09,{type:`sine`,to:e*.55,vol:.06})}}else this.ambGain.gain.setTargetAtTime(0,t,.3)}rainGain=null;rainWant=0;setRain(e){if(!(Math.abs(e-this.rainWant)<.02)&&(this.rainWant=e,this.ctx)){if(!this.rainGain){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=1400,this.rainGain=e.createGain(),this.rainGain.gain.value=0,t.connect(n).connect(this.rainGain).connect(this.sfx),t.start()}this.rainGain.gain.setTargetAtTime(e*.22,this.ctx.currentTime,.3)}}setSfxVolume(e){this.sfxVolume=Math.max(0,Math.min(1,e)),localStorage.setItem(`lba-web-sfx-vol`,String(this.sfxVolume)),this.sfx&&this.ctx&&this.sfx.gain.setTargetAtTime(this.sfxVolume,this.ctx.currentTime,.05)}toggleMute(){return this.muted=!this.muted,localStorage.setItem(Ri,this.muted?`1`:`0`),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.5,this.ctx.currentTime,.02),this.muted}ballBounce(e){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let t=Math.max(.15,Math.min(1,e/8));this.tone(170+70*t,.1,{type:`sine`,to:110,vol:.26*t}),this.tone(520,.03,{type:`triangle`,to:300,vol:.05*t}),this.noise(.025,{vol:.1*t,freq:1600,filter:`bandpass`})}play(e){if(this.ctx&&!this.muted&&this.ctx.state===`running`)switch(e){case`stepSand`:this.noise(.07,{vol:.1,freq:2600,filter:`bandpass`});break;case`stepStone`:this.noise(.035,{vol:.14,freq:1500,filter:`highpass`}),this.tone(220,.04,{type:`triangle`,vol:.05});break;case`step`:this.noise(.05,{vol:.12,freq:900,filter:`lowpass`});break;case`jump`:this.tone(220,.16,{type:`square`,to:520,vol:.08});break;case`land`:this.noise(.09,{vol:.25,freq:400,filter:`lowpass`});break;case`swing`:this.noise(.14,{vol:.18,freq:1800,to:500,filter:`bandpass`});break;case`paddle`:this.noise(.12,{vol:.12,freq:700,to:300,filter:`lowpass`});break;case`throw`:this.tone(500,.18,{type:`sine`,to:1100,vol:.14}),this.noise(.15,{vol:.08,freq:3e3,filter:`highpass`});break;case`splash`:this.noise(.4,{vol:.3,freq:2500,to:600,filter:`bandpass`});break;case`crate`:this.tone(140,.15,{type:`square`,to:60,vol:.18}),this.noise(.3,{vol:.35,freq:1200,to:300,filter:`lowpass`});break;case`pickup`:[784,988,1319].forEach((e,t)=>this.tone(e,.12,{type:`triangle`,vol:.14,at:t*.07}));break;case`heal`:[523,659,784,1047].forEach((e,t)=>this.tone(e,.16,{type:`sine`,vol:.15,at:t*.06}));break;case`mana`:[659,880,1175].forEach((e,t)=>this.tone(e,.2,{type:`sine`,vol:.12,at:t*.05})),this.tone(1760,.3,{type:`sine`,vol:.05,at:.12});break;case`hurt`:this.tone(300,.25,{type:`sawtooth`,to:90,vol:.16}),this.noise(.12,{vol:.2,freq:800,filter:`lowpass`});break;case`hit`:this.tone(190,.11,{type:`triangle`,to:70,vol:.42}),this.noise(.07,{vol:.28,freq:900,filter:`bandpass`});break;case`alert`:this.tone(988,.08,{type:`square`,vol:.1}),this.tone(1319,.14,{type:`square`,vol:.1,at:.09});break;case`defeat`:{let e=.94+Math.random()*.12;this.voice(.62,[[0,980*e],[.2,1120*e],[.6,880*e],[1,560*e]],{vol:.38,vibrato:22,formants:[1050,2300]}),this.voice(.38,[[0,820*e],[1,520*e]],{vol:.27,vibrato:16,formants:[950,2100],at:.7});break}case`yelp`:{let e=.9+Math.random()*.2;this.voice(.09,[[0,900*e],[.3,1260*e],[1,1e3*e]],{vol:.38,formants:[1400,2700],breath:.06}),this.voice(.3,[[0,1080*e],[.15,1460*e],[.5,1260*e],[1,640*e]],{vol:.42,vibrato:26,formants:[1300,2500],at:.12});break}case`bark`:this.voice(.15,[[0,430],[.25,640],[1,470]],{vol:.6,formants:[850,1900],breath:.1}),this.voice(.17,[[0,470],[.25,700],[1,500]],{vol:.6,formants:[850,1900],breath:.1,at:.22});break;case`woof`:this.voice(.2,[[0,230],[.3,330],[1,250]],{vol:.75,formants:[600,1400],breath:.15}),this.noise(.08,{vol:.12,freq:900,filter:`bandpass`});break;case`roar`:this.voice(.7,[[0,120],[.3,150],[1,95]],{vol:.7,formants:[400,900],breath:.35,vibrato:18}),this.noise(.6,{vol:.12,freq:300,filter:`lowpass`});break;case`howl`:this.voice(2.2,[[0,300],[.25,520],[.75,560],[1,380]],{vol:.55,formants:[700,1300],breath:.08,vibrato:5}),this.voice(1.6,[[0,300],[.3,500],[1,360]],{vol:.18,formants:[700,1300],breath:.05,vibrato:5,at:.9});break;case`sniff`:[0,.13,.26].forEach(e=>this.noise(.07,{vol:.16,freq:1800,to:2600,filter:`bandpass`,at:e}));break;case`rainbow`:[523,659,784,1047,1319].forEach((e,t)=>this.tone(e,1.4,{type:`sine`,vol:.1,at:t*.12})),this.tone(2093,1.2,{type:`triangle`,vol:.03,at:.6});break;case`restore`:this.noise(.9,{vol:.2,freq:600,to:5e3,filter:`bandpass`}),[784,988,1175,1568,1976].forEach((e,t)=>this.tone(e,.5,{type:`sine`,vol:.13,at:.15+t*.08})),this.tone(2637,.6,{type:`sine`,vol:.04,at:.55});break;case`door`:this.noise(.9,{vol:.3,freq:260,to:120,filter:`lowpass`}),this.tone(70,.9,{type:`triangle`,to:50,vol:.12});break;case`blip`:this.tone(1100+Math.random()*200,.025,{type:`square`,vol:.03});break;case`travel`:this.noise(.6,{vol:.12,freq:400,to:2400,filter:`bandpass`});break;case`death`:[392,330,262,196].forEach((e,t)=>this.tone(e,.3,{type:`triangle`,vol:.15,at:t*.2}));break;case`save`:this.tone(660,.1,{type:`sine`,vol:.12}),this.tone(990,.2,{type:`sine`,vol:.12,at:.1});break;case`deny`:this.tone(180,.18,{type:`square`,vol:.08});break;case`mode`:this.tone(1200,.04,{type:`triangle`,vol:.08})}}callsPlayed=[];callName(e,t=.9){if(this.callsPlayed.push(e),!this.ctx)return;let n=this.ctx,{pitch:r,throat:i,pace:a}=Li[e],o=n.currentTime+.02,s=e=>o+e*a,c=n.createOscillator();c.type=`sawtooth`,c.frequency.setValueAtTime(r,o),c.frequency.linearRampToValueAtTime(r*1.26,s(.9)),c.frequency.setValueAtTime(r*1.26,s(1.3)),c.frequency.exponentialRampToValueAtTime(r*.94,s(3));let l=n.createOscillator();l.frequency.value=5.2;let u=n.createGain();u.gain.setValueAtTime(0,s(1.2)),u.gain.linearRampToValueAtTime(r*.018,s(2)),l.connect(u).connect(c.frequency);let d=n.createGain();d.gain.setValueAtTime(1e-4,o),d.gain.exponentialRampToValueAtTime(.5,s(.12)),d.gain.linearRampToValueAtTime(.45,s(.6)),d.gain.linearRampToValueAtTime(.18,s(.75)),d.gain.linearRampToValueAtTime(.5,s(.95)),d.gain.linearRampToValueAtTime(.6,s(1.5)),d.gain.exponentialRampToValueAtTime(1e-4,s(3));let f=n.createBiquadFilter();f.type=`lowpass`,f.frequency.value=3400;let p=[];for(let[e,t,r,a]of[[450,300,800,1],[850,2250,1250,.55],[2600,3e3,2700,.18]]){let l=n.createBiquadFilter();l.type=`bandpass`,l.Q.value=7,l.frequency.setValueAtTime(e*i,o),l.frequency.setValueAtTime(e*i,s(.5)),l.frequency.linearRampToValueAtTime(t*i,s(.95)),l.frequency.setValueAtTime(t*i,s(1.2)),l.frequency.linearRampToValueAtTime(r*i,s(1.6));let u=n.createGain();u.gain.value=a,c.connect(l).connect(u).connect(d),p.push(l,u)}let m=n.createGain();m.gain.value=t*1.5;let h=n.createDelay(1);h.delayTime.value=.3;let g=n.createGain();g.gain.value=.4;let _=n.createGain();_.gain.value=t*.8,d.connect(f),f.connect(m).connect(this.sfx),f.connect(h),h.connect(g).connect(h),h.connect(_).connect(this.sfx),c.start(o),l.start(o),c.stop(s(3.05)),l.stop(s(3.05)),c.onended=()=>setTimeout(()=>[c,l,u,d,f,m,h,g,_,...p].forEach(e=>e.disconnect()),3e3)}tone(e,t,n={}){let r=this.ctx,i=r.currentTime+(n.at??0),a=r.createOscillator(),o=r.createGain();a.type=n.type??`sine`,a.frequency.setValueAtTime(e,i),n.to&&a.frequency.exponentialRampToValueAtTime(n.to,i+t),Bi(o.gain,i,t,n.vol??.15),a.connect(o).connect(this.sfx),a.start(i),a.stop(i+t+.02)}voice(e,t,n={}){let r=this.ctx,i=r.currentTime+(n.at??0),a=n.vol??.4,o=r.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(t[0][1],i);for(let[n,r]of t.slice(1))o.frequency.linearRampToValueAtTime(r,i+n*e);if(n.vibrato){let t=r.createOscillator(),a=r.createGain();t.frequency.value=24,a.gain.value=n.vibrato,t.connect(a).connect(o.frequency),t.start(i),t.stop(i+e+.05)}let s=r.createBiquadFilter();s.type=`highpass`,s.frequency.value=380,o.connect(s);let c=r.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(a,i+.012),c.gain.setValueAtTime(a,i+e*.5),c.gain.exponentialRampToValueAtTime(1e-4,i+e);let l=r.createGain();l.gain.value=.12,s.connect(l).connect(c),(n.formants??[1200,2500]).forEach((e,t)=>{let n=r.createBiquadFilter();n.type=`bandpass`,n.frequency.value=e,n.Q.value=4;let i=r.createGain();i.gain.value=t===0?1:.55,s.connect(n).connect(i).connect(c)}),c.connect(this.sfx),o.start(i),o.stop(i+e+.03),n.breath&&this.noise(e*.7,{vol:n.breath,freq:3200,filter:`bandpass`,at:n.at})}noise(e,t={}){let n=this.ctx,r=n.currentTime+(t.at??0),i=n.createBufferSource();i.buffer=this.noiseBuf;let a=Math.random()*.5,o=n.createBiquadFilter();o.type=t.filter??`lowpass`,o.frequency.setValueAtTime(t.freq??1e3,r),t.to&&o.frequency.exponentialRampToValueAtTime(t.to,r+e);let s=n.createGain();Bi(s.gain,r,e,t.vol??.2),i.connect(o).connect(s).connect(this.sfx),i.start(r,a,e+.02)}};function Bi(e,t,n,r){e.setValueAtTime(1e-4,t),e.exponentialRampToValueAtTime(r,t+Math.min(.01,n/4)),e.exponentialRampToValueAtTime(1e-4,t+n)}var Vi=[{name:`보통`,scale:1},{name:`크게`,scale:1.2},{name:`아주 크게`,scale:1.4}],Hi={size:`lba-web-text`,calm:`lba-web-calm`,hold:`lba-web-hold`},Ui=e=>{try{return localStorage.getItem(e)}catch{return null}},Wi=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},Gi=new class{size=Math.min(Vi.length-1,Math.max(0,Number(Ui(Hi.size))||0));calm=Ui(Hi.calm)?Ui(Hi.calm)===`1`:matchMedia(`(prefers-reduced-motion: reduce)`).matches;hold=Ui(Hi.hold)===`1`;constructor(){this.apply()}get sizeName(){return Vi[this.size].name}changeSize(e){this.size=(this.size+e+Vi.length)%Vi.length,Wi(Hi.size,String(this.size)),this.apply()}toggleCalm(){this.calm=!this.calm,Wi(Hi.calm,this.calm?`1`:`0`),this.apply()}toggleHold(){this.hold=!this.hold,Wi(Hi.hold,this.hold?`1`:`0`)}apply(){document.documentElement.style.setProperty(`--fs`,String(Vi[this.size].scale)),document.body.classList.toggle(`calm`,this.calm),document.body.classList.toggle(`bigtext`,this.size>0),rn.calm=this.calm}};function Ki(e){let t=ji[e];if(!t)return[];let n=[...t.npcs.map(e=>Gt[e.id]?.file),...(t.enemies??[]).map(e=>qt[e.look??`wolf`].ash.file)];return[...new Set(n.filter(e=>!!e&&e!==Wt.file))]}function qi(e){let t=new Set(Ki(e));for(let n of ji[e]?.exits??[])for(let e of Ki(n.to))t.add(e);return[...t]}function Ji(e,t){return t?.saveData?!1:t?.type?t.type===`wifi`||t.type===`ethernet`:!e}var Yi=new class{possible=`serviceWorker`in navigator;have=0;total=0;busy=!1;onChange=()=>{};worker=null;scene=``;start(e){if(!this.possible)return;let t=performance.now(),n=setInterval(()=>{!e()&&performance.now()-t<2e4||(clearInterval(n),this.register())},300)}async register(){try{await navigator.serviceWorker.register(`./sw.js`);let e=await navigator.serviceWorker.ready;this.worker=e.active,navigator.serviceWorker.addEventListener(`message`,e=>{let t=e.data?.offline;t&&([this.have,this.total,this.busy]=[t.have,t.total,t.busy],this.onChange())});let t=performance.getEntriesByType(`resource`).map(e=>e.name).filter(e=>e.startsWith(location.origin)&&!e.includes(`sw.js`));this.worker?.postMessage({precache:t}),this.near(this.scene),Ji(dn,navigator.connection)?this.fetchAll():this.worker?.postMessage({status:!0})}catch(e){console.warn(`오프라인 실행 준비 실패`,e)}}near(e){this.scene=e,e&&this.worker?.postMessage({precache:qi(e).map(e=>new URL(e,location.href).href)})}fetchAll(){this.busy=!0,this.worker?.postMessage({all:!0})}get label(){return this.total?this.have>=this.total?`다 받음`:`${this.have} / ${this.total}${this.busy?` 받는 중`:``}`:`준비 중`}},M=[60,64,67],Xi=[57,60,64],N=[53,57,60],P=[55,59,62],Zi=[50,53,57],Qi=[52,55,59],$i=[52,56,59],ea=[50,54,57],[ta,na,ra,ia,aa,oa,sa]=[67,72,74,76,79,76,74],ca={garden:{bpm:96,beats:4,chords:[M,Xi,N,P,N,P,Xi,P],melody:[72,0,76,0,79,0,76,0,72,0,0,74,76,0,72,0,69,0,72,0,77,0,76,74,74,0,0,0,71,0,0,0,77,0,76,0,77,0,81,0,79,0,0,77,76,0,74,0,72,0,76,0,81,0,79,76,74,0,0,0,0,0,0,0],lead:`triangle`,leadLen:1.6,bass:`triangle`,bassEvery:4,arp:!0,vol:.22},harbor:{bpm:84,beats:4,chords:[[62,66,69],[55,59,62],[62,66,69],[57,61,64],[55,59,62],[52,55,59],[55,59,62],[62,66,69]],melody:[74,0,78,0,81,0,0,78,79,0,0,0,74,0,71,0,74,0,78,0,81,0,83,81,76,0,0,0,73,0,0,0,83,0,81,0,79,0,78,0,79,0,76,0,74,0,0,0,71,0,74,0,79,0,78,76,74,0,0,0,0,0,0,0],lead:`sine`,leadLen:2,bass:`triangle`,bassEvery:4,arp:!0,vol:.24},cave:{bpm:56,beats:4,chords:[Xi,N,[50,53,57],[52,56,59]],melody:[0,0,0,0,76,0,0,0,0,0,72,0,0,0,0,0,0,0,0,0,74,0,0,69,0,0,0,0,68,0,0,0],lead:`sine`,leadLen:5,bass:`triangle`,bassEvery:8,arp:!1,vol:.3},island:{bpm:100,beats:4,chords:[P,[52,55,59],M,[50,54,57]],melody:[79,0,78,0,76,0,74,0,71,0,0,74,76,0,0,0,72,0,76,0,79,0,81,79,78,0,0,0,74,0,0,0],lead:`square`,leadLen:1.2,bass:`triangle`,bassEvery:4,arp:!0,vol:.16},factory:{bpm:92,beats:4,chords:[[52,55,59],[48,52,55],[50,54,57],[47,51,54]],melody:[76,0,76,79,0,78,76,0,72,0,72,76,0,74,72,0,74,0,74,78,0,76,74,0,71,0,0,0,75,0,0,0],lead:`square`,leadLen:.7,bass:`square`,bassEvery:2,arp:!0,vol:.13},house:{bpm:108,beats:3,chords:[N,[58,62,65],M,N],melody:[72,0,69,0,65,0,70,0,74,0,72,0,72,0,76,0,79,0,77,0,0,0,0,0],lead:`triangle`,leadLen:1.8,bass:`sine`,bassEvery:6,arp:!0,vol:.22},windhill:{bpm:88,beats:3,chords:[N,[48,52,55],[50,53,57],[46,50,53],N,[48,52,55],[46,50,53],[48,52,55]],melody:[72,0,0,0,69,0,67,0,0,0,0,0,69,0,72,0,74,0,72,0,0,0,0,0,77,0,0,0,76,0,74,0,72,0,0,0,70,0,74,0,72,0,67,0,0,0,0,0],lead:`triangle`,leadLen:3,bass:`sine`,bassEvery:6,arp:!0,vol:.22},desert:{bpm:76,beats:4,chords:[[50,53,57],[50,53,57],[55,58,62],[57,61,64],[46,50,53],[55,58,62],[57,61,64],[57,61,64]],melody:[74,0,75,74,73,0,74,0,69,0,0,0,0,0,0,0,70,0,69,0,67,0,69,0,73,0,0,0,76,0,0,0,77,0,76,0,74,0,73,0,74,0,70,0,67,0,0,0,69,0,73,0,76,0,79,77,76,0,0,0,73,0,0,0],lead:`triangle`,leadLen:1.5,bass:`triangle`,bassEvery:2,arp:!1,vol:.2},forest:{bpm:70,beats:4,chords:[[52,55,59],[50,54,57],[52,55,59],[57,61,64],[48,52,55],[50,54,57],[52,55,59],[52,55,59]],melody:[71,0,0,74,76,0,0,0,74,0,0,0,69,0,0,0,67,0,71,0,74,0,0,0,73,0,0,0,0,0,0,0,76,0,0,79,76,0,74,0,74,0,0,0,78,0,0,0,79,0,78,0,76,0,74,0,71,0,0,0,0,0,0,0],lead:`sine`,leadLen:2.5,bass:`triangle`,bassEvery:8,arp:!0,vol:.24},snowmount:{bpm:60,beats:4,chords:[Xi,N,M,P,Xi,[50,53,57],[52,56,59],Xi],melody:[76,0,0,0,0,0,72,0,77,0,0,0,76,0,0,0,79,0,0,0,0,0,76,0,74,0,0,0,0,0,0,0,72,0,0,0,76,0,0,0,77,0,0,0,74,0,0,0,71,0,0,0,68,0,0,0,69,0,0,0,0,0,0,0],lead:`sine`,leadLen:4,bass:`sine`,bassEvery:8,arp:!0,vol:.26},cloudfield:{bpm:66,beats:4,chords:[[50,54,57],[57,61,64],[47,50,54],[55,59,62],[50,54,57],[55,59,62],[57,61,64],[50,54,57]],melody:[78,0,0,0,76,0,74,0,76,0,0,0,73,0,0,0,74,0,0,0,71,0,74,0,79,0,0,0,78,0,76,0,78,0,81,0,83,0,81,0,79,0,0,0,76,0,0,0,74,0,76,0,78,0,76,0,74,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2.5,bass:`sine`,bassEvery:4,arp:!0,vol:.22},title:{bpm:80,beats:4,chords:[M,P,N,P,Xi,N,Zi,P],melody:[ta,0,na,0,ra,0,ia,0,aa,0,0,oa,sa,0,0,0,69,0,72,0,77,0,76,0,74,0,0,0,0,0,0,0,ta+2,0,na,0,ra+2,0,ia+3,0,81,0,0,79,77,0,0,0,74,0,77,0,76,0,74,0,sa,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2.2,bass:`sine`,bassEvery:4,arp:!0,vol:.2,pad:!0},prologue:{bpm:54,beats:4,chords:[Xi,Qi,N,$i],melody:[64,0,69,0,71,0,72,0,76,0,0,0,72,0,71,0,0,0,69,0,72,0,77,0,76,0,0,0,0,0,0,0],lead:`sine`,leadLen:3.2,bass:`sine`,bassEvery:8,arp:!1,vol:.26,pad:!0,fresh:!0},climax:{bpm:84,beats:4,chords:[N,M,[58,62,65],M,Zi,[58,62,65],M,N],melody:[72,0,77,0,79,0,81,0,84,0,0,81,79,0,0,0,74,0,77,0,82,0,81,0,79,0,0,0,0,0,0,0,74,0,77,0,81,0,84,0,86,0,0,84,82,0,0,0,84,0,82,0,79,0,76,0,79,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2.4,bass:`triangle`,bassEvery:4,arp:!0,vol:.22,pad:!0,fresh:!0},ending:{bpm:66,beats:4,chords:[M,Qi,N,M,Xi,Qi,N,P,N,P,Xi,N,M,P,M,M],melody:[ta,0,na,0,ra,0,ia,0,aa,0,0,oa,sa,0,0,0,69,0,72,0,77,0,76,0,72,0,0,0,0,0,0,0,69,0,72,0,76,0,79,0,83,0,0,79,76,0,0,0,77,0,81,0,79,0,77,0,74,0,0,0,0,0,0,0,81,0,0,79,77,0,76,0,79,0,0,77,74,0,0,0,76,0,0,74,72,0,76,0,81,0,0,0,79,0,77,0,ta,0,na,0,ra,0,ia,0,aa,0,0,oa,sa,0,0,0,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2.6,bass:`sine`,bassEvery:4,arp:!0,vol:.22,pad:!0,fresh:!0},play:{bpm:132,beats:4,chords:[P,M,P,ea,Qi,M,ea,P],melody:[79,0,79,83,0,81,79,0,76,0,79,0,84,0,83,81,79,0,79,83,0,86,83,0,81,0,0,78,81,0,0,0,83,0,83,81,0,79,76,0,79,0,76,79,84,0,83,0,81,0,78,0,81,83,84,81,79,0,0,0,79,0,0,0],lead:`square`,leadLen:.8,bass:`triangle`,bassEvery:2,arp:!1,vol:.13,kick:[0,4],snap:[2,6]},hush:{bpm:92,beats:3,chords:[M,Xi,N,P,M,Qi,N,P],melody:[76,0,0,0,0,0,0,0,72,0,0,0,69,0,0,0,72,0,71,0,0,0,0,0,0,0,79,0,0,0,76,0,0,0,0,0,0,0,72,0,69,0,74,0,0,0,0,0],lead:`sine`,leadLen:2.4,bass:`sine`,bassEvery:6,arp:!0,vol:.17},tense:{bpm:126,beats:4,chords:[Zi,Zi,[46,50,53],[45,49,52]],melody:[62,0,62,0,65,0,62,0,68,0,67,0,65,0,0,0,62,0,62,0,65,0,70,0,69,0,0,0,61,0,64,0],lead:`triangle`,leadLen:.9,bass:`square`,bassEvery:1,arp:!1,vol:.15,kick:[0,1,4,5]},dream:{bpm:66,beats:3,chords:[M,[48,52,59],N,M,Xi,Zi,P,M],melody:[79,0,0,0,76,0,83,0,0,0,79,0,81,0,79,0,77,0,76,0,0,0,0,0,84,0,0,0,81,0,77,0,81,0,0,0,79,0,77,0,74,0,76,0,0,0,0,0],lead:`sine`,leadLen:3.4,bass:`sine`,bassEvery:6,arp:!0,vol:.2,pad:!0},library:{bpm:72,beats:4,chords:[Qi,M,[57,60,64],[47,51,54],Qi,P,M,[47,51,54]],melody:[0,0,76,0,79,0,78,0,76,0,0,0,72,0,0,0,0,0,72,0,76,0,74,0,71,0,0,0,0,0,0,0,0,0,76,0,83,0,81,0,79,0,0,0,74,0,0,0,76,0,79,0,78,0,76,0,75,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2,bass:`sine`,bassEvery:8,arp:!1,vol:.2,pad:!0,snap:[0,2,4,6]},lighthouse:{bpm:76,beats:3,chords:[P,Qi,M,ea,P,[47,50,54],M,ea],melody:[79,0,0,0,78,0,76,0,0,0,74,0,72,0,76,0,79,0,78,0,0,0,0,0,83,0,0,0,81,0,78,0,0,0,74,0,76,0,79,0,81,0,78,0,0,0,74,0],lead:`triangle`,leadLen:2.6,bass:`sine`,bassEvery:6,arp:!0,vol:.2},burrow:{bpm:104,beats:4,chords:[[48,51,55],[48,51,55],[53,56,60],[55,59,62]],melody:[60,0,63,0,67,0,66,67,0,0,63,0,60,0,0,0,65,0,68,0,72,0,70,68,67,0,0,0,62,0,59,0],lead:`triangle`,leadLen:.8,bass:`triangle`,bassEvery:2,arp:!1,vol:.26,kick:[0,4]}},la=new Set(`mw dune mug dom seek ffly odd dig qlt cook pairs shelf echo fish ship sig cups twin walk pwalk stk stars sheep hunt case turtle flw`.split(` `)),ua=new Set([`fire`]),da=new Set([`les`]);function fa(e){let t;for(let n of e){if(!n.endsWith(`:on`))continue;let e=n.slice(0,-3);if(!da.has(e)){if(ua.has(e))return`tense`;t=la.has(e)?`hush`:`play`}}return t}var pa=.25,ma=1,ha=`lba-web-music`,ga=class{ctx=null;bus=null;tracks=[];wanted=null;left=new Map;enabled=localStorage.getItem(ha)!==`0`;volume=Number(localStorage.getItem(`lba-web-music-vol`)??1);attach(e,t){this.ctx=e,this.bus=e.createGain(),this.bus.gain.value=this.enabled?this.volume:0,this.bus.connect(t),setInterval(()=>this.tick(),50),this.wanted&&this.start(this.wanted)}play(e){this.wanted=e??null,this.ctx&&this.start(this.wanted)}toggle(){return this.enabled=!this.enabled,localStorage.setItem(ha,this.enabled?`1`:`0`),this.applyGain(),this.enabled}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),localStorage.setItem(`lba-web-music-vol`,String(this.volume)),this.applyGain()}applyGain(){this.ctx&&this.bus&&this.bus.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.1)}get current(){return this.tracks.find(e=>e.stopAt===void 0)?.id??null}start(e){let t=this.ctx,n=t.currentTime,r=this.tracks.find(e=>e.stopAt===void 0);if(r?.id===e)return;r&&(r.gain.gain.cancelScheduledValues(n),r.gain.gain.setValueAtTime(r.gain.gain.value,n),r.gain.gain.linearRampToValueAtTime(0,n+ma),r.stopAt=n+ma+.1,this.left.set(r.id,r.step));let i=e?ca[e]:void 0;if(!e||!i)return;let a=t.createGain();a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i.vol,n+ma),a.connect(this.bus);let o=i.beats*2,s=i.fresh?0:Math.floor((this.left.get(e)??0)/o)*o;this.tracks.push({id:e,theme:i,gain:a,step:s,next:n+.05})}tick(){let e=this.ctx.currentTime;for(let t of this.tracks){let n=60/t.theme.bpm/2;for(t.next<e-.5&&(t.next=e+.05);t.next<e+pa;)(t.stopAt===void 0||t.next<t.stopAt)&&this.playStep(t,t.next,n),t.step++,t.next+=n}this.tracks=this.tracks.filter(t=>t.stopAt!==void 0&&e>t.stopAt?(t.gain.disconnect(),!1):!0)}playStep(e,t,n){let r=e.theme,i=r.beats*2,a=r.chords[Math.floor(e.step/i)%r.chords.length],o=e.step%i;if(o%r.bassEvery===0&&this.note(e.gain,a[0]-12,t,n*r.bassEvery*.95,r.bass,.55),r.arp&&this.note(e.gain,a[[0,1,2,1][o%4]]+12,t,n*1.4,`sine`,.12),r.pad&&o===0)for(let r of a)this.note(e.gain,r,t,n*i*1.05,`sine`,.1,.35);r.kick?.includes(o)&&this.note(e.gain,38,t,.16,`sine`,.8,.005,24),r.snap?.includes(o)&&this.note(e.gain,98,t,.04,`triangle`,.1,.003,86);let s=r.melody[e.step%r.melody.length];s&&this.note(e.gain,s,t,n*r.leadLen,r.lead,.32)}note(e,t,n,r,i,a,o=.02,s){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=i;let d=e=>440*2**((e-69)/12);l.frequency.setValueAtTime(d(t),n),s!==void 0&&l.frequency.exponentialRampToValueAtTime(d(s),n+r),u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(a,n+o),u.gain.exponentialRampToValueAtTime(1e-4,n+r),l.connect(u).connect(e),l.start(n),l.stop(n+r+.05)}},F=(e,t=0)=>new f({color:e,emissive:t}),I={stem:F(5212730),petal:F(0xf5c53b),seed:F(6962718),wood:F(0x9a6a3a),post:F(3817288),bulb:F(0xfff0b0,0xffd27a),pot:F(0xc0663a),ash:F(5592415,1842212),pit:F(1314314),dirt:F(8017460),flame:F(0xff6a1a,0xff4a0a),flame2:F(0xffd040,0xffb020),smoke:F(4868688),red:F(0xc8302a),snowcap:F(0xf4f8fc),trunk:F(9071172),frond:F(4889146),date:F(9058840,2755584)},_a=[0xe8413c,0xf28c28,0xf5d33b,5027914,4165600,4935616,0x9a5bd6].map(e=>F(e));function L(e,t,n,r,i=0,a=0,s=0){let c=new o(new x(e,t,n),r);return c.position.set(i,a,s),c}function va(e,t=.32){let n=new O,r=new o(new b(.02,.02,t,5),I.stem);r.position.y=t/2;let i=new o(new b(.09,.09,.04,8),e);return i.position.y=t,n.add(r,i),n}function ya(e,t=0){let r=new O;if(e===`sunflower`){let e=new o(new b(.035,.04,.9,6),I.stem);e.position.y=.45;let t=L(.22,.03,.09,I.stem,.09,.4,0);t.rotation.z=.4;let n=new O,i=new o(new b(.2,.2,.04,12),I.petal),a=new o(new b(.1,.1,.06,10),I.seed);n.add(i,a),n.position.y=.92,n.rotation.x=Math.PI/2-.35,r.add(e,t,n)}else if(e===`bench`){r.add(L(.9,.06,.32,I.wood,0,.32,0),L(.9,.22,.05,I.wood,0,.5,-.15));for(let e of[-.38,.38])r.add(L(.06,.32,.3,I.wood,e,.16,0))}else if(e===`lamp`)r.add(L(.08,1.3,.08,I.post,0,.65,0),L(.2,.22,.2,I.bulb,0,1.38,0),L(.26,.04,.26,I.post,0,1.5,0));else if(e===`paw`){for(let[e,t]of[[-.13,.1],[.13,-.12]]){let n=new o(new b(.075,.075,.02,10),I.ash);n.scale.set(1,1,1.2),n.position.set(e,.03,t),r.add(n);for(let n of[-1,0,1]){let i=new o(new b(.032,.032,.02,8),I.ash);i.position.set(e+n*.06,.03,t+.11-Math.abs(n)*.02),r.add(i)}}return r}else if(e===`hole`){let e=new o(new b(.36,.36,.02,16),I.pit);e.scale.set(1,1,.8),e.position.y=.03;let t=new o(new T(.4,.1,6,18),I.dirt);t.rotation.x=-Math.PI/2,t.scale.set(1,.8,1),t.position.y=.05,r.add(e,t);for(let e=0;e<4;e++){let t=new o(new S(.08+e%2*.03,6,5),I.dirt);t.position.set(Math.cos(e*1.7+.5)*.62,.05,Math.sin(e*1.7+.5)*.55),r.add(t)}return r}else if(e===`plug`){let e=new o(new S(.42,10,6,0,Math.PI*2,0,Math.PI/2),I.dirt);e.scale.set(1,.55,.9),r.add(e)}else if(e===`molehill`){let e=new o(new S(.34,10,6,0,Math.PI*2,0,Math.PI/2),I.dirt);e.scale.set(1,.7,1),r.add(e);for(let e=0;e<5;e++){let t=new o(new S(.06+e%2*.02,6,5),I.dirt);t.position.set(Math.cos(e*1.3)*.45,.03,Math.sin(e*1.3)*.42),r.add(t)}}else if(e===`mailbox`){r.add(L(.1,.5,.1,I.post,0,.25,0));let e=new o(new b(.22,.22,.5,12),I.red);e.position.y=.75,r.add(e);let t=new o(new S(.22,12,6,0,Math.PI*2,0,Math.PI/2),I.red);t.position.y=1,r.add(t);let n=new o(new S(.2,10,5,0,Math.PI*2,0,Math.PI/2),I.snowcap);n.scale.set(1,.45,1),n.position.y=1.12,r.add(n),r.add(L(.2,.04,.05,I.post,0,.86,.21))}else if(e===`snowhead`){let e=F(0xf6f9fd),n=new o(new a(.3,1),e);n.position.y=1.18,r.add(n);let i=F(1710622);for(let e of[-1,1])r.add(L(.06,.06,.04,i,e*.1,1.24,.27));let s=new o(new C(.05,.24,6),F(0xf07a20));s.rotation.x=Math.PI/2,s.position.set(0,1.16,.38),r.add(s);let c=new o(new T(.26,.06,6,14),F(t%2?4165600:0xe8413c));c.rotation.x=Math.PI/2,c.position.y=.95,r.add(c),r.add(L(.36,.04,.36,i,0,1.46,0),L(.24,.22,.24,i,0,1.58,0))}else if(e===`books`){let e=[0xe8413c,0xf28c28,0xf5d33b,5027914,4165600,4935616,0x9a5bd6][t%7],n=F(e,new w(e).multiplyScalar(.35).getHex());for(let e=0;e<4;e++)r.add(L(.12,.42+e%2*.08,.32,n,-.3+e*.14,.22+e%2*.04,0));let i=L(.12,.44,.32,n,.32,.2,0);i.rotation.z=-.35,r.add(i)}else if(e===`photo`){let e=L(.66,.56,.06,I.petal,0,.36,0),t=L(.54,.44,.07,F(0x9ad0f0),0,.36,.005),n=new o(new S(.14,12,10),F(0xc88a4a));n.scale.z=.3,n.position.set(0,.33,.04);let i=new o(new S(.05,8,6),F(0xd8f040));i.position.set(0,.26,.09);for(let e of[-1,1]){let t=L(.07,.15,.03,I.seed,e*.14,.35,.045);t.rotation.z=e*.25,r.add(t)}r.add(e,t,n,i),r.rotation.x=-.12}else if(e===`bowl`){for(let[e,t,n]of[[-.24,0xe8413c,9067056],[.28,4165600,0xb8e4ff]]){let i=new o(new b(.2,.25,.15,16),F(t));i.position.set(e,.075,0);let a=new o(new b(.16,.16,.02,16),F(n));a.position.set(e,.15,0),r.add(i,a)}r.add(L(.3,.07,.07,I.snowcap,.02,.04,.38));for(let[e,t]of[[-.14,.34],[-.14,.42],[.18,.34],[.18,.42]]){let n=new o(new S(.055,8,6),I.snowcap);n.position.set(e,.05,t),r.add(n)}}else if(e===`mobile`){for(let e=0;e<7;e++){let t=e/7*Math.PI*2,i=1.9+e%3*.28,a=.25+e%2*.35,s=[0xe8413c,0xf28c28,0xf5d33b,5027914,4165600,4935616,0x9a5bd6][e],c=new o(new n(.13),F(s,new w(s).multiplyScalar(.5).getHex()));c.scale.z=.4,c.position.set(Math.cos(t)*a,i,Math.sin(t)*a),r.add(c,L(.012,3-i,.012,I.snowcap,c.position.x,(3+i)/2,c.position.z))}return r}else if(e===`leash`){let e=new o(new T(.2,.03,8,24),I.red);e.rotation.x=Math.PI/2-.15,e.position.set(0,.05,0);let t=new o(new T(.26,.03,8,24),I.red);t.rotation.x=Math.PI/2+.1,t.position.set(.05,.07,.04);let n=new o(new S(.13,12,10),F(0xd8f040));n.position.set(.5,.13,.1),r.add(e,t,L(.16,.03,.07,I.seed,-.24,.05,0),n)}else if(e===`fire`){for(let[e,t,n,i]of[[0,0,.75,I.flame],[.16,.1,.5,I.flame2],[-.15,.08,.55,I.flame2],[.05,-.16,.45,I.flame],[-.08,-.1,.35,I.flame2]]){let a=new o(new C(.13,n,7),i);a.position.set(e,n/2,t),r.add(a)}for(let e=0;e<3;e++){let t=new o(new S(.22+e*.08,8,6),I.smoke);t.position.set(Math.sin(e*2.3)*.15,.95+e*.4,Math.cos(e*2.3)*.12),r.add(t)}return r}else if(e===`palm`){let e=0;for(let t=0;t<7;t++){let n=new o(new b(.11-t*.006,.13-t*.006,.42,7),I.trunk);e=Math.sin(t*.25)*.25,n.position.set(e,.21+t*.4,0),n.rotation.z=-.08,r.add(n)}for(let t=0;t<7;t++){let n=new O,i=L(1.3,.04,.3,I.frond,.62,0,0);i.rotation.z=-.35,n.add(i),n.position.set(e,2.9,0),n.rotation.y=t/7*Math.PI*2,r.add(n)}for(let t=0;t<4;t++){let n=new o(new S(.1,6,5),I.date);n.scale.y=1.4,n.position.set(e+Math.cos(t*1.6)*.18,2.6999999999999997,Math.sin(t*1.6)*.18),r.add(n)}}else if(e===`stairs`){r.add(L(.92,.02,.92,I.pit,0,.015,0));for(let e=0;e<4;e++)r.add(L(.8,.03,.16,F(9077368-e*1710616),0,.03,-.33+e*.21));for(let e of[-1,1])r.add(L(.08,.08,1,I.post,e*.48,.04,0));let e=L(.92,.06,.9,I.wood,0,.42,-.6);e.rotation.x=1.15,r.add(e)}else if(e===`pot`){let e=new o(new b(.18,.13,.26,10),I.pot);e.position.y=.13,r.add(e);for(let e=0;e<3;e++){let n=va(_a[(t+e*2)%_a.length],.28+e*.05);n.position.set(Math.cos(e*2.1)*.07,.2,Math.sin(e*2.1)*.07),r.add(n)}}else{let e=va(_a[t%_a.length]);e.scale.setScalar(1.6),r.add(e)}return r.traverse(e=>e.castShadow=!0),r}var ba=.34,xa=3,Sa=class{group=new O;mat=new f({color:9408920,transparent:!0,opacity:ba,depthWrite:!1,flatShading:!0});puffs=[];t=0;amount=1;constructor(e,t){let n=new a(.9,1),r=e*131+t*17,i=()=>(r=r*16807%0x7fffffff,r/0x7fffffff),s=1.1,c=[];for(let n=s;n<=e-s;n+=1.3)c.push([n,s],[n,t-s]);for(let n=2.4000000000000004;n<t-s;n+=1.3)c.push([s,n],[e-s,n]);for(let[e,t]of c){let r=new o(n,this.mat),a=.7+i()*.6;r.scale.set(a*1.4,a*.45,a*1.4);let s=new D(e+(i()-.5)*.6,.25+i()*.5,t+(i()-.5)*.6);r.position.copy(s),r.renderOrder=3,this.group.add(r),this.puffs.push({mesh:r,base:s,phase:i()*Math.PI*2})}this.group.name=`ash-fog`}snap(e){this.amount=+!e,this.apply()}update(e,t){this.t+=e;let n=+!t;if(this.amount!==n&&(this.amount=n<this.amount?Math.max(0,this.amount-e/xa):Math.min(1,this.amount+e/xa)),this.apply(),!this.group.visible)return;let r=(1-this.amount)*1.5;for(let e of this.puffs)e.mesh.position.set(e.base.x+Math.sin(this.t*.35+e.phase)*.2,e.base.y+Math.sin(this.t*.8+e.phase)*.08+r,e.base.z+Math.cos(this.t*.3+e.phase)*.2)}apply(){this.mat.opacity=ba*this.amount,this.group.visible=this.amount>.001}};function Ca(e,t,n,r,i=3e3){let a=e.width,o=e.depth,s=Math.floor(t.x),c=Math.floor(t.z),l=Math.floor(n.x),u=Math.floor(n.z),d=(e,t)=>e>=0&&t>=0&&e<a&&t<o,f=(t,n)=>d(t,n)&&e.topAt(t+.5,n+.5)<=r;if(!d(s,c)||!f(l,u))return null;if(s===l&&c===u)return[];let p=(e,t)=>t*a+e,m=new Map,h=new Map,g=new Set,_=(e,t)=>{let n=Math.abs(e-l),r=Math.abs(t-u);return Math.max(n,r)+(Math.SQRT2-1)*Math.min(n,r)},v=[{k:p(s,c),f:_(s,c)}];m.set(p(s,c),0);let ee=0;for(;v.length&&ee<i;){let e=0;for(let t=1;t<v.length;t++)v[t].f<v[e].f&&(e=t);let{k:t}=v.splice(e,1)[0];if(g.has(t))continue;g.add(t),ee++;let n=t%a,r=Math.floor(t/a);if(n===l&&r===u)return wa(h,t,p(s,c),a);for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){if(!i&&!e)continue;let a=n+i,o=r+e;if(!f(a,o)||i&&e&&!(f(n+i,r)&&f(n,r+e)))continue;let s=p(a,o);if(g.has(s))continue;let c=m.get(t)+(i&&e?Math.SQRT2:1);c<(m.get(s)??1/0)&&(m.set(s,c),h.set(s,t),v.push({k:s,f:c+_(a,o)}))}}return null}function wa(e,t,n,r){let i=[];for(let a=t;a!==n;a=e.get(a))i.push([a%r+.5,Math.floor(a/r)+.5]);return i.reverse()}function Ta(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n),s=Math.ceil(o/.25);for(let o=1;o<s;o++){let c=o/s;if(e.topAt(t+(r-t)*c,n+(i-n)*c)>a)return!1}return!0}var Ea=5,Da=2.2,Oa=1.4,ka=Math.cos(55*Math.PI/180),Aa=.8;function ja(e,t,n){let r=[0,0,0];for(let t=0;t<=16;t++){let n=-e+2*e*t/16;r.push(Math.sin(n),0,Math.cos(n))}let i=[];for(let e=1;e<=16;e++)i.push(0,e,e+1);let a=new Ee;a.setAttribute(`position`,new ee(r,3)),a.setIndex(i);let s=new o(a,new l({color:t,transparent:!0,opacity:n,depthWrite:!1,side:2}));return s.renderOrder=1,s}var Ma=7.5,Na=1.3,Pa=2.3,Fa=.85,Ia=1.1,La=.35,Ra=1.3,za=3,Ba=1,Va=.25,Ha=je+.05,Ua={min:2.2,max:5,windup:.45,time:.6,speed:6.5,tired:1.2,cool:4},Wa={min:1.4,max:6,windup:.7,time:1.9,speed:5.4,dizzy:2.8,tired:.9,cool:2.4},Ga={high:2.6,speed:3.4,wait:1.3,aim:.9,lock:.45,drop:.2,stuck:2,rise:.6,hit:.7,sight:6},Ka={r:2,flee:1.5};function qa(){let e=new O,t=new k({color:8158856,roughness:.8}),n=new k({color:3947846,roughness:.8}),r=new o(new S(.38,18,12),t);r.castShadow=!0,e.add(r);let i=new C(.07,.24,6),a=new D(0,1,0);for(let t=0;t<34;t++){let r=1-2*(t+.5)/34,s=Math.sqrt(1-r*r),c=new D(Math.cos(t*2.39996)*s,r,Math.sin(t*2.39996)*s),l=new o(i,n);l.position.copy(c).multiplyScalar(.45),l.quaternion.setFromUnitVectors(a,c),e.add(l)}return e.position.y=.45,e.visible=!1,e}var Ja=class{def;object=new O;position=new D;heading=0;hp;state=`patrol`;character=null;placeholder;alertMark;cone=null;showCone=!0;wp=0;timer=0;cooldown=0;swing=-1;flash=0;knock=new ce;detour=1;detourTime=0;path=[];pathKey=``;repath=0;lastSeen=new ce;lost=0;investigating=!1;markMat;deadT=0;phase=`fall`;restored=null;loadRestored=null;onHitPlayer=()=>{};onDefeated=()=>{};onAlert=()=>{};onSwing=()=>{};onCharge=()=>{};onSpot=()=>{};spotCool=0;chargePhase=`none`;chargeT=0;chargeCool=0;chargeDir=0;chargeHit=!1;lift=0;divePhase=`none`;diveT=0;mark=new D;shade=null;rollPhase=`none`;rollT=0;rollCool=0;rollHit=!1;ball=null;fleeT=0;onMove=()=>{};onBlock=()=>{};onBump=()=>{};get pace(){return(this.def.speed??1)*Ze.now.foe}get airborne(){return this.alive&&this.lift>.8}asleep=!1;onStir=()=>{};get dizzy(){return this.rollPhase===`dizzy`}onRestored=()=>{};onThanks=()=>{};constructor(e){this.def=e,this.position.set(e.at[0],0,e.at[1]),this.hp=e.hp??3,this.placeholder=new o(new de(.25,.6,4,8),new f({color:0x9a2a2a})),this.placeholder.position.y=.55,this.object.add(this.placeholder);let t=new l({color:0xff3b30});this.markMat=t;let n=new o(new x(.08,.24,.08),t),r=new o(new x(.08,.08,.08),t);if(n.position.y=.2,r.position.y=0,this.alertMark=new O().add(n,r),this.alertMark.position.y=1.5,this.alertMark.visible=!1,this.object.add(this.alertMark),e.sentry){let e=Math.acos(ka),t=ja(e,0xfff2b0,.13),n=ja(e,0xffd060,.22),r=new O().add(t,n);r.position.y=.04,this.cone={group:r,outer:t,inner:n},this.object.add(r)}e.roll&&this.object.add(this.ball=qa()),e.dive&&(this.lift=Ga.high,this.divePhase=`fly`,this.shade=new o(new E(1,28).rotateX(-Math.PI/2),new l({color:2103334,transparent:!0,opacity:.5,depthWrite:!1})),this.shade.renderOrder=1,this.shade.visible=!1),this.sync()}get alive(){return this.state!==`dead`}get gone(){return this.state===`dead`&&this.phase===`done`}setCharacter(e){this.object.remove(this.placeholder),this.object.add(e.root),this.character=e}reset(){this.alive&&(this.position.set(this.def.at[0],this.position.y,this.def.at[1]),this.hp=this.def.hp??3,this.state=`patrol`,this.wp=0,this.swing=-1,this.knock.set(0,0),this.path=[],this.lost=0,this.investigating=!1,this.chargePhase=`none`,this.calm(),this.alertMark.visible=!1,this.sync())}vanish(){this.calm(!0),this.state=`dead`,this.phase=`done`,this.alertMark.visible=!1,this.object.removeFromParent()}calm(e=!1){this.fleeT=0,this.roll(`none`),this.def.dive&&(this.divePhase=`fly`,this.diveT=Ga.wait,this.lift=e?0:Ga.high,this.shade.visible=!1,e&&this.shade.removeFromParent())}onHurt=()=>{};hurt(e,t,n=.45,r=!1){if(!this.alive||this.def.sentry)return;if(!r){if(this.asleep)return this.onStir();if(this.airborne)return;if(this.rollPhase===`windup`||this.rollPhase===`run`)return this.onBlock();this.dizzy&&(e*=2),e+=Ze.now.hit}this.hp-=e,this.flash=.25,r||this.onHurt(this,t,this.hp<=0);let i=this.position.x-t.x,a=this.position.z-t.z,o=Math.hypot(i,a)||1;this.knock.set(i/o*5,a/o*5),this.swing=-1,this.chargePhase=`none`,this.hp<=0&&this.calm(!0),this.hp<=0?(this.state=`dead`,this.alertMark.visible=!1,this.character?.die(),this.deadT=0,this.phase=`fall`,this.loadRestored?.().then(e=>this.restored=e).catch(()=>this.phase=this.phase===`fall`?`sink`:this.phase),this.onDefeated(this)):(this.state=`stagger`,this.timer=this.dizzy||this.divePhase===`stuck`?.25:n,this.def.flank&&n>=.8&&(this.fleeT=n+Ka.flee),this.character?.emote(`No`,!0))}updateCharge(e,t,n,r,i,a){if(this.chargePhase===`none`&&(this.chargePhase=`windup`,this.chargeT=Ua.windup,this.chargeHit=!1,this.onCharge(),this.character?.emote(`No`,!0)),this.chargeT-=e,this.chargePhase===`windup`)return this.heading=en(this.heading,Math.atan2(n,r),10*e),this.chargeDir=this.heading,this.chargeT<=0&&(this.chargePhase=`run`,this.chargeT=Ua.time),0;if(this.chargePhase===`run`){let n=Ua.speed*this.pace,r=this.position.clone();this.move(Math.sin(this.chargeDir)*n*e,Math.cos(this.chargeDir)*n*e,a);let o=this.position.distanceTo(r)<n*e*.3;return!this.chargeHit&&t<Ia&&!i.hidden&&(this.chargeHit=!0,this.onHitPlayer(this.position)),(this.chargeT<=0||o||this.chargeHit)&&(this.chargePhase=`tired`,this.chargeT=Ua.tired),n}return this.chargeT<=0&&(this.chargePhase=`none`,this.chargeCool=Ua.cool),0}roll(e,t=0){this.rollPhase=e,this.rollT=t;let n=e===`windup`||e===`run`;this.ball&&(this.ball.visible=n,this.character&&(this.character.root.visible=!n))}updateRoll(e,t,n,r,i,a){if(this.rollPhase===`none`&&(this.roll(`windup`,Wa.windup),this.rollHit=!1,this.onMove(`roll`)),this.rollT-=e,this.rollPhase===`windup`)return this.heading=en(this.heading,Math.atan2(n,r),12*e),this.chargeDir=this.heading,this.ball.rotation.x-=e*9,this.rollT<=0&&this.roll(`run`,Wa.time),0;if(this.rollPhase===`run`){let n=Wa.speed*this.pace;this.ball.rotation.x+=e*14;let r=this.position.clone();this.move(Math.sin(this.chargeDir)*n*e,Math.cos(this.chargeDir)*n*e,a);let o=this.position.distanceTo(r)<n*e*.5;return!this.rollHit&&t<.8&&!i.hidden&&(this.rollHit=!0,this.onHitPlayer(this.position)),o?(this.roll(`dizzy`,Wa.dizzy),this.knock.set(-Math.sin(this.chargeDir)*3,-Math.cos(this.chargeDir)*3),this.onBump()):(this.rollT<=0||this.rollHit)&&this.roll(`tired`,Wa.tired),0}return this.rollPhase===`dizzy`&&(this.heading+=e*3.2),this.rollT<=0&&(this.roll(`none`),this.rollCool=Wa.cool),0}updateDive(e,t,n,r){let i=t.x-this.position.x,a=t.z-this.position.z,o=Math.hypot(i,a),s=!n.hidden&&o<(n.sneaking?Da:Ga.sight)*n.range,c=(t,n,r)=>{let i=t-this.position.x,a=n-this.position.z;if(Math.hypot(i,a)<r)return!0;this.heading=en(this.heading,Math.atan2(i,a),5*e);let o=Ga.speed*this.pace*(this.state===`chase`?1:.5);return this.position.x+=Math.sin(this.heading)*o*e,this.position.z+=Math.cos(this.heading)*o*e,!1};switch(this.diveT-=e,this.divePhase){case`fly`:if(this.lift=Math.min(Ga.high,this.lift+e*4),s)this.state!==`chase`&&(this.state=`chase`,this.diveT=Ga.wait,this.onAlert()),this.lost=0,c(t.x,t.z,2.2),this.diveT<=0&&(this.divePhase=`aim`,this.diveT=Ga.aim,this.mark.copy(t),this.object.parent?.add(this.shade),this.onMove(`dive`));else if(this.state===`chase`)(this.lost+=e)>1.5&&(this.state=`patrol`);else{let e=this.def.track??[this.def.at];c(e[this.wp][0],e[this.wp][1],.5)&&(this.wp=(this.wp+1)%e.length)}break;case`aim`:this.mark.lerp(t,Math.min(1,e*7)),c(this.mark.x,this.mark.z,.4),this.diveT<=0&&(this.divePhase=`lock`,this.diveT=Ga.lock);break;case`lock`:this.diveT<=0&&(this.divePhase=`drop`,this.diveT=Ga.drop,this.onSwing());break;case`drop`:{let i=Math.min(1,e/Math.max(e,this.diveT+e));if(this.position.x+=(this.mark.x-this.position.x)*i,this.position.z+=(this.mark.z-this.position.z)*i,this.lift*=1-i,this.diveT<=0){this.position.set(this.mark.x,this.mark.y,this.mark.z);let e=r.topAt(this.mark.x,this.mark.z);Number.isFinite(e)&&(this.position.y=e),this.lift=0,this.divePhase=`stuck`,this.diveT=Ga.stuck,this.shade.visible=!1,this.onBump(),Math.hypot(t.x-this.mark.x,t.z-this.mark.z)<Ga.hit&&!n.hidden&&this.onHitPlayer(this.position)}break}case`stuck`:this.applyKnock(e,r),this.diveT<=0&&(this.divePhase=`rise`,this.diveT=Ga.rise);break;case`rise`:this.lift=Ga.high*Math.min(1,1-this.diveT/Ga.rise),this.diveT<=0&&(this.divePhase=`fly`,this.diveT=Ga.wait)}let l=this.shade;l.visible=this.divePhase===`aim`||this.divePhase===`lock`||this.divePhase===`drop`,l.visible&&(l.position.copy(this.mark),l.position.y+=.05,l.scale.setScalar(this.divePhase===`aim`?.25+.45*(1-this.diveT/Ga.aim):Ga.hit),l.material.color.setHex(this.divePhase===`aim`?2103334:0xb02a3a))}flankPoint(e,t,n,r){let i=(n.pack??[]).find(n=>n!==this&&n.alive&&n.def.flank&&n.state===`chase`&&n.fleeT<=0&&Math.hypot(n.position.x-e.x,n.position.z-e.z)<Math.min(t,4));if(!i)return null;let a=Math.atan2(e.x-i.position.x,e.z-i.position.z),o=Math.atan2(this.position.x-e.x,this.position.z-e.z),s=Math.atan2(Math.sin(a-o),Math.cos(a-o));if(Math.abs(s)<.6)return null;let c=o+Math.sign(s)*Math.min(Math.abs(s),.9),l=[e.x+Math.sin(c)*Ka.r,e.z+Math.cos(c)*Ka.r];return this.standable(l[0],l[1],r)?l:null}update(e,t,n,r){if(this.flash=Math.max(0,this.flash-e),this.character?.glow(0xff4040,this.flash>0?.9:0),this.state===`dead`){this.updateRestore(e,t,r);return}if(n.frozen){this.character?.update(e,Za());return}if(this.cooldown=Math.max(0,this.cooldown-e),this.asleep){this.alertMark.visible=!1,this.character?.update(e,{...Za(),crouch:2}),this.sync();return}if(this.chargeCool=Math.max(0,this.chargeCool-e),this.rollCool=Math.max(0,this.rollCool-e),this.fleeT=Math.max(0,this.fleeT-e),this.def.dive){this.state===`stagger`&&(this.state=`chase`),this.updateDive(e,t,n,r),this.alertMark.visible=this.state===`chase`,this.alertMark.rotation.y+=e*4,this.character?.update(e,{...Za(),onGround:this.lift<.3}),this.sync();return}let i=t.x-this.position.x,a=t.z-this.position.z,o=Math.hypot(i,a),s=!n.hidden&&o<(n.sneaking?n.silent?Oa:Da:Ea)*n.range&&Math.abs(t.y-this.position.y)<1.5&&(!this.def.sentry||o<Aa||(i*Math.sin(this.heading)+a*Math.cos(this.heading))/(o||1)>ka)&&Ta(r,this.position.x,this.position.z,t.x,t.z,this.position.y+Ba),c=0;if(!s&&this.state!==`stagger`&&!this.def.sentry){for(let e of n.noises)if(!(Math.hypot(e.x-this.position.x,e.z-this.position.z)>e.r)){this.state===`patrol`&&(this.state=`chase`,this.onAlert()),this.investigating=!0,this.lastSeen.set(e.x,e.z),this.lost=-2,this.path=[];break}}if(this.state===`stagger`)this.timer-=e,this.timer<=0&&(this.state=`chase`);else if(this.state===`patrol`&&this.def.sentry){if(this.spotCool=Math.max(0,this.spotCool-e),s?(this.heading=en(this.heading,Math.atan2(i,a),8*e),this.spotCool===0&&(this.spotCool=2,this.onAlert(),this.onSpot(this))):c=this.walkTrack(e,r),this.alertMark.visible=this.spotCool>1.2,this.cone){let e=Ea*n.range;this.cone.group.visible=this.showCone,this.cone.outer.scale.setScalar(e),this.cone.inner.scale.setScalar((n.silent?Oa:Da)*n.range),this.cone.outer.material.color.setHex(this.spotCool>1?0xff6050:0xfff2b0)}}else if(this.state===`patrol`)s?(this.state=`chase`,this.onAlert(),this.investigating=!1,this.lost=0,this.lastSeen.set(t.x,t.z)):c=this.walkTrack(e,r);else if(this.state===`chase`){s?(this.lost=0,this.investigating=!1,this.lastSeen.set(t.x,t.z)):this.lost+=e;let l=!this.investigating&&(n.hidden||o>Ma);if(this.rollPhase!==`none`||this.def.roll&&s&&this.rollCool===0&&o>Wa.min&&o<Wa.max)c=this.updateRoll(e,o,i,a,n,r);else if(this.fleeT>0)c=Pa*this.pace,this.heading=en(this.heading,this.steer(Math.atan2(-i,-a),c*e,r),10*e),this.move(Math.sin(this.heading)*c*e,Math.cos(this.heading)*c*e,r);else if(l||this.lost>za)this.chargePhase=`none`,this.investigating=!1,this.state=`patrol`,this.path=[];else if(this.chargePhase!==`none`||this.def.charge&&s&&this.chargeCool===0&&o>Ua.min&&o<Ua.max)c=this.updateCharge(e,o,i,a,n,r);else if(s&&o<=Fa)this.heading=en(this.heading,Math.atan2(i,a),8*e),this.cooldown===0&&this.swing<0&&(this.character?.emote(`Punch`,!0),this.onSwing(),this.swing=La,this.cooldown=Ra);else{let i=this.def.flank&&s?this.flankPoint(t,o,n,r):null;i&&this.onMove(`flank`);let a=i?i[0]:this.lastSeen.x,l=i?i[1]:this.lastSeen.y;if(!s&&Math.hypot(a-this.position.x,l-this.position.z)<.3)this.heading+=e*2.5;else{c=Pa*this.pace;let t=this.nextPoint(a,l,e,r),n=t?Math.atan2(t[0]-this.position.x,t[1]-this.position.z):this.steer(Math.atan2(a-this.position.x,l-this.position.z),c*e,r);this.heading=en(this.heading,n,8*e),this.move(Math.sin(this.heading)*c*e,Math.cos(this.heading)*c*e,r)}}}this.swing>=0&&(this.swing-=e,this.swing<0&&o<Ia&&!n.hidden&&this.onHitPlayer(this.position)),this.applyKnock(e,r),this.def.sentry||(this.alertMark.visible=this.state===`chase`),this.markMat.color.setHex(this.investigating?0xffd23f:0xff3b30),this.alertMark.rotation.y+=e*4,this.character?.update(e,{...Za(),speed:c,running:this.state===`chase`&&c>0}),this.sync()}walkTrack(e,t){let n=this.def.track;if(!n||n.length<2)return 0;let[r,i]=n[this.wp],a=r-this.position.x,o=i-this.position.z;if(Math.hypot(a,o)<.1)return this.wp=(this.wp+1)%n.length,0;let[s,c]=this.nextPoint(r,i,e,t)??[r,i],l=s-this.position.x,u=c-this.position.z,d=Math.hypot(l,u)||1,f=Math.atan2(l,u);if(this.heading=en(this.heading,f,5*e),Math.cos(this.heading-f)<.7)return 0;let p=Na*this.pace,m=Math.min(d,p*e);return this.move(l/d*m,u/d*m,t),p}nextPoint(e,t,n,r){if(this.clearLine(e,t,r))return this.path=[],[e,t];this.repath-=n;let i=`${Math.floor(e)},${Math.floor(t)}`;(this.repath<=0||i!==this.pathKey)&&(this.path=Ca(r,this.position,{x:e,z:t},this.position.y+Ha)??[],this.pathKey=i,this.repath=.5);let a=this.position;for(;this.path.length&&Math.hypot(this.path[0][0]-a.x,this.path[0][1]-a.z)<.35;)this.path.shift();for(;this.path.length>1&&this.clearLine(this.path[1][0],this.path[1][1],r);)this.path.shift();return this.path[0]??null}clearLine(e,t,n){let r=e-this.position.x,i=t-this.position.z,a=Math.ceil(Math.hypot(r,i)/.2);for(let e=1;e<=a;e++)if(!this.standable(this.position.x+r*e/a,this.position.z+i*e/a,n))return!1;return!0}steer(e,t,n){this.detourTime=Math.max(0,this.detourTime-t/Pa);let r=Math.max(t,.3),i=e=>this.canMove(Math.sin(e)*r,Math.cos(e)*r,n);if(this.detourTime===0&&i(e))return e;for(let t of[.8,1.6,2.4])for(let n of[this.detour,-this.detour]){let r=e+n*t;if(i(r))return(n!==this.detour||this.detourTime===0)&&(this.detourTime=.6),this.detour=n,r}return e}canMove(e,t,n){return this.standable(this.position.x+e,this.position.z+t,n)}standable(e,t,n){return[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].every(([r,i])=>n.topAt(e+r*Va,t+i*Va)<=this.position.y+Ha)}applyKnock(e,t){this.knock.lengthSq()<.01||(this.move(this.knock.x*e,this.knock.y*e,t),this.knock.multiplyScalar(Math.exp(-e*8)),this.sync())}move(e,t,n){let r=(e,t)=>this.standable(e,t,n);r(this.position.x+e,this.position.z)&&(this.position.x+=e),r(this.position.x,this.position.z+t)&&(this.position.z+=t);let i=n.topAt(this.position.x,this.position.z);Number.isFinite(i)&&(this.position.y=i)}updateRestore(e,t,n){this.deadT+=e;let r=this.deadT,i=0;switch(this.phase){case`fall`:this.applyKnock(e,n),r>=Ya.fall&&this.restored?(this.character&&this.object.remove(this.character.root),this.character=this.restored,this.object.add(this.character.root),this.character.emote(`StandUp`,!0),this.phase=`stand`,this.deadT=0,this.onRestored(this)):r>=Ya.fall+Ya.wait&&(this.phase=`sink`,this.deadT=0);break;case`stand`:r>=Ya.stand&&(this.heading=Math.atan2(t.x-this.position.x,t.z-this.position.z),this.character?.emote(`Wave`,!0),this.phase=`thank`,this.deadT=0,this.onThanks(this));break;case`thank`:r>=Ya.thank&&(this.heading=Math.atan2(this.position.x-t.x,this.position.z-t.z),this.phase=`leave`,this.deadT=0);break;case`leave`:{i=Xa,this.move(Math.sin(this.heading)*i*e,Math.cos(this.heading)*i*e,n);let t=Ya.leave-r;this.character?.fade(Math.min(1,Math.max(0,t/Ya.fadeTail))),t<=0&&(this.phase=`done`);break}case`sink`:this.object.position.y=this.position.y-r*1.5,this.character?.update(e,Za()),r>=.6&&(this.phase=`done`);return}this.character?.update(e,{...Za(),speed:i}),this.sync()}sync(){this.object.position.copy(this.position),this.object.position.y+=this.lift,this.object.rotation.y=this.heading}},Ya={fall:1.2,wait:2,stand:1.6,thank:1.6,leave:2.4,fadeTail:.9},Xa=1.1,Za=()=>({speed:0,running:!1,onGround:!0,jumped:!1,crouch:0}),Qa=class{object=new O;hull=new O;t=Math.random()*6;constructor(){let e=new f({color:9067058,flatShading:!0}),t=new f({color:5913116,flatShading:!0}),n=new o(new x(.95,.32,1.9),e);n.position.y=.06;let r=new o(new C(.67,.7,4),e);r.rotation.set(Math.PI/2,Math.PI/4,0),r.scale.set(1,1,.48),r.position.set(0,.06,1.3);let i=new o(new x(1,.06,1.95),t);i.position.y=.24;let a=new o(new b(.04,.04,1.7),t);a.position.set(0,1.05,.35);let s=new oe;s.moveTo(0,0),s.lineTo(0,1.3),s.lineTo(-.9,0),s.closePath();let c=new o(new _(s),new f({color:0xf4efe2,side:2}));c.rotation.y=Math.PI/2,c.position.set(0,.35,.3),this.hull.add(n,r,i,a,c),this.hull.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.object.add(this.hull)}update(e){this.t+=e,this.hull.position.y=Ie+Math.sin(this.t*2)*.04,this.hull.rotation.z=Math.sin(this.t*1.3)*.04,this.hull.rotation.x=Math.sin(this.t*1.7)*.025}seat(e=new D){return e.set(this.object.position.x,Ie+.2,this.object.position.z)}},$a=new g,eo=class{parts=[];add(e,t,n=[0,0,0],r=[0,0,0],i=[1,1,1]){let a=e.index?e.toNonIndexed():e;for(let e of Object.keys(a.attributes))e!==`position`&&a.deleteAttribute(e);a.applyMatrix4($a.compose(new D(...n),new d().setFromEuler(new Oe(...r)),new D(...i)));let o=a.attributes.position.count,s=new w(t),c=new Float32Array(o*3);for(let e=0;e<o;e+=3){let t=.94+.12*Math.abs(Math.sin(e*12.9898+o));for(let n=0;n<3;n++)c.set([s.r*t,s.g*t,s.b*t],(e+n)*3)}return a.setAttribute(`color`,new he(c,3)),this.parts.push(a),this}box(e,t,n,r,i,a,o,s){return this.add(new x(e,t,n),r,[i,a,o],s)}slab(e,t,n,r,i=0,a=0,o=0,s=1){return this.box(e,.2,t,n,i,o-.1,a),this.box(e-.06,s,t-.06,r,i,o-.2-s/2,a)}mesh(e=0){let t=fe(this.parts);t.computeVertexNormals();for(let e of this.parts)e.dispose();return new o(t,new f({vertexColors:!0,flatShading:!0,emissive:e}))}},R=(e,t,n,r=8)=>new b(e,t,n,r),to=(e,t=1)=>new a(e,t);function no(){let e=new O,t=new eo().slab(5,5,6989903,8018490);t.add(R(.42,.75,2.6,9),8016434,[0,1.3,0]);for(let e of[.4,2.1,3.6,5.2])t.add(R(.1,.3,1.1,6),7227434,[Math.cos(e)*.75,.2,Math.sin(e)*.75],[Math.sin(e)*1.1,0,-Math.cos(e)*1.1]);for(let[e,n]of[[.3,1.9],[2.4,1.7],[4.4,1.6]])t.add(R(.14,.28,n,6),8016434,[Math.cos(e)*.7,2.9,Math.sin(e)*.7],[Math.sin(e)*.8,0,-Math.cos(e)*.8]);for(let[e,n,r,i,a]of[[0,4.6,0,1.75,6265928],[1.5,3.9,.3,1.3,7319124],[-1.4,3.8,.7,1.25,5672770],[.1,3.7,1.5,1.2,7648346],[.2,4,-1.4,1.2,5211709]])t.add(to(i),a,[e,n,r],[e,n,r],[1,.78,1]);for(let[e,n]of[[1.7,1.8],[-1.9,1.5],[2,-.6]])t.add(to(.16,0),0xe8dcb0,[e,.12,n]);e.add(t.mesh());let n=new O,r=new eo().box(.04,2,.04,0xc8b088,0,-1,-.32).box(.04,2,.04,0xc8b088,0,-1,.32).box(.3,.07,.85,0x9a6a3a,0,-2.02,0);return n.add(r.mesh()),n.position.set(1.75,2.85,1),e.add(n),{root:e,move:e=>n.rotation.z=Math.sin(e*1.3)*.16}}function ro(){let e=new O;e.add(new eo().slab(8.4,4.6,3833752,2908278).mesh());let t=new O,n=new eo;n.box(4.6,.75,1.5,9067060,0,.35,0).box(4.9,.14,1.66,0xc89a5a,0,.78,0),n.add(new C(.78,1.3,4),9067060,[2.85,.42,0],[0,Math.PI/4,-Math.PI/2],[.55,1,1]),n.box(1.1,.7,1.4,0x9a6a3e,-1.75,1.2,0).box(1.25,.1,1.55,0xc89a5a,-1.75,1.6,0),n.box(1.5,.07,.07,0xc89a5a,3.4,1.1,0,[0,0,.35]);for(let[e,t]of[[-1.2,3.8],[.9,4.8]])n.add(R(.07,.1,t,6),7227434,[e,.8+t/2,0]).box(.06,.06,2,7227434,e,.6+t*.95,0).box(.06,.06,2.4,7227434,e,t*.42,0);for(let e of[-.5,0,.5])n.box(.06,.2,.2,0xf4e6c0,-2.32,1.25,e);t.add(n.mesh());let r=new eo;for(let[e,t]of[[-1.2,3.8],[.9,4.8]]){let n=.55+t*.95,i=t*.42+.05;for(let t=0;t<4;t++)r.box(.05,(n-i)/4+.01,1.9+.1*t,t%2?0xf2e8d2:0xe6d8bc,e+.12+Math.sin((t+.5)/4*Math.PI)*.22,n-(t+.5)*(n-i)/4,0)}t.add(r.mesh());let i=new eo().box(.7,.3,.03,5935024,.35,0,0).mesh();return i.position.set(.9,5.45,0),t.add(i),e.add(t),{root:e,move:e=>{t.position.y=Math.sin(e*.9)*.07,t.rotation.x=Math.sin(e*.7)*.035,t.rotation.z=Math.sin(e*.9+1)*.02,i.rotation.y=Math.sin(e*2.6)*.35}}}function io(){let e=new O;e.add(new eo().slab(6.4,8.6,3833752,2908278).mesh());let t=new O,n=new eo;n.add(to(1.5,2),4612220,[0,0,0],[0,0,0],[.95,.72,1.9]).add(to(1.42,2),0xd8dee2,[0,-.2,.25],[0,0,0],[.92,.66,1.75]),n.add(new C(.22,.6,5),3953774,[0,1.15,-.9],[-.5,0,0]);for(let e of[-1,1])n.add(to(.5,0),3953774,[e*1.45,-.15,.6],[0,e*.5,e*-.5],[1.5,.18,.6]),n.add(to(.09,1),1316894,[e*1.12,.2,1.75]);t.add(n.mesh());let r=new O,i=new eo().add(new C(.75,2.2,8),4612220,[0,0,-.9],[-Math.PI/2,0,0],[1,1,.7]);for(let e of[-1,1])i.add(to(.6,0),3953774,[e*.55,.1,-2],[0,e*.6,0],[1.2,.16,.7]);r.add(i.mesh()),r.position.set(0,0,-2.3),t.add(r),e.add(t);let a=new eo;a.add(R(.1,.07,1.5,6),0xd8f0fa,[0,.75,0]);for(let e=0;e<6;e++)a.add(to(.2,0),0xe8f6fc,[Math.cos(e*1.05)*.4,1.5+e%2*.12,Math.sin(e*1.05)*.4]);let s=a.mesh(2110524);s.position.set(0,.95,.9),e.add(s);let c=new o(new u(.86,1,28),new l({color:0xcfe8f2,transparent:!0,opacity:.4,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.y=.02,e.add(c),{root:e,move:e=>{let n=e%16/16,i=m.smoothstep(n,.05,.22)*(1-m.smoothstep(n,.62,.82));t.position.y=-1.9+i*1.95+Math.sin(e*1.1)*.05,t.visible=i>.02,t.rotation.x=(n<.4?-.12:.16)*Math.sin(Math.min(1,i)*Math.PI),r.rotation.x=-.12+Math.sin(e*1.4)*.16;let a=n>.24&&n<.42?Math.sin((n-.24)/.18*Math.PI):0;s.visible=a>.02,s.scale.set(.6+a*.6,a,.6+a*.6);let o=e*.35%1;c.visible=t.visible,c.scale.set(1.5+o*1.2,2.4+o*1.4,1),c.material.opacity=.4*(1-o)*i}}}function ao(){let e=new O,t=new eo().slab(8,3.4,9079428,6972512);t.box(6.6,2.6,1.8,8022624,0,1.3,-.5).box(6.8,.2,2,5919824,0,2.7,-.5);for(let[e,n,r]of[[-2.2,5.6,.5],[-.8,6.8,.56],[.7,5,.46]]){t.add(R(r*.8,r,n,10),0x9a6a56,[e,n/2,-.9]);for(let i of[.62,.8])t.add(R(r*.92,r*.94,.3,10),0xc8beb0,[e,n*i,-.9]);t.add(R(r*.96,r*.9,.22,10),5917252,[e,n,-.9])}for(let e of[-2.6,-1.4,-.2])t.box(.6,.7,.06,3027512,e,1.5,.42);e.add(t.mesh());let n=[];for(let[t,r,i,a,o]of[[2.2,3.6,1.35,12,.35],[.55,2.75,.62,8,-.76]]){let s=new eo().add(R(i,i,.22,a*2),0xa8783c,[0,0,0],[Math.PI/2,0,0]).add(R(i*.28,i*.28,.34,10),5917242,[0,0,0],[Math.PI/2,0,0]);for(let e=0;e<a;e++)s.box(i*.26,i*.28,.22,0xa8783c,Math.cos(e/a*Math.PI*2)*(i+.08),Math.sin(e/a*Math.PI*2)*(i+.08),0,[0,0,e/a*Math.PI*2]);for(let e=0;e<4;e++)s.box(i*.22,i*.36,.26,723e4,Math.cos(e/4*Math.PI*2)*i*.62,Math.sin(e/4*Math.PI*2)*i*.62,0);let c=s.mesh();c.position.set(t,r,.62),e.add(c),n.push([c,o])}let r=new i(to(.42,1),new f({color:0xb8bcc2,transparent:!0,opacity:.55,depthWrite:!1}),12);r.frustumCulled=!1,e.add(r);let a=new g;return{root:e,move:e=>{for(let[t,r]of n)t.rotation.z=e*r;for(let t=0;t<12;t++){let[n,i]=[[-2.2,5.7],[-.8,6.9],[.7,5.1]][t%3],o=(e*.16+t/12)%1,s=(.5+o*1.5)*Math.min(1,(1-o)*3);r.setMatrixAt(t,a.compose(new D(n+o*1.5,i+o*2.4,-.9-o*.4),new d,new D(s,s,s)))}r.instanceMatrix.needsUpdate=!0}}}function oo(){let e=new O;e.add(new eo().slab(3.6,3.6,9420666,8020552).add(R(.1,.12,.6,6),8016434,[0,.3,0]).add(to(.22,0),0x9a8a78,[.9,.12,.7]).mesh());let t=new O,n=new eo,r=[0xf2e6cc,9416872,0xf2e6cc,0xd8a878];for(let e=0;e<12;e++)n.add(new S(1.6,2,8,e/12*Math.PI*2,Math.PI/6,0,Math.PI*.82),r[e%4],[0,3,0],[0,0,0],[1,1.12,1]);n.add(R(.86,.5,.35,12),0xd8a878,[0,1.35,0]),n.box(.85,.55,.85,0x9a6a3a,0,.1,0).box(.95,.1,.95,8015920,0,.4,0);for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.box(.03,.95,.03,7232064,e*.4,.85,t*.4);t.add(n.mesh());let i=new o(new C(.16,.5,6),new l({color:0xffb050}));i.position.y=1.05,t.add(i),e.add(t);let a=new o(R(.025,.025,1,4),new f({color:0xc8b088}));return e.add(a),{root:e,move:e=>{t.position.set(Math.sin(e*.5)*.35,2.1+Math.sin(e*.8)*.22,Math.cos(e*.37)*.2),t.rotation.set(Math.cos(e*.5)*.03,e*.04,Math.sin(e*.5)*-.05),i.scale.y=.7+.4*Math.abs(Math.sin(e*7));let n=t.position.clone().add(new D(0,-.15,0)),r=new D(0,.6,0),o=n.clone().sub(r);a.position.copy(r).addScaledVector(o,.5),a.scale.y=o.length(),a.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize())}}}function so(){let e=new O,t=0xd0a468,n=0xbc8f56,r=new eo().slab(6.6,5,0xe2c27a,0xb08a50);r.box(3.2,1,3.6,n,0,.3,.1).box(2.5,2.4,2.3,t,0,1.9,-.5);for(let e of[-1,1])r.box(.75,.7,2,t,e*.85,1,1.3).box(.8,.3,.5,n,e*.85,.85,2.35),r.box(.55,1.6,.35,n,e*1.2,4.4,.15,[0,0,e*.12]),r.box(.3,.16,.1,6965804,e*.46,4.75,.98);r.box(2,1.8,1.9,t,0,4.4,0).box(1.05,.75,.9,n,0,4.1,1.25).box(.4,.26,.16,6965804,0,4.35,1.74),r.box(2.2,.3,2.1,0x9a7444,0,3.45,-.05).add(R(.36,.36,.14,12),0xd8b45c,[0,3.15,1],[Math.PI/2,0,0]);for(let[e,t,n]of[[-2.2,1.5,1.1],[2.3,.6,1.2],[.2,2.6,.8]])r.add(to(n),0xe2c27a,[e,0,t],[0,e,0],[1.3,.45,1]);for(let[e,t,n]of[[.7,5.32,-.5],[-.9,3.1,.66]])r.box(.5,.06,.08,9069624,e,t,n,[0,.5,.2]);return e.add(r.mesh()),{root:e}}function co(){let e=new O,t=new eo().slab(6,6,5212732,5915696);t.add(R(1.15,1.75,5,10),6177840,[0,2.5,0]);for(let e=0;e<6;e++)t.add(R(.16,.5,1.9,6),5388840,[Math.cos(e*1.05)*1.75,.35,Math.sin(e*1.05)*1.75],[Math.sin(e*1.05)*1.05,0,-Math.cos(e*1.05)*1.05]);for(let[e,n,r,i,a]of[[0,6.6,0,2.3,4160058],[1.9,5.7,.6,1.5,4884546],[-1.8,5.6,.9,1.45,3633210],[.4,5.4,2,1.35,5410632]])t.add(to(i),a,[e,n,r],[e,n,r],[1,.72,1]);t.box(.8,1.2,.2,8014378,.6,.6,1.52,[-.13,.36,0]).add(to(.07,0),0xd8b45c,[.9,.62,1.62]);for(let[e,n,r,i]of[[1.9,2,.7,.5],[2.4,1.1,.45,.34],[-1.7,2.2,.55,.42]])t.add(R(.1,.14,r,7),0xe8dcc4,[e,r/2,n]).add(new S(i,10,5,0,Math.PI*2,0,Math.PI/2),0xb86a52,[e,r-.05,n],[0,0,0],[1,.75,1]);e.add(t.mesh());let n=new f({color:0xffe0a0,emissive:0xffa840}),r=[[1.05,2.7,1.05,.78],[.15,3.7,1.36,.1],[-.75,2.1,1.35,-.5]].map(([e,t,n,r])=>new x(.42,.5,.12).applyMatrix4(new g().makeRotationY(r).setPosition(e,t,n)));return e.add(new o(fe(r),n)),{root:e,move:(e,t)=>n.emissiveIntensity=.35+t*.75+Math.sin(e*2.1)*.06}}function lo(){let e=new O,t=new eo().slab(8,4.2,0xeef2f6,9082020);for(let[e,n,r,i]of[[-2.9,2,4.4,-.9],[2.9,2,5,-.9],[0,4,6,-1.3]])t.box(n,r,1.7,8030370,e,r/2,i).box(n+.16,.34,1.86,0xf4f8fc,e,r+.12,i);for(let[e,n,r,i]of[[-3.1,1.3,2,.3],[3.2,1.2,2.6,.3]])t.box(n,r,1,9083056,e,r/2,i).box(n+.12,.24,1.12,0xf4f8fc,e,r+.1,i);e.add(t.mesh());let n=new eo;for(let e=0;e<9;e++){let t=-1.6+e*.4,r=5.4-Math.abs(Math.sin(e*2.3))*1.2;n.add(new C(.3,r,5),e%2?6075620:9425136,[t,6-r/2,-.3+Math.sin(e*1.7)*.12],[Math.PI,e,0]),n.add(new C(.26,.7+e%3*.3,5),7914730,[t,.35,.15+e%2*.2])}n.add(to(1.5,1),0xbfe0f0,[0,0,.7],[0,0,0],[1.3,.1,.6]);let r=n.mesh(797764);e.add(r);let i=[7000240,9081048].map((t,n)=>{let r=new c(13,3.6,26,3),i=new Float32Array(r.attributes.position.count*3);for(let e=0;e<i.length/3;e++)i.fill(e<27||e>=81?0:1,e*3,e*3+3);r.setAttribute(`color`,new he(i,3));let a=new o(r,new l({color:t,vertexColors:!0,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:2}));return a.position.set(9+n*1.5,3.4+n*1.6,-3-n*1.5),a.rotation.y=Math.PI/4,e.add(a),a});return e.traverse(e=>e.isMesh?e.material.fog=!1:0),{root:e,move:(e,t)=>{r.material.emissiveIntensity=.9+Math.sin(e*.8)*.25,i.forEach((n,r)=>{if(n.visible=t>.02,!n.visible)return;n.material.opacity=t*(.34+.1*Math.sin(e*.6+r*2));let i=n.geometry.attributes.position;for(let t=0;t<i.count;t++)i.setZ(t,Math.sin(i.getX(t)*.7+e*.5+r)*.7);i.needsUpdate=!0})}}}function uo(){let e=new O,t=[[0,.6,0,1.5],[-1.2,2.8,-3.6,1.05],[.4,1.6,4,.9]],n=t.map(([t,n,r,i],a)=>{let o=new O,s=new eo().add(R(i,i*.92,.3,9),0xe9f0dc,[0,0,0]).add(new C(i*.9,i*1.5,8),0xb8aed0,[0,-.15-i*.75,0],[Math.PI,0,0]);return a===0?(s.box(.8,.65,.7,0xf4ecdc,-.4,.45,-.3).add(new C(.72,.55,4),0xc08a7a,[-.4,1.05,-.3],[0,Math.PI/4,0]).box(.2,.34,.05,8018504,-.4,.32,.07),s.add(R(.07,.1,.6,6),9071184,[.75,.4,.1]).add(to(.42),0xd8c8e8,[.75,.95,.1])):s.add(R(.06,.09,.7,6),9071184,[0,.45,0]).add(to(.5),a===1?0xe8d4e4:0xd4dcec,[0,1.05,0]).add(to(.2,0),0xd0c8dc,[i*.6,.2,i*.2]),o.add(s.mesh()),o.position.set(t,n,r),e.add(o),o}),r=new o(new c(.4,3),new l({color:0xdceefa,transparent:!0,opacity:.65,side:2,depthWrite:!1}));return r.position.set(1.15,-1.45,.6),r.rotation.y=Math.PI/4,n[0].add(r),{root:e,move:e=>{n.forEach((n,r)=>{n.position.y=t[r][1]+Math.sin(e*(.5+r*.13)+r*2)*.22,n.rotation.y=Math.sin(e*.15+r)*.12}),r.material.opacity=.55+Math.sin(e*5)*.08}}}var fo={zelkova:no,ship:ro,whale:io,chimney:ao,balloon:oo,statue:so,greattree:co,icefall:lo,isles:uo},po={leaf:{n:34,color:0xb8c860,size:.16,fall:.55,wind:.5,sway:.9,top:7,opacity:.95},seed:{n:40,color:0xffffff,size:.11,fall:.12,wind:1.1,sway:.5,top:5,opacity:.9},sand:{n:90,color:0xf0d8a0,size:.08,fall:.1,wind:3.4,sway:.3,top:1.4,opacity:.7},ash:{n:40,color:6974580,size:.1,fall:.3,wind:.4,sway:.4,top:6,opacity:.8},glow:{n:46,color:0xfff0c8,size:.12,fall:-.25,wind:.2,sway:.4,top:5,opacity:.85}},mo=12,ho=class{kind;points;pos;constructor(e){this.kind=e;let t=po[e];this.pos=new Float32Array(t.n*3);for(let e=0;e<t.n;e++)this.pos.set([(Math.random()*2-1)*mo,Math.random()*t.top,(Math.random()*2-1)*mo],e*3);let n=new Ee;n.setAttribute(`position`,new he(this.pos,3)),this.points=new re(n,new s({color:t.color,size:t.size,transparent:!0,opacity:t.opacity,depthWrite:!1})),this.points.frustumCulled=!1}update(e,t,n){let r=po[this.kind],i=this.pos;for(let a=0;a<r.n;a++){let o=a*3;i[o]+=(r.wind+Math.sin(t*1.2+a)*r.sway)*e,i[o+1]-=r.fall*e*(.7+a%5*.15),i[o+2]+=(Math.cos(t*.9+a*1.7)*r.sway-r.wind*.3)*e,i[o+1]<0&&(i[o+1]+=r.top),i[o+1]>r.top&&(i[o+1]-=r.top);for(let[e,t]of[[0,n.x],[2,n.z]])i[o+e]>t+mo&&(i[o+e]-=24),i[o+e]<t-mo&&(i[o+e]+=24)}this.points.geometry.attributes.position.needsUpdate=!0}},go=class{at;object=new O;wings;constructor(e){this.at=e;let t=e=>{let t=new Ee;return t.setAttribute(`position`,new ee([0,0,.16,0,0,-.16,e*.62,0,-.1],3)),t.setAttribute(`normal`,new ee([0,1,0,0,1,0,0,1,0],3)),t},n=new f({color:0xf6f6f2,emissive:4473928,side:2});this.wings=[-1,1].map(e=>{let r=new i(t(e),n,5);return r.frustumCulled=!1,this.object.add(r),r})}update(e){let t=new g,n=new d;for(let r=0;r<5;r++){let i=e*(.22+r*.02)+r*1.3,a=4+r%3*1.6,o=new D(this.at[0]+Math.cos(i)*a,5.2+r%4*.5+Math.sin(e*.7+r)*.3,this.at[1]+Math.sin(i)*a*.7),s=Math.atan2(-Math.sin(i),Math.cos(i)*.7),c=Math.sin(e*9+r*2)*(Math.sin(e*.8+r*1.9)>0?.65:.1)+.12;this.wings.forEach((e,i)=>e.setMatrixAt(r,t.compose(o,n.setFromEuler(new Oe(0,s,(i?1:-1)*c,`YXZ`)),new D(1,1,1))))}for(let e of this.wings)e.instanceMatrix.needsUpdate=!0}},_o=class{object=new O;built;drift;birds;t=Math.random()*3;constructor(e){this.built=fo[e.kind](),this.built.root.position.set(e.at[0],-(e.low??2),e.at[1]),this.built.root.rotation.y=e.heading??0,this.built.root.scale.setScalar(e.scale??1),this.object.add(this.built.root),e.drift&&this.object.add((this.drift=new ho(e.drift)).points),e.birds&&this.object.add((this.birds=new go(e.at)).object),this.built.move?.(this.t,0)}update(e,t,n){this.t+=e,this.dark+=(+!!n-this.dark)*Math.min(1,e),this.built.move?.(this.t,this.dark),this.drift?.update(e,this.t,t),this.birds?.update(this.t)}dark=0};function vo(e,t){let n=new Le(e.map,e.style),r=new O;r.add(n.group);let i=e.npcs.map(e=>new $t(e));for(let e of i){let t=n.topAt(e.position.x,e.position.z);Number.isFinite(t)&&(e.position.y=t),r.add(e.object);let i=Gt[e.def.id];(i?Bt.load(i.file,i.height,i.opts):Bt.load(Ht,1.25,e.def.color)).then(t=>e.setCharacter(t)).catch(()=>{})}let a=new Yn;for(let t of e.items)a.spawn(t.id,t.at[0],t.at[1],n.topAt(t.at[0],t.at[1]));for(let[t,r]of e.shellSpots??[])a.spawn(`shell`,t,r,n.topAt(t,r));r.add(a.group);let s=(e.enemies??[]).map(e=>new Ja(e));for(let e of s){let i=n.topAt(e.position.x,e.position.z);Number.isFinite(i)&&(e.position.y=i),r.add(e.object);let o=qt[e.def.look??`wolf`];Bt.load(o.ash.file,o.ash.height,o.ash.opts).then(t=>e.setCharacter(t)).catch(()=>{}),e.loadRestored=()=>Bt.load(o.restored.file,o.restored.height,o.restored.opts),t.setupEnemy(e,a)}n.onPlate=t.onPlate;let u=[],d=(e.decor??[]).map((e,t)=>{let i=ya(e.kind,t),a=n.topAt(e.at[0],e.at[1]);return i.position.set(e.at[0],Number.isFinite(a)?a:0,e.at[1]),i.rotation.y=e.heading??0,i.visible=!1,r.add(i),{obj:i,if:e.if}});for(let t of e.stalls??[]){let e=yo(t.kind),i=n.topAt(t.at[0],t.at[1]);e.position.set(t.at[0],Number.isFinite(i)?i:0,t.at[1]),e.rotation.y=t.heading,r.add(e)}for(let[t,n,i,a]of e.lights??[]){if(a){let e=new o(new b(.05,.07,1.7),new f({color:3816e3}));e.position.set(t,.85,n),e.castShadow=!0;let a=new f({color:0xfff0c0,emissive:0}),s=new o(new x(.24,.28,.24),a);s.position.set(t,1.8,n);let c=new y(i,0,6,1.5);c.position.set(t,1.75,n),r.add(e,s,c),u.push({light:c,glass:a,pos:new D(t,0,n)});continue}let e=new y(i,6,7,1.6);e.position.set(t,1.4,n);let s=new o(new C(.1,.25,6),new l({color:0xffc070}));s.position.set(t,1.3,n),r.add(e,s)}for(let[t,i]of e.torches??[]){let e=n.topAt(t,i),a=Number.isFinite(e)?e:0,s=new o(new b(.05,.07,1.2,6),new f({color:6964264}));s.position.set(t,a+.6,i),s.castShadow=!0;let c=new o(new C(.13,.32,6),new l({color:0xffb050,fog:!1}));c.position.set(t,a+1.36,i);let u=new y(0xffa040,9,6,1.4);u.position.set(t,a+1.5,i),r.add(s,c,u)}for(let t of e.roofs??[])n.addRoof(t.area,t.color);let p;if(e.beacon){p=new O;let[t,n]=e.beacon.at;p.position.set(t,e.beacon.y+.35,n);let i=new o(new S(.35,12,8),new l({color:0xfff2b0})),a=new C(1.4,10,16,1,!0);a.translate(0,-5,0),a.rotateZ(Math.PI/2);let s=new l({color:0xfff0a0,transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:2}),c=new o(a,s),u=new o(a,s);u.rotation.y=Math.PI,p.add(i,c,u,new y(0xffe9a0,25,16,1.4)),p.visible=!1,r.add(p)}let m;e.boat&&(m=new Qa,m.object.position.set(e.boat.at[0],0,e.boat.at[1]),m.object.rotation.y=e.boat.heading+Math.PI,r.add(m.object));let h;if(e.windmill){h=new O;let t=new f({color:8016434,flatShading:!0}),n=new f({color:0xf2ece0,flatShading:!0,side:2});h.add(new o(new b(.18,.18,.3,8).rotateX(Math.PI/2),t));for(let e=0;e<4;e++){let r=new O,i=new o(new x(.08,2.2,.06),t);i.position.y=1.1;let a=new o(new c(.5,1.6),n);a.position.set(.28,1.3,.02),r.add(i,a),r.rotation.z=e*Math.PI/2,h.add(r)}h.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),h.position.set(e.windmill.at[0],e.windmill.y,e.windmill.at[1]),r.add(h)}let g;e.bridge&&(g=new _n(e.bridge.radius),g.group.position.set(e.bridge.at[0],0,e.bridge.at[1]),g.group.rotation.y=Math.PI/4,r.add(g.group));let _;e.ashFog&&(_=new Sa(n.width,n.depth),r.add(_.group));let v;return e.landmark&&(v=new _o(e.landmark),r.add(v.object)),e.bells&&n.styleBells(Object.keys(e.bells)),{def:e,world:n,npcs:i,enemies:s,items:a,group:r,beacon:p,boat:m,lamps:u,windmill:h,bridge:g,fog:_,decor:d,landmark:v}}function yo(e=`potion`){let t=new O,n=new f({color:0x9a6a3c}),r=new f({color:7030054}),i=new o(new x(1,.62,.5),n);i.position.set(0,.31,.12);let a=new o(new x(1.08,.06,.58),r);a.position.set(0,.65,.12),t.add(i,a);for(let e of[.15,.35]){let n=new o(new x(1.01,.02,.02),r);n.position.set(0,e,.38),t.add(n)}for(let[e,n]of[[-.48,.36],[.48,.36],[-.48,-.42],[.48,-.42]]){let i=new o(new x(.06,1.75,.06),r);i.position.set(e,.875,n),t.add(i)}let[s,c]=e===`smithy`?[4868690,9071176]:e===`snack`?[0xf08aa8,0xfff4f0]:[0xd2483a,0xf4e6c8],l=new f({color:s}),u=new f({color:c}),d=new O;for(let e=0;e<7;e++){let t=new o(new x(1.2/7+.002,.04,1.05),e%2?u:l);t.position.x=-.6+(e+.5)*(1.2/7),d.add(t);let n=new o(new x(1.2/7,.14,.03),e%2?u:l);n.position.set(t.position.x,-.08,.52),d.add(n)}d.position.set(0,1.78,0),d.rotation.x=.22,t.add(d);let p=(e,t)=>{let r=new O,i=new k({color:t,emissive:t,emissiveIntensity:.35,roughness:.2}),a=new o(new S(.07,12,10),i);a.position.y=.07;let s=new o(new b(.025,.03,.07,8),i);s.position.y=.16;let c=new o(new b(.028,.028,.03,8),n);return c.position.y=.21,r.add(a,s,c),r.position.set(e,.68,.12),r};e===`potion`?t.add(p(-.32,0xe04a5a),p(-.14,4881120),p(.3,0xe04a5a)):e===`smithy`?t.add(...bo(n)):t.add(...xo());let m=new o(new E(.16,12,Math.PI*.15,Math.PI*.7),new f({color:0xffc9b0,side:2}));return m.position.set(.1,.62,.395),t.add(m),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t}function bo(e){let t=new k({color:5593183,metalness:.7,roughness:.45}),n=[],r=new O,i=new o(new x(.22,.28,.22),e);i.position.y=.14;let a=new o(new x(.34,.12,.18),t);a.position.y=.34;let s=new o(new C(.07,.2,10),t);s.rotation.z=Math.PI/2,s.position.set(.26,.35,0),r.add(i,a,s),r.position.set(.78,0,.3),n.push(r);let c=new O,l=new o(new b(.02,.02,.32,6),e);l.rotation.z=Math.PI/2;let u=new o(new x(.08,.08,.14),t);u.position.x=.16,c.add(l,u),c.position.set(-.15,.71,.1),c.rotation.y=.4,n.push(c);let d=new o(new S(.07,12,10),new k({color:9095423,emissive:2771594}));d.position.set(-.36,.75,.12);let p=new o(new T(.072,.012,6,16),t);p.position.copy(d.position);let m=new o(new x(.09,.12,.16),new f({color:8014378}));m.position.set(.25,.74,.12),n.push(d,p,m);let h=new o(new b(.2,.16,.36,10),new f({color:5918792}));h.position.set(-.75,.18,-.25);let g=new o(new S(.17,10,6,0,Math.PI*2,0,Math.PI/2),new k({color:0xff7a2a,emissive:0xff5a10,emissiveIntensity:1.4}));return g.position.set(-.75,.33,-.25),g.scale.y=.4,n.push(h,g),n}function xo(){let e=[],t=new f({color:0xffffff}),n=e=>{let n=new o(new b(.13,.11,.02,16),t);return n.position.set(e,.69,.12),n};e.push(n(-.3));let r=new f({color:0xe0a050});for(let[t,n]of[[-.04,0],[.05,0],[0,.03]]){let i=new o(new b(.055,.055,.025,12),r);i.position.set(-.3+t,.715+n,.12),e.push(i)}e.push(n(.02));let i=new f({color:0xc8783a}),a=new o(new S(.06,10,8),i);a.scale.set(1.8,.7,.8),a.position.set(.02,.73,.12);let s=new o(new C(.04,.07,6),i);s.rotation.z=Math.PI/2,s.position.set(.15,.73,.12),e.push(a,s),e.push(n(.32));let c=new o(new C(.07,.11,3),new f({color:0xfafaf2}));c.position.set(.32,.755,.12);let l=new o(new x(.06,.04,.075),new f({color:2046506}));return l.position.set(.32,.725,.15),e.push(c,l),e}var So=new w(725800),Co=new w(0xf09a62),wo=new w(9082532),To=new w(0xfff1d6),Eo=new w(0xffa060),Do=class{scene;hemi;sun;fog;clock;weather;storm=0;stormColor=new w(0xd8b47a);skyColor=new w;sunColor=new w;daySky=new w;constructor(e,t,n,r,i,a){this.scene=e,this.hemi=t,this.sun=n,this.fog=r,this.clock=i,this.weather=a}of(e){if(!e.outdoor)return{sky:this.skyColor.setHex(e.sky),hemi:e.hemi,sun:e.sun,sunColor:this.sunColor.copy(To),dark:!!e.dark,night:!1,daylight:1};let t=this.clock.daylight,n=this.clock.glow,r=this.weather.cloud;return this.daySky.setHex(e.sky).lerp(wo,r*.65),this.skyColor.copy(So).lerp(this.daySky,t).lerp(Co,n*.45*(1-r*.7)),this.sunColor.copy(To).lerp(Eo,n),{sky:this.skyColor,hemi:e.hemi*(.22+.78*t)*(1-.25*r),sun:e.sun*(.12+.88*t)*(1-.65*r),sunColor:this.sunColor,dark:t<.35,night:t<.5,daylight:t}}apply(e,t=1){let n=this.of(e);this.scene.background.lerp(n.sky,t),this.sun.color.lerp(n.sunColor,t),this.hemi.intensity+=(n.hemi-this.hemi.intensity)*t,this.sun.intensity+=(n.sun-this.sun.intensity)*t,this.fog.color.copy(this.scene.background);let r=(1-(e.outdoor?this.weather.fog:0))**3;if(this.fog.near=36+r*400,this.fog.far=58+r*500,this.storm>.001){let e=this.storm,t=(1-e)**3;this.fog.near=37.5+(this.fog.near-37.5)*t,this.fog.far=45+(this.fog.far-45)*t,this.fog.color.lerp(this.stormColor,Math.min(1,e*1.5))}}},Oo=2.4,ko=.25,Ao=4,jo=class{status=document.getElementById(`status`);modeBar=document.getElementById(`modes`);toastEl=document.getElementById(`toast`);hintEl=document.getElementById(`hint`);goalEl=document.getElementById(`goal`);placeEl=document.getElementById(`place`);lifeBar=document.querySelector(`#bars .life i`);magicBar=document.querySelector(`#bars .magic i`);lifeNum=document.querySelector(`#bars .life b`);magicNum=document.querySelector(`#bars .magic b`);toasts=[];placeTimer=0;constructor(){this.modeBar.innerHTML=Qe.map((e,t)=>`<div class="mode" data-id="${e.id}" style="--c:${e.color}"><span class="num">${t+1}</span>${e.label}<small>Space: ${e.action}</small></div>`).join(``)}toast(e){let t=document.createElement(`div`);for(t.className=`line`,t.textContent=e,this.toastEl.appendChild(t),this.toastEl.classList.add(`show`),requestAnimationFrame(()=>t.classList.add(`show`)),this.toasts.push({el:t,t:Oo});this.toasts.length>Ao;)this.toasts.shift().el.remove()}showPlace(e){this.placeEl.textContent=e,this.placeEl.classList.add(`show`),this.placeTimer=2.4}update(e,t){this.status.textContent=t.status,this.lifeBar.style.width=`${t.life/t.maxLife*100}%`,this.magicBar.style.width=`${t.magic/t.maxMagic*100}%`,this.lifeNum.textContent=`${t.life}`,this.magicNum.textContent=`${Math.floor(t.magic)}`,this.goalEl.textContent=`목표: ${t.goal}`;for(let e of this.modeBar.children)e.classList.toggle(`on`,e.dataset.id===t.mode);this.modeBar.style.visibility=t.hideModes?`hidden`:``,this.hintEl.classList.toggle(`show`,!!t.hint),t.hint&&this.hintEl.innerHTML!==t.hint&&(this.hintEl.innerHTML=t.hint);for(let t of this.toasts)t.t-=e,t.t<=ko&&t.el.classList.remove(`show`);for(;this.toasts.length&&this.toasts[0].t<=0;)this.toasts.shift().el.remove();this.toastEl.classList.toggle(`show`,this.toasts.length>0),this.placeTimer>0&&(this.placeTimer-=e,this.placeTimer<=0&&this.placeEl.classList.remove(`show`))}},Mo=class{el;renderer;last={fps:0,calls:0,tris:0};on=!1;t=0;frames=0;constructor(e,t){this.el=e,this.renderer=t}toggle(){this.on=!this.on,this.el.style.display=this.on?`block`:`none`}update(e){if(this.frames++,this.t+=e,this.t<.5)return;let t=this.renderer.info.render;this.last={fps:Math.round(this.frames/this.t),calls:t.calls,tris:t.triangles},this.frames=0,this.t=0,this.on&&(this.el.textContent=`FPS ${this.last.fps} · 그리기 ${this.last.calls}번 · 삼각형 ${(this.last.tris/1e3).toFixed(1)}k`)}},No=2.4,Po=2.4,Fo=7,Io=e=>e*e*(3-2*e);function Lo(e,t,n){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n}var Ro={punchAt:null,inspected:!1,jumped:!1,landed:!1,swung:!1},zo=class{host;v=null;seat=new D;escort=[];bob=0;get escorting(){return this.escort.length>0}constructor(e){this.host=e}get active(){return this.v!==null}start(e){let t=this.host.stage();if(this.v||this.host.fading()||!t.boat||!t.def.boat)return!1;this.v={phase:`depart`,t:0,dest:e};let n=t.def.boat.escort;if(this.escort=[],n&&this.host.check(n.if)){let e=n.npcs.map(e=>t.npcs.find(t=>t.def.id===e&&!t.away)).filter(e=>!!e);e[0]?.def.id===n.npcs[0]&&(this.escort=e)}return!0}update(e){let t=this.v;if(!t)return;t.t+=e;let n=this.host.stage(),r=n.boat,i=n.def.boat;if(!r||!i){this.v=null;return}let[a,o]=i.at,s=Math.sin(i.heading),c=Math.cos(i.heading);if(t.phase===`depart`){let n=Math.min(1,t.t/.6);r.object.rotation.y=Lo(i.heading+Math.PI,i.heading,Io(n));let l=Math.max(0,t.t-.6),u=l*l*1.2;r.object.position.set(a+s*u,0,o+c*u),this.swimAlong(r.object.position,i.heading,e),t.t>=No&&!this.host.fading()&&this.host.fadeThen(()=>{this.releaseEscort(),this.host.enterScene(t.dest.to,t.dest.at,t.dest.heading);let e=this.host.stage();e.boat&&e.def.boat?(t.phase=`arrive`,t.t=0):(this.v=null,this.host.landed())})}else{let e=Fo*(1-Io(Math.min(1,t.t/Po)));if(r.object.position.set(a+s*e,0,o+c*e),r.object.rotation.y=i.heading+Math.PI,t.t>=2.6999999999999997){r.object.position.set(a,0,o),this.host.player.teleport(t.dest.at[0],t.dest.at[1],t.dest.heading,n.world),this.v=null,this.host.landed();return}}r.seat(this.seat),this.host.player.ride(this.seat,r.object.rotation.y,e)}swimAlong(e,t,n){if(!this.escort.length)return;this.bob+=n;let r=Math.sin(t),i=Math.cos(t);this.escort.forEach((a,o)=>{let s=o%2?-1:1,c=.2+Math.floor(o/2)*.9,l=new D(e.x+i*s*1.05-r*c,-.22+Math.sin(this.bob*3+o)*.05,e.z-r*s*1.05-i*c);a.puppet(l,t,0,n)})}releaseEscort(){for(let e of this.escort)e.position.set(e.def.at[0],e.position.y,e.def.at[1]),e.release();this.escort=[]}};function Bo(e){return{crates:e.world.brokenCrates,doors:e.world.openedDoors(),items:e.items.snapshot(),defeated:e.enemies.filter(e=>!e.alive).map(e=>e.def.id),targets:e.world.litTargets(),blocks:e.world.blockPositions()}}function Vo(e,t){for(let[n,r]of t.crates)e.world.breakCrate(n+.5,r+.5);for(let[n,r]of t.doors)e.world.openDoor(n+.5,r+.5,!0);e.items.clear();for(let n of t.items)e.items.spawn(n.id,n.at[0],n.at[1],e.world.topAt(n.at[0],n.at[1]));for(let n of e.enemies)t.defeated.includes(n.def.id)&&n.vanish();for(let[n,r]of t.targets??[])e.world.lightTarget(n,r);t.blocks&&e.world.setBlocks(t.blocks)}var Ho=e=>e>=6&&e<21;function Uo(e,t,n,r=!1){for(let i of e){let e=i.def.when;if(!e||i.shyT>0)continue;let a=e===`day`===n,o=i.def.home;if(r)a?(i.away&&i.position.set(i.def.at[0],i.position.y,i.def.at[1]),i.setAway(!1)):i.setAway(!0);else if(!a&&!i.away&&!i.walking){if(!o)i.setAway(!0);else{let e=Ca(t,i.position,{x:o[0],z:o[1]},i.position.y+.55)??[];i.walkRoute([...e,o],()=>i.setAway(!0))}}else if(a&&i.away){let e=o??i.def.at;i.position.set(e[0],i.position.y,e[1]),i.setAway(!1);let n=Ca(t,i.position,{x:i.def.at[0],z:i.def.at[1]},i.position.y+.55)??[];i.walkRoute([...n,i.def.at],()=>{})}}}var Wo=2,Go=e=>`lba-web-save-${e}`,Ko=`lba-web-save`;try{let e=localStorage.getItem(Ko);e&&!localStorage.getItem(Go(1))&&localStorage.setItem(Go(1),e),localStorage.removeItem(Ko)}catch{}function qo(e,t){let n={v:Wo,savedAt:Date.now(),...t};try{return localStorage.setItem(Go(e),JSON.stringify(n)),!0}catch{return!1}}function Jo(e,t,n,r){try{let i=localStorage.getItem(Go(e));return i?Fr(JSON.parse(i),t,n,r):null}catch{return null}}function Yo(e){try{return localStorage.getItem(Go(e))!==null}catch{return!1}}function Xo(e){try{return localStorage.getItem(Go(e))}catch{return null}}function Zo(e,t){try{return localStorage.setItem(Go(e),t),!0}catch{return!1}}function Qo(e){localStorage.removeItem(Go(e))}function $o(e){let t=Math.max(0,Math.round((Date.now()-e)/1e3));return t<60?`방금`:t<3600?`${Math.floor(t/60)}분 전`:t<86400?`${Math.floor(t/3600)}시간 전`:`${Math.floor(t/86400)}일 전`}var es=[`#hud`,`#minimap`,`#touch .stick`,`#touch .buttons`,`#touch .potions`,`#touch .menu`,`#modes`],ts=4,ns=new D,rs=class{root;list=[];constructor(e){this.root=e}add(e,t,n,r,i){let a=document.createElement(`div`);a.className=`label ${i}`,a.textContent=typeof t==`string`?t:t(),a.style.color=n,this.root.appendChild(a),this.list.push({target:e,el:a,height:r,text:typeof t==`string`?void 0:t})}clear(){for(let e of this.list)e.el.remove();this.list=[]}update(e,t,n){let r=window.innerWidth,i=window.innerHeight,a=[];if(!n)for(let e of es){let t=document.querySelector(e)?.getBoundingClientRect();t&&t.width>0&&t.height>0&&a.push(t)}for(let o of this.list){if(!(!n&&(o.target.visible?.()??!0))||(ns.copy(o.target.position),ns.y+=o.height,ns.project(e),ns.z>1||Math.abs(ns.x)>1.1||Math.abs(ns.y)>1.1)){o.el.style.display=`none`;continue}if(o.el.style.display=``,o.text){let e=o.text();o.el.textContent!==e&&(o.el.textContent=e,o.size=void 0)}if(o.target.locked){let e=o.target.locked();o.el.classList.contains(`locked`)!==e&&(o.el.classList.toggle(`locked`,e),o.size=void 0)}o.size&&o.size[0]||(o.size=[o.el.offsetWidth,o.el.offsetHeight]);let[s,c]=o.size,l=Math.min(Math.max((ns.x+1)/2*r,s/2+ts),r-s/2-ts),u=Math.max((1-ns.y)/2*i,c+ts);o.el.style.transform=`translate(-50%, -100%) translate(${l.toFixed(1)}px, ${u.toFixed(1)}px)`;let d=Math.hypot(o.target.position.x-t.x,o.target.position.z-t.z),f=a.some(e=>l-s/2<e.right&&e.left<l+s/2&&u-c<e.bottom&&e.top<u);o.el.style.opacity=f?`0.12`:d<6?`1`:d<10?`0.55`:`0.3`}}},is=1.9,as=new D,os=class{root;list=[];constructor(e){this.root=e}show(e,t,n=1.5){this.drop(t=>t.at===e);let r=document.createElement(`div`);r.className=`mark`,r.dataset.icon=t,r.innerHTML=`<span></span>`,r.firstElementChild.textContent=t,this.root.appendChild(r),this.list.push({el:r,at:e,height:n,t:is})}drop(e){this.list=this.list.filter(t=>!e(t)||(t.el.remove(),!1))}clear(){this.drop(()=>!0)}update(e,t){for(let n of this.list)n.t-=e,as.copy(n.at),as.y+=n.height+.3,as.project(t),n.el.style.transform=`translate(-50%, -100%) translate(${((as.x+1)/2*window.innerWidth).toFixed(1)}px, ${((1-as.y)/2*window.innerHeight-22).toFixed(1)}px)`,n.el.classList.toggle(`out`,n.t<.3);this.drop(e=>e.t<=0)}},ss=class{el;view;remove;active=!1;index=0;deleteAsk=0;clicked=null;listEl;noteEl;constructor(e,t,n){this.el=e,this.view=t,this.remove=n,e.innerHTML=`
      <div class="box">
        <div class="logo">무지개 다리 너머</div>
        <div class="bands"><u></u><u></u><u></u><u></u><u></u><u></u><u></u></div>
        <div class="sub">보리의 일곱 빛깔 이야기 · LBA 스타일 웹게임</div>
        <div class="slots"></div>
        <div class="note"></div>
        <div class="help">${dn?`칸을 눌러 시작 &nbsp; 칸의 <b>✕</b>를 두 번 눌러 지우기`:`<b>↑ ↓</b> 고르기 &nbsp; <b>Space · Enter</b> 시작 &nbsp; <b>Delete</b>(또는 칸의 <b>✕</b>) 두 번: 칸 지우기`}</div>
        <a class="about" href="./about.html">이 게임은 · 하는 법 · 만든 재료</a>
      </div>`,this.listEl=e.querySelector(`.slots`),this.noteEl=e.querySelector(`.note`)}open(e=0){this.active=!0,this.index=e,this.el.classList.add(`show`),document.body.classList.add(`at-title`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`),document.body.classList.remove(`at-title`)}update(e,t){if(!this.active)return null;this.deleteAsk>0&&(this.deleteAsk-=e,this.deleteAsk<=0&&this.render()),(t.wasPressed(`ArrowUp`)||t.wasPressed(`KeyW`))&&this.move(-1),(t.wasPressed(`ArrowDown`)||t.wasPressed(`KeyS`))&&this.move(1),(t.wasPressed(`Delete`)||t.wasPressed(`Backspace`)||t.wasPressed(`KeyX`))&&this.askDelete();let n=this.clicked??(t.wasPressed(`Space`)||t.wasPressed(`Enter`)?this.index+1:null);return this.clicked=null,n}askDelete(){let e=this.index+1;this.view(e).empty||(this.deleteAsk>0?(this.remove(e),this.deleteAsk=0,this.render(`${e}번 칸을 지웠다`)):(this.deleteAsk=2,this.render(`${e}번 칸을 지우려면 한 번 더 누르세요`)))}move(e){this.index=(this.index+e+3)%3,this.deleteAsk=0,this.render()}render(e=``){this.listEl.innerHTML=``;for(let e=0;e<3;e++){let t=this.view(e+1),n=document.createElement(`div`);if(n.className=`slot${e===this.index?` on`:``}${t.empty?` empty`:``}`,n.innerHTML=`<span class="num">${e+1}</span><div><div class="t"></div><div class="d"></div></div>`,n.querySelector(`.t`).textContent=t.title,n.querySelector(`.d`).textContent=t.detail,n.addEventListener(`mouseenter`,()=>{this.index!==e&&this.move(e-this.index)}),n.addEventListener(`click`,()=>this.clicked=e+1),!t.empty){let t=document.createElement(`button`);t.className=`del`,t.textContent=`✕`,t.setAttribute(`aria-label`,`${e+1}번 칸 지우기`),t.addEventListener(`click`,t=>{t.stopPropagation(),this.index!==e&&(this.index=e,this.deleteAsk=0),this.askDelete()}),n.appendChild(t)}this.listEl.appendChild(n)}this.noteEl.textContent=e}},cs={grass:`#5f8f45`,sand:`#cdb67a`,stone:`#8d7d64`,wall:`#3a3a40`,tree:`#2c5a2e`,water:`#2f5f8f`,crate:`#8a5a2a`,door:`#a0703a`,target:`#d83a2a`,plate:`#c0503a`},ls=`lba-web-minimap`,us=(e,t=1)=>`rgb(${Math.round((e>>16&255)*t)}, ${Math.round((e>>8&255)*t)}, ${Math.round((e&255)*t)})`;function ds(e){let t=e.palette;return{...cs,grass:us(t.grass,.88),sand:us(t.sand,.95),stone:us(t.stoneTop,.8),wall:us(t.wall,.6)}}var fs=class{canvas;ctx;visible=localStorage.getItem(ls)!==`0`;colors=cs;colorsFor=null;get groundColor(){return this.colors.grass}constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`),e.style.display=this.visible?``:`none`}toggle(){return this.visible=!this.visible,localStorage.setItem(ls,this.visible?`1`:`0`),this.canvas.style.display=this.visible?``:`none`,this.visible}draw(e,t,n,r){if(!this.visible)return;let i=this.ctx,a=this.canvas.width,o=e.width,s=e.depth,c=(a-12)/(o+s);i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,a,a);let l=a/2-(o-s)/2*c;i.setTransform(c,c,-c,c,l,6),e!==this.colorsFor&&(this.colorsFor=e,this.colors=ds(e));for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=e.kindAt(n,t);r&&(i.fillStyle=this.colors[r],i.fillRect(n,t,1.04,1.04))}for(let e of t){let[t,n,r,a]=e.area;i.fillStyle=e.locked?`#9a8a7a`:`#ffd479`,i.fillRect(t,n,r-t,a-n)}for(let e of n)i.fillStyle=e.color,i.beginPath(),i.arc(e.x,e.z,e.size,0,Math.PI*2),i.fill();i.save(),i.translate(r.x,r.z),i.rotate(-r.heading),i.fillStyle=`#ffffff`,i.strokeStyle=`#000000`,i.lineWidth=.12,i.beginPath(),i.moveTo(0,.75),i.lineTo(.45,-.4),i.lineTo(0,-.15),i.lineTo(-.45,-.4),i.closePath(),i.fill(),i.stroke(),i.restore()}},ps=e=>e*e*(3-2*e),ms=class{hours=9;update(e){this.hours=(this.hours+e*24/480)%24}get daylight(){let e=this.hours;return e<5||e>=20?0:e<7?ps((e-5)/2):e<18?1:1-ps((e-18)/2)}get glow(){let e=this.hours;return Math.max(0,1-Math.abs(e-19)/1.3,1-Math.abs(e-6)/1.3)}get label(){let e=Math.floor(this.hours);return`${e<5?`밤`:e<7?`새벽`:e<11?`아침`:e<17?`낮`:e<20?`저녁`:`밤`} ${e%12==0?12:e%12}시`}},hs={clear:`맑음`,cloudy:`흐림`,rain:`비`,fog:`안개`},gs=90,_s=[[`clear`,.45],[`cloudy`,.2],[`rain`,.2],[`fog`,.15]],vs=1200,ys={w:26,h:12,d:26},bs=14,xs=class{kind=`clear`;rain=0;fog=0;cloud=0;timer=120;object;pos;mat;onChange=()=>{};constructor(){this.pos=new Float32Array(vs*6);for(let e=0;e<vs;e++)this.resetDrop(e,Math.random()*ys.h);let e=new Ee;e.setAttribute(`position`,new he(this.pos,3)),this.mat=new t({color:0xb8c8e0,transparent:!0,opacity:0,depthWrite:!1}),this.object=new pe(e,this.mat),this.object.frustumCulled=!1,this.object.visible=!1}set(e,t=!1){this.kind=e,this.timer=gs+Math.random()*70,t&&(this.rain=+(e===`rain`),this.fog=+(e===`fog`),this.cloud=e===`rain`?1:e===`cloudy`?.7:e===`fog`?.4:0)}update(e,t,n){if(this.timer-=e,this.timer<=0){let e=Math.random(),t=`clear`;for(let[n,r]of _s)if((e-=r)<=0){t=n;break}t!==this.kind&&this.onChange(t),this.set(t)}let r=Math.min(1,e*.25),i=this.kind;this.rain+=(+(i===`rain`)-this.rain)*r,this.fog+=(+(i===`fog`)-this.fog)*r;let a=i===`rain`?1:i===`cloudy`?.7:i===`fog`?.4:0;if(this.cloud+=(a-this.cloud)*r,this.object.visible=n&&this.rain>.02,this.mat.opacity=this.rain*.55,!this.object.visible)return;this.object.position.set(t.x,0,t.z);let o=bs*e,s=this.pos;for(let e=0;e<vs;e++){let t=e*6;s[t+1]-=o,s[t+4]-=o,s[t+4]<0&&this.resetDrop(e,ys.h)}this.object.geometry.getAttribute(`position`).needsUpdate=!0}resetDrop(e,t){let n=(Math.random()-.5)*ys.w,r=(Math.random()-.5)*ys.d,i=e*6;this.pos.set([n,t,r,n+.06,t-.4,r+.03],i)}},Ss=class{el;items;active=!1;index=0;listEl;noteEl;clicked=null;constructor(e,t){this.el=e,this.items=t,e.innerHTML=`<div class="box"><div class="head">멈춤 · 설정</div><div class="items"></div><div class="note"></div>
      <div class="help">${dn?`항목을 눌러 실행 &nbsp; 값은 <b>◀ ▶</b>를 눌러 바꾸기`:`<b>↑ ↓</b> 고르기 &nbsp; <b>← →</b> 값 바꾸기 &nbsp; <b>Space</b> 실행 &nbsp; <b>Esc</b> 닫기`}</div><div class="ver">무지개 다리 너머 1.0 · 만든 기록 190단계</div></div>`,this.listEl=e.querySelector(`.items`),this.noteEl=e.querySelector(`.note`)}open(){this.active=!0,this.index=0,this.el.classList.add(`show`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`),this.noteEl.textContent=``}refresh(){this.active&&this.render()}note(e){this.noteEl.textContent=e}update(e){if(!this.active)return;let t=this.items.length,n=!1;(e.wasPressed(`ArrowUp`)||e.wasPressed(`KeyW`))&&(this.index=(this.index+t-1)%t,n=!0),(e.wasPressed(`ArrowDown`)||e.wasPressed(`KeyS`))&&(this.index=(this.index+1)%t,n=!0);let r=e.wasPressed(`ArrowLeft`)||e.wasPressed(`KeyA`)?-1:e.wasPressed(`ArrowRight`)||e.wasPressed(`KeyD`)?1:0,i=e.wasPressed(`Space`)||e.wasPressed(`Enter`);this.clicked&&(this.index=this.clicked.i,r=this.clicked.dir,i=r===0,this.clicked=null,n=!0);let a=this.items[this.index];r&&a.change?(a.change(r),n=!0):i&&(a.run?a.run():a.change?.(1),n=!0),n&&this.active&&this.render()}render(){this.listEl.innerHTML=``,this.items.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`item${t===this.index?` on`:``}`;let r=document.createElement(`span`);if(r.textContent=e.label,n.appendChild(r),e.value){let t=document.createElement(`span`);t.className=`val`,t.innerHTML=e.change?`<i data-d="-1">◀</i><b></b><i data-d="1">▶</i>`:`<b></b>`,t.querySelector(`b`).textContent=e.value(),n.appendChild(t)}n.addEventListener(`click`,e=>{let n=Number(e.target.dataset.d??0);this.clicked={i:t,dir:n}}),this.listEl.appendChild(n)}),this.listEl.querySelector(`.on`)?.scrollIntoView({block:`nearest`}),this.index===this.items.length-1&&(this.listEl.parentElement.scrollTop=this.listEl.parentElement.scrollHeight),this.index===0&&(this.listEl.parentElement.scrollTop=0)}},Cs=[{id:`rope`,name:`줄넘기`,scene:`garden`,who:`hamr1`},{id:`whack`,name:`두더지 잡기`,scene:`garden`,who:`mole`},{id:`sprout`,name:`새싹 물 주기`,scene:`garden`,who:`hamr2`},{id:`flw`,name:`꽃 배달`,scene:`garden`,who:`toby`},{id:`mw`,name:`기억 길 건너기`,scene:`garden`,who:`owl_g`},{id:`race`,name:`오아시스 달리기`,scene:`desert`,who:`saluki`},{id:`date`,name:`대추야자 받기`,scene:`desert`,who:`camel`},{id:`mug`,name:`무궁화 꽃이 피었습니다`,scene:`desert`,who:`tok`},{id:`dune`,name:`모래 보물찾기`,scene:`desert`,who:`sand`},{id:`trial`,name:`양 떼 몰이 대회`,scene:`windhill`,who:`collie`},{id:`kite`,name:`연날리기`,scene:`windhill`,who:`lamb`},{id:`spoon`,name:`숟가락 달걀 나르기`,scene:`windhill`,who:`hen`},{id:`log`,name:`바람 통나무`,scene:`windhill`,who:`mill`},{id:`tg`,name:`신호 과녁 켜기`,scene:`factory`,who:`mouse`},{id:`mice`,name:`태엽 생쥐 까막잡기`,scene:`factory`,who:`mouse`},{id:`dom`,name:`톱니의 도미노`,scene:`factory`,who:`mouse`},{id:`bub`,name:`비눗방울 튕기기`,scene:`factory`,who:`kitten`},{id:`hose`,name:`물줄기 피하기`,scene:`factory`,who:`dalma`},{id:`seek`,name:`숨바꼭질`,scene:`forest`,who:`saesun`},{id:`ffly`,name:`반딧불이 잡기`,scene:`forest`,who:`cub`},{id:`frz`,name:`얼음땡`,scene:`forest`,who:`chihua`},{id:`odd`,name:`달라진 것 찾기`,scene:`forest`,who:`yeoul`},{id:`tug`,name:`밧줄 줄다리기`,scene:`burrow`,who:`dachs_b`},{id:`dig`,name:`굴 속 냄새 길 찾기`,scene:`burrow`,who:`dachs_b`},{id:`swim`,name:`부표 고리 헤엄 시합`,scene:`harbor`,who:`otter`},{id:`bowl`,name:`찌 볼링`,scene:`harbor`,who:`raccoon_s`},{id:`tail`,name:`등 뒤 리본 잡기`,scene:`harbor`,who:`beagle`},{id:`says`,name:`핍이 말하길`,scene:`harbor`,who:`pip`},{id:`qlt`,name:`조각보 맞추기`,scene:`pip_house`,who:`pip`},{id:`cook`,name:`쿠키 굽기`,scene:`pip_house`,who:`ora`},{id:`pairs`,name:`책 짝 맞추기`,scene:`library`,who:`owlet`},{id:`shelf`,name:`책 순서대로 꽂기`,scene:`library`,who:`elephant`},{id:`echo`,name:`메아리 따라 짖기`,scene:`cave`,who:`mulgyeol_c`},{id:`fish`,name:`부리의 낚시`,scene:`island`,who:`pelican`},{id:`ship`,name:`등대 빛으로 배 안내`,scene:`island`,who:`ru`},{id:`sig`,name:`신호등 시험`,scene:`island`,who:`palbang`},{id:`cups`,name:`조개 숨기기`,scene:`island`,who:`byeol`},{id:`twin`,name:`거울 걸음`,scene:`lighthouse`,who:`byeol_l`},{id:`fight`,name:`눈싸움`,scene:`snowmount`,who:`snowfox`},{id:`ice`,name:`얼음판 미끄럼`,scene:`snowmount`,who:`slider`},{id:`walk`,name:`범의 눈길 산책`,scene:`snowmount`,who:`beom`},{id:`pwalk`,name:`아기 펭귄 산책`,scene:`snowmount`,who:`bau`},{id:`stk`,name:`소포 쌓기`,scene:`snowmount`,who:`postpeng`},{id:`tag`,name:`구름 술래잡기`,scene:`cloudfield`,who:`bunny`},{id:`soccer`,name:`공 몰기`,scene:`cloudfield`,who:`keeper`},{id:`stars`,name:`집 별자리`,scene:`cloudfield`,who:`jae7`},{id:`land`,name:`구름 땅따먹기`,scene:`cloudfield`,who:`mongsil`},{id:`seat`,name:`천둥 방석 뺏기`,scene:`cloudfield`,who:`dragon`},{id:`hop`,name:`외발 사방치기`,scene:`cloudfield`,who:`crane`},{id:`sheep`,name:`잠들기 전 양 세기`,scene:`dream`,who:`kid`}],ws=new Map(Ni.flatMap(e=>e.do.flatMap(t=>`set`in t&&t.set.endsWith(`:won`)?[[e.on,t.set.slice(0,-4)]]:[]))),Ts={whack:{unit:`초`},flw:{unit:`초`,timer:`flw`},race:{unit:`초`,timer:`race`},trial:{unit:`초`,timer:`herd`},log:{unit:`초`,timer:`log`},tg:{unit:`초`,timer:`tg`},mice:{unit:`초`,timer:`mice`},ffly:{unit:`초`,timer:`ffly`},swim:{unit:`초`},tail:{unit:`초`,timer:`tail`},dig:{unit:`초`,timer:`dig`},twin:{unit:`초`,timer:`twin`},pwalk:{unit:`초`,timer:`pwalk`},stk:{unit:`번`},tag:{unit:`초`,timer:`tag`},soccer:{unit:`초`,timer:`soccer`}},Es=(e,t,n)=>Ts[e].unit===`초`?t<n:t>n,Ds=(e,t)=>Ts[e].unit===`초`?`${t.toFixed(1)}초`:`딱 맞추기 ${t}번`,Os=(e,t)=>t.has(`${e.id}:won`),ks=(e,t)=>t.has(`know:${e.id}`)||[`ask`,`on`,`won`].some(n=>t.has(`${e.id}:${n}`)),As=e=>Cs.filter(t=>Os(t,e)).length;function js(e){for(let t of Cs)!e.has(`know:${t.id}`)&&ks(t,e)&&e.add(`know:${t.id}`)}function Ms(e,t={}){return[...new Set(Cs.map(e=>e.scene))].map(n=>{let r=Cs.filter(e=>e.scene===n),i=r.filter(t=>Os(t,e)).length,a=r.map(n=>{let r=ks(n,e),i=Os(n,e);return`<div class="game${i?` got`:r?` known`:``}" data-id="${n.id}"><i>${i?`✓`:r?`·`:`?`}</i><b>${r?n.name:`???`}${t[n.id]!==void 0&&Ts[n.id]?`<small>${Ds(n.id,t[n.id])}</small>`:``}</b><span>${r?Pi[n.who]?.name??``:`누군가`}</span></div>`}).join(``);return`<div class="place"><span>${ji[n].name}</span><em>${i} / ${r.length}</em></div>${a}`}).join(``)}var Ns=()=>({time:0,robots:0,crates:0,deaths:0,balls:0,barks:0,sniffs:0,targets:0,pushes:0,again:0,best:{},ach:[]}),Ps=[{id:`story1`,name:`정원사의 친구`,desc:`1장 「그리움」 — 붉은 빛 조각을 토비에게 가져다주었다`,test:(e,t)=>t(`done`)},{id:`ch2`,name:`고개 숙인 사자 왕`,desc:`2장 「자존심」 — 사자 왕 라함이 처음으로 고맙다고 말했다`,test:(e,t)=>t(`ch2`)},{id:`story5`,name:`바람의 노래`,desc:`3장 「기다림」 — 바람 언덕의 풍차를 돌렸다`,test:(e,t)=>t(`done5`)},{id:`story4`,name:`기억 지킴이`,desc:`4장 「소속」의 절반 — K-9에게 인식표를 돌려주었다`,test:(e,t)=>t(`done4`)},{id:`ch4`,name:`은빛 무리의 한 식구`,desc:`4장 「소속」 — 깊은 숲의 늑대 무리가 보리를 받아들였다`,test:(e,t)=>t(`ch4`)},{id:`story2`,name:`바다의 진주`,desc:`5장 「책임」의 절반 — 미나에게 진주를 가져다주었다`,test:(e,t)=>t(`done2`)},{id:`story3`,name:`등대의 불빛`,desc:`5장 「책임」 — 등대 렌즈를 되찾아 불을 밝혔다`,test:(e,t)=>t(`done3`)},{id:`ch6`,name:`눈 속의 구조대`,desc:`6장 「희생」 — 길 잃은 아기 펭귄 셋을 오두막으로 데려왔다`,test:(e,t)=>t(`ch6`)},{id:`ch7`,name:`곁에 앉아 준 친구`,desc:`7장 「용서」 — 들개 재 곁에 가만히 앉아 주었다`,test:(e,t)=>t(`ch7`)},{id:`herd`,name:`양치기 개`,desc:`바람 언덕의 양 넷을 짖어서 우리에 몰아넣었다`,test:(e,t)=>t(`sheep:done`)},{id:`dream`,name:`꿈길`,desc:`꿈에서 가족을 만났다`,test:(e,t)=>t(`dream1`)},{id:`rescue`,name:`물의 구조대`,desc:`바다에 떠밀려 간 아기 수달 퐁당을 듬직에게 데려왔다`,test:(e,t)=>t(`otter:done`)},{id:`swim`,name:`헤엄치는 개`,desc:`바닷가 남동쪽 작은 모래톱까지 헤엄쳐 갔다`,test:(e,t)=>t(`seen:sandbar`)},{id:`rebuild`,name:`들판 가꾸기`,desc:`콩과 함께 들판 다섯 곳을 가꾸었다`,test:(e,t)=>[`fix:sunflower`,`fix:bench`,`fix:lamp`,`fix:pots`,`fix:flowers`].every(t)},{id:`puzzle`,name:`돌 밀기 달인`,desc:`등대 안 발판 퍼즐을 풀었다`,test:(e,t)=>t(`puzzle`)},{id:`ring`,name:`반짝이는 반지`,desc:`마법 반지를 얻었다`,test:(e,t)=>t(`has:ring`)},{id:`crates`,name:`상자 부수기 장인`,desc:`상자를 12개 부쉈다`,test:e=>e.crates>=12},{id:`robots`,name:`되찾은 친구들`,desc:`잿빛에 물든 동물 4마리의 잿빛을 털어냈다`,test:e=>e.robots>=4},{id:`balls`,name:`공놀이꾼`,desc:`테니스공을 50번 던졌다`,test:e=>e.balls>=50},{id:`phoenix`,name:`다시 일어나기`,desc:`쓰러졌다가 다시 일어났다`,test:e=>e.deaths>=1},{id:`night`,name:`밤 산책`,desc:`밤에 바깥을 걸었다`,test:(e,t)=>t(`seen:night`)},{id:`rain`,name:`빗속의 여행자`,desc:`비 오는 날 바깥을 걸었다`,test:(e,t)=>t(`seen:rain`)},{id:`play5`,name:`놀이 친구`,desc:`친구들의 놀이를 다섯 가지 이겼다`,test:(e,t)=>As({has:t})>=5},{id:`play20`,name:`놀이 박사`,desc:`친구들의 놀이를 스무 가지 이겼다`,test:(e,t)=>As({has:t})>=20},{id:`playall`,name:`모두의 친구`,desc:`놀이 수첩의 놀이를 모두 이겼다`,test:(e,t)=>As({has:t})>=Cs.length},{id:`again`,name:`다시 한 판`,desc:`이미 이긴 놀이를 열 번 더 이겼다`,test:e=>e.again>=10}];function Fs(e){let t=Math.floor(e/60),n=Math.floor(t/60);return n>0?`${n}시간 ${t%60}분`:`${t}분 ${Math.floor(e%60)}초`}var Is=0,Ls=[],Rs=(e,t=[])=>{Is=e,Ls=t};function zs(){return pn.map((e,t)=>{let n=`#${j[t].color.toString(16).padStart(6,`0`)}`,r=Ls[t]?`✓`:e.flag?``:`준비 중`;return`<div class="ch${Ls[t]?` got`:``}${e.flag?``:` todo`}"><u style="background:${n}"></u><b>${e.n}장 「${e.heart}」</b><span>${e.place}</span><em>${r}</em></div>`}).join(``)}function Bs(e){return[[`플레이 시간`,Fs(e.time)],[`무지개 다리`,`${Is} / 7 빛깔`],[`잿빛을 털어낸 동물`,`${e.robots}마리`],[`부순 상자`,`${e.crates}개`],[`던진 테니스공`,`${e.balls}번`],[`불 켠 과녁`,`${e.targets}개`],[`민 돌`,`${e.pushes}번`],[`놀이 다시 이기기`,`${e.again}번`],[`쓰러진 횟수`,`${e.deaths}번`]].map(([e,t])=>`<div class="row"><span>${e}</span><b>${t}</b></div>`).join(``)}var Vs=class{el;active=!1;closeAt=0;constructor(e){this.el=e,e.addEventListener(`click`,()=>{this.active&&performance.now()>this.closeAt&&this.close()})}openRecords(e){let t=new Set(e.ach),n=Ps.map(e=>`<div class="ach${t.has(e.id)?` got`:``}"><b>${t.has(e.id)?`★`:`☆`} ${e.name}</b><small>${t.has(e.id)?e.desc:`아직 얻지 못했다`}</small></div>`).join(``);this.show(`<div class="head">기록 · 업적</div>
      <div class="stats">${Bs(e)}</div>
      <div class="chapters">${zs()}</div>
      <div class="sub">업적 ${t.size} / ${Ps.length}</div>
      <div class="achs">${n}</div>
      <div class="help">${dn?`<b>눌러서</b> 닫기`:`<b>Space</b> · <b>Esc</b> 닫기`}</div>`)}openNotebook(e,t){this.show(`<div class="head">놀이 수첩</div>
      <div class="sub">이긴 놀이 ${As(e)} / ${Cs.length} — 아직 권유받지 않은 놀이는 ???로 보인다</div>
      <div class="games">${Ms(e,t)}</div>
      <div class="help">${dn?`밀어서 넘기기 · <b>눌러서</b> 닫기`:`<b>↑ ↓</b> 넘기기 · <b>Space</b> · <b>Esc</b> 닫기`}</div>`)}openFinale(e){this.show(`<div class="head big">무지개 다리 너머</div>
      <div class="lead">일곱 빛깔이 이어진 다리 위로, 보리와 재가 나란히 걸어간다. 뒤에서 친구들이 꼬리를 흔든다.<br />
        다리 끝 빛의 언덕에서 바람이 불어온다. 그 바람에 실려, 오래전 익숙한 목소리가 들린다.<br />
        <b>"보리야—"</b><br />
        보리는 뛰지 않았다. 그 목소리가 기다려 줄 거라는 걸, 이제는 알기 때문이다.</div>
      <div class="stats">${Bs(e)}</div>
      <div class="sub">업적 ${e.ach.length} / ${Ps.length} — 끝까지 함께해 줘서 고마워요</div>
      <div class="credits">
        <div>무지개 다리 너머 · LBA 스타일 웹게임 토이 프로젝트</div>
        <div>엔진 three.js · 캐릭터 몸 · 동작 KayKit Adventurers (Kay Lousberg, CC0) + 동물 모습은 Blender 스크립트로 직접 만듦</div>
        <div>소리 · 음악 · 부르는 목소리까지 Web Audio로 직접 만듦</div>
        <div>떠나보낸 모든 친구들에게</div>
      </div>
      <div class="help">${dn?`<b>눌러서</b>`:`<b>Space</b>`} 들판으로 돌아가 계속 돌아다니기</div>`)}close(){this.active=!1,this.el.classList.remove(`show`)}update(e){if(!this.active||performance.now()<this.closeAt)return;let t=+!!e.wasPressed(`ArrowDown`)-!!e.wasPressed(`ArrowUp`);t&&this.el.querySelector(`.box`)?.scrollBy({top:t*160}),(e.wasPressed(`Space`)||e.wasPressed(`Enter`)||e.wasPressed(`Escape`))&&this.close()}show(e){this.el.innerHTML=`<div class="box">${e}</div>`,this.el.classList.add(`show`),this.active=!0,this.closeAt=performance.now()+600}},Hs=`lba-web`,Us=`save`,Ws=1e6,Gs={key:!0,gem:!0,pearl:!0,lens:!0,chip:!0,ring:!0,heart:!0,flask:!0,shell:!0,tuft:!0,bell:!0,egg:!0,acorn:!0,m_box:!0,m_bread:!0,m_collar:!0},Ks=new Set([`clear`,`cloudy`,`rain`,`fog`]),qs=class extends Error{},Js=e=>{throw new qs(e)},Ys=(e,t)=>e&&typeof e==`object`&&!Array.isArray(e)?e:Js(`${t}이(가) 없다`),Xs=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):Js(`${r}이(가) 숫자가 아니다`),Zs=(e,t,n)=>Array.isArray(e)&&e.length<=t?e:Js(`${n} 목록이 이상하다`),Qs=(e,t)=>Zs(e,5e3,t).map(e=>typeof e==`string`&&e.length<=80&&!/[<>\u0000-\u001f]/.test(e)?e:Js(`${t}에 이상한 값이 있다`)),$s=(e,t)=>{let n=Zs(e,2,t);return n.length!==2&&Js(`${t} 자리가 이상하다`),[Xs(n[0],0,200,t),Xs(n[1],0,200,t)]},ec=(e,t)=>Zs(e,400,t).map(e=>$s(e,t));function tc(e){let t=Ys(e,`장면 기록`);return{crates:ec(t.crates,`상자`),doors:ec(t.doors,`문`),items:Zs(t.items,400,`물건`).map(e=>{let t=Ys(e,`물건`);return typeof t.id==`string`&&Object.hasOwn(Gs,t.id)||Js(`모르는 물건이 있다`),{id:t.id,at:$s(t.at,`물건`)}}),defeated:Qs(t.defeated,`되돌린 동물`),...t.targets===void 0?{}:{targets:ec(t.targets,`과녁`)},...t.blocks===void 0?{}:{blocks:ec(t.blocks,`돌`)}}}function nc(e){let t=Ys(e,`저장`),n=typeof t.scene==`string`&&Object.hasOwn(ji,t.scene)?t.scene:Js(`모르는 장면이다`),r={};for(let[e,n]of Object.entries(Ys(t.stages,`장면 기록`)))Object.hasOwn(ji,e)&&(r[e]=tc(n));let i={v:Xs(t.v,0,1e6,`판`),rulesVersion:Xs(t.rulesVersion??0,0,1e6,`규칙 판`),savedAt:Xs(t.savedAt,0,Date.now(),`저장한 때`),scene:n,at:$s(t.at,`보리`),heading:Xs(t.heading,-100,100,`방향`),life:Xs(t.life,0,20,`생명력`),magic:Xs(t.magic,0,20,`마법`),flags:Qs(t.flags,`이야기`),done:t.done===void 0?[]:Qs(t.done,`규칙`),stages:r};if(t.time!==void 0&&(i.time=Xs(t.time,0,24,`시각`)),typeof t.weather==`string`&&Ks.has(t.weather)&&(i.weather=t.weather),t.stats!==void 0){let e=Ys(t.stats,`기록`),n={};for(let t of[`time`,`robots`,`crates`,`deaths`,`balls`,`barks`,`sniffs`,`targets`,`pushes`,`again`])e[t]!==void 0&&(n[t]=Xs(e[t],0,1e9,`기록`));e.ach!==void 0&&(n.ach=Qs(e.ach,`업적`).filter(e=>Ps.some(t=>t.id===e))),e.best!==void 0&&(n.best=Object.fromEntries(Object.entries(Ys(e.best,`최고 기록`)).filter(([e])=>/^[a-z0-9]{1,12}$/.test(e)).map(([e,t])=>[e,Xs(t,0,1e6,`최고 기록`)]))),i.stats=n}if(t.wallet!==void 0){let e=Ys(t.wallet,`지갑`),n=Ys(e.bag??{},`가방`);i.wallet={shells:Math.floor(Xs(e.shells,0,1e6,`조가비`)),bag:{}};for(let e of[`potionLife`,`potionMagic`,`tuft`])n[e]!==void 0&&(i.wallet.bag[e]=Math.floor(Xs(n[e],0,999,`가방`)))}return i}function rc(e){if(e.length>Ws)return{error:`저장 파일이라기엔 너무 크다`};let t;try{t=JSON.parse(e)}catch{return{error:`읽을 수 없는 파일이다(깨졌거나 저장 파일이 아니다)`}}try{let e=Ys(t,`저장`);(e.app!==Hs||e.kind!==Us)&&Js(`이 게임의 저장 파일이 아니다`);let n=Ys(e.data,`저장`);typeof n.rulesVersion==`number`&&n.rulesVersion>Br&&Js(`이 게임보다 새 판에서 만든 저장이다 — 새로고침으로 게임을 먼저 올리자`);let r=Fr(nc(n),Ni,Br,ji);return r?{data:r,about:`${new Date(r.savedAt).toLocaleDateString(`ko-KR`,{month:`long`,day:`numeric`})}, ${ji[r.scene].name} — ${Ii(e=>r.flags.includes(e))}`}:{error:`이 게임에서 쓸 수 없는 저장이다`}}catch(e){return{error:e instanceof qs?e.message:`읽을 수 없는 파일이다`}}}function ic(e){let t=Xo(e);if(!t)return null;try{return JSON.stringify({app:Hs,kind:Us,at:new Date().toISOString(),data:JSON.parse(t)})}catch{return null}}function ac(e){let t=ic(e);if(!t)return!1;let n=document.createElement(`a`),r=URL.createObjectURL(new Blob([t],{type:`application/json`})),i=new Date;return n.href=r,n.download=`bori-${e}-${i.getFullYear()}${String(i.getMonth()+1).padStart(2,`0`)}${String(i.getDate()).padStart(2,`0`)}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4),!0}function oc(e,t){return e>=1&&e<=3&&Zo(e,JSON.stringify(t))}function sc(){return new Promise(e=>{let t=document.createElement(`input`);t.type=`file`,t.accept=`.json,application/json`,t.id=`savefile`,t.style.display=`none`,document.getElementById(`savefile`)?.remove(),document.body.append(t),t.addEventListener(`change`,()=>{let n=t.files?.[0];if(t.remove(),!n)return e(null);n.slice(0,0xf4241).text().then(e,()=>e(``))}),t.addEventListener(`cancel`,()=>(t.remove(),e(null))),t.click()})}var cc={garden:{at:[9.5,12.5],heading:Math.PI},harbor:{at:[2.2,10.5],heading:Math.PI/2},island:{at:[10.5,16.5],heading:Math.PI},factory:{at:[9,14.2],heading:Math.PI},windhill:{at:[16.4,10.5],heading:-Math.PI/2},desert:{at:[24.2,10.5],heading:-Math.PI/2},forest:{at:[1.6,8.5],heading:Math.PI/2},snowmount:{at:[11.5,20.2],heading:Math.PI},cloudfield:{at:[11.5,20.2],heading:Math.PI}},lc=e=>`${Math.round(e*100)}%`,uc=(e,t)=>Math.round((e+t*.1)*10)/10;function dc(e,t){let n=!1,r=0,i=0,a=null,o=()=>i||t.slot(),s=e=>{i=(o()-1+e+3)%3+1,a&&c()},c=()=>l.note(`${a.about} · ${Yo(o())?`${o()}번 칸의 저장을 덮어쓴다`:`빈 ${o()}번 칸에 넣는다`} — 한 번 더 누르면 가져온다`),l=new Ss(e,[{label:`음악 음량`,value:()=>lc(t.music().volume),change:e=>t.music().setVolume(uc(t.music().volume,e))},{label:`효과음 음량`,value:()=>lc(t.sound().sfxVolume),change:e=>{t.sound().setSfxVolume(uc(t.sound().sfxVolume,e)),t.sound().play(`pickup`)}},{label:`미니맵`,value:()=>t.minimap().visible?`켬`:`끔`,change:()=>t.minimap().toggle()},{label:`조작 방식`,value:()=>t.tank()?`탱크(원작식)`:`화면 기준`,change:()=>t.toggleTank()},{label:`난이도`,value:()=>Ze.now.name,change:e=>{Ze.change(e),l.note(Ze.now.note)}},...dn?[]:[{label:`키 안내`,value:()=>t.keysShown()?`보임`:`숨김`,change:()=>t.toggleKeys()}],{label:`글자 크기`,value:()=>Gi.sizeName,change:e=>Gi.changeSize(e)},{label:`움직임 줄이기`,value:()=>Gi.calm?`켬`:`끔`,change:()=>{Gi.toggleCalm(),l.note(`화면 흔들림 · 번쩍임 · 깜박임을 없앤다`)}},{label:`빠르게 누르기`,value:()=>Gi.hold?`누르고 있기`:`여러 번 누르기`,change:()=>{Gi.toggleHold(),l.note(`줄다리기에서 Space를 누르고만 있어도 당긴다`)}},{label:`장면 연출`,value:()=>t.cut().enabled?`보기`:`건너뛰기`,change:()=>t.cut().toggle()},{label:`도움말 팁`,value:()=>t.tips().enabled?`켬`:`끔`,change:()=>t.tips().toggle()},...rn.canBuzz?[{label:`진동`,value:()=>rn.haptic?`켬`:`끔`,change:()=>rn.toggleHaptic()}]:[],{label:`그래픽 품질`,value:t.qualityLabel,change:()=>t.toggleQuality()},{label:`빠른 이동`,value:()=>{let e=t.fastTargets();return t.canFast()?e.length?(r%=e.length,ji[e[r]].name):`가 본 곳 없음`:`지금은 못 함`},change:e=>{let n=t.fastTargets().length;n&&(r=(r+e+n)%n)},run:()=>{let e=t.fastTargets();!t.canFast()||!e.length?l.note(t.canFast()?`아직 가 본 다른 곳이 없다`:`지금은 빠른 이동을 할 수 없다`):(l.close(),t.fastTravel(e[r%e.length]))}},{label:`저장하기`,run:()=>{t.save(),l.note(`${t.slot()}번 칸에 저장했다`)}},{label:`불러오기`,run:()=>{l.close(),t.load()}},{label:`저장을 파일로 꺼내기`,value:()=>`${o()}번 칸`,change:s,run:()=>{o()===t.slot()&&t.save(),l.note(ac(o())?`${o()}번 칸을 파일로 내려받았다`:`${o()}번 칸은 비어 있다`)}},{label:`파일에서 가져오기`,value:()=>`${o()}번 칸`,change:s,run:()=>{if(a){let{data:e}=a;return a=null,oc(o(),e)?o()===t.slot()?(l.close(),t.load()):l.note(`${o()}번 칸에 넣었다 — 타이틀에서 고르면 이어 한다`):l.note(`저장하지 못했다 — 브라우저 저장소가 막혀 있다`)}sc().then(e=>{if(e===null||!l.active)return;let t=rc(e);if(`error`in t)return l.note(`가져오지 못했다: ${t.error}. 지금 저장은 그대로다`);a=t,c()})}},{label:`타이틀로`,run:()=>{n&&location.reload(),n=!0,l.note(`한 번 더 누르면 타이틀로 간다 — 저장하지 않은 진행은 사라진다`)}},{label:`기록 · 업적`,run:()=>{l.close(),t.openRecords()}},{label:`놀이 수첩`,run:()=>{l.close(),t.openNotebook()}},...Yi.possible?[{label:`오프라인 준비`,value:()=>Yi.label,run:()=>{Yi.fetchAll(),l.note(`모든 장면을 미리 받는다(약 25MB) — 다 받으면 인터넷 없이도 끝까지 할 수 있다`)}}]:[],{label:`닫기`,run:()=>l.close()}]),u=l.open.bind(l);return l.open=()=>{n=!1,a=null,i=0,u()},l}function fc(e){let t=Jo(e,Ni,Br,ji);return t?{title:`이어 하기 — ${ji[t.scene].name}`,detail:`생명력 ${t.life} · ${$o(t.savedAt)} 저장 · ${Ii(e=>t.flags.includes(e))}`,empty:!1}:Yo(e)?{title:`새로 시작`,detail:`읽을 수 없는 저장(깨졌거나 이 게임보다 새 판) — 새로 시작하면 덮어쓴다`,empty:!1}:{title:`새로 시작`,detail:`빈 칸`,empty:!0}}function pc(){let e=0,t=-1;for(let n=1;n<=3;n++){let r=Jo(n,Ni,Br,ji);r&&r.savedAt>t&&(e=n-1,t=r.savedAt)}return e}var mc=e=>[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`,`ch7`].some(e.has),hc=[`fix:sunflower`,`fix:bench`,`fix:lamp`,`fix:pots`,`fix:flowers`],gc=[{id:`move`,when:e=>e.playTime>1,text:e=>e.touch?`왼쪽 아래 조이스틱으로 걷는다. 오른쪽 "행동" 버튼으로 말을 걸거나 살펴본다`:`↑ ↓로 앞뒤로 걷고 ← →로 돈다. C를 누르면 누른 방향으로 걷는 방식으로 바뀐다`},{id:`talk`,when:e=>e.playTime>12&&!e.has(`quest`),text:e=>e.touch?`고슴도치 정원사 토비에게 가까이 가서 "행동"을 누르면 말을 건다`:`고슴도치 정원사 토비에게 가까이 가서 Space를 누르면 말을 건다`},{id:`modes`,when:e=>e.has(`quest`)&&!e.has(`has:key`),text:e=>e.touch?`"행동" 버튼을 길게 누르면 행동 모드 넷이 펼쳐진다 — 손가락을 끌어 고른다. 공격 모드의 "행동"은 박치기. 상자를 부숴 보자`:`1~4로 행동 모드를 바꾼다. 3 공격 모드에서 Space는 박치기 — 상자를 부숴 보자`},{id:`ball`,when:e=>e.has(`has:key`)||e.playTime>90,text:e=>e.touch?`"공" 버튼으로 테니스공을 던진다. 행동 모드마다 날아가는 모양이 다르다`:`F로 테니스공을 던진다. 행동 모드마다 날아가는 모양이 다르다 — 운동 모드는 높이, 공격 모드는 멀리 낮게`},{id:`bark`,when:e=>e.enemiesNear||e.playTime>60,text:e=>e.touch?`"짖기" 버튼으로 짖으면 둘레 늑대의 잿빛이 털린다. 하지만 멀리까지 들려서 다른 늑대도 온다`:`R로 짖으면 둘레 늑대의 잿빛이 털린다. 하지만 멀리까지 들려서 다른 늑대도 온다`},{id:`sniff`,when:e=>e.has(`has:sniff`),text:e=>e.touch?`"냄새" 버튼을 누르면 가까운 물건 쪽으로 냄새 줄기가 이어진다. 숨은 조가비를 찾아보자`:`G로 냄새를 맡으면 가까운 물건 쪽으로 냄새 줄기가 이어진다. 숨은 조가비를 찾아보자`},{id:`enemy`,when:e=>e.enemiesNear,text:e=>e.touch?`잿빛 늑대는 보면 쫓아온다. 은밀 모드에서 "행동"을 누르고 있으면 숨는다`:`잿빛 늑대는 보면 쫓아온다. 4 은밀 모드에서 Space를 누르고 있으면 숨고, 웅크려 걸으면 들키기 어렵다`},{id:`life`,when:e=>e.life<=3,text:()=>`생명력이 낮다! 상자를 부수면 하트가 나오기도 한다. 쓰러지면 마지막으로 도착한 곳에서 다시 시작한다`},{id:`save`,when:e=>e.scene!==`garden`,text:e=>e.touch?`새 장소에 도착하면 자동 저장된다. ☰ 메뉴에서 직접 저장할 수도 있다`:`새 장소에 도착하면 자동 저장된다. Esc 메뉴나 K로 직접 저장할 수도 있다`},{id:`night`,when:e=>e.night,text:()=>`밤이 되었다. 밤에는 잿빛 늑대가 멀리 보지 못한다. 등불이 있으면 어두운 곳이 밝아진다`},{id:`rebuild`,when:e=>e.has(`kong`)&&e.shells>=14&&!hc.every(e.has),text:()=>`조가비가 모였다. 정원 연못가의 막내 햄스터 콩에게 보태면 들판에 해바라기 · 쉼터 · 등불이 생긴다`},{id:`dye`,when:e=>e.has(`has:charm`)&&e.greyScarf&&mc(e)&&e.shells>=8,text:()=>`보리의 회색 목도리 — 핍네 집 오라 할머니가 다리에 돌아온 빛깔로 물들여 준다`},{id:`shop:desert`,when:e=>e.scene===`desert`&&e.playTime>0,text:()=>`사막 북동쪽의 미어캣 틱이 잡화를 판다 — 냄새를 더 멀리 맡는 모래 안경, 마법을 늘리는 사막 부적`},{id:`shop:snowmount`,when:e=>e.scene===`snowmount`,text:()=>`오두막 동쪽 구조대원 하늘이 구조대 물품을 판다 — 짖기를 더 자주 하는 호루라기, 생명력이 저절로 차는 담요`},{id:`map`,when:e=>e.playTime>150,text:e=>e.touch?`오른쪽 위 미니맵의 노란 칸이 출구다. ☰ 메뉴에서 소리 · 미니맵을 바꿀 수 있다`:`오른쪽 위 미니맵의 노란 칸이 출구다. V 미니맵 · H 조작 안내 · Esc 메뉴`}],_c=`lba-web-tips`,vc=7,yc=4,bc=class{el;enabled=localStorage.getItem(_c)!==`0`;timer=0;constructor(e){this.el=e}toggle(){return this.enabled=!this.enabled,localStorage.setItem(_c,this.enabled?`1`:`0`),this.enabled||this.el.classList.remove(`show`),this.enabled}update(e,t,n,r){if(t)return;if(this.timer-=e,this.el.classList.contains(`show`)){this.timer<=0&&(this.el.classList.remove(`show`),this.timer=yc);return}if(!this.enabled||this.timer>0)return;this.timer=1;let i=n(),a=gc.find(e=>!i.has(`tip:${e.id}`)&&e.when(i));a&&(r(a.id),this.el.innerHTML=`<b>도움말</b> ${a.text(i)}`,this.el.classList.add(`show`),this.timer=vc)}},xc=e=>[`ham1`,`ham2`,`ham3`].some(t=>e.has(`freed:${t}`)),Sc=[{id:`walk`,text:e=>e?`왼쪽 아래를 밀면 걷는다`:`↑ ↓ 로 걷고 ← → 로 돈다`,stuck:e=>e?`손가락을 떼지 말고 가고 싶은 쪽으로 밀어 보자`:`돌기가 어색하면 C — 누른 쪽으로 바로 걷는다`,at:e=>e.npc(`toby`),done:(e,t)=>e.walked-t.walked>1.2||e.has(`quest`)},{id:`talk`,text:e=>e?`빛나는 고리 곁에서 "행동" — 말을 건다`:`빛나는 고리 곁에서 Space — 말을 건다`,at:e=>e.npc(`toby`),done:e=>e.has(`quest`)},{id:`k9`,text:e=>e?`모래길을 걷는 경비견 K-9에게 가서 말을 걸자`:`모래길을 걷는 경비견 K-9에게 가서 Space`,at:e=>e.npc(`guard`),done:e=>e.has(`has:bark`)},{id:`bark`,text:e=>e?`"짖기"를 눌러 한 번 짖어 보자`:`R — 한 번 짖어 보자`,done:(e,t)=>e.barks>t.barks||xc(e)},{id:`ball`,text:e=>e?`"공" — 테니스공을 던져 보자. 손으로 돌아온다`:`F — 테니스공을 던져 보자. 손으로 돌아온다`,done:(e,t)=>e.balls>t.balls||xc(e)},{id:`run`,text:e=>e?`"행동"을 길게 눌러 운동 모드를 골라 보자 — 달린다`:`2 — 운동 모드로 달려 보자 (1은 다시 걷기)`,stuck:e=>e?`길게 누른 채 손가락을 "운동" 쪽으로 끌었다가 뗀다`:`숫자 키 2를 누른 뒤 걸어 보자`,done:e=>e.mode===`athletic`||xc(e)},{id:`grey`,text:e=>e?`남쪽 꽃밭 — 잿빛 햄스터 곁에서 "짖기"로 잿빛을 털어 주자`:`남쪽 꽃밭 — 잿빛 햄스터 곁에서 R, 잿빛을 털어 주자`,stuck:()=>`셋 가운데로 들어가 짖으면 한꺼번에 털린다`,at:()=>[5.5,17.6],done:e=>xc(e)}],Cc=[`move`,`talk`,`modes`,`ball`,`bark`],wc=class{el;onDone;beacon=new O;ring;arrow;now=null;base=null;t=0;html=``;cheer=0;constructor(e,t){this.el=e,this.onDone=t;let n=new l({color:0xffd45a,transparent:!0,opacity:.85,depthWrite:!1});this.ring=new o(new u(.62,.78,40).rotateX(-Math.PI/2),n),this.arrow=new o(new C(.16,.32,4).rotateX(Math.PI),new l({color:0xffd45a})),this.beacon.add(this.ring,this.arrow),this.beacon.visible=!1}get current(){return this.now?.id??null}update(e,t,n,r,i,a){if(!t)return this.now&&this.hide(),this.now=null,!1;let o=r();if(o.scene!==`garden`||o.has(`done`))return this.end(i),!1;if(n)return this.el.classList.remove(`show`),this.beacon.visible=!1,!0;if(this.cheer>0){if(this.cheer-=e,this.cheer>0)return!0;this.now=null}if(!this.now){let e=Sc.find(e=>!o.has(`les:${e.id}`));if(!e)return this.end(i),!1;this.now=e,this.base={...o},this.t=0}if(this.t+=e,this.now.done(o,this.base))return i(`les:${this.now.id}`),this.el.innerHTML=this.html=`<b class="ok">✔</b> ${this.now.text(o.touch)}`,this.el.classList.add(`show`,`lesson`,`ok`),this.beacon.visible=!1,this.cheer=1.3,this.onDone(),!0;let s=`<b>해 보기</b> ${this.now.text(o.touch)}${this.t>12&&this.now.stuck?`<small>${this.now.stuck(o.touch)}</small>`:``}`;this.html!==s&&(this.el.innerHTML=this.html=s),this.el.classList.add(`show`,`lesson`),this.el.classList.remove(`ok`);let c=this.now.at?.(o);if(this.beacon.visible=!!c,c){let[e,t]=Array.isArray(c)?c:[c.x,c.z],n=a(e,t);this.beacon.position.set(e,Number.isFinite(n)?n:0,t),this.ring.position.y=.04,this.ring.scale.setScalar(1+Math.sin(this.t*4)*.08),this.arrow.position.y=2.5+Math.sin(this.t*4)*.12}return!0}hide(){this.el.classList.remove(`show`,`lesson`,`ok`),this.beacon.visible=!1}end(e){this.hide(),this.now=null,e(`les:end`);for(let t of Cc)e(`tip:${t}`)}},Tc=700,Ec=13,Dc=9,Oc=class{points;pos;speed;phase;constructor(){this.pos=new Float32Array(Tc*3),this.speed=new Float32Array(Tc),this.phase=new Float32Array(Tc);for(let e=0;e<Tc;e++)this.pos[e*3]=(Math.random()*2-1)*Ec,this.pos[e*3+1]=Math.random()*Dc,this.pos[e*3+2]=(Math.random()*2-1)*Ec,this.speed[e]=.8+Math.random()*.8,this.phase[e]=Math.random()*Math.PI*2;let e=new Ee;e.setAttribute(`position`,new he(this.pos,3));let t=new s({color:0xffffff,size:.09,transparent:!0,opacity:.9,depthWrite:!1,fog:!1});this.points=new re(e,t),this.points.frustumCulled=!1,this.points.visible=!1}update(e,t,n,r,i){if(this.points.visible=t,!t)return;this.points.position.set(n.x,0,n.z);let a=.4+r*3.5;for(let t=0;t<Tc;t++){let n=t*3;this.pos[n]+=(Math.sin(i*1.3+this.phase[t])*.3+a)*e,this.pos[n+1]-=this.speed[t]*(1+r)*e,this.pos[n+2]+=(Math.cos(i*1.1+this.phase[t])*.3-a*.4)*e,this.pos[n+1]<0&&(this.pos[n+1]+=Dc),this.pos[n]>Ec&&(this.pos[n]-=26),this.pos[n+2]<-13&&(this.pos[n+2]+=26),this.pos[n+2]>Ec&&(this.pos[n+2]-=26)}this.points.geometry.attributes.position.needsUpdate=!0}},kc={toFoot:1.6,climb:8,white:1.6},Ac=[{at:4,who:`mom`,caption:`멀리서 — "보리야—"`},{at:5.6,who:`child`,caption:`멀리서 — "보리야! 여기야!"`},{at:7.4,who:`dad`,caption:`멀리서 — "잘 왔다, 보리야."`}],jc=Math.PI*.42,Mc=class{d;active=!1;t=0;from=new D;center=new D;radius=8;nextVoice=0;sparkle=0;done=()=>{};constructor(e){this.d=e}start(e,t){this.active=!0,this.t=0,this.nextVoice=0,this.sparkle=0,this.done=t,this.from.copy(this.d.player.position),this.center.set(e.at[0],0,e.at[1]),this.radius=e.radius+.02}onArch(e,t,n){let r=this.radius*Math.cos(e),i=this.radius*Math.sin(e),a=Math.SQRT1_2;return n.set(this.center.x+r*a+t*a,i,this.center.z-r*a+t*a)}update(e){if(!this.active)return;this.t+=e;let{player:t,iso:n,effects:r,sound:i,fade:a,toast:o}=this.d,s=this.t,c=new D,l=Math.atan2(Math.SQRT1_2,-Math.SQRT1_2),u=Math.PI;if(s<kc.toFoot){let n=this.onArch(Math.PI,0,new D),r=s/kc.toFoot;c.lerpVectors(this.from,n,r),c.y=0,t.ride(c,Math.atan2(n.x-this.from.x,n.z-this.from.z),e,1.2)}else{let n=Math.min(1,(s-kc.toFoot)/kc.climb),r=n*n*(3-2*n);u=Math.PI+(jc-Math.PI)*r,this.onArch(u,0,c),t.ride(c,l,e,n<1?1.1:0)}let d=this.d.jae();if(d){let t=s<kc.toFoot?c.clone().add(new D(-.7,0,.7)):this.onArch(Math.min(Math.PI,u+.07),.55,new D);d.puppet(t,l,1.1,e)}for(n.recenter(),n.setView(13+5*Math.min(1,s/(kc.toFoot+kc.climb))),this.sparkle-=e,this.sparkle<=0&&s>kc.toFoot&&(this.sparkle=.35,r.sparkle(c));this.nextVoice<Ac.length&&s>=Ac[this.nextVoice].at;){let e=Ac[this.nextVoice++];i.callName(e.who),o(e.caption)}let f=kc.toFoot+kc.climb;s>=f&&!a.classList.contains(`white`)&&a.classList.add(`white`,`on`),s>=f+kc.white&&(this.active=!1,this.d.jae()?.release(),n.setView(13),this.done())}},Nc=e=>window.innerWidth<window.innerHeight?e*1.5:e,Pc=`lba-web-cuts`,Fc=class{d;active=!1;enabled=!0;roll=null;def=null;t=0;next=0;done=()=>{};walks=new Map;used=new Map;extras=new Map;gem=null;cam=null;home=13;textEnd=0;askT=0;speed=0;constructor(e){this.d=e;try{this.enabled=localStorage.getItem(Pc)!==`0`}catch{}e.el.innerHTML=`<i></i><svg viewBox="-110 -110 220 116"></svg><p></p><button type="button">건너뛰기 ▸▸</button><i></i>`,e.el.querySelector(`button`).addEventListener(`click`,()=>(this.roll??(()=>this.skip()))())}toggle(){this.enabled=!this.enabled;try{localStorage.setItem(Pc,this.enabled?`1`:`0`)}catch{}return this.enabled}get music(){return this.def?.music}start(e,t=()=>{}){if(!this.enabled||this.active)return t();this.active=!0,this.def={...e,beats:[...e.beats].sort((e,t)=>e.at-t.at)},this.t=this.next=this.textEnd=this.askT=this.speed=0,this.done=t,this.walks.clear(),this.used.clear(),this.cam=null,this.home=this.d.iso.viewHeight,this.d.iso.held=!0,document.body.classList.add(`cutting`),this.caption(``),this.arch(-1);for(let t of e.extras??[])this.extras.set(t.id,this.d.extra(t))}skip(){if(!this.active||!this.def)return;for(;this.next<this.def.beats.length;this.next++){let e=this.def.beats[this.next];`walk`in e&&e.walk===`me`?this.walks.set(`me`,{from:new D,to:e.to,t:1,over:1,run:!1}):`face`in e&&e.face===`me`&&this.turn(`me`,e.to)}let e=this.walks.get(`me`);e&&this.d.player.position.set(e.to[0],this.top(e.to[0],e.to[1]),e.to[1]),this.finish()}press(e){if(!(this.t<.4)){if(e&&this.roll)return this.roll();if(e||this.roll||this.askT>0)return this.skip();this.askT=2.5,this.d.el.classList.add(`ask`)}}finish(){let{player:e,iso:t,fade:n}=this.d;this.active=!1,this.def=null,e.unpose();for(let[e,t]of this.used){let n=this.d.npc(e);n&&(n.puppet(t.p,t.h,0,0),n.release())}for(let e of this.extras.values())this.d.drop(e);this.extras.clear(),this.gem?.mesh.removeFromParent(),this.gem=null,this.arch(-1),n.classList.remove(`on`,`white`),t.held=!1,t.setView(this.home),t.recenter(),this.d.el.classList.remove(`ask`),this.caption(``),document.body.classList.remove(`cutting`);let r=this.done;this.done=()=>{},r()}top(e,t){let n=this.d.world().topAt(e,t);return Number.isFinite(n)?n:0}npc(e){return this.extras.get(e)??this.d.npc(e)}where(e){return e===`me`?this.d.player.position:this.npc(e)?.position}take(e){let t=this.npc(e);return t&&!this.used.has(e)&&!this.extras.has(e)&&this.used.set(e,{p:t.position.clone(),h:t.heading}),t}arch(e){let t=this.d.el.querySelector(`svg`);if(t.classList.toggle(`on`,e>=0),e<0)return;let n=this.d.lit(),r=e=>`#${e.toString(16).padStart(6,`0`)}`;t.innerHTML=j.map((t,i)=>{let a=100-i*8,o=(e,t=``)=>`<path class="${t}" d="M${-a} 0A${a} ${a} 0 0 1 ${a} 0" pathLength="1" fill="none" stroke="${e}" stroke-width="7.4"/>`;return o(`#6a6d76`)+(i===e?o(r(t.color),`new`):n[i]?o(r(t.color)):``)}).join(``)}turn(e,t){if(e===`me`)this.d.player.heading=t;else{let n=this.take(e);n&&(n.heading=t)}}caption(e,t=``){let n=this.d.el.querySelector(`p`);if(n.textContent=e?this.d.text(e):``,e&&t){let e=document.createElement(`b`);e.textContent=t,n.prepend(e)}n.classList.toggle(`on`,!!e)}run(e){let{player:t,iso:r,sound:i,effects:a,fade:s}=this.d;if(`cam`in e){let t=new D(e.cam[0],e.y??this.top(e.cam[0],e.cam[1]),e.cam[1]);this.cam={from:r.target.clone(),to:t,v0:r.viewHeight,v1:e.view?Nc(e.view):r.viewHeight,t:0,over:e.over??0}}else if(`follow`in e)this.cam={from:r.target.clone(),to:new D,v0:r.viewHeight,v1:e.view?Nc(e.view):r.viewHeight,t:0,over:e.over??0,on:e.follow};else if(`text`in e)this.caption(e.text,e.who),this.textEnd=this.t+e.for;else if(`walk`in e){let t=this.where(e.walk);if(!t)return;e.walk!==`me`&&this.take(e.walk),this.walks.set(e.walk,{from:t.clone(),to:e.to,t:0,over:e.over,run:!!e.run})}else if(`face`in e)this.turn(e.face,e.to);else if(`clip`in e){let n=e.clip===`me`?t:this.npc(e.clip);e.name===`Wag`||e.name===`Perk`||e.name===`Spin`?n?.gesture(e.name):n?.emote(e.name)}else if(`mark`in e){let t=this.where(e.mark);t&&this.d.mark(t,e.icon,e.mark===`me`?1.45:this.npc(e.mark).tall)}else if(`pose`in e)e.pose===`lie`?t.playDeath():t.unpose(!0);else if(`sound`in e)i.play(e.sound);else if(`sparkle`in e)a.sparkle(new D(e.sparkle[0],e.y??this.top(e.sparkle[0],e.sparkle[1])+.6,e.sparkle[1]));else if(`fade`in e)s.classList.toggle(`white`,e.fade===`white`||e.fade===`clear`&&s.classList.contains(`white`)),s.classList.toggle(`on`,e.fade!==`clear`);else if(`gem`in e){let t=typeof e.from==`string`?this.where(e.from)?.clone().add(new D(0,1.5,0)):new D(...e.from);if(!t)return;let r=new o(new n(.2),new l({color:e.gem})),i=new o(new S(.34,14,10),new l({color:e.gem,transparent:!0,opacity:.3,depthWrite:!1}));r.add(i),this.gem?.mesh.removeFromParent(),this.gem={mesh:r,t:0,from:t,spark:0},this.d.scene().add(r)}else`rainbow`in e?this.arch(e.rainbow):`call`in e&&this.d.call(e.call)}update(e){if(!this.active||!this.def)return;for(this.t+=e;this.next<this.def.beats.length&&this.def.beats[this.next].at<=this.t;)this.run(this.def.beats[this.next++]);this.textEnd&&this.t>=this.textEnd&&(this.textEnd=0,this.caption(``)),this.askT>0&&(this.askT-=e)<=0&&this.d.el.classList.remove(`ask`);let{player:t,iso:n}=this.d;this.speed=0;let r=new D;for(let[n,i]of this.walks){i.t=Math.min(i.over,i.t+e);let a=i.over?i.t/i.over:1;r.set(i.from.x+(i.to[0]-i.from.x)*a,0,i.from.z+(i.to[1]-i.from.z)*a),r.y=this.top(r.x,r.z);let o=i.to[0]-i.from.x,s=i.to[1]-i.from.z,c=a<1?Math.hypot(o,s)/i.over:0,l=Math.hypot(o,s)>.05?Math.atan2(o,s):void 0;if(n===`me`)this.speed=c,t.position.copy(r),l!==void 0&&(t.heading=l);else{let t=this.npc(n);t?.puppet(r,l??t.heading,c,e)}a>=1&&this.walks.delete(n)}t.ride(t.position.clone(),t.heading,e,this.speed);for(let t of[...this.used.keys(),...this.extras.keys()])if(!this.walks.has(t)){let n=this.npc(t);n?.puppet(n.position.clone(),n.heading,0,e)}let i=this.gem;i&&(i.t+=e,i.mesh.position.copy(i.from),i.mesh.position.y+=.35*i.t+.42*i.t*i.t,i.mesh.rotation.y+=e*4,(i.spark-=e)<=0&&(i.spark=.16,this.d.effects.sparkle(i.mesh.position)),i.mesh.position.y>i.from.y+14&&(i.mesh.removeFromParent(),this.gem=null));let a=this.cam;if(a){a.t=Math.min(a.over,a.t+e);let t=a.over?a.t/a.over:1,r=t*t*(3-2*t);n.target.lerpVectors(a.from,a.on?this.where(a.on)??a.from:a.to,r),n.setView(a.v0+(a.v1-a.v0)*r)}this.t>=this.def.len&&this.finish()}},Ic=(e,t,n,r=`me`)=>[{at:e,gem:j[t].color,from:r},{at:e+2,rainbow:t},{at:e+2,call:`bridge`},{at:e+2.4,text:n,for:3.6}],Lc={prologue:{music:`prologue`,len:33,beats:[{at:0,fade:`white`},{at:0,pose:`lie`},{at:0,cam:[6.5,10.5],view:5.5},{at:.4,text:`…따뜻하다.`,for:2.2},{at:2.6,fade:`clear`},{at:3.4,text:`풀 냄새가 난다. 햇볕이 등을 쓰다듬는다.`,for:3},{at:6.8,pose:`rise`},{at:7.2,text:`몸이 가볍다. 늘 시리던 뒷다리가 하나도 아프지 않다.`,for:3.8},{at:10.6,face:`me`,to:Math.PI/4},{at:11.2,text:`목에는 그 아이가 매어 준 낡은 목도리. …그런데 빛깔이 없다.`,for:4},{at:15.2,face:`me`,to:Math.PI},{at:15.4,cam:[11.5,-4],view:20,over:3},{at:16.4,text:`북쪽 하늘에 커다란 다리가 걸려 있다. 무지개다.`,for:3.2},{at:19.8,text:`하지만 빛깔이 모두 바래, 잿빛뿐이다.`,for:3},{at:22.8,cam:[5.5,17],view:9,over:2.4},{at:23.8,text:`꽃밭에도 잿빛 안개가 내려앉았다. …저 안에 누가 있다.`,for:3.6},{at:27.4,cam:[8,10.5],view:8,over:1.8},{at:23.8,clip:`me`,name:`Perk`},{at:28.6,clip:`toby`,name:`Wave`},{at:28.6,mark:`toby`,icon:`!`},{at:30.4,clip:`me`,name:`Wag`},{at:28.8,text:`꽃을 돌보던 누군가가 이쪽을 보고 손을 흔든다.`,for:3.4},{at:29.6,walk:`me`,to:[7,10.5],over:.8}]},ch1:{music:`climax`,len:14,beats:[{at:0,cam:[8.5,10.2],view:7,over:1},{at:.6,text:`붉은 빛 조각을 하늘에 대고 놓아주었다.`,for:2.8},{at:1,clip:`me`,name:`Yes`},{at:1.4,gem:j[0].color,from:`me`},{at:2.4,clip:`toby`,name:`Wave`},{at:2.6,clip:`me`,name:`Wag`},{at:4,cam:[11.5,-4],view:20,over:2.6},{at:4.6,text:`빛은 나무 위로, 북쪽 하늘로 날아간다.`,for:2.6},{at:7.4,call:`bridge`},{at:7.8,text:`잿빛 다리에 빨강이 번진다. 누군가를 그리워하는 마음의 빛깔이다.`,for:4.2},{at:12.2,cam:[8.5,10.2],view:9,over:1.6}]},ch2:{music:`climax`,len:14.5,extras:[{id:`x1`,look:`lion`,at:[16.8,7.4],heading:Math.PI/2},{id:`x2`,look:`lion`,at:[15.4,11.6],heading:Math.PI/2},{id:`x3`,look:`lion`,at:[16.4,13],heading:Math.PI/2}],beats:[{at:0,cam:[20.5,10.5],view:7,over:1},{at:.8,clip:`raham`,name:`Yes`},{at:.8,text:`사막의 왕이 천천히 고개를 숙였다. 태어나 처음이었다.`,for:3.2},{at:2,walk:`x1`,to:[20.6,8.5],over:3.6},{at:2.2,walk:`x2`,to:[19.3,11.6],over:3.6},{at:2.4,walk:`x3`,to:[20.5,12.4],over:3.6},{at:3,cam:[19.5,10.5],view:9,over:2},{at:4.2,text:`모래바람이 멎고, 되찾은 무리가 왕의 곁으로 걸어온다.`,for:3},{at:6.4,clip:`x1`,name:`Yes`},{at:6.4,mark:`raham`,icon:`♥`},{at:6.8,clip:`x3`,name:`Yes`},...Ic(7,1,`주황. 혼자 버티던 자존심이, 고맙다는 말이 되었다.`),{at:13.2,rainbow:-1}]},ch3:{music:`climax`,len:14,beats:[{at:0,cam:[9,4],view:12,over:1.4},{at:.8,text:`세 종소리가 겹치자, 언덕이 숨을 들이쉬었다.`,for:2.8},{at:3.6,cam:[9,3],view:9,y:2.4,over:2.2},{at:4,text:`끼익… 끼이익. 멈춰 있던 날개가 돈다.`,for:2.8},{at:6.4,clip:`mill`,name:`Dance`},{at:6.8,cam:[10.5,6.5],view:12,over:2.4},...Ic(7,2,`노랑. 언젠가 다시 분다고 믿고 기다린 마음의 빛깔이다.`,[9,6.2,3]),{at:13,rainbow:-1}]},ch4:{music:`climax`,len:15,extras:[{id:`x1`,look:`wolf`,at:[17,6],heading:Math.PI/2},{id:`x2`,look:`wild`,at:[16.2,8.6],heading:Math.PI/2},{id:`x3`,look:`wolf`,at:[17,11],heading:Math.PI/2}],beats:[{at:0,cam:[19.5,8.5],view:8,over:1},{at:.6,text:`덤불이 흔들리고, 숲의 늑대들이 하나둘 걸어 나온다.`,for:3},{at:.8,walk:`x1`,to:[19.2,7],over:2.4},{at:1,walk:`x2`,to:[18,8.6],over:2.2},{at:1.2,walk:`x3`,to:[19.2,10.2],over:2.4},{at:4,clip:`eunbit`,name:`Bark`},{at:4,sound:`howl`},{at:4.2,text:`은빛이 하늘로 고개를 든다. 무리가 따라 운다. …보리도.`,for:3.4},{at:5,clip:`x1`,name:`Bark`},{at:5.3,clip:`x3`,name:`Bark`},{at:5.6,clip:`me`,name:`Bark`},{at:5.6,sound:`howl`},{at:5.8,clip:`x2`,name:`Bark`},...Ic(7.8,3,`초록. 서로를 위해 서 주는 이들이, 무리다.`),{at:14,rainbow:-1}]},ch5:{music:`climax`,len:15,beats:[{at:0,cam:[8.7,14],view:8,over:1},{at:.6,text:`해가 바다 너머로 넘어가고, 섬이 어두워진다.`,for:2.8},{at:3.2,cam:[9,5],view:14,y:2,over:2.4},{at:3.8,text:`루가 렌즈를 끼운다. 딸깍.`,for:2.2},{at:6.2,sound:`restore`},{at:6.4,text:`빛이 밤바다를 한 바퀴 쓸고 지나간다. 길을 잃은 배들이 보게.`,for:3},...Ic(7.6,4,`파랑. 불이 꺼져도 자리를 지킨 마음의 빛깔이다.`,[9,6,4]),{at:13.8,rainbow:-1}]},ch6:{music:`climax`,len:15,extras:[{id:`x1`,look:`peng1`,at:[8.8,15],heading:-Math.PI/2},{id:`x2`,look:`peng2`,at:[9.2,16.6],heading:-Math.PI/2},{id:`x3`,look:`peng3`,at:[8.8,18],heading:-Math.PI/2}],beats:[{at:0,cam:[6.6,16.5],view:7.5,over:1},{at:.6,text:`아기 펭귄 셋이 뒤뚱뒤뚱 달려와 바우에게 안긴다.`,for:3.2},{at:.8,walk:`x1`,to:[6.5,15.6],over:2.6},{at:1,walk:`x2`,to:[6.9,16.6],over:2.8},{at:1.2,walk:`x3`,to:[6.3,17.5],over:2.8},{at:4,clip:`bau`,name:`Yes`},{at:4,mark:`bau`,icon:`♥`},{at:4.2,text:`눈보라가 잦아든다. 몇 해 만에 산꼭대기까지 훤하다.`,for:3},{at:4.4,cam:[8,14.5],view:12,over:2.4},...Ic(7.4,5,`남색. 내 것을 내어 누군가를 데운, 밤하늘의 빛깔이다.`),{at:13.8,rainbow:-1}]},ch7:{music:`climax`,len:17,beats:[{at:0,fade:`white`},{at:.4,text:`재를 감싸던 회오리가, 하얗게 흩어진다.`,for:2.6},{at:1.2,walk:`me`,to:[11.4,4.2],over:.1},{at:1.3,cam:[12,4],view:7},{at:1.6,face:`me`,to:Math.PI/2},{at:1.6,face:`jae7`,to:-Math.PI/2},{at:2.2,fade:`clear`},{at:3.4,text:`잿빛이 벗겨진 자리에, 따뜻한 갈색 털이 바람에 눕는다.`,for:3},{at:5.4,clip:`jae7`,name:`Yes`},{at:6.6,text:`꼬리가 한 번, 또 한 번 흔들린다. 자기 꼬리인 줄도 잊었던 것처럼.`,for:3.2},{at:6.8,clip:`jae7`,name:`Wag`},{at:8.2,clip:`me`,name:`Wag`},{at:8.2,mark:`jae7`,icon:`♥`},{at:9,cam:[12,-1],view:18,over:2.4},{at:9.4,gem:j[6].color,from:`jae7`},{at:11.2,call:`bridge`},{at:11.6,text:`보라. 용서의 빛깔이다. 무지개가… 다 켜졌다.`,for:4.2}]},ash1:{music:`prologue`,len:14.6,extras:[{id:`pup`,look:`jaepup`,at:[4.1,22.35],heading:Math.PI/4},{id:`kid`,look:`kid`,at:[16.5,21.5],heading:-Math.PI/2}],beats:[{at:0,fade:`black`},{at:.6,call:`ash:1`},{at:.6,cam:[4.5,22.3],view:6},{at:.9,fade:`clear`},{at:1.4,text:`비 오는 길가. 젖은 종이 상자 안에 작은 강아지가 있다.`,for:3},{at:4,call:`ash:walk`},{at:4.6,text:`발소리가 지나간다. 또 지나간다.`,for:2.8},{at:6,clip:`pup`,name:`Perk`},{at:7.2,walk:`kid`,to:[8.6,23.2],over:.01},{at:7.4,walk:`kid`,to:[5.2,23],over:2.2},{at:9.4,face:`kid`,to:-2.2},{at:9.6,mark:`kid`,icon:`!`},{at:10.2,call:`ash:umbrella`},{at:10.2,sound:`pickup`},{at:10.2,text:`한 아이가 멈춰 선다. 우산을 씌워 주고, 빗속으로 뛰어간다.`,for:3.6},{at:10.6,clip:`pup`,name:`Wag`},{at:11.4,walk:`kid`,to:[8.6,23.4],over:1.4,run:!0},{at:13.9,fade:`black`}]},ash2:{music:`prologue`,len:15.4,extras:[{id:`pup`,look:`jaepup`,at:[4.1,22.35],heading:Math.PI/4},{id:`kid`,look:`kid`,at:[16.5,21.5],heading:-Math.PI/2}],beats:[{at:0,fade:`black`},{at:.6,call:`ash:2`},{at:.6,cam:[4.5,22.3],view:5.8},{at:.9,fade:`clear`},{at:.6,walk:`kid`,to:[8.6,23.2],over:.01},{at:1,walk:`kid`,to:[5.2,23],over:2},{at:1.4,text:`다음 날도, 그다음 날도. 아이는 빵을 반으로 쪼갰다.`,for:3.2},{at:2,clip:`pup`,name:`Wag`},{at:3.1,face:`kid`,to:-2.2},{at:4,call:`ash:bread`},{at:4,sound:`pickup`},{at:4.2,mark:`pup`,icon:`♥`},{at:5.2,text:`내일 또 올게, 재.`,who:`아이`,for:3},{at:5.4,clip:`kid`,name:`Wave`},{at:8.4,text:`재. 이름이다. 누군가 지어 준, 하나뿐인 이름.`,for:3.4},{at:9,walk:`kid`,to:[8.6,23.2],over:2.4},{at:11.6,clip:`pup`,name:`Perk`},{at:12,text:`강아지는 남은 반쪽을 먹지 않았다. 내일 같이 먹으려고.`,for:2.8},{at:14.8,fade:`black`}]},ash3:{music:`prologue`,len:17,extras:[{id:`kid`,look:`kid`,at:[16.5,21.5],heading:-Math.PI/2}],beats:[{at:0,fade:`black`},{at:.6,call:`ash:3`},{at:.6,cam:[4.5,22.3],view:5.8},{at:.9,fade:`clear`},{at:.6,walk:`kid`,to:[8.6,23.2],over:.01},{at:1,walk:`kid`,to:[5.2,23],over:1.6,run:!0},{at:1.2,text:`아이가 파란 목줄을 쥐고 달려온다. 오늘은, 집에 데려갈 수 있는 날이다.`,for:3.4},{at:2.8,face:`kid`,to:-2.2},{at:4.8,mark:`kid`,icon:`?`},{at:5,text:`상자가 비어 있다.`,for:2.4},{at:7,call:`ash:dusk`},{at:7.6,text:`아이는 어두워질 때까지 기다렸다. 이름을 부르며.`,for:3.4},{at:8,clip:`kid`,name:`No`},{at:11,call:`ash:collar`},{at:11.4,text:`그날 강아지는, 늦는 아이를 찾으러 길을 건너고 있었다.`,for:4.4},{at:12.4,walk:`kid`,to:[8.6,23.2],over:3.4},{at:16.4,fade:`black`}]},ashend:{music:`climax`,len:18,beats:[{at:0,cam:[11,3],view:7,over:1},{at:.6,text:`받침 위의 기억이 하나씩 빛난다. 우산, 빵, 그리고 기다림.`,for:3.2},{at:.8,sparkle:[10.5,2.5],y:1},{at:1.6,sparkle:[12.5,2.5],y:1},{at:2.4,sparkle:[14.5,2.5],y:1},{at:.4,walk:`me`,to:[8.4,2.7],over:1.2},{at:1.7,face:`me`,to:-.85},{at:3.2,cam:[7.9,3.1],view:4,over:1.4},{at:4.2,mark:`ashpup`,icon:`?`},{at:4.2,clip:`ashpup`,name:`Perk`},{at:4.4,text:`…기다렸어? 나를?`,who:`작은 그림자`,for:3},{at:5,clip:`me`,name:`Yes`},{at:7.6,text:`나도… 기다렸는데. 우리, 길이 어긋난 거였구나.`,who:`작은 그림자`,for:3.4},{at:8,clip:`ashpup`,name:`Wag`},{at:9.4,mark:`ashpup`,icon:`♥`},{at:11,gem:9091327,from:`ashpup`},{at:11,sound:`rainbow`},{at:11.3,call:`ash:gone`},{at:11.2,call:`ash:warm`},{at:11.4,cam:[7,3.5],view:8,over:1.4},{at:11.4,text:`화로에서 잿빛이 걷히고, 처음으로 따뜻한 불이 붙는다.`,for:3},{at:14.4,cam:[13,4],view:12,over:1.8},{at:14.6,text:`벽에 걸린 잊힌 물건들도 하나씩 제 빛깔을 찾는다.`,for:3.2}]}},Rc=[[`mail:done`,`corgi`],[`mole:done`,`mole`],[`hen:done`,`hen`],[`camel:done`,`camel`],[`otter:done`,`otter`],[`sq:done`,`lumi`],[`turtle:done`,`neuru`],[`case:done`,`beagle`],[`hunt:done`,`cub`],[`acorn:done`,`squirrel`],[`chi:done`,`chihua`],[`kit:done`,`kitten`],[`beam:done`,`elephant`],[`snow:done`,`snowfox`]],zc=new Set([`toby`,`raham`,`eunbit`,`bau`,`guard`,`mina`,`beom`,`kong`,`jae7`,`mongsil`,`bunny`,`keeper`,`crane`,`dane`,`phoenix`,`dragon`,`sheep`]),Bc={owl_g:`owl`,dachs_b:`dachs`,raccoon_s:`raccoon`,byeol_l:`byeol`,mulgyeol_c:`mulgyeol`,tb1:`neuru`},Vc=16;function Hc(e){let t=[...Rc.filter(([t])=>e.has(t)).map(([,e])=>e),...Cs.filter(t=>Os(t,e)).map(e=>e.who)];return[...new Set(t.map(e=>Bc[e]??e))].filter(e=>!zc.has(e))}function Uc(e){return Hc(e).slice(0,Vc).map((e,t)=>{let n=Math.floor(t/8),r=t%8,i=12+(r%2?1:-1)*(2.6+Math.floor(r/2)*1.35)+(n?.6:0);return{id:`bye${t}`,look:e,at:[i,6.2+n*1.5+(r>>1)*.25],heading:Math.PI}})}var Wc={garden:[21.5,2],desert:[2,2.5],windhill:[1.5,12],forest:[1.5,8.5],harbor:[2,12],island:[10.5,12],snowmount:[4.5,17.5],cloudfield:[1.5,20]},Gc=6.4,Kc=(e,t,n,r,i,a=[],o=[],s=Gc)=>({scene:e,hour:t,away:Wc[e],cut:{len:s,extras:a,beats:[{at:0,fade:`black`},{at:0,cam:n,view:r*1.12},{at:.15,cam:n,view:r,over:s},{at:.35,fade:`clear`},{at:.7,text:i,for:s-1.4},...o,{at:s-.5,fade:`black`}]}}),qc=(e,t,n,r=.8)=>({id:`e_${e}_${t}`,look:e,at:[t,n],heading:r}),Jc=(e,t)=>`e_${e}_${t}`;function Yc(e,t){let n=Hc(e),r=[Kc(`garden`,10,[9,11.6],6.5,`토비의 꽃밭에는 이제 빛깔이 넘친다. 물 주기 당번은 콩. 하루도 거르지 않는다.`,[qc(`kong`,8.3,11.8,1.2),qc(`hamr1`,10.6,11.9,-.9)],[{at:1.4,clip:`toby`,name:`Wave`},{at:2.4,clip:Jc(`kong`,8.3),name:`Dance`},{at:2.6,mark:Jc(`kong`,8.3),icon:`♪`}]),Kc(`desert`,17.5,[20,10.6],7.5,`라함은 요즘 자주 묻는다. "도와줄 수 있겠느냐?" 무리는 그 말을 제일 좋아한다.`,[qc(`lion`,20.5,8.4,.4),qc(`lion`,19.6,11.6,1.6)],[{at:1.6,clip:`raham`,name:`Yes`},{at:2.6,mark:Jc(`lion`,19.6),icon:`♥`},{at:2.6,clip:Jc(`lion`,20.5),name:`Wag`}]),Kc(`windhill`,11,[9.8,5],11.5,`풍차는 바람이 불 때마다 노래한다. 하람은 이제, 기다리지 않는 날에도 날개를 닦는다.`,[],[{at:1.6,clip:`mill`,name:`Dance`},{at:1.8,mark:`mill`,icon:`♪`}]),Kc(`forest`,18.2,[19.6,8.6],6.5,`은빛 무리의 잠자리에는 늘 한 자리가 비어 있다. 누구 자리인지 묻는 늑대는 없다.`,[qc(`wolf`,18.6,7.4,.9),qc(`wild`,18.5,9.4,1.4),qc(`saesun`,19.4,10.3,2.2)],[{at:1.4,clip:`eunbit`,name:`Bark`},{at:1.4,sound:`howl`},{at:2.3,clip:Jc(`wolf`,18.6),name:`Bark`},{at:2.8,mark:Jc(`saesun`,19.4),icon:`♥`}]),Kc(`harbor`,16,[20.2,14.6],7,`미나의 배에는 빈자리가 하나 있다. 핍은 거기가 보리 자리라고 했고, 미나는 못 들은 척 방석을 깔았다.`,[qc(`pip`,20.5,14,0)],[{at:1.6,clip:Jc(`pip`,20.5),name:`Wave`},{at:2.6,mark:`mina`,icon:`…`}]),Kc(`island`,20.5,[8.8,8],13,`루는 밤마다 불을 켠다. 렌즈가 빛을 돌리는 동안, 바다 쪽에 대고 한 번씩 손을 흔든다. 누가 보든 안 보든.`,[],[{at:3,clip:`ru`,name:`Wave`}]),Kc(`snowmount`,9,[6.4,16.4],7,`범 영감이 고개에서 내려왔다. 난롯가 자리는 바우가 데워 두었고, 이불은 펭귄 셋이 맡았다.`,[qc(`beom`,7.9,15.4,.2),qc(`peng1`,7.2,17.2,.9),qc(`peng2`,8.2,16.6,-.6)],[{at:0,walk:`bau`,to:[6.7,16],over:1.8},{at:2,face:`bau`,to:.7},{at:2.2,clip:Jc(`beom`,7.9),name:`Yes`},{at:2.4,mark:Jc(`peng1`,7.2),icon:`♥`}])];if(n.length){let e=n.slice(0,12),i=e.map((t,n)=>{let r=n/Math.max(6,e.length)*Math.PI*2+2.4;return[+(15.8+Math.cos(r)*2.6).toFixed(2),+(12.8+Math.sin(r)*2.2).toFixed(2)]}),a=e.map((e,t)=>({id:`p${t}`,look:e,at:[i[t][0],i[t][1]],heading:Math.atan2(15.8-i[t][0],12.8-i[t][1])})),o=e.slice(0,3).map(t).join(`, `);r.push(Kc(`cloudfield`,15,[15.8,12.8],8.5,n.length>3?`${o}… 함께한 친구 ${n.length}명이 들판에 모였다. 다음 놀이는 무엇으로 할지, 아직도 정하는 중이다.`:`${o}. 들판에 모여 다음 놀이를 정하는 중이다. 자리는 아직 많다.`,a,e.flatMap((e,t)=>[{at:1.2+t*.25,clip:`p${t}`,name:t%3==0?`Dance`:`Wag`},...t%4==0?[{at:2+t*.2,mark:`p${t}`,icon:`♪`}]:[]]),7.4))}return r.push(Kc(`cloudfield`,11,[12,2],13,`재는 다리 앞에 앉아, 처음 온 아이에게 먼저 말을 건다. "무서우면… 같이 있어 줄게."`,[],[{at:1.6,clip:`jae7`,name:`Wag`},{at:1.8,mark:`jae7`,icon:`♥`}],7)),r}var Xc=class{el;loaded=0;total=0;base=0;busy=!1;failed=0;hideTimer=0;text;fill;constructor(e){this.el=e,e.innerHTML=`<span></span><em><i></i></em>`,this.text=e.querySelector(`span`),this.fill=e.querySelector(`i`);let t=De;t.onStart=(e,t,n)=>{this.base=t,this.show(t,n)},t.onProgress=(e,t,n)=>this.show(t,n),t.onError=()=>this.failed++,t.onLoad=()=>{this.busy=!1,this.render(),clearTimeout(this.hideTimer),this.hideTimer=window.setTimeout(()=>!this.busy&&this.el.classList.remove(`show`),500)}}static dropBoot(){let e=document.getElementById(`boot`);e&&(e.classList.add(`gone`),setTimeout(()=>e.remove(),400))}show(e,t){this.loaded=e,this.total=t,this.busy=e<t,clearTimeout(this.hideTimer),this.el.classList.add(`show`),this.render()}render(){let e=this.loaded-this.base,t=this.total-this.base;this.text.textContent=`모델 불러오는 중 ${e} / ${t}`,this.fill.style.width=`${t?Math.round(e/t*100):0}%`}},Zc=5.5,Qc=.14,$c=class{object=new O;npc=null;points=[];seg=0;t=0;done=null;constructor(){let e=new f({color:0x9a6a3a}),t=new f({color:0xc8362e}),n=new o(new x(.62,.07,1),e);n.position.y=.1;let r=new o(new x(.62,.07,.3),e);r.position.set(0,.2,.58),r.rotation.x=-.9,this.object.add(n,r);for(let e of[-.26,.26]){let n=new o(new x(.05,.05,1.15),t);n.position.set(e,.03,.05),this.object.add(n)}this.object.traverse(e=>e.castShadow=!0),this.object.visible=!1}get active(){return this.npc!==null}ashore(e,t,n){let{x:r,z:i}=e.position;for(let e=1;e<=4;e++)for(let[a,o]of[[-e,0],[0,e],[e,0],[0,-e]]){let e={x:r+a,z:i+o};if(!Number.isFinite(t.topAt(e.x,e.z))||t.isWater(e.x,e.z))continue;let s=Ca(t,e,{x:n[0],z:n[1]},t.topAt(e.x,e.z)+.6);if(s)return[[e.x,e.z],...s]}return null}start(e,t,n,r){let i=e.position.clone(),a=Ca(t,i,{x:n[0],z:n[1]},t.topAt(i.x,i.z)+.6)??this.ashore(e,t,n)??[n];this.points=[i,...a.map(([e,n])=>new D(e,t.topAt(e,n),n))],this.points.length<2&&this.points.push(new D(n[0],t.topAt(n[0],n[1]),n[1])),this.npc=e,this.seg=0,this.t=0,this.done=r,this.object.visible=!0,this.place(0)}finish(){this.npc&&(this.seg=this.points.length-2,this.t=1,this.update(0))}update(e){if(!this.npc)return;let t=this.points[this.seg],n=this.points[this.seg+1],r=Math.max(.01,t.distanceTo(n));for(this.t+=Zc*e/r;this.t>=1&&this.seg<this.points.length-2;)--this.t,this.seg++;if(this.t>=1){let e=this.npc;this.npc=null,this.object.visible=!1,e.release(),this.done?.()}else this.place(e)}place(e){let t=this.points[this.seg],n=this.points[this.seg+1],r=t.clone().lerp(n,Math.min(1,this.t)),i=Math.atan2(n.x-t.x,n.z-t.z);this.object.position.copy(r);let a=this.object.rotation.y,o=Math.atan2(Math.sin(i-a),Math.cos(i-a));this.object.rotation.y=e>0?a+o*Math.min(1,e*10):i,this.npc.puppet(r.clone().setY(r.y+Qc),this.object.rotation.y,0,e)}},el=.35,tl=.9,nl=2.6,rl=2,il=4.5,al=1.2,ol=.25,sl=class{pen;ids;state=new Map;placedDone=!1;onAllIn=()=>{};fired=!1;constructor(e,t){this.pen=e,this.ids=t}reset(){this.state.clear(),this.placedDone=!1,this.fired=!1}scatter(e,t){for(let n of this.sheep(e))n.position.set(n.def.at[0],t.topAt(n.def.at[0],n.def.at[1]),n.def.at[1]),this.state.delete(n);this.placedDone=!1,this.fired=!1}inPen(e,t){let[n,r,i,a]=this.pen;return e>=n&&e<i&&t>=r&&t<a}bark(e,t){for(let n of this.sheep(e)){let e=n.position.x-t.x,r=n.position.z-t.z,i=Math.hypot(e,r);if(i>il||i<.01)continue;let a=this.get(n);a.vx=e/i,a.vz=r/i,a.run=al}}update(e,t,n,r,i){let a=this.sheep(t);if(i||(this.placedDone=!1),i&&!this.placedDone){let[e,t,n]=this.pen;a.forEach((i,a)=>i.position.set(e+.6+a%2*((n-e)/2),r.topAt(e+1,t+1),t+.6+Math.floor(a/2)*1.1)),this.placedDone=!0}for(let t of a){let i=this.get(t),a=t.position.x-n.x,o=t.position.z-n.z,s=Math.hypot(a,o),c=0;if(i.run>0)i.run-=e,c=nl;else if(s<rl&&s>.01)i.vx=a/s,i.vz=o/s,c=tl;else{if(i.t-=e,i.t<=0){i.t=2+Math.random()*2.5;let e=Math.random()*Math.PI*2,t=Math.random()<.55;i.vx=t?Math.sin(e):0,i.vz=t?Math.cos(e):0}c=i.vx||i.vz?el:0}let[,l,u,d]=this.pen,f=(l+d)/2;if(c>0&&i.vx<0&&t.position.x>=u&&t.position.x<u+2.5&&!this.inPen(t.position.x,t.position.z)){i.vz+=(f-t.position.z)*2.5*e;let n=Math.hypot(i.vx,i.vz)||1;i.vx/=n,i.vz/=n}let p=0;if(c>0){let n=t.position.x+i.vx*c*e,a=t.position.z+i.vz*c*e,o=this.inPen(t.position.x,t.position.z),s=(e,t)=>this.walkable(r,e,t)&&(!o||this.inPen(e,t));s(n,t.position.z)?(t.position.x=n,p++):i.vx=-i.vx*.5,s(t.position.x,a)?(t.position.z=a,p++):i.vz=-i.vz*.5}let m=p?Math.atan2(i.vx,i.vz):t.heading;t.puppet(t.position.clone().setY(r.topAt(t.position.x,t.position.z)),m,p?c:0,e)}!i&&!this.fired&&a.length>0&&a.every(e=>this.inPen(e.position.x,e.position.z))&&(this.fired=!0,this.onAllIn())}sheep(e){return e.filter(e=>this.ids.includes(e.def.id)&&!e.away)}get(e){let t=this.state.get(e);return t||(t={vx:0,vz:0,t:Math.random()*2,run:0},this.state.set(e,t)),t}walkable(e,t,n){for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r*ol,o=n+i*ol;if(e.topAt(a,o)>.3||e.isWater(a,o))return!1}return!0}},cl=.5,ll=.6,ul=.9,dl=3.2,fl=1.4,pl=5,ml=4.5,hl=.45,gl=class{def;babies=new Map;gulls=new Map;fired=!1;onAllIn=()=>{};onScare=()=>{};constructor(e){this.def=e}reset(e,t){for(let n of this.list(e,this.babyIds()))this.toNest(n,t);for(let n of this.list(e,this.def.gulls))n.position.set(n.def.at[0],t.topAt(n.def.at[0],n.def.at[1]),n.def.at[1]);this.babies.clear(),this.gulls.clear(),this.fired=!1}bark(e,t){for(let n of this.list(e,this.def.gulls)){let e=n.position.x-t.x,r=n.position.z-t.z,i=Math.hypot(e,r);if(i>ml)continue;let a=this.gull(n);a.mode=`flee`,a.t=fl,a.vx=i>.01?e/i:0,a.vz=i>.01?r/i:-1}}status(e){let t=this.list(e,this.babyIds());return{sea:t.filter(e=>this.baby(e).sea).length,babies:t.length,gulls:this.list(e,this.def.gulls).map(e=>this.gull(e).mode)}}update(e,t,n){let r=this.list(t,this.babyIds()),i=this.list(t,this.def.gulls);for(let t of r){let r=this.baby(t),i=this.def.babies.find(e=>e.id===t.def.id).to,a=i[0]-t.position.x,o=i[1]-t.position.z,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=cl;if(!r.sea&&n.isWater(t.position.x,t.position.z)&&(r.sea=!0),r.sea)c=r.swum<1.2?ll:0,r.swum+=c*e;else{r.wiggle+=e*5;let t=Math.sin(r.wiggle)*.35;[a,o]=[a-o*t,o+a*t]}let l=r.sea?n.topAt(t.position.x,t.position.z)-.15:n.topAt(t.position.x,t.position.z);t.position.x+=a*c*e,t.position.z+=o*c*e,t.puppet(t.position.clone().setY(l),Math.atan2(a,o),c,e)}let a=r.filter(e=>!this.baby(e).sea);for(let t of i){let r=this.gull(t),i=0,o=0;if(r.mode===`flee`)r.t-=e,i=dl,o=1.6,r.t<=0&&(r.mode=`rest`,r.t=pl);else if(r.mode===`rest`){r.t-=e;let n=t.def.at[0]-t.position.x,a=t.def.at[1]-t.position.z,s=Math.hypot(n,a);s>.2&&(r.vx=n/s,r.vz=a/s,i=2.2,o=1.2),r.t<=0&&s<=.2&&(r.mode=`hunt`)}else{let e=_l(t,a);if(e){let a=e.position.x-t.position.x,o=e.position.z-t.position.z,s=Math.hypot(a,o);if(s<hl){this.toNest(e,n),this.babies.delete(e),r.mode=`rest`,r.t=pl,this.onScare();continue}r.vx=a/s,r.vz=o/s,i=ul}}let[s,c]=[n.width,n.depth];t.position.x=Math.min(s-.5,Math.max(.5,t.position.x+r.vx*i*e)),t.position.z=Math.min(c-.5,Math.max(.5,t.position.z+r.vz*i*e));let l=Math.max(n.topAt(t.position.x,t.position.z),0);t.puppet(t.position.clone().setY(l+o),i?Math.atan2(r.vx,r.vz):t.heading,o?0:i,e)}!this.fired&&r.length>0&&r.every(e=>this.baby(e).sea)&&(this.fired=!0,this.onAllIn())}toNest(e,t){let n=this.def.babies.findIndex(t=>t.id===e.def.id),r=this.def.nest[0]+(n-1)*.45,i=this.def.nest[1]+n%2*.3;e.position.set(r,t.topAt(r,i),i)}babyIds(){return this.def.babies.map(e=>e.id)}list(e,t){return e.filter(e=>t.includes(e.def.id)&&!e.away)}baby(e){let t=this.babies.get(e);return t||(t={sea:!1,swum:0,wiggle:Math.random()*6},this.babies.set(e,t)),t}gull(e){let t=this.gulls.get(e);return t||(t={mode:`rest`,t:2+this.gulls.size*3,vx:0,vz:0},this.gulls.set(e,t)),t}};function _l(e,t){let n=null,r=1/0;for(let i of t){let t=Math.hypot(i.position.x-e.position.x,i.position.z-e.position.z);t<r&&(r=t,n=i)}return n}var vl=4,yl=4.6,bl=.6,xl=2.2,Sl=.7,Cl=.9,wl=.25,Tl=1.5,El=6,Dl=1.5,Ol=.6,kl=class{def;run=0;rest=0;wander=0;vx=0;vz=1;caught=!1;wasOn=!1;head=0;jink=0;onCatch=()=>{};constructor(e){this.def=e}reset(e,t){let n=this.npc(e);n&&(n.position.set(n.def.at[0],t.topAt(n.def.at[0],n.def.at[1]),n.def.at[1]),n.release()),this.run=this.rest=this.wander=0,this.caught=!1,this.head=Tl,this.run=3.7}get state(){return this.run>0?`run`:this.rest>0?`rest`:`idle`}update(e,t,n,r,i){let a=this.npc(t);if(!a)return;if(!i){this.wasOn&&a.release(),this.wasOn=!1,this.caught=!1;return}this.wasOn=!0;let o=a.position.x-n.x,s=a.position.z-n.z,c=Math.hypot(o,s);if(this.head>0&&(this.head-=e),!this.caught&&this.head<=0&&c<Cl){this.caught=!0,this.run=this.rest=0,a.puppet(a.position.clone(),Math.atan2(-o,-s),0,e),this.onCatch();return}if(this.caught)return;let l=0;if(this.rest>0)this.rest-=e;else if(this.run>0){if(this.run-=e,this.run<=0&&(this.rest=Sl),this.jink-=e,c<Dl&&this.jink<=0&&this.head<=0){this.jink=Ol;let e=Math.random()<.5?1:-1;[this.vx,this.vz]=[-s/c*e*.9+o/c*.45,o/c*e*.9+s/c*.45]}else c>.01&&this.jink<.25&&(this.vx+=(o/c-this.vx)*Math.min(1,e*6),this.vz+=(s/c-this.vz)*Math.min(1,e*6));l=this.head>0?El:yl}else if(c<vl)this.run=xl,this.vx=c>.01?o/c:1,this.vz=c>.01?s/c:0,l=yl;else{if(this.wander-=e,this.wander<=0){this.wander=1.5+Math.random()*2;let e=Math.random()*Math.PI*2,t=Math.random()<.5;this.vx=t?Math.sin(e):0,this.vz=t?Math.cos(e):0}l=this.vx||this.vz?bl:0}let u=!1;if(l>0){let t=Math.hypot(this.vx,this.vz)||1,[n,i]=[this.vx/t,this.vz/t],c=n*s-i*o>0?1:-1;for(let[t,o]of[[n,i],[-i*c,n*c],[i*c,-n*c]]){let n=a.position.x+t*l*e,i=a.position.z+o*l*e;if(this.walkable(r,n,i)){a.position.x=n,a.position.z=i,this.vx=t,this.vz=o,u=!0;break}}}let d=u?Math.atan2(this.vx,this.vz):a.heading;a.puppet(a.position.clone().setY(r.topAt(a.position.x,a.position.z)),d,u?l:0,e)}npc(e){return e.find(e=>e.def.id===this.def.npc&&!e.away)}walkable(e,t,n){let r=this.def.area;if(r&&(t<r[0]+wl||t>r[2]-wl||n<r[1]+wl||n>r[3]-wl))return!1;for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r*wl,o=n+i*wl;if(e.topAt(a,o)>.3||e.isWater(a,o))return!1}return!0}},Al=.8,jl=1,Ml=class{def;object=new O;phase=`off`;t=0;catches=0;bait=0;wasOn=!1;bob=0;onCatch=()=>{};onMiss=()=>{};onBite=()=>{};onWin=()=>{};onLose=()=>{};constructor(e){this.def=e;let t=new f({color:0xe0302a,emissive:4198408}),n=new f({color:0xf4f4f0}),r=new o(new S(.18,10,6,0,Math.PI*2,0,Math.PI/2),t),i=new o(new S(.18,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),n),a=new o(new b(.022,.022,.34,5),t);a.position.y=.27,this.object.add(r,i,a),this.object.visible=!1}get casting(){return this.phase===`wait`||this.phase===`bite`||this.phase===`pause`}inSpot(e){let[t,n,r,i]=this.def.spot,a=Math.floor(e.x),o=Math.floor(e.z);return a>=t&&a<r&&o>=n&&o<i}update(e,t,n){if(t&&!this.wasOn&&(this.catches=0,this.bait=this.def.bait,this.phase=`off`),this.wasOn=t,!(t&&this.inSpot(n)&&this.phase!==`done`)){this.phase!==`done`&&(this.phase=`off`),t||(this.phase=`off`),this.object.visible=!1;return}this.phase===`off`&&this.wait(),this.t-=e,this.bob+=e,this.phase===`wait`&&this.t<=0?(this.phase=`bite`,this.t=Al,this.onBite()):this.phase===`bite`&&this.t<=0?this.miss(!1):this.phase===`pause`&&this.t<=0&&this.wait();let[r,i]=this.def.at,a=this.phase===`bite`?-.06+Math.sin(this.bob*30)*.04:.04+Math.sin(this.bob*2.2)*.025;this.object.position.set(r,a,i),this.object.rotation.z=this.phase===`bite`?Math.sin(this.bob*25)*.4:Math.sin(this.bob*1.3)*.08,this.object.visible=this.phase!==`pause`}hook(){this.phase===`bite`?(this.catches++,this.bait--,this.onCatch(this.catches,this.bait),this.catches>=this.def.goal?(this.phase=`done`,this.object.visible=!1,this.onWin()):this.after()):this.phase===`wait`&&this.miss(!0)}miss(e){this.bait--,this.onMiss(e,this.bait),this.after()}after(){this.phase!==`done`&&(this.bait<=0?(this.phase=`done`,this.object.visible=!1,this.onLose()):(this.phase=`pause`,this.t=jl))}wait(){this.phase=`wait`,this.t=1.5+Math.random()*2.5}},Nl=4.5,Pl=2.2,Fl=1.3,Il=.5,Ll=1.4,Rl=1.2,zl=.9,Bl=class{def;phase=`off`;t=0;wasOn=!1;goal=null;look=0;lastSec=-1;onCount=()=>{};onStart=()=>{};onFound=()=>{};onOut=()=>{};constructor(e){this.def=e}inArea(e){let[t,n,r,i]=this.def.area;return e.x>=t&&e.x<r&&e.z>=n&&e.z<i}sees(e,t,n,r,i){let a=t.x-e.position.x,o=t.z-e.position.z,s=Math.hypot(a,o);return n?s<Fl:s>=(r?Pl:Nl)||(a*Math.sin(e.heading)+o*Math.cos(e.heading))/(s||1)<Il&&s>Fl?!1:Ta(i,e.position.x,e.position.z,t.x,t.z,e.position.y+zl)}update(e,t,n,r,i,a,o){let s=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!s)return;if(!o){this.wasOn&&s.release(),this.wasOn=!1,this.phase=`off`;return}if(this.wasOn||(this.wasOn=!0,this.phase=`count`,this.t=this.def.count,this.lastSec=-1,this.goal=null,s.position.set(s.def.at[0],a.topAt(s.def.at[0],s.def.at[1]),s.def.at[1])),this.phase===`over`)return;if(!this.inArea(n)){this.phase=`over`,this.onOut();return}if(this.phase===`count`){this.t-=e;let t=Math.ceil(this.t);t!==this.lastSec&&t>0&&(this.lastSec=t,this.onCount(t)),s.puppet(s.position.clone(),-Math.PI/2,0,e),this.t<=0&&(this.phase=`seek`,this.onStart());return}let c=0,l=s.heading;if(this.look>0)this.look-=e,l=s.heading+Math.sin(this.look*4)*e*3;else{(!this.goal||Math.hypot(this.goal[0]-s.position.x,this.goal[1]-s.position.z)<.3)&&(this.goal&&(this.look=Rl),this.goal=this.pick(a));let t=this.goal[0]-s.position.x,n=this.goal[1]-s.position.z,r=Math.hypot(t,n)||1,i=s.position.x+t/r*Ll*e,o=s.position.z+n/r*Ll*e;this.walkable(a,i,o)?(s.position.x=i,s.position.z=o,c=Ll):this.goal=this.pick(a),l=Math.atan2(t,n)}s.puppet(s.position.clone().setY(a.topAt(s.position.x,s.position.z)),l,c,e),this.sees(s,n,r,i,a)&&(this.phase=`over`,s.puppet(s.position.clone(),Math.atan2(n.x-s.position.x,n.z-s.position.z),0,e),this.onFound())}pick(e){let[t,n,r,i]=this.def.area;for(let a=0;a<20;a++){let a=t+.5+Math.floor(Math.random()*(r-t)),o=n+.5+Math.floor(Math.random()*(i-n));if(this.walkable(e,a,o))return[a,o]}return[(t+r)/2,(n+i)/2]}walkable(e,t,n){return e.topAt(t,n)<=.3&&!e.isWater(t,n)}},Vl=.6,Hl=3.5,Ul=.4,Wl=.2,Gl=.12,Kl=.25,ql=6,Jl=12,Yl=[[0,1],[1,0],[0,-1],[-1,0]],Xl=[`북`,`서`,`남`,`동`],Zl=class{def;object=new O;h=0;wind=1;gust=ql;speed=0;flying=!1;wasOn=!1;last=new D;vel=new D;warned=!1;bob=0;line;kite=new O;onWind=()=>{};onLow=()=>{};onFall=()=>{};constructor(e){this.def=e;let n=new oe;n.moveTo(0,.42),n.lineTo(.3,0),n.lineTo(0,-.52),n.lineTo(-.3,0),n.closePath();let r=new o(new _(n),new f({color:0xffd23a,emissive:4864512,side:2})),i=new f({color:0xd8302a}),a=new o(new x(.03,.94,.03),i);a.position.y=-.05;let s=new o(new x(.6,.03,.03),i);this.kite.add(r,a,s);for(let e=0;e<3;e++){let t=new o(new x(.16,.06,.02),i);t.position.y=-.7-e*.22,t.rotation.z=e%2?.5:-.5,this.kite.add(t)}let c=new Ee().setFromPoints([new D,new D]);this.line=new me(c,new t({color:0xf8f4ec})),this.line.frustumCulled=!1,this.object.add(this.kite,this.line),this.object.visible=!1}get from(){return Xl[this.wind]}update(e,t,n){if(!t){this.wasOn=!1,this.flying=!1,this.object.visible=!1;return}if(this.wasOn||(this.wasOn=!0,this.flying=!0,this.h=Vl,this.gust=ql,this.speed=0,this.vel.set(0,0,0),this.warned=!1,this.last.copy(n),this.onWind(this.from)),!this.flying||e<=0)return;let r=n.x-this.last.x,i=n.z-this.last.z;if(this.last.copy(n),Math.hypot(r,i)/e<Jl){let t=Math.min(1,e*8);this.vel.x+=(r/e-this.vel.x)*t,this.vel.z+=(i/e-this.vel.z)*t}this.speed=Math.hypot(this.vel.x,this.vel.z),this.gust-=e,this.gust<=0&&(this.gust=ql,this.wind=(this.wind+1+Math.floor(Math.random()*3))%4,this.onWind(this.from));let[a,o]=Yl[this.wind];if(this.speed>=Hl){let t=(this.vel.x*a+this.vel.z*o)/this.speed;this.h+=(t<-.5?Ul:t<=.5?Wl:-.15)*e}else this.h-=Gl*e;if(this.h=Math.min(1,this.h),this.h<Kl&&!this.warned?(this.warned=!0,this.onLow()):this.h>.4&&(this.warned=!1),this.h<=0){this.h=0,this.flying=!1,this.object.visible=!1,this.onFall();return}this.bob+=e;let s=1.2+this.h*3,c=n.x+a*s+Math.sin(this.bob*1.7)*.15,l=n.z+o*s+Math.cos(this.bob*1.3)*.15,u=n.y+1.1+this.h*4.2+Math.sin(this.bob*2.3)*.12;this.kite.position.set(c,u,l),this.kite.lookAt(n.x,n.y+.6,n.z),this.kite.rotateZ(Math.sin(this.bob*2)*.25);let d=this.line.geometry.attributes.position;d.setXYZ(0,n.x,n.y+.6,n.z),d.setXYZ(1,c,u-.05,l),d.needsUpdate=!0,this.object.visible=!0}},Ql=9.8,$l=3,eu=1.8,tu=1.3,nu=2,ru=2,iu=.13,au=class{def;object=new O;phase=`off`;hits=0;taken=0;cd=nu;wasOn=!1;waiting=!1;goalX=0;shots=[];geo=new S(iu,10,8);mat=new f({color:0xffffff,emissive:4212824});onWait=()=>{};onStart=()=>{};onScore=()=>{};onHit=()=>{};onSplat=()=>{};onWin=()=>{};onLose=()=>{};onOut=()=>{};constructor(e){this.def=e}get flying(){return this.shots.length}clearShots(){for(let e of this.shots)this.object.remove(e.mesh);this.shots=[]}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!i||!a){this.wasOn&&a&&a.release(),this.wasOn=!1,this.phase=`off`,this.clearShots();return}let[o,s,c]=this.def.line;if(this.wasOn||(this.wasOn=!0,this.phase=`ready`,this.hits=0,this.taken=0,this.cd=nu,this.waiting=!1,this.goalX=(o+s)/2,this.clearShots()),this.stepShots(e,n,r),this.phase===`over`){a.puppet(a.position.clone(),Math.atan2(n.x-a.position.x,n.z-a.position.z),0,e);return}if(this.phase===`ready`){let t=this.goalX-a.position.x,i=c-a.position.z,l=Math.hypot(t,i);if(l<.15)a.puppet(a.position.clone(),Math.atan2(n.x-a.position.x,n.z-a.position.z),0,e),n.z>=c+ru+.5?(this.phase=`fight`,this.goalX=Math.random()<.5?o:s,this.onStart()):this.waiting||(this.waiting=!0,this.onWait());else{let n=Math.min(l,$l*e),o=a.position.clone();o.x+=t/l*n,o.z+=i/l*n,o.y=r.topAt(o.x,o.z),a.puppet(o,Math.atan2(t,i),$l,e)}return}if(n.z<c+ru){this.phase=`over`,this.clearShots(),this.onOut();return}let l=this.goalX-a.position.x,u=0,d=a.position.clone();Math.abs(l)<.1?this.goalX=o+Math.random()*(s-o):(d.x+=Math.sign(l)*Math.min(Math.abs(l),eu*e),u=eu),d.z=c,d.y=r.topAt(d.x,d.z),a.puppet(d,Math.atan2(n.x-d.x,n.z-d.z),u,e),this.cd-=e,this.cd<=0&&(this.cd=tu+Math.random()*.7,this.throwAt(d,n))}throwAt(e,t){let n=e.clone().setY(e.y+1),r=t.x-n.x,i=t.z-n.z,a=Math.min(1.3,Math.max(.6,Math.hypot(r,i)/7)),s=t.y+.6-n.y,c=new o(this.geo,this.mat);c.position.copy(n),this.object.add(c),this.shots.push({mesh:c,vel:new D(r/a,(s+.5*Ql*a*a)/a,i/a)})}stepShots(e,t,n){for(let r of[...this.shots]){r.vel.y-=Ql*e,r.mesh.position.addScaledVector(r.vel,e);let i=r.mesh.position,a=()=>{this.object.remove(r.mesh),this.shots.splice(this.shots.indexOf(r),1)};if(this.phase===`fight`&&Math.hypot(i.x-t.x,i.z-t.z)<.45&&i.y>t.y&&i.y<t.y+1.1){if(a(),this.taken++,this.onHit(this.taken,i.clone()),this.taken>=this.def.lives){this.phase=`over`,this.clearShots(),this.onLose();return}}else(i.y-iu<n.topAt(i.x,i.z)||n.ballTop(i.x,i.z)>i.y)&&(a(),this.onSplat(i.clone()))}}hitNpc(e,t){if(this.phase!==`fight`)return!1;let n=t.find(e=>e.def.id===this.def.npc&&!e.away);return!n||Math.hypot(e.x-n.position.x,e.z-n.position.z)>.55||e.y<n.position.y||e.y>n.position.y+1.2?!1:(this.hits++,this.onScore(this.hits),this.hits>=this.def.goal&&(this.phase=`over`,this.clearShots(),this.onWin()),!0)}},ou=1.1,su=1.6,cu=4.5,lu=.6,uu=1.2,du=class{def;object=new O;phase=`off`;caught=0;missed=0;dropped=0;next=uu;drops=[];wasOn=!1;fruitGeo=new S(.11,8,6);fruitMat=new f({color:9058840,emissive:2755584});shadowGeo=new E(.4,18);onDrop=()=>{};onCatch=()=>{};onMiss=()=>{};onWin=()=>{};onLose=()=>{};constructor(e){this.def=e,this.fruitGeo.scale(1,1.45,1)}clear(){for(let e of this.drops)this.object.remove(e.fruit,e.shadow);this.drops=[]}update(e,t,n,r,i=[]){if(!t)this.wasOn=!1,this.phase=`off`,this.clear();else if(this.wasOn||(this.wasOn=!0,this.phase=`drop`,this.caught=0,this.missed=0,this.dropped=0,this.next=uu,this.clear()),this.phase===`drop`){this.dropped<this.def.total&&(this.next-=e,this.next<=0&&(this.next=ou,this.spawn(r,i)));for(let t of[...this.drops]){t.t-=e;let r=1-Math.max(0,t.t)/su;if(t.fruit.position.set(t.x,t.y+cu*(1-r*r),t.z),t.fruit.rotation.z+=e*6,t.shadow.scale.setScalar(.35+.65*r),t.shadow.material.opacity=.15+.4*r,t.t>0)continue;this.object.remove(t.fruit,t.shadow),this.drops.splice(this.drops.indexOf(t),1);let i=this.def.total-this.caught-this.missed-1;Math.hypot(n.x-t.x,n.z-t.z)<lu?(this.caught++,this.onCatch(this.caught,i)):(this.missed++,this.onMiss(new D(t.x,t.y+.05,t.z),i))}this.caught+this.missed>=this.def.total&&(this.phase=`over`,this.caught>=this.def.goal?this.onWin():this.onLose())}}spawn(e,t){let[n,r]=this.def.at,i=n,a=r+1;for(let o=0;o<30;o++){let o=Math.random()*Math.PI*2,s=.9+Math.random()*(this.def.radius-.9),c=n+Math.cos(o)*s,l=r+Math.sin(o)*s;if(!(e.topAt(c,l)>.3||e.isWater(c,l))&&!t.some(e=>Math.hypot(e.x-c,e.z-l)<.8)){i=c,a=l;break}}let s=e.topAt(i,a),c=new o(this.fruitGeo,this.fruitMat),u=new o(this.shadowGeo,new l({color:3810320,transparent:!0,opacity:.15,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(i,s+.02,a),this.object.add(c,u),this.drops.push({x:i,z:a,y:s,t:su,fruit:c,shadow:u}),this.dropped++,this.onDrop()}},fu=1.6,pu=.06,mu=1,hu=.6,gu=.12,_u=.55,vu=.62,yu=20,bu=class{def;object=new O;phase=`off`;angle=0;period=fu;count=0;wasOn=!1;line;onJump=()=>{};onTrip=()=>{};onOut=()=>{};onWin=()=>{};constructor(e){this.def=e;let n=new Ee().setFromPoints(Array.from({length:21},()=>new D));this.line=new me(n,new t({color:0xff5a8a})),this.line.frustumCulled=!1,this.object.add(this.line),this.object.visible=!1}get toBottom(){let e=Math.PI-this.angle;return e<0&&(e+=Math.PI*2),e/(Math.PI*2)*this.period}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.ends[0]&&!e.away),o=t.find(e=>e.def.id===this.def.ends[1]&&!e.away);if(!a||!o)this.object.visible=!1;else if(!i)this.wasOn=!1,this.phase=`off`,this.draw(a.position,o.position);else{if(this.wasOn||(this.wasOn=!0,this.phase=`turn`,this.angle=0,this.period=fu,this.count=0),this.phase===`turn`){let t=this.angle;this.angle+=Math.PI*2*e/this.period,this.angle>=Math.PI*2&&(this.angle-=Math.PI*2),t<Math.PI&&(this.angle>=Math.PI||this.angle<t)&&this.bottom(a,o,n,r)}this.draw(a.position,o.position)}}inside(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=((n.x-e.x)*r+(n.z-e.z)*i)/(a*a),s=Math.abs((n.x-e.x)*i-(n.z-e.z)*r)/a;return o>.15&&o<.85&&s<hu}bottom(e,t,n,r){this.inside(e.position,t.position,n)?n.y-r.topAt(n.x,n.z)>gu?(this.count++,this.period=Math.max(mu,this.period-pu),this.count>=this.def.goal?(this.phase=`over`,this.onWin()):this.onJump(this.count)):(this.phase=`over`,this.onTrip()):this.count>0&&(this.phase=`over`,this.onOut())}draw(e,t){let n=this.line.geometry.attributes.position,r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=-i/a,s=r/a,c=this.phase===`turn`;for(let a=0;a<=yu;a++){let l=a/yu,u=Math.sin(Math.PI*l),d=e.x+r*l,f=e.z+i*l,p=e.y+(t.y-e.y)*l+_u;if(c){let e=Math.cos(this.angle)*vu*u,t=Math.sin(this.angle)*vu*u;n.setXYZ(a,d+o*t,p+e,f+s*t)}else n.setXYZ(a,d,p-_u*.95*u,f)}n.needsUpdate=!0,this.object.visible=!0}},xu=1,Su=.25,Cu=[0xe8413c,0xf28c28,0xf5d33b,5027914,4165600,4935616,0x9a5bd6],wu=[`빨강`,`주황`,`노랑`,`초록`,`파랑`,`남색`,`보라`],Tu=class{def;object=new O;phase=`off`;cards=[];matched=0;missed=0;wait=0;wasOn=!1;first=-1;second=-1;standing=-1;onFlip=()=>{};onMatch=()=>{};onMiss=()=>{};onWin=()=>{};onLose=()=>{};constructor(e){this.def=e;let t=new f({color:6964264}),n=new f({color:0xf0e0b0});for(let[r,i]of e.cards){let e=new O,a=new o(new x(.62,.06,.46),t),s=new o(new x(.56,.04,.42),n);s.position.y=-.04;let c=new o(new x(.56,.02,.4),new f({color:0xffffff}));c.position.y=-.07,e.add(a,s,c),e.position.set(r,.1,i),this.object.add(e),this.cards.push({x:r,z:i,color:0,state:`down`,open:0,mesh:e,face:c})}}colorOf(e){return this.cards[e].color}update(e,t,n){if(!t){this.wasOn=!1,this.phase=`off`;for(let t of this.cards)t.state=`down`,t.open=Math.max(0,t.open-e/Su);this.draw();return}this.wasOn||this.deal();for(let t of this.cards){let n=t.state===`down`?0:1;t.open+=Math.sign(n-t.open)*Math.min(Math.abs(n-t.open),e/Su)}if(this.draw(),this.phase!==`play`)return;if(this.second>=0){if(this.wait-=e,this.wait>0)return;this.cards[this.first].state=`down`,this.cards[this.second].state=`down`,this.first=this.second=-1}let r=this.cards.findIndex(e=>Math.abs(n.x-e.x)<.36&&Math.abs(n.z-e.z)<.3);r!==this.standing&&(this.standing=r,r<0||this.cards[r].state!==`down`||this.flip(r))}flip(e){let t=this.cards[e];if(t.state=`up`,this.onFlip(wu[t.color]),this.first<0){this.first=e;return}let n=this.cards[this.first];if(n.color===t.color){n.state=t.state=`done`,this.first=-1,this.matched++;let e=this.cards.length/2;this.onMatch(this.matched,e),this.matched>=e&&(this.phase=`over`,this.onWin())}else{this.second=e,this.wait=xu,this.missed++;let t=this.def.misses-this.missed;t<=0?(this.phase=`over`,this.onLose()):this.onMiss(t)}}deal(){this.wasOn=!0,this.phase=`play`,this.matched=0,this.missed=0,this.first=this.second=-1,this.standing=-1;let e=this.cards.length/2,t=[...Cu.keys()].sort(()=>Math.random()-.5).slice(0,e),n=[...t,...t].sort(()=>Math.random()-.5);this.cards.forEach((e,t)=>{e.color=n[t],e.state=`down`,e.face.material.color.setHex(Cu[e.color])})}draw(){for(let e of this.cards)e.mesh.rotation.x=Math.PI*e.open,e.mesh.position.y=.1+Math.sin(Math.PI*e.open)*.25}},Eu=.24,Du=.55,Ou=3.6,ku=1.4,Au=.7,ju=2,Mu=.6,Nu=class{def;object=new O;ball=new O;phase=`off`;goals=0;saves=0;vel=new ce;rest=0;wasOn=!1;spin=0;touching=!1;onGoal=()=>{};onSave=()=>{};onKick=()=>{};onWin=()=>{};constructor(e){this.def=e;let t=new f({color:0xffffff}),n=new f({color:2763316});this.ball.add(new o(new a(Eu,1),t));for(let e=0;e<6;e++){let t=new o(new E(Eu*.32,5),n),r=new D(Math.cos(e*1.05)*(e%2?1:-.5),e%3?.6:-.7,Math.sin(e*1.05)).normalize();t.position.copy(r).multiplyScalar(Eu*1.01),t.lookAt(r.clone().multiplyScalar(2)),this.ball.add(t)}let[r,i]=e.mouth,s=e.field[1],u=new f({color:0xffffff,emissive:3158064});for(let e of[r,i]){let t=new o(new b(.06,.06,1.2,8),u);t.position.set(e,.6,s),this.object.add(t)}let d=new o(new b(.06,.06,i-r,8),u);d.rotation.z=Math.PI/2,d.position.set((r+i)/2,1.2,s);let p=new o(new c(i-r,1.2),new l({color:0xffffff,transparent:!0,opacity:.25,side:2,depthWrite:!1}));p.position.set((r+i)/2,.6,s-.6),this.object.add(d,p,this.ball),this.place()}place(){this.ball.position.set(this.def.spot[0],Eu,this.def.spot[1]),this.vel.set(0,0)}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away),[o,s,c,l]=this.def.field,[u,d]=this.def.mouth;if(!i){this.wasOn&&(a?.release(),this.place()),this.wasOn=!1,this.phase=`off`,this.ball.position.y=r.topAt(this.ball.position.x,this.ball.position.z)+Eu;return}this.wasOn||(this.wasOn=!0,this.phase=`play`,this.goals=0,this.saves=0,this.rest=0,this.place());let f=this.ball.position;if(a){let t=s+Au,n=Math.min(d-.3,Math.max(u+.3,f.x))-a.position.x,i=a.position.clone();i.z=t,i.x+=Math.sign(n)*Math.min(Math.abs(n),ju*e),i.y=r.topAt(i.x,i.z),a.puppet(i,Math.PI,Math.abs(n)>.05?ju:0,e)}if(this.phase!==`play`)return;if(this.rest>0){this.rest-=e,this.rest<=0&&this.place();return}let p=f.x-n.x,m=f.z-n.z,h=Math.hypot(p,m);if(h<Du&&n.y<f.y+.6){let e=Math.max(this.vel.length(),Ou);this.vel.set(p/(h||1)*e,m/(h||1)*e),f.x=n.x+p/(h||1)*Du,f.z=n.z+m/(h||1)*Du,this.touching||this.onKick(),this.touching=!0}else this.touching=!1;let g=this.vel.length();if(g>0){let t=Math.max(0,g-ku*e);this.vel.multiplyScalar(t/g)}let _=f.x+this.vel.x*e,v=f.z+this.vel.y*e,ee=(e,t)=>r.topAt(e,t)>.3||r.isWater(e,t);if(ee(_+Math.sign(this.vel.x)*Eu,f.z)&&(this.vel.x*=-.7,_=f.x),ee(f.x,v+Math.sign(this.vel.y)*Eu)&&(this.vel.y*=-.7,v=f.z),(_<o+Eu||_>c-Eu)&&(this.vel.x*=-.7,_=Math.min(c-Eu,Math.max(o+Eu,_))),v>l-Eu&&(this.vel.y*=-.7,v=l-Eu),v<s){if(_>u+Eu*.5&&_<d-Eu*.5){this.goals++,f.set(_,Eu,s-.35),this.vel.set(0,0),this.goals>=this.def.goal?(this.phase=`over`,this.onWin()):(this.rest=1.2,this.onGoal(this.goals));return}this.vel.y*=-.7,v=s}a&&this.vel.y<0&&Math.hypot(_-a.position.x,v-a.position.z)<Mu&&(this.vel.y=Math.abs(this.vel.y)*.9+1,this.vel.x+=(_-a.position.x)*2,this.saves++,this.onSave()),f.x=_,f.z=v,f.y=r.topAt(_,v)+Eu,this.spin+=this.vel.length()*e/Eu,this.ball.rotation.set(this.spin*Math.sign(this.vel.y||1),0,-this.spin*Math.sign(this.vel.x)*.3)}},Pu=5.5,Fu=class{def;object=new O;sliding=!1;slides=0;target=new D;dir=[0,0];last=new D(NaN,0,NaN);onSlide=()=>{};onGoal=()=>{};constructor(e,t){this.def=e;let[n,r,i,a]=e.area,s=new f({color:0xbfe4ff,emissive:1716296,transparent:!0,opacity:.85}),u=new c(.98,.98);for(let e=n;e<i;e++)for(let n=r;n<a;n++){if(this.solid(t,e,n))continue;let r=new o(u,s);r.rotation.x=-Math.PI/2,r.position.set(e+.5,t.topAt(e+.5,n+.5)+.015,n+.5),this.object.add(r)}let d=new f({color:0xf6f9fc});for(let[n,r]of e.rocks){let e=new O,i=new o(new S(.42,10,7),d);i.scale.set(1,.7,1),i.position.y=.22;let a=new o(new S(.26,8,6),d);a.position.set(.2,.42,-.1),e.add(i,a),e.position.set(n+.5,t.topAt(n+.5,r+.5),r+.5),this.object.add(e)}let[p,m]=e.goal,h=new o(new E(.32,16),new l({color:1456742}));h.rotation.x=-Math.PI/2,h.position.set(p+.5,t.topAt(p+.5,m+.5)+.03,m+.5);let g=new o(new C(.08,.3,6),new f({color:0xf08a3a}));g.rotation.z=Math.PI/2,g.position.set(p+.5,h.position.y+.08,m+.5),this.object.add(h,g)}solid(e,t,n){return e.topAt(t+.5,n+.5)>.3||e.isWater(t+.5,n+.5)||this.def.rocks.some(([e,r])=>e===t&&r===n)}isIce(e,t,n){let[r,i,a,o]=this.def.area;return t>=r&&t<a&&n>=i&&n<o&&!this.solid(e,t,n)}stopFrom(e,t,n,r,i){for(let a=0;a<64;a++){let a=t+r,o=n+i;if(this.solid(e,a,o)||(t=a,n=o,!this.isIce(e,t,n)))return[t,n]}return[t,n]}push(e,t,n,r){let i=Math.floor(t.x),a=Math.floor(t.z),[o,s]=this.stopFrom(e,i,a,n,r);return o===i&&s===a?!1:(this.dir=[n,r],this.target.set(o+.5,0,s+.5),this.sliding=!0,this.slides++,this.onSlide(),!0)}update(e,t,n){if(this.sliding){let r=t.clone(),[i,a]=this.dir;i?r.z=this.target.z:r.x=this.target.x;let o=i?(this.target.x-r.x)*i:(this.target.z-r.z)*a,s=Math.min(o,Pu*e);if(r.x+=i*s,r.z+=a*s,r.y=n.topAt(r.x,r.z),o-s<=1e-4){this.sliding=!1;let e=Math.floor(r.x),t=Math.floor(r.z),[i,a]=this.def.goal;e===i&&t===a?(this.onGoal(this.slides),this.slides=0):this.isIce(n,e,t)||(this.slides=0)}return this.last.copy(r),r}let r=Math.floor(t.x),i=Math.floor(t.z),a=t.x-this.last.x,o=t.z-this.last.z,s=Math.hypot(a,o);if(this.last.copy(t),this.isIce(n,r,i)&&s>.005&&s<.5){let[e,s]=Math.abs(a)>Math.abs(o)?[Math.sign(a),0]:[0,Math.sign(o)];if(!this.push(n,t,e,s))return t.clone().set(r+.5,t.y,i+.5)}return null}},Iu=1,Lu=.55,Ru={"/":`\\`,"\\":`|`,"|":`/`},zu=class{def;world;object=new O;shapes;lit=!1;path=[];ray=new O;plates=[];crystal;glow;rayMat=new l({color:0xfff2a0,transparent:!0,opacity:.85});onLit=()=>{};onTurn=()=>{};constructor(e,t){this.def=e,this.world=t,this.shapes=e.mirrors.map(e=>e.shape);let r=new f({color:5917242}),i=new f({color:0xd8e4f0,emissive:3820122});for(let t of e.mirrors){let[e,n]=t.at,a=new o(new b(.16,.2,.12,8),r);a.position.set(e+.5,.06,n+.5);let s=new o(new x(.72,.62,.05),i);s.position.set(e+.5,.55,n+.5),this.object.add(a,s),this.plates.push(s)}let[a,s]=e.source,c=new o(new x(.1,.5,.18),new l({color:0xfff2a0}));c.position.set(a+.5-e.dir[0]*.5,Lu,s+.5-e.dir[1]*.5);let[u,d]=e.target;this.crystal=new o(new n(.28,0),new f({color:8050920,emissive:665648})),this.crystal.scale.y=1.6,this.crystal.position.set(u+.5,Lu,d+.5),this.glow=new y(0x9ae8ff,0,7,1.6),this.glow.position.copy(this.crystal.position).setY(this.crystal.position.y+.6),this.object.add(c,this.crystal,this.glow,this.ray),this.trace()}turn(e){this.shapes[e]=Ru[this.shapes[e]],this.onTurn(this.shapes[e]),this.trace()}turnNear(e){let t=-1,n=Iu;return this.def.mirrors.forEach((r,i)=>{let a=Math.hypot(e.x-(r.at[0]+.5),e.z-(r.at[1]+.5));a<n&&(n=a,t=i)}),t<0?!1:(this.turn(t),!0)}trace(){for(let e of[...this.ray.children])this.ray.remove(e);let e=this.world,[t,n]=this.def.source,[r,i]=this.def.dir,a=[[t+.5-r*.5,n+.5-i*.5]];this.path=[];let s=!1;for(let o=0;o<200;o++){if(this.path.push([t,n]),t===this.def.target[0]&&n===this.def.target[1]){s=!0,a.push([t+.5,n+.5]);break}let o=this.def.mirrors.findIndex(e=>e.at[0]===t&&e.at[1]===n);o>=0&&this.shapes[o]!==`|`&&(a.push([t+.5,n+.5]),[r,i]=this.shapes[o]===`/`?[-i,-r]:[i,r]);let c=t+r,l=n+i;if(e.ballTop(c+.5,l+.5)>.3){a.push([t+.5+r*.5,n+.5+i*.5]);break}t=c,n=l}for(let e=0;e+1<a.length;e++){let[t,n]=a[e],[r,i]=a[e+1],s=Math.hypot(r-t,i-n);if(s<.01)continue;let c=new o(new x(.07,.07,s),this.rayMat);c.position.set((t+r)/2,Lu,(n+i)/2),c.rotation.y=Math.atan2(r-t,i-n),this.ray.add(c)}this.plates.forEach((e,t)=>{e.rotation.y=this.shapes[t]===`/`?Math.PI/4:this.shapes[t]===`\\`?-Math.PI/4:0});let c=this.lit;this.lit=s,this.crystal.material.emissive.setHex(s?5820656:665648),this.glow.intensity=s?3:0,s&&!c&&this.onLit()}update(e){this.crystal.rotation.y+=e*(this.lit?1.5:.3)}},Bu=.45,Vu=.35,Hu=class{def;object=new O;at=-1;used;trail=[];inside=-1;wasOn=!1;dots=[];bars=[];dim=new l({color:0x9ab0e8,transparent:!0,opacity:.25});lit=new l({color:0xfff0a0});t=0;onDone=()=>{};onMiss=()=>{};onLine=()=>{};constructor(e,t){this.def=e,this.used=e.edges.map(()=>!1);let r=new l({color:0xfff6c8});for(let[i,a]of e.stars){let e=new o(new n(.18,0),r.clone());e.position.set(i,t.topAt(i,a)+Vu+.25,a);let s=new o(new u(.3,.4,20),new l({color:0xfff6c8,transparent:!0,opacity:.6,side:2}));s.rotation.x=-Math.PI/2,s.position.set(i,t.topAt(i,a)+.03,a),this.object.add(e,s),this.dots.push(e)}for(let[t,n]of e.edges){let[r,i]=e.stars[t],[a,s]=e.stars[n],c=Math.hypot(a-r,s-i),l=new o(new x(.06,.06,c),this.dim);l.position.set((r+a)/2,Vu,(i+s)/2),l.rotation.y=Math.atan2(a-r,s-i),this.object.add(l),this.bars.push(l)}}get count(){return this.used.filter(Boolean).length}reset(e=-1){this.used=this.used.map(()=>!1),this.bars.forEach(e=>e.material=this.dim),this.at=e,this.trail=e>=0?[e]:[]}edge(e,t){return this.def.edges.findIndex(([n,r])=>n===e&&r===t||n===t&&r===e)}step(e){if(e===this.at)return;if(this.at<0){this.at=e,this.trail=[e];return}let t=this.edge(this.at,e);t<0||this.used[t]?(this.onMiss(t<0?`none`:`used`),this.reset(e)):(this.used[t]=!0,this.bars[t].material=this.lit,this.at=e,this.trail.push(e),this.onLine(this.count),this.used.every(Boolean)?this.onDone():this.def.edges.some(([t,n],r)=>!this.used[r]&&(t===e||n===e))||(this.onMiss(`stuck`),this.reset(e)))}update(e,t,n){if(this.t+=e,this.dots.forEach((t,r)=>{t.rotation.y+=e*1.2;let i=n&&r===this.at?1.5+.3*Math.sin(this.t*6):1;t.scale.setScalar(i)}),!n){this.wasOn=!1,this.inside=-1;return}this.wasOn||(this.wasOn=!0,this.reset());let r=this.def.stars.findIndex(([e,n])=>Math.hypot(t.x-e,t.z-n)<Bu);r>=0&&r!==this.inside&&this.step(r),this.inside=r}},Uu=[2.6,1.7,3.1,1.3,2.3,1.9,2.8,1.5],Wu=2,Gu=.35,Ku=.08,qu=1,Ju=1.1,Yu=class{def;object=new O;phase=`off`;t=0;round=0;caught=0;wasOn=!1;still=null;line;onStart=()=>{};onChant=()=>{};onLook=()=>{};onCaught=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r]=e.start;this.line=new o(new x(.08,.03,2.2),new l({color:0xfff8e0})),this.line.position.set(n+.5,t.topAt(n,r)+.02,r),this.object.add(this.line),this.object.visible=!1}get chant(){return Uu[this.round%Uu.length]}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!r||!a){if(this.wasOn&&a){let[t,r]=a.def.at;a.puppet(new D(t,n.topAt(t,r),r),a.def.heading??0,0,e),a.release()}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}this.wasOn||(this.wasOn=!0,this.phase=`ready`,this.t=0,this.round=0,this.caught=0,this.onStart()),this.object.visible=!0;let[o,s]=this.def.start,[c,l]=this.def.spot;this.t+=e,this.phase===`ready`?this.t>1&&Math.hypot(i.x-o,i.z-s)<qu&&this.begin():this.phase===`chant`?this.t>=this.chant&&(this.phase=`look`,this.t=0,this.still=null,this.onLook()):this.phase===`look`&&(this.t>=Gu&&(this.still?Math.hypot(i.x-this.still.x,i.z-this.still.z)>Ku&&(this.caught++,this.phase=`ready`,this.t=0,this.onCaught()):this.still=i.clone()),this.phase===`look`&&this.t>=Wu&&(this.round++,this.phase=`chant`,this.t=0,this.onChant())),(this.phase===`chant`||this.phase===`look`)&&Math.hypot(i.x-c,i.z-l)<Ju&&(this.phase=`over`,this.onWin());let u=Math.atan2(o-c,s-l),d=new D(c,n.topAt(c,l),l);return a.puppet(d,this.phase===`chant`?u+Math.PI:u,0,e),!0}begin(){this.phase=`chant`,this.t=0,this.onChant()}},Xu=.55,Zu=.25,Qu=[5296224,0xf0d040,0xe84a3a,4885232],$u=[`초록`,`노랑`,`빨강`,`파랑`],ed=class{def;object=new O;phase=`off`;seq=[];len=0;got=0;misses=0;t=0;wasOn=!1;lamps=[];flash=[0,0,0,0];onRound=()=>{};onMiss=()=>{};onWin=()=>{};onShowDone=()=>{};constructor(e,t){this.def=e;let[n,r]=e.at,i=new f({color:6969928});Qu.forEach((e,a)=>{let s=n+(a-1.5)*.8,c=t.topAt(s,r),l=new o(new b(.05,.06,.9,6),i);l.position.set(s,c+.45,r);let u=new o(new S(.2,14,10),new f({color:e,emissive:0}));u.position.set(s,c+1.05,r);let d=td(a+1);d.position.set(s,c+1.45,r),this.object.add(l,u,d),this.lamps.push(u)}),this.object.visible=!1}press(e){if(this.phase===`input`){if(this.flash[e]=Zu,this.seq[this.got]!==e){this.misses++;let e=this.seq[this.got];this.show(),this.onMiss(e)}else this.got++,this.got<this.len||(this.len>=this.def.goal?(this.phase=`over`,this.onWin()):(this.len++,this.show(),this.onRound(this.len)))}}show(){this.phase=`show`,this.t=-.9,this.got=0}get showing(){if(this.phase!==`show`||this.t<0)return-1;let e=Math.floor(this.t/.8);return e>=this.len||this.t-e*.8>Xu?-1:this.seq[e]}update(e,t,n){this.object.visible=t,n?(this.wasOn||(this.wasOn=!0,this.seq=Array.from({length:this.def.goal},()=>Math.floor(Math.random()*4)),this.len=this.def.start,this.misses=0,this.show()),this.phase===`show`&&(this.t+=e,this.t>=this.len*.8&&(this.phase=`input`,this.onShowDone()))):(this.wasOn=!1,this.phase!==`over`&&(this.phase=`off`));let r=this.showing;this.lamps.forEach((t,n)=>{this.flash[n]=Math.max(0,this.flash[n]-e);let i=n===r||this.flash[n]>0||this.phase===`over`;t.material.emissive.setHex(i?Qu[n]:0),t.scale.setScalar(i?1.3:1)})}};function td(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.fillStyle=`rgba(20,20,30,0.7)`,n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.fillStyle=`#fff`,n.font=`bold 40px sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(e),32,34);let r=new Te(new _e({map:new ue(t),depthTest:!1}));return r.scale.set(.32,.32,1),r}var nd=-.45,rd=1.2,id=.9,ad=3,od=2.6,sd=0xffd23a,cd=0xe8603a,ld=0x9aa0a8,ud=class{def;object=new O;phase=`off`;t=0;got=0;rival=0;speed;losses=0;wasOn=!1;back=[];bob=0;hoops=[];startMark;onReady=()=>{};onCount=()=>{};onGo=()=>{};onRing=()=>{};onLose=()=>{};onWin=()=>{};constructor(e){this.def=e,this.speed=e.speed;let t=Ie+.06;this.startMark=new o(new T(.55,.05,6,24),new l({color:0xffffff})),this.startMark.rotation.x=Math.PI/2,this.startMark.position.set(e.start[0],t,e.start[1]),this.object.add(this.startMark),e.rings.forEach(([n,r],i)=>{let a=new o(new T(.6,.09,8,28),new f({color:cd,emissive:0}));a.rotation.x=Math.PI/2,a.position.set(n,t,r);let s=dd(i===e.rings.length-1?`끝`:String(i+1));s.position.set(n,t+.9,r),this.object.add(a,s),this.hoops.push(a)}),this.object.visible=!1}update(e,t,n,r,i,a){let o=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!r||!o)return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;let[s,c]=this.def.start;this.wasOn||(this.wasOn=!0,this.losses=0,this.ready([[s,c]])),this.object.visible=!0,this.t+=e,this.bob+=e;let l=this.def.rings,u=o.heading;if(this.phase===`ready`){let t=this.back[0];t?(u=this.swimTo(o,t,od*e)??u,Math.hypot(o.position.x-t[0],o.position.z-t[1])<.05&&this.back.shift()):u=Math.atan2(i.x-s,i.z-c),!t&&this.t>1&&a&&Math.hypot(i.x-s,i.z-c)<rd&&(this.phase=`count`,this.t=0,this.onCount(ad))}else if(this.phase===`count`){let t=ad-Math.floor(this.t);this.t>=ad?(this.phase=`race`,this.t=0,this.got=0,this.rival=0,this.onGo()):t<ad-Math.floor(this.t-e)&&this.onCount(t),u=Math.atan2(l[0][0]-s,l[0][1]-c)}else if(this.phase===`race`){let[t,n]=l[this.got];if(Math.hypot(i.x-t,i.z-n)<id&&(this.got++,this.got>=l.length?(this.phase=`over`,this.onWin()):this.onRing(this.got,l.length)),this.phase===`race`){let t=this.speed*e;for(;t>0&&this.rival<l.length;){let e=l[this.rival],n=Math.hypot(e[0]-o.position.x,e[1]-o.position.z);u=this.swimTo(o,e,t)??u,n<=t?(this.rival++,t-=n):t=0}this.rival>=l.length&&(this.losses++,this.ready([...l.slice(0,-1).reverse(),[s,c]]),this.onLose())}}else this.phase===`over`&&(u=Math.atan2(i.x-o.position.x,i.z-o.position.z));let d=this.phase===`race`?this.got:this.phase===`over`?-1:0;this.hoops.forEach((e,t)=>{let n=e.material,r=this.phase===`over`||this.phase===`race`&&t<this.got;n.color.setHex(r?ld:t===d?sd:cd),n.emissive.setHex(t===d?8413200:0),e.scale.setScalar(t===d?1+Math.sin(this.bob*5)*.08:1)}),this.startMark.visible=this.phase===`ready`||this.phase===`count`;let f=n.isWater(o.position.x,o.position.z)?nd+Math.sin(this.bob*2.5)*.04:n.topAt(o.position.x,o.position.z);return o.puppet(o.position.clone().setY(f),u,0,e),!0}ready(e){this.phase=`ready`,this.t=0,this.got=0,this.rival=0,this.back=e,this.onReady()}swimTo(e,t,n){let r=t[0]-e.position.x,i=t[1]-e.position.z,a=Math.hypot(r,i);if(a<1e-4)return null;let o=Math.min(a,n);return e.position.x+=r/a*o,e.position.z+=i/a*o,Math.atan2(r,i)}};function dd(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.fillStyle=`rgba(20,40,70,0.7)`,n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.fill(),n.fillStyle=`#fff`,n.font=`bold ${e.length>1?30:36}px sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,32,34);let r=new Te(new _e({map:new ue(t),depthTest:!1}));return r.scale.set(.34,.34,1),r}var fd=.95,pd=.22,md=3,hd=.75,gd=class{def;object=new O;phase=`off`;t=0;score=0;fails=0;pops;wasOn=!1;spawn=0;last=-1;onReady=()=>{};onCount=()=>{};onGo=()=>{};onHit=()=>{};onFail=()=>{};onWin=()=>{};get time(){return this.def.time}set time(e){this.def.time=e}constructor(e,t){this.def=e,this.pops=e.moles.map(()=>({hole:-1,t:0,stay:0,hit:!1}));let n=new l({color:2759698}),r=new f({color:8018490});for(let[i,a]of e.holes){let e=t.topAt(i,a),s=new o(new E(.3,16),n);s.rotation.x=-Math.PI/2,s.position.set(i,e+.025,a);let c=new o(new T(.33,.07,5,16),r);c.rotation.x=Math.PI/2,c.scale.z=.6,c.position.set(i,e+.03,a),this.object.add(s,c)}this.object.visible=!1}get up(){return this.pops.filter(e=>e.hole>=0&&!e.hit&&e.t>=pd*.5).map(e=>e.hole)}inArea(e){let[t,n,r,i]=this.def.area;return e.x>=t&&e.x<=r&&e.z>=n&&e.z<=i}update(e,t,n,r,i){let a=this.def.moles.map(e=>t.find(t=>t.def.id===e&&!t.away));if(!r){if(this.wasOn){for(let t of a){if(!t)continue;let[r,i]=t.def.at;t.object.visible=!0,t.puppet(new D(r,n.topAt(r,i),i),t.def.heading??0,0,e),t.release()}for(let e of this.pops)e.hole=-1}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}if(this.wasOn||(this.wasOn=!0,this.fails=0,this.ready()),this.object.visible=!0,this.t+=e,this.phase===`ready`)this.t>1.5&&this.inArea(i)&&(this.phase=`count`,this.t=0,this.onCount(md));else if(this.phase===`count`){let t=md-Math.floor(this.t);this.t>=md?(this.phase=`play`,this.t=0,this.score=0,this.spawn=.4,this.onGo()):t<md-Math.floor(this.t-e)&&this.onCount(t)}else if(this.phase===`play`){let t=Math.min(1,this.t/this.def.time);if(this.spawn-=e,this.spawn<=0){this.spawn=.85-.35*t;let e=this.pops.find(e=>e.hole<0),n=new Set(this.pops.map(e=>e.hole)),r=this.def.holes.map((e,t)=>t).filter(e=>!n.has(e)&&e!==this.last&&Math.hypot(this.def.holes[e][0]-i.x,this.def.holes[e][1]-i.z)>.8);e&&r.length&&(e.hole=r[Math.floor(Math.random()*r.length)],e.t=0,e.stay=1.6-.6*t,e.hit=!1,this.last=e.hole)}for(let t of this.pops){if(t.hole<0)continue;t.t+=e*(t.hit?3:1);let[n,r]=this.def.holes[t.hole];!t.hit&&t.t>=pd*.5&&Math.hypot(i.x-n,i.z-r)<fd&&(t.hit=!0,t.t=Math.max(t.t,pd+t.stay),this.score++,this.onHit(this.score),this.score>=this.def.goal&&(this.phase=`over`,this.onWin())),t.t>=pd*2+t.stay&&(t.hole=-1)}if(this.phase===`play`&&this.t>=this.def.time){this.fails++;let e=this.score;this.ready(),this.onFail(e)}}return this.pops.forEach((t,r)=>{let o=a[r];if(!o)return;if(this.phase!==`play`||t.hole<0){if(o.object.visible=this.phase===`over`&&r<this.def.holes.length,this.phase===`over`){let[t,a]=this.def.holes[r*2]??this.def.holes[0];o.puppet(new D(t,n.topAt(t,a)-.15,a),Math.atan2(i.x-t,i.z-a),0,e)}else{let[t,r]=this.def.holes[0];o.puppet(new D(t,n.topAt(t,r)-hd-1,r),0,0,e)}return}let[s,c]=this.def.holes[t.hole],l=Math.min(1,t.t/pd,Math.max(0,(pd*2+t.stay-t.t)/pd));o.object.visible=l>.02,o.puppet(new D(s,n.topAt(s,c)-hd*(1-l)-.15,c),Math.atan2(i.x-s,i.z-c),0,e)}),!0}ready(){this.phase=`ready`,this.t=0;for(let e of this.pops)e.hole=-1;this.onReady()}},_d=.9,vd=3.2,yd=2.5,bd=.35,xd=.6,Sd=0xfaf3e0,Cd=class{def;object=new O;phase=`off`;t=0;done=0;carrying=!1;wobble=0;drops=0;fails=0;wasOn=!1;warned=!1;last=null;lastHeading=0;clock=0;nestEggs=[];basketEggs=[];carried=new O;carriedEgg;falling;fallT=-1;onPick=()=>{};onWarn=()=>{};onDrop=()=>{};onDeliver=()=>{};onFail=()=>{};onWin=()=>{};get time(){return this.def.time}set time(e){this.def.time=e}constructor(e,t){this.def=e;let n=new S(.1,12,8);n.scale(1,1.3,1);let r=new f({color:Sd}),i=new f({color:0xd8b860}),a=new f({color:9067056}),[s,c]=e.nest,l=t.topAt(s,c),u=new o(new T(.32,.1,6,16),i);u.rotation.x=Math.PI/2,u.position.set(s,l+.08,c),this.object.add(u);for(let t=0;t<e.count;t++){let i=new o(n,r),a=t/e.count*Math.PI*2;i.position.set(s+Math.cos(a)*.13,l+.13,c+Math.sin(a)*.13),this.object.add(i),this.nestEggs.push(i)}let[d,p]=e.basket,m=t.topAt(d,p),h=new o(new b(.34,.26,.3,14,1,!0),a);h.position.set(d,m+.15,p),h.material.side=2;let g=new o(new E(.26,14),a);g.rotation.x=-Math.PI/2,g.position.set(d,m+.02,p),this.object.add(h,g);for(let t=0;t<e.count;t++){let i=new o(n,r),a=t/e.count*Math.PI*2;i.position.set(d+Math.cos(a)*.12,m+.14,p+Math.sin(a)*.12),i.visible=!1,this.object.add(i),this.basketEggs.push(i)}let _=new o(new x(.04,.02,.4),new f({color:0xc8ccd4}));_.position.z=.1;let v=new o(new S(.1,10,4,0,Math.PI*2,Math.PI/2,Math.PI/2),new f({color:0xc8ccd4,side:2}));v.position.z=.32,this.carriedEgg=new o(n,r),this.carriedEgg.position.set(0,.1,.32),this.carried.add(_,v,this.carriedEgg),this.carried.scale.setScalar(1.4),this.carried.visible=!1,this.falling=new o(n,r),this.falling.visible=!1,this.object.add(this.carried,this.falling),this.object.visible=!1}update(e,t,n,r,i,a){if(!n){this.wasOn=!1,this.phase=`off`,this.object.visible=!1,this.carrying=!1;return}this.wasOn||(this.wasOn=!0,this.fails=0,this.drops=0,this.reset()),this.object.visible=!0,this.clock+=e;let o=0,s=0;if(this.last&&e>0){let t=Math.hypot(r.x-this.last.x,r.z-this.last.z);t<xd&&(o=t/e);let n=i-this.lastHeading;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;t<xd&&(s=Math.abs(n)/e)}if(this.last=r.clone(),this.lastHeading=i,this.phase===`ready`||this.phase===`run`){let[t,n]=this.def.nest,[i,c]=this.def.basket;if(this.phase===`run`&&(this.t+=e),!this.carrying&&this.done+0<this.def.count&&Math.hypot(r.x-t,r.z-n)<_d&&(this.carrying=!0,this.wobble=0,this.warned=!1,this.phase===`ready`&&(this.phase=`run`,this.t=0),this.onPick()),this.carrying){let t=Math.max(0,o-vd)*.6+Math.max(0,s-yd)*.12+(a?0:.8);this.wobble=Math.max(0,this.wobble+(t-bd)*e),this.wobble>.6&&!this.warned&&(this.warned=!0,this.onWarn()),this.wobble<.3&&(this.warned=!1),this.wobble>=1?(this.carrying=!1,this.wobble=0,this.drops++,this.fallT=0,this.falling.position.copy(this.carriedEgg.getWorldPosition(new D)),this.onDrop()):Math.hypot(r.x-i,r.z-c)<_d&&(this.carrying=!1,this.wobble=0,this.done++,this.done>=this.def.count?(this.phase=`over`,this.onDeliver(this.done,this.def.count),this.onWin()):this.onDeliver(this.done,this.def.count))}if(this.phase===`run`&&this.t>=this.def.time){this.fails++;let e=this.done;this.reset(),this.onFail(e)}}let c=this.def.count-this.done-+!!this.carrying;if(this.nestEggs.forEach((e,t)=>e.visible=t<c),this.basketEggs.forEach((e,t)=>e.visible=t<this.done),this.carried.visible=this.carrying,this.carrying){this.carried.position.set(r.x+Math.sin(i)*.35,r.y+.62,r.z+Math.cos(i)*.35),this.carried.rotation.set(0,i,0);let e=this.wobble;this.carriedEgg.rotation.set(Math.sin(this.clock*9)*e*.5,0,Math.sin(this.clock*13)*e*.7),this.carriedEgg.position.x=Math.sin(this.clock*13)*e*.05}this.fallT>=0&&(this.fallT+=e,this.falling.visible=!0,this.falling.position.y=Math.max(t.topAt(this.falling.position.x,this.falling.position.z)+.1,this.falling.position.y-e*3*(1+this.fallT*4)),this.falling.rotation.z+=e*8,this.fallT>.8&&(this.fallT=-1,this.falling.visible=!1))}reset(){this.phase=`ready`,this.t=0,this.done=0,this.carrying=!1,this.wobble=0}},wd=1.5,Td=2.6,Ed=1.6,Dd=2.4,Od=.95,kd=.4,Ad=.6,jd=.3,Md=.36,Nd=class{def;object=new O;phase=`off`;t=0;score=0;pops=0;pos=new D;vy=0;drift=new ce;wasOn=!1;popT=-1;ball;skin;shadow;ground=0;onBlow=()=>{};onBump=()=>{};onPop=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r,i,a]=e.area;this.ground=t.topAt((n+i)/2,(r+a)/2),this.skin=new v({color:0xc8ecff,emissive:3164248,specular:0xffffff,shininess:90,transparent:!0,opacity:.55,depthWrite:!1});let s=new o(new S(.06,8,6),new l({color:0xffffff}));s.position.set(-.11,.13,.12);let c=new o(new T(Md*.98,.012,4,24),new l({color:0xffb0e0,transparent:!0,opacity:.6}));this.ball=new O,this.ball.add(new o(new S(Md,20,14),this.skin),s,c),this.shadow=new o(new E(.28,16),new l({color:0,transparent:!0,opacity:.25,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.object.add(this.ball,this.shadow),this.object.visible=!1}update(e,t,n){if(!t){this.wasOn=!1,this.phase=`off`,this.object.visible=!1;return}this.wasOn||(this.wasOn=!0,this.pops=0,this.ready()),this.object.visible=!0,this.t+=e;let[r,i,a,o]=this.def.area;if(this.phase===`ready`)this.ball.visible=!1,this.shadow.visible=!1,this.t>=wd&&(this.phase=`play`,this.t=0,this.score=0,this.pos.set((r+a)/2,Td,(i+o)/2),this.vy=0,this.newDrift(),this.onBlow());else if(this.phase===`play`){this.vy=Math.max(-.9,this.vy-Ed*e),this.pos.y+=this.vy*e,this.pos.x+=this.drift.x*e,this.pos.z+=this.drift.y*e,(this.pos.x<r+Md||this.pos.x>a-Md)&&(this.drift.x=-this.drift.x,this.pos.x=m.clamp(this.pos.x,r+Md,a-Md)),(this.pos.z<i+Md||this.pos.z>o-Md)&&(this.drift.y=-this.drift.y,this.pos.z=m.clamp(this.pos.z,i+Md,o-Md));let t=Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<Ad;if(this.vy<0&&this.pos.y<Od&&this.pos.y>kd&&t)this.vy=Dd,this.score++,this.newDrift(),this.onBump(this.score),this.score>=this.def.goal&&(this.phase=`over`,this.onWin());else if(this.pos.y<=jd){this.pops++,this.popT=0;let e=this.score;this.ready(),this.onPop(e)}}let s=this.ground;if(this.phase===`play`||this.phase===`over`){this.ball.visible=!0,this.shadow.visible=!0,this.ball.position.set(this.pos.x,s+this.pos.y,this.pos.z);let t=1+Math.sin(this.t*7)*.04;this.ball.scale.set(t,2-t,t),this.ball.rotation.y+=e*.8,this.shadow.position.set(this.pos.x,s+.02,this.pos.z);let n=m.clamp(1.3-this.pos.y*.25,.5,1.2);this.shadow.scale.setScalar(n),this.skin.opacity=.55}this.popT>=0&&(this.popT+=e,this.ball.visible=!0,this.ball.scale.setScalar(1+this.popT*4),this.skin.opacity=Math.max(0,.55-this.popT*2.5),this.popT>.22&&(this.popT=-1,this.ball.visible=!1))}newDrift(){let e=Math.random()*Math.PI*2,t=.35+.06*this.score;this.drift.set(Math.cos(e)*t,Math.sin(e)*t)}ready(){this.phase=`ready`,this.t=0}},Pd=1.8,Fd=.8,Id=6,Ld=.45,Rd=4,zd=3,Bd=2.2,Vd=4872304,Hd=5814527,Ud=class{def;object=new O;phase=`off`;t=0;got=0;made=0;away=0;losses=0;prints=[];wasOn=!1;wp=1;walked=0;side=1;back=[];geo=new E(.16,12);onReady=()=>{};onGo=()=>{};onStep=()=>{};onWarn=()=>{};onLose=()=>{};onWin=()=>{};constructor(e){this.def=e,this.object.visible=!1}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!r||!a){if(this.wasOn&&(this.clearPrints(),a)){let e=this.phase===`ready`?this.back:this.backPath();a.release(),e.length&&a.walkRoute(e,()=>{})}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}let o=this.def.path;this.wasOn||(this.wasOn=!0,this.losses=0,this.ready([o[0]])),this.object.visible=!0,this.t+=e;let s=a.heading,c=0,l=Math.hypot(i.x-a.position.x,i.z-a.position.z);if(this.phase===`ready`){let t=this.back[0];if(t){let n=this.walkTo(a,t,Bd*e);n!==null&&(s=n,c=Bd),Math.hypot(a.position.x-t[0],a.position.z-t[1])<.05&&this.back.shift()}else s=Math.atan2(i.x-a.position.x,i.z-a.position.z),this.t>1&&l<Pd&&(this.phase=`walk`,this.t=0,this.got=0,this.made=0,this.away=0,this.wp=1,this.walked=0,this.clearPrints(),this.onGo())}else if(this.phase===`walk`){let t=this.def.speed*e;for(c=this.def.speed;t>0&&this.wp<o.length;){let e=o[this.wp],r=Math.hypot(e[0]-a.position.x,e[1]-a.position.z),i=Math.min(r,t),c=this.walkTo(a,e,i);c!==null&&(s=c),this.walked+=i,this.walked>=Fd&&(this.walked-=Fd,this.drop(a.position.x,a.position.z,s,n)),r<=t&&this.wp++,t-=i}for(let e of this.prints)!e.got&&Math.hypot(i.x-e.x,i.z-e.z)<Ld&&(e.got=!0,e.mesh.material.color.setHex(Hd),this.got++,this.onStep(this.got));if(l>Rd?(this.away===0&&this.onWarn(),this.away+=e):this.away=0,this.away>=zd){this.losses++;let e=this.got;this.ready(this.backPath()),this.onLose(`far`,e)}else if(this.wp>=o.length){if(this.got>=this.def.goal)this.phase=`over`,this.onWin();else{this.losses++;let e=this.got;this.ready(this.backPath()),this.onLose(`few`,e)}}}else this.phase===`over`&&(s=Math.atan2(i.x-a.position.x,i.z-a.position.z));for(let t=this.prints.length-1;t>=0;t--){let n=this.prints[t];n.age+=e;let r=n.mesh.material;r.opacity=(n.got?.9:.8)*m.clamp((Id-n.age)/1.5,0,1),n.age>=Id&&(this.object.remove(n.mesh),r.dispose(),this.prints.splice(t,1))}return a.puppet(a.position.clone().setY(n.topAt(a.position.x,a.position.z)),s,c,e),!0}drop(e,t,n,r){this.side=-this.side;let i=Math.cos(n)*.14*this.side,a=-Math.sin(n)*.14*this.side,s=e+i,c=t+a,u=new o(this.geo,new l({color:Vd,transparent:!0,opacity:.8,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.scale.set(.8,1.25,1),u.rotation.z=n,u.position.set(s,r.topAt(s,c)+.03,c),this.object.add(u),this.prints.push({mesh:u,x:s,z:c,age:0,got:!1}),this.made++}backPath(){return this.def.path.slice(0,this.wp).reverse()}clearPrints(){for(let e of this.prints)this.object.remove(e.mesh),e.mesh.material.dispose();this.prints.length=0}ready(e){this.phase=`ready`,this.t=0,this.away=0,this.back=e,this.onReady()}walkTo(e,t,n){let r=t[0]-e.position.x,i=t[1]-e.position.z,a=Math.hypot(r,i);if(a<1e-4)return null;let o=Math.min(a,n);return e.position.x+=r/a*o,e.position.z+=i/a*o,Math.atan2(r,i)}},Wd=1,Gd=.4,Kd=.7,qd=2.5,Jd=1.3,Yd=[4.5,2.5,1.2],Xd=[4885759,9093232,0xffa030,0xff3a20],Zd=class{def;object=new O;phase=`off`;spots=[];found=0;missed=0;heat=-1;still=0;wasOn=!1;last=new D;dugAt=null;ground=0;t=0;avoid=[];ring;ringMat;pips=[];holes=[];onStart=()=>{};onHeat=()=>{};onFind=()=>{};onMiss=()=>{};onFail=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r,i,a]=e.area;this.ground=t.topAt((n+i)/2,(r+a)/2),this.ringMat=new l({color:Xd[0],transparent:!0,opacity:.7,depthWrite:!1}),this.ring=new o(new u(.42,.55,24),this.ringMat),this.ring.rotation.x=-Math.PI/2;for(let e=0;e<4;e++){let t=new o(new E(.11,12),new l({color:0xffffff,depthWrite:!1})),n=Math.PI/4+e*Math.PI/2;t.position.set(Math.cos(n)*.485,Math.sin(n)*.485,.01),this.ring.add(t),this.pips.push(t)}this.object.add(this.ring),this.object.visible=!1}update(e,t,n,r,i){if(!r)return this.wasOn&&this.clearHoles(),this.wasOn=!1,this.phase=`off`,this.heat=-1,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.bury(t,n),this.last.copy(i),this.onStart()),this.object.visible=!0,this.t+=e;let[a,o,s,c]=this.def.area,l=i.x>=a&&i.x<=s&&i.z>=o&&i.z<=c;for(let t=this.holes.length-1;t>=0;t--){let n=this.holes[t];n.age+=e,n.age>5?(this.object.remove(n.mesh),this.holes.splice(t,1)):n.age>4&&n.mesh.scale.setScalar(5-n.age)}if(this.phase!==`play`||!l)return this.ring.visible=!1,this.heat=-1,this.still=0,this.last.copy(i),this.phase===`play`;let u=1/0;for(let e of this.spots)e.found||(u=Math.min(u,Math.hypot(i.x-e.x,i.z-e.z)));let d=Yd.filter(e=>u<e).length;d!==this.heat&&(this.heat=d,this.onHeat(d)),this.ring.visible=!0,this.ringMat.color.setHex(Xd[d]),this.pips.forEach((e,t)=>e.visible=t<=d),this.ring.position.set(i.x,t.topAt(i.x,i.z)+.04,i.z),this.ring.scale.setScalar(1+Math.sin(this.t*(3+d*3))*.08);let f=Math.hypot(i.x-this.last.x,i.z-this.last.z);this.last.copy(i),this.dugAt&&Math.hypot(i.x-this.dugAt.x,i.z-this.dugAt.z)>Gd&&(this.dugAt=null);let p=n.some(e=>!e.away&&e.object.visible&&Math.hypot(e.position.x-i.x,e.position.z-i.z)<Jd);return f>.01||this.dugAt||p?this.still=0:this.still+=e,this.still>=Wd&&(this.still=0,this.dugAt=i.clone(),this.dig(i,t)),!0}dig(e,t){let r=t.topAt(e.x,e.z),i=this.spots.find(t=>!t.found&&Math.hypot(e.x-t.x,e.z-t.z)<Kd),a=new o(new E(.3,12),new l({color:0x9a7040,transparent:!0,opacity:.7,depthWrite:!1}));if(a.rotation.x=-Math.PI/2,a.position.set(e.x,r+.03,e.z),this.object.add(a),this.holes.push({mesh:a,age:0}),i){i.found=!0,this.found++;let e=new o(new n(.16),new f({color:0xffe070,emissive:8413200}));e.position.set(i.x,r+.25,i.z),this.object.add(e),this.holes.push({mesh:e,age:0}),this.heat=-1,this.found>=this.def.count?(this.phase=`over`,this.ring.visible=!1,this.onWin()):this.onFind(this.found,this.def.count)}else if(this.missed++,this.missed>=this.def.misses){let e=this.found;this.onFail(e),this.bury(t,null)}else this.onMiss(this.def.misses-this.missed)}bury(e,t){let[n,r,i,a]=this.def.area;t&&(this.avoid=[...this.def.avoid??[],...t.filter(e=>!e.away&&e.object.visible).map(e=>[e.position.x,e.position.z])]);let o=this.avoid,s=[];for(let t=Math.ceil(n);t<Math.floor(i);t++)for(let n=Math.ceil(r);n<Math.floor(a);n++){let r=t+.5,i=n+.5;Math.abs(e.topAt(r,i)-this.ground)>.05||e.isWater(r,i)||o.some(([e,t])=>Math.hypot(e-r,t-i)<1.8)||s.push([r,i])}this.spots.length=0;for(let e=0;e<400&&this.spots.length<this.def.count;e++){let[e,t]=s[Math.floor(Math.random()*s.length)];this.spots.some(n=>Math.hypot(n.x-e,n.z-t)<qd)||this.spots.push({x:e+(Math.random()-.5)*.4,z:t+(Math.random()-.5)*.4,found:!1})}this.found=0,this.missed=0,this.heat=-1,this.still=0,this.dugAt=null,this.phase=`play`}clearHoles(){for(let e of this.holes)this.object.remove(e.mesh);this.holes.length=0}},Qd=2.2,$d=.6,ef=.45,tf=2.6,nf=1.2,rf=.5,af=0xd8ff60,of=class{def;world;object=new O;phase=`off`;t=0;caught=0;spooks=0;fails=0;flies=[];speed=0;wasOn=!1;last=new D;clock=0;onReady=()=>{};onGo=()=>{};onSpook=()=>{};onCatch=()=>{};onFail=()=>{};onWin=()=>{};ground;constructor(e,t){this.def=e,this.world=t;let[n,r,i,a]=e.area;this.ground=t.topAt((n+i)/2,(r+a)/2);let s=new S(.05,6,4),c=new S(.14,8,6);for(let t=0;t<e.count;t++){let e=new l({color:af,transparent:!0,opacity:.5,depthWrite:!1,blending:2}),t=new O;t.add(new o(s,new l({color:0xf4ffb0})),new o(c,e)),this.object.add(t),this.flies.push({obj:t,glow:e,x:0,z:0,h:1,vx:0,vz:0,flee:0,caught:!1,phase:Math.random()*6})}this.object.visible=!1}update(e,t,n,r,i,a){if(!r)return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.fails=0,this.ready(),this.last.copy(i)),this.object.visible=!0,this.t+=e,this.clock+=e;let[o,s,c,l]=this.def.area,u=Math.hypot(i.x-this.last.x,i.z-this.last.z);this.last.copy(i),e>0&&u<.6&&(this.speed+=(u/e-this.speed)*Math.min(1,e*10));let d=i.x>=o&&i.x<=c&&i.z>=s&&i.z<=l;this.phase===`ready`&&this.t>1&&d&&(this.phase=`play`,this.t=0,this.onGo());let f=n.find(e=>e.def.id===this.def.npc&&!e.away),p=!1;if(this.flies.forEach((n,r)=>{if(n.caught){let t=this.clock*1.6+r*(Math.PI*2/this.flies.length),i=f?f.position.x:n.x,a=f?f.position.z:n.z;n.x+=(i+Math.cos(t)*.6-n.x)*Math.min(1,e*4),n.z+=(a+Math.sin(t)*.6-n.z)*Math.min(1,e*4),n.h+=(1+Math.sin(t*2)*.15-n.h)*Math.min(1,e*4)}else{let t=Math.hypot(i.x-n.x,i.z-n.z);if(this.phase===`play`&&t<$d){n.caught=!0,this.caught++,this.caught>=this.def.goal?(this.phase=`over`,this.onWin()):this.onCatch(this.caught);return}if(n.flee<=0&&t<Qd&&!a&&this.speed>rf){n.flee=nf;let e=Math.atan2(n.x-i.x,n.z-i.z)+(Math.random()-.5)*.8;n.vx=Math.sin(e)*tf,n.vz=Math.cos(e)*tf,p=!0}n.flee>0?(n.flee-=e,n.flee<=0&&this.wander(n)):Math.random()<e*.5&&this.wander(n);let r=n.x,u=n.z;n.x+=n.vx*e,n.z+=n.vz*e,this.open(n.x,n.z)||(n.x=r,n.z=u,n.vx=-n.vx,n.vz=-n.vz),(n.x<o+.3||n.x>c-.3)&&(n.vx=-n.vx,n.x=m.clamp(n.x,o+.3,c-.3)),(n.z<s+.3||n.z>l-.3)&&(n.vz=-n.vz,n.z=m.clamp(n.z,s+.3,l-.3)),n.h=.8+Math.sin(this.clock*1.3+n.phase)*.25}let u=n.flee>0?.5+.5*Math.sin(this.clock*30):.5+.5*Math.sin(this.clock*2.2+n.phase);n.glow.opacity=.2+.6*u,n.obj.position.set(n.x,t.topAt(n.x,n.z)+n.h,n.z)}),p&&(this.spooks++,this.onSpook()),this.phase===`play`&&this.t>=this.def.time){this.fails++;let e=this.caught;this.ready(),this.onFail(e)}return this.phase===`play`}open(e,t){for(let[n,r]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]])if(Math.abs(this.world.topAt(e+n,t+r)-this.ground)>.05||this.world.isWater(e+n,t+r))return!1;return!0}wander(e){let t=Math.random()*Math.PI*2;e.vx=Math.cos(t)*ef,e.vz=Math.sin(t)*ef}ready(){let[e,t,n,r]=this.def.area;this.phase=`ready`,this.t=0,this.caught=0;for(let i of this.flies){i.caught=!1,i.flee=0;for(let a=0;a<50&&(i.x=e+.5+Math.random()*(n-e-1),i.z=t+.5+Math.random()*(r-t-1),!this.open(i.x,i.z));a++);this.wander(i)}this.onReady()}},sf=3,cf=2.4,lf=0xffffff,uf=0xffc040,df=0xa58cff,ff=class{def;object=new O;phase=`off`;t=0;losses=0;cells=[];wasOn=!1;back=[];target=null;retarget=0;onReady=()=>{};onCount=()=>{};onGo=()=>{};onLeft=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r,i,a]=e.field,s=t.topAt(e.start[0],e.start[1]),u=new c(.9,.9);for(let e=n;e<i;e++)for(let n=r;n<a;n++){let r=e+.5,i=n+.5;if(Math.abs(t.topAt(r,i)-s)>.05||t.isWater(r,i))continue;let a=new l({color:lf,transparent:!0,opacity:.18,depthWrite:!1}),c=new o(u,a);c.rotation.x=-Math.PI/2,c.position.set(r,s+.025,i),this.object.add(c),this.cells.push({x:r,z:i,owner:0,mat:a})}this.object.visible=!1}score(){let e=0,t=0;for(let n of this.cells)n.owner===1?e++:n.owner===2&&t++;return[e,t]}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!r||!a)return this.wasOn&&a&&(a.release(),a.walkRoute([[a.def.at[0],a.def.at[1]]],()=>{})),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.losses=0,this.clear(),this.ready()),this.object.visible=!0;let o=this.t;this.t+=e;let[s,c,l,u]=this.def.field,d=i.x>=s&&i.x<=l&&i.z>=c&&i.z<=u,f=a.heading,p=0;if(this.phase===`ready`){let t=this.back[0];if(t){let n=this.moveTo(a,t,cf*e);n!==null&&(f=n,p=cf),Math.hypot(a.position.x-t[0],a.position.z-t[1])<.05&&this.back.shift()}else f=Math.atan2(i.x-a.position.x,i.z-a.position.z),this.t>1&&d&&(this.phase=`count`,this.t=0,this.clear(),this.onCount(sf))}else if(this.phase===`count`)f=Math.atan2(i.x-a.position.x,i.z-a.position.z),this.t>=sf?(this.phase=`play`,this.t=0,this.target=null,this.onGo()):Math.floor(o)!==Math.floor(this.t)&&this.onCount(sf-Math.floor(this.t));else if(this.phase===`play`){let t=this.cellAt(i.x,i.z);if(t&&this.own(t,1),this.retarget-=e,!this.target||this.target.owner===2||this.retarget<=0){this.retarget=.6;let e=null,t=1/0;for(let n of this.cells){if(n.owner===2)continue;let r=Math.hypot(n.x-a.position.x,n.z-a.position.z)+Math.random()*.3;r<t&&(t=r,e=n)}this.target=e}if(this.target){let t=this.moveTo(a,[this.target.x,this.target.z],this.def.speed*e);t!==null&&(f=t),p=this.def.speed}let n=this.cellAt(a.position.x,a.position.z);n&&this.own(n,2);for(let e of[20,10])if(this.def.time-this.t<=e&&this.def.time-o>e){let[t,n]=this.score();this.onLeft(e,t,n)}if(this.t>=this.def.time){let[e,t]=this.score();e>t?(this.phase=`over`,this.onWin(e,t)):(this.losses++,this.ready(),this.onLose(e,t))}}else this.phase===`over`&&(f=Math.atan2(i.x-a.position.x,i.z-a.position.z));return a.puppet(a.position.clone().setY(n.topAt(a.position.x,a.position.z)),f,p>0?p:0,e),this.phase===`play`||this.phase===`count`}cellAt(e,t){let n=Math.floor(e)+.5,r=Math.floor(t)+.5;return this.cells.find(e=>e.x===n&&e.z===r)}own(e,t){e.owner!==t&&(e.owner=t,e.mat.color.setHex(t===1?uf:df),e.mat.opacity=.6)}clear(){for(let e of this.cells)e.owner=0,e.mat.color.setHex(lf),e.mat.opacity=.18}ready(){this.phase=`ready`,this.t=0,this.back=[this.def.start],this.onReady()}moveTo(e,t,n){let r=t[0]-e.position.x,i=t[1]-e.position.z,a=Math.hypot(r,i);if(a<1e-4)return null;let o=Math.min(a,n);return e.position.x+=r/a*o,e.position.z+=i/a*o,Math.atan2(r,i)}},pf=1,mf=.22,hf=.6,gf=.5,_f=.55,vf=.8,yf=2,bf=class{def;object=new O;phase=`off`;rack=0;rolls=0;total=0;losses=0;pins=[];live=!1;wasOn=!1;ballOut=!1;settle=-1;downBefore=0;ground=0;onStart=()=>{};onFoul=()=>{};onRoll=()=>{};onRack=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r]=e.head;this.ground=t.topAt(n,r);let[i,a]=e.line,s=n-i,u=r-a,d=Math.hypot(s,u),p=s/d,m=u/d,h=new o(new c(1.2,.08),new l({color:0xe03a3a}));h.rotation.x=-Math.PI/2,h.rotation.z=-Math.atan2(p,m),h.position.set(i+p*.3,this.ground+.03,a+m*.3);let g=new o(new c(1.4,d+1.2),new l({color:0xf6e6c0,transparent:!0,opacity:.35,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.rotation.z=-Math.atan2(p,m),g.position.set((i+n)/2+p*.6,this.ground+.02,(a+r)/2+m*.6),this.object.add(g,h);let _=-m,v=p,ee=new f({color:0xe04030}),te=new f({color:0xf8f6f0}),y=[];for(let e=0;e<3;e++)for(let t=0;t<=e;t++){let i=(t-e/2)*.5;y.push([n+p*e*.4+_*i,r+m*e*.4+v*i])}for(let[e,t]of y){let n=new O,r=new o(new b(.07,.09,.3,10),te);r.position.y=.15;let i=new o(new b(.03,.07,.26,10),ee);i.position.y=.43;let a=new o(new S(.035,8,6),ee);a.position.y=.58,n.add(r,i,a),n.position.set(e,this.ground,t),this.object.add(n),this.pins.push({obj:n,x:e,z:t,down:!1,fall:0,dir:0,wait:-1})}this.object.visible=!1}get standing(){return this.pins.filter(e=>!e.down).length}thrown(e){this.phase!==`play`||this.live||this.settle>=0||(Math.hypot(e.x-this.def.line[0],e.z-this.def.line[1])>pf?this.onFoul():(this.live=!0,this.ballOut=!0,this.downBefore=this.pins.length-this.standing))}touch(e){if(this.live&&!(e.y>this.ground+hf))for(let t=0;t<this.pins.length;t++){let n=this.pins[t];!n.down&&Math.hypot(e.x-n.x,e.z-n.z)<mf&&this.knock(t,Math.atan2(n.x-e.x,n.z-e.z))}}knock(e,t){let n=this.pins[e];if(!n.down){n.down=!0,n.dir=t,n.wait=-1;for(let e of this.pins)!e.down&&e.wait<0&&Math.hypot(e.x-n.x,e.z-n.z)<gf&&Math.random()<_f&&(e.wait=.12)}}update(e,t,n){if(!t)this.wasOn=!1,this.phase=`off`,this.live=!1,this.object.visible=!1;else if(this.wasOn||(this.wasOn=!0,this.losses=0,this.begin(),this.onStart()),this.object.visible=!0,this.pins.forEach((t,n)=>{if(t.wait>=0&&(t.wait-=e,t.wait<0)){let e=this.pins.find(e=>e.down&&Math.hypot(e.x-t.x,e.z-t.z)<gf);this.knock(n,e?Math.atan2(t.x-e.x,t.z-e.z):Math.random()*6.28)}t.down&&t.fall<1&&(t.fall=Math.min(1,t.fall+e*4)),t.obj.rotation.set(0,0,0),t.obj.rotateOnWorldAxis(new D(Math.cos(t.dir),0,-Math.sin(t.dir)),t.fall*(Math.PI/2)),t.obj.position.set(t.x+Math.sin(t.dir)*t.fall*.08,this.ground+t.fall*.06,t.z+Math.cos(t.dir)*t.fall*.08)}),this.phase===`play`&&(this.live&&this.ballOut&&n&&(this.ballOut=!1,this.settle=vf),this.settle>=0)){if(this.settle-=e,this.settle<0&&!this.pins.some(e=>e.wait>=0)){this.live=!1,this.rolls++;let e=this.pins.length-this.standing-this.downBefore;this.total+=e;let t=this.standing===0;if(this.onRoll(e,t,this.total),t||this.rolls>=yf){if(this.rack++,this.rack>=this.def.racks){if(this.total>=this.def.goal)this.phase=`over`,this.onWin(this.total);else{this.losses++;let e=this.total;this.begin(),this.onLose(e)}}else this.rolls=0,this.setPins(),this.onRack(this.rack)}}else this.settle<0&&(this.settle=.05)}}begin(){this.phase=`play`,this.rack=0,this.rolls=0,this.total=0,this.live=!1,this.ballOut=!1,this.settle=-1,this.setPins()}setPins(){for(let e of this.pins)e.down=!1,e.fall=0,e.wait=-1}},xf=.75,Sf=.8,Cf=1,wf=[1,.8,.65,.9,.72,.85,.7],Tf=new w(4861984),Ef=new w(0xb09060),Df=new w(0xffd030),Of=new w(9072704),kf=class{def;object=new O;phase=`off`;t=0;can=0;pours=0;fails=0;beds=[];wasOn=!1;clock=0;wellRing;onReady=()=>{};onGo=()=>{};onFill=()=>{};onPour=()=>{};onEmpty=()=>{};onWilt=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let n=new f({color:4889146});for(let[r,i]of e.beds){let e=t.topAt(r,i),a=new f({color:Tf.clone()}),s=new o(new b(.42,.48,.08,14),a);s.position.set(r,e+.04,i);let c=new o(new b(.025,.03,.42,6),n);c.position.set(r,e+.29,i);let u=new o(new S(.08,6,4),n);u.scale.set(1.6,.4,.8),u.position.set(r-.09,e+.22,i);let d=u.clone();d.position.set(r+.09,e+.28,i);let p=new f({color:Df.clone()}),m=new O,h=new o(new b(.12,.12,.04,10),p);h.rotation.x=Math.PI/2;let g=new o(new b(.05,.05,.05,8),new f({color:5913114}));g.rotation.x=Math.PI/2,g.position.z=.01,m.add(h,g),m.position.set(r,e+.52,i);let _=new l({color:4235519}),v=new o(new x(.5,.05,.05),_);v.position.set(r,e+.85,i),this.object.add(s,c,u,d,m,v),this.beds.push({x:r,z:i,level:1,drain:0,soil:a,head:m,petal:p,bar:v,barMat:_})}let[r,i]=e.well;this.wellRing=new o(new u(.55,.7,24),new l({color:6340863,transparent:!0,opacity:.6,depthWrite:!1})),this.wellRing.rotation.x=-Math.PI/2,this.wellRing.position.set(r,t.topAt(r,i)+.03,i),this.object.add(this.wellRing),this.object.visible=!1}update(e,t,n){if(!t){this.wasOn=!1,this.phase=`off`,this.object.visible=!1;return}this.wasOn||(this.wasOn=!0,this.fails=0,this.ready()),this.object.visible=!0,this.t+=e,this.clock+=e;let r=Math.hypot(n.x-this.def.well[0],n.z-this.def.well[1])<Cf;if(this.phase===`ready`){if(this.t>1&&r){this.phase=`play`,this.t=0,this.can=this.def.cap,this.pours=0;let[e,t]=this.def.drain;this.beds.forEach((n,r)=>{n.level=wf[r%wf.length],n.drain=e+Math.random()*(t-e)}),this.onGo()}}else if(this.phase===`play`){r&&this.can<this.def.cap&&(this.can=this.def.cap,this.onFill());let t=!1;for(let r of this.beds)r.level-=r.drain*e,r.level<Sf&&Math.hypot(n.x-r.x,n.z-r.z)<xf&&(this.can>0?(r.level=1,this.can--,this.pours++,this.onPour(this.can)):this.onEmpty()),r.level<=0&&(t=!0);t?(this.fails++,this.ready(),this.onWilt()):this.t>=this.def.time&&(this.phase=`over`,this.onWin())}for(let e of this.beds){let t=this.phase===`play`||this.phase===`over`?m.clamp(e.level,0,1):1;e.soil.color.copy(Ef).lerp(Tf,t),e.petal.color.copy(Of).lerp(Df,Math.min(1,t*1.6)),e.head.rotation.set(-.3-(1-t)*1.1,.4,0),e.head.position.y=e.bar.position.y-.33-(1-t)*.12,e.bar.scale.x=Math.max(.02,t),e.bar.visible=this.phase===`play`,e.barMat.color.setHex(t<.3?0xff4030:t<.55?0xffb030:4235519)}this.wellRing.visible=this.phase!==`over`,this.wellRing.scale.setScalar(1+Math.sin(this.clock*4)*(this.phase===`ready`||this.can===0?.12:.03))}ready(){this.phase=`ready`,this.t=0,this.can=0;for(let e of this.beds)e.level=1;this.onReady()}},Af=2.6,jf=.45,Mf=.6,Nf=1.6,Pf=.5,Ff=1.4,If=class{def;object=new O;phase=`off`;t=0;round=0;wrongs=0;cups=[];pearl=0;chosen=-1;wasOn=!1;swapLeft=0;swap=null;stand=-1;standT=0;right=!1;armed=!1;pearlObj;ground=0;onWait=()=>{};onShow=()=>{};onPick=()=>{};onWin=()=>{};constructor(e,t){this.def=e;let[n,r]=e.slots[1];this.ground=t.topAt(n,r);let i=new f({color:0xf2d6c4}),a=new f({color:0xd8a890});e.slots.forEach(([e,t],n)=>{let r=new o(new E(.5,16),new l({color:0xc8b080,transparent:!0,opacity:.45,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,this.ground+.02,t),this.object.add(r);let s=new O,c=new o(new S(.3,16,8,0,Math.PI*2,0,Math.PI/2),i);c.scale.set(1,.75,1.1);for(let e=-2;e<=2;e++){let t=new o(new T(.3,.012,4,16,Math.PI),a);t.rotation.y=e*Math.PI/10,t.scale.set(1,.75,1),s.add(t)}s.add(c),s.scale.setScalar(1.4),s.position.set(e,this.ground,t),this.object.add(s),this.cups.push({obj:s,slot:n,lift:0})}),this.pearlObj=new o(new S(.13,12,8),new f({color:0xffffff,emissive:6974074})),this.object.add(this.pearlObj),this.object.visible=!1}pearlSlot(){return this.cups[this.pearl].slot}update(e,t,n){if(!t){this.wasOn=!1,this.phase=`off`,this.object.visible=!1;return}this.wasOn||(this.wasOn=!0,this.wrongs=0,this.round=0,this.t=0,this.reset(),this.phase=`wait`,this.onWait()),this.object.visible=!0,this.t+=e;let r=this.def.slots,i=r.findIndex(([e,t])=>Math.hypot(n.x-e,n.z-t)<jf);if(i<0&&(this.armed=!0),this.phase===`wait`)this.t>1&&Math.hypot(n.x-r[1][0],n.z-r[1][1])<Af&&this.show(`new`);else if(this.phase===`show`){let e=this.cups[this.pearl];e.lift=this.t<Nf?Math.min(1,this.t*4):Math.max(0,1-(this.t-Nf)*4),this.t>=1.9000000000000001&&(e.lift=0,this.phase=`shuffle`,this.t=0,this.swapLeft=this.def.swaps[this.round],this.swap=null)}else if(this.phase===`shuffle`){let t=this.def.times[this.round];if(!this.swap){if(this.swapLeft<=0)this.phase=`pick`,this.t=0,this.stand=-1,this.standT=0,this.onPick();else{let e=Math.floor(Math.random()*3),t=(e+1+Math.floor(Math.random()*2))%3;this.swap={a:e,b:t,t:0},this.swapLeft--}}if(this.swap){this.swap.t+=e/t;let n=Math.min(1,this.swap.t),i=this.cups.find(e=>e.slot===this.swap.a),a=this.cups.find(e=>e.slot===this.swap.b);this.arc(i,r[this.swap.a],r[this.swap.b],n,1),this.arc(a,r[this.swap.b],r[this.swap.a],n,-1),n>=1&&(i.slot=this.swap.b,a.slot=this.swap.a,this.swap=null)}}else if(this.phase===`pick`&&this.armed)i===this.stand?i>=0&&(this.standT+=e,this.standT>=Mf&&(this.chosen=this.cups.findIndex(e=>e.slot===i),this.right=this.chosen===this.pearl,this.phase=`reveal`,this.t=0)):(this.stand=i,this.standT=0);else if(this.phase===`reveal`){let e=Math.min(1,this.t*4);this.cups[this.chosen].lift=e,!this.right&&this.t>.5&&(this.cups[this.pearl].lift=Math.min(1,(this.t-.5)*4)),this.t>=Ff&&(this.right?(this.round++,this.round>=this.def.swaps.length?(this.phase=`over`,this.onWin()):this.show(`right`)):(this.wrongs++,this.round=0,this.show(`wrong`)))}if(this.phase!==`shuffle`)for(let e of this.cups){let[t,n]=r[e.slot];e.obj.position.set(t,this.ground+e.lift*Pf,n),e.obj.rotation.z=e.lift*.35}let a=this.cups[this.pearl],[o,s]=r[a.slot];this.pearlObj.position.set(this.phase===`shuffle`?a.obj.position.x:o,this.ground+.13,this.phase===`shuffle`?a.obj.position.z:s),this.pearlObj.visible=a.lift>.05}arc(e,t,n,r,i){let a=r*r*(3-2*r),o=t[0]+(n[0]-t[0])*a,s=t[1]+(n[1]-t[1])*a,c=Math.abs(n[0]-t[0])/2;e.obj.position.set(o,this.ground,s+Math.sin(a*Math.PI)*c*.7*i),e.obj.rotation.z=0}show(e){this.phase=`show`,this.t=0,this.chosen=-1,this.armed=!1;for(let e of this.cups)e.lift=0;this.pearl=Math.floor(Math.random()*3),this.onShow(this.round,e)}reset(){this.cups.forEach((e,t)=>{e.slot=t,e.lift=0})}},Lf=1,Rf=.4,zf=.65,Bf=.55,Vf=1.5,Hf=2.6,Uf=2.2,Wf=class{def;world;object=new O;phase=`off`;t=0;hits=0;losses=0;shots=[];next=1;outside=!1;wasOn=!1;home=null;last=new D;vel=new D;splashes=[];lines;ringGeo=new u(.5,.62,24);dropGeo=new S(.16,10,8);waterMat=new f({color:5945584,emissive:1722992,transparent:!0,opacity:.85});onReady=()=>{};onGo=()=>{};onShoot=()=>{};onHit=()=>{};onDodge=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,n){this.def=e,this.world=n;let[r,i,a,s]=e.area,c=n.topAt((r+a)/2,(i+s)/2)+.03,l=[new D(r,c,i),new D(a,c,i),new D(a,c,s),new D(r,c,s),new D(r,c,i)];this.lines=new me(new Ee().setFromPoints(l),new t({color:0xffffff})),this.object.add(this.lines);let u=new O,d=new f({color:0xd83a2a}),p=new o(new b(.13,.16,.5,12),d);p.position.y=.25;let m=new o(new S(.14,12,8),d);m.position.y=.5;let h=new o(new b(.06,.06,.42,8),d);h.rotation.z=Math.PI/2,h.position.y=.32,u.add(p,m,h),u.position.set(e.spot[0]+.55,n.topAt(e.spot[0],e.spot[1]),e.spot[1]-.45),this.object.add(u),this.object.visible=!1}inArea(e){let[t,n,r,i]=this.def.area;return e.x>=t&&e.x<=r&&e.z>=n&&e.z<=i}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!n||!i)return this.wasOn&&(this.clearShots(),i&&(i.release(),this.home&&i.walkRoute([this.home],()=>{}))),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;if(this.wasOn||(this.wasOn=!0,this.losses=0,this.home=[i.position.x,i.position.z],this.ready()),this.object.visible=!0,e>0){let t=(r.x-this.last.x)/e,n=(r.z-this.last.z)/e,i=Math.hypot(t,n)>8?0:Math.min(1,e*6);this.vel.x+=(t-this.vel.x)*i,this.vel.z+=(n-this.vel.z)*i}this.last.copy(r);let a=this.inArea(r);a||(this.outside=!0);let[o,s]=this.def.spot,c=o-i.position.x,l=s-i.position.z,u=Math.hypot(c,l),d=Math.atan2(r.x-i.position.x,r.z-i.position.z),f=0,p=i.position.clone();if(u>.05){let t=Math.min(u,Hf*e);p.x+=c/u*t,p.z+=l/u*t,d=Math.atan2(c,l),f=Hf}if(p.y=this.world.topAt(p.x,p.z),i.puppet(p,d,f,e),this.phase===`ready`)u<.1&&a&&this.outside&&(this.phase=`play`,this.t=0,this.hits=0,this.next=1,this.onGo());else if(this.phase===`play`){if(this.t+=e,this.next-=e,this.next<=0){let e=Math.min(1,this.t/this.def.time);this.next=Vf+-.75*e;let t=this.vel.x*Bf,n=this.vel.z*Bf,i=Math.hypot(t,n);if(i>1.6&&(t*=1.6/i,n*=1.6/i),this.shoot(r.x+t,r.z+n),e>.5&&Math.random()<.4){let e=Math.random()*Math.PI*2;this.shoot(r.x+Math.cos(e)*1.3,r.z+Math.sin(e)*1.3)}this.onShoot()}this.t>=this.def.time&&(this.phase=`over`,this.clearShots(),this.onWin())}let m=new D(i.position.x,i.position.y+.7,i.position.z);for(let t=this.shots.length-1;t>=0;t--){let n=this.shots[t];n.t+=e;let i=1-.55*Math.min(1,n.t/Lf);n.ring.scale.setScalar(i),n.ring.material.opacity=.35+.5*Math.min(1,n.t/Lf);let a=(n.t-.6)/Rf;if(a>0){let e=this.world.topAt(n.x,n.z),t=Math.min(1,a);n.drop.visible=!0,n.drop.position.set(m.x+(n.x-m.x)*t,m.y+(e-m.y)*t+Math.sin(t*Math.PI)*Uf,m.z+(n.z-m.z)*t)}if(n.t>=Lf){if(this.object.remove(n.ring,n.drop),n.ring.material.dispose(),this.shots.splice(t,1),this.splash(n.x,n.z),this.phase!==`play`)continue;if(Math.hypot(r.x-n.x,r.z-n.z)<zf){if(this.hits++,this.hits>=this.def.wet){this.losses++,this.clearShots(),this.onLose(),this.ready();break}this.onHit(this.hits)}else Math.hypot(r.x-n.x,r.z-n.z)<1.55&&this.onDodge()}}for(let t=this.splashes.length-1;t>=0;t--){let n=this.splashes[t];n.t+=e,n.mesh.scale.setScalar(1+n.t*3),n.mesh.material.opacity=Math.max(0,.8-n.t*2),n.t>.4&&(this.object.remove(n.mesh),n.mesh.material.dispose(),this.splashes.splice(t,1))}return this.phase===`play`}ready(){this.phase=`ready`,this.outside=!1,this.onReady()}shoot(e,t){let[n,r,i,a]=this.def.area;e=m.clamp(e,n+.3,i-.3),t=m.clamp(t,r+.3,a-.3);let s=new o(this.ringGeo,new l({color:3840744,transparent:!0,opacity:.35,depthWrite:!1,side:2}));s.rotation.x=-Math.PI/2,s.position.set(e,this.world.topAt(e,t)+.04,t);let c=new o(this.dropGeo,this.waterMat);c.scale.set(1,1,1.8),c.visible=!1,this.object.add(s,c),this.shots.push({x:e,z:t,t:0,ring:s,drop:c})}splash(e,t){let n=new o(this.ringGeo,new l({color:0xbfe6ff,transparent:!0,opacity:.8,depthWrite:!1,side:2}));n.rotation.x=-Math.PI/2,n.position.set(e,this.world.topAt(e,t)+.05,t),this.object.add(n),this.splashes.push({mesh:n,t:0})}clearShots(){for(let e of this.shots)this.object.remove(e.ring,e.drop),e.ring.material.dispose();this.shots=[]}},Gf=1.6,Kf=.45,qf=.45,Jf=3.2,Yf=2.4,Xf=.85,Zf=3,Qf=[.3,.6],$f=1.6,ep=class{def;world;object=new O;phase=`off`;round=0;losses=0;fouls=0;thunderIn=0;runners=[];seats=[];mine=-1;t=0;spin=0;wasOn=!1;won=!1;cloudMat=new f({color:16759e3,emissive:4855856});takenMat=new f({color:0x9aa8c0,emissive:1054760});mineMat=new f({color:0xffe08a,emissive:4864016});puff=new S(.24,12,8);onReady=()=>{};onRound=()=>{};onFoul=()=>{};onThunder=()=>{};onSit=()=>{};onOut=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.object.visible=!1}update(e,t,n,r){let i=e=>t.find(t=>t.def.id===e&&!t.away);if(!n){if(this.wasOn){for(let e of this.runners){let t=i(e.id);t&&(t.release(),t.walkRoute([e.home],()=>{}))}this.clearSeats()}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}this.wasOn||(this.wasOn=!0,this.losses=0,this.fouls=0,this.won=!1,this.runners=this.def.npcs.map(e=>{let t=i(e);return{id:e,home:t?[t.position.x,t.position.z]:this.def.center,in:!0,seat:-1,react:0,sat:!1}}),this.gather(),this.onReady()),this.object.visible=!0,this.t+=e;let[a,o]=this.def.center,s=Math.hypot(r.x-a,r.z-o),c=this.runners.filter(e=>e.in);if(this.phase===`gather`){let t=!0;c.forEach((n,r)=>{let[a,o]=this.ringAt(r,c.length);this.walkTo(i(n.id),a,o,Yf,e)||(t=!1)}),this.idleOut(i,e),t&&this.t>$f&&s<this.def.walk+Gf&&s>this.def.radius+Kf+.2&&(this.phase=`circle`,this.t=0,this.thunderIn=Zf+Math.random()*3,this.onRound(this.round,this.seats.length))}else if(this.phase===`circle`){if(this.spin+=Xf*e,c.forEach((t,n)=>{let r=i(t.id);if(!r)return;let[s,l]=this.ringAt(n,c.length),u=Math.atan2(-(l-o),s-a);this.place(r,s,l,u,Yf*.5,e)}),this.idleOut(i,e),s<this.def.radius+Kf)this.thunderIn>0&&(this.fouls++,this.thunderIn=Zf+Math.random()*3,this.onFoul(),this.phase=`gather`,this.t=$f);else if(this.thunderIn-=e,this.thunderIn<=0){this.phase=`rush`,this.t=0;for(let e of c)e.react=Qf[0]+Math.random()*(Qf[1]-Qf[0]),e.seat=-1,e.sat=!1;this.onThunder()}}else if(this.phase===`rush`){if(this.mine<0){let e=this.seats.findIndex(e=>e.by===-1&&Math.hypot(r.x-e.x,r.z-e.z)<qf);e>=0&&(this.seats[e].by=-2,this.mine=e,this.paint(),this.onSit())}if(c.forEach(t=>{let n=i(t.id);if(!n||t.sat)return;if(this.t<t.react||((t.seat<0||this.seats[t.seat].by!==-1)&&(t.seat=this.nearestFree(n.position,t)),t.seat<0)){this.place(n,n.position.x,n.position.z,n.heading,0,e);return}let r=this.seats[t.seat];this.walkTo(n,r.x,r.z,Jf,e)&&(r.by=this.runners.indexOf(t),t.sat=!0,this.paint())}),this.idleOut(i,e),this.seats.every(e=>e.by!==-1)){if(this.phase=`result`,this.t=0,this.mine<0)this.losses++,this.onLose();else{let e=c.find(e=>!e.sat);e.in=!1;let t=this.runners.filter(e=>e.in).length;this.onOut(e.id,t),t===0&&(this.won=!0)}}}else if(this.phase===`result`){if(c.forEach(t=>{let n=i(t.id);n&&this.place(n,n.position.x,n.position.z,n.heading,0,e)}),this.idleOut(i,e),this.t>=$f){if(this.won)this.phase=`over`,this.onWin();else{if(this.mine<0){this.round=0;for(let e of this.runners)e.in=!0}else this.round++;this.gather()}}}else if(this.phase===`over`){this.idleOut(i,e);for(let t of c){let n=i(t.id);n&&this.place(n,n.position.x,n.position.z,n.heading,0,e)}}let l=performance.now()/1e3;return this.seats.forEach((e,t)=>e.mesh.position.y=this.world.topAt(e.x,e.z)+.18+Math.sin(l*2+t)*.04),this.phase!==`over`}gather(){this.phase=`gather`,this.t=0,this.mine=-1,this.clearSeats();let e=this.runners.filter(e=>e.in).length,[t,n]=this.def.center;for(let r=0;r<e;r++){let i=r/e*Math.PI*2+Math.PI/2,a=t+Math.cos(i)*(e===1?0:this.def.radius),s=n+Math.sin(i)*(e===1?0:this.def.radius),c=new O;for(let[e,t,n]of[[0,0,1.25],[.17,.05,.9],[-.16,.06,.95],[.02,-.16,.85]]){let r=new o(this.puff,this.cloudMat);r.position.set(e,0,t),r.scale.set(n,n*.55,n),c.add(r)}c.position.set(a,this.world.topAt(a,s)+.18,s),this.object.add(c),this.seats.push({x:a,z:s,mesh:c,by:-1})}for(let e of this.runners)e.seat=-1,e.sat=!1}clearSeats(){for(let e of this.seats)this.object.remove(e.mesh);this.seats=[]}paint(){for(let e of this.seats){let t=e.by===-2?this.mineMat:e.by>=0?this.takenMat:this.cloudMat;e.mesh.children.forEach(e=>e.material=t)}}ringAt(e,t){let n=this.spin+e/Math.max(1,t)*Math.PI*2;return[this.def.center[0]+Math.cos(n)*this.def.walk,this.def.center[1]+Math.sin(n)*this.def.walk]}nearestFree(e,t){let n=-1,r=1/0;return this.seats.forEach((i,a)=>{if(i.by!==-1||this.runners.some(e=>e!==t&&e.in&&!e.sat&&e.seat===a))return;let o=Math.hypot(e.x-i.x,e.z-i.z);o<r&&(r=o,n=a)}),n<0&&this.seats.forEach((t,i)=>{if(t.by!==-1)return;let a=Math.hypot(e.x-t.x,e.z-t.z);a<r&&(r=a,n=i)}),n}idleOut(e,t){let[n,r]=this.def.center,i=0;for(let a of this.runners){if(a.in)continue;let o=e(a.id),s=n-1+i*1,c=r+this.def.walk+1.4;i++,o&&this.walkTo(o,s,c,Yf,t)&&this.place(o,s,c,Math.PI,0,t)}}walkTo(e,t,n,r,i){if(!e)return!0;let a=t-e.position.x,o=n-e.position.z,s=Math.hypot(a,o);if(s<.05)return this.place(e,t,n,e.heading,0,i),!0;let c=Math.min(s,r*i);return this.place(e,e.position.x+a/s*c,e.position.z+o/s*c,Math.atan2(a,o),r,i),s-c<.05}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}},tp=2.6,np=1.3,rp=1.1,ip=.38,ap=.6,op=Math.PI*2/3,sp=.9,cp=2.4,lp=class{def;world;object=new O;phase=`off`;t=0;grabs=0;losses=0;stun=0;wasOn=!1;away=!0;home=null;ribbon=new O;ribbonMat=new f({color:0xe0303a,emissive:4196878,side:2});onReady=()=>{};onGo=()=>{};onGrab=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let n=new o(new S(.05,8,6),this.ribbonMat),r=new C(.09,.16,4),i=new o(r,this.ribbonMat);i.rotation.z=Math.PI/2,i.position.x=-.09;let a=new o(r,this.ribbonMat);a.rotation.z=-Math.PI/2,a.position.x=.09;let s=new o(new c(.04,.16),this.ribbonMat);s.position.set(-.03,-.1,0),s.rotation.z=.25;let l=s.clone();l.position.x=.03,l.rotation.z=-.25,this.ribbon.add(n,i,a,s,l),this.object.add(this.ribbon),this.object.visible=!1}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!n||!i)return this.wasOn&&i&&(i.release(),this.home&&i.walkRoute([this.home],()=>{})),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.losses=0,this.home=[i.position.x,i.position.z],this.phase=`walk`,this.onReady()),this.object.visible=!0;let a=r.x-i.position.x,o=r.z-i.position.z,s=Math.hypot(a,o),c=Math.atan2(a,o),l=i.heading,u=0,d=i.position.clone();if(this.phase===`walk`){let[t,n]=this.def.center,r=t-d.x,i=n-d.z,a=Math.hypot(r,i);if(a>.05){let t=Math.min(a,cp*e);d.x+=r/a*t,d.z+=i/a*t,l=Math.atan2(r,i),u=cp}else this.phase=`ready`,this.away=s>3.6}else if(this.phase===`ready`)l=dp(l,c,3*e),s>3.6&&(this.away=!0),this.away&&s<tp&&(this.phase=`play`,this.t=0,this.grabs=0,this.stun=0,this.onGo());else if(this.phase===`play`){if(this.t+=e,this.stun>0)this.stun-=e,l+=e*Math.PI*2/sp,this.ribbon.visible=this.stun<.3;else{this.ribbon.visible=!0;let t=Math.abs(up(l,c)),n=d.x-Math.sin(l)*ip,i=d.z-Math.cos(l)*ip;t>op&&Math.hypot(r.x-n,r.z-i)<ap?(this.grabs++,this.stun=sp,this.grabs>=this.def.turns.length?(this.phase=`over`,this.ribbon.visible=!1,this.onWin()):this.onGrab(this.grabs)):(l=dp(l,c,this.def.turns[this.grabs]*e),s<np&&t<Math.PI/2&&s>.01&&(d.x-=a/s*rp*e,d.z-=o/s*rp*e,u=rp))}this.phase===`play`&&this.t>=this.def.time&&(this.phase=`ready`,this.away=!1,this.stun=0,this.ribbon.visible=!0,this.losses++,this.onLose())}let[f,p,h,g]=this.def.area;this.phase!==`walk`&&(d.x=m.clamp(d.x,f,h),d.z=m.clamp(d.z,p,g));let _=this.world.topAt(d.x,d.z);return d.y=Number.isFinite(_)?_:i.position.y,i.puppet(d,l,u,e),this.ribbon.position.set(d.x-Math.sin(l)*ip,d.y+.42,d.z-Math.cos(l)*ip),this.ribbon.rotation.y=l,this.phase===`play`}};function up(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function dp(e,t,n){let r=up(e,t);return e+m.clamp(r,-n,n)}var fp=3,pp=2.1,mp=1.8,hp=.9,gp=3.2,_p=.5,vp=.7,yp=1.5,bp=.7,xp=2.6,Sp=class{def;world;object=new O;phase=`off`;t=0;freezes=0;thaws=0;losses=0;runners=[];shout=0;leg=0;wasOn=!1;outside=!0;seekerHome=null;iceMat=new f({color:0xbfeaff,emissive:3832480,transparent:!0,opacity:.85});onReady=()=>{};onCount=()=>{};onGo=()=>{};onFreeze=()=>{};onThaw=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.object.visible=!1}inArea(e,t){let[n,r,i,a]=this.def.area;return e>=n&&e<=i&&t>=r&&t<=a}update(e,t,n,r){let i=e=>t.find(t=>t.def.id===e&&!t.away),a=i(this.def.seeker);if(!n||!a){if(this.wasOn){if(a){a.release();let e=this.def.route.slice(0,-1).reverse();this.seekerHome&&e.push(this.seekerHome),a.walkRoute(e,()=>{})}for(let e of this.runners){let t=i(e.id);t&&(t.release(),t.walkRoute([e.home],()=>{})),this.object.remove(e.crystal)}this.runners=[]}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}this.wasOn||(this.wasOn=!0,this.losses=0,this.seekerHome=[a.position.x,a.position.z],this.leg=0,this.runners=this.def.runners.map(e=>{let t=i(e),n=t?[t.position.x,t.position.z]:[this.def.area[0]+1,this.def.area[1]+1],r=this.makeCrystal();return this.object.add(r),{id:e,home:n,frozen:!1,safe:0,goal:n,crystal:r}}),this.phase=`walk`,this.onReady()),this.object.visible=!0;let o=this.inArea(r.x,r.z);if(o||(this.outside=!0),this.phase===`walk`){let[t,n]=this.def.route[this.leg];this.moveTo(a,t,n,xp,e,!1)&&(this.leg<this.def.route.length-1?this.leg++:this.phase=`ready`),this.holdRunners(i,e)}else if(this.phase===`ready`)this.face(a,r.x,r.z,e),this.holdRunners(i,e),o&&this.outside&&(this.phase=`count`,this.t=0,this.onCount());else if(this.phase===`count`)this.t+=e,this.place(a,a.position.x,a.position.z,a.heading,0,e),this.runAll(i,a,e),this.t>=fp&&(this.phase=`play`,this.t=0,this.freezes=0,this.thaws=0,this.onGo());else if(this.phase===`play`){this.t+=e;let t=Math.min(1,this.t/this.def.time),n=null;for(let e of this.runners){let t=i(e.id);if(!t||e.frozen||e.safe>0)continue;let r=Math.hypot(t.position.x-a.position.x,t.position.z-a.position.z);(!n||r<n.d)&&(n={r:e,n:t,d:r})}if(this.shout=Math.max(0,this.shout-e),this.shout>0&&(n=null),n){if(this.moveTo(a,n.n.position.x,n.n.position.z,pp+.6999999999999997*t,e,!0),n.d<_p){n.r.frozen=!0,this.freezes++,this.shout=bp;let e=this.runners.filter(e=>!e.frozen).length;if(e===0)return this.losses++,this.onLose(),this.reset(a),!1;this.onFreeze(n.r.id,e)}}else this.place(a,a.position.x,a.position.z,a.heading,0,e);for(let t of this.runners){t.safe=Math.max(0,t.safe-e);let n=i(t.id);n&&t.frozen&&Math.hypot(r.x-n.position.x,r.z-n.position.z)<vp&&(t.frozen=!1,t.safe=yp,this.thaws++,this.onThaw(t.id))}if(this.runAll(i,a,e),this.t>=this.def.time){this.phase=`over`;for(let e of this.runners)e.frozen=!1;this.onWin()}}else this.phase===`over`&&(this.face(a,r.x,r.z,e),this.holdRunners(i,e));let s=performance.now()/1e3;for(let e of this.runners){let t=i(e.id);e.crystal.visible=!!t&&e.frozen,t&&e.frozen&&(e.crystal.position.set(t.position.x,t.position.y+1.15+Math.sin(s*3)*.05,t.position.z),e.crystal.rotation.y=s*1.5)}return this.phase===`play`}reset(e){this.shout=0;for(let e of this.runners)e.frozen=!1,e.safe=0,e.crystal.visible=!1;let[t,n]=this.def.route[this.def.route.length-1];e.position.set(t,e.position.y,n),this.phase=`ready`,this.outside=!1}runAll(e,t,n){let[r,i,a,o]=this.def.area;for(let s of this.runners){let c=e(s.id);if(!c)continue;if(s.frozen){this.place(c,c.position.x,c.position.z,c.heading,0,n);continue}let l=c.position.x-t.position.x,u=c.position.z-t.position.z,d=Math.hypot(l,u);d<gp&&d>.01&&this.phase===`play`?this.moveTo(c,c.position.x+l/d*2,c.position.z+u/d*2,mp,n,!0):(Math.hypot(s.goal[0]-c.position.x,s.goal[1]-c.position.z)<.3&&(s.goal=[r+.6+Math.random()*(a-r-1.2),i+.6+Math.random()*(o-i-1.2)]),!this.moveTo(c,s.goal[0],s.goal[1],hp,n,!0)&&this.stuck&&(s.goal=[c.position.x,c.position.z]))}}holdRunners(e,t){for(let n of this.runners){let r=e(n.id);r&&this.place(r,r.position.x,r.position.z,r.heading,0,t)}}face(e,t,n,r){this.place(e,e.position.x,e.position.z,Math.atan2(t-e.position.x,n-e.position.z),0,r)}stuck=!1;moveTo(e,t,n,r,i,a){let o=t-e.position.x,s=n-e.position.z,c=Math.hypot(o,s);if(this.stuck=!1,c<.05)return this.place(e,e.position.x,e.position.z,e.heading,0,i),!0;let l=Math.min(c,r*i),u=Math.atan2(o,s);for(let t of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3]){let n=u+t,o=e.position.x+Math.sin(n)*l,s=e.position.z+Math.cos(n)*l;if(!a||this.ok(o,s))return this.place(e,o,s,n,r,i),t===0&&c-l<.05}return this.stuck=!0,this.place(e,e.position.x,e.position.z,e.heading,0,i),!1}ok(e,t){if(!this.inArea(e,t))return!1;let n=this.world.topAt(e,t);return Number.isFinite(n)&&n<.5&&!this.world.isWater(e,t)}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}makeCrystal(){let e=new O,t=new o(new n(.16),this.iceMat);t.scale.set(.8,1.3,.8),e.add(t);for(let t=0;t<3;t++){let r=new o(new n(.07),this.iceMat),i=t/3*Math.PI*2;r.position.set(Math.cos(i)*.24,-.08,Math.sin(i)*.24),e.add(r)}return e.visible=!1,e}},Cp=1.2,wp=.6,Tp=2.8,Ep=2.5,Dp=.9,Op=.9,kp=1,Ap=1.8,jp=class{def;world;object=new O;phase=`off`;t=0;gate=0;losses=0;line=[];chicks=[];trail=[];wasOn=!1;away=!0;warned=-1;flags=[];ring;markMat=new l({color:0xffd040});onGather=()=>{};onGo=()=>{};onLost=()=>{};onFound=()=>{};onGate=()=>{};onWait=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let n=new b(.03,.03,.9,6),r=new f({color:6965808}),i=new c(.3,.2),a=[0xe04040,4235488,4243552,0xe0a030,0xa060d0];e.gates.forEach(([e,s],c)=>{let l=new O,u=t.topAt(e,s);for(let e of[-1,1]){let t=new o(n,r);t.position.set(e*.55,.45,0);let s=new o(i,new f({color:a[c%a.length],side:2}));s.position.set(e*.55+.15,.78,0),l.add(t,s)}l.position.set(e,Number.isFinite(u)?u:0,s),this.object.add(l),this.flags.push(l)}),this.ring=new o(new u(.75,.9,28),new l({color:0xffe060,transparent:!0,opacity:.7,depthWrite:!1,side:2})),this.ring.rotation.x=-Math.PI/2,this.object.add(this.ring),this.object.visible=!1}target(){return this.gate<this.def.gates.length?this.def.gates[this.gate]:this.def.home}update(e,t,n,r){let i=e=>t.find(t=>t.def.id===e&&!t.away);if(!n){if(this.wasOn){for(let e of this.chicks){let t=i(e.id);t&&(t.release(),t.walkRoute([this.def.start,this.def.door,e.home],()=>{})),this.object.remove(e.mark)}this.chicks=[]}return this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1}if(!this.wasOn){this.wasOn=!0,this.losses=0;let[e,t]=this.def.start;this.chicks=this.def.chicks.map((n,r)=>{let a=i(n),s=new o(new S(.07,8,6),this.markMat);return s.visible=!1,this.object.add(s),{id:n,home:a?[a.position.x,a.position.z]:[e,t],lost:!1,out:!1,spot:[e-.5+r*.5,t+.35],mark:s}}),this.regather(),this.onGather()}this.object.visible=!0;let a=performance.now()/1e3,s=Math.hypot(r.x-this.def.start[0],r.z-this.def.start[1]);if(this.phase===`gather`||this.phase===`ready`){let t=!0;for(let n of this.chicks)n.out?this.walkTo(i(n.id),n.spot[0],n.spot[1],Ap,e,r)||(t=!1):(this.walkTo(i(n.id),this.def.door[0],this.def.door[1],Ap,e,r)&&(n.out=!0),t=!1);if(t&&this.phase===`gather`&&(this.phase=`ready`,this.away=s>2.7),this.phase===`ready`&&(s>2.7&&(this.away=!0),this.away&&s<Cp)){this.phase=`lead`,this.t=0,this.gate=0,this.warned=-1,this.trail=[r.clone()],this.line=this.chicks.map((e,t)=>t);for(let e of this.chicks)e.lost=!1;this.onGo()}}else if(this.phase===`lead`){this.t+=e;let t=this.trail[this.trail.length-1];Math.hypot(r.x-t.x,r.z-t.z)>.1&&(this.trail.push(r.clone()),this.trail.length>600&&this.trail.shift()),this.line.forEach((t,n)=>{let a=this.chicks[t],o=i(a.id);if(!o)return;let[s,c]=this.trailAt((n+1)*wp,r);Math.hypot(s-o.position.x,c-o.position.z)>Ep?(a.lost=!0,this.onLost()):this.walkTo(o,s,c,Tp,e,r)}),this.line=this.line.filter(e=>!this.chicks[e].lost),this.chicks.forEach((t,n)=>{if(!t.lost)return;let a=i(t.id);a&&(this.place(a,a.position.x,a.position.z,Math.atan2(r.x-a.position.x,r.z-a.position.z),0,e),Math.hypot(r.x-a.position.x,r.z-a.position.z)<Dp&&(t.lost=!1,this.line.push(n),this.onFound()))});let[n,a]=this.target(),o=Math.hypot(r.x-n,r.z-a),s=this.chicks.every(e=>!e.lost);if(this.gate<this.def.gates.length)o<Op&&(s?(this.gate++,this.warned=-1,this.onGate(this.gate,this.def.gates.length)):this.warned!==this.gate&&(this.warned=this.gate,this.onWait()));else if(o<kp&&s){let e=i(this.chicks[this.line[this.line.length-1]]?.id??``);(!e||Math.hypot(e.position.x-n,e.position.z-a)<kp+this.line.length*wp)&&(this.phase=`over`,this.onWin())}this.phase===`lead`&&this.t>=this.def.time&&(this.losses++,this.onLose(),this.regather())}else if(this.phase===`over`)for(let t of this.chicks){let n=i(t.id);n&&this.place(n,n.position.x,n.position.z,Math.atan2(r.x-n.position.x,r.z-n.position.z),0,e)}let[c,l]=this.target(),u=this.world.topAt(c,l);this.ring.visible=this.phase===`lead`,this.ring.position.set(c,(Number.isFinite(u)?u:0)+.04,l),this.ring.scale.setScalar(1+Math.sin(a*4)*.06),this.flags.forEach((e,t)=>e.scale.y=this.phase===`lead`&&t<this.gate?.6:1);for(let e of this.chicks){let t=i(e.id);e.mark.visible=!!t&&e.lost,t&&e.lost&&e.mark.position.set(t.position.x,t.position.y+.85+Math.abs(Math.sin(a*5))*.12,t.position.z)}return this.phase===`lead`}regather(){this.phase=`gather`,this.gate=0,this.line=[],this.trail=[],this.away=!1;for(let e of this.chicks)e.lost=!1}trailAt(e,t){let n=e,r=t.x,i=t.z;for(let e=this.trail.length-1;e>=0;e--){let t=this.trail[e],a=Math.hypot(r-t.x,i-t.z);if(a>=n){let e=n/a;return[r+(t.x-r)*e,i+(t.z-i)*e]}n-=a,r=t.x,i=t.z}return[r,i]}walkTo(e,t,n,r,i,a){if(!e)return!0;let o=t-e.position.x,s=n-e.position.z,c=Math.hypot(o,s);if(c<.05)return this.place(e,e.position.x,e.position.z,Math.atan2(a.x-e.position.x,a.z-e.position.z),0,i),!0;let l=Math.min(c,r*i);return this.place(e,e.position.x+o/c*l,e.position.z+s/c*l,Math.atan2(o,s),l/Math.max(i,1e-4),i),c-l<.05}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}},Mp=1.6,Np=.6,Pp=2.6,Fp=1.4,Ip=Math.PI*1.7,Lp=.8,Rp=2.2,zp=[`jump`,`hide`,`spin`,`step`],Bp=class{def;world;object=new O;phase=`off`;t=0;right=0;wrong=0;losses=0;move=`jump`;said=!0;queue=[];wasOn=!1;away=!0;home=null;spun=0;lastHeading=0;from=new D;mark;onReady=()=>{};onCall=()=>{};onRight=()=>{};onWrong=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[n,r]=this.markAt(),i=t.topAt(n,r);this.mark.position.set(n,(Number.isFinite(i)?i:0)+.03,r),this.object.add(this.mark),this.object.visible=!1}markAt(){let[e,t]=this.def.spot;return[e+Math.sin(this.def.heading)*Mp,t+Math.cos(this.def.heading)*Mp]}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!n||!i)return this.wasOn&&i&&(i.release(),this.home&&i.walkRoute([this.home],()=>{})),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.losses=0,this.home=[i.position.x,i.position.z],this.phase=`walk`,this.onReady()),this.object.visible=!0;let[a,o]=this.markAt(),s=Math.hypot(r.position.x-a,r.position.z-o)<Np;if(Math.hypot(r.position.x-a,r.position.z-o)>1.7999999999999998&&(this.away=!0),this.phase===`walk`){let[t,n]=this.def.spot,r=t-i.position.x,a=n-i.position.z,o=Math.hypot(r,a);if(o<.05)this.phase=`ready`,this.place(i,t,n,this.def.heading,0,e);else{let t=Math.min(o,Rp*e);this.place(i,i.position.x+r/o*t,i.position.z+a/o*t,Math.atan2(r,a),Rp,e)}}else this.place(i,this.def.spot[0],this.def.spot[1],this.def.heading,0,e);if(this.phase===`ready`)this.away&&s&&(this.right=0,this.wrong=0,this.rest());else if(this.phase===`rest`)this.t+=e,this.t>=Fp&&this.call(r);else if(this.phase===`call`){this.t+=e;let t=r.heading-this.lastHeading;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;this.spun+=Math.abs(t),this.lastHeading=r.heading;let n=r.onGround?r.hiding?`hide`:this.spun>=Ip?`spin`:Math.hypot(r.position.x-this.from.x,r.position.z-this.from.z)>Lp?`step`:null:`jump`,i=Pp+-1*Math.min(1,this.right/Math.max(1,this.def.goal-1));n?this.said&&n===this.move?this.good():this.bad(this.said?`other`:`fooled`):this.t>=i&&(this.said?this.bad(`late`):this.good())}let c=performance.now()/1e3;return this.mark.scale.setScalar(this.phase===`ready`?1+Math.sin(c*4)*.08:1),this.phase===`rest`||this.phase===`call`}rest(){this.phase=`rest`,this.t=0}call(e){let t=this.queue.shift();t?(this.move=t.move,this.said=t.said):(this.move=zp[Math.floor(Math.random()*zp.length)],this.said=Math.random()<.7),this.phase=`call`,this.t=0,this.spun=0,this.lastHeading=e.heading,this.from.copy(e.position),this.onCall(this.move,this.said)}good(){this.right++;let e=this.said;this.right>=this.def.goal?(this.phase=`over`,this.onWin()):(this.onRight(this.right,e),this.rest())}bad(e){this.wrong++,this.wrong>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.onLose()):(this.onWrong(this.wrong,e),this.rest())}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}},Vp=1,Hp=7,Up=.5,Wp=.6,Gp=2.2,Kp=class{def;world;object=new O;phase=`off`;round=0;cur=0;fouls=0;losses=0;t=0;wasOn=!1;away=!0;air=!1;home=null;cells=[];stone;startBar;tossFrom=new D;onReady=()=>{};onToss=()=>{};onHop=()=>{};onFoul=()=>{};onClear=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let n=(e,n)=>{let r=t.topAt(e,n);return(Number.isFinite(r)?r:0)+.03};for(let t=1;t<=Hp;t++){let r=t===Hp?new E(.75,28):new c(Vp*.92,Vp*.92),i=new o(r,new l({color:t===Hp?0xfff0a0:0xa8d4ff,transparent:!0,opacity:.75,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.rotation.z=e.heading;let[a,s]=this.at(t);i.position.set(a,n(a,s),s),this.cells.push(i),this.object.add(i)}this.startBar=new o(new c(Vp*1.1,.12),new l({color:0xffffff,depthWrite:!1})),this.startBar.rotation.x=-Math.PI/2,this.startBar.rotation.z=e.heading;{let[e,t]=this.at(.5);this.startBar.position.set(e,n(e,t)+.01,t)}this.object.add(this.startBar),this.stone=new o(new S(.16,12,8),new k({color:9079442,roughness:.9})),this.stone.scale.y=.55,this.stone.visible=!1,this.object.add(this.stone),this.object.visible=!1}at(e){let[t,n]=this.def.start,r=e===Hp?e+.25:e;return[t+Math.sin(this.def.heading)*r*Vp,n+Math.cos(this.def.heading)*r*Vp]}get stoneCell(){return this.def.stones[this.round]??0}get next(){let e=this.cur+1;return e===this.stoneCell?e+1:e}cellOf(e,t){let[n,r]=this.def.start,i=e-n,a=t-r,o=Math.sin(this.def.heading),s=Math.cos(this.def.heading),c=(i*o+a*s)/Vp,l=Math.abs(i*s-a*o)/Vp;return c>=6.38&&c<=8.12&&Math.hypot(c-7.25,l)<=.87?Hp:l>.62||c<-.62?-1:c<.5?0:c<6.5?Math.round(c):-1}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!n||!i)return this.wasOn&&i&&(i.release(),this.home&&i.walkRoute([this.home],()=>{})),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.losses=0,this.home=[i.position.x,i.position.z],this.phase=`walk`,this.onReady()),this.object.visible=!0;let[a,o]=this.at(0),s=Math.hypot(r.position.x-a,r.position.z-o)<Up&&r.onGround;Math.hypot(r.position.x-a,r.position.z-o)>2&&(this.away=!0);let[c,l]=this.def.spot;if(this.phase===`walk`){let t=c-i.position.x,n=l-i.position.z,r=Math.hypot(t,n);if(r<.05)this.phase=`ready`,this.cur=0;else{let a=Math.min(r,Gp*e);this.place(i,i.position.x+t/r*a,i.position.z+n/r*a,Math.atan2(t,n),Gp,e)}}else{let[t,n]=this.at(3);this.place(i,c,l,Math.atan2(t-c,n-l),0,e)}if(this.phase===`ready`)this.away&&s&&(this.round=0,this.fouls=0,this.toss(i));else if(this.phase===`back`)s&&this.toss(i);else if(this.phase===`toss`){this.t+=e;let t=Math.min(1,this.t/Wp),[n,i]=this.at(this.stoneCell),a=this.world.topAt(n,i);this.stone.position.set(this.tossFrom.x+(n-this.tossFrom.x)*t,this.tossFrom.y+((Number.isFinite(a)?a:0)+.08-this.tossFrom.y)*t+Math.sin(t*Math.PI)*1.2,this.tossFrom.z+(i-this.tossFrom.z)*t),t>=1&&(this.phase=`play`,this.air=!r.onGround)}else this.phase===`play`&&this.play(r);let u=1+Math.sin(performance.now()/250)*.05;return this.cells.forEach((e,t)=>{let n=t+1,r=e.material,i=this.phase===`play`||this.phase===`toss`;r.color.setHex(i&&n===this.stoneCell?0x9aa0a8:i&&n<=this.cur?0xffd84a:n===Hp?0xfff0a0:0xa8d4ff)}),this.startBar.scale.x=this.phase===`ready`||this.phase===`back`?u:1,this.phase===`toss`||this.phase===`play`||this.phase===`back`}play(e){let t=this.cellOf(e.position.x,e.position.z);if(!e.onGround)this.air=!0;else if(this.air){if(this.air=!1,t===this.cur)return;if(t===-1)return this.foul(`out`);if(t===this.stoneCell)return this.foul(`stone`);if(t!==this.next)return this.foul(`skip`);if(this.cur=t,t===Hp){if(this.round++,this.round>=this.def.stones.length){this.phase=`over`,this.stone.visible=!1,this.onWin();return}this.phase=`back`,this.stone.visible=!1,this.onClear(this.round);return}this.onHop(t)}else if(t!==this.cur){if(this.cur===0&&t===-1){this.phase=`back`,this.stone.visible=!1;return}this.foul(t===-1?`out`:`walk`)}}foul(e){this.fouls++,this.cur=0,this.stone.visible=!1,this.fouls>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.onLose()):(this.phase=`back`,this.onFoul(this.fouls,e))}toss(e){this.phase=`toss`,this.t=0,this.cur=0,this.air=!1,this.tossFrom.set(e.position.x,e.position.y+1,e.position.z),this.stone.visible=!0,this.stone.position.copy(this.tossFrom),e.emote(`Throw`),this.onToss(this.round,this.stoneCell)}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}},qp=.6,Jp=1.9,Yp=.7,Xp=2.4,Zp=1,Qp=2.6,$p=3.4,em=.55,tm=.8,nm=class{def;world;object=new O;phase=`off`;t=0;caught=0;losses=0;mice=[];away=!0;mark;dark;cues=[];last=new D;speed=0;onStart=()=>{};onSqueak=()=>{};onFlee=()=>{};onCatch=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[n,r]=e.mark;this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark),this.dark=new o(new u(Jp,80,64,1),new l({color:329226,transparent:!0,opacity:.94,depthTest:!1,depthWrite:!1})),this.dark.rotation.x=-Math.PI/2,this.dark.renderOrder=998,this.dark.visible=!1,this.object.add(this.dark);for(let[t,n]of e.spawns){let e=this.makeMouse();this.object.add(e),this.mice.push({object:e,x:t,z:n,heading:0,caught:!1,squeak:1,turn:1,flee:0})}for(let e=0;e<4;e++){let e=new o(new u(.8,1,32),new l({color:0xffe066,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.renderOrder=999,e.visible=!1,this.object.add(e),this.cues.push({mesh:e,t:tm})}this.hideMice(),this.object.visible=!1}update(e,t,n){if(!t)return this.phase===`play`&&this.stop(),this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0),this.object.visible=!0;let[r,i]=this.def.mark,a=Math.hypot(n.x-r,n.z-i);a>1.7999999999999998&&(this.away=!0);let o=e>0?Math.hypot(n.x-this.last.x,n.z-this.last.z)/e:0;this.last.copy(n),this.speed+=((o>30?0:Math.min(o,8))-this.speed)*(1-Math.exp(-e/.12));let s=this.speed;if(this.phase===`ready`)this.mark.visible=!0,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.away&&a<qp&&this.begin();else if(this.phase===`play`){this.mark.visible=!1,this.t+=e,this.dark.position.set(n.x,n.y+.05,n.z);for(let t of this.mice)if(!t.caught&&(this.move(t,e,n,s),Math.hypot(t.x-n.x,t.z-n.z)<em)){if(t.caught=!0,t.object.visible=!1,this.caught++,this.caught>=this.mice.length)return this.stop(),this.phase=`ready`,this.away=!1,this.onWin(),!1;this.onCatch(this.caught)}if(this.t>=this.def.time)return this.stop(),this.losses++,this.phase=`ready`,this.away=!1,this.onLose(),!1}for(let t of this.cues){if(t.t>=tm)continue;t.t+=e;let n=Math.min(1,t.t/tm);t.mesh.scale.setScalar(.25+n*.6),t.mesh.material.opacity=.9*(1-n),t.mesh.visible=n<1}return this.phase===`play`}begin(){this.phase=`play`,this.t=0,this.caught=0,this.def.spawns.forEach(([e,t],n)=>{let r=this.mice[n];r.x=e,r.z=t,r.heading=Math.random()*Math.PI*2,r.caught=!1,r.squeak=.6+n*.8,r.turn=1+Math.random(),r.flee=0,r.object.visible=!0,this.placeMouse(r)}),this.dark.visible=!0,this.onStart()}stop(){this.dark.visible=!1,this.hideMice()}hideMice(){for(let e of this.mice)e.object.visible=!1}move(e,t,n,r){let i=Math.hypot(e.x-n.x,e.z-n.z);r>$p&&i<Qp&&e.flee<=0&&(e.flee=Zp,e.heading=Math.atan2(e.x-n.x,e.z-n.z),this.squeak(e),this.onFlee()),e.turn-=t,e.turn<=0&&e.flee<=0&&(e.turn=1+Math.random()*1.2,e.heading+=(Math.random()-.5)*2.2);let a=e.flee>0?Xp:Yp;e.flee=Math.max(0,e.flee-t);let o=e.x+Math.sin(e.heading)*a*t,s=e.z+Math.cos(e.heading)*a*t;this.free(o,s)||(e.heading+=Math.PI*(.7+Math.random()*.6),o=e.x,s=e.z),e.x=o,e.z=s,e.squeak-=t,e.squeak<=0&&this.squeak(e),this.placeMouse(e)}squeak(e){e.squeak=2+Math.random();let t=this.cues.find(e=>e.t>=tm)??this.cues[0];t.t=0,t.mesh.position.set(e.x,this.ground(e.x,e.z)+.06,e.z),t.mesh.visible=!0,this.onSqueak()}free(e,t){let[n,r,i,a]=this.def.area;if(e<n||e>i||t<r||t>a)return!1;for(let[n,r]of[[.2,0],[-.2,0],[0,.2],[0,-.2]]){let i=this.world.topAt(e+n,t+r);if(!Number.isFinite(i)||i>.2)return!1}return!0}placeMouse(e){e.object.position.set(e.x,this.ground(e.x,e.z),e.z),e.object.rotation.y=e.heading,e.object.children[0].position.y=.12+Math.abs(Math.sin(performance.now()/70))*.03}makeMouse(){let e=new O,t=new k({color:0x9a9aa6,roughness:.6,metalness:.3}),n=new o(new S(.16,14,10),t);n.scale.set(1,.8,1.4);let r=new O;r.add(n);let i=new k({color:0xf0a0b0});for(let e of[-1,1]){let t=new o(new S(.06,8,6),i);t.position.set(e*.08,.11,.12),r.add(t)}let a=new o(new b(.012,.012,.3,5),i);a.rotation.x=Math.PI/2,a.position.set(0,0,-.34),r.add(a);let s=new o(new x(.16,.08,.02),new k({color:0xe0b040,metalness:.6,roughness:.3}));return s.position.set(0,.2,-.05),r.add(s),e.add(r),e}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},rm=.6,im=.4,am=.8,om=1,sm=1.4,cm=2.4,lm=.8,um=2.2,dm=class{def;world;object=new O;phase=`off`;t=0;crossed=0;fell=0;losses=0;wind=`calm`;windT=cm;wasOn=!1;away=!0;home=null;restT=0;mark;flag;streaks=[];dir;len;onReady=()=>{};onStart=()=>{};onTell=()=>{};onCross=()=>{};onFall=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let[n,r]=e.from,[i,a]=e.to;this.len=Math.hypot(i-n,a-r),this.dir=new ce((i-n)/this.len,(a-r)/this.len);let s=this.len-.6,u=new o(new b(.17,.17,s,12),new k({color:9067056,roughness:.95}));u.rotation.set(0,Math.atan2(-this.dir.y,this.dir.x),Math.PI/2);let d=(n+i)/2,f=(r+a)/2;u.position.set(d,this.ground(d,f)+.12,f),this.object.add(u);for(let e of[-1,1]){let t=new o(new E(.17,12),new k({color:0xd8b070})),n=d+this.dir.x*(s/2)*e,r=f+this.dir.y*(s/2)*e;t.position.set(n+this.dir.x*.001*e,this.ground(n,r)+.12,r+this.dir.y*.001*e),t.rotation.y=Math.atan2(this.dir.x*e,this.dir.y*e),this.object.add(t)}this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2,this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark),this.flag=new O;let p=new o(new b(.03,.03,1.2,6),new k({color:0xeeeeee}));p.position.y=.6;let m=new o(new c(.4,.26),new l({color:0xff5a3a,side:2}));m.position.set(.2,1.05,0),this.flag.add(p,m),this.flag.position.set(i,this.ground(i,a),a),this.object.add(this.flag);for(let e=0;e<7;e++){let e=new o(new c(.06,1.2),new l({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1,side:2}));e.rotation.x=-Math.PI/2,e.rotation.z=Math.atan2(this.dir.x,this.dir.y),this.streaks.push(e),this.object.add(e)}this.object.visible=!1}where(e,t){let[n,r]=this.def.from,i=e-n,a=t-r;return{along:i*this.dir.x+a*this.dir.y,side:Math.abs(i*this.dir.y-a*this.dir.x)}}startEnd(){return this.crossed%2==0?this.def.from:this.def.to}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!n||!i)return this.wasOn&&i&&(i.release(),this.home&&i.walkRoute([this.home],()=>{})),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,!1;this.wasOn||(this.wasOn=!0,this.losses=0,this.home=[i.position.x,i.position.z],this.phase=`walk`,this.onReady()),this.object.visible=!0;let[a,o]=this.def.from,s=Math.hypot(r.position.x-a,r.position.z-o);s>2&&(this.away=!0);let[c,l]=this.def.spot;if(this.phase===`walk`){let t=c-i.position.x,n=l-i.position.z,r=Math.hypot(t,n);if(r<.05)this.phase=`ready`;else{let a=Math.min(r,um*e);this.place(i,i.position.x+t/r*a,i.position.z+n/r*a,Math.atan2(t,n),um,e)}}else{let[t,n]=[(a+this.def.to[0])/2,(o+this.def.to[1])/2];this.place(i,c,l,Math.atan2(t-c,n-l),0,e)}return this.phase===`ready`?this.away&&s<rm&&(this.phase=`play`,this.t=0,this.crossed=0,this.fell=0,this.wind=`calm`,this.windT=sm,this.onStart()):(this.phase===`play`||this.phase===`rest`)&&(this.t+=e,this.t>=this.def.time?this.lose(`time`):this.phase===`rest`?(this.restT-=e,this.restT<=0&&(this.phase=`play`)):this.play(e,r)),this.drawWind(e),this.mark.visible=this.phase===`ready`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.phase===`play`||this.phase===`rest`}play(e,t){this.windT-=e,this.windT<=0&&(this.wind===`calm`?(this.wind=`tell`,this.windT=am,this.onTell()):this.wind===`tell`?(this.wind=`blow`,this.windT=om):(this.wind=`calm`,this.windT=sm+Math.random()*1));let{along:n,side:r}=this.where(t.position.x,t.position.z),i=n>.3&&n<this.len-.3;if(i&&r>im)return this.fall(`side`);if(i&&this.wind===`blow`&&!t.hiding)return this.fall(`wind`);let a=this.crossed%2==0;if(a&&n>=this.len-.3||!a&&n<=.3){if(r>.8)return;if(this.crossed++,this.crossed>=this.def.times){this.phase=`over`,this.wind=`calm`,this.onWin();return}this.onCross(this.crossed)}}fall(e){if(this.fell++,this.wind=`calm`,this.windT=sm,this.fell>=this.def.falls)return this.lose(`falls`);this.phase=`rest`,this.restT=lm,this.onFall(this.fell,e)}lose(e){this.losses++,this.phase=`ready`,this.away=!1,this.wind=`calm`,this.onLose(e)}drawWind(e){let[t,n]=this.def.from,r=performance.now()/1e3,i=this.wind===`blow`?1:this.wind===`tell`?.45:0;this.streaks.forEach((a,o)=>{let s=(o+.5)/this.streaks.length,c=(r*(this.wind===`blow`?3:1.5)+o*.37)%1*3-1.5,l=t+this.dir.x*this.len*s-this.dir.y*c,u=n+this.dir.y*this.len*s+this.dir.x*c;a.position.set(l,this.ground(l,u)+.5+o%3*.25,u);let d=a.material;d.opacity+=(i*.7-d.opacity)*Math.min(1,e*8),a.visible=d.opacity>.02});let a=this.flag.children[1];a.rotation.y=Math.sin(r*(this.wind===`blow`?18:4))*(this.wind===`blow`?.6:.2)}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}place(e,t,n,r,i,a){let o=this.world.topAt(t,n);e.puppet(new D(t,Number.isFinite(o)?o:e.position.y,n),r,i,a)}},fm=.6,pm=.6,mm=1.2,hm=1,gm=2,_m=2,vm=[`red`,`yellow`,`blue`],ym={red:{petals:5,long:1,wide:1,ring:28},yellow:{petals:8,long:1.35,wide:.45,ring:4},blue:{petals:3,long:1.3,wide:1.25,ring:3}},bm={red:0xf04848,yellow:0xffd23a,blue:4885232},xm=class{def;world;object=new O;phase=`off`;t=0;delivered=0;losses=0;carry=null;orders=[];queue=[];away=!0;wait=0;wrongAt=-99;mark;held;onStart=()=>{};onPick=()=>{};onOrder=()=>{};onDeliver=()=>{};onWrong=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[n,r]=e.mark;this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark),e.pots.forEach(([e,t],n)=>{let r=new O,i=new o(new b(.22,.16,.3,12),new k({color:0xb8643a,roughness:.9}));i.position.y=.15,r.add(i);for(let e=0;e<3;e++){let t=this.flower(vm[n],.12);t.position.set(Math.cos(e*2.1)*.1,.42+e%2*.08,Math.sin(e*2.1)*.1),r.add(t)}r.position.set(e,this.ground(e,t),t),this.object.add(r)}),this.held=new O,this.object.add(this.held),this.object.visible=!1}update(e,t,n,r){if(!n)return this.phase===`play`&&this.stop(),this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0),this.object.visible=!0;let[i,a]=this.def.mark,o=Math.hypot(r.x-i,r.z-a);if(o>2&&(this.away=!0),this.mark.visible=this.phase===`ready`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.phase===`ready`)this.away&&o<fm&&this.begin(t);else if(this.phase===`play`){this.t+=e,this.def.pots.forEach(([e,t],n)=>{Math.hypot(r.x-e,r.z-t)<pm&&this.carry!==vm[n]&&(this.carry=vm[n],this.showHeld(),this.onPick(this.carry))});for(let e of[...this.orders]){let n=t.find(t=>t.def.id===e.npc);if(n&&!(Math.hypot(r.x-n.position.x,r.z-n.position.z)>mm)){if(this.carry===e.color){if(this.remove(e),this.carry=null,this.showHeld(),this.delivered++,this.delivered>=this.def.goal)return this.stop(),this.phase=`ready`,this.away=!1,this.onWin(),!1;this.onDeliver(this.delivered,e.npc),this.wait=hm}else this.carry&&this.t-this.wrongAt>_m&&(this.wrongAt=this.t,this.onWrong(e.color))}}if(this.orders.length<gm&&(this.wait-=e,this.wait<=0&&(this.order(t),this.wait=hm)),this.t>=this.def.time)return this.stop(),this.losses++,this.phase=`ready`,this.away=!1,this.onLose(),!1}let s=performance.now()/1e3;for(let e of this.orders){let n=t.find(t=>t.def.id===e.npc);n&&(e.icon.position.set(n.position.x,n.position.y,n.position.z),e.icon.children[0].position.y=2.05+Math.sin(s*4)*.06,e.icon.children[1].scale.setScalar(1+Math.sin(s*5)*.08))}return this.held.position.set(r.x,r.y+1.35,r.z),this.phase===`play`}begin(e){this.phase=`play`,this.t=0,this.delivered=0,this.carry=null,this.showHeld(),this.wait=0,this.wrongAt=-99,this.order(e),this.order(e),this.onStart()}stop(){for(let e of[...this.orders])this.remove(e);this.carry=null,this.showHeld()}order(e){let t=this.def.customers.filter(t=>e.some(e=>e.def.id===t&&!e.away)&&!this.orders.some(e=>e.npc===t));if(!t.length)return;let n,r,i=this.queue.shift();i&&t.includes(i.npc)?(n=i.npc,r=i.color):(n=t[Math.floor(Math.random()*t.length)],r=vm[Math.floor(Math.random()*vm.length)]);let a=new O,s=this.flower(r,.2);a.add(s);let c=new o(new u(ym[r].ring<9?.6:.5,ym[r].ring<9?.76:.62,ym[r].ring),new l({color:bm[r],transparent:!0,opacity:.8,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.04,a.add(c),this.object.add(a),this.orders.push({npc:n,color:r,icon:a}),this.onOrder(n,r)}remove(e){this.object.remove(e.icon),this.orders.splice(this.orders.indexOf(e),1)}showHeld(){this.held.clear(),this.carry&&this.held.add(this.flower(this.carry,.16))}flower(e,t){let n=new O,r=new k({color:bm[e],roughness:.6}),i=ym[e];for(let e=0;e<i.petals;e++){let a=new o(new S(t*.55,8,6),r),s=e/i.petals*Math.PI*2;a.scale.set(i.long,.4,i.wide),a.rotation.y=-s,a.position.set(Math.cos(s)*t*.7,0,Math.sin(s)*t*.7),n.add(a)}let a=new o(new S(t*.4,8,6),new k({color:e===`yellow`?0xc06a20:0xffe060}));a.position.y=t*.15,n.add(a);let s=new o(new b(t*.08,t*.08,t*2.2,5),new k({color:4889152}));return s.position.y=-t*1.1,n.add(s),n.rotation.x=-.35,n}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}};function Sm(e){return e}var Cm=class{specs;scene;ctx;live=new Map;constructor(e,t,n){this.specs=e,this.scene=t,this.ctx=n}get(e){return this.live.get(e)?.game??null}get keys(){return this.specs.map(e=>e.key)}hold(e,t,n,r){let i=null;for(let a of this.specs){if(!a.hold)continue;let o=this.run(a,e,t,n,r),s=o&&a.hold(o);o&&s&&(i={...s,act:()=>a.act?.(o)})}return i}update(e,t,n,r){for(let i of this.specs)i.hold||this.run(i,e,t,n,r)}view(){for(let e of this.specs){let t=e.view&&this.live.get(e.key),n=t&&t.stage.def[e.key],r=t&&n&&this.ctx.flags.has(n.on)?e.view(t.game,n):null;if(r)return r}return null}run(e,t,n,r,i){let a=r.def[e.key],o=this.live.get(e.key);if(o&&(!a||o.stage!==r)&&(this.scene.remove(o.game.object),this.live.delete(e.key),e.timer&&this.ctx.timer(e.timer.name,null),o=void 0),!a)return null;if(!o){this.ctx.flags.delete(a.on);let t=e.make(a,r.world);e.wire(t,a,this.ctx),this.scene.add(t.object),o={game:t,stage:r},this.live.set(e.key,o)}return n||e.update(o.game,t,this.ctx.flags.has(a.on),i,r.npcs),e.timer&&this.ctx.timer(e.timer.name,e.timer.left(o.game,a)),o.game}},wm=.6,Tm=1,Em=.28,Dm=.8,Om=1.3,km=1.3,Am=.18,jm=.06,Mm=.12,Nm=1.2,Pm=class{def;world;object=new O;phase=`off`;level=0;losses=0;x=0;w=Tm;perfect=0;dirSign=1;away=!0;pieces=[];moving;falling=[];mark;y0;mats;onStart=()=>{};onPlace=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let[n,r]=e.base,i=t.topAt(n,r),a=new O,s=new k({color:0x9a6a3a,roughness:.9}),c=new o(new x(1.3,.1,1),s);c.position.y=.2,a.add(c);for(let e of[-1,1]){let t=new o(new x(1.6,.05,.06),new k({color:5921378,metalness:.5}));t.position.set(.1,.05,e*.45),a.add(t)}a.position.set(n,Number.isFinite(i)?i:0,r),this.object.add(a),this.y0=(Number.isFinite(i)?i:0)+.25,this.mats=[0xc89a60,0xd8b070,0xb88850].map(e=>new k({color:e,roughness:.85})),this.moving=this.box(Tm,0),this.object.add(this.moving),this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[u,d]=e.mark,f=t.topAt(u,d);this.mark.position.set(u,(Number.isFinite(f)?f:0)+.03,d),this.object.add(this.mark),this.object.visible=!1}hold(){if(this.phase!==`play`)return null;let[e,t]=this.def.mark,[n,r]=this.def.base,i=this.world.topAt(e,t);return{at:new D(e,Number.isFinite(i)?i:0,t),heading:Math.atan2(n-e,r-t)}}drop(){if(this.phase!==`play`)return;let e=this.pieces[this.pieces.length-1],t=e?e.x:0,n=e?e.w:Tm,r=this.x,i=this.w,a=r-t,o=Math.abs(a)<jm;if(o)r=t,this.perfect++;else{let e=Math.max(r-i/2,t-n/2),o=Math.min(r+i/2,t+n/2),s=o-e,c=i-Math.max(0,s);if(c>.01){let e=a>0?r+i/2-c/2:r-i/2+c/2,t=this.box(Math.min(c,i),this.level);t.position.x=this.def.base[0]+e,this.object.add(t),this.falling.push({mesh:t,t:0,vx:Math.sign(a)*.8})}if(s<Mm){this.moving.visible=!1,this.losses++,this.phase=`ready`,this.away=!1,this.onLose();return}r=(e+o)/2,i=s}let s=this.box(i,this.level);if(s.position.x=this.def.base[0]+r,this.object.add(s),this.pieces.push({mesh:s,x:r,w:i}),this.level++,this.level>=this.def.goal){this.phase=`over`,this.moving.visible=!1,this.onWin();return}this.onPlace(this.level,o),this.w=i;let c=this.level%2==0?-1:1;this.x=c*Om,this.dirSign=-c,this.place(this.moving,this.w,this.level,this.x)}update(e,t,n){if(!t)return this.phase!==`off`&&this.clear(),this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0),this.object.visible=!0;let[r,i]=this.def.mark,a=Math.hypot(n.x-r,n.z-i);if(a>2&&(this.away=!0),this.mark.visible=this.phase===`ready`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.phase===`ready`&&this.away&&a<wm&&this.begin(),this.phase===`play`){let t=km+Am*this.level;this.x+=this.dirSign*t*e,this.x>Om?(this.x=Om,this.dirSign=-1):this.x<-1.3&&(this.x=-1.3,this.dirSign=1),this.place(this.moving,this.w,this.level,this.x)}for(let t of[...this.falling])t.t+=e,t.mesh.position.y-=(2+t.t*8)*e,t.mesh.position.x+=t.vx*e,t.mesh.rotation.z-=t.vx*e*2,t.t>Nm&&(this.object.remove(t.mesh),this.falling.splice(this.falling.indexOf(t),1));return this.phase===`play`}begin(){this.clear(),this.phase=`play`,this.level=0,this.perfect=0,this.w=Tm,this.x=-1.3,this.dirSign=1,this.moving.visible=!0,this.place(this.moving,this.w,0,this.x),this.onStart()}clear(){for(let e of this.pieces)this.object.remove(e.mesh);this.pieces.length=0;for(let e of this.falling)this.object.remove(e.mesh);this.falling.length=0,this.moving.visible=!1}place(e,t,n,r){e.scale.x=t/Tm,e.position.set(this.def.base[0]+r,this.y0+Em/2+n*Em,this.def.base[1])}box(e,t){let n=new o(new x(Tm,Em*.96,Dm),this.mats[t%this.mats.length]),r=new l({color:0xf4f0e8}),i=new o(new x(Tm*1.01,Em*.98,.05),r),a=new o(new x(.05,Em*.98,Dm*1.01),r);return n.add(i,a),n.scale.x=e/Tm,n.position.set(this.def.base[0],this.y0+Em/2+t*Em,this.def.base[1]),n}},Fm=.6,Im=.5,Lm=.65,Rm=.8,zm=class{def;world;object=new O;phase=`off`;t=0;round=0;losses=0;at=new ce;blocked=!1;away=!0;home=null;last=new D;startMark;meMark;twinMark;rug;onStart=()=>{};onRound=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let[n,r,i,a]=e.rug,s=this.ground((n+i)/2,(r+a)/2);this.rug=new o(new c(i-n,a-r),new l({color:0xc8d8f0,transparent:!0,opacity:.28,depthWrite:!1})),this.rug.rotation.x=-Math.PI/2,this.rug.position.set((n+i)/2,s+.02,(r+a)/2),this.object.add(this.rug);let u=new o(new c(.06,a-r+3.2),new l({color:0xf4f8ff,transparent:!0,opacity:.8,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(e.axis,s+.025,(r+a)/2-1.2),this.object.add(u);for(let[t,n]of e.pillars){let e=new o(new b(Lm*.55,Lm*.55,2.2,20,1,!0),new l({color:0xfff0a0,transparent:!0,opacity:.35,side:2,depthWrite:!1}));e.position.set(t,this.ground(t,n)+1.1,n),this.object.add(e);let r=new o(new E(Lm*.55,20),new l({color:0xffe070,transparent:!0,opacity:.7,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(t,this.ground(t,n)+.03,n),this.object.add(r)}this.startMark=this.disc(0xffd84a,.45),this.meMark=this.ring(0xffd84a),this.twinMark=this.ring(4889328);let[d,f]=e.start;this.startMark.position.set(d,this.ground(d,f)+.03,f),this.object.visible=!1}mirrorOf(e,t){return[2*this.def.axis-e,t]}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc)??null;if(!n)return this.phase===`play`&&this.stop(i),this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0),this.object.visible=!0;let[a,o]=this.def.start,s=Math.hypot(r.x-a,r.z-o);s>2&&(this.away=!0),this.startMark.visible=this.phase===`ready`,this.startMark.scale.setScalar(1+Math.sin(performance.now()/250)*.06);let c=1+Math.sin(performance.now()/200)*.08;if(this.meMark.scale.setScalar(c),this.twinMark.scale.setScalar(c),this.phase===`ready`)return this.away&&s<Fm&&i&&this.begin(i,r),!1;if(!i)return!1;this.t+=e;let l=r.x-this.last.x,u=r.z-this.last.z;this.last.copy(r);let d=0,f=i.heading;if(Math.hypot(l,u)<Rm&&(l!==0||u!==0)){let t=this.at.x,n=this.at.y;this.blocked=!1,this.step(-l,0),this.step(0,u);let r=this.at.x-t,i=this.at.y-n,a=Math.hypot(r,i);a>1e-4&&(f=Math.atan2(r,i)),d=e>0?a/e:0}this.place(i,f,d,e);let p=this.def.rounds[this.round];if(p){let[[t,n],[a,o]]=p;if(Math.hypot(r.x-t,r.z-n)<Im&&Math.hypot(this.at.x-a,this.at.y-o)<Im){if(this.round++,this.round>=this.def.rounds.length)return this.phase=`ready`,this.away=!1,this.stop(i),this.onWin(),!1;this.snap(r),this.place(i,i.heading,0,e),this.showRound(),this.onRound(this.round)}}return this.t>=this.def.time?(this.losses++,this.phase=`ready`,this.away=!1,this.stop(i),this.onLose(),!1):!0}begin(e,t){this.phase=`play`,this.t=0,this.round=0,this.home=this.home??[e.def.at[0],e.def.at[1]],this.last.copy(t),this.snap(t),e.puppet(new D(this.at.x,this.ground(this.at.x,this.at.y),this.at.y),Math.PI,0,0),this.showRound(),this.onStart()}snap(e){let[t,n,r,i]=this.def.rug,[a,o]=this.mirrorOf(e.x,e.z);this.at.set(Math.min(r,Math.max(t,a)),Math.min(i,Math.max(n,o)))}step(e,t){let[n,r,i,a]=this.def.rug,o=Math.min(i,Math.max(n,this.at.x+e)),s=Math.min(a,Math.max(r,this.at.y+t));(Math.abs(o-(this.at.x+e))>1e-6||Math.abs(s-(this.at.y+t))>1e-6)&&(this.blocked=!0);for(let[e,t]of this.def.pillars)Math.hypot(o-e,s-t)<Lm&&(this.blocked=!0,o=this.at.x,s=this.at.y);this.at.set(o,s)}stop(e){this.meMark.visible=!1,this.twinMark.visible=!1,e&&this.home&&(e.release(),e.walkRoute([this.home],()=>{}))}showRound(){let e=this.def.rounds[this.round];if(this.meMark.visible=!!e,this.twinMark.visible=!!e,!e)return;let[[t,n],[r,i]]=e;this.meMark.position.set(t,this.ground(t,n)+.04,n),this.twinMark.position.set(r,this.ground(r,i)+.04,i)}place(e,t,n,r){e.puppet(new D(this.at.x,this.ground(this.at.x,this.at.y),this.at.y),t,Math.min(n,4),r)}disc(e,t){let n=new o(new E(t,24),new l({color:e,transparent:!0,opacity:.6,depthWrite:!1}));return n.rotation.x=-Math.PI/2,this.object.add(n),n}ring(e){let t=new o(new u(.32,.45,28),new l({color:e,transparent:!0,opacity:.85,side:2,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.visible=!1,this.object.add(t),t}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},Bm=.4,Vm=.18,Hm=[`U`,`L`,`D`,`L`,`U`,`U`,`R`,`D`],Um={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]},Wm=[0xe86a6a,0xf0a040,0xf0d040,8439904,5290160,5933792,0x9a70d8,0xe070b0],Gm=class{def;world;object=new O;phase=`off`;cells=[];moves=0;tiles=[];rims=[];dwell=0;stand=-1;hold=!1;anim=[];y0;onSlide=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let[n,r]=e.origin;this.y0=this.ground(n+e.size,r+e.size);let i=new o(new x(e.size*3+.12,.02,e.size*3+.12),new k({color:6965818,roughness:.95}));i.position.set(n+e.size,this.y0+.01,r+e.size),this.object.add(i);for(let t=0;t<8;t++){let n=this.patch(t,e.size*.94);this.tiles.push(n),this.object.add(n);let r=new o(new u(e.size*.4,e.size*.46,4,1,Math.PI/4),new l({color:0xffd86a,transparent:!0,opacity:.9,depthWrite:!1,side:2}));r.rotation.x=-Math.PI/2,r.position.y=.05,n.add(r),this.rims.push(r)}let[a,s]=e.sample,c=this.ground(a,s),d=new O,f=e.size*.22;for(let e=0;e<8;e++){let t=this.patch(e,f*.94);t.position.set((e%3-1)*f,0,(Math.floor(e/3)-1)*f),d.add(t)}d.position.set(a,c+.01,s),this.object.add(d),this.object.visible=!1}center(e){let[t,n]=this.def.origin;return[t+e%3*this.def.size,n+Math.floor(e/3)*this.def.size]}get gap(){return this.cells.indexOf(8)}get right(){return this.cells.filter((e,t)=>e===t&&e!==8).length}update(e,t,n){if(!t)return this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&this.begin(),this.object.visible=!0;for(let t of[...this.anim])t.t=Math.min(1,t.t+e/Vm),this.tiles[t.tile].position.lerpVectors(t.from,t.to,t.t),t.t>=1&&this.anim.splice(this.anim.indexOf(t),1);let r=.6+Math.sin(performance.now()/300)*.3;if(this.rims.forEach((e,t)=>{e.visible=this.cells[t]===t,e.material.opacity=r}),this.phase!==`play`)return!1;let i=this.cellAt(n.x,n.z);return i!==this.stand&&(this.stand=i,this.dwell=0,this.hold=!1),i>=0&&!this.hold&&this.cells[i]!==8&&this.next(i,this.gap)&&(this.dwell+=e,this.dwell>=Bm&&this.slide(i)),!0}slide(e){let t=this.gap;if(this.phase!==`play`||!this.next(e,t)||this.cells[e]===8)return;let n=this.cells[e];this.cells[t]=n,this.cells[e]=8,this.moves++,this.hold=!0,this.dwell=0;let r=this.pos(t);this.anim.push({tile:n,from:this.tiles[n].position.clone(),to:r,t:0}),this.cells.every((e,t)=>e===t)?(this.phase=`done`,this.onWin()):this.onSlide(this.moves)}begin(){this.phase=`play`,this.moves=0,this.stand=-1,this.hold=!1,this.anim.length=0,this.cells=[0,1,2,3,4,5,6,7,8];for(let e of Hm){let t=this.gap,[n,r]=Um[e],i=t+n+r*3;this.cells[t]=this.cells[i],this.cells[i]=8}this.cells.forEach((e,t)=>{e!==8&&this.tiles[e].position.copy(this.pos(t))})}next(e,t){let n=e%3,r=Math.floor(e/3),i=t%3,a=Math.floor(t/3);return Math.abs(n-i)+Math.abs(r-a)===1}cellAt(e,t){let[n,r]=this.def.origin,i=(e-n)/this.def.size,a=(t-r)/this.def.size,o=Math.round(i),s=Math.round(a);return o<0||o>2||s<0||s>2||Math.abs(i-o)>.42||Math.abs(a-s)>.42?-1:o+s*3}pos(e){let[t,n]=this.center(e);return new D(t,this.y0+.03,n)}patch(e,t){let n=new O,r=new o(new x(t,.04,t),new k({color:Wm[e],roughness:.9}));n.add(r);let i=new l({color:0xfff6e0}),a=e+1;for(let e=0;e<a;e++){let r=e/a*Math.PI*2,s=a===1?0:t*.24,c=new o(new E(t*.06,10),i);c.rotation.x=-Math.PI/2,c.position.set(Math.cos(r)*s,.022,Math.sin(r)*s),n.add(c)}return n}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},Km=.6,qm=1,Jm=.8,Ym=1.2,Xm=class{def;world;object=new O;phase=`off`;round=0;missed=0;losses=0;presses=[];t=0;first=-1;beat=0;away=!0;crystal;crystalMat;glow;mark;rings=[];onStart=()=>{};onBeat=()=>{};onCopy=()=>{};onBark=()=>{};onPass=()=>{};onMiss=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t;let[r,i]=e.rock,a=this.ground(r,i);this.crystalMat=new k({color:8050928,emissive:2781328,emissiveIntensity:.4,roughness:.3,transparent:!0,opacity:.9}),this.crystal=new o(new n(.32),this.crystalMat),this.crystal.scale.set(.8,1.6,.8),this.crystal.position.set(r,a+.55,i),this.object.add(this.crystal);for(let[e,t,s]of[[-.25,.1,.5],[.22,-.05,.6],[.05,.22,.4]]){let c=new o(new n(.16),this.crystalMat);c.scale.set(.8,1.5,.8),c.position.set(r+e,a+.2*s+.1,i+t),this.object.add(c)}this.glow=new y(8446207,0,4),this.glow.position.set(r,a+.9,i),this.object.add(this.glow),this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[s,c]=e.spot;this.mark.position.set(s,this.ground(s,c)+.03,c),this.object.add(this.mark),this.object.visible=!1}hold(){if(this.phase!==`listen`&&this.phase!==`copy`)return null;let[e,t]=this.def.spot,[n,r]=this.def.rock;return{at:new D(e,this.ground(e,t),t),heading:Math.atan2(n-e,r-t)}}get pattern(){return this.def.patterns[this.round]??[]}bark(){this.phase===`copy`&&(this.first<0&&(this.first=this.t),this.presses.push(this.t-this.first),this.ring(this.def.spot,0xffd84a),this.onBark(),this.presses.length>=this.pattern.length&&this.judge())}update(e,t,n){if(!t)return this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0),this.object.visible=!0;let[r,i]=this.def.spot,a=Math.hypot(n.x-r,n.z-i);a>2&&(this.away=!0),this.mark.visible=this.phase===`ready`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.t+=e,this.crystalMat.emissiveIntensity=Math.max(.4,this.crystalMat.emissiveIntensity-e*6),this.glow.intensity=Math.max(0,this.glow.intensity-e*12);for(let t of[...this.rings])t.t+=e,t.m.scale.setScalar(1+t.t*4),t.m.material.opacity=Math.max(0,.8-t.t*1.4),t.t>.6&&(this.object.remove(t.m),this.rings.splice(this.rings.indexOf(t),1));if(this.phase===`ready`)return this.away&&a<Km&&this.begin(),!1;if(this.phase===`listen`){let e=this.pattern;for(;this.beat<e.length&&this.t>=qm+e[this.beat];)this.beat++,this.flash();return this.beat>=e.length&&this.t>=qm+e[e.length-1]+Jm&&(this.phase=`copy`,this.t=0,this.first=-1,this.presses.length=0,this.onCopy(e.length)),!0}let o=this.pattern;return(this.first<0?this.t>6:this.t-this.first>o[o.length-1]+Ym)&&this.judge(),!0}begin(){this.round=0,this.missed=0,this.onStart(),this.listen()}listen(){this.phase=`listen`,this.t=0,this.beat=0}judge(){let e=this.pattern;if(this.presses.length===e.length&&e.every((e,t)=>Math.abs(this.presses[t]-e)<=.16)){if(this.round++,this.round>=this.def.patterns.length){this.phase=`ready`,this.away=!1,this.onWin();return}this.onPass(this.round),this.listen()}else this.missed++,this.missed>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.onLose()):(this.onMiss(this.def.misses-this.missed),this.listen())}flash(){this.crystalMat.emissiveIntensity=2.2,this.glow.intensity=3,this.ring(this.def.rock,8446207),this.onBeat()}ring([e,t],n){let r=new o(new u(.3,.38,28),new l({color:n,transparent:!0,opacity:.8,side:2,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e,this.ground(e,t)+.05,t),this.object.add(r),this.rings.push({m:r,t:0})}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},Zm=.6,Qm=.42,$m=.35,eh=1.6,th=.6,nh=class{def;world;object=new O;phase=`off`;round=0;step=0;missed=0;losses=0;t=0;away=!0;cell=-1;redAt=-1;redT=0;tiles=[];mark;onShow=()=>{};onWalk=()=>{};onStep=()=>{};onClear=()=>{};onMiss=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,e.rows.forEach((t,n)=>e.cols.forEach((r,i)=>{let a=new o(new x(.86,.04,.86),new k({color:4869722,roughness:.8,emissive:0}));a.position.set(r,this.ground(r,t)+.02,t),a.userData.i=i+n*e.cols.length,this.tiles.push(a),this.object.add(a)})),this.mark=new o(new E(.42,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[n,r]=e.start;this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark),this.object.visible=!1}get path(){return this.def.paths[this.round]??[]}center(e){let t=this.def.cols.length;return[this.def.cols[e%t],this.def.rows[Math.floor(e/t)]]}update(e,t,n){if(!t)return this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0,this.round=0,this.paint()),this.object.visible=!0,this.t+=e,this.redT=Math.max(0,this.redT-e);let[r,i]=this.def.start,a=Math.hypot(n.x-r,n.z-i);a>2&&(this.away=!0);let o=a<Zm;if(this.mark.visible=this.phase===`ready`||this.phase===`again`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.phase===`ready`)this.away&&o&&(this.round=0,this.missed=0,this.show());else if(this.phase===`again`)o&&this.show();else if(this.phase===`show`)this.t>=$m*this.path.length+eh&&(this.phase=`walk`,this.step=0,this.cell=-1,this.onWalk());else if(this.phase===`walk`){let e=this.cellAt(n.x,n.z);e!==this.cell&&(this.cell=e,e>=0&&this.stepOn(e))}return this.paint(),this.phase===`show`||this.phase===`walk`}show(){this.phase=`show`,this.t=0,this.step=0,this.onShow(this.round)}stepOn(e){let t=this.path;if(e===t[this.step]){if(this.step++,this.step>=t.length){if(this.round++,this.round>=this.def.paths.length){this.phase=`ready`,this.away=!1,this.round=0,this.onWin();return}this.phase=`again`,this.step=0,this.onClear(this.round);return}this.onStep(this.step,t.length)}else t.slice(0,this.step).includes(e)||(this.redAt=e,this.redT=th,this.missed++,this.missed>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.round=0,this.onLose()):(this.phase=`again`,this.step=0,this.onMiss(this.def.misses-this.missed)))}paint(){let e=this.path,t=this.phase===`show`?Math.min(e.length,Math.floor(this.t/$m)+1):0;for(let n of this.tiles){let r=n.userData.i,i=n.material,a=4869722,o=0;this.phase===`show`&&e.slice(0,t).includes(r)?(a=0xffd860,o=9071120):(this.phase===`walk`||this.phase===`again`)&&e.slice(0,this.step).includes(r)&&(a=7393408,o=1722912),this.redT>0&&r===this.redAt&&(a=0xf05050,o=6950928),i.color.setHex(a),i.emissive.setHex(o)}}cellAt(e,t){let{cols:n,rows:r}=this.def;for(let i=0;i<r.length;i++)for(let a=0;a<n.length;a++)if(Math.abs(e-n[a])<Qm&&Math.abs(t-r[i])<Qm)return a+i*n.length;return-1}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},rh=.6,ih=.55,ah=3,oh=1,sh=8,ch=[`mushroom`,`cone`,`flower`,`acorn`,`stone`,`berry`],lh={mushroom:0xe04a3a,cone:9067050,flower:0xf0d040,acorn:0xa0703a,stone:9079440,berry:5925600},uh=[{i:1,kind:`color`},{i:4,kind:`gone`},{i:0,kind:`move`},{i:5,kind:`shape`}],dh=class{def;world;object=new O;phase=`off`;round=0;missed=0;losses=0;t=0;changed=-1;target=new ce;away=!0;props=[];spots=[];mark;puff;onLook=()=>{};onBlink=()=>{};onFind=()=>{};onRight=()=>{};onWrong=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,e.items.forEach(([e,t],n)=>{let r=new o(new u(.28,.33,24),new l({color:0xf4ecd8,transparent:!0,opacity:.35,depthWrite:!1,side:2}));r.rotation.x=-Math.PI/2,r.position.set(e,this.ground(e,t)+.03,t),this.object.add(r),this.spots.push(r);let i=new O;this.object.add(i),this.props.push(i),this.build(n,ch[n%ch.length],lh[ch[n%ch.length]])}),this.mark=new o(new E(.45,24),new l({color:0xffd84a,transparent:!0,opacity:.6,depthWrite:!1})),this.mark.rotation.x=-Math.PI/2;let[n,r]=e.mark;this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark);let i=e.items.reduce((e,[t])=>e+t,0)/e.items.length,a=e.items.reduce((e,[,t])=>e+t,0)/e.items.length;this.puff=new o(new S(1,20,12),new l({color:0xf0a060,transparent:!0,opacity:0,depthWrite:!1})),this.puff.scale.set(2.4,.7,1.6),this.puff.position.set(i,this.ground(i,a)+.4,a),this.object.add(this.puff),this.object.visible=!1}update(e,t,n){if(!t)return this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0,this.round=0,this.reset()),this.object.visible=!0,this.t+=e;let[r,i]=this.def.mark,a=Math.hypot(n.x-r,n.z-i);a>2&&(this.away=!0);let o=a<rh;this.mark.visible=this.phase===`ready`||this.phase===`again`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06);let s=this.phase===`blink`,c=this.puff.material;return c.opacity=s?Math.min(.75,c.opacity+e*4):Math.max(0,c.opacity-e*3),this.puff.visible=c.opacity>.01,this.phase===`ready`?this.away&&o&&(this.round=0,this.missed=0,this.look()):this.phase===`again`?o&&this.look():this.phase===`look`?this.t>=ah&&(this.phase=`blink`,this.t=0,this.props.forEach(e=>e.visible=!1),this.onBlink()):this.phase===`blink`?this.t>=oh&&(this.change(),this.phase=`find`,this.t=0,this.onFind()):this.phase===`find`&&(Math.hypot(n.x-this.target.x,n.z-this.target.y)<ih?this.right():this.props.findIndex((e,t)=>t!==this.changed&&e.visible&&Math.hypot(n.x-e.position.x,n.z-e.position.z)<ih)>=0?this.wrong(!1):this.t>=sh&&this.wrong(!0)),this.phase===`look`||this.phase===`blink`||this.phase===`find`}look(){this.reset(),this.phase=`look`,this.t=0,this.changed=-1,this.onLook(this.round)}change(){let e=uh[this.round%uh.length];this.changed=e.i,this.props.forEach(e=>e.visible=!0);let t=ch[e.i%ch.length],[n,r]=this.def.items[e.i];if(this.target.set(n,r),e.kind===`color`)this.build(e.i,t,0xb050e0),this.dots(e.i);else if(e.kind===`shape`){let n=ch.find(e=>!this.def.items.some((t,n)=>ch[n%ch.length]===e))??ch[(e.i+2)%ch.length];this.build(e.i,n===t?ch[(e.i+1)%ch.length]:n,lh[t])}else if(e.kind===`move`){let t=n+.35,i=r+.6;this.props[e.i].position.set(t,this.ground(t,i),i),this.target.set(t,i)}else this.props[e.i].visible=!1}right(){this.round++,this.round>=Math.min(this.def.rounds,uh.length)?(this.phase=`ready`,this.away=!1,this.round=0,this.reset(),this.onWin()):(this.phase=`again`,this.onRight(this.round))}wrong(e){this.missed++,this.missed>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.round=0,this.reset(),this.onLose()):(this.phase=`again`,this.onWrong(this.def.misses-this.missed,e))}reset(){this.def.items.forEach((e,t)=>{let n=ch[t%ch.length];this.build(t,n,lh[n]),this.props[t].visible=!0})}build(e,t,n){let r=this.props[e];r.clear();let[i,a]=this.def.items[e];r.position.set(i,this.ground(i,a),a);let s=new k({color:n,roughness:.7}),c=new k({color:0xf4ecd8,roughness:.8}),l=(e,t,n,i=1,a=1,s=1)=>{let c=new o(e,t);c.position.y=n,c.scale.set(i,a,s),r.add(c)};if(t===`mushroom`)l(new b(.07,.09,.22,10),c,.11),l(new S(.2,14,8,0,Math.PI*2,0,Math.PI/2),s,.2);else if(t===`cone`)l(new C(.14,.34,10),s,.17);else if(t===`flower`){l(new b(.02,.02,.3,6),new k({color:4889152}),.15);for(let e=0;e<5;e++){let t=new o(new S(.07,8,6),s),n=e/5*Math.PI*2;t.position.set(Math.cos(n)*.09,.32,Math.sin(n)*.09),r.add(t)}}else if(t===`acorn`)l(new S(.12,12,10),s,.12,1,1.25,1),l(new S(.13,12,6,0,Math.PI*2,0,Math.PI/2),new k({color:6965802}),.2);else if(t===`stone`)l(new le(.17),s,.13,1.2,.8,1);else for(let[e,t]of[[0,0],[.1,.06],[-.08,.08],[.02,-.1]]){let n=new o(new S(.075,10,8),s);n.position.set(e,.09,t),r.add(n)}}dots(e){let t=new l({color:0xffffff});for(let n=0;n<6;n++){let r=n*1.05,i=.08+n%3*.07,a=Math.max(.06,.16-i*.32)+.02,s=new o(new S(.028,8,6),t);s.position.set(Math.cos(r)*a,i,Math.sin(r)*a),this.props[e].add(s)}}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}},fh=.6,ph=1.6,mh=class{def;world;object=new O;phase=`off`;round=0;missed=0;losses=0;t=0;away=!0;rest=0;mark;onBegin=()=>{};onClear=()=>{};onMiss=()=>{};onLose=()=>{};onWin=()=>{};constructor(e,t){this.def=e,this.world=t,this.mark=hh(0xffd84a,.42,.6);let[n,r]=e.start;this.mark.position.set(n,this.ground(n,r)+.03,r),this.object.add(this.mark),this.object.visible=!1}update(e,t,n){if(!t)return this.phase!==`off`&&this.idle(),this.phase=`off`,this.object.visible=!1,!1;this.phase===`off`&&(this.phase=`ready`,this.away=!0,this.round=0,this.idle()),this.object.visible=!0,this.def.openFront&&(this.world.openFront=this.def.openFront);let[r,i]=this.def.start,a=Math.hypot(n.x-r,n.z-i);return this.rest=Math.max(0,this.rest-e),a>2&&(this.away=!0),this.mark.visible=this.phase!==`play`,this.mark.scale.setScalar(1+Math.sin(performance.now()/250)*.06),this.phase===`ready`&&this.away&&a<fh?(this.round=0,this.missed=0,this.go()):this.phase===`again`&&this.rest===0&&a<fh?this.go():this.phase===`play`&&(this.t+=e,this.play(e,n)),this.phase===`play`}get busy(){return this.phase===`play`||this.phase===`again`}go(){this.phase=`play`,this.t=0,this.begin(this.round),this.onBegin(this.round)}clear(){this.round++,this.idle(),this.round>=this.def.rounds?(this.phase=`ready`,this.away=!1,this.round=0,this.onWin()):(this.phase=`again`,this.rest=ph,this.onClear(this.round))}miss(){this.missed++,this.idle(),this.missed>=this.def.misses?(this.losses++,this.phase=`ready`,this.away=!1,this.round=0,this.onLose()):(this.phase=`again`,this.rest=ph,this.onMiss(this.def.misses-this.missed))}ground(e,t){let n=this.world.topAt(e,t);return Number.isFinite(n)?n:0}};function hh(e,t,n){let r=new o(new E(t,24),new l({color:e,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r}var gh=class{sprite;canvas=document.createElement(`canvas`);tex;text=``;constructor(e=.6){this.canvas.width=this.canvas.height=96,this.tex=new ue(this.canvas),this.sprite=new Te(new _e({map:this.tex,depthTest:!1})),this.sprite.scale.setScalar(e),this.sprite.renderOrder=5}set(e,t=`#ffd479`,n=`#1b2430`){if(this.text===e+t)return;this.text=e+t;let r=this.canvas.getContext(`2d`);r.clearRect(0,0,96,96),r.fillStyle=t,r.beginPath(),r.arc(48,48,44,0,Math.PI*2),r.fill(),r.fillStyle=n,r.font=`800 ${e.length>1?46:58}px system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,48,52),this.tex.needsUpdate=!0}},_h=[{min:4,max:6,goats:0,gap:.95},{min:5,max:8,goats:2,gap:.75},{min:7,max:10,goats:3,gap:.58}],vh=2.2,yh=.5,bh=class extends mh{order=[];choices=[];asking=!1;gap=1;shown=-1;flock=[];fence=new O;pads=[];onHop=()=>{};onAsk=()=>{};constructor(e,t){super(e,t);let[n,r,i,a]=e.lane,s=new k({color:0xf0e0ff,roughness:.9,emissive:5257840,...xh});for(let e of[-.35,.35]){let t=new o(new x(.08,.55,.08),s);t.position.set(0,.2,e),this.fence.add(t)}for(let e of[.1,.34]){let t=new o(new x(.05,.07,.9),s);t.position.y=e,this.fence.add(t)}this.fence.position.set((n+r)/2,a,i),this.object.add(this.fence);for(let[t,n]of e.answers){let e=hh(0xc8a8ff,.4,.65);e.position.set(t,this.ground(t,n)+.03,n);let r=new gh(.62);r.sprite.position.set(t,this.ground(t,n)+.55,n),this.object.add(e,r.sprite),this.pads.push({mark:e,sign:r})}this.idle()}get answer(){return this.order.filter(Boolean).length}begin(e){let t=_h[Math.min(e,_h.length-1)],n=t.min+Math.floor(Math.random()*(t.max-t.min+1));this.order=[...Array(n).fill(!0),...Array(t.goats).fill(!1)];for(let e=this.order.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[this.order[e],this.order[t]]=[this.order[t],this.order[e]]}this.gap=t.gap,this.shown=-1,this.asking=!1;let r=Math.floor(Math.random()*3);this.choices=[0,1,2].map(e=>n+e-r),this.fence.visible=!0,this.order.forEach(e=>{let t=Dh(e);t.visible=!1,this.flock.push(t),this.object.add(t)})}play(e,t){let[n,r,i,a]=this.def.lane;if(this.flock.forEach((e,t)=>{let o=(this.t-t*this.gap)/vh;if(e.visible=o>=0&&o<=1,!e.visible)return;let s=Math.abs(Math.sin(o*Math.PI*4))*.12,c=Math.max(0,1-Math.abs(o-.5)/.16);e.position.set(n+(r-n)*o,a+s+c*.7,i),e.rotation.z=(.5-o)*c*1.2,o>=.5&&t>this.shown&&(this.shown=t,this.onHop(this.order[t]))}),!this.asking&&this.t>(this.order.length-1)*this.gap+vh&&(this.asking=!0,this.pads.forEach((e,t)=>{e.sign.set(String(this.choices[t])),e.mark.visible=e.sign.sprite.visible=!0}),this.onAsk()),!this.asking)return;let o=this.def.answers.findIndex(([e,n])=>Math.hypot(t.x-e,t.z-n)<yh);o<0||(this.choices[o]===this.answer?this.clear():this.miss())}idle(){for(let e of this.flock)this.object.remove(e);this.flock.length=0,this.asking=!1,this.fence.visible=!1;for(let e of this.pads)e.mark.visible=e.sign.sprite.visible=!1}},xh={depthTest:!1,transparent:!0},Sh=new k({color:0xfaf6ff,roughness:1,emissive:4208714,...xh}),Ch=new k({color:4866136,roughness:1,...xh}),wh=new k({color:3813440,roughness:1,...xh}),Th=new k({color:0xf0c860,roughness:.7,...xh}),Eh=new S(1,10,8);function Dh(e){let t=new O,n=(e,n,r,i,a=0)=>{let s=new o(Eh,e);s.scale.setScalar(n),s.position.set(r,i,a),t.add(s)};if(e){for(let[e,t,r]of[[-.12,.2,0],[.08,.22,0],[-.02,.3,.06],[-.02,.18,-.08]])n(Sh,.17,e,t,r);n(Ch,.1,.26,.26)}else{n(wh,.18,-.06,.2),n(wh,.15,.08,.22),n(wh,.1,.26,.3);for(let e of[-.05,.05]){let n=new o(new C(.035,.18,6),Th);n.position.set(.22,.45,e),n.rotation.z=.5,t.add(n)}}return t.scale.setScalar(1.3),t}var Oh=[2,3,4],kh=.35,Ah=.42,jh=.1,Mh={straight:`━`,corner:`┓`},Nh={straight:0xf4f0e2,corner:0xff9a3c},Ph=class extends mh{cells=[];carry=null;fall=-1;stay=0;spot=``;tiles=[];rung=!1;board=new O;push=hh(0xff8a30,.42,.7);hand=new gh(.6);marks=[];piles=new O;bell=new O;onTake=()=>{};onPlace=()=>{};onTick=()=>{};onBell=()=>{};constructor(e,t){super(e,t);for(let t of[`straight`,`corner`]){let[n,r]=e.piles[t],i=hh(Nh[t],.42,.55);i.position.set(n,.03,r);let a=new gh(.6);a.set(Mh[t],`#${Nh[t].toString(16)}`),a.sprite.position.set(n,1.15,r+.1),this.piles.add(i,a.sprite);for(let e=0;e<3;e++){let i=Lh(t);i.position.set(n-.22+e*.22,0,r-.5),this.piles.add(i)}}for(let e=0;e<Math.max(...Oh);e++){let e=new gh(.5);e.set(`?`,`#7ab8ff`),this.marks.push(e.sprite),this.object.add(e.sprite)}let n=new k({color:0xffcf50,metalness:.5,roughness:.35,emissive:6307840}),r=new o(new C(.32,.45,18,1,!0),n);r.position.y=.95;let i=new o(new S(.09,10,8),n);i.position.y=.7;let a=new o(new x(.08,1.3,.08),new k({color:6965812}));a.position.set(.4,.65,0);let s=new o(new x(.5,.07,.07),a.material);s.position.set(.2,1.25,0),this.bell.add(r,i,a,s),this.object.add(this.board,this.push,this.hand.sprite,this.piles,this.bell),this.idle()}get left(){return this.cells.filter(e=>e.gap&&!e.have).length}get pushAt(){let e=this.cells[0];return[e.x-1,e.z]}route(){let[e,t]=this.def.grid.size;for(;;){let n=Math.floor(Math.random()*t),r=[[0,n]];for(let i=0;i<e-1;i++){if(i>0&&Math.random()<.6){let e=Math.floor(Math.random()*t);for(;n!==e;)r.push([i,n+=Math.sign(e-n)])}r.push([i+1,n])}let i=r.some(([e,t],n)=>r.some(([r,i],a)=>a>n+1&&Math.abs(e-r)+Math.abs(t-i)===1)),a=r.map((e,t)=>Fh(r,t));if(!i&&a.filter(e=>e===`corner`).length>=4&&r.length>=9)return r}}begin(e){let t=this.route(),{at:n}=this.def.grid,r=Oh[Math.min(e,Oh.length-1)],i=[];for(;i=t.map((e,t)=>t).sort(()=>Math.random()-.5).slice(0,r).sort((e,t)=>e-t),!(i.every((e,t)=>t===0||e-i[t-1]>1)&&new Set(i.map(e=>Fh(t,e))).size===2););this.board.clear(),this.tiles=[],this.cells=t.map(([e,r],a)=>{let[o,s]=t[a-1]??[e-1,r],[c,l]=t[a+1]??[e+1,r],u=Fh(t,a),d=i.includes(a),f=new O;return f.position.set(n[0]+e+.5,0,n[1]+r+.5),this.board.add(f),{x:f.position.x,z:f.position.z,a:[e-o,r-s],b:[c-e,l-r],want:u,gap:d,have:d?null:u,group:f}}),this.cells.forEach((e,t)=>this.lay(e,t));let a=this.cells[this.cells.length-1];this.bell.position.set(a.x+.85,0,a.z),this.push.position.set(this.pushAt[0],.03,this.pushAt[1]),this.carry=null,this.fall=-1,this.rung=!1,this.stay=0,this.piles.visible=this.bell.visible=!0,this.draw(null)}lay(e,t){if(this.tiles=this.tiles.filter(e=>e.cell!==t),e.group.clear(),!e.have)return;let n=e.have===`straight`?[-.33,0,.33].map(t=>({d:e.a,at:[e.a[0]*t,e.a[1]*t]})):[{d:e.a,at:[-e.a[0]*.33,-e.a[1]*.33]},{d:[e.a[0]+Ih(e)[0],e.a[1]+Ih(e)[1]],at:[0,0]},{d:Ih(e),at:[Ih(e)[0]*.33,Ih(e)[1]*.33]}];for(let{d:r,at:i}of n){let n=Lh(e.have);n.position.set(i[0],0,i[1]),n.rotation.y=Math.atan2(r[0],r[1]),e.group.add(n),this.tiles.push({pivot:n,dir:r,cell:t})}this.tiles.sort((e,t)=>e.cell-t.cell)}play(e,t){if(this.fall>=0)return this.topple(e);let n=([e,n])=>Math.hypot(t.x-e,t.z-n)<Ah,r=``;for(let e of[`straight`,`corner`])n(this.def.piles[e])&&(r=e);if(this.cells.forEach((e,t)=>{e.gap&&this.carry&&e.have!==this.carry&&n([e.x,e.z])&&(r=`c${t}`)}),this.left===0&&n(this.pushAt)&&(r=`push`),r!==this.spot)this.spot=r,this.stay=0;else if(r&&this.stay>=0&&(this.stay+=e,this.stay>=kh)){if(this.stay=-1,r===`push`)this.fall=0;else if(r===`straight`||r===`corner`)this.carry=r,this.onTake(r);else{let e=Number(r.slice(1));this.cells[e].have=this.carry,this.carry=null,this.lay(this.cells[e],e),this.onPlace(this.left)}}this.draw(t)}topple(e){let t=Math.floor(this.fall/jh);this.fall+=e;let n=Math.floor(this.fall/jh),r=this.cells.findIndex(e=>e.have!==e.want),i=r<0?this.tiles.length:this.tiles.findIndex(e=>e.cell===r)+1;n!==t&&n<=i&&this.onTick(),this.tiles.forEach((e,t)=>{let n=t<i?m.clamp((this.fall-t*jh)/.28,0,1):0;e.pivot.children[0].rotation.x=n*n*1.25});let a=this.fall-i*jh;r<0&&a>.15?(this.rung||(this.rung=!0,this.onBell()),this.bell.rotation.z=Math.sin(a*22)*.25*Math.max(0,1-a),a>1.1&&this.clear()):r>=0&&a>.9&&this.miss(),this.draw(null)}idle(){this.board.clear(),this.cells=[],this.tiles=[],this.carry=null,this.bell.rotation.z=0,this.push.visible=this.hand.sprite.visible=this.piles.visible=this.bell.visible=!1;for(let e of this.marks)e.visible=!1}draw(e){let t=this.cells.filter(e=>e.gap&&!e.have);this.marks.forEach((e,n)=>{let r=t[n];e.visible=!!r,r&&e.position.set(r.x,.35,r.z)}),this.push.visible=this.left===0&&this.fall<0,this.push.scale.setScalar(1+Math.sin(this.t*6)*.1),this.hand.sprite.visible=!!(e&&this.carry),e&&this.carry&&(this.hand.set(Mh[this.carry],`#${Nh[this.carry].toString(16)}`),this.hand.sprite.position.set(e.x,e.y+2.1,e.z))}};function Fh(e,t){let[n,r]=e[t],[i,a]=e[t-1]??[n-1,r],[o,s]=e[t+1]??[n+1,r];return o-n===n-i&&s-r===r-a?`straight`:`corner`}function Ih(e){return e.want===`corner`?e.b:[e.a[1],-e.a[0]]}function Lh(e){let t=new O,n=new O,r=new o(new x(.42,.62,.1),new k({color:Nh[e],roughness:.6}));r.position.y=.31,r.castShadow=!0;let i=new o(new x(.34,.04,.11),new k({color:3816004}));return i.position.y=.33,n.add(r,i),t.add(n),t}var Rh=.55,zh=.7,Bh=6,Vh=4.5,Hh=[`반들반들한 뼈다귀`,`삑삑이 인형`,`낡은 목줄`],Uh=class extends mh{spots=[];stay=0;puffs=[];smells=[];mound;floor;lamp=new y(0xffd08a,9,7,1.3);onFind=()=>{};onDig=()=>{};constructor(e,t){super(e,t);for(let t=0;t<e.count*Bh*3;t++){let e=new o(new S(.11,8,6),new l({color:0xb6f08a,transparent:!0,depthWrite:!1}));this.puffs.push(e),this.object.add(e)}this.mound=new o(new C(.4,.4,10),new k({color:9071176,roughness:1,emissive:3811864})),this.object.add(this.mound);let[n,r,a,s]=e.maze,u=[];for(let e=r-1;e<s;e++)for(let t=n;t<a;t++)this.open(t,e)&&u.push(new g().makeRotationX(-Math.PI/2).setPosition(t+.5,.015,e+.5));this.floor=new i(new c(1,1),new l({color:0xc09458,transparent:!0,opacity:.3,depthWrite:!1}),u.length),u.forEach((e,t)=>this.floor.setMatrixAt(t,e)),this.lamp.position.y=1.8,this.object.add(this.floor,this.lamp),this.idle()}get found(){return this.spots.filter(e=>e.found).length}get left(){return this.phase===`play`?this.def.time-this.t:null}open(e,t){return Number.isFinite(this.world.topAt(e+.5,t+.5))}steps(e,t,n=999){let r=new Map([[`${e},${t}`,{x:e,z:t,d:0}]]);for(let e of r.values())if(!(e.d>=n))for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let[i,a]=[e.x+t,e.z+n],o=`${i},${a}`;!r.has(o)&&this.open(i,a)&&r.set(o,{x:i,z:a,d:e.d+1})}return r}begin(){let[e,t,n,r]=this.def.maze,i=[...this.steps(Math.floor(this.def.start[0]),Math.floor(this.def.start[1])).values()].filter(i=>i.x>=e&&i.x<n&&i.z>=t&&i.z<r&&i.d>=7);this.spots=[];for(let e=12;this.spots.length<this.def.count;e-=2){this.spots=[];let t=i;for(;t.length&&this.spots.length<this.def.count;){let n=t[Math.floor(Math.random()*t.length)];this.spots.push({x:n.x+.5,z:n.z+.5,found:!1});let r=this.steps(n.x,n.z,e);t=t.filter(e=>!r.has(`${e.x},${e.z}`))}}this.stay=0,this.floor.visible=this.lamp.visible=!0,this.sniff()}sniff(){let e=new Map;for(let t of this.spots)if(!t.found)for(let[n,r]of this.steps(Math.floor(t.x),Math.floor(t.z),Bh)){let t=1-r.d/7;(e.get(n)?.k??0)<t&&e.set(n,{x:r.x+.5,z:r.z+.5,k:t})}this.smells=[...e.values()].sort((e,t)=>t.k-e.k).slice(0,this.puffs.length)}play(e,t){this.puffs.forEach((e,n)=>{let r=this.smells[n];if(e.visible=!!r,!r)return;let i=m.clamp((Vh-Math.hypot(t.x-r.x,t.z-r.z))/1.5,0,1),a=(this.t*.45+n*.37)%1;e.position.set(r.x+Math.sin(n*2.1+this.t)*.12,.1+a*.75,r.z+Math.cos(n*1.7+this.t)*.12),e.scale.setScalar((.45+r.k)*(.6+a)),e.material.opacity=(.15+r.k*.75)*(1-a)*i,e.visible=i>0}),this.lamp.position.set(t.x+.3,t.y+1.8,t.z+.3);let n=this.spots.find(e=>!e.found&&Math.hypot(t.x-e.x,t.z-e.z)<Rh);if(n){if(this.stay===0&&this.onDig(),this.stay+=e,this.mound.position.set(n.x,.1,n.z+.35),this.mound.scale.setScalar(Math.min(1,this.stay/zh)),this.stay>=zh&&(n.found=!0,this.stay=0,this.sniff(),this.onFind(Hh[(this.found-1)%Hh.length],this.def.count-this.found),this.found===this.def.count))return this.clear()}else this.stay=0;this.mound.visible=this.stay>0,this.t>=this.def.time&&this.miss()}idle(){for(let e of this.puffs)e.visible=!1;this.mound.visible=this.floor.visible=this.lamp.visible=!1}},Wh=[{n:3,gold:2.6},{n:4,gold:2.1},{n:5,gold:1.7}],Gh=.3,Kh=.42,qh=[`밀가루`,`달걀`,`꿀`,`딸기`,`우유`],Jh=[0xf4ecd8,0xffd9a8,0xf0a020,0xe84050,0x9ac8f0],Yh=class extends mh{recipe=[];put=0;heat=-1;goldAt=0;why=`차례`;pad=-1;stay=0;items=[];pads=[];ovenPad=hh(0xff9a50,.42,.65);glow;light;note;noteTex;canvas=document.createElement(`canvas`);cookies=[];onPut=()=>{};onOven=()=>{};onGold=()=>{};constructor(e,t){super(e,t),e.foods.forEach(([e,t],n)=>{let r=hh(Jh[n],.38,.5);r.position.set(e,.03,t);let i=Xh(n);i.position.set(e,0,t-.62),this.pads.push(r),this.items.push(i),this.object.add(r,i)});let n=new k({color:0x9a5a42,roughness:.95}),r=new O,i=new o(new x(1.2,1.1,.8),n);i.position.y=.55;let a=new o(new x(1.3,.12,.9),new k({color:0xc8b8a0,roughness:.8}));a.position.y=1.15;let s=new o(new b(.16,.16,1.1,12),n);s.position.set(.3,1.7,-.15),this.glow=new l({color:2759188});let u=new o(new c(.8,.55),this.glow);u.position.set(0,.52,.41),this.light=new y(0xffb040,0,4,1.5),this.light.position.set(0,.8,1),r.add(i,a,s,u,this.light),r.position.set(e.oven[0],0,e.oven[1]),this.ovenPad.position.set(e.ovenPad[0],.03,e.ovenPad[1]),this.object.add(r,this.ovenPad);let d=this.ground(...e.table);for(let t=0;t<e.rounds;t++){let n=new o(new b(.17,.17,.07,16),new k({color:0xd89a50,roughness:.8}));n.position.set(e.table[0]-.4+t*.4,d+.05,e.table[1]),this.cookies.push(n),this.object.add(n)}this.canvas.width=480,this.canvas.height=128,this.noteTex=new ue(this.canvas),this.note=new Te(new _e({map:this.noteTex,depthTest:!1})),this.note.scale.set(4.8,1.28,1),this.note.renderOrder=6,this.note.position.set(e.start[0]-1.4,2.9,e.start[1]+1.4),this.object.add(this.note),this.idle()}get baked(){return this.heat<0?`off`:this.heat<this.goldAt?`pale`:this.heat<this.goldAt+this.rule.gold?`gold`:`burnt`}get rule(){return Wh[Math.min(this.round,Wh.length-1)]}begin(e){let t=[0,1,2,3,4];for(let e=4;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}this.recipe=t.slice(0,Wh[Math.min(e,Wh.length-1)].n),this.put=0,this.heat=-1,this.goldAt=3.5+Math.random()*3,this.pad=-1,this.stay=0,this.cookies.forEach((t,n)=>t.visible=n<e),this.write()}play(e,t){let n=(e,n,r=Kh)=>Math.hypot(t.x-e,t.z-n)<r;if(this.note.visible=this.heat<0&&n(...this.def.start,1.15),this.heat<0){let t=this.def.foods.findIndex(([e,t])=>n(e,t));if(t!==this.pad)this.pad=t,this.stay=0;else if(t>=0&&this.stay>=0&&(this.stay+=e,this.stay>=Gh)){if(this.stay=-1,this.recipe[this.put]!==t)return this.why=`차례`,this.miss();this.put++,this.onPut(qh[t],this.recipe.length-this.put),this.put===this.recipe.length&&(this.heat=0,this.ovenPad.visible=!0,this.onOven())}}else{let t=this.baked;this.heat+=e;let r=this.baked;if(t!==`gold`&&r===`gold`&&this.onGold(),r===`burnt`)return this.why=`탐`,this.miss();if(n(...this.def.ovenPad))return r===`gold`?(this.cookies[this.round].visible=!0,this.clear()):(this.why=`설익음`,this.miss())}this.pads.forEach((e,t)=>e.material.opacity=t===this.pad?.9:.5),this.paint()}idle(){if(this.heat=-1,this.note.visible=!1,this.ovenPad.visible=!1,this.paint(),this.phase===`off`||this.phase===`ready`)for(let e of this.cookies)e.visible=!1}paint(){let e=this.baked;this.glow.color.setHex({off:2759188,pale:0xb8a898,gold:0xffc830,burnt:7344136}[e]),this.light.intensity=e===`gold`?9+Math.sin(this.t*12)*2:e===`pale`?2:0}write(){let e=this.canvas.getContext(`2d`),t=this.recipe.length;e.clearRect(0,0,480,128),e.fillStyle=`#fff6dc`,e.beginPath(),e.roundRect(240-t*46,4,t*92,120,14),e.fill(),e.textAlign=`center`,e.textBaseline=`middle`,this.recipe.forEach((n,r)=>{let i=240+(r-(t-1)/2)*92;e.fillStyle=`#${Jh[n].toString(16).padStart(6,`0`)}`,e.strokeStyle=`#5a4030`,e.lineWidth=3,e.beginPath(),e.arc(i,42,24,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#3a2818`,e.font=`800 26px system-ui, sans-serif`,e.fillText(String(r+1),i,44),e.font=`700 25px system-ui, sans-serif`,e.fillText(qh[n],i,98)}),this.noteTex.needsUpdate=!0}};function Xh(e){let t=new O,n=(e,n,r,i=[1,1,1],a=0)=>{let s=new o(e,new k({color:n,roughness:.75,emissive:n,emissiveIntensity:.15}));s.position.set(a,r,0),s.scale.set(...i),t.add(s)},r=Jh[e];if(e===0)n(new S(.28,14,10),r,.26,[1,1,.8]),n(new C(.14,.18,10),r,.56,[1,-1,1]);else if(e===1)n(new S(.15,14,12),r,.18,[1,1.3,1],-.15),n(new S(.15,14,12),0xfff0dc,.18,[1,1.3,1],.15);else if(e===2)n(new b(.2,.24,.4,14),r,.2),n(new b(.22,.22,.08,14),8014378,.44);else if(e===3)for(let[e,t]of[[-.14,.18],[.14,.18],[0,.4]])n(new C(.14,.26,12),r,t,[1,-1,1],e),n(new C(.1,.07,6),5021760,t+.15,[1,1,1],e);else n(new b(.17,.17,.4,14),0xf6fbff,.2),n(new b(.08,.15,.16,14),0xf6fbff,.47),n(new b(.09,.09,.06,12),r,.57);return t}var Zh=[{r:1.7,light:2.2,ship:1.35,limit:4.5},{r:1.5,light:2.6,ship:1.45,limit:4},{r:1.3,light:3,ship:1.55,limit:3.5}],Qh=[0xf5f0e0,0xf2a0a0,0x9ad0f0],$h=class extends mh{light=0;ship=0;dir=1;dark=0;length;curve;pool=hh(0xffe9a0,1,.45);beam;boat=new O;sail;lantern;rock;onFlip=()=>{};onDark=()=>{};constructor(e,t){super(e,t),this.curve=new ye(e.path.map(([e,t])=>new D(e,0,t))),this.length=this.curve.getLength(),this.beam=new o(new b(.12,1,1,20,1,!0),new l({color:0xffe9a0,transparent:!0,opacity:.13,depthWrite:!1,side:2}));let n=new k({color:8014378,roughness:.9}),r=new o(new x(.55,.28,1.1),n),i=new o(new C(.39,.5,4),n);i.rotation.set(Math.PI/2,Math.PI/4,0),i.position.z=.78,i.scale.set(1,1,.5);let a=new o(new b(.035,.035,1.2),n);a.position.y=.7,this.sail=new k({color:Qh[0],roughness:.8,side:2,emissive:5589552});let s=new o(new C(.5,.95,3,1),this.sail);s.scale.z=.15,s.rotation.y=Math.PI/2,s.position.y=.85,this.lantern=new l({color:0xffd060});let c=new o(new S(.1,10,8),this.lantern);c.position.set(0,.32,.6),this.boat.add(r,i,a,s,c),this.rock=new o(new le(.55),new k({color:6975608,roughness:1})),this.object.add(this.pool,this.beam,this.boat,this.rock),this.idle()}flip(){this.phase===`play`&&(this.dir*=-1,this.onFlip())}hold(){if(this.phase!==`play`)return null;let[e,t]=this.def.start;return{at:new D(e,this.ground(e,t),t),heading:Math.PI/2}}get lit(){return Math.abs(this.light-this.ship)<this.rule.r}get rule(){return Zh[Math.min(this.round,Zh.length-1)]}at(e){return this.curve.getPointAt(m.clamp(e/this.length,0,1))}begin(e){this.light=4,this.dir=-1,this.ship=1,this.dark=0,this.sail.color.setHex(Qh[e%Qh.length]);for(let e of[this.pool,this.beam,this.boat,this.rock])e.visible=!0;this.draw()}play(e){let{light:t,ship:n,limit:r}=this.rule;if(this.light+=this.dir*t*e,(this.light<=0||this.light>=this.length)&&(this.light=m.clamp(this.light,0,this.length),this.dir*=-1),this.lit)this.dark=0,this.ship+=n*e;else{let t=this.dark;this.dark+=e,this.ship=Math.max(0,this.ship-.35*e),t<r/2&&this.dark>=r/2&&this.onDark()}this.draw(),this.ship>=this.length?this.clear():this.dark>=r&&this.miss()}idle(){for(let e of[this.pool,this.beam,this.boat,this.rock])e.visible=!1}draw(){let{r:e,limit:t}=this.rule,n=this.at(this.light);this.pool.position.set(n.x,.06,n.z),this.pool.scale.setScalar(e);let r=new D(...this.def.lamp),i=new D(n.x,0,n.z),a=r.distanceTo(i);this.beam.position.copy(r).add(i).multiplyScalar(.5),this.beam.quaternion.setFromUnitVectors(new D(0,1,0),r.clone().sub(i).normalize()),this.beam.scale.set(e,a,e);let o=this.at(this.ship),s=this.curve.getTangentAt(m.clamp(this.ship/this.length,0,1)),c=this.lit?.04:.12+this.dark/t*.2;this.boat.position.set(o.x,.1+Math.sin(this.t*2.4)*.04,o.z),this.boat.rotation.set(0,Math.atan2(s.x,s.z),Math.sin(this.t*3.2)*c),this.lantern.color.setHex(this.lit?0xffe080:Math.sin(this.t*14)>0?0xff5040:5249040);let l=Math.min(1,this.dark/t);this.rock.position.set(o.x-s.z*(1.6-l*.8),-.75+l*.85,o.z+s.x*(1.6-l*.8))}},eg=.45,tg=.42,ng=.3,rg=[{n:4,spare:2},{n:5,spare:1},{n:5,spare:0}],ig=[0xe8413c,0xf28c28,0xf5d33b,5028442,4034272],ag=e=>e.reduce((t,n,r)=>t+e.slice(r+1).filter(e=>e<n).length,0),og=class extends mh{books=[];left=0;pad=-1;stay=0;swapT=0;pair=[0,0];meshes=[];pads=[];sign=new gh(.7);onSwap=()=>{};constructor(e,t){super(e,t);for(let e=0;e<ig.length;e++){let t=.42+e*.2,n=new o(new x(.3,t,.46),new k({color:ig[e],roughness:.8,emissive:ig[e],emissiveIntensity:.18}));n.userData.h=t,this.meshes.push(n),this.object.add(n)}for(let e=0;e<ig.length-1;e++){let e=hh(8042751,.3,.6);this.pads.push(e),this.object.add(e)}let[n,r]=this.padAt(1);this.sign.sprite.position.set(n,this.ground(n,r)+2.1,e.row.at[1]),this.object.add(this.sign.sprite),this.idle()}bookAt(e){let{at:t,gap:n}=this.def.row;return[t[0]+e*n,t[1]]}padAt(e){let{at:t,gap:n,front:r}=this.def.row;return[t[0]+(e+.5)*n,t[1]+r]}begin(e){let{n:t,spare:n}=rg[Math.min(e,rg.length-1)],r=[...Array(t).keys()];do for(let e=t-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[r[e],r[t]]=[r[t],r[e]]}while(ag(r)<t-1||ag(r)>t+2);this.books=r,this.left=ag(r)+n,this.pad=-1,this.stay=0,this.swapT=0,this.pads.forEach((e,n)=>{let[r,i]=this.padAt(n);e.position.set(r,this.ground(r,i)+.03,i),e.visible=n<t-1}),this.sign.sprite.visible=!0,this.draw()}play(e,t){if(this.swapT>0){this.swapT=Math.max(0,this.swapT-e),this.draw(),this.swapT===0&&this.settle();return}let n=-1;for(let e=0;e<this.books.length-1;e++){let[r,i]=this.padAt(e);Math.hypot(t.x-r,t.z-i)<tg&&(n=e)}n===this.pad?n>=0&&this.stay>=0&&(this.stay+=e,this.stay>=eg&&([this.books[n],this.books[n+1]]=[this.books[n+1],this.books[n]],this.pair=[n,n+1],this.left--,this.stay=-1,this.swapT=ng,this.onSwap(this.left))):(this.pad=n,this.stay=0),this.draw()}settle(){ag(this.books)===0?this.clear():this.left<=0&&this.miss()}idle(){for(let e of[...this.meshes,...this.pads])e.visible=!1;this.sign.sprite.visible=!1}draw(){this.sign.set(String(this.left),this.left<=1?`#ff9a8a`:`#ffd479`),this.pads.forEach((e,t)=>e.material.color.setHex(t===this.pad?0xffffff:8042751));let e=this.swapT/ng;this.meshes.forEach((t,n)=>{let r=this.books.indexOf(n);if(t.visible=r>=0,r<0)return;let[i,a]=this.bookAt(r),o=this.pair[0]===r?this.pair[1]:this.pair[1]===r?this.pair[0]:r,s=this.bookAt(o)[0];t.position.set(i+(s-i)*e,this.ground(i,a)+t.userData.h/2+Math.sin(e*Math.PI)*.15,a+(r<o?1:-1)*Math.sin(e*Math.PI)*.25)})}},sg=[Sm({key:`stack`,make:(e,t)=>new Pm(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onStart=()=>{r.play(`blip`),n(`소포 쌓기! 좌우로 오가는 소포가 아래 소포 바로 위에 올 때 Space — ${t.goal}층`)},e.onPlace=(e,i)=>{r.play(i?`pickup`:`land`),n(i?`딱! ${e} / ${t.goal}층`:`${e} / ${t.goal}층 — 삐져나온 데는 잘려 나갔다`)},e.onLose=()=>{r.play(`deny`),n(`와르르… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`stk:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.phase===`play`?[t.base,t.mark]:null,hold:e=>e.hold(),act:e=>e.drop()}),Sm({key:`echo`,make:(e,t)=>new Xm(e,t),wire(e,t,{toast:n,sound:r,fire:i}){let a=t.patterns.length;e.onStart=()=>n(`메아리 따라 짖기! 수정이 울리는 박자를 잘 듣고, 똑같이 Space로 짖자 — ${a}판`),e.onBeat=()=>r.play(`blip`),e.onCopy=e=>n(`이제 따라 짖기 — Space ${e}번, 같은 박자로`),e.onBark=()=>r.play(`woof`),e.onPass=e=>{r.play(`pickup`),n(`딱 맞았다! ${e} / ${a}판 — 다음 메아리를 들어 보자`)},e.onMiss=e=>{r.play(`deny`),n(`박자가 어긋났다… 한 번 더 들어 보자(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`메아리가 흩어졌다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`echo:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.phase===`listen`||e.phase===`copy`?[t.spot,t.rock]:null,hold:e=>e.hold(),act:e=>e.bark()}),Sm({key:`twin`,make:(e,t)=>new zm(e,t),wire(e,t,{toast:n,sound:r,fire:i}){let a=t.rounds.length;e.onStart=()=>{r.play(`blip`),n(`거울 걸음! 노란 고리엔 보리, 파란 고리엔 별 — 별은 좌우만 거꾸로 따라온다. ${a}판, ${t.time}초`)},e.onRound=e=>{r.play(`pickup`),n(`${e} / ${a}판 — 별이 다시 거울 자리로 폴짝`)},e.onLose=()=>{r.play(`deny`),n(`시간이 다 됐다… 시작 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`twin:win`)},update:(e,t,n,r,i)=>e.update(t,i,n,r),view:(e,t)=>e.phase===`play`?[[t.rug[0],t.rug[1]],[t.rug[2],t.rug[1]],[t.rug[0],t.rug[3]],[t.rug[2],t.rug[3]]]:null,timer:{name:`twin`,left:(e,t)=>e.phase===`play`?t.time-e.t:null}}),Sm({key:`quilt`,make:(e,t)=>new Gm(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onSlide=t=>{r.play(`step`),n(`스르르 — ${t}번 옮김 · 제자리 ${e.right} / 8`)},e.onWin=()=>i(`qlt:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.phase===`play`?[t.origin,[t.origin[0]+t.size*2,t.origin[1]+t.size*2],t.sample]:null}),Sm({key:`memwalk`,make:(e,t)=>new nh(e,t),wire(e,t,{toast:n,sound:r,fire:i}){let a=t.paths.length;e.onShow=e=>{r.play(`blip`),n(`${e+1}번째 길 — 금빛으로 켜지는 차례를 잘 봐 두자`)},e.onWalk=()=>n(`길이 꺼졌다 — 기억한 차례대로 밟자`),e.onStep=()=>r.play(`step`),e.onClear=e=>{r.play(`pickup`),n(`${e} / ${a} 길을 건넜다! 발판으로 돌아가면 다음 길`)},e.onMiss=e=>{r.play(`deny`),n(`삐끗! 길이 아니다 — 발판으로 돌아가면 같은 길을 다시 보여 준다(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`기억이 흐려졌다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`mw:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.phase===`off`||e.phase===`ready`?null:[t.start,[t.cols[0],t.rows[t.rows.length-1]],[t.cols[t.cols.length-1],t.rows[0]],[t.cols[t.cols.length-1],t.rows[t.rows.length-1]]]}),Sm({key:`diff`,make:(e,t)=>new dh(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onLook=e=>{r.play(`blip`),n(`${e+1}번째 — 물건 여섯을 잘 봐 두자`)},e.onBlink=()=>n(`여울이 꼬리로 휙 가렸다!`),e.onFind=()=>n(`무엇이 달라졌을까? 그 물건(없어졌으면 빈자리)에 다가가자`),e.onRight=e=>{r.play(`pickup`),n(`맞았다! ${e} / ${t.rounds} — 발판으로 돌아가면 다음`)},e.onWrong=(e,t)=>{r.play(`deny`),n(`${t?`시간이 다 됐다`:`그건 그대로야`} — 발판으로 돌아가면 다음(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`여울이 킥킥 웃는다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`odd:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.phase===`off`||e.phase===`ready`?null:[t.mark,...t.items]}),Sm({key:`sheep`,make:(e,t)=>new bh(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=e=>n(e===0?`울타리를 넘는 양을 세어 보자…`:`${e+1}번째 밤 — 까만 염소는 세지 않는다`),e.onHop=()=>r.play(`step`),e.onAsk=()=>{r.play(`blip`),n(`양이 몇 마리였지? 맞는 수 위에 서자`)},e.onClear=e=>{r.play(`pickup`),n(`맞았다! ${e} / ${t.rounds} — 발판으로 돌아가면 다음`)},e.onMiss=t=>{r.play(`deny`),n(`어라, ${e.answer}마리였다 — 발판으로 돌아가면 다시 센다(남은 기회 ${t})`)},e.onLose=()=>{r.play(`deny`),n(`세다가 헷갈렸다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`sheep:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.busy?[t.start,...t.answers,[t.lane[0],t.lane[2]],[t.lane[1],t.lane[2]]]:null}),Sm({key:`shelf`,make:(e,t)=>new og(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=()=>{r.play(`blip`),n(`작은 책이 왼쪽, 큰 책이 오른쪽 — ${e.left}번 안에`)},e.onSwap=()=>r.play(`step`),e.onClear=e=>{r.play(`pickup`),n(`반듯하다! ${e} / ${t.rounds} — 발판으로 돌아가면 다음`)},e.onMiss=e=>{r.play(`deny`),n(`바꿀 횟수를 다 썼다 — 발판으로 돌아가면 새로 섞는다(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`책들이 와르르… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`shelf:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.busy?[t.start,e.bookAt(0),e.bookAt(4),e.padAt(0),e.padAt(3)]:null}),Sm({key:`pilot`,make:(e,t)=>new $h(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=e=>{r.play(`blip`),n(`${e+1}번째 배 — Space로 빛을 돌려 배를 계속 비추자`)},e.onFlip=()=>r.play(`step`),e.onDark=()=>{r.play(`deny`),n(`배가 어둠 속에서 흔들린다! 빛을 배로!`)},e.onClear=e=>{r.play(`pickup`),n(`무사히 들어왔다! ${e} / ${t.rounds}척 — 곧 다음 배가 온다`)},e.onMiss=e=>{r.play(`deny`),n(`쿵! 배가 바위에 긁혔다 — 곧 다시 온다(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`배들이 먼바다로 물러났다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`ship:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.busy?[t.start,...t.path]:null,hold:e=>e.hold(),act:e=>e.flip()}),Sm({key:`bake`,make:(e,t)=>new Yh(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=()=>{r.play(`blip`),n(`쪽지의 차례대로 재료 앞에 서자 — 쪽지는 노란 발판 곁에서만 보인다`)},e.onPut=(e,t)=>{r.play(`pickup`),t&&n(`${e}을(를) 넣었다 — ${t}가지 남았다`)},e.onOven=()=>n(`오븐에 넣었다! 불빛이 금빛이 되면 오븐 앞 발판으로`),e.onGold=()=>r.play(`blip`),e.onClear=e=>{r.play(`pickup`),n(`노릇노릇! ${e} / ${t.rounds}판 — 노란 발판으로 돌아가면 다음 쿠키`)},e.onMiss=t=>{r.play(`deny`),n(`${{차례:`그 재료가 아니었다`,설익음:`아직 하얗다, 너무 일렀다`,탐:`앗, 까맣게 탔다`}[e.why]} — 노란 발판으로 돌아가면 다시(남은 기회 ${t})`)},e.onLose=()=>{r.play(`deny`),n(`반죽이 떨어졌다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`cook:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.busy?[t.start,...t.foods,t.oven]:null}),Sm({key:`dig`,make:(e,t)=>new Uh(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=()=>{r.play(`blip`),n(`킁킁… 초록 냄새 자국이 짙어지는 쪽에 보물이 있다 — ${t.time}초 안에 ${t.count}개`)},e.onDig=()=>r.play(`step`),e.onFind=(e,t)=>{r.play(`pickup`),n(t?`${e}! 파냈다 — ${t}개 남았다`:`${e}까지 다 찾았다!`)},e.onLose=()=>{r.play(`deny`),n(`시간이 다 됐다 — 발판에서 물러났다가 다시 서면 보물이 새로 묻힌다`)},e.onWin=()=>i(`dig:win`)},update:(e,t,n,r)=>e.update(t,n,r),timer:{name:`dig`,left:e=>e.left}}),Sm({key:`domino`,make:(e,t)=>new Ph(e,t),wire(e,t,{toast:n,sound:r,fire:i}){e.onBegin=()=>{r.play(`blip`),n(`빈칸 ${e.left}개 — 앞뒤가 나란하면 곧은 조각(━), 꺾이면 굽은 조각(┓)`)},e.onTake=e=>{r.play(`blip`),n(e===`straight`?`곧은 조각을 들었다 — 빈칸(?)에 서면 놓는다`:`굽은 조각을 들었다 — 빈칸(?)에 서면 놓는다`)},e.onPlace=e=>{r.play(`step`),n(e?`빈칸 ${e}개 남았다`:`다 채웠다! 왼쪽 끝 주황 발판에서 넘어뜨리자`)},e.onTick=()=>r.play(`step`),e.onBell=()=>r.play(`pickup`),e.onClear=e=>n(`댕! 종이 울렸다 ${e} / ${t.rounds} — 노란 발판으로 돌아가면 다음`),e.onMiss=e=>{r.play(`deny`),n(`조각이 맞지 않아 길이 끊겼다 — 노란 발판으로 돌아가면 새 길(남은 기회 ${e})`)},e.onLose=()=>{r.play(`deny`),n(`톱니가 도미노를 치웠다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>i(`dom:win`)},update:(e,t,n,r)=>e.update(t,n,r),view:(e,t)=>e.busy?[t.start,t.piles.straight,t.piles.corner,t.grid.at,[t.grid.at[0]+t.grid.size[0]+1,t.grid.at[1]],[t.grid.at[0]+t.grid.size[0]+1,t.grid.at[1]+t.grid.size[1]]]:null})],cg=(e,t,n)=>Math.hypot(e.x-t,e.z-n),lg=(e,[t,n,r,i])=>e.x>=t&&e.x<r&&e.z>=n&&e.z<i,ug=e=>new f({color:e,flatShading:!0}),dg=class{c;object=new O;solved=!1;constructor(e){this.c=e}bark(e){}muffles(e){return!1}locks(e){return!1}dispose(){}ground(e,t){let n=this.c.world.topAt(e,t);return Number.isFinite(n)?n:0}finish(){this.solved=!0,this.c.fire(`trial:done`)}},fg={near:1.5,speed:9},pg=class extends dg{d;piles=[];stones=[];echoes=[];fall=0;constructor(e,t){super(e),this.d=t;let n=ug(0xb4643a),r=ug(0xe2c27a);for(let[i,a]of t.wall){e.world.setWall(i,a,!0);let t=new O;[[-.22,.3,.1,.5],[.25,.28,-.12,.48],[.02,.85,0,.42],[-.1,.2,-.3,.36],[.2,.2,.34,.32]].forEach(([e,a,s,c],l)=>{let u=new o(new le(c,0),l%2?r:n);u.position.set(e,a,s),u.rotation.set(l,l*2,i),u.castShadow=u.receiveShadow=!0,t.add(u)}),t.position.set(i+.5,0,a+.5),this.piles.push(t),this.object.add(t)}for(let e of t.cracks){let t=new O,r=new o(new le(.3,0),n);r.position.y=.18,r.castShadow=!0;let i=new o(new x(.05,.4,.5),new l({color:3808272}));i.position.y=.22,i.rotation.set(.5,.6,.2),t.add(r,i),t.position.set(e[0],this.ground(...e),e[1]),this.stones.push({at:e,obj:t,gone:!1}),this.object.add(t)}}get left(){return this.stones.filter(e=>!e.gone).length}bark(e){if(this.solved||!lg(e,this.d.area))return;let t=this.stones.filter(e=>!e.gone).sort((t,n)=>cg(e,...t.at)-cg(e,...n.at))[0];if(!t)return;let n=cg(e,...t.at);n>fg.near?(this.echoes.push({t:.25+n/fg.speed,at:t.at}),this.c.toast(`메아리가 ${this.c.dir(t.at[0]-e.x,t.at[1]-e.z)} 쪽 ${n<4?`가까이`:n<8?`조금 떨어진 곳`:`먼 곳`}에서 돌아온다 (약 ${Math.round(n)}걸음)`)):(t.gone=!0,t.obj.visible=!1,this.c.burst(new D(t.at[0],.4,t.at[1])),this.c.sound.play(`crate`),this.left?this.c.toast(`금 간 바위가 부서졌다 — 사자굴을 막은 모래바위가 흔들린다(남은 바위 ${this.left})`):(this.d.wall.forEach(([e,t])=>{this.c.world.setWall(e,t,!1),this.c.burst(new D(e+.5,.6,t+.5))}),this.fall=1,this.finish()))}update(e){if(this.echoes=this.echoes.filter(t=>(t.t-=e)>0||(this.c.ring(new D(t.at[0],this.ground(...t.at),t.at[1]),1.6),this.c.sound.play(`bark`),!1)),this.fall>0){this.fall=Math.max(0,this.fall-e*1.2);for(let e of this.piles)e.scale.set(1+(1-this.fall)*.3,Math.max(.02,this.fall),1+(1-this.fall)*.3),e.visible=this.fall>0}}dispose(){if(!this.solved)for(let[e,t]of this.d.wall)this.c.world.setWall(e,t,!1)}},mg={near:1.9,wait:3,away:3.2,ear:1},hg=class extends dg{d;phase=`sit`;trust=0;t=0;told=!1;chick=new O;wings=[];nest;last=new D;constructor(e,t){super(e),this.d=t;let n=ug(0xf4d35e),r=ug(0xc9a35a),i=new l({color:2760728}),a=new o(new S(.15,10,8),n),s=new o(new S(.11,10,8),n);s.position.set(0,.17,.06);let c=new o(new C(.035,.09,5).rotateX(Math.PI/2),ug(0xf08a2a));c.position.set(0,.16,.19),this.chick.add(a,s,c);for(let e of[-1,1]){let t=new o(new S(.018,6,5),i);t.position.set(e*.05,.2,.15);let n=new o(new S(.1,8,6),r);n.scale.set(.35,.7,1),n.position.set(e*.14,.02,0),this.wings.push(n),this.chick.add(t,n)}this.nest=new O;let u=new o(new T(.2,.08,6,14).rotateX(Math.PI/2),r);this.nest.add(u);for(let e=0;e<7;e++){let t=new o(new b(.018,.018,.55,4),r);t.position.set(Math.sin(e*.9)*.2,-.3,Math.cos(e*.9)*.2),t.rotation.set(.25*Math.sin(e),0,.3*Math.cos(e)),this.nest.add(t)}this.object.add(this.nest,this.chick),this.nest.position.set(t.at[0],1.2,t.at[1]),this.chick.position.set(t.at[0],1.35,t.at[1]),this.chick.rotation.y=.7,this.object.traverse(e=>e.castShadow=!0)}muffles(e){return this.solved||e!==this.d.bell?!1:(this.scare(),this.c.sound.play(`land`),this.c.toast(`툭 — 둥지 지푸라기가 종을 감싸 울리지 않는다. 아기 새가 놀라지 않게 곁에서 기다려 보자(4 은밀 모드)`),!0)}scare(){this.phase===`sit`&&this.c.sound.play(`swing`),this.phase=`fly`,this.t=mg.away,this.trust=0}update(e,t,n){let[r,i]=this.d.at,a=this.chick.position,o=e=>this.wings.forEach((t,n)=>t.rotation.z=e?Math.sin(this.t*40)*1.1*(n?1:-1):0);if(this.phase===`gone`)return;if(this.phase===`move`){this.t+=e;let t=Math.min(1,this.t/2.2),n=t*t*(3-2*t);a.set(r+(this.d.to[0]-r)*n,1.35+Math.sin(t*Math.PI)*1.6+n*.8,i+(this.d.to[1]-i)*n),this.chick.rotation.y=Math.atan2(this.d.to[0]-r,this.d.to[1]-i),this.nest.position.copy(a).y-=.18,o(t<1),t===1&&(this.phase=`gone`);return}if(n.some(e=>Math.hypot(e.x-r,e.z-i)<e.r+mg.ear)&&this.scare(),this.phase===`fly`){this.t-=e;let t=this.t*3,n=Math.min(1,this.t/.6)*.9;a.set(r+Math.sin(t)*n,1.35+Math.min(1,this.t/.6)*1.1,i+Math.cos(t)*n),this.chick.rotation.y=t+Math.PI/2,o(!0),this.t<=0&&(this.phase=`sit`,o(!1));return}a.set(r,1.35+Math.max(0,Math.sin(this.trust*9))*.05,i);let s=this.last.distanceToSquared(t.position)<1e-5;this.last.copy(t.position),t.low&&cg(t.position,r,i)<mg.near?(this.chick.rotation.y=Math.atan2(t.position.x-r,t.position.z-i),this.told||(this.told=!0,this.c.toast(`아기 새가 이쪽을 본다 — 움직이지 말고 가만히 기다리자`),this.c.mark(a,`?`,.1)),s&&(this.trust+=e),this.trust>=mg.wait&&(this.phase=`move`,this.t=0,this.c.mark(a,`♥`,.1),this.finish())):(this.trust=0,this.told=!1)}},gg={take:1.2,gap:1,speed:2.2,home:2.4,ear:1.2,reach:3,wake:6},_g=class extends dg{d;phase=`wait`;trail=[];z=0;stirT=0;bear;constructor(e,t){super(e),this.d=t,this.bear=e.enemies.find(e=>e.def.id===t.bear),e.flags.has(t.done)&&(this.phase=`bear`),this.bear&&(this.bear.position.set(t.bearAt[0],this.ground(...t.bearAt),t.bearAt[1]),this.bear.asleep=!0,this.bear.onStir=()=>this.stir(),this.phase===`wait`&&this.seat())}get kid(){return this.c.npcs.find(e=>e.def.id===this.d.npc)}seat(){this.kid?.position.set(this.d.spot[0],this.ground(...this.d.spot),this.d.spot[1])}wake(){this.bear&&(this.bear.asleep=!1,this.c.mark(this.bear.position,`!`,1.7),this.c.sound.play(`roar`))}stir(e){if(this.bear?.asleep){if(this.phase===`bear`||this.phase===`home`)return this.wake();this.stirT>0||(this.stirT=2.5,this.c.mark(this.bear.position,`…`,1.5),this.c.sound.play(`roar`),e&&cg(e,this.bear.position.x,this.bear.position.z)<gg.reach&&this.c.hurt(this.bear.position),this.phase===`follow`?this.c.toast(`곰이 뒤척인다! 새순이 놀라 주저앉았다 — 소리 없이 다시 데리러 가자`):this.c.toast(`곰이 잠결에 앞발을 휘두른다 — 새순이 곁에 있다. 먼저 살금살금 새순부터 데려오자(4 은밀 모드)`),this.phase=`wait`,this.trail=[])}}bark(e){this.bear&&cg(e,this.bear.position.x,this.bear.position.z)<gg.wake&&this.stir(e)}update(e,t,n){this.stirT=Math.max(0,this.stirT-e);let r=this.bear;r?.asleep&&(this.z-=e)<=0&&(this.z=2.6,this.c.mark(r.position,`z`,1.1));let i=this.kid;if(!i||this.phase===`bear`)return;let a=(t,n,r)=>{let a=t-i.position.x,o=n-i.position.z,s=Math.hypot(a,o),c=Math.min(s,r*e),l=i.position.clone();return s>1e-4&&(l.x+=a/s*c,l.z+=o/s*c),l.y=this.ground(l.x,l.z),i.puppet(l,s>.02?Math.atan2(a,o):i.heading,s>.02?r:0,e),s<.05};if(this.phase===`home`){a(i.def.at[0],i.def.at[1],gg.speed)&&(i.release(),this.phase=`bear`);return}if(r&&n.some(e=>Math.hypot(e.x-r.position.x,e.z-r.position.z)<e.r+gg.ear&&e.r<6)&&this.stir(t.position),this.phase===`wait`){cg(i.position,...this.d.spot)>.1&&this.stirT<=0?a(...this.d.spot,1.6):i.puppet(i.position.clone(),Math.atan2(t.position.x-i.position.x,t.position.z-i.position.z),0,e),t.low&&this.stirT<=0&&cg(t.position,i.position.x,i.position.z)<gg.take&&(this.phase=`follow`,this.c.mark(i.position,`♥`,1.2),this.c.toast(`새순이 따라온다 — 소리 없이 서쪽의 엄마 이슬에게 데려가자`));return}let o=this.trail[this.trail.length-1];if((!o||o.distanceTo(t.position)>.3)&&this.trail.push(t.position.clone()),cg(t.position,i.position.x,i.position.z)>gg.gap){for(;this.trail.length>1&&cg(this.trail[0],i.position.x,i.position.z)<.25;)this.trail.shift();a(this.trail[0].x,this.trail[0].z,gg.speed)}else i.puppet(i.position.clone(),i.heading,0,e);let s=this.c.npcs.find(e=>e.def.id===this.d.to);s&&cg(i.position,s.position.x,s.position.z)<gg.home&&(this.phase=`home`,this.c.mark(s.position,`♥`,1.5),this.finish())}dispose(){this.bear&&(this.bear.asleep=!1),this.phase!==`bear`&&this.kid?.release()}},vg={ear:1.6,quiet:1.2,open:.8},yg=class extends dg{d;open=1;quiet=9;lid=new O;constructor(e,t){super(e),this.d=t;let n=new f({color:0xd8a8b8,side:2,flatShading:!0}),r=new f({color:0xfff0f4,emissive:4864064,side:1}),i=(e,t)=>{let n=new o(new S(t,14,6,0,Math.PI*2,0,Math.PI/2),e);return n.scale.y=.75,n},a=new O;a.add(i(n,.55),i(r,.53)),a.rotation.x=Math.PI,a.position.y=.36;let s=new O;s.add(i(n,.55),i(r,.53)),s.position.z=.5,this.lid.add(s),this.lid.position.set(0,.36,-.5),this.object.add(a,this.lid),this.object.position.set(t.at[0],this.ground(...t.at),t.at[1]),this.object.rotation.y=Math.PI/4}locks(e){return!this.solved&&this.open<.6&&cg(e,...this.d.at)<1.2}shut(){this.open>.5&&(this.c.sound.play(`land`),this.c.toast(`딱! 조개가 발소리에 입을 다물었다 — 조용히 있으면 다시 열린다(4 은밀 모드로 다가가자)`)),this.quiet=0}update(e,t,n){this.c.flags.has(`has:pearl`)&&(this.solved=!0),!this.solved&&n.some(e=>cg({x:e.x,z:e.z},...this.d.at)<e.r+vg.ear)&&this.shut(),this.quiet+=e;let r=this.solved||this.quiet>vg.quiet?1:0;this.open+=Math.sign(r-this.open)*Math.min(Math.abs(r-this.open),e/(r?vg.open:.12)),this.lid.rotation.x=-1.15*this.open}},bg={near:1.9},xg=class extends dg{d;left;block;shake=0;constructor(e,t){super(e),this.d=t,this.left=t.barks,this.block=new o(new a(.72,0),new v({color:0xa8dcf4,transparent:!0,opacity:.55,shininess:90,flatShading:!0})),this.block.scale.set(.85,1.1,.85),this.object.add(this.block);let n=this.kid;n&&this.object.position.set(n.def.at[0],this.ground(...n.def.at),n.def.at[1]),this.block.position.y=.6}get kid(){return this.c.npcs.find(e=>e.def.id===this.d.npc)}bark(e){let t=this.object.position;if(this.solved)return;let n=cg(e,t.x,t.z);n>bg.near?n<4&&this.c.toast(`얼음이 쩌르르 떨린다 — 더 가까이에서 짖어야 깨지겠다(못을 헤엄쳐 건너자)`):(this.left--,this.shake=.5,this.c.burst(new D(t.x,.8,t.z)),this.c.sound.play(this.left?`deny`:`crate`),this.left?this.c.toast(`쩍! 얼음에 금이 갔다 — 한 번 더!`):(this.block.visible=!1,this.finish()))}update(e){this.shake=Math.max(0,this.shake-e),this.block.rotation.z=Math.sin(this.shake*60)*.12*this.shake,this.block.material.opacity=this.left<this.d.barks?.35:.55}};function Sg(e,t,n){if(!e||e.skip.some(e=>t.flags.has(e)))return null;if(e.kind===`calf`)return new _g(t,e);if(t.flags.has(e.done))return null;switch(e.kind){case`echo`:return lg(n,e.inside)?null:new pg(t,e);case`perch`:return new hg(t,e);case`clam`:return new yg(t,e);case`ice`:return new xg(t,e)}}var Cg=.32,wg=.22,Tg=2.4,Eg=.012,Dg=.085,Og=.14,kg=1.6,Ag=.35,jg=class{def;object=new O;phase=`off`;m=0;t=0;presses=0;wasOn=!1;line;ribbon;onWin=()=>{};onLose=()=>{};onStart=()=>{};constructor(e){this.def=e;let n=new Ee().setFromPoints([new D,new D]);this.line=new me(n,new t({color:0xe8d8b0})),this.line.frustumCulled=!1,this.ribbon=new o(new x(.08,.22,.08),new f({color:0xe0302a,emissive:4198408})),this.object.add(this.line,this.ribbon),this.object.visible=!1}get force(){return Cg+Eg*this.t+wg*Math.sin(this.t/Tg*Math.PI*2)}held=0;holding(e,t){return this.held=t?this.held+e:0,this.held<Og?!1:(this.held-=Og,this.tug(),!0)}tug(){this.phase===`pull`&&(this.presses++,this.m+=Dg)}update(e,t,n,r){let i=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!r||!i)return this.wasOn&&i&&i.release(),this.wasOn=!1,this.phase=`off`,this.object.visible=!1,null;let[a,o]=this.def.at,[s,c]=this.def.npcAt,l=Math.hypot(a-s,o-c)||1,u=(a-s)/l,d=(o-c)/l;this.wasOn||(this.wasOn=!0,this.phase=`pull`,this.m=0,this.t=0,this.presses=0,this.onStart()),this.phase===`pull`&&(this.t+=e,this.m-=this.force*e,this.m>=1?(this.m=1,this.phase=`over`,this.onWin()):this.m<=-1&&(this.m=-1,this.phase=`over`,this.onLose()));let f=this.m*Ag,p=s+kg/2*u,m=c+kg/2*d,h=new D(p-kg/2*u+u*f,0,m-kg/2*d+d*f);h.y=n.topAt(h.x,h.z);let g=new D(p+kg/2*u+u*f,0,m+kg/2*d+d*f);g.y=n.topAt(g.x,g.z),i.puppet(h,Math.atan2(u,d),this.phase===`pull`?.6:0,e);let _=this.line.geometry.attributes.position;return _.setXYZ(0,h.x+u*.35,h.y+.45,h.z+d*.35),_.setXYZ(1,g.x-u*.35,g.y+.45,g.z-d*.35),_.needsUpdate=!0,this.ribbon.position.set(p+u*f,(h.y+g.y)/2+.45,m+d*f),this.object.visible=!0,{at:g,heading:Math.atan2(-u,-d)}}},Mg=-.45,Ng=1.1,Pg=2.4,Fg=2.6,Ig=class{def;onHome=()=>{};fired=!1;trail=[];bob=0;constructor(e){this.def=e}update(e,t,n,r,i){let a=t.find(e=>e.def.id===this.def.npc&&!e.away);if(!a||this.def.pause&&i.has(this.def.pause))return;this.bob+=e;let o=(e,t)=>r.isWater(e,t)?Mg+Math.sin(this.bob*2.5)*.04:r.topAt(e,t);if(i.has(this.def.done)){let[t,i]=this.def.home,o=Math.atan2(n.x-t,n.z-i);a.puppet(new D(t,r.topAt(t,i),i),Math.hypot(n.x-t,n.z-i)<3?o:a.heading,0,e),this.trail=[];return}if(!i.has(this.def.follow)){let t=Math.atan2(n.x-a.position.x,n.z-a.position.z);a.puppet(a.position.clone().setY(o(a.position.x,a.position.z)),t,0,e),this.fired=!1;return}let s=this.trail[this.trail.length-1];(!s||s.distanceTo(n)>.3)&&this.trail.push(n.clone()),this.trail.length>60&&this.trail.shift();let c=0,l=a.heading,u=Math.hypot(n.x-a.position.x,n.z-a.position.z);if(u>Ng){for(;this.trail.length>1&&Math.hypot(this.trail[0].x-a.position.x,this.trail[0].z-a.position.z)<.2;)this.trail.shift();let t=this.trail[0]??n,r=t.x-a.position.x,i=t.z-a.position.z,o=Math.hypot(r,i);if(o>.01){let t=Math.min(o,Pg*(u>4?1.6:1)*e);a.position.x+=r/o*t,a.position.z+=i/o*t,l=Math.atan2(r,i),c=Pg}}a.puppet(a.position.clone().setY(o(a.position.x,a.position.z)),l,r.isWater(a.position.x,a.position.z)?0:c,e);let d=t.find(e=>e.def.id===this.def.to&&!e.away);d&&!this.fired&&Math.hypot(d.position.x-a.position.x,d.position.z-a.position.z)<Fg&&(this.fired=!0,this.onHome())}},Lg=0x9a9ca4,Rg=new D(0,.24,.03);function zg(e){if(e(`scarf:rainbow`))return 7;for(let t=0;t<j.length;t++)if(e(`scarf:${t}`))return t;return-1}function Bg(){let e=document.createElement(`canvas`);e.width=70,e.height=8;let t=e.getContext(`2d`);j.forEach((e,n)=>{t.fillStyle=`#${e.color.toString(16).padStart(6,`0`)}`,t.fillRect(n*10,0,10,8)});let n=new ue(e);return n.colorSpace=ae,n.wrapS=be,n.repeat.set(2,1),n}var Vg=class{object=new O;mat=new f({color:Lg});rainbow=null;shown=-2;constructor(){let e=new o(new T(.25,.09,8,22),this.mat);e.rotation.x=Math.PI/2,e.scale.set(1.05,1.1,.85);let t=new x(.14,.34,.05),n=new o(t,this.mat);n.position.set(-.09,-.17,.27),n.rotation.z=.12;let r=new o(t,this.mat);r.position.set(.07,-.22,.26),r.rotation.z=-.1,this.object.add(e,n,r),this.object.traverse(e=>e.castShadow=!0),this.object.name=`scarf`}attach(e,t=Rg){let n=e.getObjectByName(`chest`);if(!n)return!1;e.updateMatrixWorld(!0);let r=new D;return n.getWorldScale(r),this.object.scale.set(1/r.x,1/r.y,1/r.z),this.object.position.copy(t).divide(r),n.add(this.object),!0}setColor(e){e!==this.shown&&(this.shown=e,e===7?(this.rainbow??=Bg(),this.mat.map=this.rainbow,this.mat.color.setHex(0xffffff)):(this.mat.map=null,this.mat.color.setHex(e<0?Lg:j[e].color)),this.mat.needsUpdate=!0)}get colorIndex(){return this.shown}},Hg=new Xc(document.getElementById(`loadbar`));Xc.dropBoot();var z=Ns(),Ug=new ms,Wg=new xs,B=new zi,Gg=new ga;B.onUnlock=(e,t)=>Gg.attach(e,t);var Kg=new se({antialias:!0});Kg.setPixelRatio(Math.min(window.devicePixelRatio,2)),Kg.setSize(window.innerWidth,window.innerHeight),Kg.shadowMap.enabled=!0,Kg.shadowMap.type=1,document.body.appendChild(Kg.domElement),window.addEventListener(`resize`,()=>Kg.setSize(window.innerWidth,window.innerHeight));var V=new ie;V.background=new w;var qg=new r(0xffffff,500,600);V.fog=qg;var Jg=new te(0xdff2ff,5599306,1.1),Yg=new ke(0xfff1d6,1.6);Yg.castShadow=!0,Yg.shadow.mapSize.set(2048,2048);var Xg=localStorage.getItem(`lba-web-quality`)??(matchMedia(`(pointer: coarse)`).matches?`low`:`high`);function Zg(){Kg.setPixelRatio(Xg===`high`?Math.min(window.devicePixelRatio,2):1);let e=Xg===`high`?2048:1024;Yg.shadow.mapSize.x!==e&&(Yg.shadow.mapSize.set(e,e),Yg.shadow.map?.dispose(),Yg.shadow.map=null),Kg.setSize(window.innerWidth,window.innerHeight)}Zg(),Object.assign(Yg.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:80}),Yg.shadow.bias=-5e-4,V.add(Jg,Yg,Yg.target);var Qg=new Map,$g={dive:`바닥에 그림자가 생겼다! 붉어지면 비켜서자 — 땅에 박힌 동안이 털어낼 틈이다`,roll:`가시 공은 튕겨 낸다 — 벽 쪽으로 꾀어 부딪히게 하고, 어지러워할 때 털어내자`,flank:`늑대가 뒤로 돌아온다! 짖어서(R) 흩뜨리거나 벽을 등지자`};function e_(e){let t=Qg.get(e);if(t)return t;let n=ji[e];if(!n)throw Error(`없는 장면: ${e}`);let r=vo(n,{setupEnemy:(e,t)=>{e.onHitPlayer=e=>j_(1,e),e.onAlert=()=>{e.def.sentry&&K.flags.has(`c4pass`)||B.play(`alert`)},e.onSwing=()=>B.play(`swing`),e.onCharge=()=>B.play(`roar`),e.onHurt=(e,t,n)=>{let r=new D(e.position.x-t.x,0,e.position.z-t.z).normalize();W.impact(e.position.clone().setY(e.position.y+.65),r,9080213,n,!Gi.calm),rn.hit(e.object,n),B.play(`hit`)},e.onBlock=()=>B.play(`deny`),e.onBump=()=>{B.play(`land`),W.splash(e.position.clone().setY(e.position.y+.3))},e.onMove=e=>{K.flags.has(`tip:${e}`)||(K.flags.add(`tip:${e}`),X($g[e]))},e.onSpot=e=>{Q||q(`spotted:${e.def.id}`)},e.onRestored=e=>{W.ashLift(e.position),B.play(`restore`),F0(t,`shell`,3,e.position.x,e.position.z,e.position.y),t.spawn(`tuft`,e.position.x,e.position.z,e.position.y)},e.onThanks=()=>B.play(`bark`),e.onDefeated=e=>{B.play(`defeat`),K.flags.add(`freed:${e.def.id}`),z.robots++,t.spawn(`heart`,e.position.x,e.position.z,e.position.y),q(`defeat:${e.def.id}`)}},onPlate:(e,t)=>q(`${t?`plate`:`unplate`}:${e}`)});return Qg.set(e,r),r}Ze.bind(ji);var H=e_(Mi);V.add(H.group);var U=new ft(H.world.start);V.add(U.object);var t_=new y(0xffd59a,0,7,1.4);t_.position.set(.25,1,.2),U.object.add(t_);var n_=`모델 불러오는 중…`;Bt.load(Wt.file,Wt.height,Wt.opts).then(e=>{U.setCharacter(e),r_.attach(e.root),n_=``}).catch(e=>{console.warn(`캐릭터 모델을 불러오지 못해 기본 모델을 쓴다`,e),n_=`모델 불러오기 실패 — 기본 모델 사용`});var r_=new Vg,W=new Fn;V.add(W.group);var G=new mr(document.getElementById(`dialog`));G.onType=()=>B.play(`blip`);var i_=new os(document.getElementById(`marks`)),K=new hr(Ni,{say(e,t){let n=Pi[e]??{name:e,color:`#fff`};G.open(e,n.name,n.color,mv.enabled?t.map(un):t)},busy:()=>G.active||P_.active||x0.active,toast:e=>X(e),spawn:(e,t,n)=>H.items.spawn(e,t,n,H.world.topAt(t,n)),open:(e,t)=>{H.world.openDoor(e,t)&&B.play(`door`)},emote:(e,t)=>{let n=e===`me`?U:H.npcs.find(t=>t.def.id===e);t===`Wag`||t===`Perk`||t===`Spin`?n?.gesture(t):n?.emote(t),t===`Dance`&&e!==`me`&&n?.gesture(`Wag`)},mark:(e,t)=>{let n=H.npcs.find(t=>t.def.id===e&&!t.away);e===`me`?i_.show(U.position,t,1.45):n&&i_.show(n.position,t,n.tall)},go:(e,t,n,r,i)=>i===`boat`?K0({to:e,at:[t,n],heading:r}):W0({to:e,at:[t,n],heading:r}),melody:e=>B.melody(e),unlight:()=>H.world.resetTargets(),shop:e=>M0.open(e),howl:()=>{B.play(`howl`),U.gesture(`Perk`)},timer:(e,t)=>{$.set(e,{scene:H.def.id,t:Ze.clock(t)})},untimer:e=>{$.delete(e)},scatter:()=>{W_&&G_===H&&W_.scatter(H.npcs,H.world),J_&&Y_===H&&J_.reset(H.npcs,H.world)},heal:()=>{U.life=U.maxLife,U.magic=U.maxMagic,B.play(`heal`)},sled:e=>{let t=H.npcs.find(t=>t.def.id===e&&!t.away);t&&H.def.sledTo&&(B.play(`swing`),P_.start(t,H.world,H.def.sledTo,()=>{B.play(`pickup`),h0=!0}))},cut:e=>{y0=!1,x0.start(Lc[e])},finale:()=>{if(g0.active||w0)return;document.body.classList.add(`crossing`),B.play(`rainbow`);let e=x0.enabled?Yc(K.flags,e=>Pi[e]?.name??``):[],t=Uc(K.flags).map(e=>[e,v0(e)]);for(let t of e)for(let e of t.cut.extras??[])Rt(_0(e.look).file);for(let[e,[,n]]of t.entries())setTimeout(()=>n.gesture(`Wag`),1200+e*130);for(let[e,[,n]]of t.entries())setTimeout(()=>n.emote(`Wave`),1600+e*170);g0.start(H.def.bridge??{at:[12,-2.5],radius:8},()=>{document.body.classList.remove(`crossing`);for(let[,e]of t)e.object.removeFromParent();let n=H.npcs.find(e=>e.def.id===`jae7`);n?.puppet(new D(n.def.at[0],0,n.def.at[1]),n.def.heading??0,0,0),n?.release();for(let e=0;e<Ps.length;e++)lv();ov.openFinale(z),C0=e,U.teleport(12.5,2.5,Math.PI,H.world),z0=B0(),M_.snap(U.position),N_.classList.remove(`on`),setTimeout(()=>N_.classList.remove(`white`),1500)})},shells:e=>{Z.shells+=e,U.gesture(`Wag`),B.play(`pickup`),X(`조가비 +${e} (모두 ${Z.shells}개)`)},setTime:e=>{Ug.hours=e}}),q=e=>{let t=`${H.def.id}:${e}`,n=ws.get(t),r=n&&K.flags.has(`${n}:won`),i=n?kv(n):null;return K.fire(t)?(r&&z.again++,n&&i!==null&&Av(n,i),!0):!1},a_=[],o_={run:4.5,walk:1.6,land:4,crate:5,ball:3.5,bark:7},s_={radius:3.5,damage:1,stun:.8,cool:1.6},c_=0,l_=0,u_=new D,d_=3,f_,p_=0,m_={range:18,cool:3},h_=0,g_=0,__={shell:`조가비`,heart:`하트`,flask:`마법 물약`,tuft:`털뭉치`,bell:`낙타 방울`,egg:`달걀`,acorn:`도토리`,m_box:`젖은 종이 상자`,m_bread:`오래된 빵`,m_collar:`낡은 목줄`};function v_(e,t){let n=e-t,r=-e-t;return[`오른쪽`,`오른쪽 위`,`위`,`왼쪽 위`,`왼쪽`,`왼쪽 아래`,`아래`,`오른쪽 아래`][Math.round(Math.atan2(r,n)/(Math.PI/4)+8)%8]}var y_=j.map(()=>!1),b_=``,x_=()=>mn(e=>K.flags.has(e));function S_(e,t,n){let r=H.def.outdoor?1-.4*Wg.rain:1;a_.push({x:e,z:t,r:n*r});for(let i of H.npcs)!i.def.shy||i.away||i.shyT>0||Math.hypot(i.position.x-e,i.position.z-t)<n*r+i.def.shy&&(i.shyT=12,i.setAway(!0),W.sparkle(i.position.clone()),q(`startle:${i.def.id}`))}function C_(e,t){let n=H.world.breakCrate(e,t);if(!n)return!1;W.crateBurst(n),rn.bump(),B.play(`crate`),z.crates++,S_(n.x,n.z,o_.crate);let r=Math.floor(e),i=Math.floor(t);return q(`crate:${r},${i}`)||(H.items.spawn((r+i)%2==0?`heart`:`flask`,r+.5,i+.5,H.world.topAt(e,t)),H.items.spawn(`shell`,r+.85,i+.5,H.world.topAt(e,t)),X(H.world.cratesLeft===0?`이곳 상자를 모두 부쉈다!`:`상자를 부쉈다 (남은 상자 ${H.world.cratesLeft}개)`)),!0}var w_=new Pn;V.add(...w_.objects),w_.onHitCrate=(e,t)=>C_(e,t),w_.onHitTarget=(e,t)=>T_(e,t);function T_(e,t){if(!H.world.isTarget(e,t))return!1;if(L_?.muffles(`${Math.floor(e)},${Math.floor(t)}`))return!0;let n=H.world.hitTarget(e,t);if(n){let r=H.def.bells?.[n];r===void 0?B.play(`pickup`):B.bell(r),z.targets++,W.splash(new D(Math.floor(e)+.5,1.1,Math.floor(t)+.5)),q(`target:${n}`)}return!0}w_.onSplash=e=>{W.splash(e),B.play(`splash`),S_(e.x,e.z,o_.ball)},w_.onBounce=(e,t)=>{B.ballBounce(t),S_(e.x,e.z,o_.ball)},w_.hitTest=e=>{if(r1&&i1===H&&r1.hitNpc(e,H.npcs))return!0;R1&&z1===H&&R1.touch(e);for(let t of H.enemies)if(t.alive&&!t.airborne&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<.45&&e.y>t.position.y&&e.y<t.position.y+1.4)return t.hurt(K.flags.has(`has:hardball`)?2:1,e),t.alive&&B.play(`yelp`),!0;return!1};var E_={to:Mi,at:[H.world.start.x,H.world.start.z],heading:0},J=-1,D_=0,O_=0,k_=-1e9;function A_(){let e=H.def.storm;return!!e&&(!e.if||K.check(e.if))&&!K.check(e.until)&&R0(e.area)}function j_(e,t){J>=0||!U.hurt(e,t)||(B.play(`hurt`),rn.hurt(),U.life<=0&&(J=1.6,U.playDeath(),B.play(`death`),z.deaths++,++D_%3==0&&Ze.id!==`story`?X(`쓰러졌다… ${mv.enabled?`메뉴`:`Esc 메뉴`}의 난이도를 "이야기"로 바꾸면 적이 느려진다`):X(`쓰러졌다… 마지막으로 도착한 곳에서 다시 시작한다`)))}var M_=new gt(U.position),Y=new bt,N_=document.getElementById(`fade`),P_=new $c,F_=[],I_=null,L_=null,R_=null;function z_(){L_?.dispose(),L_?.object.removeFromParent(),L_=null}function B_(e,t){if(R_!==H){z_(),R_=H;let e=H.world;L_=Sg(H.def.trial,{world:e,npcs:H.npcs,enemies:H.enemies,flags:K.flags,toast:X,sound:B,fire:q,mark:(e,t,n)=>i_.show(e,t,n),ring:(e,t)=>W.barkRing(e,t),burst:e=>W.crateBurst(e),hurt:e=>j_(1,e),dir:v_},U.position),L_&&H.group.add(L_.object)}L_&&!L_.solved&&H.def.trial.skip.some(e=>K.flags.has(e))&&z_(),t||L_?.update(e,{position:U.position,low:U.behaviour.crouch||U.hiding},J>=0?[]:a_)}var V_=null,H_=null;function U_(e,t){if(H_!==H&&(V_?.object.removeFromParent(),H_=H,V_=H.def.works?new Yr(H.def.works,H.world,e=>K.flags.has(e)):null,V_)){H.group.add(V_.object);for(let e of[`kid`,`jaepup`])Rt(_0(e).file)}x0.active||V_?.settle(),V_?.update(e,U,H.enemies,t)}var W_=null,G_=null,K_=null,q_=null,J_=null,Y_=null,X_=null,Z_=null,Q_=(e,t,n)=>{let r=e.charCodeAt(e.length-1)-44032;return e+(r>=0&&r<11172&&r%28!=0?t:n)},$_=null,e1=null,t1=null,n1=null,r1=null,i1=null,a1=null,o1=null,s1=null,c1=null,l1=null,u1=null,d1=null,f1=null,p1=null,m1=null,h1=null,g1=null,_1=null,v1=null,y1=null,b1=null,x1=null,S1=null,C1=null,w1=null,T1=null,E1=null,D1=null,O1=null,k1=null,A1=null,j1=null,M1=null,N1=null,P1=null,F1=null,I1=null,L1=null,R1=null,z1=null,B1=null,V1=null,H1=null,U1=null,W1=null,G1=null,K1=null,q1=null,J1=null,Y1=null,X1=null,Z1=null,Q1=null,$1=null,e0=null,t0=null,n0=null,r0=null,i0=null,a0=null,o0=null,s0=null,c0=null,l0=null,u0=null,d0=null,f0=null,p0=new Cm(sg,V,{toast:e=>X(e),sound:B,fire:e=>q(e),flags:K.flags,timer:(e,t)=>{t===null?$.delete(e):$.set(e,{scene:H.def.id,t:Math.max(.05,t)})}}),m0=[`하나`,`둘`,`셋`,`넷`,`다섯`,`여섯`,`일곱`,`여덟`,`아홉`,`열`,`열하나`,`열둘`],h0=!1;V.add(P_.object);var g0=new Mc({player:U,jae:()=>H.npcs.find(e=>e.def.id===`jae7`&&!e.away),iso:M_,effects:W,sound:B,fade:N_,toast:e=>k0.toast(e)}),_0=e=>Gt[e]??qt[e].restored;function v0(e){let t=new $t({id:e.id,name:``,color:0xffffff,at:e.at,heading:e.heading});t.position.y=Math.max(0,H.world.topAt(e.at[0],e.at[1])),t.object.visible=!1,H.group.add(t.object);let n=_0(e.look);return Bt.load(n.file,n.height,n.opts).then(e=>{t.setCharacter(e),t.object.visible=!0}),t}var y0=!1,b0=[],x0=new Fc({player:U,npc:e=>H.npcs.find(t=>t.def.id===e),iso:M_,effects:W,sound:B,world:()=>H.world,fade:N_,el:document.getElementById(`cut`),call:e=>{if(e===`ash:gone`)return void H.npcs.find(e=>e.def.id===`ashpup`)?.setAway(!0);if(e.startsWith(`ash:`))return V_?.cue(e.slice(4));e===`bridge`&&(y0=!0,B.play(`rainbow`))},extra:e=>v0(e),drop:e=>e.object.removeFromParent(),mark:(e,t,n)=>i_.show(e,t,n),scene:()=>V,lit:x_,text:e=>mv.enabled?un(e):e}),S0=()=>g0.active||x0.active||w0,C0=[],w0=!1;function T0(){let e=C0;if(C0=[],!e.length)return;w0=!0;let t=Ug.hours,n=Wg.kind,r=[],i=()=>{for(let e of r.splice(0))e.visible=!0},a=()=>{i(),x0.roll=null,U.object.visible=!0,Ug.hours=t,Wg.set(n),Cv(`cloudfield`,[12.5,2.5],Math.PI,!1),w0=!1,N_.classList.add(`on`),setTimeout(()=>N_.classList.remove(`on`),60)},o=!1,s=()=>{i();let t=o?void 0:e.shift();if(!t)return a();N_.classList.add(`on`),Ug.hours=t.hour,Wg.set(`clear`,!0),Cv(t.scene,[...t.away],0,!1);for(let e of H.enemies)e.object.visible&&(r.push(e.object),e.object.visible=!1);U.object.visible=!1,x0.start(t.cut,s)};x0.roll=()=>{o=!0,x0.skip()},s()}var E0=!1,D0=0;function O0(e){if(E0=g0.active||w0||E0&&(ov.active||C0.length>0),qv.active)return`title`;if(E0)return`ending`;if(x0.active&&x0.music)return x0.music;let t=fa(K.flags);if(t)return t;let n=H.enemies.some(e=>e.alive&&e.state===`chase`&&e.position.distanceToSquared(U.position)<100);return D0=m.clamp(D0+(n?e:-e*.5),0,2.4),D0>(Gg.current===`tense`?.2:1.2)?`tense`:H.def.music}var k0=new jo,X=e=>k0.toast(mv.enabled?un(e):e),A0=e=>k0.showPlace(e),j0=1.5,Z=new yn,M0=new En(document.getElementById(`shop`),Z,{has:e=>K.flags.has(e),set:e=>{K.flags.add(e),zv()},clear:e=>K.flags.delete(e),sound:e=>B.play(e),eat:e=>{B.play(`heal`),e===`biscuit`?P0.fast=N0:e===`fish`?P0.magic=N0:(U.life=U.maxLife,U.magic=U.maxMagic)}}),N0=90,P0={fast:0,magic:0};function F0(e,t,n,r,i,a,o=.55){for(let s=0;s<n;s++){let c=s/n*Math.PI*2+Math.random()*.5;e.spawn(t,r+Math.cos(c)*o,i+Math.sin(c)*o,a)}}var I0=1.25;function L0(){let e=U.position,t=null;for(let n of H.npcs){if(n.away||!n.object.visible)continue;let r=Math.hypot(n.position.x-e.x,n.position.z-e.z);r<j0&&(!t||r<t.d)&&(t={event:`talk:${n.def.id}`,label:`${n.name}에게 말 걸기`,d:r})}for(let n of H.def.stalls??[]){let r=H.npcs.find(e=>e.def.id===n.owner);if(!r||r.away)continue;let i=Math.hypot(n.at[0]-e.x,n.at[1]-e.z);i<1.35&&(!t||i<t.d)&&(t={event:`talk:${n.owner}`,label:`${r.name}에서 사고팔기`,d:i})}for(let n of H.world.closedDoors()){let r=Math.hypot(n.center.x-e.x,n.center.z-e.z);r<I0&&(!t||r<t.d)&&(t={event:`door:${n.id}`,label:`문 살펴보기`,d:r})}return t}var R0=e=>{let t=Math.floor(U.position.x),n=Math.floor(U.position.z);return t>=e[0]&&t<e[2]&&n>=e[1]&&n<e[3]},z0=new Set;function B0(){let e=new Set;for(let[t,n]of Object.entries(H.def.zones))R0(n)&&e.add(`zone:${t}`);return H.def.exits.forEach((t,n)=>R0(t.area)&&e.add(`exit:${n}`)),e}function V0(){let e=B0();for(let t of e){if(z0.has(t))continue;let[e,n]=t.split(`:`);if(e===`zone`){let e=H.def.checkpoints?.[n];if(e){E_={to:H.def.id,...e};let t=`cp:${H.def.id}:${n}`;K.flags.has(t)||(K.flags.add(t),Y0(!0))}q(`enter:${n}`)}else{let e=H.def.exits[Number(n)];K.check(e.if)?e.via===`boat`?K0(e):W0(e):q(`locked:${e.to}`)}}z0=e}var H0=.35,Q=null;function U0(e){Q||(Q={phase:`out`,t:0,then:e},N_.classList.add(`on`),B.play(`travel`))}function W0(e,t=!1){U0(()=>{if(t&&(U.revive(),J=-1),Cv(e.to,e.at,e.heading),t)for(let e of H.enemies)e.reset();Y0(!0)})}var G0=new zo({stage:()=>H,player:U,fading:()=>!!Q,fadeThen:U0,enterScene:(e,t,n)=>Cv(e,t,n,!1),landed:()=>{M_.snap(U.position),Y0(!0),q(`arrive`)},check:e=>K.check(e)});function K0(e){G0.start(e)?(B.play(`splash`),G0.escorting&&q(`escort`)):W0(e)}function q0(){let e={};for(let[t,n]of Qg)e[t]=Bo(n);let t=U.position;return{rulesVersion:Br,scene:H.def.id,at:[Math.round(t.x*100)/100,Math.round(t.z*100)/100],heading:U.heading,life:U.life,magic:Math.floor(U.magic),...K.snapshot(),stages:e,time:Math.round(Ug.hours*100)/100,weather:Wg.kind,stats:{...z,ach:[...z.ach],best:{...z.best}},wallet:Z.snapshot()}}var J0=1;function Y0(e=!1){qo(J0,q0())?e||(B.play(`save`),X(`${J0}번 칸에 저장했다 (L로 불러오기)`)):X(`저장하지 못했다 — 브라우저 저장소가 막혀 있다`)}var X0=20,Z0=0,Q0=!1;function $0(){return!qv.active&&J<0&&!Q&&!G0.active&&!S0()&&!G.active}function ev(){Z0=0,$0()&&Y0(!0)}addEventListener(`pagehide`,ev),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&ev()});function tv(e){G.close(),K.restore(e),zv(),V.remove(H.group),Qg.clear();for(let[t,n]of Object.entries(e.stages))ji[t]&&Vo(e_(t),n);U.revive(),J=-1,Cv(e.scene,e.at,e.heading),U.life=Math.max(1,Math.min(U.maxLife,e.life)),U.magic=Math.min(U.maxMagic,e.magic),Ug.hours=e.time??9,Wg.set(e.weather??`clear`,!0),z={...Ns(),...e.stats??{}},Z.restore(e.wallet),M0.close(),Pv(!0),Rv(H.def)}function nv(){let e=Jo(J0,Ni,Br,ji);e?U0(()=>{tv(e),X(`불러왔다 (${$o(e.savedAt)} 저장)`)}):(B.play(`deny`),X(`저장한 기록이 없다`))}var rv=document.getElementById(`hud`),iv=localStorage.getItem(`lba-web-keys`)===`1`;function av(e){iv=e,localStorage.setItem(`lba-web-keys`,e?`1`:`0`),rv.classList.toggle(`keys-open`,e)}av(iv);var ov=new Vs(document.getElementById(`records`)),sv=0,cv=3;function lv(){H.def.outdoor&&(wv()||K.flags.add(`seen:night`),Wg.rain>.5&&K.flags.add(`seen:rain`));let e=e=>K.flags.has(e);for(let t of Ps)if(!z.ach.includes(t.id)&&t.test(z,e)){z.ach.push(t.id),B.play(`save`),Z.shells+=cv,X(`업적 달성: ${t.name} — 조가비 +${cv}`);break}}function uv(){let e=0;for(let t of Object.values(ji)){let n=t.items.filter(e=>e.id===`shell`),r=Qg.get(t.id);if(!r){e+=n.length;continue}let i=r.items.snapshot().filter(e=>e.id===`shell`);for(let t of n)i.some(e=>Math.hypot(e.at[0]-t.at[0],e.at[1]-t.at[1])<.35)&&e++}return e}var dv={t:-1,text:``};function fv(){let e=performance.now();if(e-dv.t<1e3)return dv.text;let t=Ps.length-z.ach.length,n=uv(),r;return r=!t&&!n?`다리를 건넜다 · 업적과 숨은 조가비를 모두 모았다! 들판에서 친구들과 쉬어 가자`:`다리를 건넜다 · 남은 것: ${[t?`업적 ${t}개`:``,n?`숨은 조가비 ${n}개`:``].filter(Boolean).join(` · `)} — ${n?`냄새 맡기(G)로 찾아보자`:`메뉴의 "기록 · 업적"에서 볼 수 있다`}`,dv={t:e,text:r},r}var pv=dc(document.getElementById(`menu`),{music:()=>Gg,sound:()=>B,minimap:()=>yv,tank:()=>U.mode===`tank`,toggleTank:()=>U.mode=U.mode===`tank`?`screen`:`tank`,keysShown:()=>iv,toggleKeys:()=>av(!iv),tips:()=>hv,cut:()=>x0,qualityLabel:()=>Xg===`high`?`높음`:`낮음(빠름)`,toggleQuality:()=>{Xg=Xg===`high`?`low`:`high`,localStorage.setItem(`lba-web-quality`,Xg),Zg()},save:()=>Y0(),slot:()=>J0,load:()=>nv(),openRecords:()=>ov.openRecords(z),openNotebook:()=>ov.openNotebook(K.flags,z.best),fastTargets:()=>Object.keys(cc).filter(e=>Qg.has(e)&&e!==H.def.id),canFast:()=>H.def.id!==`dream`&&!S0()&&!G0.active&&J<0&&!Q,fastTravel:e=>{let t=cc[e];W0({to:e,at:t.at,heading:t.heading})}});V.add(Wg.object),Wg.onChange=e=>{H.def.outdoor&&!qv.active&&X(e===`rain`?`비가 내리기 시작한다`:e===`fog`?`안개가 끼기 시작한다`:e===`cloudy`?`하늘이 흐려진다`:`하늘이 갠다`)};var mv=new fn(Y),hv=new bc(document.getElementById(`tip`)),gv=new wc(document.getElementById(`tip`),()=>B.play(`pickup`));V.add(gv.beacon);var _v=0,vv=new D;mv.onFirstUse=()=>{U.mode=`screen`,X(`터치 조작: 조이스틱을 민 쪽으로 걷는다`)};var yv=new fs(document.getElementById(`minimap`));function bv(){let e=[];for(let t of H.items.snapshot())In.includes(t.id)||e.push({x:t.at[0],z:t.at[1],color:`#ffffff`,size:.3});for(let t of H.npcs)t.away||e.push({x:t.position.x,z:t.position.z,color:`#7fd0ff`,size:.45});for(let[t,n]of H.world.blockPositions())e.push({x:t+.5,z:n+.5,color:`#b0a898`,size:.42});for(let t of H.enemies)t.alive&&e.push({x:t.position.x,z:t.position.z,color:`#ff4a3a`,size:.45});yv.draw(H.world,H.def.exits.map(e=>({area:e.area,locked:!K.check(e.if)})),e,{x:U.position.x,z:U.position.z,heading:U.heading})}var xv=new rs(document.getElementById(`labels`));function Sv(){xv.clear(),i_.clear();for(let e of H.npcs)xv.add({position:e.position,visible:()=>!e.away&&e.object.visible},e.name,Pi[e.def.id]?.color??`#ffffff`,1.55,`npc`);for(let e of H.enemies)xv.add({position:e.position,visible:()=>e.alive},e.def.name,`#ff8a80`,1.9,`enemy`);for(let e of H.def.exits){let[t,n,r,i]=e.area,a=(t+r)/2,o=(n+i)/2,s=H.world.topAt(a,o),c=new D(a,Number.isFinite(s)?s:0,o),l=e.label??ji[e.to]?.name??e.to,u=()=>!K.check(e.if);xv.add({position:c,locked:u,visible:()=>!e.hidden||!u()},()=>u()?`▶ ${l} (${e.lockedLabel??`잠김`})`:`▶ ${l}`,`#fff4dc`,1.1,`exit`)}}Sv();function Cv(e,t,n,r=!0){P_.finish(),V.remove(H.group),H=e_(e),V.add(H.group),Rv(H.def),U.teleport(t[0],t[1],n,H.world),w_.reset(),W.clear(),M_.snap(U.position),E_={to:e,at:t,heading:n},H.def.blocksResetUnless&&!K.check(H.def.blocksResetUnless)&&H.world.resetBlocks(),Sv(),z0=B0(),A0(H.def.name),Yi.near(e),B.setAmbient(H.def.ambient??`none`),Pv(!0),y_=x_(),y_.filter(Boolean).length,H.bridge?.snap(y_),H.fog?.snap(K.check(H.def.ashFog)),Fv.storm=+!!A_(),r&&q(`arrive`)}var wv=()=>Ho(Ug.hours),Tv=wv();function Ev(){let e=0;for(let t of Qg.values())for(let[n,r]of t.def.shellSpots??[])t.items.hasNear(n,r)||(t.items.spawn(`shell`,n,r,t.world.topAt(n,r)),t===H&&e++);e&&X(`밤사이 파도가 조가비를 ${e}개 밀어 올렸다`)}var $=new Map,Dv=new Map;function Ov(e,t){let n=Dv.get(e);!n||z.time-n.at>1||t>n.t+.3?Dv.set(e,{from:t,t,at:z.time}):Object.assign(n,{t,at:z.time})}function kv(e){let t=Ts[e];if(!t)return null;if(t.timer){let e=Dv.get(t.timer);return e&&z.time-e.at<2?Math.round((e.from-e.t)*10)/10:null}return e===`whack`&&w1?Math.round(w1.t*10)/10:e===`swim`&&S1?Math.round(S1.t*10)/10:e===`stk`?p0.get(`stack`)?.perfect??null:null}function Av(e,t){let n=z.best[e];(n===void 0||Es(e,t,n))&&(z.best[e]=t,n!==void 0&&(B.play(`pickup`),X(`새 기록! ${Cs.find(t=>t.id===e).name} — ${Ds(e,t)} (전에는 ${Ds(e,n)})`)))}var jv=document.createElement(`div`);jv.id=`timer`,document.body.appendChild(jv);function Mv(e,t){let n=-1;for(let[r,i]of $)i.scene===H.def.id?(t||(i.t-=e),Ov(r,i.t),i.t<=0?($.delete(r),q(`timeout:${r}`)):n=Math.max(n,i.t)):$.delete(r);jv.style.display=n>0?`block`:`none`,document.body.classList.toggle(`timing`,n>0),n>0&&(jv.textContent=`⏱ ${n.toFixed(1)}`)}function Nv(e){for(let t of H.npcs)t.shyT<=0||(t.shyT=Math.max(0,t.shyT-e),t.shyT!==0||t.def.when||t.def.if&&!K.check(t.def.if)||t.setAway(!1))}function Pv(e=!1){if(Uo(H.npcs,H.world,wv(),e),e)for(let e of H.npcs)e.def.if&&e.setAway(!K.check(e.def.if));for(let e of H.npcs)e.def.live&&e.def.if&&e.away&&K.check(e.def.if)?(e.setAway(!1),W.ashLift(e.position)):e.def.live&&e.def.if&&!e.away&&!K.check(e.def.if)&&(W.ashLift(e.position),e.setAway(!0));if(w0)return;let t=wv();if(t&&!Tv){for(let e of[...K.flags])e.startsWith(`daily:`)&&K.flags.delete(e);Ev()}Tv=t}var Fv=new Do(V,Jg,Yg,qg,Ug,Wg),Iv=new Oc;V.add(Iv.points);var Lv=e=>Fv.of(e),Rv=(e,t=1)=>Fv.apply(e,t);Rv(H.def),A0(H.def.name);function zv(){let e=(K.flags.has(`has:ring`)?14:10)+(K.flags.has(`has:amulet`)?2:0);U.maxMagic!==e&&(e>U.maxMagic&&(U.magic=e),U.maxMagic=e,U.magic=Math.min(U.magic,e));let t=10+(K.flags.has(`has:charm`)?2:0)+(K.flags.has(`has:necklace`)?2:0);U.maxLife!==t&&(t>U.maxLife&&(U.life=t),U.maxLife=t,U.life=Math.min(U.life,t))}var Bv=new Mo(document.getElementById(`perf`),Kg),Vv=new D,Hv=U.position.clone(),Uv=0,Wv=0,Gv=0,Kv=!1,qv=new ss(document.getElementById(`title`),fc,e=>Qo(e));qv.open(pc());function Jv(e){J0=e;let t=Jo(e,Ni,Br,ji);qv.close(),t?U0(()=>{tv(t),Hv.copy(U.position),X(`${e}번 칸에서 이어 한다 (${$o(t.savedAt)} 저장)`)}):(Y0(!0),X(`${e}번 칸에 새로 시작한다`),q(`start`))}var Yv=new Se;Yv.connect(document);function Xv(e){Yv.update(e);let t=rn.step(Math.min(Yv.getDelta(),.05));Q&&(Q.t+=t,Q.phase===`out`&&Q.t>=H0?(Q.then(),Q.phase=`in`,Q.t=0,N_.classList.remove(`on`)):Q.phase===`in`&&Q.t>=H0&&(Q=null));let n=G.active;n&&G.update(t,Y),K.update(),h0&&(h0=!1,q(`sled:done`)),J>=0&&!Q&&(J-=t,J<0&&(J=0,W0(E_,!0)));let r=qv.active;if(r&&!Q){let e=qv.update(t,Y);e!==null&&Jv(e)}let i=ov.active;M0.active?M0.update(Y):ov.active?ov.update(Y):x0.active?Y.wasPressed(`Escape`)?x0.press(!0):(Y.wasPressed(`Space`)||Y.wasPressed(`Enter`))&&x0.press(!1):Y.wasPressed(`Escape`)&&!r?pv.active?pv.close():!n&&!G.active&&!Q&&!G0.active&&J<0&&pv.open():pv.active&&pv.update(Y);let a=pv.active||ov.active||i||M0.active,o=r||a||n||G.active||!!Q||J>=0||G0.active||S0();if(Q0&&!G.active&&(Z0=Math.max(Z0,19.7)),Q0=G.active,o||(Z0+=t,Z0>=X0&&ev()),r||G.active||a||(Ug.update(t),z.time+=t,sv-=t,sv<=0&&(sv=1,lv(),js(K.flags)),Wg.update(t,M_.target,!!H.def.outdoor),Pv()),!o&&(Y.wasPressed(`PadPrev`)||Y.wasPressed(`PadNext`))){let e=(Qe.findIndex(e=>e.id===U.behaviour.id)+(Y.wasPressed(`PadNext`)?1:Qe.length-1))%Qe.length;Y.inject(Qe[e].key)}let s=o?_t:Y;s.wasPressed(`KeyC`)&&(U.mode=U.mode===`tank`?`screen`:`tank`),s.wasPressed(`Enter`)&&M_.recenter(),Y.wasPressed(`KeyM`)&&X(B.toggleMute()?`소리 끔 (M)`:`소리 켬 (M)`),Y.wasPressed(`KeyB`)&&X(Gg.toggle()?`배경 음악 켬 (B)`:`배경 음악 끔 (B)`),Y.wasPressed(`KeyV`)&&X(yv.toggle()?`미니맵 켬 (V)`:`미니맵 끔 (V)`),zv(),s.wasPressed(`KeyK`)&&Y0(),s.wasPressed(`KeyL`)&&nv(),s.wasPressed(`KeyH`)&&av(!iv),Y.wasPressed(`KeyP`)&&Bv.toggle();let c=H.world,l=L0(),u=U.behaviour.id;if(H.def.ice&&(!p1||u0!==H)){p1&&V.remove(p1.object);let e=new Fu(H.def.ice,c);e.onSlide=()=>B.play(`swing`),e.onGoal=e=>{B.play(`pickup`),q(`ice:goal`),X(`물고기 구멍에 딱 멈췄다! (${e}번 미끄러짐)`)},V.add(e.object),p1=e,u0=H}else!H.def.ice&&p1&&(V.remove(p1.object),p1=null);let d=!!p1&&!!H.def.ice&&K.check(H.def.ice.if);if(p1&&(p1.object.visible=d),H.def.beam&&(!m1||h1!==H)){m1&&V.remove(m1.object);let e=new zu(H.def.beam,c);e.onTurn=()=>B.play(`swing`),e.onLit=()=>{B.play(`pickup`),q(`beam:lit`)},V.add(e.object),m1=e,h1=H}else!H.def.beam&&m1&&(V.remove(m1.object),m1=null);if(H.def.stars&&(!g1||_1!==H)){g1&&V.remove(g1.object);let e=new Hu(H.def.stars,c);e.onLine=()=>B.play(`pickup`),e.onMiss=e=>{B.play(`hurt`),X(e===`stuck`?`이 별에서 더 그을 선이 없다 — 별빛이 흩어졌다. 처음부터!`:e===`used`?`이미 그은 선이다 — 별빛이 흩어졌다. 이 별에서 다시!`:`선이 없는 별이다 — 별빛이 흩어졌다. 이 별에서 다시!`)},e.onDone=()=>q(`stars:done`),V.add(e.object),g1=e,_1=H}else!H.def.stars&&g1&&(V.remove(g1.object),g1=null);if(g1&&H.def.stars&&(g1.object.visible=K.check(H.def.stars.if),o||g1.update(t,U.position,g1.object.visible&&K.flags.has(H.def.stars.on))),H.def.mugung){if(!v1||y1!==H){v1&&V.remove(v1.object),K.flags.has(H.def.mugung.on)&&K.flags.delete(H.def.mugung.on);let e=new Yu(H.def.mugung,c);e.onStart=()=>X(`무궁화 꽃이 피었습니다! 서쪽 출발선(흰 줄)에 서면 시작 — 술래가 돌아볼 때는 꼼짝 말기`),e.onChant=()=>X(`술래: "무궁화 꽃이 피었습니다~" — 지금 가자!`),e.onLook=()=>{B.play(`bark`),X(`술래가 돌아본다 — 멈춰!`)},e.onCaught=()=>{B.play(`hurt`);let[e,t]=H.def.mugung.start;U.teleport(e,t,Math.PI/2,c),X(`움직였다! 출발선으로 — 다시 서면 이어서`)},e.onWin=()=>q(`mug:win`),V.add(e.object),v1=e,y1=H}o||v1.update(t,H.npcs,c,K.flags.has(H.def.mugung.on),U.position)}else v1&&=(V.remove(v1.object),null);if(H.def.signal){if(!b1||x1!==H){b1&&V.remove(b1.object),K.flags.has(H.def.signal.on)&&K.flags.delete(H.def.signal.on);let e=new ed(H.def.signal,c);e.onShowDone=()=>X(`이제 따라 누르기 — 숫자 키 1 ~ 4 (${e.len}개)`),e.onRound=e=>{B.play(`pickup`),X(`맞았다! 이번엔 ${e}개 — 잘 보자`)},e.onMiss=e=>{B.play(`deny`),X(`틀렸다 — ${e+1} ${$u[e]} 차례였다. 같은 길이로 다시 보여 준다`)},e.onWin=()=>q(`sig:win`),V.add(e.object),b1=e,x1=H}let e=K.flags.has(H.def.signal.on);if(e&&b1.phase===`input`)for(let e=0;e<4;e++)s.wasPressed(`Digit${e+1}`)&&b1.press(e);o||b1.update(t,K.check(H.def.signal.if),e)}else b1&&=(V.remove(b1.object),null);let f=!!m1&&!!H.def.beam&&K.check(H.def.beam.if);m1&&(m1.object.visible=f,m1.update(t));let p=null;if(H.def.tug){if(!d0||f0!==H){d0&&V.remove(d0.object),K.flags.has(H.def.tug.on)&&K.flags.delete(H.def.tug.on);let e=new jg(H.def.tug);e.onStart=()=>X(`줄다리기! Space를 빠르게 눌러 밧줄을 끌어오자 — 빨간 리본이 내 쪽 끝에 닿으면 이긴다`),e.onWin=()=>q(`tug:win`),e.onLose=()=>q(`tug:lose`),V.add(e.object),d0=e,f0=H}p=d0.update(o?0:t,H.npcs,c,K.flags.has(H.def.tug.on))}else d0&&=(V.remove(d0.object),null);let m=p0.hold(t,o,H,U.position),h=G0.active||S0()||d&&p1.sliding||p||m?Ro:U.update(t,s,c);if(p&&(s.wasPressed(`Space`)?(d0.tug(),B.play(`step`)):Gi.hold&&!o&&d0.holding(t,s.isDown(`Space`))&&B.play(`step`),U.ride(p.at,p.heading,t)),m&&(s.wasPressed(`Space`)&&m.act(),U.ride(m.at,m.heading,t)),d&&!G0.active&&!S0()){let e=p1.update(t,U.position,c);e&&U.ride(e,p1.sliding&&Math.atan2(e.x-U.position.x,e.z-U.position.z)||U.heading,t)}if(G0.update(t),U.behaviour.id!==u&&B.play(`mode`),h.jumped&&B.play(`jump`),h.landed){B.play(`land`);let e=H.world.dustAt(U.position.x,U.position.z);e!==null&&W.dust(U.position,e,5,.9),S_(U.position.x,U.position.z,o_.land)}h.swung&&B.play(`swing`);{let e=U.forward(),n=U.mode===`tank`?s.isDown(`ArrowUp`,`KeyW`):s.isDown(`ArrowUp`,`KeyW`,`ArrowDown`,`KeyS`,`ArrowLeft`,`KeyA`,`ArrowRight`,`KeyD`),r=Math.hypot(U.position.x-Hv.x,U.position.z-Hv.z)<.02,i=Math.abs(e.x)>Math.abs(e.y),a=i?Math.sign(e.x):0,o=i?0:Math.sign(e.y),c=U.position.x+a*.6,l=U.position.z+o*.6;n&&r&&U.onGround&&!U.hiding&&Math.max(Math.abs(e.x),Math.abs(e.y))>.8&&H.world.isBlock(c,l)?(Uv+=t,Uv>.3&&(Uv=0,H.world.tryPush(c,l,a,o)&&(z.pushes++,B.play(`land`)))):Uv=0}let g=Math.hypot(U.position.x-Hv.x,U.position.z-Hv.z);if(U.onGround&&!U.behaviour.crouch&&!U.hiding&&g>.001&&S_(U.position.x,U.position.z,U.behaviour.id===`athletic`?o_.run:o_.walk),U.onGround&&!U.behaviour.crouch&&(Gv+=g,Gv>(U.behaviour.id===`athletic`?.75:.55))){Gv=0;let e=H.world.kindAt(Math.floor(U.position.x),Math.floor(U.position.z));if(B.play(U.swimming?`paddle`:!H.def.outdoor||e===`stone`||U.position.y>.2?`stepStone`:e===`sand`?`stepSand`:`step`),U.swimming)W.splash(U.position.clone().setY(Ie));else if(U.behaviour.id===`athletic`){let e=H.world.dustAt(U.position.x,U.position.z);e!==null&&W.dust(U.position,e)}}if(U.swimming&&!Kv&&(B.play(`splash`),W.splash(U.position.clone().setY(Ie))),Kv=U.swimming,Hv.copy(U.position),h.punchAt){let e=H.enemies.find(e=>e.alive&&!e.airborne&&Math.hypot(e.position.x-h.punchAt.x,e.position.z-h.punchAt.z)<.7);e?(e.hurt(K.flags.has(`has:gloves`)?3:2,U.position),e.alive&&B.play(`yelp`)):T_(h.punchAt.x,h.punchAt.z)||C_(h.punchAt.x,h.punchAt.z)}h.inspected&&X_&&Z_===H&&X_.casting?X_.hook():h.inspected&&f&&m1.turnNear(U.position)||h.inspected&&(l&&q(l.event)||X(`주변을 살펴봤지만 특별한 것은 없다`)),B_(t,o),U_(t,o);let _=J>=0||L_?.locks(U.position)?null:H.items.take(U.position);_===`heart`?(B.play(`heal`),U.life=Math.min(U.maxLife,U.life+3),X(`생명력 +3`)):_===`flask`?(B.play(`mana`),U.magic=Math.min(U.maxMagic,U.magic+5),X(`마법 +5`)):_===`shell`?(B.play(`pickup`),Z.shells++,X(`조가비 +1 (모두 ${Z.shells}개)`)):_===`tuft`?(B.play(`pickup`),Z.bag.tuft++,X(`잿빛 털뭉치를 주웠다 — 물약 가게에 팔 수 있다`)):_&&!In.includes(_)&&(B.play(`pickup`),q(`pickup:${_}`)),Q||G0.active||x0.active||V0();for(let e of H.npcs)e.talking=G.typing&&G.speaker===e.def.id,e.update(t,U.position,G.speaker===e.def.id);U.talking=G.typing&&G.speaker===`me`;let v=u_.distanceToSquared(U.position)<1e-4&&!s.isDown(`Space`,`KeyF`,`KeyR`,`KeyG`,`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`);if(u_.copy(U.position),l_=o||!v||U.behaviour.id!==`normal`?0:l_+t,l_>30&&(l_=0,U.resting||U.swimming||H.enemies.some(e=>e.alive&&e.position.distanceTo(U.position)<8)||[...K.flags].some(e=>e.endsWith(`:on`)&&e!==`les:on`)||U.gesture(`Spin`)),H.def.tow&&(I_!==H&&(F_=[].concat(H.def.tow).map(e=>{let t=new Ig(e);return t.onHome=()=>q(`tow:${e.npc}`),t}),I_=H),!a))for(let e of F_)e.update(t,H.npcs,U.position,H.world,K.flags);if(H.def.swimrace){if(!S1||C1!==H){S1&&V.remove(S1.object),K.flags.has(H.def.swimrace.on)&&K.flags.delete(H.def.swimrace.on);let e=new ud(H.def.swimrace);e.onReady=()=>X(`헤엄 시합 — 듬직 앞 물의 흰 고리(출발점)에 헤엄쳐 오면 시작`),e.onCount=e=>{B.play(`blip`),X(`${e}…`)},e.onGo=()=>{B.play(`bark`),X(`출발! 노란 고리를 차례로 — 2 운동 모드로 헤엄치면 빠르다`)},e.onRing=(e,t)=>{B.play(`pickup`),X(`고리 ${e} / ${t-1} — 다음은 ${e===t-1?`결승(끝)`:`고리 ${e+1}`}`)},e.onLose=()=>{B.play(`deny`),X(`퐁당이 먼저 들어왔다! 출발점(흰 고리)으로 돌아오면 다시`)},e.onWin=()=>q(`swim:win`),V.add(e.object),S1=e,C1=H}o||S1.update(t,H.npcs,c,K.flags.has(H.def.swimrace.on),U.position,U.swimming)}else S1&&=(V.remove(S1.object),null);if(H.def.whack){if(!w1||T1!==H){w1&&V.remove(w1.object),K.flags.has(H.def.whack.on)&&K.flags.delete(H.def.whack.on);let e=new gd(H.def.whack,c);e.onReady=()=>X(`두더지 잡기 — 구멍 여섯 개 둘레 풀밭에 들어서면 시작`),e.onCount=e=>{B.play(`blip`),X(`${e}…`)},e.onGo=()=>{B.play(`bark`),X(`시작! 고개를 내민 아기 두더지에게 달려가 닿기 — ${H.def.whack.time}초 안에 ${H.def.whack.goal}마리`)},e.onHit=e=>{B.play(`pickup`),X(`잡았다! ${e} / ${H.def.whack.goal}`)},e.onFail=e=>{B.play(`deny`),X(`시간 끝 — ${e}마리. 풀밭에 서 있으면 다시 센다`)},e.onWin=()=>q(`whack:win`),V.add(e.object),w1=e,T1=H}o||w1.update(t,H.npcs,c,K.flags.has(H.def.whack.on),U.position)}else w1&&=(V.remove(w1.object),null);if(H.def.spoon){if(!E1||D1!==H){E1&&V.remove(E1.object),K.flags.has(H.def.spoon.on)&&K.flags.delete(H.def.spoon.on);let e=new Cd(H.def.spoon,c);e.onPick=()=>{B.play(`blip`),X(e.done===0&&e.drops===0?`달걀을 숟가락에 얹었다 — 북동쪽 바구니로! ${e.time}초 시작`:`달걀을 숟가락에 얹었다 — 살살 바구니로`)},e.onWarn=()=>X(`흔들흔들! 천천히 — 멈춰 서면 가라앉는다`),e.onDrop=()=>{B.play(`deny`),X(`달걀이 떨어졌다! 다행히 짚 위라 안 깨졌다 — 둥지에서 다시`)},e.onDeliver=(e,t)=>{B.play(`pickup`),X(`바구니에 쏙 — ${e} / ${t}`)},e.onFail=e=>{B.play(`deny`),X(`시간 끝 — ${e}개. 달걀은 모두 둥지로 — 다시 얹으면 새로 잰다`)},e.onWin=()=>q(`spoon:win`),V.add(e.object),E1=e,D1=H}o||E1.update(t,c,K.flags.has(H.def.spoon.on),U.position,U.heading,U.onGround)}else E1&&=(V.remove(E1.object),null);if(H.def.bubble){if(!O1||k1!==H){O1&&V.remove(O1.object),K.flags.has(H.def.bubble.on)&&K.flags.delete(H.def.bubble.on);let e=new Nd(H.def.bubble,c);e.onBlow=()=>{B.play(`blip`),X(`깜냥: "후우—" 비눗방울이 떴다! 그림자 위에 서면 머리로 톡`)},e.onBump=e=>{B.play(`jump`),e<H.def.bubble.goal&&X(`톡! ${e} / ${H.def.bubble.goal}`)},e.onPop=e=>{B.play(`splash`),X(`퐁 — 바닥에 닿아 터졌다(${e}번). 깜냥이 새로 분다`)},e.onWin=()=>q(`bub:win`),V.add(e.object),O1=e,k1=H}o||O1.update(t,K.flags.has(H.def.bubble.on),U.position)}else O1&&=(V.remove(O1.object),null);if(H.def.stroll){if(!A1||j1!==H){A1&&V.remove(A1.object),K.flags.has(H.def.stroll.on)&&K.flags.delete(H.def.stroll.on);let e=new Ud(H.def.stroll);e.onReady=()=>X(`범의 눈길 산책 — 범 곁에 서면 걷기 시작`),e.onGo=()=>{B.play(`blip`),X(`범이 걷는다 — 눈 위에 남는 발자국을 밟으며 따라가기(${H.def.stroll.goal}개)`)},e.onStep=e=>{B.play(`step`),e%5==0&&e<H.def.stroll.goal&&X(`발자국 ${e} / ${H.def.stroll.goal}`)},e.onWarn=()=>X(`범이 멀어진다! 어서 따라가자`),e.onLose=(e,t)=>{B.play(`deny`),X(e===`far`?`범을 놓쳤다(발자국 ${t}개) — 범이 고개로 돌아간다. 곁에 서면 다시`:`발자국 ${t}개 — 조금 모자라다. 범이 고개로 돌아간다. 곁에 서면 다시`)},e.onWin=()=>q(`walk:win`),V.add(e.object),A1=e,j1=H}o||A1.update(t,H.npcs,c,K.flags.has(H.def.stroll.on),U.position)}else A1&&=(V.remove(A1.object),null);if(H.def.dune){if(!M1||N1!==H){M1&&V.remove(M1.object),K.flags.has(H.def.dune.on)&&K.flags.delete(H.def.dune.on);let e=new Zd(H.def.dune,c),t=[`차가워…`,`미지근해`,`따뜻해!`,`뜨거워! 여기서 가만히`];e.onStart=()=>X(`모래 보물찾기 — 발밑 고리가 빨개지는 곳에 1초 가만히 서 있으면 판다(보물 ${H.def.dune.count}개)`),e.onHeat=e=>{e>=2&&B.play(`blip`),X(`모래: "${t[e]}"`)},e.onFind=(e,t)=>{B.play(`pickup`),X(`찾았다! 보물 ${e} / ${t}`)},e.onMiss=e=>{B.play(`stepSand`),X(`아무것도 없다 — 헛파기 ${e}번 남음`)},e.onFail=e=>{B.play(`deny`),X(`헛파기가 너무 많았다(보물 ${e}개) — 모래가 보물을 새로 묻었다`)},e.onWin=()=>q(`dune:win`),V.add(e.object),M1=e,N1=H}o||M1.update(t,c,H.npcs,K.flags.has(H.def.dune.on),U.position)}else M1&&=(V.remove(M1.object),null);if(H.def.firefly){if(!P1||F1!==H){P1&&V.remove(P1.object),K.flags.has(H.def.firefly.on)&&K.flags.delete(H.def.firefly.on);let e=new of(H.def.firefly,c),t=-99;e.onReady=()=>X(`반딧불이 잡기 — 남쪽 빈터에 들어서면 시작`),e.onGo=()=>{B.play(`blip`),X(`시작! 몸을 낮추고(4 은밀 모드) 살금살금 — ${H.def.firefly.time}초 안에 ${H.def.firefly.goal}마리`)},e.onSpook=()=>{let e=performance.now();e-t<2500||(t=e,X(`반딧불이가 놀라 달아났다 — 몸을 낮추면(4) 놀라지 않는다`))},e.onCatch=e=>{B.play(`pickup`),X(`잡았다! 반딧불이 ${e} / ${H.def.firefly.goal} — 도담에게 날아간다`)},e.onFail=e=>{B.play(`deny`),X(`시간 끝 — ${e}마리. 반딧불이를 날려 보냈다. 빈터에 있으면 다시 센다`)},e.onWin=()=>q(`ffly:win`),V.add(e.object),P1=e,F1=H}o||P1.update(t,c,H.npcs,K.flags.has(H.def.firefly.on),U.position,U.behaviour.crouch||U.hiding),P1.phase===`play`?$.set(`ffly`,{scene:H.def.id,t:Math.max(.05,H.def.firefly.time-P1.t)}):$.delete(`ffly`)}else P1&&=(V.remove(P1.object),null);if(H.def.paint){if(!I1||L1!==H){I1&&V.remove(I1.object),K.flags.has(H.def.paint.on)&&K.flags.delete(H.def.paint.on);let e=new ff(H.def.paint,c);e.onReady=()=>X(`구름 땅따먹기 — 서쪽 아래 들판에 들어서면 시작`),e.onCount=e=>{B.play(`blip`),X(`${e}…`)},e.onGo=()=>{B.play(`bark`),X(`시작! 밟는 칸이 금빛이 된다 — ${H.def.paint.time}초 뒤 몽실보다 많으면 이긴다`)},e.onLeft=(e,t,n)=>X(`남은 ${e}초 — 보리 ${t}칸 · 몽실 ${n}칸`),e.onLose=(e,t)=>{B.play(`deny`),X(`끝 — 보리 ${e}칸 · 몽실 ${t}칸. 몽실이 이겼다! 들판에 있으면 다시 센다`)},e.onWin=(e,t)=>{X(`끝 — 보리 ${e}칸 · 몽실 ${t}칸!`),q(`land:win`)},V.add(e.object),I1=e,L1=H}o||I1.update(t,H.npcs,c,K.flags.has(H.def.paint.on),U.position),I1.phase===`play`?$.set(`land`,{scene:H.def.id,t:Math.max(.05,H.def.paint.time-I1.t)}):$.delete(`land`)}else I1&&=(V.remove(I1.object),null);if(H.def.bowl){if(!R1||z1!==H){R1&&V.remove(R1.object),K.flags.has(H.def.bowl.on)&&K.flags.delete(H.def.bowl.on);let e=new bf(H.def.bowl,c),t=H.def.bowl.racks;e.onStart=()=>X(`찌 볼링 — 빨간 줄에 서서 핀 쪽을 보고 F. 3 공격 모드 공이 낮고 빠르다(${t}판 · 판마다 공 둘)`),e.onFoul=()=>{B.play(`deny`),X(`빨간 줄 위에서 던져야 센다`)},e.onRoll=(e,t,n)=>{B.play(e>0?`pickup`:`deny`),X(t&&e===6?`스트라이크! 한 번에 여섯 — 모두 ${n}개`:t?`스페어! 다 쓰러뜨렸다 — 모두 ${n}개`:`${e}개 쓰러뜨렸다 — 모두 ${n}개`)},e.onRack=e=>X(`살금이 찌를 다시 세웠다 — ${e+1}판째`),e.onLose=e=>{B.play(`deny`),X(`${t}판 끝 — 모두 ${e}개. ${H.def.bowl.goal}개에 모자라다. 처음 판부터 다시`)},e.onWin=e=>{X(`${t}판 끝 — 모두 ${e}개!`),q(`bowl:win`)},V.add(e.object),R1=e,z1=H}o||R1.update(t,K.flags.has(H.def.bowl.on),w_.ready)}else R1&&=(V.remove(R1.object),null);if(H.def.sprout){if(!B1||V1!==H){B1&&V.remove(B1.object),K.flags.has(H.def.sprout.on)&&K.flags.delete(H.def.sprout.on);let e=new kf(H.def.sprout,c),t=H.def.sprout.cap,n=-99;e.onReady=()=>X(`새싹 물 주기 — 연못 북쪽 가 파란 고리에 서면 물뿌리개가 차고 시작`),e.onGo=()=>{B.play(`splash`),X(`물뿌리개 가득(${t}번)! 고개 숙인 새싹 곁에 서면 물을 준다 — ${H.def.sprout.time}초 동안 하나도 시들지 않게`)},e.onFill=()=>{B.play(`splash`),X(`물뿌리개를 다시 채웠다(${t}번)`)},e.onPour=e=>{B.play(`pickup`),X(e>0?`촤르르 — 물뿌리개 ${e}번 남음`:`촤르르 — 물뿌리개가 비었다. 연못가로!`)},e.onEmpty=()=>{let e=performance.now();e-n<2500||(n=e,B.play(`deny`),X(`물뿌리개가 비었다 — 연못가 파란 고리에서 채우자`))},e.onWilt=()=>{B.play(`deny`),X(`새싹 하나가 시들었다… 연못가에서 다시 시작하자`)},e.onWin=()=>q(`sprout:win`),V.add(e.object),B1=e,V1=H}o||B1.update(t,K.flags.has(H.def.sprout.on),U.position),B1.phase===`play`?$.set(`sprout`,{scene:H.def.id,t:Math.max(.05,H.def.sprout.time-B1.t)}):$.delete(`sprout`)}else B1&&=(V.remove(B1.object),null);if(H.def.cups){if(!H1||U1!==H){H1&&V.remove(H1.object),K.flags.has(H.def.cups.on)&&K.flags.delete(H.def.cups.on);let e=new If(H.def.cups,c),t=H.def.cups.swaps.length;e.onWait=()=>X(`조개 숨기기 — 오두막 남쪽 모래 자국의 조개 셋 곁으로 가면 시작`),e.onShow=(e,n)=>{n===`wrong`?(B.play(`deny`),X(`아깝다… 진주는 다른 조개에 있었어. 첫 판부터 다시 — 진주는 이 조개에!`)):n===`right`?(B.play(`pickup`),X(`맞혔다! ${e}/${t} — ${e+1}판은 더 많이, 더 빨리 섞는다. 진주는 이 조개에!`)):X(`1판(모두 ${t}판) — 진주는 이 조개에! 눈을 떼지 마`)},e.onPick=()=>X(`어느 조개일까? 진주가 든 조개 위에 잠깐 서 봐`),e.onWin=()=>q(`cups:win`),V.add(e.object),H1=e,U1=H}o||H1.update(t,K.flags.has(H.def.cups.on),U.position)}else H1&&=(V.remove(H1.object),null);if(H.def.hose){if(!W1||G1!==H){W1&&V.remove(W1.object),K.flags.has(H.def.hose.on)&&K.flags.delete(H.def.hose.on);let e=new Wf(H.def.hose,c),t=H.def.hose.wet,n=-99;e.onReady=()=>X(`물줄기 피하기 훈련 — 흰 선 안 마당에 들어서면 시작`),e.onGo=()=>{B.play(`blip`),X(`훈련 시작! 파란 고리가 좁아지면 물줄기가 떨어진다 — ${H.def.hose.time}초 버티기(${t}번 젖으면 다시)`)},e.onShoot=()=>B.play(`throw`),e.onHit=e=>{B.play(`splash`),X(`흠뻑! ${e} / ${t} — 고리를 보고 비켜서자`)},e.onDodge=()=>{let e=performance.now();e-n<3e3||(n=e,B.play(`blip`))},e.onLose=()=>{B.play(`deny`),X(`${t}번 젖었다… 흰 선 밖으로 나갔다가 다시 들어오면 처음부터`)},e.onWin=()=>q(`hose:win`),V.add(e.object),W1=e,G1=H}o||W1.update(t,H.npcs,K.flags.has(H.def.hose.on),U.position),W1.phase===`play`?$.set(`hose`,{scene:H.def.id,t:Math.max(.05,H.def.hose.time-W1.t)}):$.delete(`hose`)}else W1&&=(V.remove(W1.object),null);if(H.def.seats){if(!K1||q1!==H){K1&&V.remove(K1.object),K.flags.has(H.def.seats.on)&&K.flags.delete(H.def.seats.on);let e=new ep(H.def.seats,c),t=e=>H.npcs.find(t=>t.def.id===e)?.def.name??e;e.onReady=()=>X(`천둥 방석 뺏기 — 동쪽 들판 구름 방석 둘레(친구들이 도는 원 곁)로 가면 시작`),e.onRound=(e,t)=>{B.play(`blip`),X(`${e+1}판 — 방석 ${t}개에 친구 ${t}명과 보리. 천둥을 기다려!(그 전엔 방석 둘레에 들어가지 않기)`)},e.onFoul=()=>{B.play(`deny`),X(`반칙! 천둥 전에는 방석에 다가가면 안 돼 — 원 밖으로 나갔다가 다시`)},e.onThunder=()=>{B.play(`roar`),X(`우르릉 쾅! 빈 방석으로!`)},e.onSit=()=>{B.play(`pickup`),X(`앉았다!`)},e.onOut=(e,n)=>{B.play(`blip`),X(n>0?`못 앉은 ${t(e)} — 구경 자리로. 방석 하나를 치우고 다음 판(친구 ${n}명)`:`못 앉은 ${t(e)} — 끝까지 남았다!`)},e.onLose=()=>{B.play(`deny`),X(`방석을 놓쳤다… 모두 다시 모여 첫 판부터`)},e.onWin=()=>q(`seat:win`),V.add(e.object),K1=e,q1=H}o||K1.update(t,H.npcs,K.flags.has(H.def.seats.on),U.position)}else K1&&=(V.remove(K1.object),null);if(H.def.tail){if(!J1||Y1!==H){J1&&V.remove(J1.object),K.flags.has(H.def.tail.on)&&K.flags.delete(H.def.tail.on);let e=new lp(H.def.tail,c),t=H.def.tail.turns.length;e.onReady=()=>X(`등 뒤 리본 잡기 — 서쪽 길 남쪽 마당의 초롱 곁으로 가면 시작`),e.onGo=()=>{B.play(`blip`),X(`시작! 초롱은 늘 보리 쪽으로 돌아선다 — 빙 돌아 등 뒤 리본을 잡자(${H.def.tail.time}초에 ${t}번)`)},e.onGrab=e=>{B.play(`pickup`),X(`리본을 잡았다! ${e} / ${t} — 초롱이 더 빨리 돌아선다`)},e.onLose=()=>{B.play(`deny`),X(`시간이 다 됐다… 초롱에게서 조금 물러났다가 다시 다가가면 처음부터`)},e.onWin=()=>q(`tail:win`),V.add(e.object),J1=e,Y1=H}o||J1.update(t,H.npcs,K.flags.has(H.def.tail.on),U.position),J1.phase===`play`?$.set(`tail`,{scene:H.def.id,t:Math.max(.05,H.def.tail.time-J1.t)}):$.delete(`tail`)}else J1&&=(V.remove(J1.object),null);if(H.def.freeze){if(!X1||Z1!==H){X1&&V.remove(X1.object),K.flags.has(H.def.freeze.on)&&K.flags.delete(H.def.freeze.on);let e=new Sp(H.def.freeze,c),t=e=>H.npcs.find(t=>t.def.id===e)?.def.name??e;e.onReady=()=>X(`얼음땡 — 남쪽 빈터에 들어서면 콩알이 셋을 세고 쫓기 시작`),e.onCount=()=>{B.play(`blip`),X(`콩알이 눈을 가리고 센다 — 하나, 둘, 셋!`)},e.onGo=()=>{B.play(`bark`),X(`얼음땡 시작! 얼어붙은 친구에게 닿으면 "땡" — ${H.def.freeze.time}초 동안 둘 다 얼지 않게`)},e.onFreeze=e=>{B.play(`alert`),X(`${t(e)} 얼음! 어서 가서 닿아 "땡" 해 주자`)},e.onThaw=e=>{B.play(`pickup`),X(`땡! ${t(e)} — 다시 달린다`)},e.onLose=()=>{B.play(`deny`),X(`둘 다 얼어붙었다… 빈터 밖으로 나갔다가 다시 들어오면 처음부터`)},e.onWin=()=>q(`frz:win`),V.add(e.object),X1=e,Z1=H}o||X1.update(t,H.npcs,K.flags.has(H.def.freeze.on),U.position),X1.phase===`play`?$.set(`freeze`,{scene:H.def.id,t:Math.max(.05,H.def.freeze.time-X1.t)}):$.delete(`freeze`)}else X1&&=(V.remove(X1.object),null);if(H.def.parade){if(!Q1||$1!==H){Q1&&V.remove(Q1.object),K.flags.has(H.def.parade.on)&&K.flags.delete(H.def.parade.on);let e=new jp(H.def.parade,c),t=H.def.parade.gates.length,n=-99;e.onGather=()=>X(`펭귄 산책 — 오두막 문 앞에 모인 아기 펭귄들 곁에 서면 출발`),e.onGo=()=>{B.play(`blip`),X(`출발! 깃발 문 ${t}개를 차례로 지나 다시 오두막 문 앞으로 — 뛰면 펭귄들이 놓친다(${H.def.parade.time}초)`)},e.onLost=()=>{let e=performance.now();e-n<2e3||(n=e,B.play(`deny`),X(`아기 펭귄이 뒤처져 주저앉았다! 돌아가서 곁에 서 주자`))},e.onFound=()=>{B.play(`pickup`),X(`다시 줄에 섰다`)},e.onGate=(e,t)=>{B.play(`blip`),X(e<t?`깃발 문 ${e} / ${t} — 노란 고리가 다음 문`:`깃발 문 ${e} / ${t} — 이제 오두막 문 앞으로!`)},e.onWait=()=>X(`아직 줄에 안 선 펭귄이 있다 — 데리고 다시 지나가자`),e.onLose=()=>{B.play(`deny`),X(`시간이 다 됐다… 펭귄들이 문 앞으로 돌아갔다. 물러났다 다시 오면 처음부터`)},e.onWin=()=>q(`pwalk:win`),V.add(e.object),Q1=e,$1=H}o||Q1.update(t,H.npcs,K.flags.has(H.def.parade.on),U.position),Q1.phase===`lead`?$.set(`pwalk`,{scene:H.def.id,t:Math.max(.05,H.def.parade.time-Q1.t)}):$.delete(`pwalk`)}else Q1&&=(V.remove(Q1.object),null);if(H.def.says){if(!e0||t0!==H){e0&&V.remove(e0.object),K.flags.has(H.def.says.on)&&K.flags.delete(H.def.says.on);let e=new Bp(H.def.says,c),t=H.def.says.goal,n=H.def.says.misses,r={jump:`뛰어!(2 운동 · Space)`,hide:`엎드려!(4 은밀 · Space 꾹)`,spin:`제자리에서 빙글 돌아!`,step:`한 걸음 걸어!`};e.onReady=()=>X(`핍이 말하길 — 핍 앞 노란 발판에 서면 시작`),e.onCall=(e,t)=>{B.play(`blip`),X(t?`핍이 말하길 — ${r[e]}`:`${r[e]}`)},e.onRight=(e,n)=>{B.play(`pickup`),X(`${n?`잘했어!`:`안 속았다!`} ${e} / ${t} — 발판으로 돌아오자`)},e.onWrong=(e,t)=>{B.play(`deny`),X(`${t===`fooled`?`핍이 말하길 안 했지롱!`:t===`other`?`그 몸짓이 아니야!`:`너무 늦었어!`} 실수 ${e} / ${n}`)},e.onLose=()=>{B.play(`deny`),X(`실수 ${n}번… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>q(`says:win`),V.add(e.object),e0=e,t0=H}o||e0.update(t,H.npcs,K.flags.has(H.def.says.on),{position:U.position,heading:U.heading,onGround:U.onGround,hiding:U.hiding})}else e0&&=(V.remove(e0.object),null);if(H.def.hop){if(!n0||r0!==H){n0&&V.remove(n0.object),K.flags.has(H.def.hop.on)&&K.flags.delete(H.def.hop.on);let e=new Kp(H.def.hop,c),t=H.def.hop.stones.length,n=H.def.hop.misses,r={stone:`조약돌 칸을 밟았다!`,skip:`칸을 빼먹었다!`,out:`금 밖으로 나갔다!`,walk:`걸어서 칸을 넘었다 — 뛰어야지!`};e.onReady=()=>X(`외발 사방치기 — 서쪽 놀이판 출발선(흰 줄)에 서면 시작`),e.onToss=(e,t)=>{B.play(`blip`),X(`${e+1}판 — ${t}번 칸에 조약돌! 건너뛰어 하늘까지(2 운동 · Space)`)},e.onHop=()=>B.play(`step`),e.onFoul=(e,t)=>{B.play(`deny`),X(`${r[t]} 반칙 ${e} / ${n} — 출발선으로 돌아가 그 판을 다시`)},e.onClear=e=>{B.play(`pickup`),X(`하늘에 닿았다! ${e} / ${t}판 — 출발선으로 걸어 돌아오자`)},e.onLose=()=>{B.play(`deny`),X(`반칙 ${n}번… 출발선에서 물러났다가 다시 서면 첫 판부터`)},e.onWin=()=>q(`hop:win`),V.add(e.object),n0=e,r0=H}o||n0.update(t,H.npcs,K.flags.has(H.def.hop.on),{position:U.position,onGround:U.onGround})}else n0&&=(V.remove(n0.object),null);if(H.def.blind){if(!i0||a0!==H){i0&&V.remove(i0.object);let e=new nm(H.def.blind,c),t=H.def.blind.spawns.length,n=-9;e.onStart=()=>{B.play(`blip`),X(`눈가리개! "찍!" 소리(노란 물결)를 따라가 태엽 생쥐 ${t}마리를 ${H.def.blind.time}초 안에 — 달리면 발소리에 달아난다`)},e.onSqueak=()=>B.play(`blip`),e.onFlee=()=>{performance.now()/1e3-n<2||(n=performance.now()/1e3,X(`쿵쿵 발소리에 생쥐가 달아났다! 살금살금 걷자`))},e.onCatch=e=>{B.play(`pickup`),X(`잡았다! ${e} / ${t}`)},e.onLose=()=>{B.play(`deny`),X(`시간이 다 됐다… 눈가리개를 벗었다. 발판에서 물러났다가 다시 서면 새 판`)},e.onWin=()=>q(`mice:win`),V.add(e.object),i0=e,a0=H}o||i0.update(t,K.flags.has(H.def.blind.on),U.position),i0.phase===`play`?$.set(`mice`,{scene:H.def.id,t:Math.max(.05,H.def.blind.time-i0.t)}):$.delete(`mice`)}else i0&&(V.remove(i0.object),i0=null,$.delete(`mice`));if(H.def.gust){if(!o0||s0!==H){o0&&V.remove(o0.object),K.flags.has(H.def.gust.on)&&K.flags.delete(H.def.gust.on);let e=new dm(H.def.gust,c),t=H.def.gust.times,n=H.def.gust.falls,r={wind:`돌풍에 날려 떨어졌다!`,side:`통나무에서 발을 헛디뎠다!`};e.onReady=()=>X(`바람 통나무 — 동쪽 끝 노란 발판에 서면 시작`),e.onStart=()=>{B.play(`blip`),X(`통나무를 ${t}번 건너자(서쪽 깃발 → 다시 동쪽 → 서쪽) — "휘이잉" 하면 4 은밀 모드로 Space를 꾹 눌러 엎드리기(${H.def.gust.time}초)`)},e.onTell=()=>{B.play(`alert`),X(`휘이잉 — 바람이 온다! 엎드려!`)},e.onCross=e=>{B.play(`pickup`),X(`건넜다! ${e} / ${t} — 이제 ${e%2==0?`서쪽 깃발`:`동쪽 끝`}으로`)},e.onFall=(t,i)=>{B.play(`splash`);let[a,o]=e.startEnd();U.teleport(a,o,U.heading,c),X(`${r[i]} ${t} / ${n} — 그 끝에서 다시`)},e.onLose=e=>{B.play(`deny`),X(e===`time`?`시간이 다 됐다… 동쪽 발판에서 물러났다가 다시 서면 처음부터`:`${n}번 떨어졌다… 동쪽 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>q(`log:win`),V.add(e.object),o0=e,s0=H}o||o0.update(t,H.npcs,K.flags.has(H.def.gust.on),{position:U.position,hiding:U.hiding}),o0.phase===`play`||o0.phase===`rest`?$.set(`log`,{scene:H.def.id,t:Math.max(.05,H.def.gust.time-o0.t)}):$.delete(`log`)}else o0&&(V.remove(o0.object),o0=null,$.delete(`log`));if(H.def.flowers){if(!c0||l0!==H){c0&&V.remove(c0.object),K.flags.has(H.def.flowers.on)&&K.flags.delete(H.def.flowers.on);let e=new xm(H.def.flowers,c),t=H.def.flowers.goal,n={red:`빨간`,yellow:`노란`,blue:`파란`},r=e=>H.npcs.find(t=>t.def.id===e)?.name??e;e.onStart=()=>{B.play(`blip`),X(`꽃 배달 시작! 머리 위 꽃 빛깔을 보고 화분에서 같은 꽃을 물어다 주자 — ${t}송이, ${H.def.flowers.time}초`)},e.onPick=e=>{B.play(`step`),X(`${n[e]} 꽃을 물었다`)},e.onOrder=(e,t)=>X(`${r(e)}: ${n[t]} 꽃 주세요!`),e.onDeliver=(e,n)=>{B.play(`pickup`),X(`${r(n)}에게 배달! ${e} / ${t}`)},e.onWrong=e=>{B.play(`deny`),X(`이 꽃이 아니야 — ${n[e]} 꽃을 원해`)},e.onLose=()=>{B.play(`deny`),X(`시간이 다 됐다… 발판에서 물러났다가 다시 서면 처음부터`)},e.onWin=()=>q(`flw:win`),V.add(e.object),c0=e,l0=H}o||c0.update(t,H.npcs,K.flags.has(H.def.flowers.on),U.position),c0.phase===`play`?$.set(`flw`,{scene:H.def.id,t:Math.max(.05,H.def.flowers.time-c0.t)}):$.delete(`flw`)}else c0&&(V.remove(c0.object),c0=null,$.delete(`flw`));if(p0.update(t,o,H,U.position),H.def.herd&&(W_&&G_===H||(W_=new sl(H.def.herd.pen,H.def.herd.sheep),W_.onAllIn=()=>q(`herd:done`),G_=H),a||W_.update(t,H.npcs,U.position,H.world,K.flags.has(`sheep:done`)&&!K.flags.has(`trial:on`))),H.def.seek){if(!$_||e1!==H){let e=new Bl(H.def.seek),t=Pi[H.def.seek.npc]?.name??`술래`;e.onCount=n=>X(n===e.def.count?`${Q_(t,`이`,`가`)} 눈을 가리고 센다 — 4 은밀 모드로 숨자(Space를 누르는 동안 웅크려 숨기)`:`…${n}`),e.onStart=()=>X(`"다 숨었니? 찾는다!"`),e.onFound=()=>q(`found:${H.def.seek.npc}`),e.onOut=()=>q(`seek:out`),$_=e,e1=H}o||$_.update(t,H.npcs,U.position,U.hiding,U.behaviour.crouch,H.world,K.flags.has(H.def.seek.on))}if(H.def.kite){if(!t1||n1!==H){t1&&V.remove(t1.object),K.flags.has(H.def.kite.on)&&!$.has(`kite`)&&K.flags.delete(H.def.kite.on);let e=new Zl(H.def.kite);e.onWind=e=>X(`바람이 ${e}쪽에서 분다 — ${e}쪽을 향해 달리자(2 운동 모드)`),e.onLow=()=>X(`연이 내려온다! 바람을 안고 달려!`),e.onFall=()=>{B.play(`land`),q(`kite:fall`)},V.add(e.object),t1=e,n1=H}o||t1.update(t,K.flags.has(H.def.kite.on),U.position)}else t1&&=(V.remove(t1.object),null);if(H.def.fight){if(!r1||i1!==H){r1&&V.remove(r1.object),K.flags.has(H.def.fight.on)&&K.flags.delete(H.def.fight.on);let e=new au(H.def.fight),t=Pi[e.def.npc]?.name??`상대`;e.onWait=()=>X(`${Q_(t,`이`,`가`)} 비탈 위에서 기다린다 — 눈 선(나무 줄) 아래로 내려가면 시작`),e.onStart=()=>X(`눈싸움 시작! F로 공을 던져 ${Q_(t,`을`,`를`)} ${e.def.goal}번 맞히자 — 날아오는 눈덩이는 움직이거나 나무 뒤로 피하기`),e.onScore=t=>{B.play(`pickup`),X(`맞혔다! ${t}/${e.def.goal}`)},e.onHit=(t,n)=>{B.play(`land`),W.snowPuff(n),X(`눈덩이에 맞았다! ${t}/${e.def.lives}`)},e.onSplat=e=>W.snowPuff(e),e.onWin=()=>q(`fight:win`),e.onLose=()=>q(`fight:lose`),e.onOut=()=>q(`fight:out`),V.add(e.object),r1=e,i1=H}o||r1.update(t,H.npcs,U.position,H.world,K.flags.has(H.def.fight.on))}else r1&&=(V.remove(r1.object),null);if(H.def.catch){if(!a1||o1!==H){a1&&V.remove(a1.object),K.flags.has(H.def.catch.on)&&K.flags.delete(H.def.catch.on);let e=new du(H.def.catch);e.onCatch=(t,n)=>{B.play(`pickup`),X(`받았다! ${t}/${e.def.goal} · 남은 열매 ${n}`)},e.onMiss=(e,t)=>{B.play(`land`),W.crateBurst(e),X(`모래에 떨어졌다 · 남은 열매 ${t}`)},e.onWin=()=>q(`date:win`),e.onLose=()=>q(`date:lose`),V.add(e.object),a1=e,o1=H}o||a1.update(t,K.flags.has(H.def.catch.on),U.position,H.world,H.npcs.filter(e=>!e.away).map(e=>e.position))}else a1&&=(V.remove(a1.object),null);if(H.def.rope){if(!s1||c1!==H){s1&&V.remove(s1.object),K.flags.has(H.def.rope.on)&&K.flags.delete(H.def.rope.on);let e=new bu(H.def.rope);e.onJump=e=>{B.play(`land`),X(`${m0[e-1]??e}!`)},e.onWin=()=>q(`rope:win`),e.onTrip=()=>q(`rope:trip`),e.onOut=()=>q(`rope:out`),V.add(e.object),s1=e,c1=H}o||s1.update(t,H.npcs,U.position,H.world,K.flags.has(H.def.rope.on))}else s1&&=(V.remove(s1.object),null);if(H.def.pairs){if(!l1||u1!==H){l1&&V.remove(l1.object),K.flags.has(H.def.pairs.on)&&K.flags.delete(H.def.pairs.on);let e=new Tu(H.def.pairs);e.onFlip=e=>{B.play(`step`),X(`${e} 책`)},e.onMatch=(e,t)=>{B.play(`pickup`),X(`짝을 찾았다! ${e}/${t}`)},e.onMiss=e=>{B.play(`deny`),X(`짝이 아니다 · 남은 기회 ${e}`)},e.onWin=()=>q(`pairs:win`),e.onLose=()=>q(`pairs:lose`),V.add(e.object),l1=e,u1=H}o||l1.update(t,K.flags.has(H.def.pairs.on),U.position)}else l1&&=(V.remove(l1.object),null);if(H.def.soccer){if(!d1||f1!==H){d1&&V.remove(d1.object),K.flags.has(H.def.soccer.on)&&!$.has(`soccer`)&&K.flags.delete(H.def.soccer.on);let e=new Nu(H.def.soccer),t=Pi[e.def.npc]?.name??`골키퍼`;e.onKick=()=>B.play(`swing`),e.onGoal=t=>{B.play(`pickup`),X(`골! ${t}/${e.def.goal}`)},e.onSave=()=>X(`${Q_(t,`이`,`가`)} 막았다!`),e.onWin=()=>q(`soccer:win`),V.add(e.object),d1=e,f1=H}o||d1.update(t,H.npcs,U.position,H.world,K.flags.has(H.def.soccer.on))}else d1&&=(V.remove(d1.object),null);if(H.def.fish){if(!X_||Z_!==H){X_&&V.remove(X_.object);let e=new Ml(H.def.fish);e.onBite=()=>{B.play(`land`),X(`찌가 쑥! 지금 Space!`)},e.onCatch=(t,n)=>{B.play(`pickup`),W.splash(e.object.position.clone()),X(`잡았다! 물고기 ${t}/${e.def.goal} · 미끼 ${n}`)},e.onMiss=(e,t)=>X(`${e?`너무 일찍 챘다`:`놓쳤다 — 입질 때 바로`} · 미끼 ${t}`),e.onWin=()=>q(`fish:win`),e.onLose=()=>q(`fish:lose`),V.add(e.object),X_=e,Z_=H}o||X_.update(t,K.flags.has(H.def.fish.on),U.position)}else X_&&=(V.remove(X_.object),null);H.def.chase&&(J_&&Y_===H||(J_=new kl(H.def.chase),J_.onCatch=()=>q(`catch:${H.def.chase.npc}`),Y_=H),o||J_.update(t,H.npcs,U.position,H.world,K.flags.has(H.def.chase.on))),H.def.hatch&&(K_&&q_===H||(K_=new gl(H.def.hatch),K_.onAllIn=()=>q(`hatch:done`),K_.onScare=()=>q(`hatch:scare`),q_=H),!a&&K.flags.has(H.def.hatch.on)&&K_.update(t,H.npcs,H.world)),C0.length&&!ov.active&&!g0.active&&T0(),a||x0.update(t),a||g0.update(t),a||P_.update(t);let ee={hidden:U.hiding||J>=0,sneaking:U.behaviour.crouch,silent:K.flags.has(`has:silentpaw`),frozen:o,noises:J>=0?[]:a_,pack:H.enemies,range:H.def.outdoor?(.6+.4*Ug.daylight)*(1-.35*Wg.fog):1};for(let e of H.enemies)e.alive&&e.def.freeWhen&&K.check(e.def.freeWhen)&&e.hurt(e.hp,e.position,.45,!0),e.def.sentry&&(e.showCone=!K.flags.has(`c4pass`)),e.update(t,U.position,ee,c),e.gone&&e.object.removeFromParent();a_=[],c.actors=[...H.npcs.filter(e=>!e.away&&e.object.visible).map(e=>e.position),...H.enemies.filter(e=>e.alive&&!e.airborne).map(e=>e.position),...H.lamps.map(e=>e.pos),...(H.def.stalls??[]).map(e=>new D(e.at[0],0,e.at[1]))],H.items.update(t),c.update(t,V_?.eye??U.position),s.wasPressed(`KeyQ`)&&J<0&&(Z.bag.potionLife<=0?X(`가방에 하트 물약이 없다 — 바닷가 마을 물약 가게에서 살 수 있다`):U.life>=U.maxLife?X(`생명력이 이미 가득하다`):(Z.bag.potionLife--,U.life=Math.min(U.maxLife,U.life+5),B.play(`heal`),X(`하트 물약을 마셨다 — 생명력 +5 (남은 것 ${Z.bag.potionLife})`))),s.wasPressed(`KeyE`)&&J<0&&(Z.bag.potionMagic<=0?X(`가방에 마법 물약 병이 없다 — 바닷가 마을 물약 가게에서 살 수 있다`):U.magic>=U.maxMagic?X(`마법이 이미 가득하다`):(Z.bag.potionMagic--,U.magic=Math.min(U.maxMagic,U.magic+6),B.play(`mana`),X(`마법 물약 병을 마셨다 — 마법 +6 (남은 것 ${Z.bag.potionMagic})`))),mv.setPotions(Z.bag.potionLife,Z.bag.potionMagic),mv.setMode(U.behaviour.id),r_.setColor(zg(e=>K.flags.has(e)));for(let e of H.decor)e.obj.visible=K.check(e.if);if(s.wasPressed(`KeyF`)&&w_.ready&&!U.hiding&&U.magic<1&&(B.play(`deny`),X(`마법이 부족하다 — 잠시 기다리거나 파란 물약을 줍자`)),s.wasPressed(`KeyF`)&&w_.ready&&!U.hiding&&U.magic>=1){--U.magic;let e=U.forward();U.playThrow(),B.play(`throw`),z.balls++,w_.throw(U.handPosition(Vv),e.x,e.y,U.behaviour.throw),R1&&z1===H&&R1.thrown(U.position)}c_=Math.max(0,c_-t);let te=K.flags.has(`has:bark`)||K.flags.has(`done`);if(s.wasPressed(`KeyR`)&&J<0&&!U.hiding&&c_<=0&&!te&&(c_=s_.cool,B.play(`woof`),W_&&G_===H&&W_.bark(H.npcs,U.position),X(K.flags.has(`quest`)?`그냥 짖어 봤다 — 잿빛을 털어내는 짖기는 경비견 K-9이 알고 있다`:`그냥 짖어 봤다. 멍!`)),s.wasPressed(`KeyR`)&&J<0&&!U.hiding&&c_<=0&&te){c_=K.flags.has(`has:whistle`)?1.1:s_.cool,z.barks++,U.playBark(),B.play(`woof`),W_&&G_===H&&W_.bark(H.npcs,U.position),K_&&q_===H&&K_.bark(H.npcs,U.position),W.barkRing(U.position,s_.radius),S_(U.position.x,U.position.z,o_.bark),L_?.bark(U.position);let e=!1;for(let t of H.enemies)!t.alive||t.airborne||Math.hypot(t.position.x-U.position.x,t.position.z-U.position.z)>s_.radius||(t.hurt(s_.damage,U.position,s_.stun),t.alive&&!e&&(B.play(`yelp`),e=!0));for(let e of H.npcs)!e.away&&Math.hypot(e.position.x-U.position.x,e.position.z-U.position.z)<3&&e.emote(`Yes`);for(let[e,t]of Object.entries(H.def.zones))R0(t)&&q(`bark:${e}`)}{let e=U.hiding&&J<0?Object.entries(H.def.zones).find(([,e])=>R0(e))?.[0]:void 0;if(e&&e===f_){let n=p_;p_+=t,n<1&&p_>=1&&K.listens(`${H.def.id}:sit:${e}`)&&X(`(가만히 웅크리고 있다…)`),n<d_&&p_>=d_&&q(`sit:${e}`)}else f_=e,p_=0}if(h_=Math.max(0,h_-t),s.wasPressed(`KeyG`)&&J<0&&h_<=0){if(h_=K.flags.has(`has:goggles`)?1.5:m_.cool,B.play(`sniff`),U.gesture(`Perk`),!K.flags.has(`has:sniff`))X(`킁킁… 냄새는 나는데 무엇인지 모르겠다`);else{let e=U.position,t=[...(H.def.scents??[]).filter(e=>R0(e.area)&&K.check(e.if)).map(e=>({name:e.name,at:e.at,first:!0})),...H.items.snapshot().map(e=>({name:__[e.id]??`무언가 소중한 것`,at:e.at})),...H.npcs.filter(e=>e.def.scent&&!e.away).map(e=>({name:e.def.scent,at:[e.position.x,e.position.z],first:e.def.scentFirst}))].map(t=>({...t,d:Math.hypot(t.at[0]-e.x,t.at[1]-e.z)})).filter(e=>e.d>.8&&e.d<(K.flags.has(`has:goggles`)?26:m_.range)).sort((e,t)=>Number(!!t.first)-Number(!!e.first)||e.d-t.d)[0];if(z.sniffs++,!t)X(`킁킁… 이 근처에는 특별한 냄새가 나지 않는다`);else{W.scentTrail(e,new D(t.at[0],0,t.at[1]));let n=t.name;X(`킁킁… ${v_(t.at[0]-e.x,t.at[1]-e.z)} 쪽에서 ${n} 냄새가 난다 (약 ${Math.round(t.d)}걸음)`)}}}{let e=x0.active&&!y0?y_:x_(),n=e.filter(Boolean).length;if(e.forEach((e,t)=>{e&&!y_[t]&&b0.push(t)}),b0.length&&!x0.active){rn.buzz(`win`),y0||B.play(`rainbow`),y0=!1;for(let e of b0.splice(0))X(`🌈 멀리 무지개 다리에 ${j[e].name}빛이 돌아왔다 — ${pn[e].n}장 「${pn[e].heart}」 (${n}/${j.length})`)}y_=e,Rs(n,e),H.bridge?.update(t,e),H.fog?.update(t,K.check(H.def.ashFog));let r=e.map(Number).join(``);r!==b_&&(b_=r,document.querySelectorAll(`#bars .rainbow u`).forEach((t,n)=>t.style.background=e[n]?`#${j[n].color.toString(16).padStart(6,`0`)}`:``),document.querySelector(`#bars .rainbow b`).textContent=`${n}/7`)}a||w_.update(t,c,U.handPosition(Vv)),P0.fast=Math.max(0,P0.fast-t),P0.magic=Math.max(0,P0.magic-t),U.speedMul=(K.flags.has(`has:boots`)?1.1:1)*(P0.fast>0?1.25:1),U.canSwim=K.flags.has(`has:swim`),K.flags.has(`has:blanket`)&&!a&&J<0&&U.life<U.maxLife?(g_+=t,g_>=8&&(g_=0,U.life=Math.min(U.maxLife,U.life+1))):g_=0,U.magic=Math.min(U.maxMagic,U.magic+t/4*(P0.magic>0?2:1)),W.update(t),Nv(t),Mv(t,o);let y=p0.view();M_.frame(t,y&&[...y,[U.position.x,U.position.z]]),M_.update(t,U.position);{let n=H.def.storm,r=A_()&&!V_?.eye?1:0;V_?.eye&&(Fv.storm=0),n&&Fv.stormColor.setHex(n.color??0xd8b47a),Fv.storm+=(r-Fv.storm)*Math.min(1,t*1.5),n?.choke&&r&&!S0()&&J<0&&!qv.active&&!G.active&&!(U.behaviour.crouch||U.hiding)?(O_+=t,O_>=Ze.now.choke&&(O_=0,j_(1,U.position),e-k_>5e3&&(k_=e,X(`콜록! 연기다 — 몸을 낮추자(4 은밀 모드)`)))):O_=Math.min(O_,.6)}Gg.play(O0(t)),Rv(H.def,Math.min(1,t*1.2)),Iv.update(t,!!H.def.snow,M_.target,Fv.storm,e/1e3),B.setRain(H.def.outdoor&&!qv.active?Wg.rain:0);let ne=Lv(H.def);H.beacon&&(H.beacon.visible=(H.def.beacon?K.check(H.def.beacon.if):!1)&&ne.night,H.beacon.rotation.y+=t*.9);for(let e of H.lamps){let n=+!!ne.dark;e.light.intensity+=(n*9-e.light.intensity)*Math.min(1,t*3),e.glass.emissive.setHex(n?0xffc060:0)}if(H.boat?.update(t),H.landmark?.update(t,M_.target,ne.night),B.updateAmbient(t),H.windmill&&H.def.windmill){let e=K.check(H.def.windmill.if)?1.6:0;Wv+=(e-Wv)*Math.min(1,t*.6),H.windmill.rotation.z-=Wv*t}t_.intensity=ne.dark&&K.flags.has(`has:lantern`)?7+Math.sin(e*.012)*.6:0,Yg.position.copy(M_.target).add(new D(-8,20,6)),Yg.target.position.copy(M_.target),rn.jolt(M_.camera,e),Kg.render(V,M_.camera),Bv.update(t);let re=qv.active||pv.active||ov.active||M0.active||G.active||!!Q||G0.active||S0()||J>=0,ie=vv.distanceTo(U.position);ie<1&&!S0()&&(_v+=ie),vv.copy(U.position);let ae=gv.update(t,hv.enabled&&!qv.active&&K.flags.has(`les:on`)&&!K.flags.has(`les:end`),re,()=>({has:e=>K.flags.has(e),touch:mv.enabled,walked:_v,barks:z.barks,balls:z.balls,mode:U.behaviour.id,scene:H.def.id,npc:e=>H.npcs.find(t=>t.def.id===e&&!t.away)?.position}),e=>K.flags.add(e),(e,t)=>H.world.topAt(e,t));hv.update(t,re||ae,()=>({has:e=>K.flags.has(e),scene:H.def.id,playTime:z.time,life:U.life,enemiesNear:H.enemies.some(e=>e.alive&&Math.hypot(e.position.x-U.position.x,e.position.z-U.position.z)<7),night:!!H.def.outdoor&&!wv(),touch:mv.enabled,shells:Z.shells,greyScarf:zg(e=>K.flags.has(e))<0}),e=>K.flags.add(`tip:${e}`)),i_.update(t,M_.camera),xv.update(M_.camera,U.position,qv.active||!!Q),bv();let oe=Object.keys(Fi).filter(e=>K.flags.has(`has:${e}`)),b=G.active||Q||S0()?null:L0();k0.update(t,{status:`장소: ${H.def.name}`+(H.def.outdoor?` · ${Ug.label} · ${hs[Wg.kind]}`:``)+` · 조작: ${U.mode===`tank`?`탱크`:`화면 기준`} · 공: ${w_.stateLabel} · 소지품: ${oe.length?oe.map(e=>Fi[e]).join(`, `):`없음`} · 조가비 ${Z.shells}`+(Z.bagLabel()?` · 가방: ${Z.bagLabel()}`:``)+(P0.fast>0?` · 꿀 비스킷 ${Math.ceil(P0.fast)}초`:``)+(P0.magic>0?` · 구운 생선 ${Math.ceil(P0.magic)}초`:``)+(U.hiding?` · 숨는 중`:``)+(n_?` · ${n_}`:``),life:U.life,maxLife:U.maxLife,magic:U.magic,maxMagic:U.maxMagic,goal:(mv.enabled?un:e=>e)(H.def.id===`dream`?`꿈 — 가족 곁에 가 보자. 꿈을 꾸는 아이가 보리를 기다린다`:K.flags.has(`crossed`)?fv():Ii(e=>K.flags.has(e))),mode:U.behaviour.id,hideModes:G.active,hint:b?(mv.enabled?un:e=>e)(U.behaviour.id===`normal`?`<b>Space</b> ${b.label}`:`<b>1</b> 일반 모드로 바꾸면 ${b.label}`):null}),Y.endFrame(),Y.pollGamepad(),requestAnimationFrame(Xv)}requestAnimationFrame(Xv),Yi.onChange=()=>pv.refresh(),Yi.near(H.def.id),window.addEventListener(`load`,()=>Yi.start(()=>!Hg.busy&&Hg.total>0));