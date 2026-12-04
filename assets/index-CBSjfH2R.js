import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as ee,U as te,V as ne,W as re,X as ie,Y as ae,Z as v,_ as oe,a as se,b as y,c as ce,d as le,f as ue,g as de,h as b,i as fe,j as x,k as pe,l as me,m as S,n as he,o as ge,p as C,q as w,r as _e,s as T,t as ve,u as ye,v as be,w as xe,x as Se,y as Ce,z as we}from"./three-Z4gaauUb.js";import{t as Te}from"./vendor-BJF47x8a.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var E=.5,Ee={grass:6989903,sand:0xd8c088,stone:9403226,stoneTop:0xc2ad82,wall:0x9c978e},D=2*E,De=6,Oe=1,ke=-.12,Ae=class{width;depth;start=new v;group=new y;cells=[];crates=new Map;broken=[];crateTotal;actors=[];wallMesh;walls=[];trees=[];treeParts=[];doors=new Map;targets=new Map;roofs=[];blocks=[];blockStarts=[];plates=new Map;onPlate=()=>{};style;get palette(){return this.style}constructor(e,t={}){this.style={...Ee,...t},this.depth=e.length,this.width=e[0].length;for(let t=0;t<this.depth;t++){let n=e[t];if(n.length!==this.width)throw Error(`지도 ${t}번째 줄 길이가 다르다`);for(let e=0;e<this.width;e++){let r=n[e];this.cells.push(Me(r)),r===`S`&&this.start.set(e+.5,0,t+.5),r===`P`&&this.blockStarts.push([e,t])}}this.build(),this.buildBlocks(),this.crateTotal=this.crates.size}get cratesLeft(){return this.crates.size}kindAt(e,t){return e<0||t<0||e>=this.width||t>=this.depth?null:this.cells[t*this.width+e].kind}addRoof(t,n){let[r,i,a,o]=t,s=a-r,c=o-i,l=Math.min(s,c)*.4+.7,u=new f({color:n,flatShading:!0,transparent:!0}),d=new S(1,1,4,1);d.rotateY(Math.PI/4);let p=new e(d,u);p.scale.set((s+.5)/Math.SQRT2,l,(c+.5)/Math.SQRT2),p.position.y=l/2+.12;let m=new e(new T(s+.5,.12,c+.5),u);m.position.y=.06;let h=new y;h.add(p,m),h.position.set(r+s/2,De*E,i+c/2),h.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(h),this.roofs.push({x0:r,z0:i,x1:a,z1:o,group:h,mat:u,opacity:1})}topAt(e,t){let n=Math.floor(e),r=Math.floor(t);return n<0||r<0||n>=this.width||r>=this.depth?1/0:this.cells[r*this.width+n].top}cellAt(e,t){let n=Math.floor(e),r=Math.floor(t);return n<0||r<0||n>=this.width||r>=this.depth?null:this.cells[r*this.width+n]}ballTop(e,t){let n=this.cellAt(e,t);return n?n.kind===`water`?ke:n.top:1/0}isWater(e,t){return this.cellAt(e,t)?.kind===`water`}isCrate(e,t){return this.cellAt(e,t)?.kind===`crate`}isTarget(e,t){return this.cellAt(e,t)?.kind===`target`}hitTarget(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.targets.get(r*this.width+n);return!i||i.lit?null:(this.lightTarget(n,r),`${n},${r}`)}lightTarget(e,t){let n=this.targets.get(t*this.width+e);n&&(n.lit=!0,n.lamp.color.setHex(n.bell?0xffd75a:5169258),n.lamp.emissive.setHex(n.bell?9067024:1997358))}styleBells(t){for(let n of t){let[t,r]=n.split(`,`).map(Number),i=this.targets.get(r*this.width+t);if(!i)continue;for(let e of i.parts)e.removeFromParent();let a=new f({color:8016434,flatShading:!0}),o=new f({color:0xa8743a,emissive:0,flatShading:!0}),s=new y;for(let t of[-1,1]){let n=new e(new T(.1,1.1,.1),a);n.position.set(t*.36,.55,0),s.add(n)}let c=new e(new T(.86,.1,.12),a);c.position.y=1.1;let l=[[.02,0],[.3,0],[.27,.06],[.22,.2],[.19,.38],[.15,.46],[.02,.5]].map(([e,t])=>new ie(e,t)),u=new e(new xe(l,16),o);u.position.y=.52;let d=new e(new w(.06,8,6),a);d.position.y=.5,s.add(c,u,d),s.position.set(t+.5,0,r+.5),s.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.group.add(s),i.parts=[],i.lamp=o,i.bell=!0,i.lit&&this.lightTarget(t,r)}}isBlock(e,t){let n=Math.floor(e),r=Math.floor(t);return this.blocks.some(e=>e.x===n&&e.z===r)}tryPush(e,t,n,r){let i=this.blocks.find(n=>n.x===Math.floor(e)&&n.z===Math.floor(t));if(!i||i.t<1)return!1;let a=i.x+n,o=i.z+r,s=this.cellAt(a+.5,o+.5);return!s||s.top!==0||![`grass`,`sand`,`plate`].includes(s.kind)||this.actors.some(e=>Math.abs(e.x-(a+.5))<.8&&Math.abs(e.z-(o+.5))<.8)?!1:(this.placeBlock(i,a,o,!0),this.updatePlates(!0),!0)}blockPositions(){return this.blocks.map(e=>[e.x,e.z])}setBlocks(e){this.blocks.forEach((t,n)=>{let r=e[n];r&&this.placeBlock(t,r[0],r[1],!1)}),this.updatePlates(!1)}resetBlocks(){this.setBlocks(this.blocks.map(e=>e.home))}placeBlock(e,t,n,r){this.cells[e.z*this.width+e.x].top=0,e.from.copy(e.mesh.position),e.x=t,e.z=n,this.cells[n*this.width+t].top=D,e.t=+!r,r||e.mesh.position.set(t+.5,D/2,n+.5)}updatePlates(e){for(let t of this.plates.values()){let n=this.blocks.some(e=>e.x===t.x&&e.z===t.z);n!==t.pressed&&(t.pressed=n,t.mat.color.setHex(n?4636768:0xc0503a),t.mesh.position.y=n?.01:.04,e&&this.onPlate(`${t.x},${t.z}`,n))}}resetTargets(){for(let e of this.targets.values())e.lit=!1,e.lamp.color.setHex(e.bell?0xa8743a:0xd83a2a),e.lamp.emissive.setHex(e.bell?0:4852230)}litTargets(){return[...this.targets.values()].filter(e=>e.lit).map(e=>[e.x,e.z])}closedDoorAt(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.doors.get(r*this.width+n);return i&&!i.open?`${n},${r}`:null}closedDoors(){return[...this.doors.values()].filter(e=>!e.open).map(e=>({id:`${e.x},${e.z}`,center:new v(e.x+.5,0,e.z+.5)}))}openDoor(e,t,n=!1){let r=Math.floor(t)*this.width+Math.floor(e),i=this.doors.get(r);return!i||i.open?!1:(i.open=!0,n&&(i.sink=1),this.cells[r].top=0,!0)}openedDoors(){return[...this.doors.values()].filter(e=>e.open).map(e=>[e.x,e.z])}get brokenCrates(){return[...this.broken]}update(e,t){let n=new pe,r=!1;for(let e of this.walls){let i=this.inFront(e.x,e.z,t);if(i!==e.cut){e.cut=i,r=!0;for(let t=Oe;t<De;t++)i?n.makeScale(0,0,0):n.makeTranslation(e.x+.5,t*E+E/2,e.z+.5),this.wallMesh.setMatrixAt(e.index+t,n)}}r&&(this.wallMesh.instanceMatrix.needsUpdate=!0);let i=!1,a=new pe().makeScale(1,.12,1),o=new pe;if(this.trees.forEach((e,n)=>{let r=this.inFront(e.x,e.z,t);if(r!==e.cut){e.cut=r,i=!0;for(let t of this.treeParts)o.copy(e.m),r&&o.multiply(a),t.im.setMatrixAt(n,o.multiply(t.local))}}),i)for(let e of this.treeParts)e.im.instanceMatrix.needsUpdate=!0;for(let n of this.doors.values()){let r=this.inFront(n.x,n.z,t)?Oe/De:1;n.scale+=(r-n.scale)*Math.min(1,e*10),n.open&&(n.sink=Math.min(1,n.sink+e*1.2)),n.mesh.scale.y=n.scale*(1-n.sink)+.001}this.updateRoofs(e,t);for(let t of this.blocks){if(t.t>=1)continue;t.t=Math.min(1,t.t+e*4);let n=t.t*t.t*(3-2*t.t);t.mesh.position.set(t.from.x+(t.x+.5-t.from.x)*n,D/2,t.from.z+(t.z+.5-t.from.z)*n)}}updateRoofs(e,t){let n=1.2;for(let r of this.roofs){let i=t.x>r.x0-n&&t.x<r.x1+n&&t.z>r.z0-n&&t.z<r.z1+n,a=this.walls.some(e=>e.cut&&e.x>=r.x0&&e.x<r.x1&&e.z>=r.z0&&e.z<r.z1);r.opacity+=((i||a?0:1)-r.opacity)*Math.min(1,e*6),r.mat.opacity=r.opacity,r.mat.depthWrite=r.opacity>.95,r.group.visible=r.opacity>.02,r.group.traverse(e=>{e.isMesh&&(e.castShadow=r.opacity>.5)})}}inFront(e,t,n){let r=e+.5-n.x,i=t+.5-n.z,a=r+i,o=r-i;return a>.3&&a<6&&Math.abs(o)<2.4}breakCrate(e,t){let n=Math.floor(e),r=Math.floor(t),i=this.cellAt(e,t);if(!i||i.kind!==`crate`)return null;i.kind=`grass`,i.top=0,this.broken.push([n,r]);let a=r*this.width+n,o=this.crates.get(a);return o&&(this.group.remove(o),this.crates.delete(a)),new v(n+.5,D/2,r+.5)}buildBlocks(){let t=new f({color:9077880,flatShading:!0}),n=new f({color:0xb0a898,flatShading:!0});for(let[r,i]of this.blockStarts){let a=new y,o=new e(new T(.9,D,.9),t),s=new e(new T(.7,.04,.7),n);s.position.y=.52,a.add(o,s),a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),a.position.set(r+.5,D/2,i+.5),this.group.add(a),this.cells[i*this.width+r].top=D,this.blocks.push({x:r,z:i,home:[r,i],mesh:a,from:a.position.clone(),t:1})}this.updatePlates(!1)}build(){let r=new T(1,E,1),i=new f({flatShading:!0}),a=0;for(let e of this.cells)a+=1,e.kind===`stone`&&(a+=Math.round(e.top/E));let o=this.cells.filter(e=>e.kind===`wall`).length*De;this.wallMesh=new n(r,i,o),this.wallMesh.castShadow=!0,this.wallMesh.receiveShadow=!0;let s=0,c=new n(r,i,a);c.castShadow=!0,c.receiveShadow=!0;let l=new pe,u=new C,d=0,p=(e,t,n,r,i)=>{l.makeTranslation(e+.5,t+E/2,n+.5),c.setMatrixAt(d,l),u.setHex(r).offsetHSL(0,0,(Ie(e,t,n)-.5)*i),c.setColorAt(d,u),d++},m=Fe(),h=[],g=[],_=Pe();for(let n=0;n<this.depth;n++)for(let r=0;r<this.width;r++){let i=this.cells[n*this.width+r],a=i.kind===`sand`?this.style.sand:i.kind===`water`?2838382:this.style.grass;if(p(r,-.5,n,a,.06),i.kind===`stone`){let e=Math.round(i.top/E);for(let t=0;t<e;t++)p(r,t*E,n,t===e-1?this.style.stoneTop:this.style.stone,.05)}else if(i.kind===`wall`){this.walls.push({x:r,z:n,index:s,cut:!1});for(let e=0;e<De;e++)l.makeTranslation(r+.5,e*E+E/2,n+.5),this.wallMesh.setMatrixAt(s,l),this.wallMesh.setColorAt(s,u.setHex(this.style.wall).offsetHSL(0,0,(Ie(r,e,n)-.5)*.08)),s++}else if(i.kind===`door`){let e=Ne(De*E);e.position.set(r+.5,0,n+.5),this.group.add(e),this.doors.set(n*this.width+r,{x:r,z:n,mesh:e,open:!1,scale:1,sink:0})}else if(i.kind===`tree`){let e=new pe().compose(new v(r+.5,0,n+.5),new t().setFromAxisAngle(je,Ie(r,0,n)*Math.PI*2),new v().setScalar(.85+Ie(n,1,r)*.35));h.push(e),this.trees.push({x:r,z:n,m:e,cut:!1})}else if(i.kind===`plate`){let t=new f({color:0xc0503a}),i=new e(new T(.78,.08,.78),t);i.position.set(r+.5,.04,n+.5),i.receiveShadow=!0,this.group.add(i),this.plates.set(n*this.width+r,{x:r,z:n,pressed:!1,mesh:i,mat:t})}else if(i.kind===`target`){let t=new e(new T(.62,D,.62),new f({color:6974066,flatShading:!0}));t.position.set(r+.5,D/2,n+.5);let i=new f({color:0xd83a2a,emissive:4852230}),a=new e(new b(.26,.26,.14,16),i);a.position.set(r+.5,1.07,n+.5);for(let e of[t,a])e.castShadow=!0,e.receiveShadow=!0;this.group.add(t,a),this.targets.set(n*this.width+r,{x:r,z:n,lamp:i,lit:!1,parts:[t,a]})}else if(i.kind===`crate`){let e=_.clone();e.position.set(r+.5,0,n+.5),e.rotation.y=(Ie(r,2,n)-.5)*.3,this.group.add(e),this.crates.set(n*this.width+r,e)}else i.kind===`water`&&g.push(new pe().makeTranslation(r+.5,-.12,n+.5))}if(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.wallMesh.instanceColor&&(this.wallMesh.instanceColor.needsUpdate=!0),this.group.add(c,this.wallMesh),h.length)for(let e of m.children){let t=new n(e.geometry,e.material,h.length),r=new pe().makeTranslation(0,e.position.y,0);h.forEach((e,n)=>t.setMatrixAt(n,new pe().multiplyMatrices(e,r))),this.treeParts.push({im:t,local:r}),t.castShadow=!0,t.receiveShadow=!0,this.group.add(t)}if(g.length){let e=new n(new T(1,.05,1),new f({color:5219289,transparent:!0,opacity:.75}),g.length);g.forEach((t,n)=>e.setMatrixAt(n,t)),this.group.add(e)}}},je=new v(0,1,0);function Me(e){if(e===`.`||e===`S`)return{kind:`grass`,top:0};if(e===`=`)return{kind:`sand`,top:0};if(e===`#`)return{kind:`wall`,top:1/0};if(e===`T`)return{kind:`tree`,top:1/0};if(e===`~`)return{kind:`water`,top:1/0};if(e===`B`)return{kind:`crate`,top:D};if(e===`D`)return{kind:`door`,top:1/0};if(e===`O`)return{kind:`target`,top:D};if(e===`X`)return{kind:`plate`,top:0};if(e===`P`)return{kind:`grass`,top:0};if(e>=`1`&&e<=`9`)return{kind:`stone`,top:Number(e)*E};throw Error(`모르는 지도 글자: "${e}"`)}function Ne(t){let n=new y,r=new f({color:9067051,flatShading:!0}),i=new f({color:3881792,flatShading:!0});for(let i=-1;i<=1;i++){let a=new e(new T(.31,t,.7),r);a.position.set(i*.32,t/2,0),n.add(a)}for(let r of[t*.25,t*.7]){let t=new e(new T(1,.1,.76),i);t.position.y=r,n.add(t)}let a=new e(new T(.16,.2,.84),new f({color:0xe0b84a}));return a.position.y=t*.42,n.add(a),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),n}function Pe(){let t=new y,n=new f({color:0xb07a3c,flatShading:!0}),r=new f({color:7226912,flatShading:!0}),i=new e(new T(.84,.96,.84),n);i.position.y=D/2,t.add(i);for(let[n,i]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let a=new e(new T(.12,D,.12),r);a.position.set(n*.42,D/2,i*.42),t.add(a)}for(let n of[.08,.92]){let i=new e(new T(.9,.1,.9),r);i.position.y=n,t.add(i)}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t}function Fe(){let t=new y,n=new e(new b(.1,.14,.8,6),new f({color:8016434,flatShading:!0}));n.position.y=.4;let r=new f({color:4164154,flatShading:!0}),i=new e(new S(.55,1,7),r);i.position.y=1.1;let a=new e(new S(.4,.8,7),r);a.position.y=1.6;for(let e of[n,i,a])e.castShadow=!0,e.receiveShadow=!0,t.add(e);return t}function Ie(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}var Le=[{id:`normal`,key:`Digit1`,label:`일반`,action:`살펴보기`,color:`#7fc8ff`,speed:2.6,turn:3.2,crouch:!1,throw:{speed:6,up:4,bounces:3}},{id:`athletic`,key:`Digit2`,label:`운동`,action:`점프`,color:`#8be08b`,speed:5,turn:4,crouch:!1,throw:{speed:8,up:6.5,bounces:3}},{id:`aggressive`,key:`Digit3`,label:`공격`,action:`박치기`,color:`#ff8a7a`,speed:2.8,turn:4.2,crouch:!1,throw:{speed:12,up:1.2,bounces:2}},{id:`discreet`,key:`Digit4`,label:`은밀`,action:`앉아 숨기(누르는 동안)`,color:`#c9a6ff`,speed:1.2,turn:2.4,crouch:!0,throw:{speed:4,up:2.2,bounces:1}}];function Re(e){return Le.find(t=>t.id===e)}var ze=.28,Be=E+.05,Ve=-.45,He=.6,Ue=1.6,We=-20,Ge=6,Ke=.25,qe=.75,Je=.62,Ye=new ie(-1,-1).normalize(),Xe=new ie(1,-1).normalize(),Ze=class{speedMul=1;canSwim=!1;swimming=!1;object=new y;position=new v;heading=0;mode=`tank`;behaviour=Re(`normal`);onGround=!0;hiding=!1;maxLife=10;life=10;maxMagic=10;magic=10;invuln=0;knock=new ie;vy=0;walkPhase=0;punchTimer=-1;cooldown=0;parts;character=null;constructor(e){this.position.copy(e),this.parts=et(),this.object.add(this.parts.root),this.sync()}setCharacter(e){this.object.remove(this.parts.root),this.object.add(e.root),this.character=e}hurt(e,t){if(this.invuln>0||this.life<=0)return!1;this.life=Math.max(0,this.life-e),this.invuln=1.2;let n=this.position.x-t.x,r=this.position.z-t.z,i=Math.hypot(n,r)||1;return this.knock.set(n/i*6,r/i*6),this.hiding=!1,this.character?.emote(`No`,!0),!0}playDeath(){this.character?.die()}revive(){this.life=this.maxLife,this.magic=this.maxMagic,this.invuln=1.5,this.character?.revive()}teleport(e,t,n,r){let i=r.topAt(e,t);this.position.set(e,Number.isFinite(i)?i:0,t),this.heading=n,this.vy=0,this.onGround=!0,this.hiding=!1,this.punchTimer=-1,this.knock.set(0,0),this.sync()}ride(e,t,n,r=0){this.position.copy(e),this.heading=t,this.hiding=!1,this.character?.update(n,{speed:r,running:!1,onGround:!0,jumped:!1,crouch:0}),(this.character?.root??this.parts.root).visible=!0,this.sync()}forward(){return new ie(Math.sin(this.heading),Math.cos(this.heading))}handPosition(e=new v){let t=this.forward(),n=this.hiding?.5:this.behaviour.crouch?.75:.95;return e.set(this.position.x+t.x*.35,this.position.y+n,this.position.z+t.y*.35)}playBark(){this.character?.emote(`Bark`,!0)}playThrow(){this.character?.emote(`Throw`,!0)}update(e,t,n){let r={punchAt:null,inspected:!1,jumped:!1,landed:!1,swung:!1},i=Le.find(e=>t.wasPressed(e.key));i&&(this.behaviour=i);let a=this.behaviour;this.cooldown=Math.max(0,this.cooldown-e),this.hiding=a.id===`discreet`&&this.onGround&&t.isDown(`Space`);let o=0;if(!this.hiding){if(this.mode===`tank`){let n=+!!t.isDown(`ArrowLeft`,`KeyA`)-!!t.isDown(`ArrowRight`,`KeyD`);this.heading+=n*a.turn*e,t.isDown(`ArrowUp`,`KeyW`)?o=a.speed:t.isDown(`ArrowDown`,`KeyS`)&&(o=-Math.min(Ue,a.speed))}else{let n=+!!t.isDown(`ArrowRight`,`KeyD`)-!!t.isDown(`ArrowLeft`,`KeyA`),r=+!!t.isDown(`ArrowUp`,`KeyW`)-!!t.isDown(`ArrowDown`,`KeyS`);if(n!==0||r!==0){let t=Xe.x*n+Ye.x*r,i=Xe.y*n+Ye.y*r,s=Math.atan2(t,i);this.heading=$e(this.heading,s,12*e),o=a.speed}}}o*=this.speedMul,this.swimming=this.canSwim&&n.isWater(this.position.x,this.position.z),this.swimming&&(o*=He),this.punchTimer>=0&&(o=0);let s=o*e,c=this.position.x+Math.sin(this.heading)*s,l=this.position.z+Math.cos(this.heading)*s;if(this.canStand(n,c,this.position.z)&&(this.position.x=c),this.canStand(n,this.position.x,l)&&(this.position.z=l),this.knock.lengthSq()>.01){let t=this.position.x+this.knock.x*e,r=this.position.z+this.knock.y*e;this.canStand(n,t,this.position.z)&&(this.position.x=t),this.canStand(n,this.position.x,r)&&(this.position.z=r),this.knock.multiplyScalar(Math.exp(-e*9))}this.invuln=Math.max(0,this.invuln-e);let u=this.character?.root??this.parts.root;u.visible=this.invuln===0||Math.floor(this.invuln*14)%2==0;let d=!1;if(t.wasPressed(`Space`)&&this.onGround&&this.cooldown===0&&(a.id===`athletic`&&!this.swimming?(this.vy=Ge,this.onGround=!1,d=!0,r.jumped=!0):a.id===`aggressive`?(this.character?.emote(`Punch`,!0),this.punchTimer=Ke,r.swung=!0,this.cooldown=.55):a.id===`normal`&&(this.character?.emote(`Yes`),r.inspected=!0,this.cooldown=.8)),this.punchTimer>=0&&(this.punchTimer-=e,this.punchTimer<0)){let e=this.forward();r.punchAt=new v(this.position.x+e.x*qe,this.position.y+.6,this.position.z+e.y*qe)}let f=this.groundAt(n,this.position.x,this.position.z);this.onGround&&this.position.y>f+.01&&(this.onGround=!1),this.onGround?this.position.y=f:(this.vy+=We*e,this.position.y+=this.vy*e,this.position.y<=f&&(this.vy<-3&&(r.landed=!0),this.position.y=f,this.vy=0,this.onGround=!0));let p=this.hiding?2:+!!a.crouch;return this.character?this.character.update(e,{speed:o,running:a.id===`athletic`,onGround:this.onGround,jumped:d,crouch:p}):(this.animate(e,Math.abs(o),a.id===`athletic`),this.parts.root.scale.y=p===2?.6:p===1?.82:1),this.sync(),r}top(e,t,n){let r=e.topAt(t,n);return r===1/0&&this.canSwim&&e.isWater(t,n)?Ve:r}canStand(e,t,n){for(let[r,i]of Qe)if(this.top(e,t+r*ze,n+i*ze)>this.position.y+Be)return!1;for(let r of e.actors){let e=Math.hypot(this.position.x-r.x,this.position.z-r.z),i=Math.hypot(t-r.x,n-r.z);if(i<Je&&i<e)return!1}return!0}groundAt(e,t,n){let r=-1/0;for(let[i,a]of Qe){let o=this.top(e,t+i*ze,n+a*ze);o<=this.position.y+Be&&(r=Math.max(r,o))}return r===-1/0?0:r}animate(e,t,n){let r=this.parts;if(t>.01&&this.onGround){this.walkPhase+=e*(4+t*2.2);let i=Math.sin(this.walkPhase)*(n?.9:.6);r.legL.rotation.x=i,r.legR.rotation.x=-i,r.armL.rotation.x=-i*.8,r.armR.rotation.x=i*.8,r.body.position.y=.72+Math.abs(Math.cos(this.walkPhase))*.04}else if(!this.onGround)r.legL.rotation.x=.5,r.legR.rotation.x=-.3,r.armL.rotation.x=-1.2,r.armR.rotation.x=-1.2;else{this.walkPhase+=e*2;for(let e of[r.legL,r.legR,r.armL,r.armR])e.rotation.x*=.8;r.body.position.y=.72+Math.sin(this.walkPhase)*.012}}sync(){this.object.position.copy(this.position),this.object.rotation.y=this.heading}},Qe=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];function $e(e,t,n){let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+m.clamp(r,-n,n)}function et(){let t=e=>new f({color:e,flatShading:!0}),n=t(1578e4),r=t(0xd9732b),i=t(3951211),a=t(2959910),o=t(3124890),s=new y,c=n=>{let r=new y;r.position.set(n,.42,0);let a=new e(new T(.14,.42,.16),i);a.position.y=-.21;let o=new e(new T(.16,.08,.24),t(5913122));return o.position.set(0,-.4,.04),r.add(a,o),r},l=c(.1),u=c(-.1),d=new y;d.position.y=.72;let p=new e(new b(.17,.24,.5,7),r),m=new e(new ae(.15,.05,5,8),o);m.rotation.x=Math.PI/2,m.position.y=.24;let h=new e(new _(.2,1),n);h.position.y=.48;let g=new e(new S(.22,.26,7),a);g.position.y=.66;let ee=new e(new T(.05,.05,.08),n);ee.position.set(0,.47,.2);let te=t=>{let i=new y;i.position.set(t,.2,0);let a=new e(new T(.1,.36,.1),r);a.position.y=-.18;let o=new e(new T(.1,.1,.1),n);return o.position.y=-.4,i.add(a,o),i},ne=te(.25),re=te(-.25);return d.add(p,m,h,g,ee,ne,re),s.add(l,u,d),s.traverse(t=>{t instanceof e&&(t.castShadow=!0)}),{root:s,body:d,legL:l,legR:u,armL:ne,armR:re}}var tt=class{camera;target=new v;viewHeight=13;offset=new v(1,.95,1).normalize().multiplyScalar(40);recentering=!1;ndc=new v;constructor(e){this.camera=new a(-1,1,1,-1,.1,200),this.target.copy(e),this.resize(),window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`wheel`,e=>{this.viewHeight=m.clamp(this.viewHeight*(1+e.deltaY*.001),6,28),this.resize()},{passive:!0})}snap(e){this.target.copy(e),this.recentering=!1}recenter(){this.recentering=!0}update(e,t){this.ndc.copy(t).project(this.camera),(Math.abs(this.ndc.x)>.6||Math.abs(this.ndc.y)>.6)&&(this.recentering=!0),this.recentering&&(this.target.lerp(t,1-Math.exp(-e*5)),this.target.distanceTo(t)<.05&&(this.recentering=!1)),this.camera.position.copy(this.target).add(this.offset),this.camera.lookAt(this.target)}setView(e){Math.abs(e-this.viewHeight)<.001||(this.viewHeight=e,this.resize())}resize(){let e=window.innerWidth/window.innerHeight,t=this.viewHeight/2;this.camera.left=-t*e,this.camera.right=t*e,this.camera.top=t,this.camera.bottom=-t,this.camera.updateProjectionMatrix()}},nt={isDown:()=>!1,wasPressed:()=>!1},rt={0:`Space`,1:`Enter`,2:`KeyF`,3:`Digit1`,4:`PadPrev`,5:`PadNext`,6:`KeyG`,7:`KeyR`,8:`KeyV`,9:`Escape`,12:`ArrowUp`,13:`ArrowDown`,14:`ArrowLeft`,15:`ArrowRight`},it=.45,at=class{held=new Set;pressed=new Set;padHeld=new Set;onPadConnect=()=>{};constructor(){window.addEventListener(`keydown`,e=>{[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault(),this.held.has(e.code)||this.pressed.add(e.code),this.held.add(e.code)}),window.addEventListener(`keyup`,e=>this.held.delete(e.code)),window.addEventListener(`blur`,()=>this.held.clear()),window.addEventListener(`gamepadconnected`,e=>this.onPadConnect(e.gamepad.id))}pollGamepad(){let e=navigator.getGamepads?.().find(e=>e&&e.connected),t=new Set;if(e){e.buttons.forEach((e,n)=>{e.pressed&&rt[n]&&t.add(rt[n])});let[n=0,r=0]=e.axes;n<-.45&&t.add(`ArrowLeft`),n>it&&t.add(`ArrowRight`),r<-.45&&t.add(`ArrowUp`),r>it&&t.add(`ArrowDown`)}for(let e of t)this.padHeld.has(e)||this.pressed.add(e);this.padHeld=t}virtualHeld=new Set;setVirtual(e,t){t&&!this.virtualHeld.has(e)?(this.pressed.add(e),this.virtualHeld.add(e)):t||this.virtualHeld.delete(e)}inject(e){this.pressed.add(e)}isDown(...e){return e.some(e=>this.held.has(e)||this.padHeld.has(e)||this.virtualHeld.has(e))}wasPressed(e){return this.pressed.has(e)}endFrame(){this.pressed.clear()}},ot=[`Jump`,`Wave`,`Yes`,`No`,`ThumbsUp`,`Punch`,`Throw`,`Death`,`StandUp`,`Bark`,`SitDown`],st={Throw:`Punch`,StandUp:`Yes`,Bark:`Yes`},ct=.2,lt=new Map;function ut(e){let t=lt.get(e);return t||(t=new he().setMeshoptDecoder(ve).loadAsync(e),lt.set(e,t),t.catch(()=>lt.delete(e))),t}var dt=class e{root;mixer;actions=new Map;current;oneShot=null;wasOnGround=!0;dead=!1;mats=[];walkSpeed;runSpeed;maxRate;static async load(t,n,r={}){let i=typeof r==`number`?{tint:r}:r,[a,o]=await Promise.all([ut(t),i.anims?ut(i.anims):null]),s=_e(a.scene);return new e(s,o?o.animations:a.animations,n,i)}constructor(e,t,n,i){let a=i.tint;this.walkSpeed=i.walkSpeed??2.2,this.runSpeed=i.runSpeed??5,this.maxRate=i.maxRate??1/0;let o=new ge().setFromObject(e),s=n/(o.max.y-o.min.y);e.scale.setScalar(s),e.position.y=-o.min.y*s,e.traverse(e=>{let t=e;if(t.isMesh){t.castShadow=!0,t.receiveShadow=!0;let e=t.material.clone();t.material=e,a!==void 0&&e.name===`Main`&&e.color.setHex(a),this.mats.includes(e)||this.mats.push(e)}}),this.root=new y,this.root.add(e),this.mixer=new se(e);let c=new Map(t.map(e=>[e.name,e])),l=new Set([...t.map(e=>e.name),...Object.keys(i.clips??{})]);for(let e of l){let t=c.get(i.clips?.[e]??e);if(!t)continue;let n=this.mixer.clipAction(t);ot.includes(e)&&(n.setLoop(r,1),n.clampWhenFinished=!0),this.actions.set(e,n)}this.current=this.action(`Idle`),this.current.play(),this.mixer.addEventListener(`finished`,e=>{e.action===this.oneShot&&e.action!==this.actions.get(`Jump`)&&(this.oneShot=null)})}emote(e,t=!1){if(this.oneShot&&!t||this.oneShot===this.actions.get(`Jump`)&&t)return;let n=this.action(e);this.oneShot=n,n===this.current?n.reset().play():this.fadeTo(n,.08)}die(){this.dead=!0,this.fadeTo(this.action(`Death`),.1)}revive(){this.dead=!1,this.oneShot=null,this.fadeTo(this.action(`Idle`),.1)}fade(e){for(let t of this.mats)t.transparent=e<1,t.opacity=e,t.depthWrite=e>=1}glow(e,t){for(let n of this.mats)n.emissive.setHex(e).multiplyScalar(t)}sitting=!1;get clipName(){let e=[...this.actions].filter(([,e])=>e===this.current).map(([e])=>e);return e.find(e=>!e.includes(`_`))??e[0]}update(e,t){if(this.dead){this.mixer.update(e);return}let n=Math.abs(t.speed)>.05;if(t.jumped||!t.onGround&&this.wasOnGround?(this.oneShot=this.action(`Jump`),this.fadeTo(this.oneShot,.1)):(t.onGround&&!this.wasOnGround||this.oneShot&&n&&t.onGround&&this.oneShot!==this.actions.get(`Punch`))&&(this.oneShot=null),this.wasOnGround=t.onGround,!this.oneShot&&(t.crouch!==2||n||!this.sitting)){if(!n)this.fadeTo(this.action(`Idle`)),this.current.timeScale=1;else if(t.running&&t.speed>0)this.fadeTo(this.action(`Running`)),this.current.timeScale=Math.min(this.maxRate,t.speed/this.runSpeed);else{this.fadeTo(this.action(`Walking`));let e=t.speed/this.walkSpeed;this.current.timeScale=Math.sign(e)*Math.min(this.maxRate,Math.abs(e))}}let r=this.actions.get(`SitDown`),i=this.actions.get(`SitIdle`),a=t.crouch===2&&!n&&t.onGround&&!this.oneShot&&!!r&&!!i;a&&(this.current!==r&&this.current!==i?this.fadeTo(r,.15):this.current===r&&!r.isRunning()&&this.fadeTo(i,.2)),this.sitting=a;let o=a?1:t.crouch===2?.62:t.crouch===1?.82:1;this.root.scale.y+=(o-this.root.scale.y)*Math.min(1,e*12),this.mixer.update(e)}action(e){let t=this.actions.get(e)??(st[e]?this.actions.get(st[e]):void 0);if(!t)throw Error(`모델에 "${e}" 애니메이션이 없다`);return t}fadeTo(e,t=ct){e===this.current?e.loop===2200&&!e.isRunning()&&e.reset().play():(e.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(t).play(),this.current.fadeOut(t),this.current=e)}},ft=e=>`./models/${e}`,pt=ft(`RobotExpressive.glb`),mt={Walking:`Walking_A`,Running:`Running_A`,Jump:`Jump_Full_Short`,Wave:`Cheer`,Yes:`Interact`,No:`Hit_B`,ThumbsUp:`Cheer`,Dance:`Cheer`,Punch:`Unarmed_Melee_Attack_Punch_A`,Throw:`Throw`,Death:`Death_A`,StandUp:`Lie_StandUp`,Bark:`Bark`,SitDown:`Sit_Floor_Down`,SitIdle:`Sit_Floor_Idle`};function O(e,t){return{file:ft(`cast/${e}.glb`),height:t,opts:{anims:ft(`cast/anims.glb`),clips:mt,walkSpeed:.4*t,runSpeed:.75*t,maxRate:2.4}}}var ht=O(`retriever`,1.45),gt={toby:O(`hedgehog`,1.3),guard:O(`shepherd`,1.5),mina:O(`tabby`,1.4),hanul:O(`husky`,1.45),mori:O(`cat`,1.3),camel:O(`camel`,1.7),mom:O(`mom`,1.75),dad:O(`dad`,1.85),kid:O(`famkid`,1.25),gull:O(`gull`,1.2),isul:O(`doe`,1.55),owl:O(`owl`,1.35),pip:O(`child`,1.05),ora:O(`granny`,1.3),ru:O(`shrimp`,1.45),mill:O(`jindo`,1.45),nuul:O(`wolf`,1.45),mulgyeol:O(`wolf`,1.35),sol:O(`wolf`,1.5),byeol:O(`wolf`,1.3),saebyeok:O(`wolf`,1.4),smith:O(`bulldog`,1.4),dotori:O(`hamster`,1.1),kong:O(`hamster`,.9),raham:O(`lion_king`,1.7),sand:O(`fennec`,1.15),tok:O(`meerkat`,1),tik:O(`meerkat`,.95),eunbit:O(`wolf_silver`,1.6),yeoul:O(`fox`,1.2),saesun:O(`fawn`,.95),bau:O(`st_bernard`,1.55),beom:O(`tiger`,1.75),peng1:O(`penguin`,.8),peng2:O(`penguin`,.75),peng3:O(`penguin`,.7),peng1h:O(`penguin`,.8),peng2h:O(`penguin`,.75),peng3h:O(`penguin`,.7),mongsil:O(`samoyed`,1.35),jae:O(`jae_ash`,1.4),jae7:O(`jae`,1.4),f_toby:O(`hedgehog`,1.3),f_kong:O(`hamster`,.9),f_raham:O(`lion_king`,1.7),raham_g:O(`lion_king`,1.7),f_eunbit:O(`wolf_silver`,1.6),f_bau:O(`st_bernard`,1.55),f_guard:O(`shepherd`,1.5),f_beom:O(`tiger`,1.75),f_mina:O(`tabby`,1.4)},_t=O(`wolf_ash`,1.4),vt={wolf:{ash:_t,restored:O(`wolf`,1.4)},hamster:{ash:O(`hamster_ash`,.95),restored:O(`hamster`,.95)},lion:{ash:O(`lion_ash`,1.55),restored:O(`lion`,1.55)},wild:{ash:O(`wolf`,1.45),restored:O(`wolf`,1.45)},bear:{ash:O(`bear_ash`,1.75),restored:O(`bear`,1.75)},husky:{ash:O(`husky_ash`,1.45),restored:O(`husky`,1.45)}};[ht,_t,O(`wolf`,1.4),vt.hamster.ash,vt.lion.ash,vt.lion.restored,vt.bear.ash,vt.bear.restored,vt.husky.ash,vt.husky.restored,...Object.values(gt)].map(e=>e.file);var yt=.35,bt=200,xt=[Math.PI/2,2*Math.PI/3,5*Math.PI/6,Math.PI],St=30,Ct=100;function wt(e){return e.replace(/<b>Space<\/b>/g,`<b>행동</b>`).replace(/<b>1<\/b> 일반 모드로 바꾸면/g,`행동 버튼을 길게 눌러 <b>1 일반</b>으로 바꾸면`).replace(/Space를/g,`"행동" 버튼을`).replace(/Space/g,`"행동" 버튼`).replace(/\(R\)/g,`("짖기" 버튼)`).replace(/\(G\)/g,`("냄새" 버튼)`).replace(/은밀 모드\(4\)/g,`은밀 모드`)}var Tt=matchMedia(`(pointer: coarse)`).matches||new URLSearchParams(location.search).has(`touch`),Et=class{input;enabled=Tt;onFirstUse=()=>{};used=!1;potionShown=``;constructor(e){if(this.input=e,!this.enabled)return;document.body.classList.add(`touch`);let t=document.createElement(`div`);t.id=`touch`,t.innerHTML=`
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
      <div class="fan">${Le.map((e,t)=>`<div class="opt" data-mode="${e.id}" style="--c:${e.color}"><span>${t+1}</span>${e.label}</div>`).join(``)}</div>`,document.body.appendChild(t),this.setupStick(t.querySelector(`.stick`),t.querySelector(`.knob`));for(let e of t.querySelectorAll(`button[data-key]`))this.setupButton(e);this.actBtn=t.querySelector(`button.act`),this.fan=t.querySelector(`.fan`),this.setupAct(this.actBtn,this.fan),document.getElementById(`hud`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),document.getElementById(`hud`).classList.toggle(`open`)}),document.getElementById(`dialog`)?.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.input.setVirtual(`Space`,!0),setTimeout(()=>this.input.setVirtual(`Space`,!1),90)})}actBtn=null;fan=null;modeShown=``;get fanOpen(){return!!this.fan?.classList.contains(`open`)}setMode(e){if(!this.actBtn||e===this.modeShown)return;this.modeShown=e;let t=Le.find(t=>t.id===e);if(t){this.actBtn.querySelector(`small`).textContent=t.action.replace(/\(.*\)/,``),this.actBtn.style.setProperty(`--c`,t.color);for(let t of this.fan.querySelectorAll(`.opt`))t.classList.toggle(`cur`,t.dataset.mode===e)}}setupAct(e,t){let n=[...t.querySelectorAll(`.opt`)];n.forEach((e,t)=>{let n=xt[t];e.style.transform=`translate(-50%, -50%) translate(${Math.cos(n)*Ct}px, ${-Math.sin(n)*Ct}px)`});let r=-1,i=0,a=-1,o=0,s=0,c=(e,t)=>{let r=e-o,i=s-t;if(a=-1,Math.hypot(r,i)>St){let e=Math.atan2(i,r),t=1/0;xt.forEach((n,r)=>{let i=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)));i<t&&(t=i,a=r)}),t>.7&&(a=-1)}n.forEach((e,t)=>e.classList.toggle(`hot`,t===a))},l=()=>{t.classList.remove(`open`),document.getElementById(`touch`)?.classList.remove(`fanning`),n.forEach(e=>e.classList.remove(`hot`))};e.addEventListener(`pointerdown`,n=>{n.preventDefault(),r=n.pointerId;try{e.setPointerCapture(r)}catch{}e.classList.add(`on`),this.input.setVirtual(`Space`,!0),a=-1,clearTimeout(i),i=window.setTimeout(()=>{let n=e.getBoundingClientRect();o=n.left+n.width/2,s=n.top+n.height/2,t.style.left=`${o}px`,t.style.top=`${s}px`,t.classList.add(`open`),document.getElementById(`touch`)?.classList.add(`fanning`),navigator.vibrate?.(15)},bt)}),e.addEventListener(`pointermove`,e=>{e.pointerId===r&&t.classList.contains(`open`)&&c(e.clientX,e.clientY)});let u=n=>{if(n.pointerId===r){if(r=-1,clearTimeout(i),e.classList.remove(`on`),this.input.setVirtual(`Space`,!1),t.classList.contains(`open`)&&a>=0){let e=`Digit${a+1}`;this.input.setVirtual(e,!0),setTimeout(()=>this.input.setVirtual(e,!1),90)}l()}};e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u)}setPotions(e,t){if(!this.enabled)return;let n=`${e}/${t}`;if(n!==this.potionShown){this.potionShown=n;for(let[n,r]of[[`life`,e],[`magic`,t]]){let e=document.querySelector(`#touch .potion.${n}`);e&&(e.querySelector(`b`).textContent=String(r),e.classList.toggle(`empty`,r<=0))}}}setupButton(e){let t=e.dataset.key,n=n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add(`on`),this.input.setVirtual(t,!0)},r=()=>{e.classList.remove(`on`),this.input.setVirtual(t,!1)};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)}setupStick(e,t){let n=-1,r={ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1},i=(e,t)=>{let n={ArrowUp:t<-.35,ArrowDown:t>yt,ArrowLeft:e<-.35,ArrowRight:e>yt};for(let e of Object.keys(n))n[e]!==r[e]&&(r[e]=n[e],this.input.setVirtual(e,n[e]))},a=r=>{if(r.pointerId!==n)return;let a=e.getBoundingClientRect(),o=a.width/2,s=r.clientX-(a.left+o),c=r.clientY-(a.top+o),l=Math.hypot(s,c);l>o&&(s=s/l*o,c=c/l*o),t.style.transform=`translate(${s}px, ${c}px)`,i(s/o,c/o)};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),n=t.pointerId,e.setPointerCapture(n),this.used||(this.used=!0,this.onFirstUse()),a(t)}),e.addEventListener(`pointermove`,a);let o=e=>{e.pointerId===n&&(n=-1,t.style.transform=``,i(0,0))};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o)}},k=[{name:`빨강`,color:0xe8413c},{name:`주황`,color:0xf28c28},{name:`노랑`,color:0xf5d33b},{name:`초록`,color:5028442},{name:`파랑`,color:4034272},{name:`남색`,color:4149168},{name:`보라`,color:9457864}],Dt=[{n:1,heart:`그리움`,place:`토비의 정원`,flag:`done`},{n:2,heart:`자존심`,place:`바람 협곡`,flag:`ch2`},{n:3,heart:`기다림`,place:`바람 언덕`,flag:`done5`},{n:4,heart:`소속`,place:`옛 공장 터 · 깊은 숲`,flag:`ch4`},{n:5,heart:`책임`,place:`바닷가 마을 · 등대섬`,flag:`done3`},{n:6,heart:`희생`,place:`눈 덮인 산`,flag:`ch6`},{n:7,heart:`용서`,place:`구름 목장`,flag:`ch7`}],Ot=e=>Dt.map(t=>!!t.flag&&e(t.flag)),kt=new C(9080212),At=.45,jt=class{group=new y;bands=[];fill=k.map(()=>0);constructor(t){k.forEach((n,r)=>{let i=t-r*At-At/2,a=new f({color:kt.clone(),transparent:!0,opacity:.55,emissive:0,depthWrite:!1}),o=new e(new ae(i,At/2,6,64,Math.PI),a);o.scale.z=.5,o.renderOrder=2,this.group.add(o),this.bands.push(a)});let n=new f({color:0xe6e1d6,flatShading:!0}),r=t-k.length*At/2;for(let t of[-1,1]){let i=new e(new b(.9,1.15,.9,8),n);i.position.set(t*r,.2,0),i.castShadow=!0,this.group.add(i)}this.group.name=`rainbow-bridge`}setFill(e,t){this.fill[e]=t;let n=this.bands[e],r=new C(k[e].color);n.color.copy(kt).lerp(r,t),n.emissive.copy(r).multiplyScalar(.45*t),n.opacity=.55+.4*t}snap(e){k.forEach((t,n)=>this.setFill(n,+!!e[n]))}update(e,t){k.forEach((n,r)=>{let i=+!!t[r];if(this.fill[r]===i)return;let a=i>this.fill[r]?Math.min(i,this.fill[r]+e/1.5):i;this.setFill(r,a)})}},Mt={potionLife:`하트 물약`,potionMagic:`마법 물약 병`,tuft:`잿빛 털뭉치`},Nt=class{shells=0;bag={potionLife:0,potionMagic:0,tuft:0};snapshot(){return{shells:this.shells,bag:{...this.bag}}}restore(e){this.shells=e?.shells??0,this.bag={potionLife:0,potionMagic:0,tuft:0,...e?.bag??{}}}bagLabel(){return Object.keys(this.bag).filter(e=>this.bag[e]>0).map(e=>`${Mt[e]} ${this.bag[e]}`).join(` · `)}},Pt=(e,t,n)=>({...n,blocked:()=>e.has(t)?`이미 가지고 있다`:null,buy:()=>e.set(t)});function Ft(e,t){for(let t=0;t<k.length;t++)e.clear(`scarf:${t}`);e.clear(`scarf:rainbow`),t&&e.set(t)}var It=e=>(e.charCodeAt(e.length-1)-44032)%28==0?`${e}로`:`${e}으로`,Lt=(e,t)=>!!Dt[t].flag&&e.has(Dt[t].flag),Rt=e=>!e.has(`scarf:rainbow`)&&k.every((t,n)=>!e.has(`scarf:${n}`)),zt={nuul:{title:`너울의 물약 가게`,offers:(e,t)=>[{name:`하트 물약`,desc:`가방에 넣어 두었다가 Q로 마신다 — 생명력 +5`,price:5,buy:()=>e.bag.potionLife++},{name:`마법 물약 병`,desc:`가방에 넣어 두었다가 E로 마신다 — 마법 +6`,price:5,buy:()=>e.bag.potionMagic++},Pt(t,`has:necklace`,{name:`조개 목걸이`,desc:`바다가 지켜 주는 목걸이 — 최대 생명력 +2 (하나뿐)`,price:18})],bids:[{good:`tuft`,price:5},{good:`potionLife`,price:2},{good:`potionMagic`,price:2}]},smith:{title:`무쇠의 대장간`,offers:(e,t)=>[Pt(t,`has:hardball`,{name:`단단한 공`,desc:`테니스공 속에 쇠심을 넣는다 — 공에 맞으면 잿빛이 두 배로 털린다`,price:12}),Pt(t,`has:gloves`,{name:`가죽 어깨받이`,desc:`박치기가 묵직해진다 — 박치기 세기 +1`,price:10}),Pt(t,`has:boots`,{name:`가벼운 장화`,desc:`발이 가벼워진다 — 걷기 · 달리기 빠르기 +10%`,price:8})],bids:[{good:`tuft`,price:4}]},snack:{title:`도토리의 간식 가게`,offers:(e,t)=>[{name:`꿀 비스킷`,desc:`바로 먹는다 — 90초 동안 걷기 · 달리기 빠르기 +25%`,price:4,buy:()=>t.eat(`biscuit`)},{name:`구운 생선`,desc:`바로 먹는다 — 90초 동안 마법이 두 배 빨리 찬다`,price:4,buy:()=>t.eat(`fish`)},{name:`든든한 주먹밥`,desc:`바로 먹는다 — 생명력 · 마법을 가득 채운다`,price:8,buy:()=>t.eat(`riceball`)}],bids:[],noBids:`여긴 먹는 것만 팔아. 물건을 팔려면 너울이나 무쇠에게 가 봐!`},rebuild:{title:`콩의 들판 가꾸기`,offers:(e,t)=>[[`fix:sunflower`,`해바라기 밭`,`토비가 돌보는 정원 가운데 꽃밭에 해바라기를 심는다`,14],[`fix:bench`,`연못가 쉼터`,`정원 연못가에 쉬어 갈 벤치를 놓는다`,12],[`fix:lamp`,`다리 길 등불`,`정원 북쪽, 다리로 가는 길에 등불을 세운다`,20],[`fix:pots`,`바닷가 꽃 화분`,`바닷가 마을 집 앞에 꽃 화분을 놓는다`,18],[`fix:flowers`,`다리 발치 꽃길`,`구름 목장 가운데 길 양옆에 일곱 빛깔 꽃을 심는다`,30]].map(([e,n,r,i])=>({name:n,desc:r,price:i,blocked:()=>t.has(e)?`이미 했다 — 들판에 가서 보자`:null,buy:()=>t.set(e)})),bids:[],noBids:`여긴 들판을 가꾸는 데 조가비를 모으는 곳이야. 팔 것은 너울이나 무쇠에게!`},dye:{title:`오라 할머니의 목도리 물들이기`,offers:(e,t)=>[...k.map((e,n)=>({name:`${It(e.name)} 물들이기`,desc:`${Dt[n].n}장 「${Dt[n].heart}」에서 다리에 돌아온 빛깔`,price:8,blocked:()=>Lt(t,n)?t.has(`scarf:${n}`)?`지금 이 빛깔이다`:null:`아직 다리에 이 빛깔이 돌아오지 않았다`,buy:()=>Ft(t,`scarf:${n}`)})),{name:`무지개 줄무늬로 뜨기`,desc:`일곱 빛깔을 모두 넣어 줄무늬로 다시 뜬다`,price:25,blocked:()=>k.every((e,n)=>Lt(t,n))?t.has(`scarf:rainbow`)?`지금 이 무늬다`:null:`일곱 빛깔이 다 돌아와야 뜰 수 있다`,buy:()=>Ft(t,`scarf:rainbow`)},{name:`처음 빛깔(회색)로`,desc:`물을 빼서 처음 그대로`,price:1,blocked:()=>Rt(t)?`지금 회색이다`:null,buy:()=>Ft(t,null)}],bids:[],noBids:`할미는 물건을 사들이진 않는단다. 팔 것은 너울이나 무쇠에게 가져가렴.`},rescue:{title:`바우 구조대 물품`,offers:(e,t)=>[Pt(t,`has:whistle`,{name:`구조 호루라기`,desc:`구조대가 쓰는 호루라기 — 짖기를 더 자주(다시 짖기까지 1.6 → 1.1초)`,price:22}),Pt(t,`has:blanket`,{name:`구조대 담요`,desc:`어깨에 두르면 따뜻하다 — 생명력이 8초에 1씩 저절로 찬다`,price:26}),{name:`하트 물약`,desc:`가방에 넣어 두었다가 Q로 마신다 — 생명력 +5`,price:5,buy:()=>e.bag.potionLife++}],bids:[{good:`tuft`,price:5}]},sand:{title:`틱의 사막 잡화`,offers:(e,t)=>[Pt(t,`has:goggles`,{name:`모래 안경`,desc:`바람 속에서도 코와 눈이 맑다 — 냄새 맡기를 더 자주 · 더 멀리(3 → 1.5초, 18 → 26칸)`,price:20}),Pt(t,`has:amulet`,{name:`사막 부적`,desc:`햇빛을 머금은 돌 — 최대 마법 +2`,price:24}),{name:`마법 물약 병`,desc:`가방에 넣어 두었다가 E로 마신다 — 마법 +6`,price:5,buy:()=>e.bag.potionMagic++}],bids:[{good:`tuft`,price:4}]}},Bt=class{el;wallet;hooks;active=!1;tab=`buy`;sel=0;offers=[];bids=[];def=zt.nuul;openedAt=0;msg=``;title=``;constructor(e,t,n){this.el=e,this.wallet=t,this.hooks=n,e.addEventListener(`click`,e=>{if(!this.active)return;let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act;n===`close`?this.close():n===`buy`||n===`sell`?(this.tab=n,this.sel=0,this.render()):(this.sel=Number(n),this.trade())})}open(e){this.def=zt[e]??zt.nuul,this.offers=this.def.offers(this.wallet,this.hooks),this.bids=this.def.bids,this.title=this.def.title,this.tab=`buy`,this.sel=0,this.msg=e===`smith`?`쇠는 뜨거울 때 두드려야지. 뭐가 필요하냐?`:e===`snack`?`갓 구운 거야! 뭐 먹을래?`:`무엇이 필요해?`,this.active=!0,this.openedAt=performance.now(),this.el.classList.add(`show`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`)}update(e){if(!this.active||performance.now()-this.openedAt<250)return;let t=this.rows();if(e.wasPressed(`Escape`))return this.close();[`ArrowLeft`,`KeyA`,`ArrowRight`,`KeyD`].some(t=>e.wasPressed(t))&&(this.tab=this.tab===`buy`?`sell`:`buy`,this.sel=0),(e.wasPressed(`ArrowUp`)||e.wasPressed(`KeyW`))&&(this.sel=(this.sel+t-1)%t),(e.wasPressed(`ArrowDown`)||e.wasPressed(`KeyS`))&&(this.sel=(this.sel+1)%t),(e.wasPressed(`Space`)||e.wasPressed(`Enter`))&&this.trade(),this.render()}rows(){return Math.max(1,this.tab===`buy`?this.offers.length:this.bids.length)}trade(){let e=this.wallet;if(this.tab===`buy`){let t=this.offers[this.sel],n=t.blocked?.();if(n)return this.fail(n);if(e.shells<t.price)return this.fail(`조가비가 ${t.price-e.shells}개 모자라`);e.shells-=t.price,t.buy(),this.msg=this.def===zt.snack?`${t.name}, 맛있게 먹어!`:this.def===zt.smith?`${t.name}, 잘 써라. 단단히 만들었다.`:`${t.name}, 여기 있어! 고마워.`,this.hooks.sound(`pickup`)}else{let t=this.bids[this.sel];if(!t)return this.fail(this.def.noBids??`사들이는 물건이 없어`);if(e.bag[t.good]<=0)return this.fail(`${Mt[t.good]}이(가) 없는걸`);e.bag[t.good]--,e.shells+=t.price,this.msg=`${Mt[t.good]}, 조가비 ${t.price}개에 살게.`,this.hooks.sound(`blip`)}this.render()}fail(e){this.msg=e,this.hooks.sound(`deny`),this.render()}render(){let e=this.wallet,t=this.tab===`buy`?this.offers.map((t,n)=>{let r=t.blocked?.();return Vt(n,n===this.sel,t.name,t.desc,`${t.price}`,!!r||e.shells<t.price)}):this.bids.length?this.bids.map((t,n)=>Vt(n,n===this.sel,Mt[t.good],`가지고 있는 것 ${e.bag[t.good]}개`,`+${t.price}`,e.bag[t.good]<=0)):[`<div class="item dim"><div><small>${this.def.noBids??``}</small></div></div>`];this.el.innerHTML=`<div class="box">
      <div class="head">${this.title}<span class="purse">조가비 <b>${e.shells}</b></span></div>
      <div class="tabs"><span data-act="buy" class="${this.tab===`buy`?`on`:``}">사기</span><span data-act="sell" class="${this.tab===`sell`?`on`:``}">팔기</span></div>
      <div class="list">${t.join(``)}</div>
      <div class="msg">${this.msg}</div>
      <div class="help">${Tt?`줄을 눌러 <b>${this.tab===`buy`?`사기`:`팔기`}</b> · 위 탭으로 사기 · 팔기 바꾸기 · <b data-act="close">닫기</b>`:`<b>← →</b> 사기 · 팔기 <b>↑ ↓</b> 고르기 <b>Space</b> ${this.tab===`buy`?`사기`:`팔기`} <b data-act="close">Esc</b> 닫기`}</div>
    </div>`}};function Vt(e,t,n,r,i,a){return`<div class="item${t?` on`:``}${a?` dim`:``}" data-act="${e}">
    <div><b>${n}</b><small>${r}</small></div><span class="price">조가비 ${i}</span></div>`}var Ht=.13,Ut=-16,Wt=11,Gt=3,Kt=.72;function qt(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);t.fillStyle=`#cfe33e`,t.fillRect(0,0,128,64);for(let e=0;e<700;e++)t.fillStyle=Math.random()<.5?`rgba(255,255,190,0.35)`:`rgba(120,140,20,0.25)`,t.fillRect(Math.random()*128,Math.random()*64,1,1);t.strokeStyle=`#f6f8ea`,t.lineWidth=5,t.beginPath();for(let e=0;e<=128;e++){let n=64*(.5+.3*Math.sin(e/128*Math.PI*4));e===0?t.moveTo(e,n):t.lineTo(e,n)}t.stroke();let n=new ye(e);return n.colorSpace=te,n}var Jt=class{object=new y;state=`held`;pos=new v;vel=new v;bounces=0;maxBounces=0;time=0;trail=[];history=[];core;onHitCrate=()=>{};hitTest=()=>!1;onHitTarget=()=>{};onSplash=()=>{};onBounce=()=>{};constructor(){let t=new e(new w(Ht,16,12),new f({map:qt(),emissive:3818512}));t.castShadow=!0,this.core=t;let n=new e(new _(Ht*1.7,1),new x({color:0xe8f56a,transparent:!0,opacity:.12,depthWrite:!1})),r=new d(0xffd96a,2.5,3.5,2);this.object.add(t,n,r),this.object.visible=!1;for(let t=0;t<6;t++){let n=new e(new _(Ht*(.8-t*.1),1),new x({color:0xe6f27a,transparent:!0,opacity:.45-t*.07,depthWrite:!1}));n.visible=!1,this.trail.push(n)}}get objects(){return[this.object,...this.trail]}get ready(){return this.state===`held`}get stateLabel(){return this.state===`held`?`손에 있음`:this.state===`flying`?`날아가는 중`:`돌아오는 중`}reset(){this.state=`held`,this.history=[],this.object.visible=!1;for(let e of this.trail)e.visible=!1}touch(e,t,n){e.isCrate(t,n)?this.onHitCrate(t,n):e.isTarget(t,n)&&this.onHitTarget(t,n)}throw(e,t,n,r){this.state===`held`&&(this.pos.copy(e),this.vel.set(t*r.speed,r.up,n*r.speed),this.bounces=0,this.maxBounces=r.bounces,this.time=0,this.state=`flying`,this.history=[],this.object.visible=!0)}update(e,t,n){if(this.state===`held`){this.object.visible=!1;for(let e of this.trail)e.visible=!1}else{if(this.state===`flying`){let n=Math.max(1,Math.ceil(this.vel.length()*e/.08));for(let r=0;r<n&&this.state===`flying`;r++)this.step(e/n,t);this.time+=e,this.time>Gt&&(this.state=`returning`)}else{let t=n.clone().sub(this.pos),r=t.length();r<.3?this.state=`held`:this.pos.addScaledVector(t.normalize(),Math.min(r,Wt*e))}if(this.state===`flying`){let t=Math.hypot(this.vel.x,this.vel.z);if(t>.01){let n=new v(this.vel.z,0,-this.vel.x).normalize();this.core.rotateOnWorldAxis(n,t*e/Ht)}}this.object.position.copy(this.pos),this.history.unshift(this.pos.clone()),this.history.length>this.trail.length*2&&this.history.pop(),this.trail.forEach((e,t)=>{let n=this.history[(t+1)*2];e.visible=!!n&&this.state!==`held`,n&&e.position.copy(n)})}}step(e,t){this.vel.y+=Ut*e;let n=this.pos.clone().addScaledVector(this.vel,e);if(this.hitTest(n)){this.pos.copy(n),this.state=`returning`;return}let r=(e,r)=>t.ballTop(e,r)>n.y-Ht+.02,i=n.x+Math.sign(this.vel.x)*Ht,a=n.z+Math.sign(this.vel.z)*Ht,o=r(i,this.pos.z),s=r(this.pos.x,a),c=!o&&!s&&r(i,a);(o||s||c)&&this.onBounce(n,Math.hypot(this.vel.x,this.vel.z)),(o||c)&&(this.touch(t,i,c?a:this.pos.z),this.vel.x*=-.8,n.x=this.pos.x),(s||c)&&(this.touch(t,c?i:this.pos.x,a),this.vel.z*=-.8,n.z=this.pos.z);let l=t.ballTop(n.x,n.z);if(n.y-Ht<l&&this.vel.y<0){if(t.isWater(n.x,n.z)&&l===-.12){this.onSplash(n.clone().setY(ke)),this.pos.copy(n),this.state=`returning`;return}this.touch(t,n.x,n.z),n.y=l+Ht,this.onBounce(n,-this.vel.y),this.vel.y=-this.vel.y*Kt,this.vel.x*=.92,this.vel.z*=.92,this.bounces++,(this.bounces>this.maxBounces||Math.abs(this.vel.y)<1)&&(this.state=`returning`)}this.pos.copy(n)}},Yt=class{group=new y;particles=[];shardGeo=new T(.16,.06,.12);dropGeo=new _(.05,0);puffGeo=new _(.12,1);scentTrail(t,n){let r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.max(4,Math.min(24,Math.round(r*1.6)));for(let r=1;r<=i;r++){let a=r/i,o=new v(t.x+(n.x-t.x)*a,.55+Math.sin(a*Math.PI)*.5,t.z+(n.z-t.z)*a),s=new x({color:r%2?0xd8f27a:0xffe08a,transparent:!0,depthWrite:!1,fog:!1}),c=new e(this.dropGeo,s);c.scale.setScalar(1.6),this.spawn(c,o,new v((Math.random()-.5)*.2,.25,(Math.random()-.5)*.2),1.6+a*2.2,-.01,!0)}for(let t=0;t<10;t++){let r=new x({color:0xe8f59a,transparent:!0,depthWrite:!1,fog:!1}),i=t/10*Math.PI*2;this.spawn(new e(this.dropGeo,r),new v(n.x,.5,n.z),new v(Math.cos(i)*.5,.9,Math.sin(i)*.5),3.5,-.02,!0)}}sparkle(t){for(let n=0;n<6;n++){let r=new x({color:n%3?0xffe28a:0xffffff,transparent:!0,depthWrite:!1,fog:!1}),i=Math.random()*Math.PI*2,a=t.clone().add(new v(Math.cos(i)*.4,.1+Math.random()*.5,Math.sin(i)*.4));this.spawn(new e(this.dropGeo,r),a,new v(Math.cos(i)*.2,.8+Math.random()*.8,Math.sin(i)*.2),1.4+Math.random()*.6,-.02,!0)}}rings=[];ringGeo=new s(.86,1,48).rotateX(-Math.PI/2);crateBurst(t){for(let n=0;n<14;n++){let r=new f({color:n%3?0xb07a3c:7226912,transparent:!0}),i=new v((Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*5);this.spawn(new e(this.shardGeo,r),t,i,1.1)}}splash(t){for(let n=0;n<12;n++){let n=new x({color:0xbfe6ff,transparent:!0}),r=Math.random()*Math.PI*2,i=new v(Math.cos(r)*1.2,2.5+Math.random()*2,Math.sin(r)*1.2);this.spawn(new e(this.dropGeo,n),t,i,.6)}}ashLift(t){for(let n=0;n<26;n++){let r=new x({color:n%2?7040629:0x9a9ca3,transparent:!0,depthWrite:!1}),i=Math.random()*Math.PI*2,a=.6+Math.random()*1.4,o=t.clone().add(new v(Math.cos(i)*.25,.2+Math.random()*1.1,Math.sin(i)*.25)),s=new e(this.puffGeo,r);s.scale.setScalar(.6+Math.random()*.9),this.spawn(s,o,new v(Math.cos(i)*a,.4+Math.random()*.8,Math.sin(i)*a),1.3+Math.random()*.5,-.04,!0)}for(let n=0;n<16;n++){let r=new x({color:n%3?0xffe28a:0xffffff,transparent:!0,depthWrite:!1}),i=Math.random()*Math.PI*2,a=t.clone().add(new v(Math.cos(i)*.35,.1+Math.random()*.4,Math.sin(i)*.35));this.spawn(new e(this.dropGeo,r),a,new v(Math.cos(i)*.3,1.4+Math.random()*1.2,Math.sin(i)*.3),1.2+Math.random()*.6,-.02,!0)}}barkRing(t,n){for(let[r,i]of[[0,0xffd479],[.12,0xffffff]]){let a=new x({color:i,transparent:!0,opacity:.8,depthWrite:!1,side:2}),o=new e(this.ringGeo,a);o.position.set(t.x,t.y+.08,t.z),o.scale.setScalar(.01),this.group.add(o),this.rings.push({mesh:o,t:-r,dur:.45,radius:n})}}clear(){for(let e of this.particles)this.group.remove(e.mesh),e.mesh.material.dispose();this.particles=[];for(let e of this.rings)this.group.remove(e.mesh),e.mesh.material.dispose();this.rings=[]}update(e){this.rings=this.rings.filter(t=>{t.t+=e;let n=Math.max(0,t.t/t.dur);return t.mesh.scale.setScalar(Math.max(.01,t.radius*Math.min(1,n))),t.mesh.material.opacity=.8*(1-Math.min(1,n)),n<1||(this.group.remove(t.mesh),t.mesh.material.dispose(),!1)});for(let t of this.particles)t.life-=e,t.vel.y-=14*t.grav*e,t.airy&&t.vel.multiplyScalar(Math.exp(-e*1.8)),t.mesh.position.addScaledVector(t.vel,e),!t.airy&&t.mesh.position.y<.03&&(t.mesh.position.y=.03,t.vel.multiplyScalar(.6)),t.mesh.rotation.x+=t.spin.x*e,t.mesh.rotation.z+=t.spin.z*e,t.mesh.material.opacity=Math.min(1,t.life/(t.maxLife*.4));let t=this.particles.filter(e=>e.life<=0);for(let e of t)this.group.remove(e.mesh),e.mesh.material.dispose();this.particles=this.particles.filter(e=>e.life>0)}spawn(e,t,n,r,i=1,a=!1){e.position.copy(t),e.castShadow=!a,this.group.add(e);let o=new v(Math.random()*10,0,Math.random()*10);this.particles.push({mesh:e,vel:n,spin:o,life:r,maxLife:r,grav:i,airy:a})}},Xt=[`heart`,`flask`,`shell`,`tuft`],Zt=.6,Qt=class{group=new y;list=[];spawn(e,t,n,r=0){let i=e===`shell`?$t():e===`tuft`?en():e===`key`?tn():e===`pearl`?ln():e===`heart`?nn():e===`flask`?rn():e===`lens`?cn():e===`chip`?on():e===`bell`?sn():e===`ring`?an():un(),a=new v(t,r+.45,n);i.position.copy(a),i.scale.setScalar(.001),this.group.add(i),this.list.push({id:e,mesh:i,base:a,grow:0,t:Math.random()*6})}update(e){for(let t of this.list){t.t+=e,t.grow=Math.min(1,t.grow+e*3);let n=1+Math.sin(t.grow*Math.PI)*.4;t.mesh.scale.setScalar(t.grow*n),t.mesh.rotation.y=t.t*2,t.mesh.position.y=t.base.y+Math.sin(t.t*3)*.08}}hasNear(e,t,n=.35){return this.list.some(r=>Math.hypot(r.base.x-e,r.base.z-t)<n)}snapshot(){return this.list.map(e=>({id:e.id,at:[e.base.x,e.base.z]}))}clear(){for(let e of this.list)this.group.remove(e.mesh);this.list=[]}take(e){let t=this.list.findIndex(t=>t.grow>.6&&Math.hypot(t.base.x-e.x,t.base.z-e.z)<Zt&&Math.abs(t.base.y-.45-e.y)<1);if(t<0)return null;let[n]=this.list.splice(t,1);return this.group.remove(n.mesh),n.id}};function $t(){let t=new y,n=new p({color:0xffc9b0,roughness:.45,emissive:3807760,side:2}),r=new e(new ue(.17,12,Math.PI*.15,Math.PI*.7),n);r.rotation.x=-.35;let i=new p({color:0xe8957a});for(let t=0;t<5;t++){let n=new e(new T(.012,.15,.012),i),a=Math.PI*(.25+t*.125);n.position.set(Math.cos(a)*.08,Math.sin(a)*.08,.005),n.rotation.z=a-Math.PI/2,r.add(n)}return t.add(r),A(t)}function en(){let t=new y,n=new p({color:9277592,roughness:1});for(let[r,i,a]of[[-.06,0,.1],[.06,.02,.09],[0,.08,.08]]){let o=new e(new _(a,1),n);o.position.set(r,i,0),t.add(o)}return A(t)}function A(e){return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}function tn(){let t=new y,n=new p({color:0xf2c14e,metalness:.6,roughness:.3,emissive:4862720}),r=new e(new ae(.11,.035,6,12),n);r.position.y=.16;let i=new e(new T(.05,.3,.05),n);i.position.y=-.05;let a=new e(new T(.1,.04,.05),n);a.position.set(.06,-.16,0);let o=a.clone();return o.position.y=-.09,t.add(r,i,a,o),A(t)}function nn(){let t=new y,n=new p({color:0xff4d6a,emissive:6950688,roughness:.4});for(let r of[-.07,.07]){let i=new e(new w(.09,12,8),n);i.position.set(r,.05,0),t.add(i)}let r=new e(new S(.155,.2,12),n);return r.rotation.z=Math.PI,r.position.y=-.08,t.add(r),A(t)}function rn(){let t=new y,n=new e(new w(.12,12,10),new p({color:5213439,emissive:1060986,transparent:!0,opacity:.85,roughness:.1})),r=new e(new b(.04,.05,.12,8),new p({color:0xd8e6ff}));r.position.y=.15;let i=new e(new b(.045,.045,.05,8),new f({color:9067051}));return i.position.y=.23,t.add(n,r,i),A(t)}function an(){let t=new y,n=new e(new ae(.13,.035,8,20),new p({color:0xf2c14e,metalness:.7,roughness:.25})),r=new e(new h(.07),new p({color:5941503,emissive:1723018}));return r.position.y=.16,t.add(n,r,new d(9095423,1.8,2.5,2)),A(t)}function on(){let t=new y,n=new e(new b(.15,.15,.03,24),new p({color:0xc9ced6,metalness:.7,roughness:.35,emissive:2303531}));n.scale.z=1.35;let r=new e(new ae(.05,.012,8,16),new p({color:0xd8dde4,metalness:.8}));r.rotation.x=Math.PI/2,r.position.z=-.24;let i=new e(new ae(.17,.025,6,24,Math.PI*1.3),new p({color:0xb8322a}));return i.rotation.x=Math.PI/2,i.position.z=-.42,t.add(n,r,i),t.rotation.x=.5,t.add(new d(9109418,1.5,2.5,2)),A(t)}function sn(){let t=new y,n=new p({color:0xd9a63a,metalness:.75,roughness:.3,emissive:3811848}),r=new e(new b(.06,.15,.22,16,1,!0),n);r.material.side=2;let i=new e(new w(.06,12,8),n);i.position.y=.11;let a=new e(new w(.035,8,6),n);a.position.y=-.1;let o=new e(new ae(.06,.015,6,14),new p({color:0xc0392b}));return o.position.y=.19,t.add(r,i,a,o,new d(0xffd27a,1.5,2.5,2)),A(t)}function cn(){let t=new y,n=new e(new b(.17,.17,.08,20),new p({color:0xbfe8ff,emissive:3828360,transparent:!0,opacity:.85,roughness:.05}));n.rotation.x=Math.PI/2;let r=new e(new ae(.18,.03,6,20),new p({color:0xf2c14e,metalness:.6,roughness:.3}));return t.add(n,r,new d(0xcfefff,2,3,2)),A(t)}function ln(){let t=new y,n=new e(new w(.2,10,6,0,Math.PI*2,0,Math.PI/2),new p({color:0xf0b8a0,roughness:.6,side:2,flatShading:!0}));n.rotation.x=Math.PI,n.scale.y=.5;let r=new e(new w(.1,16,12),new p({color:0xffffff,emissive:8952234,metalness:.3,roughness:.1}));return r.position.y=.04,t.add(n,r,new d(0xdfefff,2,3,2)),A(t)}function un(){let t=new y,n=new e(new h(.18,0),new p({color:0xff6a5a,emissive:9445400,metalness:.2,roughness:.15,flatShading:!0}));return n.scale.y=1.4,t.add(n,new d(0xff8a70,1.5,2.5,2)),A(t)}var dn=38,fn=class{pages=[];shown=0;el;nameEl;textEl;speaker=null;onType=()=>{};constructor(e){this.el=e,this.el.innerHTML=`<div class="name"></div><div class="text"></div><div class="more">${Tt?`눌러서 ▶`:`Space ▶`}</div>`,this.nameEl=this.el.querySelector(`.name`),this.textEl=this.el.querySelector(`.text`)}get active(){return this.pages.length>0}open(e,t,n,r){this.speaker=e,this.pages.push(...r.map(e=>({name:t,color:n,text:e}))),this.pages.length===r.length&&(this.shown=0),this.el.classList.add(`show`),this.render()}update(e,t){if(!this.active)return;let n=this.pages[0],r=this.shown>=n.text.length;if(t.wasPressed(`Space`)||t.wasPressed(`Enter`)){if(!r)this.shown=n.text.length;else if(this.pages.shift(),this.shown=0,!this.active){this.el.classList.remove(`show`),this.speaker=null;return}}else if(!r){let t=Math.floor(this.shown/3);this.shown=Math.min(n.text.length,this.shown+e*dn),Math.floor(this.shown/3)!==t&&this.onType()}this.render()}close(){this.pages=[],this.shown=0,this.speaker=null,this.el.classList.remove(`show`)}render(){let e=this.pages[0];e&&(this.nameEl.textContent=e.name,this.nameEl.style.color=e.color,this.textEl.textContent=e.text.slice(0,Math.floor(this.shown)),this.el.classList.toggle(`ready`,this.shown>=e.text.length))}},pn=class{rules;host;flags=new Set;queue=[];done=new Set;constructor(e,t){this.rules=e,this.host=t}fire(e){let t=this.rules.find(t=>t.on===e&&!(t.once&&this.done.has(t))&&this.check(t.if));return t?(this.done.add(t),this.queue.push(...t.do),this.run(),!0):!1}listens(e){return this.rules.some(t=>t.on===e)}update(){this.run()}snapshot(){return{flags:[...this.flags],done:[...this.done].filter(e=>e.once).map(e=>e.id)}}restore(e){this.flags.clear();for(let t of e.flags)this.flags.add(t);this.done.clear();let t=new Map(this.rules.map(e=>[e.id,e]));for(let n of e.done){let e=t.get(n);e&&this.done.add(e)}this.queue=[]}check(e=[]){return e.every(e=>e.startsWith(`!`)?!this.flags.has(e.slice(1)):this.flags.has(e))}run(){for(;this.queue.length&&!this.host.busy();){let e=this.queue.shift();`say`in e?this.host.say(e.say,e.lines):`set`in e?this.flags.add(e.set):`clear`in e?this.flags.delete(e.clear):`toast`in e?this.host.toast(e.toast):`spawn`in e?this.host.spawn(e.spawn,e.at[0],e.at[1]):`open`in e?this.host.open(e.open[0],e.open[1]):`emote`in e?this.host.emote(e.emote,e.clip):`go`in e?this.host.go(e.go,e.at[0],e.at[1],e.heading??0,e.via):`time`in e?this.host.setTime(e.time):`melody`in e?this.host.melody(e.melody):`unlight`in e?this.host.unlight():`shop`in e?this.host.shop(e.shop):`shells`in e?this.host.shells(e.shells):`howl`in e?this.host.howl():`sled`in e?this.host.sled(e.sled):`finale`in e&&this.host.finale()}}},mn=Object.assign({"./cave.yaml":`# 바닷가 동굴(cave) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 37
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
  - id: cave.pickup:pearl
    on: pickup:pearl
    do:
      - set: has:pearl
      - toast: 바다 진주를 얻었다
`,"./cloudfield.yaml":`# 구름 목장(cloudfield) 장면 규칙 — 38단계. 7장 「용서」(보라), 마지막 장.
# version: 규칙 판 번호. id는 저장의 열쇠라 바꾸지 않는다(README "규칙 YAML · 저장 하위 호환").
version: 48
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
  - id: cloudfield.talk:mongsil
    on: talk:mongsil
    if: [ch7]
    do:
      - say: mongsil
        lines:
          - 다리가 다 빛나! 일곱 빛깔이야.
          - 건너, 보리. 다들 다리 앞에서 기다려.
  - id: cloudfield.talk:mongsil#2
    on: talk:mongsil
    if: [c7met]
    do:
      - say: mongsil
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
        lines:
          - …아직도 안 갔나.
          - 말로 꼬드기려는 거면 그만둬. 다들 처음엔 그렇게 말했어.
  - id: cloudfield.talk:jae#2
    on: talk:jae
    do:
      - say: jae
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
  - id: cloudfield.sit:jaeside
    on: sit:jaeside
    if: [c7met, "!ch7"]
    do:
      - say: me
        lines:
          - (아무 말 없이 재 곁에 앉았다. 바람이 차다. 재의 털이 떨린다.)
      - say: jae
        lines:
          - …왜 안 가.
      - say: me
        lines:
          - (대답 대신 조금 더 가까이 앉았다. 어깨가 닿았다.)
      - say: jae
        lines:
          - …이상하네. 따뜻해.
          - 나도… 이름이 있었어. 아무도 불러 주지 않아서 잊어버렸지만.
      - say: me
        lines:
          - 재. 범 할아버지가 그랬어. 기다리는 자가 있다고.
          - 토비도, 라함도, 은빛도, 바우도… 다리 앞에서 네 이름을 불러 줄 거야. 나도.
      - say: jae
        lines:
          - …미안해. 다리를 덮어서. 모두를 미워해서.
          - 같이… 건너 줄래?
      - set: ch7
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
  - id: cloudfield.talk:jae7#2
    on: talk:jae7
    if:
      - "crossed"
    do:
      - say: jae7
        lines:
          - "다녀왔구나. …저 너머, 생각보다 따뜻하지?"
          - "나는 여기 조금 더 있을래. 아직 잿빛에 갇힌 녀석들이 있을지도 모르니까. 네가 그랬던 것처럼."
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
`,"./desert.yaml":`# 바람 협곡(desert) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 50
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
        lines:
          - 보리! 라함님한테 들었어. 고마워!
          - 답례로 사막여우의 비밀을 알려 줄게. 사막에선 눈보다 코가 지도야.
          - 숨을 짧게 세 번, 킁킁킁. 그리고 바람 속에서 제일 진한 냄새 하나만 붙잡아.
          - 숨겨진 조가비든 떨어진 물건이든, 냄새가 길을 그려 줄 거야.
      - emote: sand
        clip: Yes
      - set: has:sniff
      - toast: '냄새 맡기를 배웠다! — G (터치: "냄새" 버튼 · 게임패드: LT)'
  - id: desert.talk:sand#2
    on: talk:sand
    if:
      - ch2
    do:
      - say: sand
        lines:
          - 라함님이 요즘 웃으셔! 사자들이 다 돌아왔거든.
          - 왕이 "고맙다"고 하는 거, 나 처음 들었어. 히히.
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
  - id: desert.talk:raham
    on: talk:raham
    if:
      - ch2
    do:
      - say: raham
        lines:
          - …부탁하는 것도 용기더구나. 늦게 배웠다.
          - 오늘도 내 무리는 오아시스에서 물을 마신다. 네 덕이다, 보리.
  - id: desert.talk:raham#2
    on: talk:raham
    if: *a1
    do:
      - say: raham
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
      - toast: ★ 2장 「자존심」 완료! — 라함이 처음으로 고맙다고 말했다
      - shells: 8
  - id: desert.talk:raham#3
    on: talk:raham
    if:
      - c2path
    do:
      - say: raham
        lines:
          - …협곡에 들어가려는 걸 안다. 쓸데없는 짓이다.
          - ……
          - …바람이 거세다. 불빛에서 눈을 떼지 마라.
  - id: desert.talk:raham#4
    on: talk:raham
    do:
      - say: raham
        lines:
          - 멈춰라. 너는 누구냐. …개로군.
          - 내 무리의 일은 내가 해결한다. 사자의 왕은 누구에게도 고개 숙이지 않는다.
          - 돌아가라.
      - set: c2raham
      - set: c2q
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
  - id: desert.talk:camel
    on: talk:camel
    if:
      - "camel:done"
    do:
      - say: camel
        lines:
          - "딸랑, 딸랑… 이 소리가 있어야 모래바람 속에서도 길을 잃지 않는단다."
          - "언덕에 올라가 보렴. 사막 끝까지 보이지. 바람이 좋은 날엔 저 무지개 다리도 보인단다."
  - id: desert.talk:camel#2
    on: talk:camel
    if:
      - "has:bell"
    do:
      - emote: camel
        clip: Yes
      - say: camel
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
`,"./dream.yaml":`# 꿈 — 보리가 살던 집(dream) 장면 규칙 — 77단계
version: 55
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
        lines:
          - "또 와 줘. 꿈에서라도. …보리야, 사랑해."
      - set: dream1
      - toast: 꿈에서 가족을 만났다 — 아이가 웃으며 손을 흔든다
      - go: pip_house
        at: [2.5, 3.6]
        heading: 0
`,"./factory.yaml":`# 옛 공장 터(factory) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 37
scene: factory
rules:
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
`,"./forest.yaml":`# 깊은 숲(forest) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 49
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
  - id: forest.defeat:bear1
    on: defeat:bear1
    do:
      - toast: 곰의 잿빛이 걷혔다 — 동쪽 바위의 은빛에게 돌아가자
  - id: forest.talk:yeoul
    on: talk:yeoul
    if:
      - ch4
    do:
      - say: yeoul
        lines:
          - 은빛 무리에 개가 들다니! 숲 동물들이 다 수군거려. 좋은 쪽으로, 히히.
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
          - 잿빛 곰은 남쪽 빈터다.
          - 우리 무리는 잿빛이 두렵다. …부끄럽지만 사실이다.
  - id: forest.talk:eunbit#4
    on: talk:eunbit
    if:
      - c4pass
    do:
      - say: eunbit
        lines:
          - …파수꾼 눈을 피해 왔다고? 개 치고는 제법이군.
          - 하지만 발이 조용한 것만으로 무리가 되지는 않는다.
          - 남쪽 빈터에서 잿빛에 물든 곰이 아기 사슴을 몰아붙이고 있다.
          - 우리는 잿빛이 두렵다. 너는 어떤가, 사람의 개.
      - set: c4bear
  - id: forest.talk:eunbit#5
    on: talk:eunbit
    do:
      - say: eunbit
        lines:
          - …누구냐. 파수꾼은 뭘 하고 있었지.
  - id: forest.talk:saesun
    on: talk:saesun
    if:
      - freed:bear1
    do:
      - say: saesun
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
`,"./garden.yaml":`# 토비의 정원(garden) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 51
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
  - id: garden.start
    on: start
    once: true
    do:
      - say: me
        lines:
          - …여기가 어디지?
          - 몸이 가볍다. 늘 시리던 뒷다리가 하나도 아프지 않다.
          - 북쪽 하늘에 커다란 무지개가 걸려 있다. 그런데… 빛깔이 다 바래 회색이다.
          - (저기 고슴도치가 꽃을 돌보고 있다. 말을 걸어 보자.)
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
  - id: garden.talk:toby#9
    on: talk:toby
    if:
      - "crossed"
    do:
      - say: toby
        lines:
          - 다리를 건넜다며? 빛의 언덕 바람이 여기까지 불어와. 꽃들이 다 그쪽으로 고개를 돌리더라.
          - 언제든 들러. 너 덕분에 이 정원은 다시 빛깔이 있어.
  - id: garden.talk:toby#10
    on: talk:toby
    if:
      - "ch7"
    do:
      - say: toby
        lines:
          - 일곱 빛깔이 다 돌아왔어! 여기서도 다리가 환하게 보여.
          - 재를 데리고 다리 발치로 가 봐. 다들 거기서 기다리고 있대.
  - id: garden.talk:toby#11
    on: talk:toby
    if:
      - "done"
      - "ch2"
      - "done5"
      - "ch4"
      - "done3"
      - "ch6"
    do:
      - say: toby
        lines:
          - 다리에 여섯 빛깔이 모였어. 정원 북쪽 끝 잿빛 소용돌이가 엷어졌대.
          - 마지막 보라는… 아마 아직 마음을 닫고 있는 누군가에게 있을 거야.
  - id: garden.talk:toby#12
    on: talk:toby
    if:
      - "done"
      - "ch2"
      - "!done2"
    do:
      - say: toby
        lines:
          - 라함이 고맙다고 했다며? 그 사자가! 사막 바람이 다 놀랐겠다.
          - 동쪽 바닷가 마을에도 가 봤니? 어부 미나가 기다리고 있을 거야.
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
      - emote: toby
        clip: ThumbsUp
      - say: toby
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
        lines:
          - …이제 괜찮아. 그 아이도 언젠가 여기 올 거야.
          - 그때까지 씩씩하게 기다릴래. 해바라기씨도 모아 두고!
          - "있지, 기다리는 동안 들판을 예쁘게 가꾸고 싶어. 조가비를 보태 주면 해바라기도 심고 등불도 세울 거야!"
      - shop: rebuild
  - id: garden.talk:kong#2
    on: talk:kong
    do:
      - say: kong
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
`,"./harbor.yaml":`# 바닷가 마을(harbor) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 53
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
  - id: harbor.arrive
    on: arrive
    once: true
    do:
      - say: me
        lines:
          - 바다 냄새! 부두 끝에 누가 서 있다.
  # 55단계: 뒤 장을 마친 뒤 미나 — 다리를 건넌 뒤 · 6장(등대 뒤)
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
        lines:
          - 눈 덮인 산에서 아기 펭귄들을 구했다며? 구조대장 바우가 고맙다고 말린 생선을 한 상자 보내왔어!
          - …아, 섬에 가고 싶으면 말만 해.
  - id: harbor.talk:mina
    on: talk:mina
    if:
      - done3
    do:
      - say: mina
        lines:
          - 어젯밤 등대 불빛 봤어? 이제 밤에도 배를 띄울 수 있어. 정말 고마워!
          - "참, 그 회색 목도리! 핍네 집 오라 할머니는 뜨개질 솜씨가 좋아. 다리에 돌아온 빛깔로 물들여 달라고 해 봐."
  - id: harbor.talk:mina#2
    on: talk:mina
    if:
      - done2
    do:
      - say: mina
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
  - id: harbor.talk:pip
    on: talk:pip
    if:
      - has:charm
    do:
      - say: pip
        lines:
          - 그거 할머니 부적이지? 할머니가 아끼던 건데! 잘 어울려.
  - id: harbor.talk:pip#2
    on: talk:pip
    if:
      - done2
    do:
      - say: pip
        lines:
          - 물고기가 돌아왔어! 너 진짜 최고야!
          - 할머니가 너 보고 싶대. 우리 집은 마을 왼쪽 위 큰 집이야!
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
`,"./island.yaml":`# 등대섬(island) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 52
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
  - id: island.talk:byeol
    on: talk:byeol
    if:
      - done3
    do:
      - say: byeol
        lines:
          - 루 아저씨한테 렌즈 닦는 법을 배우고 있어. 매일 반짝반짝하게!
          - 밤에 등대 불빛이 돌면 꼭 바다를 봐 줘. 내가 닦은 빛이야.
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
  - id: island.talk:ru#6
    on: talk:ru
    if:
      - "crossed"
    do:
      - say: ru
        lines:
          - 다리를 건넜다고? 등대 꼭대기에서 보니 하늘 끝까지 빛깔이 이어져 있더군.
          - 길 잃은 배가 있으면 이 불빛이, 길 잃은 마음이 있으면 그 다리가 길잡이가 되겠지.
  - id: island.talk:ru
    on: talk:ru
    if:
      - has:ring
    do:
      - say: ru
        lines:
          - 그 반지, 자네한테 더 잘 어울리는구먼. 밤마다 등대 불이 바다를 비춘다네. 고맙네!
  - id: island.talk:ru#2
    on: talk:ru
    if:
      - done3
    do:
      - say: ru
        lines:
          - 밤마다 등대 불이 바다를 비춘다네. 고맙네!
          - 참, 등대 안 위층에 내가 젊을 때 끼던 마법 반지가 있네. 옛 발판 장치를 풀면 문이 열리지. 가져가게.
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
        lines:
          - 오오, 내 렌즈! 흠집 하나 없구먼.
          - 오늘 밤부터 다시 불을 켤 수 있겠네. 정말 고맙네, 젊은이.
          - 등대지기는 불이 꺼져도 자리를 지키는 법이지. 자네 덕에 다시 내 몫을 하게 됐네.
          - "그리고 하나 더. 바닷가에 살려면 헤엄 정도는 알아야지. 물을 무서워 말게 — 개는 원래 헤엄을 잘 친다네."
      - clear: has:lens
      - set: done3
      - set: has:swim
      - toast: "헤엄을 배웠다! — 물에 들어가면 헤엄친다(느리지만 잿빛 늑대는 따라오지 못한다)"
      - time: 19.3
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
`,"./lighthouse.yaml":`# 등대 안(lighthouse) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 37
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
`,"./pip_house.yaml":`# 핍네 집(pip_house) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 54
scene: pip_house
rules:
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
`,"./snowmount.yaml":`# 눈 덮인 산(snowmount) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 47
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
  - id: snowmount.talk:bau
    on: talk:bau
    if:
      - ch6
    do:
      - say: bau
        lines:
          - 아이들이 난로 앞에서 잘 자. 고맙다, 보리.
          - 다리가 나으면 범 영감 대신 꼭대기에 올라가 볼 생각이야. 이번엔 내 차례지.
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
  - id: snowmount.talk:beom
    on: talk:beom
    if:
      - ch6
    do:
      - say: beom
        lines:
          - …재를 만나거든 전해라.
          - 기다리는 자가 있다고. 이 늙은 호랑이도 그중 하나라고.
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
  - id: snowmount.talk:peng1h
    on: talk:peng1h
    do:
      - say: peng1h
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
`,"./windhill.yaml":`# 바람 언덕(windhill) 장면 규칙 — 37단계부터 YAML로 관리한다.
# version: 규칙 판 번호. 규칙을 고치면 올리고, 저장 호환이 깨지는 변경(id 바꾸기 · 플래그 이름 바꾸기)은 src/rules/migrate.ts에 옮기는 법을 적는다.
# id는 저장 파일이 "이미 실행한 once 규칙"을 기억하는 열쇠라 한 번 정하면 바꾸지 않는다. 새 규칙은 새 id를 붙인다.
version: 39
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
  - id: windhill.talk:mill
    on: talk:mill
    if:
      - done5
    do:
      - say: mill
        lines:
          - 들리니? 풍차가 바람을 노래하고 있어. 고마워!
      - melody: &a1
          - 64
          - 60
          - 67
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
      - set: q5
      - melody: *a1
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
      - toast: ★ 3장 「기다림」 완료! — 풍차가 돌기 시작했다
      - shells: 8
      - emote: mill
        clip: Dance
      - say: mill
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
`});function hn(e,t=`규칙 파일`){let n=Te(e),r=e=>Error(`${t}: ${e}`);if(!n||typeof n.version!=`number`)throw r(`version(숫자)이 없다`);if(typeof n.scene!=`string`)throw r(`scene이 없다`);if(!Array.isArray(n.rules))throw r(`rules 목록이 없다`);return n.rules.forEach((e,t)=>{if(typeof e.id!=`string`||!e.id)throw r(`${t}번째 규칙에 id가 없다`);if(typeof e.on!=`string`)throw r(`${e.id}: on이 없다`);if(!Array.isArray(e.do))throw r(`${e.id}: do 목록이 없다`);if(e.if!==void 0&&!Array.isArray(e.if))throw r(`${e.id}: if는 목록이어야 한다`);for(let t of e.do)if(`say`in t&&!(Array.isArray(t.lines)&&t.lines.every(e=>typeof e==`string`)))throw r(`${e.id}: say의 lines가 글 목록이 아니다 — ": "가 든 줄은 따옴표로 감싼다`)}),n}var gn=Object.entries(mn).map(([e,t])=>hn(t,e)),_n=Object.fromEntries(gn.map(e=>[e.scene,e.rules])),vn=Math.max(...gn.map(e=>e.version));{let e=new Set;for(let t of gn)for(let n of t.rules){if(e.has(n.id))throw Error(`규칙 id가 겹친다: ${n.id}`);e.add(n.id)}}function j(e){let t=_n[e];if(!t)throw Error(`src/rules/${e}.yaml이 없다`);return t}var yn=(e,t,n,r,i)=>({id:e,name:t,color:0x9a8670,at:r,heading:i,if:[`freed:${n}`]}),bn={harbor:[yn(`nuul`,`물약 가게 너울`,`bot1`,[16.5,5.5],-Math.PI/2),yn(`mulgyeol`,`부두 일꾼 물결`,`bot2`,[14.5,13.5],Math.PI/2)],island:[yn(`sol`,`섬 순찰 솔`,`bot3`,[6.5,12.5],Math.PI/2),yn(`byeol`,`등대지기 조수 별`,`bot4`,[12.5,11.5],-Math.PI/2)],garden:[yn(`saebyeok`,`공장 터 문지기 새벽`,`bot5`,[15.5,17.5],Math.PI)]},xn={nuul:{name:`물약 가게 너울`,color:`#e6c79a`},mulgyeol:{name:`부두 일꾼 물결`,color:`#9ad7e6`},sol:{name:`섬 순찰 솔`,color:`#b8e69a`},byeol:{name:`등대지기 조수 별`,color:`#f0e08a`},saebyeok:{name:`공장 터 문지기 새벽`,color:`#c8b8f0`}},Sn={snowmount:[{at:[14.5,17.5],heading:0,owner:`hanul`,kind:`potion`}],desert:[{at:[16.5,4.5],heading:0,owner:`tik`,kind:`snack`}],garden:[{at:[4.5,12.5],heading:0,owner:`smith`,kind:`smithy`}],harbor:[{at:[3.5,14.5],heading:Math.PI/2,owner:`dotori`,kind:`snack`}]},Cn={snowmount:[{id:`hanul`,name:`구조대원 하늘`,color:0x9aa8b8,at:[14.5,16.5],heading:0}],garden:[{id:`smith`,name:`대장장이 무쇠`,color:0xc9a57a,at:[4.5,11.5],heading:0}],harbor:[{id:`dotori`,name:`간식 가게 도토리`,color:0xf0b060,at:[2.5,14.5],heading:Math.PI/2}]},wn={smith:{name:`대장장이 무쇠`,color:`#e0b080`},dotori:{name:`간식 가게 도토리`,color:`#ffb8c8`},hanul:{name:`구조대원 하늘`,color:`#b8d4f0`}},Tn={id:`garden`,ashFog:[`done`],name:`토비의 정원`,map:[`TTTTTTTTTTTT=TTTTTTTTTTT`,`T......................T`,`T..#########...........T`,`T..#.B.....#..T....~~~.T`,`T..#..B....#.......~~~.T`,`T..####D####..=....~~~.T`,`T.........=.......======`,`T.........======.......T`,`T..T......BB..=........T`,`T.............=..44444.T`,`=.....S.......=..44444.T`,`T.............=..44444.T`,`T......T......=....3...T`,`T.............=....2...T`,`T...~~~.......====.1...T`,`T...~~~...........T....T`,`T......T....B..........T`,`T..........T........B..T`,`T......................T`,`TTTTTTTTTTT==TTTTTTTTTTT`],sky:0x9fd3f0,hemi:1.1,sun:1.6,music:`garden`,outdoor:!0,enemies:[{id:`ham1`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[3.5,17.5],track:[[3.5,17.5],[8.5,17.5]]},{id:`ham2`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[8.5,17.5],track:[[8.5,17.5],[8.5,18.5],[5.5,18.5]]},{id:`ham3`,name:`잿빛 햄스터`,look:`hamster`,hp:2,speed:1.1,at:[5.5,18.5],track:[[2.5,18.5],[6.5,18.5]]}],bridge:{at:[9,-2],radius:8},lights:[[9.5,6.5,0xffc070,!0],[16.5,8.5,0xffc070,!0]],roofs:[{area:[3,2,12,6],color:0x9a4a3a}],npcs:[...bn.garden,...Cn.garden,{id:`raham_g`,name:`사자 왕 라함`,color:0xd09040,at:[19.5,10.5],heading:-Math.PI/2,if:[`ch2`,`!ch7`],live:!0},{id:`toby`,name:`정원사 토비`,color:5222506,at:[9.5,10.5],heading:-1.6},{id:`kong`,name:`막내 햄스터 콩`,color:0xf0a860,at:[3.5,16.5],heading:0,if:[`freed:ham1`,`freed:ham2`,`freed:ham3`],live:!0},{id:`guard`,name:`경비견 K-9`,color:5995478,at:[14.5,8.5],track:[[14.5,8.5],[14.5,14.5],[17.5,14.5],[14.5,14.5]]}],items:[{id:`gem`,at:[9.5,3.5]},{id:`shell`,at:[16.5,1.5]},{id:`shell`,at:[21.5,17.5]}],decor:[{kind:`sunflower`,at:[8.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[9.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[10.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[11.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[12.5,12.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[8.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[9.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[10.5,13.5],if:[`fix:sunflower`]},{kind:`sunflower`,at:[11.5,13.5],if:[`fix:sunflower`]},{kind:`bench`,at:[5.5,16.35],heading:Math.PI,if:[`fix:bench`]},{kind:`bench`,at:[7.7,14.5],heading:-Math.PI/2,if:[`fix:bench`]},{kind:`lamp`,at:[11.4,1.4],if:[`fix:lamp`]},{kind:`lamp`,at:[13.6,1.4],if:[`fix:lamp`]},{kind:`lamp`,at:[12.4,3.6],if:[`fix:lamp`]},{kind:`lamp`,at:[13.6,4.6],if:[`fix:lamp`]}],zones:{room:[4,3,11,5]},exits:[{area:[23,6,24,7],to:`harbor`,at:[2.2,10.5],heading:Math.PI/2},{area:[0,10,1,11],to:`windhill`,at:[16.4,10.5],heading:-Math.PI/2},{area:[12,0,13,1],to:`cloudfield`,at:[11.5,20.2],heading:Math.PI,label:`무지개 다리`,if:[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`],lockedLabel:`여섯 빛깔을 모은 뒤`},{area:[11,19,13,20],to:`factory`,at:[9,14.2],heading:Math.PI,if:[`q4`],lockedLabel:`K-9의 허가 필요`}],rules:j(`garden`),stalls:Sn.garden},En={id:`harbor`,ashFog:[`done2`],name:`바닷가 마을`,map:[`###########==###########`,`#..........==..........#`,`#..######...=..........#`,`T..######...=.....##...#`,`T..##=###...=.....##...#`,`T....=......=..........#`,`T....=T.....=......T...#`,`T...........=.........~~`,`T...##......=........~~~`,`T...##......=.......~~~~`,`============......~~~~~~`,`T...........=....~~~~~~~`,`T...........=....1111~~~`,`T...........=...~~~~1~~~`,`T......T....=...~~~~1~~~`,`T...........====~~~~1~~~`,`T..............~~~~~~~~~`,`T.............~~~~~~~~==`,`TTTTTTTTTTTTT~~~~~~~~~==`,`~~~~~~~~~~~~~~~~~~~~~~~~`],style:{grass:9418842,sand:0xe6d29a,wall:0xa8a090,stone:8020552,stoneTop:0x9c7c58},sky:0xbfe6ff,hemi:1.25,sun:1.7,music:`harbor`,ambient:`waves`,outdoor:!0,boat:{at:[21.5,15.5],heading:0},lights:[[13.5,4.5,0xffc070,!0],[11.5,9.5,0xffc070,!0],[13.5,13.5,0xffc070,!0],[16.5,11.5,0xffc070,!0]],roofs:[{area:[3,2,9,5],color:4157082},{area:[18,3,20,5],color:0xb0583a},{area:[4,8,6,10],color:6982202}],stalls:[{at:[15.5,5.5],heading:-Math.PI/2,owner:`nuul`},...Sn.harbor],npcs:[...bn.harbor,...Cn.harbor,{id:`gull`,name:`갈매기 끼룩`,color:0xf0f0f0,at:[22.5,18.5],heading:Math.PI},{id:`mina`,name:`어부 미나`,color:0xd9663b,at:[20.5,15.5],heading:Math.PI},{id:`pip`,name:`꼬마 핍`,color:0xe0c040,at:[8.5,6.5],track:[[8.5,6.5],[8.5,11.5],[15.5,11.5],[15.5,6.5]],when:`day`,home:[5.5,4.5]}],items:[{id:`shell`,at:[22.5,17.5]},{id:`shell`,at:[23.5,18.5]},{id:`heart`,at:[23.5,17.5]}],shellSpots:[[8.5,16.5],[11.5,16.5],[13.5,17.5],[5.5,16.5],[1.5,17.5]],zones:{sandbar:[22,17,24,19]},decor:[{kind:`pot`,at:[3.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[7.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[17.5,5.45],if:[`fix:pots`]},{kind:`pot`,at:[20.5,5.45],if:[`fix:pots`]}],exits:[{area:[0,10,1,11],to:`garden`,at:[21.6,6.5],heading:-Math.PI/2},{area:[11,0,13,1],to:`cave`,at:[8,9.6],heading:Math.PI,if:[`has:lantern`],lockedLabel:`등불 필요`},{area:[5,4,6,5],to:`pip_house`,at:[6,6.2],heading:Math.PI,label:`핍네 집`}],rules:j(`harbor`)},Dn={id:`cave`,ashFog:[`done2`],name:`바닷가 동굴`,map:[`################`,`#......#.......#`,`#..B...#...~~..#`,`#......#...~~..#`,`#..##.....B....#`,`#..##..........#`,`#.......##.....#`,`#.B.....##..3..#`,`#..............#`,`#......==......#`,`#......==......#`,`#######==#######`],style:{grass:3881535,sand:5919048,wall:5591114,stone:4867648,stoneTop:6972506},sky:461069,hemi:.22,sun:.08,music:`cave`,ambient:`cave`,dark:!0,lights:[[1.5,1.5,0xff9a40],[14.5,8.5,0xff9a40]],npcs:[],enemies:[{id:`bot1`,name:`잿빛 늑대`,at:[1.5,8.5],track:[[1.5,8.5],[1.5,1.5],[5.5,1.5],[1.5,1.5]]},{id:`bot2`,name:`잿빛 늑대`,at:[14.5,1.5],track:[[14.5,1.5],[14.5,5.5],[10.5,5.5],[14.5,5.5]]}],items:[{id:`pearl`,at:[13.5,2.5]},{id:`shell`,at:[14.5,.5]},{id:`shell`,at:[5.5,5.5]}],zones:{},exits:[{area:[7,11,9,12],to:`harbor`,at:[12,2.2],heading:0}],rules:j(`cave`)},On={id:`pip_house`,name:`핍네 집`,map:[`############`,`#11...B...3#`,`#11.......3#`,`#....22...3#`,`#....22....#`,`#..........#`,`#..........#`,`#####..#####`],style:{grass:0x9a7048,sand:0x9a7048,wall:0xd8c8a8,stone:7031346,stoneTop:0xa07a52},sky:1709072,hemi:.75,sun:.55,music:`house`,lights:[[1.5,4.5,0xffb060],[9.5,6.5,0xffb060]],npcs:[{id:`ora`,name:`오라 할머니`,color:0x9a7ad0,at:[8.5,3.5],heading:-Math.PI/2},{id:`pip`,name:`꼬마 핍`,color:0xe0c040,at:[3.5,1.6],heading:Math.PI/2,when:`night`}],items:[],zones:{cushion:[1,4,3,6]},exits:[{area:[5,7,7,8],to:`harbor`,at:[5.5,5.6],heading:0}],rules:j(`pip_house`)},kn={id:`island`,ashFog:[`done3`],name:`등대섬`,map:[`~~~~~~~~~~~~~~~~~~~~`,`~~~~TTTTTTTTT~~~~~~~`,`~~TT.........TT~~~~~`,`~~T.....99.....T~~~~`,`~T......99......T~~~`,`~T......==......T~~~`,`~T..#####.......T~~~`,`~T..#...#..B....T~~~`,`~T..#...#.......T~~~`,`~T..##B##...T...T~~~`,`~T..............T~~~`,`~T...T..........T~~~`,`~~T.......=.....T~~~`,`~~T.......=....T~~~~`,`~~~T......=...T~~~~~`,`~~~~TT....=..T~~~~~~`,`~~~~~~TTT.=TT~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`,`~~~~~~~~~~=~~~~~~~~~`],style:{grass:0x9cc068,sand:0xe8d8a4,wall:0x9a8a72,stone:0xe8e4dc,stoneTop:0xc84a3a},sky:0xa9dcf5,hemi:1.2,sun:1.6,music:`island`,ambient:`waves`,roofs:[{area:[4,6,9,10],color:8018490}],outdoor:!0,beacon:{at:[9,4],y:4.5,if:[`done3`]},boat:{at:[11.5,18.5],heading:0},lights:[[11.5,15.5,0xffc070,!0]],npcs:[{id:`ru`,name:`등대지기 루`,color:5210064,at:[8.5,14.5],heading:0},...bn.island],enemies:[{id:`bot3`,name:`잿빛 늑대`,at:[2.5,5.5],track:[[2.5,5.5],[2.5,10.5]]},{id:`bot4`,name:`잿빛 늑대`,at:[13.5,4.5],track:[[13.5,4.5],[13.5,10.5]]}],items:[{id:`lens`,at:[6.5,7.5]}],shellSpots:[[4.5,11.5],[13.5,13.5],[9.5,15.5]],zones:{},exits:[{area:[10,19,11,20],to:`harbor`,at:[20.5,14.4],heading:Math.PI,label:`미나의 배 — 바닷가 마을`,via:`boat`},{area:[8,5,10,6],to:`lighthouse`,at:[6.5,9.2],heading:Math.PI,label:`등대 안`,if:[`done3`],lockedLabel:`등대지기의 허락 필요`}],rules:j(`island`)},An={id:`factory`,ashFog:[`done4`],name:`옛 공장 터`,map:[`##################`,`#33333#....#~~~~~#`,`#3...3#....#~~~O~#`,`#3.O.3##D###~~~~~#`,`#3...3.....~~~~~~#`,`#33333.....~~~~~~#`,`#..........~~~~~~#`,`#..........~~~~~~#`,`#................=`,`#..B.........B...#`,`#................#`,`#......O.##......#`,`#........##......#`,`#................#`,`#................#`,`########==########`],style:{grass:9079428,sand:0x9a9078,wall:6972512,stone:8018504,stoneTop:0x9a7a5a},sky:0xb4bcc0,hemi:1,sun:1.4,music:`factory`,ambient:`wind`,outdoor:!0,npcs:[],enemies:[{id:`bot5`,name:`잿빛 늑대`,at:[6.5,8.5],track:[[6.5,8.5],[14.5,8.5]]}],items:[{id:`chip`,at:[8.5,1.5]},{id:`shell`,at:[16.5,13.5]},{id:`shell`,at:[1.5,8.5]}],zones:{},exits:[{area:[8,15,10,16],to:`garden`,at:[12.5,18.4],heading:Math.PI},{area:[17,8,18,9],to:`forest`,at:[1.6,8.5],heading:Math.PI/2,label:`깊은 숲`,if:[`done4`],lockedLabel:`K-9의 이야기를 마친 뒤`}],rules:j(`factory`)},jn={id:`lighthouse`,ashFog:[`done3`],name:`등대 안`,map:[`#############`,`#####.....###`,`#####.....###`,`#######D#####`,`#...........#`,`#..X.....X..#`,`#...........#`,`#....P.P....#`,`#...........#`,`#...........#`,`######==#####`],style:{grass:9075304,sand:0x9a8a70,wall:0xe0dcd2,stone:6969928,stoneTop:0x9a8a70},sky:1315354,hemi:.7,sun:.5,music:`house`,lights:[[1.5,4.5,0xffb060],[11.5,9.5,0xffb060]],npcs:[],items:[{id:`ring`,at:[7.5,1.5]},{id:`shell`,at:[11.5,8.5]}],zones:{},exits:[{area:[6,10,8,11],to:`island`,at:[9.6,6.6],heading:0,label:`등대섬`}],blocksResetUnless:[`puzzle`],rules:j(`lighthouse`)},Mn=[`TTTTTTTTTTTTTTTTTT`,`T.......99.......T`,`T.......99.......T`,`T..T....11....T..T`,`T....O.......O...T`,`=................T`,`T...T....O...T...T`,`T................T`,`T...1111....1111.T`,`T................T`,`T.......T........=`,`T................T`,`T................T`,`TTTTTTTTTTTTTTTTTT`],Nn=`5,4`,Pn=`9,6`,Fn=`13,4`,In={id:`windhill`,ashFog:[`done5`],name:`바람 언덕`,map:Mn,style:{grass:9420634,sand:0xd8c890,stone:0x9a8a70,stoneTop:0xb8a888,wall:0x9a9488},sky:0xa8d8f8,hemi:1.2,sun:1.7,music:`windhill`,outdoor:!0,ambient:`wind`,bells:{[Nn]:60,[Pn]:64,[Fn]:67},windmill:{at:[9,3.05],y:3.4,if:[`done5`]},npcs:[{id:`mill`,name:`풍차지기 하람`,color:9071312,at:[11.5,9.5],heading:Math.PI}],items:[{id:`shell`,at:[5.5,7.5]},{id:`shell`,at:[13.5,7.5]}],zones:{},exits:[{area:[17,10,18,11],to:`garden`,at:[1.6,10.5],heading:Math.PI/2,label:`토비의 정원`},{area:[0,5,1,6],to:`desert`,at:[24.2,10.5],heading:-Math.PI/2,label:`바람 협곡`,if:[`done`],lockedLabel:`1장을 마친 뒤`}],rules:j(`windhill`)},Ln={id:`desert`,ashFog:[`ch2`],name:`바람 협곡`,map:[`##########################`,`#=====1===###============#`,`#=1=======###============#`,`#=========###==3====11===#`,`#=========###============#`,`########==###============#`,`###=========#============#`,`###=========#===.....====#`,`###==#####==#===.~~~.=22=#`,`###==#####==#===.~~~.=22=#`,`###==########===.~~~.=22==`,`###======####===.....====#`,`###======####=1==========#`,`###==##==####============#`,`###==##==####==========2=#`,`###==##==================#`,`###==##============11====#`,`###==##==####==3==1======#`,`###==##==####====1221====#`,`#######==####===12321=1==#`,`#############====121=121=#`,`##########################`],style:{grass:0x9fb85a,sand:0xe2c27a,stone:0xb0683a,stoneTop:0xd0905a,wall:0xb4643a},sky:0xf0d8a0,hemi:1.3,sun:2,music:`desert`,outdoor:!0,ambient:`wind`,storm:{area:[1,5,13,21],until:[`ch2`]},torches:[[10.5,14.5],[8.5,12.5],[5.5,12.5],[3.5,7.5],[8.5,5.5],[9.5,3.5]],stalls:Sn.desert,npcs:[{id:`raham`,name:`사자 왕 라함`,color:0xd09040,at:[21.5,10.5],heading:-Math.PI/2},{id:`sand`,name:`사막여우 모래`,color:0xf0c890,at:[22.5,13.5],heading:-Math.PI/2},{id:`tok`,name:`미어캣 톡`,color:0xc0a070,at:[14.5,16.5],heading:-Math.PI/2},{id:`camel`,name:`낙타 할아버지 사구`,color:0xc8a070,at:[20.5,15.5],heading:-Math.PI/2},{id:`tik`,name:`미어캣 틱`,color:0xc0a070,at:[16.5,3.5],heading:0}],enemies:[{id:`lion1`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[3.5,2.5],track:[[2.5,2.5],[5.5,2.5]]},{id:`lion2`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[6.5,3.5],track:[[6.5,3.5],[8.5,1.5]]},{id:`lion3`,name:`잿빛 사자`,look:`lion`,hp:4,speed:.9,charge:!0,at:[4.5,1.5],track:[[3.5,1.5],[7.5,1.5]]}],items:[{id:`shell`,at:[24.5,1.5]},{id:`heart`,at:[1.5,4.5]}],zones:{mouth:[12,14,13,17],lostA:[7,18,9,20],lostB:[3,16,5,19],lostC:[10,8,12,10],den:[1,1,10,5]},exits:[{area:[25,10,26,11],to:`windhill`,at:[1.6,5.5],heading:Math.PI/2,label:`바람 언덕`}],rules:j(`desert`)},Rn={id:`forest`,ashFog:[`ch4`],name:`깊은 숲`,map:[`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTT.TT`,`TTTTTTTTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT..22T`,`T....................22T`,`======.................T`,`T......................T`,`T.....TTTT.TTT.TTTT....T`,`T.....TTTT.TTT.TTTT....T`,`TTTTTTTTTT.TTT.TTTT....T`,`TTTTTTTTTTTTTTTTTTT...TT`,`TTTTTTTTTTTTTTTTTTT...TT`,`TTTTTTTT.......T......TT`,`TTTT~~~~....T.........TT`,`TTTT~~~~..............TT`,`TTTT~~~~.........T....TT`,`TTTTTTTT..............TT`,`TTTTTTTTTTTTTTTTTTTTTTTT`,`TTTTTTTTTTTTTTTTTTTTTTTT`],style:{grass:5212732,sand:0x9a8a60,stone:8026738,stoneTop:0x9a9a90,wall:6973022},sky:0x9cc8b0,hemi:1,sun:1.3,music:`forest`,outdoor:!0,ambient:`wind`,npcs:[{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[4.5,10.5],heading:-Math.PI/2},{id:`yeoul`,name:`여우 여울`,color:0xe07a30,at:[3.5,6.5],heading:Math.PI/2},{id:`eunbit`,name:`늑대 우두머리 은빛`,color:0xd8dce4,at:[20.5,8.5],heading:-Math.PI/2},{id:`isul`,name:`사슴 어미 이슬`,color:0x9a6a40,at:[11.5,15.5],heading:-Math.PI/2},{id:`owl`,name:`숲의 현자 부엉이`,color:8018490,at:[22.5,12.5],heading:-Math.PI/2},{id:`saesun`,name:`아기 사슴 새순`,color:0xb07848,at:[9.5,15.5],heading:Math.PI/2}],enemies:[{id:`sentry1`,name:`파수꾼 늑대`,look:`wild`,sentry:!0,at:[10.5,4.5],track:[[10.5,4.5],[10.5,12.5]]},{id:`sentry2`,name:`파수꾼 늑대`,look:`wild`,sentry:!0,at:[14.5,12.5],track:[[14.5,12.5],[14.5,4.5]]},{id:`bear1`,name:`잿빛 곰`,look:`bear`,hp:6,speed:.8,at:[14.5,17.5],track:[[10.5,17.5],[19.5,17.5]]}],items:[{id:`shell`,at:[21.5,4.5]},{id:`heart`,at:[20.5,18.5]}],zones:{rock:[19,4,23,13]},exits:[{area:[0,8,1,9],to:`factory`,at:[16.2,8.5],heading:-Math.PI/2,label:`옛 공장 터`},{area:[21,3,22,4],to:`snowmount`,at:[11.5,20.2],heading:Math.PI,label:`눈 덮인 산`,if:[`ch4`],lockedLabel:`4장을 마친 뒤`}],rules:j(`forest`)},zn=[`TTTTTTTTTTTTTTTTTTTTTTTT`,`T.........3...3........T`,`T....T....3...3T...T...T`,`T.T.......3...3........T`,`T......T...2.2.......T.T`,`T......................T`,`T........T........23...T`,`T.............T........T`,`T...2..................T`,`T......................T`,`T.....T.........2...T..T`,`T.T....................T`,`T....T..2............T.T`,`T..........==.....T....T`,`T..#######.==..........T`,`T..#.....#.==..........T`,`T..#.....#.==...T....T.T`,`T..#.....#.==..........T`,`T..###.###.==......T...T`,`T..........==.T........T`,`T.T........==..........T`,`TTTTTTTTTTT==TTTTTTTTTTT`],Bn=(e,t,n,r)=>[{id:e,name:`길 잃은 ${t}`,color:9080992,at:n,heading:0,if:[`!rescued:${e}`],live:!0,scent:`아기 펭귄`},{id:`${e}h`,name:t,color:9080992,at:r,heading:Math.PI,if:[`rescued:${e}`],live:!0}],Vn={id:`snowmount`,ashFog:[`ch6`],name:`눈 덮인 산`,map:zn,style:{grass:0xeef2f7,sand:0xd6dde6,stone:9082020,stoneTop:0xdde4ee,wall:8018496},sky:0xc8d8ec,hemi:1.25,sun:1.5,music:`snowmount`,outdoor:!0,ambient:`wind`,snow:!0,storm:{area:[1,0,23,13],until:[`ch6`],color:0xeef3fa},sledTo:[6.5,18.5],roofs:[{area:[3,14,10,19],color:9058858}],lights:[[6.5,15.5,0xffa060]],stalls:Sn.snowmount,npcs:[...Cn.snowmount,{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[9.5,19.5],heading:Math.PI/2},{id:`bau`,name:`구조대장 바우`,color:0x9a5028,at:[5.5,16.5],heading:Math.PI/2},{id:`beom`,name:`늙은 호랑이 범`,color:0xe08830,at:[12.5,2.5],heading:0},...Bn(`peng1`,`아기 펭귄 콩콩`,[3.5,6.5],[4.5,15.5]),...Bn(`peng2`,`아기 펭귄 뽀득`,[20.5,8.5],[7.5,15.5]),...Bn(`peng3`,`아기 펭귄 솜솜`,[11.5,2.5],[7.5,17.5])],enemies:[{id:`husky1`,name:`잿빛 허스키`,look:`husky`,hp:3,speed:1.1,at:[8.5,9.5],track:[[6.5,9.5],[15.5,9.5]]},{id:`husky2`,name:`잿빛 허스키`,look:`husky`,hp:3,speed:1.1,at:[17.5,4.5],track:[[17.5,3.5],[17.5,11.5]]}],items:[{id:`shell`,at:[21.5,1.5]},{id:`heart`,at:[8.5,1.5]}],zones:{},exits:[{area:[11,21,13,22],to:`forest`,at:[21.5,4.6],heading:0,label:`깊은 숲`}],rules:j(`snowmount`)},Hn=[`~~~~~~~~~~~~~~~~~~~~~~~~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~..11......==..........~`,`~..........==......11..~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~..........==..........~`,`~.....2....==..........~`,`~..........==....2.....~`,`~..........==..........~`,`~..........==........~.~`,`~..........==........~.~`,`~....11....==..........~`,`~..........==..........~`,`~..........==.....1....~`,`~.~~.......==..........~`,`~..........==..........~`,`~..........==..........~`,`~~~~~~~~~~~==~~~~~~~~~~~`],Un=(e,t,n)=>({id:e,name:t,color:0xffffff,at:n,heading:0,if:[`ch7`],live:!0}),Wn={garden:Tn,harbor:En,cave:Dn,pip_house:On,island:kn,factory:An,lighthouse:jn,windhill:In,desert:Ln,forest:Rn,snowmount:Vn,cloudfield:{id:`cloudfield`,ashFog:[`ch7`],name:`구름 목장`,map:Hn,style:{grass:0xf3eef9,sand:0xe6dcf3,stone:14209e3,stoneTop:0xffffff,wall:0xcfc4e0},sky:0xd8c8f0,hemi:1.35,sun:1.4,music:`cloudfield`,outdoor:!0,ambient:`wind`,storm:{area:[3,3,21,14],until:[`ch7`],color:9079956},bridge:{at:[12,-2.5],radius:8},npcs:[{id:`mori`,name:`검은 고양이 모리`,color:2763312,at:[9.5,18.5],heading:Math.PI/2},{id:`mongsil`,name:`사모예드 몽실`,color:0xffffff,at:[13.5,17.5],heading:Math.PI},{id:`jae`,name:`들개 재`,color:6974064,at:[11.5,6.5],heading:0,if:[`!ch7`],live:!0},{id:`jae7`,name:`재`,color:0x9a7a5a,at:[12.5,3.5],heading:Math.PI,if:[`ch7`],live:!0},Un(`f_toby`,`정원사 토비`,[8.5,3.5]),Un(`f_kong`,`막내 햄스터 콩`,[7.5,4.5]),Un(`f_raham`,`사자 왕 라함`,[15.5,3.5]),Un(`f_eunbit`,`늑대 우두머리 은빛`,[14.5,2.5]),Un(`f_bau`,`구조대장 바우`,[16.5,4.5]),Un(`f_guard`,`경비견 K-9`,[9.5,2.5]),Un(`f_mina`,`어부 미나`,[6.5,3.5]),Un(`f_beom`,`늙은 호랑이 범`,[17.5,2.5])],enemies:[{id:`shade1`,name:`잿빛 늑대`,freeWhen:[`ch7`],at:[7.5,11.5],track:[[5.5,11.5],[9.5,11.5]]},{id:`shade2`,name:`잿빛 늑대`,freeWhen:[`ch7`],at:[16.5,9.5],track:[[14.5,9.5],[19.5,9.5]]}],items:[{id:`shell`,at:[21.5,1.5]},{id:`heart`,at:[3.5,12.5]}],decor:[{kind:`flower`,at:[10.45,3.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,3.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,4.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,4.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,5.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,5.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,6.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,6.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,7.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,7.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,8.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,8.5],if:[`fix:flowers`]},{kind:`flower`,at:[10.45,9.5],if:[`fix:flowers`]},{kind:`flower`,at:[13.55,9.5],if:[`fix:flowers`]}],zones:{jaeside:[9,5,15,9],bridgefoot:[10,1,14,3]},exits:[{area:[11,21,13,22],to:`garden`,at:[12.5,1.6],heading:0,label:`토비의 정원`}],rules:j(`cloudfield`)},dream:{id:`dream`,name:`꿈 — 우리 집`,map:[`############`,`#3...22...1#`,`#3...22....#`,`#..........#`,`#...2......#`,`#..........#`,`#..........#`,`#.....S....#`,`############`],style:{grass:0xb89068,sand:0xb89068,wall:0xe6d8f0,stone:9071242,stoneTop:0xc8a8c8},sky:2760768,hemi:.95,sun:.5,music:`house`,lights:[[2.5,6.5,0xffd0a0],[9.5,2.5,0xffc8e0]],npcs:[{id:`mom`,name:`엄마`,color:0xd06070,at:[7.5,3.5],heading:Math.PI/2},{id:`dad`,name:`아빠`,color:5271712,at:[3.5,5.5],heading:Math.PI},{id:`kid`,name:`아이`,color:6332512,at:[9.5,2.5],heading:Math.PI/2}],items:[],zones:{},exits:[],rules:j(`dream`)}},Gn=`garden`,Kn=Object.values(Wn).flatMap(e=>e.rules.map(t=>({...t,on:`${e.id}:${t.on}`}))),qn={me:{name:`나`,color:`#ffd479`},toby:{name:`정원사 토비`,color:`#7fe09a`},kong:{name:`막내 햄스터 콩`,color:`#ffc08a`},raham:{name:`사자 왕 라함`,color:`#ffb04a`},raham_g:{name:`사자 왕 라함`,color:`#ffb04a`},sand:{name:`사막여우 모래`,color:`#ffe0a8`},tok:{name:`미어캣 톡`,color:`#e0c890`},tik:{name:`미어캣 틱`,color:`#e0c890`},eunbit:{name:`늑대 우두머리 은빛`,color:`#e6ecf5`},yeoul:{name:`여우 여울`,color:`#ffa060`},saesun:{name:`아기 사슴 새순`,color:`#e8c098`},bau:{name:`구조대장 바우`,color:`#ffb080`},beom:{name:`늙은 호랑이 범`,color:`#ffb040`},peng1:{name:`아기 펭귄 콩콩`,color:`#c8d4ec`},peng2:{name:`아기 펭귄 뽀득`,color:`#c8d4ec`},peng3:{name:`아기 펭귄 솜솜`,color:`#c8d4ec`},peng1h:{name:`아기 펭귄 콩콩`,color:`#c8d4ec`},peng2h:{name:`아기 펭귄 뽀득`,color:`#c8d4ec`},peng3h:{name:`아기 펭귄 솜솜`,color:`#c8d4ec`},mongsil:{name:`사모예드 몽실`,color:`#f4f0ff`},jae:{name:`들개 재`,color:`#a0a0a8`},jae7:{name:`재`,color:`#e0c09a`},f_toby:{name:`정원사 토비`,color:`#7fe09a`},f_kong:{name:`막내 햄스터 콩`,color:`#ffc08a`},f_raham:{name:`사자 왕 라함`,color:`#ffb04a`},f_eunbit:{name:`늑대 우두머리 은빛`,color:`#e6ecf5`},f_bau:{name:`구조대장 바우`,color:`#ffb080`},f_guard:{name:`경비견 K-9`,color:`#9db4ff`},f_mina:{name:`어부 미나`,color:`#ff9f7a`},f_beom:{name:`늙은 호랑이 범`,color:`#ffb040`},guard:{name:`경비견 K-9`,color:`#9db4ff`},mina:{name:`어부 미나`,color:`#ff9f7a`},pip:{name:`꼬마 핍`,color:`#ffe27a`},ora:{name:`오라 할머니`,color:`#c9b0ff`},ru:{name:`등대지기 루`,color:`#8fb8ff`},mill:{name:`풍차지기 하람`,color:`#c4aaff`},mori:{name:`검은 고양이 모리`,color:`#9be08a`},mom:{name:`엄마`,color:`#ffb0b8`},dad:{name:`아빠`,color:`#a8c0f0`},kid:{name:`아이`,color:`#b8f0a8`},isul:{name:`사슴 어미 이슬`,color:`#e8c098`},owl:{name:`숲의 현자 부엉이`,color:`#d8c090`},camel:{name:`낙타 할아버지 사구`,color:`#f0d090`},gull:{name:`갈매기 끼룩`,color:`#e8f0ff`},...xn,...wn},Jn={key:`창고 열쇠`,gem:`붉은 빛 조각`,pearl:`바다 진주`,lens:`등대 렌즈`,chip:`K-9의 낡은 인식표`,bell:`낙타 방울`,ring:`마법 반지`,lantern:`등불`,charm:`바다 부적`,necklace:`조개 목걸이`,hardball:`단단한 공`,gloves:`가죽 어깨받이`,boots:`가벼운 장화`,whistle:`구조 호루라기`,blanket:`구조대 담요`,goggles:`모래 안경`,amulet:`사막 부적`};function Yn(e){if(e(`crossed`))return`무지개 다리를 건넜다. 언제든 들판으로 돌아와 친구들을 만날 수 있다`;if(e(`ch7`))return`모두가 기다리는 다리 발치(구름 목장 북쪽)로 — 재와 함께 무지개 다리를 건너자`;if(e(`c7met`))return`들개 재 곁에 가만히 앉아 보자 — 4 은밀 모드에서 Space를 누르고 있기`;if(e(`c7q`))return`잿빛 소용돌이 한가운데의 들개 재를 만나자`;if([`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`].every(e))return`여섯 빛깔이 모였다 — 정원 북쪽 끝, 무지개 다리 쪽으로`;if(e(`c2q`)&&!e(`ch2`))return e(`freed:lion1`)&&e(`freed:lion2`)&&e(`freed:lion3`)?`사자굴이 조용해졌다 — 오아시스의 사자 왕 라함에게 돌아가자`:e(`c2path`)?`횃불을 따라 모래바람 협곡을 지나 서쪽 끝 사자굴로 — 막다른 길은 조심`:e(`c2raham`)?`협곡 어귀(남서쪽)의 미어캣 톡에게 길을 묻자`:`오아시스 옆 바위 왕좌의 사자 왕 라함을 만나 보자`;if(e(`c4q`)&&!e(`ch4`))return e(`freed:bear1`)?`곰의 잿빛이 걷혔다 — 동쪽 바위의 늑대 우두머리 은빛에게 돌아가자`:e(`c4bear`)?`남쪽 빈터의 잿빛 곰을 털어내 아기 사슴 새순을 구하자`:e(`c4pass`)?`동쪽 바위의 늑대 우두머리 은빛에게 말을 걸자`:`파수꾼 늑대 둘의 눈을 피해 동쪽 끝 바위까지 — 4 은밀 모드로 웅크려, 파수꾼이 멀어질 때`;if(e(`c6q`)&&!e(`ch6`)){let t=e(`rescued:peng1`)&&e(`rescued:peng2`)&&e(`rescued:peng3`);return t&&e(`c6beom`)?`아기 펭귄 셋을 모두 찾았다 — 오두막의 구조대장 바우에게`:t?`고개 꼭대기 바위굴의 늙은 호랑이 범에게 인사를 드리자`:`눈보라 속에서 길 잃은 아기 펭귄 셋을 찾자 — 냄새 맡기(G)로 냄새를 따라가자`}if(e(`q5`)&&!e(`done5`))return`풍차지기가 흥얼거린 가락 순서대로 종을 울리자 — 다시 듣고 싶으면 하람에게`;if(e(`ch6`)){if(!e(`done5`))return`정원 서쪽 끝 숲길 너머 바람 언덕 — 멈춘 풍차의 풍차지기 하람을 만나자`;if(!e(`ch2`))return`바람 언덕 서쪽 끝 바위틈 너머 사막 — 오아시스의 사자 왕 라함을 만나자`}return e(`ch4`)&&!e(`ch6`)?`깊은 숲 북동쪽 끝에서 찬 바람이 불어온다 — 눈 덮인 산으로`:e(`done4`)&&!e(`ch4`)?`옛 공장 터 동쪽 끝 깊은 숲에서 늑대 울음이 들린다 — 4장의 나머지 절반`:e(`done4`)?`자유롭게 돌아다녀 보자`:e(`has:chip`)?`낡은 인식표를 정원의 경비견 K-9에게 가져다주자`:e(`q4`)?`정원 남쪽 숲길 너머 옛 공장 터 — 과녁 셋에 불을 켜 안쪽 문을 열자`:e(`done3`)?`미나의 배로 마을에 돌아가, 정원의 경비견 K-9을 찾아가자 — 부탁이 있는 것 같다`:e(`has:lens`)?`등대 렌즈를 섬 부두의 등대지기 루에게 가져다주자`:e(`q3`)?`섬 가운데 오두막에서 등대 렌즈를 찾자 — 상자를 부수면 소리가 난다`:e(`done2`)&&!e(`has:charm`)?`핍네 집 오라 할머니를 찾아가 보자 · 부두 끝 미나가 배를 태워 준다`:e(`done2`)?`부두 끝 미나에게 말을 걸어 등대섬으로 가 보자`:e(`has:pearl`)?`진주를 부두 끝 어부 미나에게 가져다주자`:e(`q2`)?`등불을 들고 마을 북쪽 동굴에서 진주를 찾자`:e(`done`)?e(`ch2`)?`동쪽 모래길 끝으로 나가 바닷가 마을에 가 보자`:`동쪽 모래길 끝 바닷가 마을, 또는 서쪽 바람 언덕 너머 바위틈의 사막으로`:e(`has:gem`)?`붉은 빛 조각을 토비에게 가져다주자`:e(`door`)?`창고 안을 살펴보자`:e(`has:key`)?`창고 문(왼쪽 위 건물)을 열자 — 일반 모드 Space`:e(`freed:ham1`)&&e(`freed:ham2`)&&e(`freed:ham3`)?`연못 옆에 웅크린 막내 햄스터에게 말을 걸어 보자`:e(`quest`)&&e(`has:bark`)?`남쪽 꽃밭의 잿빛 햄스터 셋을 짖어서(R) 털어내자`:e(`quest`)?`경비견 K-9에게 짖는 법을 배우자 — 모래길을 순찰 중`:`정원사 토비에게 말을 걸어 보자 — 일반 모드 Space`}var Xn=`lba-web-mute`,Zn=class{ctx=null;master=null;sfx=null;sfxVolume=Number(localStorage.getItem(`lba-web-sfx-vol`)??1);noiseBuf=null;muted=localStorage.getItem(Xn)===`1`;onUnlock=()=>{};constructor(){let e=()=>this.unlock();window.addEventListener(`keydown`,e),window.addEventListener(`pointerdown`,e)}unlock(){if(!this.ctx){let e=new AudioContext,t=e.createGain();t.gain.value=this.muted?0:.5,t.connect(e.destination);let n=e.createGain();n.gain.value=this.sfxVolume,n.connect(t),this.sfx=n;let r=e.createBuffer(1,e.sampleRate,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.ctx=e,this.master=t,this.noiseBuf=r,this.onUnlock(e,t)}this.ctx.state===`suspended`&&this.ctx.resume()}bell(e,t=0){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let n=440*2**((e-69)/12);this.tone(n,1.6,{type:`sine`,vol:.22,at:t}),this.tone(n*2.76,.6,{type:`sine`,vol:.06,at:t}),this.tone(n*5.4,.25,{type:`sine`,vol:.03,at:t})}melody(e,t=.5){e.forEach((e,n)=>this.bell(e,n*t))}ambGain=null;ambFilter=null;ambKind=`none`;ambT=0;dripT=0;setAmbient(e){if(this.ambKind=e,this.ctx&&!this.ambGain){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0,this.ambFilter=e.createBiquadFilter(),this.ambGain=e.createGain(),this.ambGain.gain.value=0,t.connect(this.ambFilter).connect(this.ambGain).connect(this.sfx),t.start()}}updateAmbient(e){if(this.ctx&&!this.ambGain&&this.setAmbient(this.ambKind),!this.ctx||!this.ambGain||!this.ambFilter)return;this.ambT+=e;let t=this.ctx.currentTime,n=this.ambKind;if(n===`waves`){let e=.5+.5*Math.sin(this.ambT*.9);this.ambFilter.type=`lowpass`,this.ambFilter.frequency.setTargetAtTime(380+e*500,t,.2),this.ambGain.gain.setTargetAtTime(.05+e*.09,t,.3)}else if(n===`wind`){let e=.5+.35*Math.sin(this.ambT*.53)+.15*Math.sin(this.ambT*1.7);this.ambFilter.type=`bandpass`,this.ambFilter.Q.value=1.4,this.ambFilter.frequency.setTargetAtTime(500+e*900,t,.3),this.ambGain.gain.setTargetAtTime(.04+e*.08,t,.4)}else if(n===`cave`){if(this.ambFilter.type=`lowpass`,this.ambFilter.frequency.setTargetAtTime(160,t,.3),this.ambGain.gain.setTargetAtTime(.05,t,.4),this.dripT-=e,this.dripT<=0&&(this.dripT=1.5+Math.random()*3,!this.muted&&this.ctx.state===`running`)){let e=1400+Math.random()*900;this.tone(e,.09,{type:`sine`,to:e*.55,vol:.06})}}else this.ambGain.gain.setTargetAtTime(0,t,.3)}rainGain=null;rainWant=0;setRain(e){if(!(Math.abs(e-this.rainWant)<.02)&&(this.rainWant=e,this.ctx)){if(!this.rainGain){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=1400,this.rainGain=e.createGain(),this.rainGain.gain.value=0,t.connect(n).connect(this.rainGain).connect(this.sfx),t.start()}this.rainGain.gain.setTargetAtTime(e*.22,this.ctx.currentTime,.3)}}setSfxVolume(e){this.sfxVolume=Math.max(0,Math.min(1,e)),localStorage.setItem(`lba-web-sfx-vol`,String(this.sfxVolume)),this.sfx&&this.ctx&&this.sfx.gain.setTargetAtTime(this.sfxVolume,this.ctx.currentTime,.05)}toggleMute(){return this.muted=!this.muted,localStorage.setItem(Xn,this.muted?`1`:`0`),this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.5,this.ctx.currentTime,.02),this.muted}ballBounce(e){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let t=Math.max(.15,Math.min(1,e/8));this.tone(170+70*t,.1,{type:`sine`,to:110,vol:.26*t}),this.tone(520,.03,{type:`triangle`,to:300,vol:.05*t}),this.noise(.025,{vol:.1*t,freq:1600,filter:`bandpass`})}play(e){if(this.ctx&&!this.muted&&this.ctx.state===`running`)switch(e){case`stepSand`:this.noise(.07,{vol:.1,freq:2600,filter:`bandpass`});break;case`stepStone`:this.noise(.035,{vol:.14,freq:1500,filter:`highpass`}),this.tone(220,.04,{type:`triangle`,vol:.05});break;case`step`:this.noise(.05,{vol:.12,freq:900,filter:`lowpass`});break;case`jump`:this.tone(220,.16,{type:`square`,to:520,vol:.08});break;case`land`:this.noise(.09,{vol:.25,freq:400,filter:`lowpass`});break;case`swing`:this.noise(.14,{vol:.18,freq:1800,to:500,filter:`bandpass`});break;case`paddle`:this.noise(.12,{vol:.12,freq:700,to:300,filter:`lowpass`});break;case`throw`:this.tone(500,.18,{type:`sine`,to:1100,vol:.14}),this.noise(.15,{vol:.08,freq:3e3,filter:`highpass`});break;case`splash`:this.noise(.4,{vol:.3,freq:2500,to:600,filter:`bandpass`});break;case`crate`:this.tone(140,.15,{type:`square`,to:60,vol:.18}),this.noise(.3,{vol:.35,freq:1200,to:300,filter:`lowpass`});break;case`pickup`:[784,988,1319].forEach((e,t)=>this.tone(e,.12,{type:`triangle`,vol:.14,at:t*.07}));break;case`heal`:[523,659,784,1047].forEach((e,t)=>this.tone(e,.16,{type:`sine`,vol:.15,at:t*.06}));break;case`mana`:[659,880,1175].forEach((e,t)=>this.tone(e,.2,{type:`sine`,vol:.12,at:t*.05})),this.tone(1760,.3,{type:`sine`,vol:.05,at:.12});break;case`hurt`:this.tone(300,.25,{type:`sawtooth`,to:90,vol:.16}),this.noise(.12,{vol:.2,freq:800,filter:`lowpass`});break;case`hit`:this.tone(880,.12,{type:`square`,to:440,vol:.12}),this.noise(.1,{vol:.25,freq:2500,filter:`bandpass`});break;case`alert`:this.tone(988,.08,{type:`square`,vol:.1}),this.tone(1319,.14,{type:`square`,vol:.1,at:.09});break;case`defeat`:{let e=.94+Math.random()*.12;this.voice(.62,[[0,980*e],[.2,1120*e],[.6,880*e],[1,560*e]],{vol:.38,vibrato:22,formants:[1050,2300]}),this.voice(.38,[[0,820*e],[1,520*e]],{vol:.27,vibrato:16,formants:[950,2100],at:.7});break}case`yelp`:{let e=.9+Math.random()*.2;this.voice(.09,[[0,900*e],[.3,1260*e],[1,1e3*e]],{vol:.38,formants:[1400,2700],breath:.06}),this.voice(.3,[[0,1080*e],[.15,1460*e],[.5,1260*e],[1,640*e]],{vol:.42,vibrato:26,formants:[1300,2500],at:.12});break}case`bark`:this.voice(.15,[[0,430],[.25,640],[1,470]],{vol:.6,formants:[850,1900],breath:.1}),this.voice(.17,[[0,470],[.25,700],[1,500]],{vol:.6,formants:[850,1900],breath:.1,at:.22});break;case`woof`:this.voice(.2,[[0,230],[.3,330],[1,250]],{vol:.75,formants:[600,1400],breath:.15}),this.noise(.08,{vol:.12,freq:900,filter:`bandpass`});break;case`roar`:this.voice(.7,[[0,120],[.3,150],[1,95]],{vol:.7,formants:[400,900],breath:.35,vibrato:18}),this.noise(.6,{vol:.12,freq:300,filter:`lowpass`});break;case`howl`:this.voice(2.2,[[0,300],[.25,520],[.75,560],[1,380]],{vol:.55,formants:[700,1300],breath:.08,vibrato:5}),this.voice(1.6,[[0,300],[.3,500],[1,360]],{vol:.18,formants:[700,1300],breath:.05,vibrato:5,at:.9});break;case`sniff`:[0,.13,.26].forEach(e=>this.noise(.07,{vol:.16,freq:1800,to:2600,filter:`bandpass`,at:e}));break;case`rainbow`:[523,659,784,1047,1319].forEach((e,t)=>this.tone(e,1.4,{type:`sine`,vol:.1,at:t*.12})),this.tone(2093,1.2,{type:`triangle`,vol:.03,at:.6});break;case`restore`:this.noise(.9,{vol:.2,freq:600,to:5e3,filter:`bandpass`}),[784,988,1175,1568,1976].forEach((e,t)=>this.tone(e,.5,{type:`sine`,vol:.13,at:.15+t*.08})),this.tone(2637,.6,{type:`sine`,vol:.04,at:.55});break;case`door`:this.noise(.9,{vol:.3,freq:260,to:120,filter:`lowpass`}),this.tone(70,.9,{type:`triangle`,to:50,vol:.12});break;case`blip`:this.tone(1100+Math.random()*200,.025,{type:`square`,vol:.03});break;case`travel`:this.noise(.6,{vol:.12,freq:400,to:2400,filter:`bandpass`});break;case`death`:[392,330,262,196].forEach((e,t)=>this.tone(e,.3,{type:`triangle`,vol:.15,at:t*.2}));break;case`save`:this.tone(660,.1,{type:`sine`,vol:.12}),this.tone(990,.2,{type:`sine`,vol:.12,at:.1});break;case`deny`:this.tone(180,.18,{type:`square`,vol:.08});break;case`mode`:this.tone(1200,.04,{type:`triangle`,vol:.08})}}voices=new Map;voicesPlayed=[];preloadVoice(e){if(!this.ctx||this.voices.has(e))return;let t=this.ctx;this.voices.set(e,fetch(e).then(e=>e.arrayBuffer()).then(e=>t.decodeAudioData(e)))}playVoice(e,t=0,n=.9){if(this.voicesPlayed.push(e),!this.ctx)return;this.preloadVoice(e);let r=this.ctx,i=r.currentTime+t;this.voices.get(e).then(e=>{let t=r.createBufferSource();t.buffer=e;let a=r.createBiquadFilter();a.type=`highpass`,a.frequency.value=180;let o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=3800;let s=r.createGain();s.gain.value=n*.8;let c=r.createDelay(1);c.delayTime.value=.3;let l=r.createGain();l.gain.value=.4;let u=r.createGain();u.gain.value=n*.45,t.connect(a).connect(o),o.connect(s).connect(this.sfx),o.connect(c),c.connect(l).connect(c),c.connect(u).connect(this.sfx),t.start(Math.max(r.currentTime,i)),t.onended=()=>setTimeout(()=>[t,a,o,s,c,l,u].forEach(e=>e.disconnect()),3e3)}).catch(()=>{})}tone(e,t,n={}){let r=this.ctx,i=r.currentTime+(n.at??0),a=r.createOscillator(),o=r.createGain();a.type=n.type??`sine`,a.frequency.setValueAtTime(e,i),n.to&&a.frequency.exponentialRampToValueAtTime(n.to,i+t),Qn(o.gain,i,t,n.vol??.15),a.connect(o).connect(this.sfx),a.start(i),a.stop(i+t+.02)}voice(e,t,n={}){let r=this.ctx,i=r.currentTime+(n.at??0),a=n.vol??.4,o=r.createOscillator();o.type=`sawtooth`,o.frequency.setValueAtTime(t[0][1],i);for(let[n,r]of t.slice(1))o.frequency.linearRampToValueAtTime(r,i+n*e);if(n.vibrato){let t=r.createOscillator(),a=r.createGain();t.frequency.value=24,a.gain.value=n.vibrato,t.connect(a).connect(o.frequency),t.start(i),t.stop(i+e+.05)}let s=r.createBiquadFilter();s.type=`highpass`,s.frequency.value=380,o.connect(s);let c=r.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(a,i+.012),c.gain.setValueAtTime(a,i+e*.5),c.gain.exponentialRampToValueAtTime(1e-4,i+e);let l=r.createGain();l.gain.value=.12,s.connect(l).connect(c),(n.formants??[1200,2500]).forEach((e,t)=>{let n=r.createBiquadFilter();n.type=`bandpass`,n.frequency.value=e,n.Q.value=4;let i=r.createGain();i.gain.value=t===0?1:.55,s.connect(n).connect(i).connect(c)}),c.connect(this.sfx),o.start(i),o.stop(i+e+.03),n.breath&&this.noise(e*.7,{vol:n.breath,freq:3200,filter:`bandpass`,at:n.at})}noise(e,t={}){let n=this.ctx,r=n.currentTime+(t.at??0),i=n.createBufferSource();i.buffer=this.noiseBuf;let a=Math.random()*.5,o=n.createBiquadFilter();o.type=t.filter??`lowpass`,o.frequency.setValueAtTime(t.freq??1e3,r),t.to&&o.frequency.exponentialRampToValueAtTime(t.to,r+e);let s=n.createGain();Qn(s.gain,r,e,t.vol??.2),i.connect(o).connect(s).connect(this.sfx),i.start(r,a,e+.02)}};function Qn(e,t,n,r){e.setValueAtTime(1e-4,t),e.exponentialRampToValueAtTime(r,t+Math.min(.01,n/4)),e.exponentialRampToValueAtTime(1e-4,t+n)}var $n=[60,64,67],er=[57,60,64],tr=[53,57,60],nr=[55,59,62],rr={garden:{bpm:96,beats:4,chords:[$n,er,tr,nr,tr,nr,er,nr],melody:[72,0,76,0,79,0,76,0,72,0,0,74,76,0,72,0,69,0,72,0,77,0,76,74,74,0,0,0,71,0,0,0,77,0,76,0,77,0,81,0,79,0,0,77,76,0,74,0,72,0,76,0,81,0,79,76,74,0,0,0,0,0,0,0],lead:`triangle`,leadLen:1.6,bass:`triangle`,bassEvery:4,arp:!0,vol:.22},harbor:{bpm:84,beats:4,chords:[[62,66,69],[55,59,62],[62,66,69],[57,61,64],[55,59,62],[52,55,59],[55,59,62],[62,66,69]],melody:[74,0,78,0,81,0,0,78,79,0,0,0,74,0,71,0,74,0,78,0,81,0,83,81,76,0,0,0,73,0,0,0,83,0,81,0,79,0,78,0,79,0,76,0,74,0,0,0,71,0,74,0,79,0,78,76,74,0,0,0,0,0,0,0],lead:`sine`,leadLen:2,bass:`triangle`,bassEvery:4,arp:!0,vol:.24},cave:{bpm:56,beats:4,chords:[er,tr,[50,53,57],[52,56,59]],melody:[0,0,0,0,76,0,0,0,0,0,72,0,0,0,0,0,0,0,0,0,74,0,0,69,0,0,0,0,68,0,0,0],lead:`sine`,leadLen:5,bass:`triangle`,bassEvery:8,arp:!1,vol:.3},island:{bpm:100,beats:4,chords:[nr,[52,55,59],$n,[50,54,57]],melody:[79,0,78,0,76,0,74,0,71,0,0,74,76,0,0,0,72,0,76,0,79,0,81,79,78,0,0,0,74,0,0,0],lead:`square`,leadLen:1.2,bass:`triangle`,bassEvery:4,arp:!0,vol:.16},factory:{bpm:92,beats:4,chords:[[52,55,59],[48,52,55],[50,54,57],[47,51,54]],melody:[76,0,76,79,0,78,76,0,72,0,72,76,0,74,72,0,74,0,74,78,0,76,74,0,71,0,0,0,75,0,0,0],lead:`square`,leadLen:.7,bass:`square`,bassEvery:2,arp:!0,vol:.13},house:{bpm:108,beats:3,chords:[tr,[58,62,65],$n,tr],melody:[72,0,69,0,65,0,70,0,74,0,72,0,72,0,76,0,79,0,77,0,0,0,0,0],lead:`triangle`,leadLen:1.8,bass:`sine`,bassEvery:6,arp:!0,vol:.22},windhill:{bpm:88,beats:3,chords:[tr,[48,52,55],[50,53,57],[46,50,53],tr,[48,52,55],[46,50,53],[48,52,55]],melody:[72,0,0,0,69,0,67,0,0,0,0,0,69,0,72,0,74,0,72,0,0,0,0,0,77,0,0,0,76,0,74,0,72,0,0,0,70,0,74,0,72,0,67,0,0,0,0,0],lead:`triangle`,leadLen:3,bass:`sine`,bassEvery:6,arp:!0,vol:.22},desert:{bpm:76,beats:4,chords:[[50,53,57],[50,53,57],[55,58,62],[57,61,64],[46,50,53],[55,58,62],[57,61,64],[57,61,64]],melody:[74,0,75,74,73,0,74,0,69,0,0,0,0,0,0,0,70,0,69,0,67,0,69,0,73,0,0,0,76,0,0,0,77,0,76,0,74,0,73,0,74,0,70,0,67,0,0,0,69,0,73,0,76,0,79,77,76,0,0,0,73,0,0,0],lead:`triangle`,leadLen:1.5,bass:`triangle`,bassEvery:2,arp:!1,vol:.2},forest:{bpm:70,beats:4,chords:[[52,55,59],[50,54,57],[52,55,59],[57,61,64],[48,52,55],[50,54,57],[52,55,59],[52,55,59]],melody:[71,0,0,74,76,0,0,0,74,0,0,0,69,0,0,0,67,0,71,0,74,0,0,0,73,0,0,0,0,0,0,0,76,0,0,79,76,0,74,0,74,0,0,0,78,0,0,0,79,0,78,0,76,0,74,0,71,0,0,0,0,0,0,0],lead:`sine`,leadLen:2.5,bass:`triangle`,bassEvery:8,arp:!0,vol:.24},snowmount:{bpm:60,beats:4,chords:[er,tr,$n,nr,er,[50,53,57],[52,56,59],er],melody:[76,0,0,0,0,0,72,0,77,0,0,0,76,0,0,0,79,0,0,0,0,0,76,0,74,0,0,0,0,0,0,0,72,0,0,0,76,0,0,0,77,0,0,0,74,0,0,0,71,0,0,0,68,0,0,0,69,0,0,0,0,0,0,0],lead:`sine`,leadLen:4,bass:`sine`,bassEvery:8,arp:!0,vol:.26},cloudfield:{bpm:66,beats:4,chords:[[50,54,57],[57,61,64],[47,50,54],[55,59,62],[50,54,57],[55,59,62],[57,61,64],[50,54,57]],melody:[78,0,0,0,76,0,74,0,76,0,0,0,73,0,0,0,74,0,0,0,71,0,74,0,79,0,0,0,78,0,76,0,78,0,81,0,83,0,81,0,79,0,0,0,76,0,0,0,74,0,76,0,78,0,76,0,74,0,0,0,0,0,0,0],lead:`triangle`,leadLen:2.5,bass:`sine`,bassEvery:4,arp:!0,vol:.22}},ir=.25,ar=1,or=`lba-web-music`,sr=class{ctx=null;bus=null;tracks=[];wanted=null;enabled=localStorage.getItem(or)!==`0`;volume=Number(localStorage.getItem(`lba-web-music-vol`)??1);attach(e,t){this.ctx=e,this.bus=e.createGain(),this.bus.gain.value=this.enabled?this.volume:0,this.bus.connect(t),setInterval(()=>this.tick(),50),this.wanted&&this.start(this.wanted)}play(e){this.wanted=e??null,this.ctx&&this.start(this.wanted)}toggle(){return this.enabled=!this.enabled,localStorage.setItem(or,this.enabled?`1`:`0`),this.applyGain(),this.enabled}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),localStorage.setItem(`lba-web-music-vol`,String(this.volume)),this.applyGain()}applyGain(){this.ctx&&this.bus&&this.bus.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.1)}get current(){return this.tracks.find(e=>e.stopAt===void 0)?.id??null}start(e){let t=this.ctx,n=t.currentTime,r=this.tracks.find(e=>e.stopAt===void 0);if(r?.id===e)return;r&&(r.gain.gain.cancelScheduledValues(n),r.gain.gain.setValueAtTime(r.gain.gain.value,n),r.gain.gain.linearRampToValueAtTime(0,n+ar),r.stopAt=n+ar+.1);let i=e?rr[e]:void 0;if(!e||!i)return;let a=t.createGain();a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i.vol,n+ar),a.connect(this.bus),this.tracks.push({id:e,theme:i,gain:a,step:0,next:n+.05})}tick(){let e=this.ctx.currentTime;for(let t of this.tracks){let n=60/t.theme.bpm/2;for(t.next<e-.5&&(t.next=e+.05);t.next<e+ir;)(t.stopAt===void 0||t.next<t.stopAt)&&this.playStep(t,t.next,n),t.step++,t.next+=n}this.tracks=this.tracks.filter(t=>t.stopAt!==void 0&&e>t.stopAt?(t.gain.disconnect(),!1):!0)}playStep(e,t,n){let r=e.theme,i=r.beats*2,a=r.chords[Math.floor(e.step/i)%r.chords.length],o=e.step%i;o%r.bassEvery===0&&this.note(e.gain,a[0]-12,t,n*r.bassEvery*.95,r.bass,.55),r.arp&&this.note(e.gain,a[[0,1,2,1][o%4]]+12,t,n*1.4,`sine`,.12);let s=r.melody[e.step%r.melody.length];s&&this.note(e.gain,s,t,n*r.leadLen,r.lead,.32)}note(e,t,n,r,i,a){let o=this.ctx,s=o.createOscillator(),c=o.createGain();s.type=i,s.frequency.value=440*2**((t-69)/12),c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(a,n+.02),c.gain.exponentialRampToValueAtTime(1e-4,n+r),s.connect(c).connect(e),s.start(n),s.stop(n+r+.05)}},cr=(e,t=0)=>new f({color:e,emissive:t}),M={stem:cr(5212730),petal:cr(0xf5c53b),seed:cr(6962718),wood:cr(0x9a6a3a),post:cr(3817288),bulb:cr(0xfff0b0,0xffd27a),pot:cr(0xc0663a)},lr=[0xe8413c,0xf28c28,0xf5d33b,5027914,4165600,4935616,0x9a5bd6].map(e=>cr(e));function ur(t,n,r,i,a=0,o=0,s=0){let c=new e(new T(t,n,r),i);return c.position.set(a,o,s),c}function dr(t,n=.32){let r=new y,i=new e(new b(.02,.02,n,5),M.stem);i.position.y=n/2;let a=new e(new b(.09,.09,.04,8),t);return a.position.y=n,r.add(i,a),r}function fr(t,n=0){let r=new y;if(t===`sunflower`){let t=new e(new b(.035,.04,.9,6),M.stem);t.position.y=.45;let n=ur(.22,.03,.09,M.stem,.09,.4,0);n.rotation.z=.4;let i=new y,a=new e(new b(.2,.2,.04,12),M.petal),o=new e(new b(.1,.1,.06,10),M.seed);i.add(a,o),i.position.y=.92,i.rotation.x=Math.PI/2-.35,r.add(t,n,i)}else if(t===`bench`){r.add(ur(.9,.06,.32,M.wood,0,.32,0),ur(.9,.22,.05,M.wood,0,.5,-.15));for(let e of[-.38,.38])r.add(ur(.06,.32,.3,M.wood,e,.16,0))}else if(t===`lamp`)r.add(ur(.08,1.3,.08,M.post,0,.65,0),ur(.2,.22,.2,M.bulb,0,1.38,0),ur(.26,.04,.26,M.post,0,1.5,0));else if(t===`pot`){let t=new e(new b(.18,.13,.26,10),M.pot);t.position.y=.13,r.add(t);for(let e=0;e<3;e++){let t=dr(lr[(n+e*2)%lr.length],.28+e*.05);t.position.set(Math.cos(e*2.1)*.07,.2,Math.sin(e*2.1)*.07),r.add(t)}}else{let e=dr(lr[n%lr.length]);e.scale.setScalar(1.6),r.add(e)}return r.traverse(e=>e.castShadow=!0),r}var pr=.34,mr=3,hr=class{group=new y;mat=new f({color:9408920,transparent:!0,opacity:pr,depthWrite:!1,flatShading:!0});puffs=[];t=0;amount=1;constructor(t,n){let r=new _(.9,1),i=t*131+n*17,a=()=>(i=i*16807%0x7fffffff,i/0x7fffffff),o=1.1,s=[];for(let e=o;e<=t-o;e+=1.3)s.push([e,o],[e,n-o]);for(let e=2.4000000000000004;e<n-o;e+=1.3)s.push([o,e],[t-o,e]);for(let[t,n]of s){let i=new e(r,this.mat),o=.7+a()*.6;i.scale.set(o*1.4,o*.45,o*1.4);let s=new v(t+(a()-.5)*.6,.25+a()*.5,n+(a()-.5)*.6);i.position.copy(s),i.renderOrder=3,this.group.add(i),this.puffs.push({mesh:i,base:s,phase:a()*Math.PI*2})}this.group.name=`ash-fog`}snap(e){this.amount=+!e,this.apply()}update(e,t){this.t+=e;let n=+!t;if(this.amount!==n&&(this.amount=n<this.amount?Math.max(0,this.amount-e/mr):Math.min(1,this.amount+e/mr)),this.apply(),!this.group.visible)return;let r=(1-this.amount)*1.5;for(let e of this.puffs)e.mesh.position.set(e.base.x+Math.sin(this.t*.35+e.phase)*.2,e.base.y+Math.sin(this.t*.8+e.phase)*.08+r,e.base.z+Math.cos(this.t*.3+e.phase)*.2)}apply(){this.mat.opacity=pr*this.amount,this.group.visible=this.amount>.001}},gr=1.5,_r=1.9,vr=class{def;object=new y;position=new v;heading;character=null;placeholder;wp=0;away=!1;route=null;routeDone=null;puppeted=!1;constructor(t){this.def=t,this.position.set(t.at[0],0,t.at[1]),this.heading=t.heading??0,this.placeholder=new e(new le(.25,.7,4,8),new f({color:t.color})),this.placeholder.position.y=.6,this.placeholder.castShadow=!0,this.object.add(this.placeholder),this.sync(),t.if&&this.setAway(!0)}get name(){return this.def.name}setCharacter(e){this.object.remove(this.placeholder),this.object.add(e.root),this.character=e}emote(e){this.character?.emote(e,!0)}walkRoute(e,t){this.route=e.slice(),this.routeDone=t}get walking(){return this.route!==null}setAway(e){this.away=e,this.object.visible=!e,e&&(this.route=null,this.routeDone=null)}puppet(e,t,n,r){this.puppeted=!0,this.position.copy(e),this.heading=t,this.character?.update(r,{speed:n,running:!1,onGround:!0,jumped:!1,crouch:0}),this.sync()}release(){this.puppeted=!1}update(e,t,n){if(this.away||this.puppeted)return;let r=t.x-this.position.x,i=t.z-this.position.z,a=0;if(this.route&&!n){let t=this.route[0];if(t){let n=t[0]-this.position.x,r=t[1]-this.position.z,i=Math.hypot(n,r);if(i<.08)this.route.shift();else{this.heading=yr(this.heading,Math.atan2(n,r),8*e),a=gr;let t=Math.min(i,gr*e);this.position.x+=n/i*t,this.position.z+=r/i*t}}else{let e=this.routeDone;this.route=null,this.routeDone=null,e?.()}}else if(n||Math.hypot(r,i)<_r)this.heading=yr(this.heading,Math.atan2(r,i),6*e);else if(this.def.track&&this.def.track.length>1){let[t,n]=this.def.track[this.wp],r=t-this.position.x,i=n-this.position.z,o=Math.hypot(r,i);if(o<.08)this.wp=(this.wp+1)%this.def.track.length;else if(this.heading=yr(this.heading,Math.atan2(r,i),5*e),Math.cos(this.heading-Math.atan2(r,i))>.7){a=gr;let t=Math.min(o,gr*e);this.position.x+=r/o*t,this.position.z+=i/o*t}}this.character?.update(e,{speed:a,running:!1,onGround:!0,jumped:!1,crouch:0}),this.sync()}sync(){this.object.position.copy(this.position),this.object.rotation.y=this.heading}};function yr(e,t,n){let r=Math.atan2(Math.sin(t-e),Math.cos(t-e));return e+m.clamp(r,-n,n)}function br(e,t,n,r,i=3e3){let a=e.width,o=e.depth,s=Math.floor(t.x),c=Math.floor(t.z),l=Math.floor(n.x),u=Math.floor(n.z),d=(e,t)=>e>=0&&t>=0&&e<a&&t<o,f=(t,n)=>d(t,n)&&e.topAt(t+.5,n+.5)<=r;if(!d(s,c)||!f(l,u))return null;if(s===l&&c===u)return[];let p=(e,t)=>t*a+e,m=new Map,h=new Map,g=new Set,_=(e,t)=>{let n=Math.abs(e-l),r=Math.abs(t-u);return Math.max(n,r)+(Math.SQRT2-1)*Math.min(n,r)},ee=[{k:p(s,c),f:_(s,c)}];m.set(p(s,c),0);let te=0;for(;ee.length&&te<i;){let e=0;for(let t=1;t<ee.length;t++)ee[t].f<ee[e].f&&(e=t);let{k:t}=ee.splice(e,1)[0];if(g.has(t))continue;g.add(t),te++;let n=t%a,r=Math.floor(t/a);if(n===l&&r===u)return xr(h,t,p(s,c),a);for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){if(!i&&!e)continue;let a=n+i,o=r+e;if(!f(a,o)||i&&e&&!(f(n+i,r)&&f(n,r+e)))continue;let s=p(a,o);if(g.has(s))continue;let c=m.get(t)+(i&&e?Math.SQRT2:1);c<(m.get(s)??1/0)&&(m.set(s,c),h.set(s,t),ee.push({k:s,f:c+_(a,o)}))}}return null}function xr(e,t,n,r){let i=[];for(let a=t;a!==n;a=e.get(a))i.push([a%r+.5,Math.floor(a/r)+.5]);return i.reverse()}function Sr(e,t,n,r,i,a){let o=Math.hypot(r-t,i-n),s=Math.ceil(o/.25);for(let o=1;o<s;o++){let c=o/s;if(e.topAt(t+(r-t)*c,n+(i-n)*c)>a)return!1}return!0}var Cr=5,wr=2.2,Tr=1.4,Er=Math.cos(55*Math.PI/180),Dr=.8;function Or(t,n,r){let i=[0,0,0];for(let e=0;e<=16;e++){let n=-t+2*t*e/16;i.push(Math.sin(n),0,Math.cos(n))}let a=[];for(let e=1;e<=16;e++)a.push(0,e,e+1);let o=new me;o.setAttribute(`position`,new be(i,3)),o.setIndex(a);let s=new e(o,new x({color:n,transparent:!0,opacity:r,depthWrite:!1,side:2}));return s.renderOrder=1,s}var kr=7.5,Ar=1.3,jr=2.3,Mr=.85,Nr=1.1,Pr=.35,Fr=1.3,Ir=3,Lr=1,Rr=.25,zr=E+.05,Br={min:2.2,max:5,windup:.45,time:.6,speed:6.5,tired:1.2,cool:4},Vr=class{def;object=new y;position=new v;heading=0;hp;state=`patrol`;character=null;placeholder;alertMark;cone=null;showCone=!0;wp=0;timer=0;cooldown=0;swing=-1;flash=0;knock=new ie;detour=1;detourTime=0;path=[];pathKey=``;repath=0;lastSeen=new ie;lost=0;investigating=!1;markMat;deadT=0;phase=`fall`;restored=null;loadRestored=null;onHitPlayer=()=>{};onDefeated=()=>{};onAlert=()=>{};onSwing=()=>{};onCharge=()=>{};onSpot=()=>{};spotCool=0;chargePhase=`none`;chargeT=0;chargeCool=0;chargeDir=0;chargeHit=!1;onRestored=()=>{};onThanks=()=>{};constructor(t){this.def=t,this.position.set(t.at[0],0,t.at[1]),this.hp=t.hp??3,this.placeholder=new e(new le(.25,.6,4,8),new f({color:0x9a2a2a})),this.placeholder.position.y=.55,this.object.add(this.placeholder);let n=new x({color:0xff3b30});this.markMat=n;let r=new e(new T(.08,.24,.08),n),i=new e(new T(.08,.08,.08),n);if(r.position.y=.2,i.position.y=0,this.alertMark=new y().add(r,i),this.alertMark.position.y=1.5,this.alertMark.visible=!1,this.object.add(this.alertMark),t.sentry){let e=Math.acos(Er),t=Or(e,0xfff2b0,.13),n=Or(e,0xffd060,.22),r=new y().add(t,n);r.position.y=.04,this.cone={group:r,outer:t,inner:n},this.object.add(r)}this.sync()}get alive(){return this.state!==`dead`}get gone(){return this.state===`dead`&&this.phase===`done`}setCharacter(e){this.object.remove(this.placeholder),this.object.add(e.root),this.character=e}reset(){this.alive&&(this.position.set(this.def.at[0],this.position.y,this.def.at[1]),this.hp=this.def.hp??3,this.state=`patrol`,this.wp=0,this.swing=-1,this.knock.set(0,0),this.path=[],this.lost=0,this.investigating=!1,this.chargePhase=`none`,this.alertMark.visible=!1,this.sync())}vanish(){this.state=`dead`,this.phase=`done`,this.alertMark.visible=!1,this.object.removeFromParent()}hurt(e,t,n=.45){if(!this.alive||this.def.sentry)return;this.hp-=e,this.flash=.25;let r=this.position.x-t.x,i=this.position.z-t.z,a=Math.hypot(r,i)||1;this.knock.set(r/a*5,i/a*5),this.swing=-1,this.chargePhase=`none`,this.hp<=0?(this.state=`dead`,this.alertMark.visible=!1,this.character?.die(),this.deadT=0,this.phase=`fall`,this.loadRestored?.().then(e=>this.restored=e).catch(()=>this.phase=this.phase===`fall`?`sink`:this.phase),this.onDefeated(this)):(this.state=`stagger`,this.timer=n,this.character?.emote(`No`,!0))}updateCharge(e,t,n,r,i,a){if(this.chargePhase===`none`&&(this.chargePhase=`windup`,this.chargeT=Br.windup,this.chargeHit=!1,this.onCharge(),this.character?.emote(`No`,!0)),this.chargeT-=e,this.chargePhase===`windup`)return this.heading=yr(this.heading,Math.atan2(n,r),10*e),this.chargeDir=this.heading,this.chargeT<=0&&(this.chargePhase=`run`,this.chargeT=Br.time),0;if(this.chargePhase===`run`){let n=Br.speed*(this.def.speed??1),r=this.position.clone();this.move(Math.sin(this.chargeDir)*n*e,Math.cos(this.chargeDir)*n*e,a);let o=this.position.distanceTo(r)<n*e*.3;return!this.chargeHit&&t<Nr&&!i.hidden&&(this.chargeHit=!0,this.onHitPlayer(this.position)),(this.chargeT<=0||o||this.chargeHit)&&(this.chargePhase=`tired`,this.chargeT=Br.tired),n}return this.chargeT<=0&&(this.chargePhase=`none`,this.chargeCool=Br.cool),0}update(e,t,n,r){if(this.flash=Math.max(0,this.flash-e),this.character?.glow(0xff4040,this.flash>0?.9:0),this.state===`dead`){this.updateRestore(e,t,r);return}if(n.frozen){this.character?.update(e,Wr());return}this.cooldown=Math.max(0,this.cooldown-e),this.chargeCool=Math.max(0,this.chargeCool-e);let i=t.x-this.position.x,a=t.z-this.position.z,o=Math.hypot(i,a),s=!n.hidden&&o<(n.sneaking?n.silent?Tr:wr:Cr)*n.range&&Math.abs(t.y-this.position.y)<1.5&&(!this.def.sentry||o<Dr||(i*Math.sin(this.heading)+a*Math.cos(this.heading))/(o||1)>Er)&&Sr(r,this.position.x,this.position.z,t.x,t.z,this.position.y+Lr),c=0;if(!s&&this.state!==`stagger`&&!this.def.sentry){for(let e of n.noises)if(!(Math.hypot(e.x-this.position.x,e.z-this.position.z)>e.r)){this.state===`patrol`&&(this.state=`chase`,this.onAlert()),this.investigating=!0,this.lastSeen.set(e.x,e.z),this.lost=-2,this.path=[];break}}if(this.state===`stagger`)this.timer-=e,this.timer<=0&&(this.state=`chase`);else if(this.state===`patrol`&&this.def.sentry){if(this.spotCool=Math.max(0,this.spotCool-e),s?(this.heading=yr(this.heading,Math.atan2(i,a),8*e),this.spotCool===0&&(this.spotCool=2,this.onAlert(),this.onSpot(this))):c=this.walkTrack(e,r),this.alertMark.visible=this.spotCool>1.2,this.cone){let e=Cr*n.range;this.cone.group.visible=this.showCone,this.cone.outer.scale.setScalar(e),this.cone.inner.scale.setScalar((n.silent?Tr:wr)*n.range),this.cone.outer.material.color.setHex(this.spotCool>1?0xff6050:0xfff2b0)}}else if(this.state===`patrol`)s?(this.state=`chase`,this.onAlert(),this.investigating=!1,this.lost=0,this.lastSeen.set(t.x,t.z)):c=this.walkTrack(e,r);else if(this.state===`chase`){if(s?(this.lost=0,this.investigating=!1,this.lastSeen.set(t.x,t.z)):this.lost+=e,!this.investigating&&(n.hidden||o>kr)||this.lost>Ir)this.chargePhase=`none`,this.investigating=!1,this.state=`patrol`,this.path=[];else if(this.chargePhase!==`none`||this.def.charge&&s&&this.chargeCool===0&&o>Br.min&&o<Br.max)c=this.updateCharge(e,o,i,a,n,r);else if(s&&o<=Mr)this.heading=yr(this.heading,Math.atan2(i,a),8*e),this.cooldown===0&&this.swing<0&&(this.character?.emote(`Punch`,!0),this.onSwing(),this.swing=Pr,this.cooldown=Fr);else{let t=this.lastSeen.x,n=this.lastSeen.y;if(!s&&Math.hypot(t-this.position.x,n-this.position.z)<.3)this.heading+=e*2.5;else{c=jr*(this.def.speed??1);let i=this.nextPoint(t,n,e,r),a=i?Math.atan2(i[0]-this.position.x,i[1]-this.position.z):this.steer(Math.atan2(t-this.position.x,n-this.position.z),c*e,r);this.heading=yr(this.heading,a,8*e),this.move(Math.sin(this.heading)*c*e,Math.cos(this.heading)*c*e,r)}}}this.swing>=0&&(this.swing-=e,this.swing<0&&o<Nr&&!n.hidden&&this.onHitPlayer(this.position)),this.applyKnock(e,r),this.def.sentry||(this.alertMark.visible=this.state===`chase`),this.markMat.color.setHex(this.investigating?0xffd23f:0xff3b30),this.alertMark.rotation.y+=e*4,this.character?.update(e,{...Wr(),speed:c,running:this.state===`chase`&&c>0}),this.sync()}walkTrack(e,t){let n=this.def.track;if(!n||n.length<2)return 0;let[r,i]=n[this.wp],a=r-this.position.x,o=i-this.position.z;if(Math.hypot(a,o)<.1)return this.wp=(this.wp+1)%n.length,0;let[s,c]=this.nextPoint(r,i,e,t)??[r,i],l=s-this.position.x,u=c-this.position.z,d=Math.hypot(l,u)||1,f=Math.atan2(l,u);if(this.heading=yr(this.heading,f,5*e),Math.cos(this.heading-f)<.7)return 0;let p=Ar*(this.def.speed??1),m=Math.min(d,p*e);return this.move(l/d*m,u/d*m,t),p}nextPoint(e,t,n,r){if(this.clearLine(e,t,r))return this.path=[],[e,t];this.repath-=n;let i=`${Math.floor(e)},${Math.floor(t)}`;(this.repath<=0||i!==this.pathKey)&&(this.path=br(r,this.position,{x:e,z:t},this.position.y+zr)??[],this.pathKey=i,this.repath=.5);let a=this.position;for(;this.path.length&&Math.hypot(this.path[0][0]-a.x,this.path[0][1]-a.z)<.35;)this.path.shift();for(;this.path.length>1&&this.clearLine(this.path[1][0],this.path[1][1],r);)this.path.shift();return this.path[0]??null}clearLine(e,t,n){let r=e-this.position.x,i=t-this.position.z,a=Math.ceil(Math.hypot(r,i)/.2);for(let e=1;e<=a;e++)if(!this.standable(this.position.x+r*e/a,this.position.z+i*e/a,n))return!1;return!0}steer(e,t,n){this.detourTime=Math.max(0,this.detourTime-t/jr);let r=Math.max(t,.3),i=e=>this.canMove(Math.sin(e)*r,Math.cos(e)*r,n);if(this.detourTime===0&&i(e))return e;for(let t of[.8,1.6,2.4])for(let n of[this.detour,-this.detour]){let r=e+n*t;if(i(r))return(n!==this.detour||this.detourTime===0)&&(this.detourTime=.6),this.detour=n,r}return e}canMove(e,t,n){return this.standable(this.position.x+e,this.position.z+t,n)}standable(e,t,n){return[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].every(([r,i])=>n.topAt(e+r*Rr,t+i*Rr)<=this.position.y+zr)}applyKnock(e,t){this.knock.lengthSq()<.01||(this.move(this.knock.x*e,this.knock.y*e,t),this.knock.multiplyScalar(Math.exp(-e*8)),this.sync())}move(e,t,n){let r=(e,t)=>this.standable(e,t,n);r(this.position.x+e,this.position.z)&&(this.position.x+=e),r(this.position.x,this.position.z+t)&&(this.position.z+=t);let i=n.topAt(this.position.x,this.position.z);Number.isFinite(i)&&(this.position.y=i)}updateRestore(e,t,n){this.deadT+=e;let r=this.deadT,i=0;switch(this.phase){case`fall`:this.applyKnock(e,n),r>=Hr.fall&&this.restored?(this.character&&this.object.remove(this.character.root),this.character=this.restored,this.object.add(this.character.root),this.character.emote(`StandUp`,!0),this.phase=`stand`,this.deadT=0,this.onRestored(this)):r>=Hr.fall+Hr.wait&&(this.phase=`sink`,this.deadT=0);break;case`stand`:r>=Hr.stand&&(this.heading=Math.atan2(t.x-this.position.x,t.z-this.position.z),this.character?.emote(`Wave`,!0),this.phase=`thank`,this.deadT=0,this.onThanks(this));break;case`thank`:r>=Hr.thank&&(this.heading=Math.atan2(this.position.x-t.x,this.position.z-t.z),this.phase=`leave`,this.deadT=0);break;case`leave`:{i=Ur,this.move(Math.sin(this.heading)*i*e,Math.cos(this.heading)*i*e,n);let t=Hr.leave-r;this.character?.fade(Math.min(1,Math.max(0,t/Hr.fadeTail))),t<=0&&(this.phase=`done`);break}case`sink`:this.object.position.y=this.position.y-r*1.5,this.character?.update(e,Wr()),r>=.6&&(this.phase=`done`);return}this.character?.update(e,{...Wr(),speed:i}),this.sync()}sync(){this.object.position.copy(this.position),this.object.rotation.y=this.heading}},Hr={fall:1.2,wait:2,stand:1.6,thank:1.6,leave:2.4,fadeTail:.9},Ur=1.1,Wr=()=>({speed:0,running:!1,onGround:!0,jumped:!1,crouch:0}),Gr=class{object=new y;hull=new y;t=Math.random()*6;constructor(){let t=new f({color:9067058,flatShading:!0}),n=new f({color:5913116,flatShading:!0}),r=new e(new T(.95,.32,1.9),t);r.position.y=.06;let i=new e(new S(.67,.7,4),t);i.rotation.set(Math.PI/2,Math.PI/4,0),i.scale.set(1,1,.48),i.position.set(0,.06,1.3);let a=new e(new T(1,.06,1.95),n);a.position.y=.24;let s=new e(new b(.04,.04,1.7),n);s.position.set(0,1.05,.35);let c=new o;c.moveTo(0,0),c.lineTo(0,1.3),c.lineTo(-.9,0),c.closePath();let l=new e(new u(c),new f({color:0xf4efe2,side:2}));l.rotation.y=Math.PI/2,l.position.set(0,.35,.3),this.hull.add(r,i,a,s,l),this.hull.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.object.add(this.hull)}update(e){this.t+=e,this.hull.position.y=ke+Math.sin(this.t*2)*.04,this.hull.rotation.z=Math.sin(this.t*1.3)*.04,this.hull.rotation.x=Math.sin(this.t*1.7)*.025}seat(e=new v){return e.set(this.object.position.x,ke+.2,this.object.position.z)}};function Kr(t,n){let r=new Ae(t.map,t.style),i=new y;i.add(r.group);let a=t.npcs.map(e=>new vr(e));for(let e of a){let t=r.topAt(e.position.x,e.position.z);Number.isFinite(t)&&(e.position.y=t),i.add(e.object);let n=gt[e.def.id];(n?dt.load(n.file,n.height,n.opts):dt.load(pt,1.25,e.def.color)).then(t=>e.setCharacter(t)).catch(()=>{})}let o=new Qt;for(let e of t.items)o.spawn(e.id,e.at[0],e.at[1],r.topAt(e.at[0],e.at[1]));for(let[e,n]of t.shellSpots??[])o.spawn(`shell`,e,n,r.topAt(e,n));i.add(o.group);let s=(t.enemies??[]).map(e=>new Vr(e));for(let e of s){let t=r.topAt(e.position.x,e.position.z);Number.isFinite(t)&&(e.position.y=t),i.add(e.object);let a=vt[e.def.look??`wolf`];dt.load(a.ash.file,a.ash.height,a.ash.opts).then(t=>e.setCharacter(t)).catch(()=>{}),e.loadRestored=()=>dt.load(a.restored.file,a.restored.height,a.restored.opts),n.setupEnemy(e,o)}r.onPlate=n.onPlate;let l=[],u=(t.decor??[]).map((e,t)=>{let n=fr(e.kind,t),a=r.topAt(e.at[0],e.at[1]);return n.position.set(e.at[0],Number.isFinite(a)?a:0,e.at[1]),n.rotation.y=e.heading??0,n.visible=!1,i.add(n),{obj:n,if:e.if}});for(let e of t.stalls??[]){let t=qr(e.kind),n=r.topAt(e.at[0],e.at[1]);t.position.set(e.at[0],Number.isFinite(n)?n:0,e.at[1]),t.rotation.y=e.heading,i.add(t)}for(let[n,r,a,o]of t.lights??[]){if(o){let t=new e(new b(.05,.07,1.7),new f({color:3816e3}));t.position.set(n,.85,r),t.castShadow=!0;let o=new f({color:0xfff0c0,emissive:0}),s=new e(new T(.24,.28,.24),o);s.position.set(n,1.8,r);let c=new d(a,0,6,1.5);c.position.set(n,1.75,r),i.add(t,s,c),l.push({light:c,glass:o,pos:new v(n,0,r)});continue}let t=new d(a,6,7,1.6);t.position.set(n,1.4,r);let s=new e(new S(.1,.25,6),new x({color:0xffc070}));s.position.set(n,1.3,r),i.add(t,s)}for(let[n,a]of t.torches??[]){let t=r.topAt(n,a),o=Number.isFinite(t)?t:0,s=new e(new b(.05,.07,1.2,6),new f({color:6964264}));s.position.set(n,o+.6,a),s.castShadow=!0;let c=new e(new S(.13,.32,6),new x({color:0xffb050,fog:!1}));c.position.set(n,o+1.36,a);let l=new d(0xffa040,9,6,1.4);l.position.set(n,o+1.5,a),i.add(s,c,l)}for(let e of t.roofs??[])r.addRoof(e.area,e.color);let p;if(t.beacon){p=new y;let[n,r]=t.beacon.at;p.position.set(n,t.beacon.y+.35,r);let a=new e(new w(.35,12,8),new x({color:0xfff2b0})),o=new S(1.4,10,16,1,!0);o.translate(0,-5,0),o.rotateZ(Math.PI/2);let s=new x({color:0xfff0a0,transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:2}),c=new e(o,s),l=new e(o,s);l.rotation.y=Math.PI,p.add(a,c,l,new d(0xffe9a0,25,16,1.4)),p.visible=!1,i.add(p)}let m;t.boat&&(m=new Gr,m.object.position.set(t.boat.at[0],0,t.boat.at[1]),m.object.rotation.y=t.boat.heading+Math.PI,i.add(m.object));let h;if(t.windmill){h=new y;let n=new f({color:8016434,flatShading:!0}),r=new f({color:0xf2ece0,flatShading:!0,side:2});h.add(new e(new b(.18,.18,.3,8).rotateX(Math.PI/2),n));for(let t=0;t<4;t++){let i=new y,a=new e(new T(.08,2.2,.06),n);a.position.y=1.1;let o=new e(new c(.5,1.6),r);o.position.set(.28,1.3,.02),i.add(a,o),i.rotation.z=t*Math.PI/2,h.add(i)}h.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),h.position.set(t.windmill.at[0],t.windmill.y,t.windmill.at[1]),i.add(h)}let g;t.bridge&&(g=new jt(t.bridge.radius),g.group.position.set(t.bridge.at[0],0,t.bridge.at[1]),g.group.rotation.y=Math.PI/4,i.add(g.group));let _;return t.ashFog&&(_=new hr(r.width,r.depth),i.add(_.group)),t.bells&&r.styleBells(Object.keys(t.bells)),{def:t,world:r,npcs:a,enemies:s,items:o,group:i,beacon:p,boat:m,lamps:l,windmill:h,bridge:g,fog:_,decor:u}}function qr(t=`potion`){let n=new y,r=new f({color:0x9a6a3c}),i=new f({color:7030054}),a=new e(new T(1,.62,.5),r);a.position.set(0,.31,.12);let o=new e(new T(1.08,.06,.58),i);o.position.set(0,.65,.12),n.add(a,o);for(let t of[.15,.35]){let r=new e(new T(1.01,.02,.02),i);r.position.set(0,t,.38),n.add(r)}for(let[t,r]of[[-.48,.36],[.48,.36],[-.48,-.42],[.48,-.42]]){let a=new e(new T(.06,1.75,.06),i);a.position.set(t,.875,r),n.add(a)}let[s,c]=t===`smithy`?[4868690,9071176]:t===`snack`?[0xf08aa8,0xfff4f0]:[0xd2483a,0xf4e6c8],l=new f({color:s}),u=new f({color:c}),d=new y;for(let t=0;t<7;t++){let n=new e(new T(1.2/7+.002,.04,1.05),t%2?u:l);n.position.x=-.6+(t+.5)*(1.2/7),d.add(n);let r=new e(new T(1.2/7,.14,.03),t%2?u:l);r.position.set(n.position.x,-.08,.52),d.add(r)}d.position.set(0,1.78,0),d.rotation.x=.22,n.add(d);let m=(t,n)=>{let i=new y,a=new p({color:n,emissive:n,emissiveIntensity:.35,roughness:.2}),o=new e(new w(.07,12,10),a);o.position.y=.07;let s=new e(new b(.025,.03,.07,8),a);s.position.y=.16;let c=new e(new b(.028,.028,.03,8),r);return c.position.y=.21,i.add(o,s,c),i.position.set(t,.68,.12),i};t===`potion`?n.add(m(-.32,0xe04a5a),m(-.14,4881120),m(.3,0xe04a5a)):t===`smithy`?n.add(...Jr(r)):n.add(...Yr());let h=new e(new ue(.16,12,Math.PI*.15,Math.PI*.7),new f({color:0xffc9b0,side:2}));return h.position.set(.1,.62,.395),n.add(h),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),n}function Jr(t){let n=new p({color:5593183,metalness:.7,roughness:.45}),r=[],i=new y,a=new e(new T(.22,.28,.22),t);a.position.y=.14;let o=new e(new T(.34,.12,.18),n);o.position.y=.34;let s=new e(new S(.07,.2,10),n);s.rotation.z=Math.PI/2,s.position.set(.26,.35,0),i.add(a,o,s),i.position.set(.78,0,.3),r.push(i);let c=new y,l=new e(new b(.02,.02,.32,6),t);l.rotation.z=Math.PI/2;let u=new e(new T(.08,.08,.14),n);u.position.x=.16,c.add(l,u),c.position.set(-.15,.71,.1),c.rotation.y=.4,r.push(c);let d=new e(new w(.07,12,10),new p({color:9095423,emissive:2771594}));d.position.set(-.36,.75,.12);let m=new e(new ae(.072,.012,6,16),n);m.position.copy(d.position);let h=new e(new T(.09,.12,.16),new f({color:8014378}));h.position.set(.25,.74,.12),r.push(d,m,h);let g=new e(new b(.2,.16,.36,10),new f({color:5918792}));g.position.set(-.75,.18,-.25);let _=new e(new w(.17,10,6,0,Math.PI*2,0,Math.PI/2),new p({color:0xff7a2a,emissive:0xff5a10,emissiveIntensity:1.4}));return _.position.set(-.75,.33,-.25),_.scale.y=.4,r.push(g,_),r}function Yr(){let t=[],n=new f({color:0xffffff}),r=t=>{let r=new e(new b(.13,.11,.02,16),n);return r.position.set(t,.69,.12),r};t.push(r(-.3));let i=new f({color:0xe0a050});for(let[n,r]of[[-.04,0],[.05,0],[0,.03]]){let a=new e(new b(.055,.055,.025,12),i);a.position.set(-.3+n,.715+r,.12),t.push(a)}t.push(r(.02));let a=new f({color:0xc8783a}),o=new e(new w(.06,10,8),a);o.scale.set(1.8,.7,.8),o.position.set(.02,.73,.12);let s=new e(new S(.04,.07,6),a);s.rotation.z=Math.PI/2,s.position.set(.15,.73,.12),t.push(o,s),t.push(r(.32));let c=new e(new S(.07,.11,3),new f({color:0xfafaf2}));c.position.set(.32,.755,.12);let l=new e(new T(.06,.04,.075),new f({color:2046506}));return l.position.set(.32,.725,.15),t.push(c,l),t}var Xr=new C(725800),Zr=new C(0xf09a62),Qr=new C(9082532),$r=new C(0xfff1d6),ei=new C(0xffa060),ti=class{scene;hemi;sun;fog;clock;weather;storm=0;stormColor=new C(0xd8b47a);skyColor=new C;sunColor=new C;daySky=new C;constructor(e,t,n,r,i,a){this.scene=e,this.hemi=t,this.sun=n,this.fog=r,this.clock=i,this.weather=a}of(e){if(!e.outdoor)return{sky:this.skyColor.setHex(e.sky),hemi:e.hemi,sun:e.sun,sunColor:this.sunColor.copy($r),dark:!!e.dark,night:!1,daylight:1};let t=this.clock.daylight,n=this.clock.glow,r=this.weather.cloud;return this.daySky.setHex(e.sky).lerp(Qr,r*.65),this.skyColor.copy(Xr).lerp(this.daySky,t).lerp(Zr,n*.45*(1-r*.7)),this.sunColor.copy($r).lerp(ei,n),{sky:this.skyColor,hemi:e.hemi*(.22+.78*t)*(1-.25*r),sun:e.sun*(.12+.88*t)*(1-.65*r),sunColor:this.sunColor,dark:t<.35,night:t<.5,daylight:t}}apply(e,t=1){let n=this.of(e);this.scene.background.lerp(n.sky,t),this.sun.color.lerp(n.sunColor,t),this.hemi.intensity+=(n.hemi-this.hemi.intensity)*t,this.sun.intensity+=(n.sun-this.sun.intensity)*t,this.fog.color.copy(this.scene.background);let r=(1-(e.outdoor?this.weather.fog:0))**3;if(this.fog.near=36+r*400,this.fog.far=58+r*500,this.storm>.001){let e=this.storm,t=(1-e)**3;this.fog.near=37.5+(this.fog.near-37.5)*t,this.fog.far=45+(this.fog.far-45)*t,this.fog.color.lerp(this.stormColor,Math.min(1,e*1.5))}}},ni=2.4,ri=.25,ii=4,ai=class{status=document.getElementById(`status`);modeBar=document.getElementById(`modes`);toastEl=document.getElementById(`toast`);hintEl=document.getElementById(`hint`);goalEl=document.getElementById(`goal`);placeEl=document.getElementById(`place`);lifeBar=document.querySelector(`#bars .life i`);magicBar=document.querySelector(`#bars .magic i`);lifeNum=document.querySelector(`#bars .life b`);magicNum=document.querySelector(`#bars .magic b`);toasts=[];placeTimer=0;constructor(){this.modeBar.innerHTML=Le.map((e,t)=>`<div class="mode" data-id="${e.id}" style="--c:${e.color}"><span class="num">${t+1}</span>${e.label}<small>Space: ${e.action}</small></div>`).join(``)}toast(e){let t=document.createElement(`div`);for(t.className=`line`,t.textContent=e,this.toastEl.appendChild(t),this.toastEl.classList.add(`show`),requestAnimationFrame(()=>t.classList.add(`show`)),this.toasts.push({el:t,t:ni});this.toasts.length>ii;)this.toasts.shift().el.remove()}showPlace(e){this.placeEl.textContent=e,this.placeEl.classList.add(`show`),this.placeTimer=2.4}update(e,t){this.status.textContent=t.status,this.lifeBar.style.width=`${t.life/t.maxLife*100}%`,this.magicBar.style.width=`${t.magic/t.maxMagic*100}%`,this.lifeNum.textContent=`${t.life}`,this.magicNum.textContent=`${Math.floor(t.magic)}`,this.goalEl.textContent=`목표: ${t.goal}`;for(let e of this.modeBar.children)e.classList.toggle(`on`,e.dataset.id===t.mode);this.modeBar.style.visibility=t.hideModes?`hidden`:``,this.hintEl.classList.toggle(`show`,!!t.hint),t.hint&&this.hintEl.innerHTML!==t.hint&&(this.hintEl.innerHTML=t.hint);for(let t of this.toasts)t.t-=e,t.t<=ri&&t.el.classList.remove(`show`);for(;this.toasts.length&&this.toasts[0].t<=0;)this.toasts.shift().el.remove();this.toastEl.classList.toggle(`show`,this.toasts.length>0),this.placeTimer>0&&(this.placeTimer-=e,this.placeTimer<=0&&this.placeEl.classList.remove(`show`))}},oi=class{el;renderer;last={fps:0,calls:0,tris:0};on=!1;t=0;frames=0;constructor(e,t){this.el=e,this.renderer=t}toggle(){this.on=!this.on,this.el.style.display=this.on?`block`:`none`}update(e){if(this.frames++,this.t+=e,this.t<.5)return;let t=this.renderer.info.render;this.last={fps:Math.round(this.frames/this.t),calls:t.calls,tris:t.triangles},this.frames=0,this.t=0,this.on&&(this.el.textContent=`FPS ${this.last.fps} · 그리기 ${this.last.calls}번 · 삼각형 ${(this.last.tris/1e3).toFixed(1)}k`)}},si=2.4,ci=2.4,li=7,ui=e=>e*e*(3-2*e);function di(e,t,n){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n}var fi={punchAt:null,inspected:!1,jumped:!1,landed:!1,swung:!1},pi=class{host;v=null;seat=new v;constructor(e){this.host=e}get active(){return this.v!==null}start(e){let t=this.host.stage();return this.v||this.host.fading()||!t.boat||!t.def.boat?!1:(this.v={phase:`depart`,t:0,dest:e},!0)}update(e){let t=this.v;if(!t)return;t.t+=e;let n=this.host.stage(),r=n.boat,i=n.def.boat;if(!r||!i){this.v=null;return}let[a,o]=i.at,s=Math.sin(i.heading),c=Math.cos(i.heading);if(t.phase===`depart`){let e=Math.min(1,t.t/.6);r.object.rotation.y=di(i.heading+Math.PI,i.heading,ui(e));let n=Math.max(0,t.t-.6),l=n*n*1.2;r.object.position.set(a+s*l,0,o+c*l),t.t>=si&&!this.host.fading()&&this.host.fadeThen(()=>{this.host.enterScene(t.dest.to,t.dest.at,t.dest.heading);let e=this.host.stage();e.boat&&e.def.boat?(t.phase=`arrive`,t.t=0):(this.v=null,this.host.landed())})}else{let e=li*(1-ui(Math.min(1,t.t/ci)));if(r.object.position.set(a+s*e,0,o+c*e),r.object.rotation.y=i.heading+Math.PI,t.t>=2.6999999999999997){r.object.position.set(a,0,o),this.host.player.teleport(t.dest.at[0],t.dest.at[1],t.dest.heading,n.world),this.v=null,this.host.landed();return}}r.seat(this.seat),this.host.player.ride(this.seat,r.object.rotation.y,e)}};function mi(e){return{crates:e.world.brokenCrates,doors:e.world.openedDoors(),items:e.items.snapshot(),defeated:e.enemies.filter(e=>!e.alive).map(e=>e.def.id),targets:e.world.litTargets(),blocks:e.world.blockPositions()}}function hi(e,t){for(let[n,r]of t.crates)e.world.breakCrate(n+.5,r+.5);for(let[n,r]of t.doors)e.world.openDoor(n+.5,r+.5,!0);e.items.clear();for(let n of t.items)e.items.spawn(n.id,n.at[0],n.at[1],e.world.topAt(n.at[0],n.at[1]));for(let n of e.enemies)t.defeated.includes(n.def.id)&&n.vanish();for(let[n,r]of t.targets??[])e.world.lightTarget(n,r);t.blocks&&e.world.setBlocks(t.blocks)}var gi=e=>e>=6&&e<21;function _i(e,t,n,r=!1){for(let i of e){let e=i.def.when;if(!e)continue;let a=e===`day`===n,o=i.def.home;if(r)a?(i.away&&i.position.set(i.def.at[0],i.position.y,i.def.at[1]),i.setAway(!1)):i.setAway(!0);else if(!a&&!i.away&&!i.walking){if(!o)i.setAway(!0);else{let e=br(t,i.position,{x:o[0],z:o[1]},i.position.y+.55)??[];i.walkRoute([...e,o],()=>i.setAway(!0))}}else if(a&&i.away){let e=o??i.def.at;i.position.set(e[0],i.position.y,e[1]),i.setAway(!1);let n=br(t,i.position,{x:i.def.at[0],z:i.def.at[1]},i.position.y+.55)??[];i.walkRoute([...n,i.def.at],()=>{})}}}var vi=[{to:37,note:`규칙을 TS에서 YAML로 옮김 — 내용 · 플래그는 그대로라 옮길 것이 없다`,run:()=>{}},{to:38,note:`7장 구름 목장 규칙 · 정원 북쪽 잠김 혼잣말 추가, K-9의 엔딩 화면을 7장 마지막으로 옮김 — 옮길 것 없음`,run:()=>{}},{to:39,note:`55단계: 뒤 장을 마친 뒤 NPC 대사(토비 · 콩 · K-9 · 미나 · 루 · 하람) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:40,note:`58단계: 검은 고양이 모리(숲 · 눈 덮인 산 · 구름 목장) 대사 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:41,note:`59단계: 아기 펭귄 구조 규칙에 썰매 행동(sled) · 대사 고침 — 옮길 것 없음`,run:()=>{}},{to:42,note:`60단계: 다리를 건넌 뒤 재 · 친구 일곱의 인사 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:43,note:`63단계: 뒤 장 가게 — 틱의 사막 잡화 · 구조대원 하늘의 구조대 물품 새 규칙(틱 대사에 가게 더함) — 옮길 것 없음`,run:()=>{}},{to:44,note:`64단계: 오라 할머니가 목도리를 물들여 준다(ora 대사 · shop dye) — 옮길 것 없음`,run:()=>{}},{to:45,note:`65단계: 콩의 들판 가꾸기(kong 대사 · shop rebuild) — 옮길 것 없음`,run:()=>{}},{to:46,note:`66단계: 토비 · 미나 대사에 들판 가꾸기 · 목도리 물들이기 안내 한 줄 — 옮길 것 없음`,run:()=>{}},{to:47,note:`69단계: 펭귄 셋 알림을 sled:done 규칙으로 옮김(구조 규칙의 알림 줄 삭제) — 옮길 것 없음`,run:()=>{}},{to:48,note:`71단계: 7장을 마치면 목도리가 무지개(scarf:rainbow) · 다리 앞 범(f_beom) — 옮길 것 없음`,run:()=>{}},{to:49,note:`72단계: 깊은 숲 사슴 어미 이슬 · 숲의 현자 부엉이 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:50,note:`73단계: 사막 모래 언덕 · 낙타 할아버지 사구 방울 찾기 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:51,note:`74단계: 2장 뒤 정원에 온 라함(raham_g) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:52,note:`75단계: 5장(done3)을 마친 저장은 헤엄(has:swim)을 배운 것으로`,run:e=>{e.flags.includes(`done3`)&&!e.flags.includes(`has:swim`)&&e.flags.push(`has:swim`)}},{to:53,note:`76단계: 바닷가 모래톱(sandbar) · 갈매기 끼룩 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:54,note:`77단계: 꿈 장면(dream) · 핍네 집 방석(sit:cushion) 새 규칙 — 옮길 것 없음`,run:()=>{}},{to:55,note:`78단계: 진행에 따라 달라지는 꿈(dream2 · dream3) 새 규칙 — 옮길 것 없음`,run:()=>{}}];function yi(e,t){let n=new Set(Object.keys(e.stages??{}));return t.filter(e=>e.once).filter(e=>{let[t,...r]=e.on.split(`:`),i=r.join(`:`);return i===`start`||i===`arrive`&&n.has(t)}).map(e=>e.id)}var bi={scene:`garden`,at:[6.5,10.5],heading:0};function xi(e,t,n,r){if(!e||typeof e!=`object`||!Array.isArray(e.flags))return null;let i=e;if((i.v===1||!Array.isArray(i.done)||i.done.some(e=>typeof e!=`string`))&&(i.done=yi(i,t),i.rulesVersion=36,i.v=2,delete i.rules),i.v!==2||(i.rulesVersion??0)>n)return null;for(let e of vi)(i.rulesVersion??0)<e.to&&(e.run(i),i.rulesVersion=e.to);i.rulesVersion=n;let a=new Set(t.map(e=>e.id));return i.done=i.done.filter(e=>a.has(e)),r[i.scene]||Object.assign(i,bi),i}var Si=2,Ci=e=>`lba-web-save-${e}`,wi=`lba-web-save`;try{let e=localStorage.getItem(wi);e&&!localStorage.getItem(Ci(1))&&localStorage.setItem(Ci(1),e),localStorage.removeItem(wi)}catch{}function Ti(e,t){let n={v:Si,savedAt:Date.now(),...t};try{return localStorage.setItem(Ci(e),JSON.stringify(n)),!0}catch{return!1}}function Ei(e,t,n,r){try{let i=localStorage.getItem(Ci(e));return i?xi(JSON.parse(i),t,n,r):null}catch{return null}}function Di(e){try{return localStorage.getItem(Ci(e))!==null}catch{return!1}}function Oi(e){localStorage.removeItem(Ci(e))}function ki(e){let t=Math.max(0,Math.round((Date.now()-e)/1e3));return t<60?`방금`:t<3600?`${Math.floor(t/60)}분 전`:t<86400?`${Math.floor(t/3600)}시간 전`:`${Math.floor(t/86400)}일 전`}var Ai=new v,ji=class{root;list=[];constructor(e){this.root=e}add(e,t,n,r,i){let a=document.createElement(`div`);a.className=`label ${i}`,a.textContent=typeof t==`string`?t:t(),a.style.color=n,this.root.appendChild(a),this.list.push({target:e,el:a,height:r,text:typeof t==`string`?void 0:t})}clear(){for(let e of this.list)e.el.remove();this.list=[]}update(e,t,n){let r=window.innerWidth,i=window.innerHeight;for(let a of this.list){if(!(!n&&(a.target.visible?.()??!0))||(Ai.copy(a.target.position),Ai.y+=a.height,Ai.project(e),Ai.z>1||Math.abs(Ai.x)>1.1||Math.abs(Ai.y)>1.1)){a.el.style.display=`none`;continue}if(a.el.style.display=``,a.text){let e=a.text();a.el.textContent!==e&&(a.el.textContent=e)}a.target.locked&&a.el.classList.toggle(`locked`,a.target.locked());let o=(Ai.x+1)/2*r,s=(1-Ai.y)/2*i;a.el.style.transform=`translate(-50%, -100%) translate(${o.toFixed(1)}px, ${s.toFixed(1)}px)`;let c=Math.hypot(a.target.position.x-t.x,a.target.position.z-t.z);a.el.style.opacity=c<6?`1`:c<10?`0.55`:`0.3`}}},Mi=class{el;view;remove;active=!1;index=0;deleteAsk=0;clicked=null;listEl;noteEl;constructor(e,t,n){this.el=e,this.view=t,this.remove=n,e.innerHTML=`
      <div class="box">
        <div class="logo">무지개 다리 너머</div>
        <div class="bands"><u></u><u></u><u></u><u></u><u></u><u></u><u></u></div>
        <div class="sub">보리의 일곱 빛깔 이야기 · LBA 스타일 웹게임</div>
        <div class="slots"></div>
        <div class="note"></div>
        <div class="help">${Tt?`칸을 눌러 시작 &nbsp; 칸의 <b>✕</b>를 두 번 눌러 지우기`:`<b>↑ ↓</b> 고르기 &nbsp; <b>Space · Enter</b> 시작 &nbsp; <b>Delete</b>(또는 칸의 <b>✕</b>) 두 번: 칸 지우기`}</div>
      </div>`,this.listEl=e.querySelector(`.slots`),this.noteEl=e.querySelector(`.note`)}open(e=0){this.active=!0,this.index=e,this.el.classList.add(`show`),document.body.classList.add(`at-title`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`),document.body.classList.remove(`at-title`)}update(e,t){if(!this.active)return null;this.deleteAsk>0&&(this.deleteAsk-=e,this.deleteAsk<=0&&this.render()),(t.wasPressed(`ArrowUp`)||t.wasPressed(`KeyW`))&&this.move(-1),(t.wasPressed(`ArrowDown`)||t.wasPressed(`KeyS`))&&this.move(1),(t.wasPressed(`Delete`)||t.wasPressed(`Backspace`)||t.wasPressed(`KeyX`))&&this.askDelete();let n=this.clicked??(t.wasPressed(`Space`)||t.wasPressed(`Enter`)?this.index+1:null);return this.clicked=null,n}askDelete(){let e=this.index+1;this.view(e).empty||(this.deleteAsk>0?(this.remove(e),this.deleteAsk=0,this.render(`${e}번 칸을 지웠다`)):(this.deleteAsk=2,this.render(`${e}번 칸을 지우려면 한 번 더 누르세요`)))}move(e){this.index=(this.index+e+3)%3,this.deleteAsk=0,this.render()}render(e=``){this.listEl.innerHTML=``;for(let e=0;e<3;e++){let t=this.view(e+1),n=document.createElement(`div`);if(n.className=`slot${e===this.index?` on`:``}${t.empty?` empty`:``}`,n.innerHTML=`<span class="num">${e+1}</span><div><div class="t"></div><div class="d"></div></div>`,n.querySelector(`.t`).textContent=t.title,n.querySelector(`.d`).textContent=t.detail,n.addEventListener(`mouseenter`,()=>{this.index!==e&&this.move(e-this.index)}),n.addEventListener(`click`,()=>this.clicked=e+1),!t.empty){let t=document.createElement(`button`);t.className=`del`,t.textContent=`✕`,t.setAttribute(`aria-label`,`${e+1}번 칸 지우기`),t.addEventListener(`click`,t=>{t.stopPropagation(),this.index!==e&&(this.index=e,this.deleteAsk=0),this.askDelete()}),n.appendChild(t)}this.listEl.appendChild(n)}this.noteEl.textContent=e}},Ni={grass:`#5f8f45`,sand:`#cdb67a`,stone:`#8d7d64`,wall:`#3a3a40`,tree:`#2c5a2e`,water:`#2f5f8f`,crate:`#8a5a2a`,door:`#a0703a`,target:`#d83a2a`,plate:`#c0503a`},Pi=`lba-web-minimap`,Fi=(e,t=1)=>`rgb(${Math.round((e>>16&255)*t)}, ${Math.round((e>>8&255)*t)}, ${Math.round((e&255)*t)})`;function Ii(e){let t=e.palette;return{...Ni,grass:Fi(t.grass,.88),sand:Fi(t.sand,.95),stone:Fi(t.stoneTop,.8),wall:Fi(t.wall,.6)}}var Li=class{canvas;ctx;visible=localStorage.getItem(Pi)!==`0`;colors=Ni;colorsFor=null;get groundColor(){return this.colors.grass}constructor(e){this.canvas=e,this.ctx=e.getContext(`2d`),e.style.display=this.visible?``:`none`}toggle(){return this.visible=!this.visible,localStorage.setItem(Pi,this.visible?`1`:`0`),this.canvas.style.display=this.visible?``:`none`,this.visible}draw(e,t,n,r){if(!this.visible)return;let i=this.ctx,a=this.canvas.width,o=e.width,s=e.depth,c=(a-12)/(o+s);i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,a,a);let l=a/2-(o-s)/2*c;i.setTransform(c,c,-c,c,l,6),e!==this.colorsFor&&(this.colorsFor=e,this.colors=Ii(e));for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=e.kindAt(n,t);r&&(i.fillStyle=this.colors[r],i.fillRect(n,t,1.04,1.04))}for(let e of t){let[t,n,r,a]=e.area;i.fillStyle=e.locked?`#9a8a7a`:`#ffd479`,i.fillRect(t,n,r-t,a-n)}for(let e of n)i.fillStyle=e.color,i.beginPath(),i.arc(e.x,e.z,e.size,0,Math.PI*2),i.fill();i.save(),i.translate(r.x,r.z),i.rotate(-r.heading),i.fillStyle=`#ffffff`,i.strokeStyle=`#000000`,i.lineWidth=.12,i.beginPath(),i.moveTo(0,.75),i.lineTo(.45,-.4),i.lineTo(0,-.15),i.lineTo(-.45,-.4),i.closePath(),i.fill(),i.stroke(),i.restore()}},Ri=e=>e*e*(3-2*e),zi=class{hours=9;update(e){this.hours=(this.hours+e*24/480)%24}get daylight(){let e=this.hours;return e<5||e>=20?0:e<7?Ri((e-5)/2):e<18?1:1-Ri((e-18)/2)}get glow(){let e=this.hours;return Math.max(0,1-Math.abs(e-19)/1.3,1-Math.abs(e-6)/1.3)}get label(){let e=Math.floor(this.hours);return`${e<5?`밤`:e<7?`새벽`:e<11?`아침`:e<17?`낮`:e<20?`저녁`:`밤`} ${e%12==0?12:e%12}시`}},Bi={clear:`맑음`,cloudy:`흐림`,rain:`비`,fog:`안개`},Vi=90,Hi=[[`clear`,.45],[`cloudy`,.2],[`rain`,.2],[`fog`,.15]],Ui=1200,Wi={w:26,h:12,d:26},Gi=14,Ki=class{kind=`clear`;rain=0;fog=0;cloud=0;timer=120;object;pos;mat;onChange=()=>{};constructor(){this.pos=new Float32Array(Ui*6);for(let e=0;e<Ui;e++)this.resetDrop(e,Math.random()*Wi.h);let e=new me;e.setAttribute(`position`,new ce(this.pos,3)),this.mat=new ee({color:0xb8c8e0,transparent:!0,opacity:0,depthWrite:!1}),this.object=new i(e,this.mat),this.object.frustumCulled=!1,this.object.visible=!1}set(e,t=!1){this.kind=e,this.timer=Vi+Math.random()*70,t&&(this.rain=+(e===`rain`),this.fog=+(e===`fog`),this.cloud=e===`rain`?1:e===`cloudy`?.7:e===`fog`?.4:0)}update(e,t,n){if(this.timer-=e,this.timer<=0){let e=Math.random(),t=`clear`;for(let[n,r]of Hi)if((e-=r)<=0){t=n;break}t!==this.kind&&this.onChange(t),this.set(t)}let r=Math.min(1,e*.25),i=this.kind;this.rain+=(+(i===`rain`)-this.rain)*r,this.fog+=(+(i===`fog`)-this.fog)*r;let a=i===`rain`?1:i===`cloudy`?.7:i===`fog`?.4:0;if(this.cloud+=(a-this.cloud)*r,this.object.visible=n&&this.rain>.02,this.mat.opacity=this.rain*.55,!this.object.visible)return;this.object.position.set(t.x,0,t.z);let o=Gi*e,s=this.pos;for(let e=0;e<Ui;e++){let t=e*6;s[t+1]-=o,s[t+4]-=o,s[t+4]<0&&this.resetDrop(e,Wi.h)}this.object.geometry.getAttribute(`position`).needsUpdate=!0}resetDrop(e,t){let n=(Math.random()-.5)*Wi.w,r=(Math.random()-.5)*Wi.d,i=e*6;this.pos.set([n,t,r,n+.06,t-.4,r+.03],i)}},qi=class{el;items;active=!1;index=0;listEl;noteEl;clicked=null;constructor(e,t){this.el=e,this.items=t,e.innerHTML=`<div class="box"><div class="head">멈춤 · 설정</div><div class="items"></div><div class="note"></div>
      <div class="help">${Tt?`항목을 눌러 실행 &nbsp; 값은 <b>◀ ▶</b>를 눌러 바꾸기`:`<b>↑ ↓</b> 고르기 &nbsp; <b>← →</b> 값 바꾸기 &nbsp; <b>Space</b> 실행 &nbsp; <b>Esc</b> 닫기`}</div></div>`,this.listEl=e.querySelector(`.items`),this.noteEl=e.querySelector(`.note`)}open(){this.active=!0,this.index=0,this.el.classList.add(`show`),this.render()}close(){this.active=!1,this.el.classList.remove(`show`),this.noteEl.textContent=``}note(e){this.noteEl.textContent=e}update(e){if(!this.active)return;let t=this.items.length,n=!1;(e.wasPressed(`ArrowUp`)||e.wasPressed(`KeyW`))&&(this.index=(this.index+t-1)%t,n=!0),(e.wasPressed(`ArrowDown`)||e.wasPressed(`KeyS`))&&(this.index=(this.index+1)%t,n=!0);let r=e.wasPressed(`ArrowLeft`)||e.wasPressed(`KeyA`)?-1:e.wasPressed(`ArrowRight`)||e.wasPressed(`KeyD`)?1:0,i=e.wasPressed(`Space`)||e.wasPressed(`Enter`);this.clicked&&(this.index=this.clicked.i,r=this.clicked.dir,i=r===0,this.clicked=null,n=!0);let a=this.items[this.index];r&&a.change?(a.change(r),n=!0):i&&(a.run?a.run():a.change?.(1),n=!0),n&&this.active&&this.render()}render(){this.listEl.innerHTML=``,this.items.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`item${t===this.index?` on`:``}`;let r=document.createElement(`span`);if(r.textContent=e.label,n.appendChild(r),e.value){let t=document.createElement(`span`);t.className=`val`,t.innerHTML=e.change?`<i data-d="-1">◀</i><b></b><i data-d="1">▶</i>`:`<b></b>`,t.querySelector(`b`).textContent=e.value(),n.appendChild(t)}n.addEventListener(`click`,e=>{let n=Number(e.target.dataset.d??0);this.clicked={i:t,dir:n}}),this.listEl.appendChild(n)})}},Ji=e=>`${Math.round(e*100)}%`,Yi=(e,t)=>Math.round((e+t*.1)*10)/10;function Xi(e,t){let n=!1,r=new qi(e,[{label:`음악 음량`,value:()=>Ji(t.music().volume),change:e=>t.music().setVolume(Yi(t.music().volume,e))},{label:`효과음 음량`,value:()=>Ji(t.sound().sfxVolume),change:e=>{t.sound().setSfxVolume(Yi(t.sound().sfxVolume,e)),t.sound().play(`pickup`)}},{label:`미니맵`,value:()=>t.minimap().visible?`켬`:`끔`,change:()=>t.minimap().toggle()},{label:`조작 방식`,value:()=>t.tank()?`탱크(원작식)`:`화면 기준`,change:()=>t.toggleTank()},...Tt?[]:[{label:`키 안내`,value:()=>t.keysShown()?`보임`:`숨김`,change:()=>t.toggleKeys()}],{label:`도움말 팁`,value:()=>t.tips().enabled?`켬`:`끔`,change:()=>t.tips().toggle()},{label:`그래픽 품질`,value:t.qualityLabel,change:()=>t.toggleQuality()},{label:`저장하기`,run:()=>{t.save(),r.note(`${t.slot()}번 칸에 저장했다`)}},{label:`불러오기`,run:()=>{r.close(),t.load()}},{label:`타이틀로`,run:()=>{n&&location.reload(),n=!0,r.note(`한 번 더 누르면 타이틀로 간다 — 저장하지 않은 진행은 사라진다`)}},{label:`기록 · 업적`,run:()=>{r.close(),t.openRecords()}},{label:`닫기`,run:()=>r.close()}]),i=r.open.bind(r);return r.open=()=>{n=!1,i()},r}function Zi(e){let t=Ei(e,Kn,vn,Wn);return t?{title:`이어 하기 — ${Wn[t.scene].name}`,detail:`생명력 ${t.life} · ${ki(t.savedAt)} 저장 · ${Yn(e=>t.flags.includes(e))}`,empty:!1}:Di(e)?{title:`새로 시작`,detail:`읽을 수 없는 저장(깨졌거나 이 게임보다 새 판) — 새로 시작하면 덮어쓴다`,empty:!1}:{title:`새로 시작`,detail:`빈 칸`,empty:!0}}function Qi(){let e=0,t=-1;for(let n=1;n<=3;n++){let r=Ei(n,Kn,vn,Wn);r&&r.savedAt>t&&(e=n-1,t=r.savedAt)}return e}var $i=e=>[`done`,`ch2`,`done5`,`ch4`,`done3`,`ch6`,`ch7`].some(e.has),ea=[`fix:sunflower`,`fix:bench`,`fix:lamp`,`fix:pots`,`fix:flowers`],ta=[{id:`move`,when:e=>e.playTime>1,text:e=>e.touch?`왼쪽 아래 조이스틱으로 걷는다. 오른쪽 "행동" 버튼으로 말을 걸거나 살펴본다`:`↑ ↓로 앞뒤로 걷고 ← →로 돈다. C를 누르면 누른 방향으로 걷는 방식으로 바뀐다`},{id:`talk`,when:e=>e.playTime>12&&!e.has(`quest`),text:e=>e.touch?`고슴도치 정원사 토비에게 가까이 가서 "행동"을 누르면 말을 건다`:`고슴도치 정원사 토비에게 가까이 가서 Space를 누르면 말을 건다`},{id:`modes`,when:e=>e.has(`quest`)&&!e.has(`has:key`),text:e=>e.touch?`"행동" 버튼을 길게 누르면 행동 모드 넷이 펼쳐진다 — 손가락을 끌어 고른다. 공격 모드의 "행동"은 박치기. 상자를 부숴 보자`:`1~4로 행동 모드를 바꾼다. 3 공격 모드에서 Space는 박치기 — 상자를 부숴 보자`},{id:`ball`,when:e=>e.has(`has:key`)||e.playTime>90,text:e=>e.touch?`"공" 버튼으로 테니스공을 던진다. 행동 모드마다 날아가는 모양이 다르다`:`F로 테니스공을 던진다. 행동 모드마다 날아가는 모양이 다르다 — 운동 모드는 높이, 공격 모드는 멀리 낮게`},{id:`bark`,when:e=>e.enemiesNear||e.playTime>60,text:e=>e.touch?`"짖기" 버튼으로 짖으면 둘레 늑대의 잿빛이 털린다. 하지만 멀리까지 들려서 다른 늑대도 온다`:`R로 짖으면 둘레 늑대의 잿빛이 털린다. 하지만 멀리까지 들려서 다른 늑대도 온다`},{id:`sniff`,when:e=>e.has(`has:sniff`),text:e=>e.touch?`"냄새" 버튼을 누르면 가까운 물건 쪽으로 냄새 줄기가 이어진다. 숨은 조가비를 찾아보자`:`G로 냄새를 맡으면 가까운 물건 쪽으로 냄새 줄기가 이어진다. 숨은 조가비를 찾아보자`},{id:`enemy`,when:e=>e.enemiesNear,text:e=>e.touch?`잿빛 늑대는 보면 쫓아온다. 은밀 모드에서 "행동"을 누르고 있으면 숨는다`:`잿빛 늑대는 보면 쫓아온다. 4 은밀 모드에서 Space를 누르고 있으면 숨고, 웅크려 걸으면 들키기 어렵다`},{id:`life`,when:e=>e.life<=3,text:()=>`생명력이 낮다! 상자를 부수면 하트가 나오기도 한다. 쓰러지면 마지막으로 도착한 곳에서 다시 시작한다`},{id:`save`,when:e=>e.scene!==`garden`,text:e=>e.touch?`새 장소에 도착하면 자동 저장된다. ☰ 메뉴에서 직접 저장할 수도 있다`:`새 장소에 도착하면 자동 저장된다. Esc 메뉴나 K로 직접 저장할 수도 있다`},{id:`night`,when:e=>e.night,text:()=>`밤이 되었다. 밤에는 잿빛 늑대가 멀리 보지 못한다. 등불이 있으면 어두운 곳이 밝아진다`},{id:`rebuild`,when:e=>e.has(`kong`)&&e.shells>=14&&!ea.every(e.has),text:()=>`조가비가 모였다. 정원 연못가의 막내 햄스터 콩에게 보태면 들판에 해바라기 · 쉼터 · 등불이 생긴다`},{id:`dye`,when:e=>e.has(`has:charm`)&&e.greyScarf&&$i(e)&&e.shells>=8,text:()=>`보리의 회색 목도리 — 핍네 집 오라 할머니가 다리에 돌아온 빛깔로 물들여 준다`},{id:`shop:desert`,when:e=>e.scene===`desert`&&e.playTime>0,text:()=>`사막 북동쪽의 미어캣 틱이 잡화를 판다 — 냄새를 더 멀리 맡는 모래 안경, 마법을 늘리는 사막 부적`},{id:`shop:snowmount`,when:e=>e.scene===`snowmount`,text:()=>`오두막 동쪽 구조대원 하늘이 구조대 물품을 판다 — 짖기를 더 자주 하는 호루라기, 생명력이 저절로 차는 담요`},{id:`map`,when:e=>e.playTime>150,text:e=>e.touch?`오른쪽 위 미니맵의 노란 칸이 출구다. ☰ 메뉴에서 소리 · 미니맵을 바꿀 수 있다`:`오른쪽 위 미니맵의 노란 칸이 출구다. V 미니맵 · H 조작 안내 · Esc 메뉴`}],na=`lba-web-tips`,ra=7,ia=4,aa=class{el;enabled=localStorage.getItem(na)!==`0`;timer=0;constructor(e){this.el=e}toggle(){return this.enabled=!this.enabled,localStorage.setItem(na,this.enabled?`1`:`0`),this.enabled||this.el.classList.remove(`show`),this.enabled}update(e,t,n,r){if(t)return;if(this.timer-=e,this.el.classList.contains(`show`)){this.timer<=0&&(this.el.classList.remove(`show`),this.timer=ia);return}if(!this.enabled||this.timer>0)return;this.timer=1;let i=n(),a=ta.find(e=>!i.has(`tip:${e.id}`)&&e.when(i));a&&(r(a.id),this.el.innerHTML=`<b>도움말</b> ${a.text(i)}`,this.el.classList.add(`show`),this.timer=ra)}},oa=700,sa=13,ca=9,la=class{points;pos;speed;phase;constructor(){this.pos=new Float32Array(oa*3),this.speed=new Float32Array(oa),this.phase=new Float32Array(oa);for(let e=0;e<oa;e++)this.pos[e*3]=(Math.random()*2-1)*sa,this.pos[e*3+1]=Math.random()*ca,this.pos[e*3+2]=(Math.random()*2-1)*sa,this.speed[e]=.8+Math.random()*.8,this.phase[e]=Math.random()*Math.PI*2;let e=new me;e.setAttribute(`position`,new ce(this.pos,3));let t=new we({color:0xffffff,size:.09,transparent:!0,opacity:.9,depthWrite:!1,fog:!1});this.points=new g(e,t),this.points.frustumCulled=!1,this.points.visible=!1}update(e,t,n,r,i){if(this.points.visible=t,!t)return;this.points.position.set(n.x,0,n.z);let a=.4+r*3.5;for(let t=0;t<oa;t++){let n=t*3;this.pos[n]+=(Math.sin(i*1.3+this.phase[t])*.3+a)*e,this.pos[n+1]-=this.speed[t]*(1+r)*e,this.pos[n+2]+=(Math.cos(i*1.1+this.phase[t])*.3-a*.4)*e,this.pos[n+1]<0&&(this.pos[n+1]+=ca),this.pos[n]>sa&&(this.pos[n]-=26),this.pos[n+2]<-13&&(this.pos[n+2]+=26),this.pos[n+2]>sa&&(this.pos[n+2]-=26)}this.points.geometry.attributes.position.needsUpdate=!0}},N={toFoot:1.6,climb:8,white:1.6},ua=[{at:4,file:`family-mom.mp3`,caption:`멀리서 — "보리야—"`},{at:5.6,file:`family-child.mp3`,caption:`멀리서 — "보리야! 여기야!"`},{at:7.4,file:`family-dad.mp3`,caption:`멀리서 — "잘 왔다, 보리야."`}],da=Math.PI*.42,fa=class{d;active=!1;t=0;from=new v;center=new v;radius=8;nextVoice=0;sparkle=0;done=()=>{};constructor(e){this.d=e}start(e,t){this.active=!0,this.t=0,this.nextVoice=0,this.sparkle=0,this.done=t,this.from.copy(this.d.player.position),this.center.set(e.at[0],0,e.at[1]),this.radius=e.radius+.02;for(let e of ua)this.d.sound.preloadVoice(this.d.soundBase+e.file)}onArch(e,t,n){let r=this.radius*Math.cos(e),i=this.radius*Math.sin(e),a=Math.SQRT1_2;return n.set(this.center.x+r*a+t*a,i,this.center.z-r*a+t*a)}update(e){if(!this.active)return;this.t+=e;let{player:t,iso:n,effects:r,sound:i,fade:a,toast:o}=this.d,s=this.t,c=new v,l=Math.atan2(Math.SQRT1_2,-Math.SQRT1_2),u=Math.PI;if(s<N.toFoot){let n=this.onArch(Math.PI,0,new v),r=s/N.toFoot;c.lerpVectors(this.from,n,r),c.y=0,t.ride(c,Math.atan2(n.x-this.from.x,n.z-this.from.z),e,1.2)}else{let n=Math.min(1,(s-N.toFoot)/N.climb),r=n*n*(3-2*n);u=Math.PI+(da-Math.PI)*r,this.onArch(u,0,c),t.ride(c,l,e,n<1?1.1:0)}let d=this.d.jae();if(d){let t=s<N.toFoot?c.clone().add(new v(-.7,0,.7)):this.onArch(Math.min(Math.PI,u+.07),.55,new v);d.puppet(t,l,1.1,e)}for(n.recenter(),n.setView(13+5*Math.min(1,s/(N.toFoot+N.climb))),this.sparkle-=e,this.sparkle<=0&&s>N.toFoot&&(this.sparkle=.35,r.sparkle(c));this.nextVoice<ua.length&&s>=ua[this.nextVoice].at;){let e=ua[this.nextVoice++];i.playVoice(this.d.soundBase+e.file),o(e.caption)}let f=N.toFoot+N.climb;s>=f&&!a.classList.contains(`white`)&&a.classList.add(`white`,`on`),s>=f+N.white&&(this.active=!1,this.d.jae()?.release(),n.setView(13),this.done())}},pa=()=>({time:0,robots:0,crates:0,deaths:0,balls:0,barks:0,sniffs:0,targets:0,pushes:0,ach:[]}),ma=[{id:`story1`,name:`정원사의 친구`,desc:`1장 「그리움」 — 붉은 빛 조각을 토비에게 가져다주었다`,test:(e,t)=>t(`done`)},{id:`ch2`,name:`고개 숙인 사자 왕`,desc:`2장 「자존심」 — 사자 왕 라함이 처음으로 고맙다고 말했다`,test:(e,t)=>t(`ch2`)},{id:`story5`,name:`바람의 노래`,desc:`3장 「기다림」 — 바람 언덕의 풍차를 돌렸다`,test:(e,t)=>t(`done5`)},{id:`story4`,name:`기억 지킴이`,desc:`4장 「소속」의 절반 — K-9에게 인식표를 돌려주었다`,test:(e,t)=>t(`done4`)},{id:`ch4`,name:`은빛 무리의 한 식구`,desc:`4장 「소속」 — 깊은 숲의 늑대 무리가 보리를 받아들였다`,test:(e,t)=>t(`ch4`)},{id:`story2`,name:`바다의 진주`,desc:`5장 「책임」의 절반 — 미나에게 진주를 가져다주었다`,test:(e,t)=>t(`done2`)},{id:`story3`,name:`등대의 불빛`,desc:`5장 「책임」 — 등대 렌즈를 되찾아 불을 밝혔다`,test:(e,t)=>t(`done3`)},{id:`ch6`,name:`눈 속의 구조대`,desc:`6장 「희생」 — 길 잃은 아기 펭귄 셋을 오두막으로 데려왔다`,test:(e,t)=>t(`ch6`)},{id:`ch7`,name:`곁에 앉아 준 친구`,desc:`7장 「용서」 — 들개 재 곁에 가만히 앉아 주었다`,test:(e,t)=>t(`ch7`)},{id:`dream`,name:`꿈길`,desc:`꿈에서 가족을 만났다`,test:(e,t)=>t(`dream1`)},{id:`swim`,name:`헤엄치는 개`,desc:`바닷가 남동쪽 작은 모래톱까지 헤엄쳐 갔다`,test:(e,t)=>t(`seen:sandbar`)},{id:`rebuild`,name:`들판 가꾸기`,desc:`콩과 함께 들판 다섯 곳을 가꾸었다`,test:(e,t)=>[`fix:sunflower`,`fix:bench`,`fix:lamp`,`fix:pots`,`fix:flowers`].every(t)},{id:`puzzle`,name:`돌 밀기 달인`,desc:`등대 안 발판 퍼즐을 풀었다`,test:(e,t)=>t(`puzzle`)},{id:`ring`,name:`반짝이는 반지`,desc:`마법 반지를 얻었다`,test:(e,t)=>t(`has:ring`)},{id:`crates`,name:`상자 부수기 장인`,desc:`상자를 12개 부쉈다`,test:e=>e.crates>=12},{id:`robots`,name:`되찾은 친구들`,desc:`잿빛에 물든 동물 4마리의 잿빛을 털어냈다`,test:e=>e.robots>=4},{id:`balls`,name:`공놀이꾼`,desc:`테니스공을 50번 던졌다`,test:e=>e.balls>=50},{id:`phoenix`,name:`다시 일어나기`,desc:`쓰러졌다가 다시 일어났다`,test:e=>e.deaths>=1},{id:`night`,name:`밤 산책`,desc:`밤에 바깥을 걸었다`,test:(e,t)=>t(`seen:night`)},{id:`rain`,name:`빗속의 여행자`,desc:`비 오는 날 바깥을 걸었다`,test:(e,t)=>t(`seen:rain`)}];function ha(e){let t=Math.floor(e/60),n=Math.floor(t/60);return n>0?`${n}시간 ${t%60}분`:`${t}분 ${Math.floor(e%60)}초`}var ga=0,_a=[],va=(e,t=[])=>{ga=e,_a=t};function ya(){return Dt.map((e,t)=>{let n=`#${k[t].color.toString(16).padStart(6,`0`)}`,r=_a[t]?`✓`:e.flag?``:`준비 중`;return`<div class="ch${_a[t]?` got`:``}${e.flag?``:` todo`}"><u style="background:${n}"></u><b>${e.n}장 「${e.heart}」</b><span>${e.place}</span><em>${r}</em></div>`}).join(``)}function ba(e){return[[`플레이 시간`,ha(e.time)],[`무지개 다리`,`${ga} / 7 빛깔`],[`잿빛을 털어낸 동물`,`${e.robots}마리`],[`부순 상자`,`${e.crates}개`],[`던진 테니스공`,`${e.balls}번`],[`불 켠 과녁`,`${e.targets}개`],[`민 돌`,`${e.pushes}번`],[`쓰러진 횟수`,`${e.deaths}번`]].map(([e,t])=>`<div class="row"><span>${e}</span><b>${t}</b></div>`).join(``)}var xa=class{el;active=!1;closeAt=0;constructor(e){this.el=e,e.addEventListener(`click`,()=>{this.active&&performance.now()>this.closeAt&&this.close()})}openRecords(e){let t=new Set(e.ach),n=ma.map(e=>`<div class="ach${t.has(e.id)?` got`:``}"><b>${t.has(e.id)?`★`:`☆`} ${e.name}</b><small>${t.has(e.id)?e.desc:`아직 얻지 못했다`}</small></div>`).join(``);this.show(`<div class="head">기록 · 업적</div>
      <div class="stats">${ba(e)}</div>
      <div class="chapters">${ya()}</div>
      <div class="sub">업적 ${t.size} / ${ma.length}</div>
      <div class="achs">${n}</div>
      <div class="help">${Tt?`<b>눌러서</b> 닫기`:`<b>Space</b> · <b>Esc</b> 닫기`}</div>`)}openFinale(e){this.show(`<div class="head big">무지개 다리 너머</div>
      <div class="lead">일곱 빛깔이 이어진 다리 위로, 보리와 재가 나란히 걸어간다. 뒤에서 친구들이 꼬리를 흔든다.<br />
        다리 끝 빛의 언덕에서 바람이 불어온다. 그 바람에 실려, 오래전 익숙한 목소리가 들린다.<br />
        <b>"보리야—"</b><br />
        보리는 뛰지 않았다. 그 목소리가 기다려 줄 거라는 걸, 이제는 알기 때문이다.</div>
      <div class="stats">${ba(e)}</div>
      <div class="sub">업적 ${e.ach.length} / ${ma.length} — 끝까지 함께해 줘서 고마워요</div>
      <div class="credits">
        <div>무지개 다리 너머 · LBA 스타일 웹게임 토이 프로젝트</div>
        <div>엔진 three.js · 캐릭터 몸 · 동작 KayKit Adventurers (Kay Lousberg, CC0) + 동물 모습은 Blender 스크립트로 직접 만듦</div>
        <div>소리 · 음악 Web Audio로 직접 만듦</div>
        <div>떠나보낸 모든 친구들에게</div>
      </div>
      <div class="help">${Tt?`<b>눌러서</b>`:`<b>Space</b>`} 들판으로 돌아가 계속 돌아다니기</div>`)}close(){this.active=!1,this.el.classList.remove(`show`)}update(e){!this.active||performance.now()<this.closeAt||(e.wasPressed(`Space`)||e.wasPressed(`Enter`)||e.wasPressed(`Escape`))&&this.close()}show(e){this.el.innerHTML=`<div class="box">${e}</div>`,this.el.classList.add(`show`),this.active=!0,this.closeAt=performance.now()+600}},Sa=class{el;loaded=0;total=0;base=0;busy=!1;failed=0;hideTimer=0;text;fill;constructor(e){this.el=e,e.innerHTML=`<span></span><em><i></i></em>`,this.text=e.querySelector(`span`),this.fill=e.querySelector(`i`);let t=de;t.onStart=(e,t,n)=>{this.base=t,this.show(t,n)},t.onProgress=(e,t,n)=>this.show(t,n),t.onError=()=>this.failed++,t.onLoad=()=>{this.busy=!1,this.render(),clearTimeout(this.hideTimer),this.hideTimer=window.setTimeout(()=>!this.busy&&this.el.classList.remove(`show`),500)}}static dropBoot(){let e=document.getElementById(`boot`);e&&(e.classList.add(`gone`),setTimeout(()=>e.remove(),400))}show(e,t){this.loaded=e,this.total=t,this.busy=e<t,clearTimeout(this.hideTimer),this.el.classList.add(`show`),this.render()}render(){let e=this.loaded-this.base,t=this.total-this.base;this.text.textContent=`모델 불러오는 중 ${e} / ${t}`,this.fill.style.width=`${t?Math.round(e/t*100):0}%`}},Ca=5.5,wa=.14,Ta=class{object=new y;npc=null;points=[];seg=0;t=0;done=null;constructor(){let t=new f({color:0x9a6a3a}),n=new f({color:0xc8362e}),r=new e(new T(.62,.07,1),t);r.position.y=.1;let i=new e(new T(.62,.07,.3),t);i.position.set(0,.2,.58),i.rotation.x=-.9,this.object.add(r,i);for(let t of[-.26,.26]){let r=new e(new T(.05,.05,1.15),n);r.position.set(t,.03,.05),this.object.add(r)}this.object.traverse(e=>e.castShadow=!0),this.object.visible=!1}get active(){return this.npc!==null}start(e,t,n,r){let i=e.position.clone(),a=br(t,i,{x:n[0],z:n[1]},t.topAt(i.x,i.z)+.6)??[n];this.points=[i,...a.map(([e,n])=>new v(e,t.topAt(e,n),n))],this.points.length<2&&this.points.push(new v(n[0],t.topAt(n[0],n[1]),n[1])),this.npc=e,this.seg=0,this.t=0,this.done=r,this.object.visible=!0,this.place(0)}finish(){this.npc&&(this.seg=this.points.length-2,this.t=1,this.update(0))}update(e){if(!this.npc)return;let t=this.points[this.seg],n=this.points[this.seg+1],r=Math.max(.01,t.distanceTo(n));for(this.t+=Ca*e/r;this.t>=1&&this.seg<this.points.length-2;)--this.t,this.seg++;if(this.t>=1){let e=this.npc;this.npc=null,this.object.visible=!1,e.release(),this.done?.()}else this.place(e)}place(e){let t=this.points[this.seg],n=this.points[this.seg+1],r=t.clone().lerp(n,Math.min(1,this.t)),i=Math.atan2(n.x-t.x,n.z-t.z);this.object.position.copy(r);let a=this.object.rotation.y,o=Math.atan2(Math.sin(i-a),Math.cos(i-a));this.object.rotation.y=e>0?a+o*Math.min(1,e*10):i,this.npc.puppet(r.clone().setY(r.y+wa),this.object.rotation.y,0,e)}},Ea=0x9a9ca4,Da=new v(0,.24,.03);function Oa(e){if(e(`scarf:rainbow`))return 7;for(let t=0;t<k.length;t++)if(e(`scarf:${t}`))return t;return-1}function ka(){let e=document.createElement(`canvas`);e.width=70,e.height=8;let t=e.getContext(`2d`);k.forEach((e,n)=>{t.fillStyle=`#${e.color.toString(16).padStart(6,`0`)}`,t.fillRect(n*10,0,10,8)});let n=new ye(e);return n.colorSpace=te,n.wrapS=ne,n.repeat.set(2,1),n}var Aa=class{object=new y;mat=new f({color:Ea});rainbow=null;shown=-2;constructor(){let t=new e(new ae(.25,.09,8,22),this.mat);t.rotation.x=Math.PI/2,t.scale.set(1.05,1.1,.85);let n=new T(.14,.34,.05),r=new e(n,this.mat);r.position.set(-.09,-.17,.27),r.rotation.z=.12;let i=new e(n,this.mat);i.position.set(.07,-.22,.26),i.rotation.z=-.1,this.object.add(t,r,i),this.object.traverse(e=>e.castShadow=!0),this.object.name=`scarf`}attach(e,t=Da){let n=e.getObjectByName(`chest`);if(!n)return!1;e.updateMatrixWorld(!0);let r=new v;return n.getWorldScale(r),this.object.scale.set(1/r.x,1/r.y,1/r.z),this.object.position.copy(t).divide(r),n.add(this.object),!0}setColor(e){e!==this.shown&&(this.shown=e,e===7?(this.rainbow??=ka(),this.mat.map=this.rainbow,this.mat.color.setHex(0xffffff)):(this.mat.map=null,this.mat.color.setHex(e<0?Ea:k[e].color)),this.mat.needsUpdate=!0)}get colorIndex(){return this.shown}},ja=new Sa(document.getElementById(`loadbar`));Sa.dropBoot();var P=pa(),Ma=new zi,F=new Ki,I=new Zn,Na=new sr;I.onUnlock=(e,t)=>Na.attach(e,t);var L=new fe({antialias:!0});L.setPixelRatio(Math.min(window.devicePixelRatio,2)),L.setSize(window.innerWidth,window.innerHeight),L.shadowMap.enabled=!0,L.shadowMap.type=1,document.body.appendChild(L.domElement),window.addEventListener(`resize`,()=>L.setSize(window.innerWidth,window.innerHeight));var R=new re;R.background=new C;var Pa=new Ce(0xffffff,500,600);R.fog=Pa;var Fa=new Se(0xdff2ff,5599306,1.1),z=new oe(0xfff1d6,1.6);z.castShadow=!0,z.shadow.mapSize.set(2048,2048);var Ia=localStorage.getItem(`lba-web-quality`)??(matchMedia(`(pointer: coarse)`).matches?`low`:`high`);function La(){L.setPixelRatio(Ia===`high`?Math.min(window.devicePixelRatio,2):1);let e=Ia===`high`?2048:1024;z.shadow.mapSize.x!==e&&(z.shadow.mapSize.set(e,e),z.shadow.map?.dispose(),z.shadow.map=null),L.setSize(window.innerWidth,window.innerHeight)}La(),Object.assign(z.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:80}),z.shadow.bias=-5e-4,R.add(Fa,z,z.target);var Ra=new Map;function za(e){let t=Ra.get(e);if(t)return t;let n=Wn[e];if(!n)throw Error(`없는 장면: ${e}`);let r=Kr(n,{setupEnemy:(e,t)=>{e.onHitPlayer=e=>co(1,e),e.onAlert=()=>{e.def.sentry&&W.flags.has(`c4pass`)||I.play(`alert`)},e.onSwing=()=>I.play(`swing`),e.onCharge=()=>I.play(`roar`),e.onSpot=e=>{$||G(`spotted:${e.def.id}`)},e.onRestored=e=>{H.ashLift(e.position),I.play(`restore`),yo(t,`shell`,3,e.position.x,e.position.z,e.position.y),t.spawn(`tuft`,e.position.x,e.position.z,e.position.y)},e.onThanks=()=>I.play(`bark`),e.onDefeated=e=>{I.play(`defeat`),W.flags.add(`freed:${e.def.id}`),P.robots++,t.spawn(`heart`,e.position.x,e.position.z,e.position.y),G(`defeat:${e.def.id}`)}},onPlate:(e,t)=>G(`${t?`plate`:`unplate`}:${e}`)});return Ra.set(e,r),r}var B=za(Gn);R.add(B.group);var V=new Ze(B.world.start);R.add(V.object);var Ba=new d(0xffd59a,0,7,1.4);Ba.position.set(.25,1,.2),V.object.add(Ba);var Va=`모델 불러오는 중…`;dt.load(ht.file,ht.height,ht.opts).then(e=>{V.setCharacter(e),Ha.attach(e.root),Va=``}).catch(e=>{console.warn(`캐릭터 모델을 불러오지 못해 기본 모델을 쓴다`,e),Va=`모델 불러오기 실패 — 기본 모델 사용`});var Ha=new Aa,H=new Yt;R.add(H.group);var U=new fn(document.getElementById(`dialog`));U.onType=()=>I.play(`blip`);var W=new pn(Kn,{say(e,t){let n=qn[e]??{name:e,color:`#fff`};U.open(e,n.name,n.color,qo.enabled?t.map(wt):t)},busy:()=>U.active||uo.active,toast:e=>X(e),spawn:(e,t,n)=>B.items.spawn(e,t,n,B.world.topAt(t,n)),open:(e,t)=>{B.world.openDoor(e,t)&&I.play(`door`)},emote:(e,t)=>B.npcs.find(t=>t.def.id===e)?.emote(t),go:(e,t,n,r,i)=>i===`boat`?Ao({to:e,at:[t,n],heading:r}):Oo({to:e,at:[t,n],heading:r}),melody:e=>I.melody(e),unlight:()=>B.world.resetTargets(),shop:e=>_o.open(e),howl:()=>I.play(`howl`),sled:e=>{let t=B.npcs.find(t=>t.def.id===e&&!t.away);t&&B.def.sledTo&&(I.play(`swing`),uo.start(t,B.world,B.def.sledTo,()=>{I.play(`pickup`),fo=!0}))},finale:()=>{I.play(`rainbow`),po.start(B.def.bridge??{at:[12,-2.5],radius:8},()=>{for(let e=0;e<ma.length;e++)Ho();zo.openFinale(P),V.teleport(12.5,2.5,Math.PI,B.world),J.snap(V.position),lo.classList.remove(`on`),setTimeout(()=>lo.classList.remove(`white`),1500)})},shells:e=>{Z.shells+=e,I.play(`pickup`),X(`조가비 +${e} (모두 ${Z.shells}개)`)},setTime:e=>{Ma.hours=e}}),G=e=>W.fire(`${B.def.id}:${e}`),Ua=[],Wa={run:4.5,walk:1.6,land:4,crate:5,ball:3.5,bark:7},Ga={radius:3.5,damage:1,stun:.8,cool:1.6},Ka=0,qa=3,Ja,Ya=0,Xa={range:18,cool:3},Za=0,Qa=0,$a={shell:`조가비`,heart:`하트`,flask:`마법 물약`,tuft:`털뭉치`,bell:`낙타 방울`};function eo(e,t){let n=e-t,r=-e-t;return[`오른쪽`,`오른쪽 위`,`위`,`왼쪽 위`,`왼쪽`,`왼쪽 아래`,`아래`,`오른쪽 아래`][Math.round(Math.atan2(r,n)/(Math.PI/4)+8)%8]}var to=k.map(()=>!1),no=``,ro=()=>Ot(e=>W.flags.has(e));function io(e,t,n){let r=B.def.outdoor?1-.4*F.rain:1;Ua.push({x:e,z:t,r:n*r})}function ao(e,t){let n=B.world.breakCrate(e,t);if(!n)return!1;H.crateBurst(n),I.play(`crate`),P.crates++,io(n.x,n.z,Wa.crate);let r=Math.floor(e),i=Math.floor(t);return G(`crate:${r},${i}`)||(B.items.spawn((r+i)%2==0?`heart`:`flask`,r+.5,i+.5,B.world.topAt(e,t)),B.items.spawn(`shell`,r+.85,i+.5,B.world.topAt(e,t)),X(B.world.cratesLeft===0?`이곳 상자를 모두 부쉈다!`:`상자를 부쉈다 (남은 상자 ${B.world.cratesLeft}개)`)),!0}var K=new Jt;R.add(...K.objects),K.onHitCrate=(e,t)=>ao(e,t),K.onHitTarget=(e,t)=>oo(e,t);function oo(e,t){if(!B.world.isTarget(e,t))return!1;let n=B.world.hitTarget(e,t);if(n){let r=B.def.bells?.[n];r===void 0?I.play(`pickup`):I.bell(r),P.targets++,H.splash(new v(Math.floor(e)+.5,1.1,Math.floor(t)+.5)),G(`target:${n}`)}return!0}K.onSplash=e=>{H.splash(e),I.play(`splash`),io(e.x,e.z,Wa.ball)},K.onBounce=(e,t)=>{I.ballBounce(t),io(e.x,e.z,Wa.ball)},K.hitTest=e=>{for(let t of B.enemies)if(t.alive&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<.45&&e.y>t.position.y&&e.y<t.position.y+1.4)return t.hurt(W.flags.has(`has:hardball`)?2:1,e),t.alive&&I.play(`yelp`),!0;return!1};var so={to:Gn,at:[B.world.start.x,B.world.start.z],heading:0},q=-1;function co(e,t){q>=0||!V.hurt(e,t)||(I.play(`hurt`),V.life<=0&&(q=1.6,V.playDeath(),I.play(`death`),P.deaths++,X(`쓰러졌다… 마지막으로 도착한 곳에서 다시 시작한다`)))}var J=new tt(V.position),Y=new at,lo=document.getElementById(`fade`),uo=new Ta,fo=!1;R.add(uo.object);var po=new fa({player:V,jae:()=>B.npcs.find(e=>e.def.id===`jae7`&&!e.away),iso:J,effects:H,sound:I,fade:lo,toast:e=>mo.toast(e),soundBase:`./sounds/`}),mo=new ai,X=e=>mo.toast(e),ho=e=>mo.showPlace(e),go=1.5,Z=new Nt,_o=new Bt(document.getElementById(`shop`),Z,{has:e=>W.flags.has(e),set:e=>{W.flags.add(e),cs()},clear:e=>W.flags.delete(e),sound:e=>I.play(e),eat:e=>{I.play(`heal`),e===`biscuit`?Q.fast=vo:e===`fish`?Q.magic=vo:(V.life=V.maxLife,V.magic=V.maxMagic)}}),vo=90,Q={fast:0,magic:0};function yo(e,t,n,r,i,a,o=.55){for(let s=0;s<n;s++){let c=s/n*Math.PI*2+Math.random()*.5;e.spawn(t,r+Math.cos(c)*o,i+Math.sin(c)*o,a)}}var bo=1.25;function xo(){let e=V.position,t=null;for(let n of B.npcs){if(n.away)continue;let r=Math.hypot(n.position.x-e.x,n.position.z-e.z);r<go&&(!t||r<t.d)&&(t={event:`talk:${n.def.id}`,label:`${n.name}에게 말 걸기`,d:r})}for(let n of B.def.stalls??[]){let r=B.npcs.find(e=>e.def.id===n.owner);if(!r||r.away)continue;let i=Math.hypot(n.at[0]-e.x,n.at[1]-e.z);i<1.35&&(!t||i<t.d)&&(t={event:`talk:${n.owner}`,label:`${r.name}에서 사고팔기`,d:i})}for(let n of B.world.closedDoors()){let r=Math.hypot(n.center.x-e.x,n.center.z-e.z);r<bo&&(!t||r<t.d)&&(t={event:`door:${n.id}`,label:`문 살펴보기`,d:r})}return t}var So=e=>{let t=Math.floor(V.position.x),n=Math.floor(V.position.z);return t>=e[0]&&t<e[2]&&n>=e[1]&&n<e[3]},Co=new Set;function wo(){let e=new Set;for(let[t,n]of Object.entries(B.def.zones))So(n)&&e.add(`zone:${t}`);return B.def.exits.forEach((t,n)=>So(t.area)&&e.add(`exit:${n}`)),e}function To(){let e=wo();for(let t of e){if(Co.has(t))continue;let[e,n]=t.split(`:`);if(e===`zone`)G(`enter:${n}`);else{let e=B.def.exits[Number(n)];W.check(e.if)?e.via===`boat`?Ao(e):Oo(e):G(`locked:${e.to}`)}}Co=e}var Eo=.35,$=null;function Do(e){$||($={phase:`out`,t:0,then:e},lo.classList.add(`on`),I.play(`travel`))}function Oo(e,t=!1){Do(()=>{if(t&&(V.revive(),q=-1),$o(e.to,e.at,e.heading),t)for(let e of B.enemies)e.reset();No(!0)})}var ko=new pi({stage:()=>B,player:V,fading:()=>!!$,fadeThen:Do,enterScene:(e,t,n)=>$o(e,t,n,!1),landed:()=>{J.snap(V.position),No(!0),G(`arrive`)}});function Ao(e){ko.start(e)?I.play(`splash`):Oo(e)}function jo(){let e={};for(let[t,n]of Ra)e[t]=mi(n);let t=V.position;return{rulesVersion:vn,scene:B.def.id,at:[Math.round(t.x*100)/100,Math.round(t.z*100)/100],heading:V.heading,life:V.life,magic:Math.floor(V.magic),...W.snapshot(),stages:e,time:Math.round(Ma.hours*100)/100,weather:F.kind,stats:{...P,ach:[...P.ach]},wallet:Z.snapshot()}}var Mo=1;function No(e=!1){Ti(Mo,jo())?e||(I.play(`save`),X(`${Mo}번 칸에 저장했다 (L로 불러오기)`)):X(`저장하지 못했다 — 브라우저 저장소가 막혀 있다`)}function Po(e){U.close(),W.restore(e),cs(),R.remove(B.group),Ra.clear();for(let[t,n]of Object.entries(e.stages))Wn[t]&&hi(za(t),n);V.revive(),q=-1,$o(e.scene,e.at,e.heading),V.life=Math.max(1,Math.min(V.maxLife,e.life)),V.magic=Math.min(V.maxMagic,e.magic),Ma.hours=e.time??9,F.set(e.weather??`clear`,!0),P={...pa(),...e.stats??{}},Z.restore(e.wallet),_o.close(),rs(!0),ss(B.def)}function Fo(){let e=Ei(Mo,Kn,vn,Wn);e?Do(()=>{Po(e),X(`불러왔다 (${ki(e.savedAt)} 저장)`)}):(I.play(`deny`),X(`저장한 기록이 없다`))}var Io=document.getElementById(`hud`),Lo=localStorage.getItem(`lba-web-keys`)===`1`;function Ro(e){Lo=e,localStorage.setItem(`lba-web-keys`,e?`1`:`0`),Io.classList.toggle(`keys-open`,e)}Ro(Lo);var zo=new xa(document.getElementById(`records`)),Bo=0,Vo=3;function Ho(){B.def.outdoor&&(es()||W.flags.add(`seen:night`),F.rain>.5&&W.flags.add(`seen:rain`));let e=e=>W.flags.has(e);for(let t of ma)if(!P.ach.includes(t.id)&&t.test(P,e)){P.ach.push(t.id),I.play(`save`),Z.shells+=Vo,X(`업적 달성: ${t.name} — 조가비 +${Vo}`);break}}function Uo(){let e=0;for(let t of Object.values(Wn)){let n=t.items.filter(e=>e.id===`shell`),r=Ra.get(t.id);if(!r){e+=n.length;continue}let i=r.items.snapshot().filter(e=>e.id===`shell`);for(let t of n)i.some(e=>Math.hypot(e.at[0]-t.at[0],e.at[1]-t.at[1])<.35)&&e++}return e}var Wo={t:-1,text:``};function Go(){let e=performance.now();if(e-Wo.t<1e3)return Wo.text;let t=ma.length-P.ach.length,n=Uo(),r;return r=!t&&!n?`다리를 건넜다 · 업적과 숨은 조가비를 모두 모았다! 들판에서 친구들과 쉬어 가자`:`다리를 건넜다 · 남은 것: ${[t?`업적 ${t}개`:``,n?`숨은 조가비 ${n}개`:``].filter(Boolean).join(` · `)} — ${n?`냄새 맡기(G)로 찾아보자`:`메뉴의 "기록 · 업적"에서 볼 수 있다`}`,Wo={t:e,text:r},r}var Ko=Xi(document.getElementById(`menu`),{music:()=>Na,sound:()=>I,minimap:()=>Yo,tank:()=>V.mode===`tank`,toggleTank:()=>V.mode=V.mode===`tank`?`screen`:`tank`,keysShown:()=>Lo,toggleKeys:()=>Ro(!Lo),tips:()=>Jo,qualityLabel:()=>Ia===`high`?`높음`:`낮음(빠름)`,toggleQuality:()=>{Ia=Ia===`high`?`low`:`high`,localStorage.setItem(`lba-web-quality`,Ia),La()},save:()=>No(),slot:()=>Mo,load:()=>Fo(),openRecords:()=>zo.openRecords(P)});R.add(F.object),F.onChange=e=>{B.def.outdoor&&!gs.active&&X(e===`rain`?`비가 내리기 시작한다`:e===`fog`?`안개가 끼기 시작한다`:e===`cloudy`?`하늘이 흐려진다`:`하늘이 갠다`)};var qo=new Et(Y),Jo=new aa(document.getElementById(`tip`));qo.onFirstUse=()=>{V.mode=`screen`,X(`터치 조작: 조이스틱을 민 쪽으로 걷는다`)};var Yo=new Li(document.getElementById(`minimap`));function Xo(){let e=[];for(let t of B.items.snapshot())Xt.includes(t.id)||e.push({x:t.at[0],z:t.at[1],color:`#ffffff`,size:.3});for(let t of B.npcs)t.away||e.push({x:t.position.x,z:t.position.z,color:`#7fd0ff`,size:.45});for(let[t,n]of B.world.blockPositions())e.push({x:t+.5,z:n+.5,color:`#b0a898`,size:.42});for(let t of B.enemies)t.alive&&e.push({x:t.position.x,z:t.position.z,color:`#ff4a3a`,size:.45});Yo.draw(B.world,B.def.exits.map(e=>({area:e.area,locked:!W.check(e.if)})),e,{x:V.position.x,z:V.position.z,heading:V.heading})}var Zo=new ji(document.getElementById(`labels`));function Qo(){Zo.clear();for(let e of B.npcs)Zo.add({position:e.position,visible:()=>!e.away},e.name,qn[e.def.id]?.color??`#ffffff`,1.55,`npc`);for(let e of B.enemies)Zo.add({position:e.position,visible:()=>e.alive},e.def.name,`#ff8a80`,1.9,`enemy`);for(let e of B.def.exits){let[t,n,r,i]=e.area,a=(t+r)/2,o=(n+i)/2,s=B.world.topAt(a,o),c=new v(a,Number.isFinite(s)?s:0,o),l=e.label??Wn[e.to]?.name??e.to,u=()=>!W.check(e.if);Zo.add({position:c,locked:u},()=>u()?`▶ ${l} (${e.lockedLabel??`잠김`})`:`▶ ${l}`,`#fff4dc`,1.1,`exit`)}}Qo();function $o(e,t,n,r=!0){uo.finish(),R.remove(B.group),B=za(e),R.add(B.group),ss(B.def),V.teleport(t[0],t[1],n,B.world),K.reset(),H.clear(),J.snap(V.position),so={to:e,at:t,heading:n},B.def.blocksResetUnless&&!W.check(B.def.blocksResetUnless)&&B.world.resetBlocks(),Qo(),Co=wo(),ho(B.def.name),Na.play(B.def.music),I.setAmbient(B.def.ambient??`none`),rs(!0),to=ro(),to.filter(Boolean).length,B.bridge?.snap(to),B.fog?.snap(W.check(B.def.ashFog)),is.storm=B.def.storm&&!W.check(B.def.storm.until)&&So(B.def.storm.area)?1:0,r&&G(`arrive`)}var es=()=>gi(Ma.hours),ts=es();function ns(){let e=0;for(let t of Ra.values())for(let[n,r]of t.def.shellSpots??[])t.items.hasNear(n,r)||(t.items.spawn(`shell`,n,r,t.world.topAt(n,r)),t===B&&e++);e&&X(`밤사이 파도가 조가비를 ${e}개 밀어 올렸다`)}function rs(e=!1){if(_i(B.npcs,B.world,es(),e),e)for(let e of B.npcs)e.def.if&&e.setAway(!W.check(e.def.if));for(let e of B.npcs)e.def.live&&e.def.if&&e.away&&W.check(e.def.if)?(e.setAway(!1),H.ashLift(e.position)):e.def.live&&e.def.if&&!e.away&&!W.check(e.def.if)&&(H.ashLift(e.position),e.setAway(!0));let t=es();if(t&&!ts){for(let e of[...W.flags])e.startsWith(`daily:`)&&W.flags.delete(e);ns()}ts=t}var is=new ti(R,Fa,z,Pa,Ma,F),as=new la;R.add(as.points);var os=e=>is.of(e),ss=(e,t=1)=>is.apply(e,t);ss(B.def),ho(B.def.name),Na.play(B.def.music);function cs(){let e=(W.flags.has(`has:ring`)?14:10)+(W.flags.has(`has:amulet`)?2:0);V.maxMagic!==e&&(e>V.maxMagic&&(V.magic=e),V.maxMagic=e,V.magic=Math.min(V.magic,e));let t=10+(W.flags.has(`has:charm`)?2:0)+(W.flags.has(`has:necklace`)?2:0);V.maxLife!==t&&(t>V.maxLife&&(V.life=t),V.maxLife=t,V.life=Math.min(V.life,t))}var ls=new oi(document.getElementById(`perf`),L),us=new v,ds=V.position.clone(),fs=0,ps=0,ms=0,hs=!1,gs=new Mi(document.getElementById(`title`),Zi,e=>Oi(e));gs.open(Qi());function _s(e){Mo=e;let t=Ei(e,Kn,vn,Wn);gs.close(),t?Do(()=>{Po(t),ds.copy(V.position),X(`${e}번 칸에서 이어 한다 (${ki(t.savedAt)} 저장)`)}):(No(!0),X(`${e}번 칸에 새로 시작한다`),G(`start`))}var vs=new l;vs.connect(document);function ys(e){vs.update(e);let t=Math.min(vs.getDelta(),.05);$&&($.t+=t,$.phase===`out`&&$.t>=Eo?($.then(),$.phase=`in`,$.t=0,lo.classList.remove(`on`)):$.phase===`in`&&$.t>=Eo&&($=null));let n=U.active;n&&U.update(t,Y),W.update(),fo&&(fo=!1,G(`sled:done`)),q>=0&&!$&&(q-=t,q<0&&(q=0,Oo(so,!0)));let r=gs.active;if(r&&!$){let e=gs.update(t,Y);e!==null&&_s(e)}_o.active?_o.update(Y):zo.active?zo.update(Y):Y.wasPressed(`Escape`)&&!r?Ko.active?Ko.close():!n&&!U.active&&!$&&!ko.active&&q<0&&Ko.open():Ko.active&&Ko.update(Y);let i=Ko.active||zo.active||_o.active,a=r||i||n||U.active||!!$||q>=0||ko.active||po.active;if(r||U.active||i||(Ma.update(t),P.time+=t,Bo-=t,Bo<=0&&(Bo=1,Ho()),F.update(t,J.target,!!B.def.outdoor),rs()),!a&&(Y.wasPressed(`PadPrev`)||Y.wasPressed(`PadNext`))){let e=(Le.findIndex(e=>e.id===V.behaviour.id)+(Y.wasPressed(`PadNext`)?1:Le.length-1))%Le.length;Y.inject(Le[e].key)}let o=a?nt:Y;o.wasPressed(`KeyC`)&&(V.mode=V.mode===`tank`?`screen`:`tank`),o.wasPressed(`Enter`)&&J.recenter(),Y.wasPressed(`KeyM`)&&X(I.toggleMute()?`소리 끔 (M)`:`소리 켬 (M)`),Y.wasPressed(`KeyB`)&&X(Na.toggle()?`배경 음악 켬 (B)`:`배경 음악 끔 (B)`),Y.wasPressed(`KeyV`)&&X(Yo.toggle()?`미니맵 켬 (V)`:`미니맵 끔 (V)`),cs(),o.wasPressed(`KeyK`)&&No(),o.wasPressed(`KeyL`)&&Fo(),o.wasPressed(`KeyH`)&&Ro(!Lo),Y.wasPressed(`KeyP`)&&ls.toggle();let s=B.world,c=xo(),l=V.behaviour.id,u=ko.active||po.active?fi:V.update(t,o,s);ko.update(t),V.behaviour.id!==l&&I.play(`mode`),u.jumped&&I.play(`jump`),u.landed&&(I.play(`land`),io(V.position.x,V.position.z,Wa.land)),u.swung&&I.play(`swing`);{let e=V.forward(),n=V.mode===`tank`?o.isDown(`ArrowUp`,`KeyW`):o.isDown(`ArrowUp`,`KeyW`,`ArrowDown`,`KeyS`,`ArrowLeft`,`KeyA`,`ArrowRight`,`KeyD`),r=Math.hypot(V.position.x-ds.x,V.position.z-ds.z)<.02,i=Math.abs(e.x)>Math.abs(e.y),a=i?Math.sign(e.x):0,s=i?0:Math.sign(e.y),c=V.position.x+a*.6,l=V.position.z+s*.6;n&&r&&V.onGround&&!V.hiding&&Math.max(Math.abs(e.x),Math.abs(e.y))>.8&&B.world.isBlock(c,l)?(fs+=t,fs>.3&&(fs=0,B.world.tryPush(c,l,a,s)&&(P.pushes++,I.play(`land`)))):fs=0}let d=Math.hypot(V.position.x-ds.x,V.position.z-ds.z);if(V.onGround&&!V.behaviour.crouch&&!V.hiding&&d>.001&&io(V.position.x,V.position.z,V.behaviour.id===`athletic`?Wa.run:Wa.walk),V.onGround&&!V.behaviour.crouch&&(ms+=d,ms>(V.behaviour.id===`athletic`?.75:.55))){ms=0;let e=B.world.kindAt(Math.floor(V.position.x),Math.floor(V.position.z));I.play(V.swimming?`paddle`:!B.def.outdoor||e===`stone`||V.position.y>.2?`stepStone`:e===`sand`?`stepSand`:`step`),V.swimming&&H.splash(V.position.clone().setY(ke))}if(V.swimming&&!hs&&(I.play(`splash`),H.splash(V.position.clone().setY(ke))),hs=V.swimming,ds.copy(V.position),u.punchAt){let e=B.enemies.find(e=>e.alive&&Math.hypot(e.position.x-u.punchAt.x,e.position.z-u.punchAt.z)<.7);e?(e.hurt(W.flags.has(`has:gloves`)?3:2,V.position),e.alive&&I.play(`yelp`)):oo(u.punchAt.x,u.punchAt.z)||ao(u.punchAt.x,u.punchAt.z)}u.inspected&&(c&&G(c.event)||X(`주변을 살펴봤지만 특별한 것은 없다`));let f=q>=0?null:B.items.take(V.position);f===`heart`?(I.play(`heal`),V.life=Math.min(V.maxLife,V.life+3),X(`생명력 +3`)):f===`flask`?(I.play(`mana`),V.magic=Math.min(V.maxMagic,V.magic+5),X(`마법 +5`)):f===`shell`?(I.play(`pickup`),Z.shells++,X(`조가비 +1 (모두 ${Z.shells}개)`)):f===`tuft`?(I.play(`pickup`),Z.bag.tuft++,X(`잿빛 털뭉치를 주웠다 — 물약 가게에 팔 수 있다`)):f&&!Xt.includes(f)&&(I.play(`pickup`),G(`pickup:${f}`)),!$&&!ko.active&&To();for(let e of B.npcs)e.update(t,V.position,U.speaker===e.def.id);i||po.update(t),i||uo.update(t);let p={hidden:V.hiding||q>=0,sneaking:V.behaviour.crouch,silent:W.flags.has(`has:silentpaw`),frozen:a,noises:q>=0?[]:Ua,range:B.def.outdoor?(.6+.4*Ma.daylight)*(1-.35*F.fog):1};for(let e of B.enemies)e.alive&&e.def.freeWhen&&W.check(e.def.freeWhen)&&e.hurt(e.hp,e.position),e.def.sentry&&(e.showCone=!W.flags.has(`c4pass`)),e.update(t,V.position,p,s),e.gone&&e.object.removeFromParent();Ua=[],s.actors=[...B.npcs.filter(e=>!e.away).map(e=>e.position),...B.enemies.filter(e=>e.alive).map(e=>e.position),...B.lamps.map(e=>e.pos),...(B.def.stalls??[]).map(e=>new v(e.at[0],0,e.at[1]))],B.items.update(t),s.update(t,V.position),o.wasPressed(`KeyQ`)&&q<0&&(Z.bag.potionLife<=0?X(`가방에 하트 물약이 없다 — 바닷가 마을 물약 가게에서 살 수 있다`):V.life>=V.maxLife?X(`생명력이 이미 가득하다`):(Z.bag.potionLife--,V.life=Math.min(V.maxLife,V.life+5),I.play(`heal`),X(`하트 물약을 마셨다 — 생명력 +5 (남은 것 ${Z.bag.potionLife})`))),o.wasPressed(`KeyE`)&&q<0&&(Z.bag.potionMagic<=0?X(`가방에 마법 물약 병이 없다 — 바닷가 마을 물약 가게에서 살 수 있다`):V.magic>=V.maxMagic?X(`마법이 이미 가득하다`):(Z.bag.potionMagic--,V.magic=Math.min(V.maxMagic,V.magic+6),I.play(`mana`),X(`마법 물약 병을 마셨다 — 마법 +6 (남은 것 ${Z.bag.potionMagic})`))),qo.setPotions(Z.bag.potionLife,Z.bag.potionMagic),qo.setMode(V.behaviour.id),Ha.setColor(Oa(e=>W.flags.has(e)));for(let e of B.decor)e.obj.visible=W.check(e.if);if(o.wasPressed(`KeyF`)&&K.ready&&!V.hiding&&V.magic<1&&(I.play(`deny`),X(`마법이 부족하다 — 잠시 기다리거나 파란 물약을 줍자`)),o.wasPressed(`KeyF`)&&K.ready&&!V.hiding&&V.magic>=1){--V.magic;let e=V.forward();V.playThrow(),I.play(`throw`),P.balls++,K.throw(V.handPosition(us),e.x,e.y,V.behaviour.throw)}Ka=Math.max(0,Ka-t);let m=W.flags.has(`has:bark`)||W.flags.has(`done`);if(o.wasPressed(`KeyR`)&&q<0&&!V.hiding&&Ka<=0&&!m&&(Ka=Ga.cool,I.play(`woof`),X(W.flags.has(`quest`)?`그냥 짖어 봤다 — 잿빛을 털어내는 짖기는 경비견 K-9이 알고 있다`:`그냥 짖어 봤다. 멍!`)),o.wasPressed(`KeyR`)&&q<0&&!V.hiding&&Ka<=0&&m){Ka=W.flags.has(`has:whistle`)?1.1:Ga.cool,P.barks++,V.playBark(),I.play(`woof`),H.barkRing(V.position,Ga.radius),io(V.position.x,V.position.z,Wa.bark);let e=!1;for(let t of B.enemies)!t.alive||Math.hypot(t.position.x-V.position.x,t.position.z-V.position.z)>Ga.radius||(t.hurt(Ga.damage,V.position,Ga.stun),t.alive&&!e&&(I.play(`yelp`),e=!0));for(let e of B.npcs)!e.away&&Math.hypot(e.position.x-V.position.x,e.position.z-V.position.z)<3&&e.emote(`Yes`);for(let[e,t]of Object.entries(B.def.zones))So(t)&&G(`bark:${e}`)}{let e=V.hiding&&q<0?Object.entries(B.def.zones).find(([,e])=>So(e))?.[0]:void 0;if(e&&e===Ja){let n=Ya;Ya+=t,n<1&&Ya>=1&&W.listens(`${B.def.id}:sit:${e}`)&&X(`(가만히 웅크리고 있다…)`),n<qa&&Ya>=qa&&G(`sit:${e}`)}else Ja=e,Ya=0}if(Za=Math.max(0,Za-t),o.wasPressed(`KeyG`)&&q<0&&Za<=0){if(Za=W.flags.has(`has:goggles`)?1.5:Xa.cool,I.play(`sniff`),!W.flags.has(`has:sniff`))X(`킁킁… 냄새는 나는데 무엇인지 모르겠다`);else{let e=V.position,t=[...B.items.snapshot().map(e=>({name:$a[e.id]??`무언가 소중한 것`,at:e.at})),...B.npcs.filter(e=>e.def.scent&&!e.away).map(e=>({name:e.def.scent,at:[e.position.x,e.position.z]}))].map(t=>({...t,d:Math.hypot(t.at[0]-e.x,t.at[1]-e.z)})).filter(e=>e.d>.8&&e.d<(W.flags.has(`has:goggles`)?26:Xa.range)).sort((e,t)=>e.d-t.d)[0];if(P.sniffs++,!t)X(`킁킁… 이 근처에는 특별한 냄새가 나지 않는다`);else{H.scentTrail(e,new v(t.at[0],0,t.at[1]));let n=t.name;X(`킁킁… ${eo(t.at[0]-e.x,t.at[1]-e.z)} 쪽에서 ${n} 냄새가 난다 (약 ${Math.round(t.d)}걸음)`)}}}{let e=ro(),n=e.filter(Boolean).length;e.forEach((e,t)=>{e&&!to[t]&&(I.play(`rainbow`),X(`🌈 멀리 무지개 다리에 ${k[t].name}빛이 돌아왔다 — ${Dt[t].n}장 「${Dt[t].heart}」 (${n}/${k.length})`))}),to=e,va(n,e),B.bridge?.update(t,e),B.fog?.update(t,W.check(B.def.ashFog));let r=e.map(Number).join(``);r!==no&&(no=r,document.querySelectorAll(`#bars .rainbow u`).forEach((t,n)=>t.style.background=e[n]?`#${k[n].color.toString(16).padStart(6,`0`)}`:``),document.querySelector(`#bars .rainbow b`).textContent=`${n}/7`)}i||K.update(t,s,V.handPosition(us)),Q.fast=Math.max(0,Q.fast-t),Q.magic=Math.max(0,Q.magic-t),V.speedMul=(W.flags.has(`has:boots`)?1.1:1)*(Q.fast>0?1.25:1),V.canSwim=W.flags.has(`has:swim`),W.flags.has(`has:blanket`)&&!i&&q<0&&V.life<V.maxLife?(Qa+=t,Qa>=8&&(Qa=0,V.life=Math.min(V.maxLife,V.life+1))):Qa=0,V.magic=Math.min(V.maxMagic,V.magic+t/4*(Q.magic>0?2:1)),H.update(t),J.update(t,V.position);{let e=B.def.storm,n=e&&!W.check(e.until)&&So(e.area)?1:0;e&&is.stormColor.setHex(e.color??0xd8b47a),is.storm+=(n-is.storm)*Math.min(1,t*1.5)}ss(B.def,Math.min(1,t*1.2)),as.update(t,!!B.def.snow,J.target,is.storm,e/1e3),I.setRain(B.def.outdoor&&!gs.active?F.rain:0);let h=os(B.def);B.beacon&&(B.beacon.visible=(B.def.beacon?W.check(B.def.beacon.if):!1)&&h.night,B.beacon.rotation.y+=t*.9);for(let e of B.lamps){let n=+!!h.dark;e.light.intensity+=(n*9-e.light.intensity)*Math.min(1,t*3),e.glass.emissive.setHex(n?0xffc060:0)}if(B.boat?.update(t),I.updateAmbient(t),B.windmill&&B.def.windmill){let e=W.check(B.def.windmill.if)?1.6:0;ps+=(e-ps)*Math.min(1,t*.6),B.windmill.rotation.z-=ps*t}Ba.intensity=h.dark&&W.flags.has(`has:lantern`)?7+Math.sin(e*.012)*.6:0,z.position.copy(J.target).add(new v(-8,20,6)),z.target.position.copy(J.target),L.render(R,J.camera),ls.update(t),Jo.update(t,gs.active||Ko.active||zo.active||_o.active||U.active||!!$||ko.active||q>=0,()=>({has:e=>W.flags.has(e),scene:B.def.id,playTime:P.time,life:V.life,enemiesNear:B.enemies.some(e=>e.alive&&Math.hypot(e.position.x-V.position.x,e.position.z-V.position.z)<7),night:!!B.def.outdoor&&!es(),touch:qo.enabled,shells:Z.shells,greyScarf:Oa(e=>W.flags.has(e))<0}),e=>W.flags.add(`tip:${e}`)),Zo.update(J.camera,V.position,gs.active||!!$),Xo();let g=Object.keys(Jn).filter(e=>W.flags.has(`has:${e}`)),_=U.active||$||po.active?null:xo();mo.update(t,{status:`장소: ${B.def.name}`+(B.def.outdoor?` · ${Ma.label} · ${Bi[F.kind]}`:``)+` · 조작: ${V.mode===`tank`?`탱크`:`화면 기준`} · 공: ${K.stateLabel} · 소지품: ${g.length?g.map(e=>Jn[e]).join(`, `):`없음`} · 조가비 ${Z.shells}`+(Z.bagLabel()?` · 가방: ${Z.bagLabel()}`:``)+(Q.fast>0?` · 꿀 비스킷 ${Math.ceil(Q.fast)}초`:``)+(Q.magic>0?` · 구운 생선 ${Math.ceil(Q.magic)}초`:``)+(V.hiding?` · 숨는 중`:``)+(Va?` · ${Va}`:``),life:V.life,maxLife:V.maxLife,magic:V.magic,maxMagic:V.maxMagic,goal:(qo.enabled?wt:e=>e)(B.def.id===`dream`?`꿈 — 가족 곁에 가 보자. 꿈을 꾸는 아이가 보리를 기다린다`:W.flags.has(`crossed`)?Go():Yn(e=>W.flags.has(e))),mode:V.behaviour.id,hideModes:U.active,hint:_?(qo.enabled?wt:e=>e)(V.behaviour.id===`normal`?`<b>Space</b> ${_.label}`:`<b>1</b> 일반 모드로 바꾸면 ${_.label}`):null}),Y.endFrame(),Y.pollGamepad(),requestAnimationFrame(ys)}if(requestAnimationFrame(ys),`serviceWorker`in navigator){let e=!1,t=()=>{e||(e=!0,navigator.serviceWorker.register(`./sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>{let t=performance.getEntriesByType(`resource`).map(e=>e.name).filter(e=>e.startsWith(location.origin)&&!e.includes(`sw.js`));e.active?.postMessage({precache:t})}).catch(e=>console.warn(`오프라인 실행 준비 실패`,e)))};window.addEventListener(`load`,()=>{let e=performance.now(),n=setInterval(()=>{(!ja.busy&&ja.total>0||performance.now()-e>2e4)&&(clearInterval(n),t())},300)})}