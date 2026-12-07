(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=Array.prototype.indexOf,n=Array.prototype.includes,r=Array.from,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=Object.getOwnPropertyDescriptors,s=Object.prototype,c=Array.prototype,l=Object.getPrototypeOf,u=Object.isExtensible;function d(e){return typeof e==`function`}var f=()=>{};function p(e){for(var t=0;t<e.length;t++)e[t]()}function m(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}var h=1024,g=2048,_=4096,v=8192,y=16384,b=32768,x=1<<25,S=65536,ee=1<<19,C=1<<20,w=1<<25,te=1<<21,ne=1<<22,T=1<<23,re=1<<26,ie=Symbol(`$state`),ae=Symbol(`component`),oe=Symbol(`legacy props`),se=Symbol(``),ce=Symbol(`attributes`),le=Symbol(`class`),ue=Symbol(`style`),de=Symbol(`text`);new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"};var fe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),pe={},E=Symbol(`uninitialized`);function me(){console.warn(`https://svelte.dev/e/derived_inert`)}function he(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function D(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var O=!1;function ge(e){O=e}var k;function _e(e){if(e===null)throw he(),pe;return k=e}function ve(){return _e(ln(k))}function A(e){if(O){if(ln(k)!==null)throw he(),pe;k=e}}function ye(e=1){if(O){for(var t=e,n=k;t--;)n=ln(n);k=n}}function be(e=!0){for(var t=0,n=k;;){if(yn(n)===8){var r=kn(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=ln(n);e&&En(n),n=i}}function xe(e){if(!e||yn(e)!==8)throw he(),pe;return kn(e)??``}function Se(e){return e===this.v}function Ce(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function we(e){return!Ce(e,this.v)}function Te(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function Ee(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}function De(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}function Oe(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function ke(e){throw Error(`https://svelte.dev/e/effect_orphan`)}function Ae(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function je(){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function Me(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}function Ne(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function Pe(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Fe(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Ie(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var Le=[];function Re(e,t=!1,n=!1){return ze(e,new Map,``,Le,null,n)}function ze(t,n,r,i,a=null,o=!1){if(typeof t==`object`&&t){var c=n.get(t);if(c!==void 0)return c;if(t instanceof Map)return new Map(t);if(t instanceof Set)return new Set(t);if(e(t)){var u=Array(t.length);n.set(t,u),a!==null&&n.set(a,u);for(var d=0;d<t.length;d+=1){var f=t[d];d in t&&(u[d]=ze(f,n,r,i,null,o))}return u}if(l(t)===s){u={},n.set(t,u),a!==null&&n.set(a,u);for(var p of Object.keys(t))u[p]=ze(t[p],n,r,i,null,o);return u}if(t instanceof Date)return t.getTime(),structuredClone(t);if(typeof t.toJSON==`function`&&!o)return ze(t.toJSON(),n,r,i,t)}if(t instanceof EventTarget)return t;try{return structuredClone(t)}catch{return t}}var Be=[];function Ve(){var e=Be;Be=[],p(e)}function He(e){if(Be.length===0&&!Ct){var t=Be;queueMicrotask(()=>{t===Be&&Ve()})}Be.push(e)}function Ue(){for(;Be.length>0;)Ve()}var We=~(g|_|h);function Ge(e,t){e.f=e.f&We|t}function Ke(e){e.f&512||e.edges===null?Ge(e,h):Ge(e,_)}var qe=null;function Je(e){qe=e}function Ye(e,t=!1,n){qe={p:qe,i:!1,c:null,e:null,s:e,x:null,r:B,l:null}}function Xe(e){var t=qe,n=t.e;if(n!==null){t.e=null;for(var r of n)Jn(r)}return e!==void 0&&(t.x=e),t.i=!0,qe=t.p,Ze(e)}function Ze(e={}){return i(e,ae,{value:!0}),e}function Qe(){return!0}var $e=null;function et(e,t,n,r){r(t.map(Qe()?nt:it))}function tt(e){for(;e.merged!==null;)e=e.merged;return e}function nt(e){var t=2|g;return B!==null&&(B.f|=ee),{ctx:qe,deps:null,dv:null,edges:null,effects:null,equals:Se,f:t,fn:e,reactions:null,rv:0,v:E,wv:0,parent:B,ac:null}}var rt=Symbol(`obsolete`);function j(e){let t=nt(e);return Sr(t),t}function it(e){let t=nt(e);return t.equals=we,t}function at(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)ir(t[n])}}function ot(e){var t=B,n=e.parent;if(!mr&&n!==null&&e.v!==E&&n.f&24576)return me(),Ke(e),e.v;br(n);try{return at(e),Xr(e)}finally{br(t)}}function st(e){var t=e;if(Wr(t)){var n=bt?.records,r=n?.get(t);r!==void 0&&Vr(r.deps,r.dv)?(n.delete(t),ri(t,r)):ot(t)}}function ct(e){var t=yt,n=t.get(e);if(n!==void 0||Nr!==null&&!(e.f&512)&&(n=Lr(e),n!==void 0))return n;var r=Pr,i=bt,a=M.get(e),o=a??e,s=a===void 0?(e.f&re)!==0:a.assigned,c=i.get_record(e);return s&&!Hr((c??e).deps,o.wv)?n=o:c!==void 0&&Vr(c.deps,c.dv)?n=c:a===void 0&&!s&&e.dv!==null&&Vr(e.deps,e.dv)?n=e:(ot(e),n=i.records?.get(e)??e),e.f&512?t.set(e,n):Nr!==null&&Rr(e,n,r),n}function lt(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),t.fn!==null&&(t.teardown=f),ci(t),nr(t))}function ut(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&li(t)}var dt=null,ft=null,pt=null,mt=null,ht=null;function gt(e){ht=e}function _t(e){var t=ht={reverted_values:new Map(ht?.reverted_values),derived_cache:new Map,parent:ht};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function vt(e){for(var t=ht;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var M=null,yt=null,bt=null,xt=null,St=new Set,Ct=!1,wt=null,Tt=null,Et=0,Dt=null,Ot=0,kt=1,At=null,jt=class e{id=kt++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=new Map;#t=new Map;#n=new Map;#r=[];#i=null;#a=new Map;#o=[];#s=new Set;#c=new Set;is_fork=!1;merged=null;merge_requests=new Set;#l=!1;constructor(){ft===null?dt=ft=this:(ft.next=this,this.prev=ft),ft=this}#u(){return!1}#d(e){return this.#s.has(e)||!!(e.f&33554432)&&!this.#c.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#d(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){this.#s.add(e),this.#c.delete(e)}unskip_effect(e){(this.#s.delete(e)||!this.#c.has(e)&&(e.f&33554432||this.folded.some(t=>t.#s.has(e))))&&this.revalidate_branch(e),this.#c.add(e)}unskip_new_effect(e){this.#c.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#d(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,_),this.revalidate_branch(t))}}#f(){var e=[];for(let i of this.#o)if(!(i.f&16384||!(i.f&6144))){for(var t=i,n=!1;t.parent!==null;){t=t.parent;var r=t.f;if(r&96){if(!(r&1024)){n=!0;break}t.f^=h}}n||e.push(t)}return this.#o=[],e}#p(){for(var e=this;e!==null;)e=e.#m()}#m(){if(pt=mt=this,this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(ht?.derived_cache.clear(),this.started=!0,At=this.id,this.#a.size>0){for(let[e,t]of this.#a)this.#S(e,t);this.#a.clear()}this.activate();for(var n=wt=[],r=[],i=Tt=[];this.#o.length>0;){Et++>1e3&&(this.#w(),Nt());for(let e of this.#f())try{this.#h(e,n,r)}catch(t){throw Ut(e,!0),this.#u()||this.discard(),t}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(pt=null,i.length>0){var a=e.ensure();for(let e of i)e.f&1024||a.schedule(e,_)}if(wt=null,Tt=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,tt).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#b(r),this.#b(n);for(var o=this,s=e.length;s--;){var c=e[s];c!==o&&(c.#v(o),o=c)}return o}}if(this.#u()){this.#b(r),this.#b(n);for(let e of this.#s)Ut(e);return i.length>0?pt:null}let l=this.#g();if(l)return this.#b(r),this.#b(n),l.#v(this),l;this.#C(!0),this.#x(this.#e);var u=Pt,d=Ft;try{Pt=!0,zt(n,zt(r))}finally{Pt=u,Ft=d}this.#i?.resolve();var f=pt;if(this.#n.size===0&&(this.#o.length===0||f!==null)&&this.#w(),f!==null&&ht!==null)for(let[e,t]of ht.reverted_values)f.previous.get(e)?.wv!==t.wv&&ht.reverted_values.delete(e);return f}#h(e,t,n){e.f^=h;for(var r=e.first;r!==null;){var i=r.f,a=!!(i&96);if(!(a&&i&1024||i&139264||this.#d(r))&&r.fn!==null){a?r.f^=h:i&4?t.push(r):Wr(r)&&li(r);var o=r.first;if(o!==null){r=o;continue}}for(;r!==null;){var s=r.next;if(s!==null){r=s;break}r=r.parent}}}#g(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#_(e))return e;return null}#_(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#v(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&e!==n&&n.promise.then(e.resolve,e.reject),this.async_deriveds.set(t,n)}for(let[t,n]of e.records??[])t.f&16||(this.records?.get(t),(this.records??=new Map).set(t,n),e.records?.delete(t));if(e.async_deriveds.clear(),e.#n.size>0){for(let[t,n]of e.#n)this.#n.set(t,(this.#n.get(t)??0)+n);e.#n.clear()}if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a.size>0){for(let[t,n]of e.#a)this.#y(t,n);e.#a.clear()}let t=()=>e.discard();this.oncommit(t),this.ondiscard(t),e.merged=this,e.#w()}#y(e,t){(t===2048||this.#a.get(e)!==2048)&&this.#a.set(e,t)}#b(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(g|_);r!==0&&(this.#y(n,n.dv===null?_:r),Ge(n,h))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=Bt(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&e.v!==E&&(a={v:e.v,wv:e.wv,e:(e.f&T)!==0,assigned:(e.f&re)!==0}),a!==void 0&&this.previous.set(e,a)),mr?vt(e):a!==void 0&&(ht?.reverted_values.set(e,a),ht?.derived_cache.clear());var s={v:t,wv:n?e.wv:zr(),e:r,assigned:!!(e.f&2),async:(e.f&ne)!==0};this.current.set(e,s),Pt&&(Ft??=new Set).add(e),M?.set(e,s),n&&Fr(),yt?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&Vt(e,s),n||(Dt=null,Ot=0,this.mark(e,g,i),Dt=null,Yn&&Wt.size>0&&!Gt&&Zt())}deactivate(){pt=mt=M=yt=bt=null}flush(){var e=_t(this.previous);try{if(this.#p(),St.size>0)for(let e of St)St.delete(e),e.linked&&!e.#l&&e.#p()}finally{Et=0,xt=null,wt=null,Tt=null,ht=e.parent,this.deactivate()}}discard(){this.#x(this.#t);for(let e of this.async_deriveds.values())e.reject(rt);this.#w(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){this.#e.set(e,Lt?.size?Lt:null)}ondiscard(e){this.#t.set(e,Lt?.size?Lt:null)}#x(e){hi(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=_t();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{ht=t.parent}}}),e.clear()}settled(){return(this.#i??=m()).promise}static ensure(){if(pt===null){let t=pt=new e;mt===null&&!Ct&&He(()=>{t.started||t.flush()})}return pt}activate(){pt=this,bt=this,At!==this.id&&(At=null),M=yt=null}get_record(e){for(var t=this.records?.get(e),n=this.folded.length;t===void 0&&n--;)t=this.folded[n].records?.get(e);return t}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=Qe(),a=r.length;if(Ot+=a,Ot>1e5&&Dt===null&&(Dt=new Set),Dt!==null){if(Dt.has(e))return;Dt.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==B){var l=(c&g)===0;if(Yn&&c&131072)this.is_fork||(l&&Ge(s,t),Wt.add(s));else if(c&2){l&&Ge(s,t);var u=s;yt?.delete(u),this.mark(u,_,n)}else if(l){var d=s;c&16&&It!==null&&(Ge(d,t),It.add(d)),n===null?this.schedule(d,t):(Ge(d,t),n.push(d))}}}}}schedule(e,t){if(xt=e,bt!==null&&bt!==this&&e!==z)this.#y(e,e.f&2097152?t:_);else{if(mt!==this&&z===null){if(this.prev!==null||this.next!==null||this.is_fork){this.#y(e,_);return}t=_}this.#S(e,t)}}#S(e,t){e.f&2048||Ge(e,t),this.#o.push(e)}#C(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[r,i]of t)if(!(r.f&16386)){var n=!!(r.f&4194304)&&qr(i)&&!qr(r);if(e&&!n&&(ri(r,i),r.f&4194304))for(let e=dt;e!==null;e=e.next)e!==this&&!e.records?.has(r)&&e.async_deriveds.get(r)?.reject(rt);ai(r)}}}#w(){if(this.linked){var e=this.prev,t=this.next;e===null?dt=t:e.next=t,t===null?ft=e:t.prev=e,this.linked=!1,this.#C()}}};function Mt(e){var t=Ct,n=bt===pt?null:bt;Ct=!0;try{var r;for(e&&(Mt(),r=e());;){if(Ue(),pt===null)return r;pt.flush()}}finally{Ct=t,bt=n}}function Nt(){try{Ae()}catch(e){Vn(e,xt)}}var Pt=!1,Ft=null,It=null,Lt=null;function Rt(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function zt(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!pt?.is_skipped(i)&&!Rt(i)&&Wr(i)){It=new Set;var a=Or;if(li(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&or(i),It?.size>0){var o=ht;t!==null&&_t(t);var s=Lt;Lt=new Map(t);try{for(let e of It){if(e.f&24576||pt?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)It.has(n)&&(It.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||pt?.is_skipped(n)||li(n)}}}finally{Lt=s,It?.clear(),ht=o}}if(Or!==a&&pt!==null&&Ft!==null)for(let e of Ft){var c=pt.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}Ft?.clear()}return It=null,t}function Bt(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function Vt(e,t){Fr(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|T:e.f&~T,e.f&2&&(e.f|=re,Ke(e))}function Ht(e){var t=M,n=yt,r=bt;M=yt=bt=null;try{e()}finally{M=t,yt=n,bt=r}}function Ut(e,t=!1){if(!(!t&&e.f&32&&e.f&1024)){Ge(e,h);for(var n=e.first;n!==null;)Ut(n,t),n=n.next}}var Wt=new Set,Gt=!1;function Kt(e,t){return{f:0,v:e,reactions:null,equals:Se,rv:0,wv:0}}function N(e,t){let n=Kt(e,t);return Sr(n),n}function qt(e,t=!1,n=!0){let r=Kt(e);return t||(r.equals=we),r}function Jt(e){z!==null&&(!vr||z.f&131072)&&Qe()&&z.f&4325394&&(xr===null||!xr.has(e))&&Fe()}function P(e,t,n=!1){return Jt(e),Yt(e,t,n)}function Yt(e,t,n=!1){return Xt(e,n?en(t):t,Tt)}function Xt(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=M?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=jt.ensure();(e.f&67110914)==2050&&ot(e),a.capture(e,t,r,!1,n),Qe()&&B!==null&&B.f&1024&&!(B.f&96)&&(Er===null?Dr([e]):Er.push(e))}else mr&&vt(e);return t}function Zt(){Gt=!1,Ht(Qt)}function Qt(){for(let e of Wt){e.f&1024&&Ge(e,_);let t;try{t=Wr(e)}catch{t=!0}t&&li(e)}Wt.clear()}function $t(e){Yt(e,e.v+1)}function en(t){if(typeof t!=`object`||!t||ie in t||ae in t)return t;let n=l(t);if(n!==s&&n!==c)return t;var r=new Map,i=e(t),o=N(0),u=null,d=Ar,f=e=>{if(Ar===d)return e();var t=z,n=Ar;yr(null),jr(d);var r=e();return yr(t),jr(n),r};return i&&r.set(`length`,N(t.length,u)),new Proxy(t,{defineProperty(e,t,n){`value`in n&&n.configurable!==!1&&n.enumerable!==!1&&n.writable!==!1||Ne(),Jt(o);var i=r.get(t);return i===void 0?f(()=>{var e=N(n.value,u);return r.set(t,e),e}):Yt(i,n.value,!0),!0},deleteProperty(e,t){Jt(o);var n=r.get(t);if(n===void 0){if(t in e){let e=f(()=>N(E,u));r.set(t,e),$t(o)}}else Yt(n,E),$t(o);return!0},get(e,n,i){if(n===ie)return t;var o=r.get(n),s=n in e;if(o===void 0&&(!s||a(e,n)?.writable)&&(o=f(()=>N(en(s?e[n]:E),u)),r.set(n,o)),o!==void 0){var c=V(o);return c===E?void 0:c}return Reflect.get(e,n,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var n=Reflect.getOwnPropertyDescriptor(e,t),i=r.get(t);if(i!==void 0){var a=V(i);if(a===E)return;if(n&&`value`in n)n.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return n},has(e,t){if(t===ie)return!0;var n=r.get(t),i=n!==void 0&&n.v!==E||Reflect.has(e,t);return(n!==void 0||(B!==null||z!==null)&&(!i||a(e,t)?.writable))&&(n===void 0&&(n=f(()=>N(i?en(e[t]):E,u)),r.set(t,n)),V(n)===E)?!1:i},set(e,t,n,s){Jt(o);var c=r.get(t),l=t in e;if(i&&t===`length`)for(var d=n;d<c.v;d+=1){var p=r.get(d+``);p===void 0?d in e&&(p=f(()=>N(E,u)),r.set(d+``,p)):Yt(p,E)}if(c===void 0)(!l||a(e,t)?.writable)&&(c=f(()=>N(void 0,u)),Yt(c,en(n)),r.set(t,c));else{l=c.v!==E;var m=f(()=>en(n));Yt(c,m)}var h=Reflect.getOwnPropertyDescriptor(e,t);if(h?.set&&h.set.call(s,n),!l){if(i&&typeof t==`string`){var g=r.get(`length`),_=Number(t);Number.isInteger(_)&&_>=g.v&&Yt(g,_+1)}$t(o)}return!0},ownKeys(e){V(o);var t=Reflect.ownKeys(e).filter(e=>{var t=r.get(e);return t===void 0||t.v!==E});for(var[n,i]of r)i.v!==E&&!(n in e)&&t.push(n);return t},setPrototypeOf(){Pe()}})}var tn,nn=je,rn=je;function an(){if(tn===void 0){tn=window,/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,n=Text.prototype;nn=a(t,`firstChild`).get,rn=a(t,`nextSibling`).get,u(e)&&(e[le]=void 0,e[ce]=null,e[ue]=void 0,e.__e=void 0),u(n)&&(n[de]=void 0)}}function on(){return document.createTextNode(``)}function sn(){return document.createTextNode(``)}function cn(e){return nn.call(e)}function ln(e){return rn.call(e)}function F(e,t){if(!O)return cn(e);var n=cn(k);if(n===null)n=Cn(k,on());else if(t&&yn(n)!==3){var r=on();return wn(n,r),_e(r),r}return t&&_n(n),_e(n),n}function un(e,t=!1){if(!O){var n=cn(e);return vn(n)&&kn(n)===``?ln(n):n}if(t){if(yn(k)!==3){var r=on();return k&&wn(k,r),_e(r),r}_n(k)}return k}function I(e,t=!1){if(!O)return cn(e);var n=F(e,t);return A(e),n}function L(e,t=1,n=!1){let r=O?k:e;for(var i;t--;)i=r,r=ln(r);if(!O)return r;if(n){if(yn(r)!==3){var a=on();return r===null?i&&Tn(i,a):wn(r,a),_e(a),a}_n(r)}return _e(r),r}function dn(e){e.textContent=``}function fn(){return Lt!==null&&(B.f&b)!==0}function pn(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function mn(){return document.createDocumentFragment()}function hn(e=``){return document.createComment(e)}function gn(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function _n(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&yn(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function vn(e){return e instanceof Comment}function yn(e){if(e!=null)return e.nodeType}function bn(e){return e.nodeName}function xn(e){return e.lastChild}function Sn(e){return e.parentNode}function Cn(e,t){return e.appendChild(t)}function wn(e,t){e.before(t)}function Tn(e,t){e.after(t)}function En(e){e.remove()}function Dn(e,t){return e.removeChild(t)}function On(e,t){e.nodeValue=t}function kn(e){return e.nodeValue}function An(e,t){return e.getAttribute(t)}function jn(e,t){e.removeAttribute(t)}function Mn(e,t){e.innerHTML=t}function Nn(e,t){return e.cloneNode(t)}function Pn(e,t,n,r){e.addEventListener(t,n,r)}function Fn(e,t,n,r){e.removeEventListener(t,n,r)}function In(e,t,n,r){e.style.setProperty(t,n,r)}function Ln(e,t){e.style.removeProperty(t)}function Rn(e,t){e.style.cssText=t}function zn(e,t,n){e.classList.toggle(t,n)}function Bn(e){var t=B;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;Vn(e,t)}function Vn(e,t){if(e===pe)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function Hn(e){B===null&&(z===null&&ke(e),Oe()),mr&&De(e)}function Un(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function Wn(e,t){var n=B;n!==null&&n.f&8192&&(e|=v);var r={ctx:qe,deps:null,dv:null,edges:null,nodes:null,f:e|g|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:$e},i=r;if(e&4)wt===null?jt.ensure().schedule(r,g):wt.push(r);else if(t!==null){try{li(r)}catch(e){throw ir(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=S))}if(i!==null&&(i.parent=n,n!==null&&Un(i,n),z!==null&&z.f&2&&!(e&64))){var a=z;(a.effects??=[]).push(i)}return r}function Gn(){return z!==null&&!vr}function Kn(e){let t=Wn(8,null);return Ge(t,h),t.teardown=e,t}function qn(e){Hn(`$effect`);var t=B.f;if(!z&&t&32&&qe!==null&&!qe.i){var n=qe;(n.e??=[]).push(e)}else return Jn(e)}function Jn(e){return Wn(4|C,e)}var Yn=!1;function Xn(e){jt.ensure();let t=Wn(64|ee,e);return(e={})=>new Promise(n=>{e.outro?sr(t,()=>{ir(t),n(void 0)}):(ir(t),n(void 0))})}function Zn(e){return Wn(4,e)}function Qn(e,t=0){return Wn(8|t,e)}function R(e,t=[],n=[],r=[]){et(r,t,n,t=>{Wn(8,()=>{e(...t.map(V))})})}function $n(e,t=0){return Wn(16|t,e)}function er(e){return Wn(32|ee,e)}function tr(e){var t=e.teardown;if(t!==null){let n=mr,r=hr,i=ht,a=z;gr(!0),yr(null);try{t.call(null)}catch(t){Vn(t,e.parent)}finally{gr(n,r),gt(i),yr(a)}}}function nr(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){var r=n.next;n.f&64?n.parent=null:ir(n,t),n=r}}function rr(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||ir(t),t=n}}function ir(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(ar(e.nodes.start,e.nodes.end),n=!0),e.f|=x,nr(e,t&&!n),ci(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();tr(e)}finally{}e.f^=x,e.f|=y;var i=e.parent;i!==null&&i.first!==null&&or(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function ar(e,t){for(;e!==null;){var n=e===t?null:ln(e);En(e),e=n}}function or(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function sr(e,t,n=!0){var r=[];e.f|=256,cr(e,r,!0);var i=()=>{n&&ir(e),t&&t()},a=r.length;if(a>0){var o=ht,s=()=>{if(!--a){var e=ht;try{o&&(o.derived_cache.clear(),gt(o)),i()}finally{o&&gt(e)}}};for(var c of r)c.out(s)}else i()}function cr(e,t,n){if(!(e.f&8192)){e.f^=v;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);cr(i,t,o?n:!1)}i=a}}}function lr(e){e.f&=-257,ur(e,!0)}function ur(e,t){if(!(e.f&256)&&e.f&8192){e.f^=v,e.f&1024||jt.ensure().schedule(e,_);for(var n=e.first;n!==null;){var r=n.next,i=!!(n.f&65536)||!!(n.f&32);ur(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function dr(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:ln(n);Cn(t,n),n=i}}finally{}}var fr=null;function pr(e){var t=z,n=B;yr(null),br(null);try{return e()}finally{yr(t),br(n)}}var mr=!1,hr=0;function gr(e,t=Or){mr=e,hr=t}var _r={v:void 0,wv:0,e:!1,assigned:!1},z=null,vr=!1;function yr(e){z=e}var B=null;function br(e){B=e}var xr=null;function Sr(e){z!==null&&(z.f&2097152||z.f&2)&&(xr??=new Set).add(e)}var Cr=null,wr=0,Tr=null,Er=null;function Dr(e){Er=e}var Or=1,kr=0,Ar=kr;function jr(e){Ar=e}var Mr=0,Nr=null,Pr=0;function Fr(){Mr!==0&&(Nr?.clear(),Pr++)}function Ir(){Mr=0,Nr=null}function Lr(e){if(Nr!==null){var t=Nr.get(e);if(t&&t.entry.wv===t.wv)return t.entry}}function Rr(e,t,n){Nr!==null&&n===Pr&&Nr.set(e,{entry:t,wv:t.wv})}function zr(e=!1){return e||Fr(),++Or}function Br(e){return M===null?(st(e),e.wv):e.f&2?ct(e).wv:(M.get(e)??e).wv}function Vr(e,t){if(e!==null){Mr!==0&&M!==null&&(Mr+=t.length,Mr>1e5&&(Nr??=new Map));for(var n=0;n<t.length;n++)if(Br(e[n])!==t[n])return!1}return!0}function Hr(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(i.f&2){var a=i;if(M===null?st(i):a=ct(i),a.wv>t){if(a===i?i.f&67108864:!(`dv`in a))return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(Hr(a.deps,t,n))return!0;n.add(a)}}else if(Br(i)>t)return!0}return!1}function Ur(e){return!!(e.f&4194320)&&bt?.get_record(e)||e}function Wr(e){var t=e.f;if(!(t&6144))return!1;if(t&67108864){if(Hr(e.deps,e.wv))return!0}else if(t&2048)return!0;else{var n=Ur(e),r=n.deps,i=n.dv;if(i===null)return!0;if(M===null){var a=Mr!==0,o=Pr;if(a&&(Mr+=i.length,Mr>1e5&&(Nr??=new Map,!(t&512)&&Nr.get(e)===null)))return!1;for(var s=0,c=i.length;s<c;s++){var l=r[s];if(st(l),l.wv!==i[s])return!0}a&&(t&514)==2&&o===Pr&&Nr?.set(e,null)}else if(!Vr(r,i))return!0}return t&512&&Ge(e,h),!1}function Gr(e,t,n=!0){var r=e.reactions;if(r!==null&&!(xr!==null&&xr.has(e)))for(var i=0;i<r.length;i++){var a=r[i];a.f&2?Gr(a,t,!1):t===a&&pt.schedule(a,n?g:_)}}var Kr=null;function qr({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function Jr(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(M===null||t.previous.size===0||e.folded.includes(t))}function Yr(e){return!(e&4194304)&&(e&32784)!=32784?!1:bt!==null&&bt===pt}function Xr(e){var t=Cr,n=wr,r=Tr,i=Er,a=z,o=xr,s=qe,c=vr,l=Ar,u=e.f;Cr=null,wr=0,Tr=null,Er=null,z=u&96?null:e,xr=null,Je(e.ctx),vr=!1,Ar=++kr;var d=Kr;Kr=null;try{e.f|=te;var f=(0,e.fn)();if(e.f|=b,Zr(e,u,f,!1),Qe()&&Er!==null&&!vr&&(Cr!==null||wr>0)&&!(e.f&6146))for(var p=0;p<Er.length;p++)Gr(Er[p],e);if(a!==null&&a!==e){if(kr++,a.deps!==null)for(let e=0;e<n;e+=1)a.deps[e].rv=kr;if(t!==null)for(let e of t)e.rv=kr;Er!==null&&(i===null?i=Er:i.push(...Er))}return f}catch(t){var m=t;try{m=Bn(t)}finally{Zr(e,u,m,m===t)}return m}finally{Kr?.signal,e.f^=te,Cr=t,wr=n,Tr=r,Er=i,z=a,xr=o,Je(s),vr=c,Ar=l,Kr=d}}function Zr(e,t,n,r){var i=e.deps,a=wr+(Cr===null?0:Cr.length),o=e.dv;if(!(e.f&16384)){if(t&2&&mr){for(var s=0,c=0;c<a;c++){var l=c<wr?i[c]:Cr[c-wr];s=Math.max(s,mi(l))}_r={v:n,wv:s,e:r,assigned:(t&re)!==0}}else if(t&2&&M===null&&dt!==null&&dt.next!==null&&ei(e,t),Cr===null&&M===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&Qr(e,n,r)}else $r(e,t,a,n,r)}}function Qr(e,t,n){var r=e.f&~re;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=zr(!0),r=n?r|T:r&~T),e.f=r,Ke(e)}function $r(e,t,r,i,a){var o=Yr(t);if(M!==null&&t&2){var s=M.get(e);s!==void 0&&s.wv!==e.wv&&(o=!0)}var c=e.deps,l=c;(Cr!==null||wr!==c?.length)&&(l=wr===0?Cr:c.slice(0,wr).concat(Cr??[]));for(var u=!o&&M===null&&e.dv!==null?e.dv:[],d=0;d<r;d++){var f=l[d];u[d]=ti(f),M!==null&&t&2&&(u[d]!==f.wv||(f.f&1026)==2)&&(o=!0)}u.length!==r&&(u.length=r),!o&&M!==null&&t&2&&ei(e,t);var p=o||ii(e),m=Gn()&&!!(e.f&512),h=e.edges;if(o&&h!==null){if(Cr!==null){e.edges=h=h.slice();for(f of Cr)n.call(h,f)||(h.push(f),m&&(f.reactions??=[]).push(e))}}else if(!p&&h===c){if(h!==null)for(d=wr;d<h.length;d++)si(e,h[d]);if(m&&Cr!==null)for(f of Cr)(f.reactions??=[]).push(e);e.edges=l}else{var g=new Set(l);if(p)for(var _=dt;_!==null;_=_.next)for(f of _.records?.get(e)?.deps??[])g.add(f);var v=p?Array.from(g):l;for(f of h??[])g.delete(f)||si(e,f);if(m)for(f of g)(f.reactions??=[]).push(e);e.edges=v}if(o){var y=bt;(y.records??=new Map).set(e,t&2?{deps:l,dv:u,v:i,e:a,wv:ni(e,y,i,a),ac:Kr}:{deps:l,dv:u,ac:Kr})}else e.deps=l,e.dv=u,t&2&&(Qr(e,i,a),bt?.records?.delete(e))}function ei(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=null,a=i!==null&&pt!==null&&pt.is_fork&&!i.signal.aborted,o=dt;o!==null;o=o.next)o!==bt&&!o.records?.has(e)&&(i===null||a||Jr(pt,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&T)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function ti(e){if(M===null)return e.wv;if(e.f&2){var t=yt.get(e);return t===void 0?Tr?.get(e)??-1:t.wv}return(M.get(e)??e).wv}function ni(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&8388608)&&e.equals(n))return e.wv}return zr(!0)}function ri(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|T:n.f&~T)&~re,Ke(n)}e.ac=t.ac??null,t.ac=null}function ii(e){for(var t=dt;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function ai(e){var t=e.edges,r=e.deps;if(!(t===r||ii(e))){for(var i of t)r!==null&&n.call(r,i)||si(e,i);e.edges=r}}function oi(e,t){var r=e.reactions??=[];n.call(r,t)||r.push(t)}function si(e,r){let i=r.reactions;if(i!==null){var a=t.call(i,e);if(a!==-1){var o=i.length-1;o===0?i=r.reactions=null:(i[a]=i[o],i.pop())}}if(i===null&&r.f&2&&(Cr===null||!n.call(Cr,r))){var s=r;s.f&512&&(s.f^=512,yt?.delete(s)),s.v!==E&&Ke(s),lt(s),ci(s)}}function ci(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)si(e,t[n])}function li(e){var t=e.f;if(!(t&16384)){Ge(e,h);var n=B;B=e;try{t&16777232?rr(e):nr(e),tr(e);var r=Xr(e);e.teardown=typeof r==`function`?r:null,e.wv=Or}finally{B=n}}}async function ui(){await Promise.resolve(),Mt()}function V(e){var t=e.f,r=!!(t&2);fr?.add(e);var i=null;if(z!==null&&!vr&&!(B!==null&&B.f&16384)&&(xr===null||!xr.has(e))){var a=z.deps;if(z.f&2097152)e.rv<kr&&(e.rv=kr,Cr===null&&a!==null&&a[wr]===e?wr++:Cr===null?Cr=[e]:Cr.push(e));else{i=z;var o=z.edges;o!==null&&n.call(o,e)||(z.edges=o===null?[e]:[...o,e]),oi(e,z)}}if(mr){var s=pi(e);if(s!==void 0){if(s.e)throw s.v;return s.v}}var c;if(r){var l=e,u=!(l.f&512)&&!vr&&z!==null&&!!(z.f&512),d=(l.f&b)===0;if(u&&(l.f|=512),!(t&512)&&!d&&Mr===0){Mr=1;try{M===null?st(l):c=ct(l)}finally{Ir()}}else M===null?st(l):c=ct(l);if(c!==void 0&&!(l.f&512)&&z!==null&&!vr&&z.f&2097152){var f=(Tr??=new Map).get(l);Tr.set(l,f===void 0||f===c.wv?c.wv:-1)}u&&!d&&(ut(l),fi(l))}else M!==null&&(c=M.get(e));if(i!==null&&di(i,e,c===void 0?e.wv:c.wv),c!==void 0&&c!==e){if(c.e)throw c.v;return c.v}if(e.f&8388608)throw e.v;return e.v}function di(e,t,r){var i=Ur(e),a=i.deps;i.dv===null||a!==null&&n.call(a,t)||(i.deps=a===null?[t]:[...a,t],i.dv.push(r))}function fi(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)oi(t,e),t.f&2&&!(t.f&512)&&(ut(t),fi(t))}function pi(e){var t=e.wv>hr?void 0:ht?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(ht??_t()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??M?.get(n),o=a===void 0?(n.f&re)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&T)!==0,assigned:(n.f&re)!==0};for(var d=0;l&&d<u;d++){var f=mi(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(ot(n),i=_r,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function mi(e){return(pi(e)??M?.get(e)??e).wv}function hi(e){var t=vr;try{return vr=!0,e()}finally{vr=t}}[...`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`)];var gi=[`touchstart`,`touchmove`];function _i(e){return gi.includes(e)}var vi=Symbol(`events`),yi=Symbol(`propagation stopped at`),bi=new Set,xi=new Set;function Si(e,t,n,r={}){var i=$e!=null;function a(...e){if(i)return pr(()=>n?.apply(this,e));var a=e[0];if(r.capture||Oi.call(t,a),r.capture||a[yi]!==t)return pr(()=>n?.call(this,a))}return!i&&(e.startsWith(`pointer`)||e.startsWith(`touch`)||e===`wheel`)?(a.__removed=!1,He(()=>{a.__removed||Pn(t,e,a,r)})):Pn(t,e,a,r),a}function H(e,t,n,r,i){var a={capture:r,passive:i},o=Si(e,t,n,a);$e==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&Kn(()=>{o.__removed=!0,Fn(t,e,o,a)})}function U(e,t,n){(t[vi]??={})[e]=n}function Ci(e){for(var t=0;t<e.length;t++)bi.add(e[t]);for(var n of xi)n(e)}var wi=new Map;function Ti(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=_i(i);for(let t of[e,document]){var o=wi.get(t);o===void 0&&(o=new Map,wi.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,Oi,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(r(bi)),xi.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=wi.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,Oi),i.delete(r),i.size===0&&wi.delete(t)):i.set(r,a)}xi.delete(n)}}var Ei=null,Di=!1;function Oi(e){var t=this,n=e.cancelBubble;if(!(n&&e[yi]===t)){n||delete e[yi];var r=t.ownerDocument,a=e.type,o=e.composedPath?.()||[],s=o[0]||e.target;Ei=e,Di||(Di=!0,setTimeout(()=>{Di=!1,Ei=null}));var c=0,l=Ei===e&&e[vi];if(l){var u=o.indexOf(l);if(u!==-1&&(t===document||t===window)){e[vi]=t;return}var d=o.indexOf(t);if(d===-1)return;u<=d&&(c=u)}if(s=o[c]||e.target,s!==t){i(e,`currentTarget`,{configurable:!0,get(){return s||r}});var f=z,p=B;yr(null),br(null);try{for(var m,h=[];s!==null&&s!==t;){try{var g=s[vi]?.[a];g==null||s.disabled&&e.target!==s||g.call(s,e)}catch(e){m?h.push(e):m=e}if(e.cancelBubble){n||(e[yi]=t);break}c++,s=c<o.length?o[c]:null}if(m){for(let e of h)queueMicrotask(()=>{throw e});throw m}}finally{s=null,e[vi]=t,delete e.currentTarget,yr(f),br(p)}}}}var ki=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function Ai(e){return ki?.createHTML(e)??e}function ji(e){var t=pn(`template`);return Mn(t,Ai(e.replaceAll(`<!>`,`<!---->`))),t.content}function Mi(e,t){var n=B;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function W(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(O)return Mi(k,null),k;r===void 0&&(r=ji(i?e:`<!>`+e),n||(r=cn(r)));var t=document.importNode(r,!0);return n?Mi(cn(t),xn(t)):Mi(t,t),t}}function Ni(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(O)return Mi(k,null),k;if(!o){var e=cn(ji(a));if(i)for(o=mn();cn(e);)Cn(o,cn(e));else o=cn(e)}var t=Nn(o,!0);return i?Mi(cn(t),xn(t)):Mi(t,t),t}}function Pi(e,t){return Ni(e,t,`svg`)}function Fi(){if(O)return Mi(k,null),k;var e=mn(),t=hn(``),n=sn();return Cn(e,t),Cn(e,n),Mi(t,n),e}function G(e,t){if(O){var n=B;n.f&32768&&n.nodes.end!==null||(n.nodes.end=k),ve()}else e!==null&&wn(e,t)}var Ii=S|ee,Li=class{parent;is_pending=!1;transform_error;#e;#t=O?k:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=B;t.b=this,t.f|=128,n(e)},this.parent=B.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=$n(()=>{if(O){let e=xe(this.#t);if(ve(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},Ii),O&&(this.#e=k)}#u(){var e=O;try{this.#a=er(()=>this.#r(this.#e))}catch(t){e&&ge(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);He(r),t&&(this.#s=er(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?D():(t=!0,n&&Ie(),this.#s!==null&&sr(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){Vn(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(y|x))!==0}#m(){try{this.local_pending_count=0,this.#a=er(()=>{this.#r(this.#e)}),jt.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=B,n=z,r=qe;br(this.#i),yr(this.#i),Je(this.#i.ctx);try{return jt.ensure(),e()}finally{br(t),yr(n),Je(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&sr(this.#o,()=>{this.#o=null}),this.#c)try{wn(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)Ge(t,g),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){throw e}},Ri=!0;function K(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[de]??=kn(e))&&(e[de]=n,On(e,`${n}`))}function zi(e,t){return Bi(e,t)}function Bi(e,t){return Vi(e,t)}function Vi(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=Xn(()=>{var u=n??Cn(t,sn());new Li(u,{pending:()=>{}},t=>{Ye({});var n=qe;if(a&&(n.c=a),i&&(r.$$events=i),O&&Mi(t,null),Ri=o,l=e(t,r)||Ze(),Ri=!0,O&&(B.nodes.end=k,k===null||yn(k)!==8||kn(k)!==`]`))throw he(),pe;Xe()},s);var d=c?null:Ti(t);return()=>{if(d?.(),u!==n){var e=Sn(u);e&&Dn(e,u)}}});return Hi.set(l,u),l}var Hi=new WeakMap,Ui=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=$e}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)lr(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(lr(r.effect),this.#t.set(t,r.effect),this.#n.delete(t),En(xn(r.fragment)),wn(this.anchor,r.fragment),n=r.effect,n.f&=~w)}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=mn();dr(r,t),Cn(t,sn()),this.#n.set(e,{effect:r,fragment:t})}else ir(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),sr(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(ir(n.effect),this.#n.delete(e))};ensure(e,t){var n=pt,r=fn();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=mn(),a=sn();Cn(i,a);var o=er(()=>t(a));o.f|=w,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,er(()=>t(this.anchor)))}if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else O&&(this.anchor=k),this.#o(n)}};function q(e,t,n=!1){var r;O&&(r=k,ve());var i=new Ui(e),a=n?S:0;function o(e,t){if(O){var n=xe(r);if(e!==parseInt(n.substring(1))){var a=be();_e(a),i.anchor=a,ge(!1),i.ensure(e,t),ge(!0);return}}i.ensure(e,t)}$n(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}var Wi=Symbol(`NaN`);function Gi(e,t,n){O&&ve();var r=new Ui(e),i=!Qe();$n(()=>{var e=t();e!==e&&(e=Wi),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}var Ki=[...` 	
\r\f\xA0\v﻿`];function qi(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||Ki.includes(r[o-1]))&&(s===r.length||Ki.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function Ji(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function Yi(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function Xi(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(Yi)),i&&c.push(...Object.keys(i).map(Yi));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=Yi(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=Ji(r)),i&&(n+=Ji(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function Zi(e,t){return t}function Qi(e,t,n){for(var i=[],a=t.length,o,s=0;s<a;s++){let n=t[s];sr(n,()=>{if(o){if(o.pending.delete(n),o.done.add(n),o.pending.size===0){var t=e.outrogroups;ea(e,r(o.done)),t.delete(o),t.size===0&&(e.outrogroups=null)}}else i.push(n)},!1)}if(i.length===a){var c=n!==null&&e.pending.size===0;if(c){var l=n,u=Sn(l);dn(u),Cn(u,l),e.items.clear()}ea(e,t,!c)}else{o={pending:new Set(t),done:new Set(i)};for(let e of i)o.pending.delete(e);(e.outrogroups??=new Set).add(o)}}function $i(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function ea(e,t,n=!0){for(var r=e.pending.size>0?$i(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=w,dr(a,mn()),a!==e.effect.last&&(ua(e,a.prev,a.next),ua(e,e.effect.last,a),ua(e,a,null))):ir(t[i],n)}}function ta(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var na=new WeakMap,ra={};function ia(){var e=na.get($e??ra);if(e)return e;var t=sn();return na.set($e??ra,t),t}function aa(t,n,i,a,o,s=null){var c=t,l=new Map;if(n&4){var u=t;c=O?_e(cn(u)):Cn(u,sn())}O&&ve();var d=null,f=it(()=>{var t=i();return e(t)?t:t==null?[]:r(t)}),p=new Map,m=!0;function h(e){if(!(v.effect.f&16384)){try{v.pending.delete(e);var t=V(f);v.fallback=d,sa(v,t,c,n,a),d!==null&&(t.length===0?d.f&33554432?(d.f^=w,la(d,null,c)):lr(d):sr(d,()=>{d=null}))}finally{}_()}}function g(e){v.pending.delete(e),v.effect.f&16384||_()}function _(){for(var e,t=v.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==d){if(!(t.f&33554432))break;e??=$i(v),!e.has(t)&&!ta(v,t)&&ir(t)}t=n}}var v={effect:$n(()=>{var e=V(f),t=e.length;let r=!1;O&&xe(c)===`[!`!=(t===0)&&(c=be(),_e(c),ge(!1),r=!0);for(var u=new Set,_=pt,v=fn(),y=0;y<t;y+=1){O&&yn(k)===8&&kn(k)===`]`&&(c=k,r=!0,ge(!1));var b=e[y],x=a(b,y),S=m?null:l.get(x);S?(S.v&&Xt(S.v,b),S.i&&Xt(S.i,y),v&&_.unskip_effect(S.e)):(S=ca(l,m?c:ia(),b,x,y,o,n,i),m||(S.e.f|=w,v&&_.unskip_new_effect(S.e)),l.set(x,S)),u.add(x)}if(t===0&&s&&!d&&(m?d=er(()=>s(c)):(d=er(()=>s(ia())),d.f|=w,v&&_.unskip_new_effect(d))),v&&d!==null&&(t===0?_.unskip_effect(d):_.skip_effect(d)),t>u.size&&Ee(``,``,``),O&&t>0&&_e(be()),!m){if(p.set(_,u),v){for(let[e,t]of l)u.has(e)||_.skip_effect(t.e);_.oncommit(h),_.ondiscard(g)}else h(_)}r&&ge(!0),V(f)}),flags:n,items:l,pending:p,outrogroups:null,fallback:d};m=!1,O&&(c=k)}function oa(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function sa(e,t,n,i,a){var o=!!(i&8),s=t.length,c=e.items,l=oa(e.effect.first),u,d=null,f,p=[],m=[],h,g,_,v;if(o)for(v=0;v<s;v+=1)h=t[v],g=a(h,v),_=c.get(g).e,_.f&33554432||(_.nodes?.a?.measure(),(f??=new Set).add(_));for(v=0;v<s;v+=1){if(h=t[v],g=a(h,v),_=c.get(g).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(_),t.done.delete(_);if(_.f&8192&&(lr(_),o&&(_.nodes?.a?.unfix(),(f??=new Set).delete(_))),_.f&33554432){if(_.f^=w,_===l)la(_,null,n);else{var y=d?d.next:l;_===e.effect.last&&(e.effect.last=_.prev),_.prev&&(_.prev.next=_.next),_.next&&(_.next.prev=_.prev),ua(e,d,_),ua(e,_,y),la(_,y,n),d=_,p=[],m=[],l=oa(d.next);continue}}if(_!==l){if(u!==void 0&&u.has(_)){if(p.length<m.length){var b=m[0],x;d=b.prev;var S=p[0],ee=p[p.length-1];for(x=0;x<p.length;x+=1)la(p[x],b,n);for(x=0;x<m.length;x+=1)u.delete(m[x]);ua(e,S.prev,ee.next),ua(e,d,S),ua(e,ee,b),l=b,d=ee,--v,p=[],m=[]}else u.delete(_),la(_,l,n),ua(e,_.prev,_.next),ua(e,_,d===null?e.effect.first:d.next),ua(e,d,_),d=_;continue}for(p=[],m=[];l!==null&&l!==_;)(u??=new Set).add(l),m.push(l),l=oa(l.next);if(l===null)continue}_.f&33554432||p.push(_),d=_,l=oa(_.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(ea(e,r(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||u!==void 0){var C=[];if(u!==void 0)for(_ of u)_.f&8192||C.push(_);for(;l!==null;)!(l.f&8192)&&l!==e.fallback&&C.push(l),l=oa(l.next);var te=C.length;if(te>0){var ne=i&4&&s===0?n:null;if(o){for(v=0;v<te;v+=1){var T=C[v].nodes?.a;T?.measure(),T?.capture_size()}for(v=0;v<te;v+=1)C[v].nodes?.a?.set_position();for(v=0;v<te;v+=1)C[v].nodes?.a?.set_transform()}Qi(e,C,ne)}}o&&He(()=>{if(f!==void 0)for(_ of f)_.nodes?.a?.apply()})}function ca(e,t,n,r,i,a,o,s){var c=o&1?o&16?Kt(n):qt(n,!1,!1):null,l=o&2?Kt(i):null;return{v:c,i:l,e:er(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function la(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=ln(r);if(wn(a,r),r===i)return;r=o}}function ua(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}var da=()=>performance.now(),fa={tick:e=>requestAnimationFrame(e),now:()=>da(),tasks:new Set};function pa(){let e=fa.now();fa.tasks.forEach(t=>{t.c(e)||(fa.tasks.delete(t),t.f())}),fa.tasks.size!==0&&fa.tick(pa)}function ma(e){let t;return fa.tasks.size===0&&fa.tick(pa),{promise:new Promise(n=>{fa.tasks.add(t={c:e,f:n})}),abort(){fa.tasks.delete(t)}}}function ha(e,t){pr(()=>{e.dispatchEvent(new CustomEvent(t))})}function ga(e){if(e===`float`)return`cssFloat`;if(e===`offset`)return`cssOffset`;if(e.startsWith(`--`))return e;let t=e.split(`-`);return t.length===1?t[0]:t[0]+t.slice(1).map(e=>e[0].toUpperCase()+e.slice(1)).join(``)}function _a(e){let t={},n=e.split(`;`);for(let e of n){let[n,r]=e.split(`:`);if(!n||r===void 0)break;let i=ga(n.trim());t[i]=r.trim()}return t}var va=e=>e;function ya(e,t,n,r){var i=!!(e&1),a=!!(e&2),o=i&&a,s=!!(e&4),c=o?`both`:i?`in`:`out`,l,u=t.inert,d=t.style.overflow,f,p;function m(){return pr(()=>l??=n()(t,r?.()??{},{direction:c}))}var h={is_global:s,in(){t.inert=u,i?(a||f?.abort(),f=ba(t,m(),p,1,()=>{ha(t,`introstart`)},()=>{ha(t,`introend`),f?.abort(),f=l=void 0,t.style.overflow=d})):(p?.abort(),p?.reset?.())},out(e){a?(t.inert=!0,p=ba(t,m(),f,0,()=>{ha(t,`outrostart`)},()=>{ha(t,`outroend`),e?.()})):(e?.(),l=void 0)},stop:()=>{f?.abort(),p?.abort()}},g=B;if((g.nodes.t??=[]).push(h),i&&Ri){var _=s;if(!_){for(var v=g.parent;v&&v.f&65536;)for(;(v=v.parent)&&!(v.f&16););_=!v||!!(v.f&32768)}_&&Zn(()=>{hi(()=>h.in())})}}function ba(e,t,n,r,i,a){var o=r===1,s=!1;if(d(t)){var c;return He(()=>{s||(c=ba(e,t({direction:o?`in`:`out`}),n,r,i,a))}),{abort:()=>{s=!0,c?.abort()},deactivate:()=>c?.deactivate(),reset:()=>c?.reset(),t:()=>c?.t()??1-r}}n?.deactivate();let{delay:l=0,duration:u=0,css:p,tick:m,easing:h=va}=t??{};var g,_=()=>1-r;function v(){_=()=>r,m?.(r,1-r),a()}function y(){i();var t=n?.t()??1-r;n?.abort();var a=r-t,s=u*Math.abs(a);if(s){var c=[],l=!1;if(p)for(var d=Math.ceil(s/(1e3/60)),f=0;f<=d;f+=1){var y=t+a*h(f/d),b=_a(p(y,1-y));c.push(b),l||=b.overflow===`hidden`}l&&(e.style.overflow=`hidden`),_=()=>{var e=g.currentTime;return t+a*h(e/s)},m&&ma(()=>{if(g.playState!==`running`)return!1;var e=_();return m(e,1-e),!0}),g=e.animate(c,{duration:s,fill:`forwards`}),g.onfinish=v}else{if(p&&!o){var x=_a(p(r,1-r));g=e.animate([x],{duration:0,fill:`forwards`})}v()}}return!u&&!l?y():He(()=>{if(!s){var t=[];if(o&&n===void 0&&(m&&m(0,1),p)){var r=_a(p(0,1));t.push(r,r)}g=e.animate(t,{duration:l,fill:`forwards`}),g.onfinish=()=>{g.cancel(),y()}}}),{abort:()=>{s=!0,g&&(g.cancel(),g.effect=null,g.onfinish=f)},deactivate:()=>{a=f},reset:()=>{r===0&&m?.(1,0)},t:()=>_()}}function xa(e,t,n,r,i,a){var o=e[le];if(O||o!==n||o===void 0){var s=qi(n,r,a);O&&s===An(e,`class`)||(s==null?jn(e,`class`):t?e.className=s:gn(e,`class`,s)),e[le]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&zn(e,c,l)}return a}function Sa(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?Ln(e,i):In(e,i,a,r))}}function J(e,t,n,r){var i=e[ue];if(O||i!==t){var a=Xi(t,r);O&&a===An(e,`style`)||(a==null?jn(e,`style`):Rn(e,a)),e[ue]=t}else r&&(Array.isArray(r)?(Sa(e,n?.[0],r[0]),Sa(e,n?.[1],r[1],`important`)):Sa(e,n,r));return r}var Ca=Symbol(`is custom element`),wa=Symbol(`is html`),Ta=fe?`link`:`LINK`;function Y(e,t,n,r){var i=Ea(e);if(!(O&&(i[t]=An(e,t),t===`src`||t===`srcset`||t===`href`&&bn(e)===Ta))){var a=i[t];a!==(i[t]=n)&&(t===`loading`&&(e[se]=n),n==null?jn(e,t):typeof n!=`string`&&Oa(e).has(t)?e[t]=n:(!O||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&gn(e,t,n))}}function Ea(e){return e[ce]??={[Ca]:bn(e).includes(`-`),[wa]:$e==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var Da=new Map;function Oa(e){var t=An(e,`is`),n=t||bn(e),r=Da.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||Da.set(n,r);for(var i,a=e,s=Element.prototype;s!==a;){for(var c in i=o(a),i)i[c].set&&c!==`innerHTML`&&c!==`textContent`&&c!==`innerText`&&r.add(c);a=l(a)}return r}function ka(e,t){return e===t||e?.[ie]===t}function Aa(e=Ze(),t,n,r){var i=qe.r,a=B;return Zn(()=>{var o,s;return Qn(()=>{o=s,s=r?.()||[],hi(()=>{ka(n(...s),e)||(t(e,...s),o&&ka(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&ka(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}var ja=!1;function Ma(e){var t=ja;try{return ja=!1,[e(),ja]}finally{ja=t}}function Na(e,t,n,r){var i=!0,o=!!(n&8),s=!!(n&16),c=r,l=!0,u=void 0,d=()=>s&&i?(u??=nt(r),V(u)):(l&&(l=!1,c=s?hi(r):r),c);let f;if(o){var p=ie in e||oe in e;f=a(e,t)?.set??(p&&t in e?n=>e[t]=n:void 0)}var m,h=!1;o?[m,h]=Ma(()=>e[t]):m=e[t],m===void 0&&r!==void 0&&(m=d(),f&&(i&&Me(t),f(m)));var g=i?()=>{var n=e[t];return n===void 0?d():(l=!0,n)}:()=>{var n=e[t];return n!==void 0&&(c=void 0),n===void 0?c:n};if(i&&!(n&4))return g;if(f){var _=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||_||h)&&f(t?g():e),e):g()})}var v=!1,y=(n&1?nt:it)(()=>(v=!1,g()));o&&V(y);var b=B;return(function(e,t){if(arguments.length>0){let n=t?V(y):i&&o?en(e):e;return P(y,n),v=!0,c!==void 0&&(c=n),e}return mr&&v||b.f&16384?y.v:V(y)})}function Pa(e){qe===null&&Te(`onMount`),qn(()=>{let t=hi(e);if(typeof t==`function`)return t})}an(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`);var Fa=e=>e;function Ia(e,{delay:t=0,duration:n=400,easing:r=Fa}={}){let i=+getComputedStyle(e).opacity;return{delay:t,duration:n,easing:r,css:e=>`opacity: ${e*i}`}}var La={tør:`dry`,rolig:`dry`,taler:`talk`,overrasket:`surprised`,glad:`glad`,tvivler:`doubt`},Ra={står:`stand`,taler:`talk`,peger:`point`,jubler:`cheer`,tvivler:`worry`,værger:`guard`,viser:`show`,vinker:`wave`,hilser:`greet`},za=class extends Error{problems;constructor(e){super(e.join(`
`)),this.problems=e}},Ba=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Va=e=>e==null?[]:Array.isArray(e)?e:[e];function Ha(e,t,n){if(!Ba(e))return n.push(`${t}: et trin skal være en nøgle med en tekst, fx "tanke: ..."`),null;let r=Object.keys(e).filter(e=>e!==`stilling`&&e!==`ansigt`&&e!==`med`&&e!==`billede`);if(r.length!==1)return n.push(`${t}: et trin skal have præcis én nøgle ud over "stilling", "ansigt", "med" og "billede", men har ${r.length} (${r.join(`, `)||`ingen`})`),null;let i=r[0];if(i===`vælg`){let r=e[i];return Array.isArray(r)?{kind:`ask`,answers:r.map((e,r)=>{let i=`${t}, svar ${r+1}`,a=Ba(e)&&typeof e.på==`string`&&e.på.trim()!==``;return!Ba(e)||(typeof e.tekst!=`string`||e.tekst.trim()===``)&&!a?(n.push(`${i}: "tekst" mangler`),{text:``,steps:[]}):{text:typeof e.tekst==`string`?e.tekst.trim():``,steps:Ua(e.gør,i,n),...a?{thing:e.på.trim()}:{},...e.igen===!0?{again:!0}:{}}})}:(n.push(`${t}: "vælg" skal være en liste med svar`),null)}let a=e[i];if(typeof a!=`string`||a.trim()===``){let e=a==null||a===``;return n.push(e?`${t}: "${i}" mangler en tekst`:`${t}: "${i}" skal være en tekst, men er ${JSON.stringify(a)}. Sæt den i anførselstegn`),null}let o;e.stilling!==void 0&&(o=Ra[String(e.stilling)],o||n.push(`${t}: stillingen "${String(e.stilling)}" findes ikke. Brug en af: ${Object.keys(Ra).join(`, `)}`),(i===`tanke`||i===`giver`||i===`slut`||i===`sted`||i===`gå`||i===`til`||i===`fest`||i===`emblem`||i===`du`)&&n.push(`${t}: "stilling" kan kun stå ved en persons replik`));let s;return e.ansigt!==void 0&&(s=La[String(e.ansigt)],s||n.push(`${t}: ansigtet "${String(e.ansigt)}" findes ikke. Brug en af: ${Object.keys(La).join(`, `)}`),(i===`giver`||i===`slut`||i===`sted`||i===`gå`||i===`til`||i===`fest`||i===`emblem`)&&n.push(`${t}: "ansigt" kan kun stå ved en tanke eller en replik`)),e.billede!==void 0&&(i!==`fest`||typeof e.billede!=`string`)&&n.push(`${t}: "billede" er det, der vises i en fejring, og kan kun stå ved "fest"`),e.med!==void 0&&(i!==`til`||typeof e.med!=`string`)&&n.push(`${t}: "med" er det, spilleren får med til den næste scene, og kan kun stå ved "til"`),i===`til`?{kind:`go`,to:a.trim(),...typeof e.med==`string`?{give:e.med.trim()}:{}}:i===`fest`||i===`emblem`?{kind:`party`,text:a.trim(),...i===`emblem`?{badge:!0}:{},...typeof e.billede==`string`?{image:e.billede.trim()}:{}}:i===`sted`||i===`gå`?{kind:`place`,place:a.trim(),walk:i===`gå`}:i===`tanke`?{kind:`thought`,text:a.trim(),...s?{mood:s}:{}}:i===`giver`?{kind:`give`,flag:a.trim()}:i===`slut`?{kind:`end`,text:a.trim()}:{kind:`line`,speaker:i,text:a.trim(),...o?{pose:o}:{},...s?{mood:s}:{}}}function Ua(e,t,n){return Va(e).map((e,r)=>Ha(e,`${t}, trin ${r+1}`,n)).filter(e=>e!==null)}function Wa(e,t){let n=[];if(!Ba(e))throw new za([`${t}: filen er tom eller har ikke den rigtige form`]);let r=r=>{let i=e[r];return(typeof i!=`string`||i.trim()===``)&&n.push(`${t}: "${r}" mangler`),typeof i==`string`?i.trim():``},i={id:r(`scene`),name:typeof e.navn==`string`?e.navn.trim():r(`scene`),...typeof e.ud==`string`?{back:e.ud.trim()}:{},...typeof e.peg==`string`?{point:e.peg.trim()}:{},...typeof e.haand==`string`?{hand:e.haand.trim()}:{},world:r(`verden`),background:r(`baggrund`),people:{},arrival:[],reactions:{},things:[],exits:[]};if(Ba(e.personer))for(let[r,a]of Object.entries(e.personer))!Ba(a)||typeof a.navn!=`string`||typeof a.farve!=`string`?n.push(`${t}, person "${r}": skal have "navn" og "farve"`):/^#[0-9a-f]{6}$/i.test(a.farve)?i.people[r]={id:r,name:a.navn,color:a.farve}:n.push(`${t}, person "${r}": farven "${a.farve}" skal skrives som # og seks tegn, fx "#f08424"`);if(i.arrival=Ua(e.ankomst,`${t}, ankomst`,n),e.når!==void 0){if(!Ba(e.når))n.push(`${t}: "når" skal have det, spilleren får, som nøgler`);else for(let[r,a]of Object.entries(e.når))i.reactions[r]=Ua(a,`${t}, når "${r}"`,n)}for(let[r,a]of Va(e.efter).entries())!Ba(a)||typeof a.tekst!=`string`||typeof a.til!=`string`?n.push(`${t}, efter, vej ${r+1}: skal have "tekst" og "til"`):i.exits.push({text:a.tekst.trim(),to:a.til.trim(),...typeof a.giver==`string`?{give:a.giver.trim()}:{}});if(!Ba(e.ting))n.push(`${t}: "ting" mangler`);else for(let[r,a]of Object.entries(e.ting)){let e=`${t}, ting "${r}"`;if(!Ba(a)){n.push(`${e}: har ikke den rigtige form`);continue}let o=a.felt,s=Array.isArray(o)&&o.length===4&&o.every(e=>typeof e==`number`);s||n.push(`${e}: "felt" skal være fire tal: x, y, bredde, højde`),typeof a.navn!=`string`&&n.push(`${e}: "navn" mangler`);let c=Va(a.valg).map((t,r)=>{let i=`${e}, valg ${r+1}`;return!Ba(t)||typeof t.tekst!=`string`?(n.push(`${i}: "tekst" mangler`),{text:``,requires:[],steps:[]}):{text:t.tekst.trim(),requires:Va(t.kræver).map(String),...typeof t.fordi==`string`?{because:t.fordi.trim()}:{},...typeof t.hørt==`string`?{from:t.hørt.trim()}:{},...typeof t.indtil==`string`?{until:t.indtil.trim()}:{},...t.opgave===!0?{task:!0}:{},steps:Ua(t.gør,i,n)}});i.things.push({id:r,name:typeof a.navn==`string`?a.navn:r,rect:s?o:[0,0,0,0],...typeof a.farvel==`string`&&a.farvel.trim()?{leave:a.farvel.trim()}:{},options:c})}if(n.length)throw new za(n);return i}var Ga=`emblem-netvaerk`,Ka=(e,t)=>(e.scene!==void 0||e.screen!==void 0)&&(!e.opensWith||t.includes(e.opensWith)),qa=[{id:`netvaerksoeen`,emblem:Ga,name:`Netværksøen`,rect:[6,146,294,184],tag:[92,336],scene:`lounge`,place:`Netværksloungen`,card:`grafik/netvaerksoeen/indgang.png`,front:[{src:`grafik/netvaerksoeen/stolpe.png`,x:893,y:-2,w:70,h:544}]},{id:`demokrati`,name:`Demokratiets Republik`,rect:[100,22,256,122],tag:[228,158],closed:`Om færgen skal sejle dertil, er sendt til afstemning.`},{id:`fabrik`,name:`Effektivitetsfabrikken`,rect:[360,0,242,144],tag:[480,142],closed:`Færgen dertil sejler efter en køreplan. Den er ikke trådt i kraft endnu.`},{id:`profit`,name:`Profitmetropolen`,rect:[604,4,258,176],tag:[736,180],closed:`Billetterne dertil er ikke sat til salg endnu.`},{id:`geni`,name:`Geniernes Dal`,rect:[646,184,314,162],tag:[868,340],closed:`Ingen ved, hvornår færgen går dertil. Det må komme til dem.`,outline:[[650,284],[655,262],[667,243],[684,228],[699,220],[730,213],[770,209],[810,209],[850,213],[872,220],[900,200],[927,195],[934,228],[951,247],[953,272],[945,283],[936,305],[897,328],[861,338],[817,343],[764,332],[714,325],[681,315],[661,298]]},{id:`boulevard`,name:`Berømmelsens Boulevard`,rect:[486,348,362,186],tag:[668,508],closed:`Der er ikke premiere endnu. Men plakaten hænger der.`},{id:`herregaard`,name:`Traditionernes Herregård`,rect:[116,334,344,200],tag:[290,508],closed:`Dertil har færgen altid sejlet. Bare ikke i dag.`},{id:`kontor`,name:`En dag på kontoret`,rect:[344,166,260,164],tag:[474,322],screen:`desk`,opensWith:Ga,closed:`Kontoret åbner først, når jeg har været ude på øerne.`,opened:`Der er kommet lys på kontoret. Så er det vist blevet hverdag.`}],Ja={master:.36,voice:.3,thing:.4,ivrig:.4,rolig:.55,room:1},Ya={kevin:{tone:205,rate:13,range:.24,wave:`sawtooth`,bright:1.15,level:.9},bettina:{tone:235,rate:8.5,range:.08,wave:`triangle`,bright:.95,level:.95},jamal:{tone:150,rate:10.5,range:.14,wave:`sawtooth`,bright:.9,level:1},nikolaj:{tone:120,rate:12,range:.07,wave:`square`,bright:.85,level:.85,fades:!0},solvej:{tone:250,rate:11.5,range:.2,wave:`triangle`,bright:1.1,level:.9},malthe:{tone:110,rate:9.5,range:.12,wave:`sawtooth`,bright:.85,level:.95},inger:{tone:215,rate:8,range:.16,wave:`triangle`,bright:.9,level:.95},oskar:{tone:165,rate:9,range:.06,wave:`square`,bright:.9,level:.8},amira:{tone:270,rate:12.5,range:.15,wave:`sawtooth`,bright:1.05,level:.85},yasmin:{tone:235,rate:12,range:.18,wave:`triangle`,bright:1.05,level:.9},kofi:{tone:98,rate:8.5,range:.1,wave:`triangle`,bright:.8,level:.95},henning:{tone:128,rate:7.5,range:.14,wave:`square`,bright:.8,level:.8},mai:{tone:290,rate:13,range:.12,wave:`triangle`,bright:1.15,level:.85},zara:{tone:190,rate:9.5,range:.2,wave:`sawtooth`,bright:.9,level:.85},thomas:{tone:135,rate:8,range:.06,wave:`triangle`,bright:.9,level:.95},mikkel:{tone:185,rate:12,range:.18,wave:`sawtooth`,bright:1,level:.9},louise:{tone:245,rate:10,range:.12,wave:`triangle`,bright:1.05,level:.9},pernille:{tone:225,rate:11,range:.1,wave:`sawtooth`,bright:.95,level:.8},gitte:{tone:260,rate:9,range:.14,wave:`triangle`,bright:1.1,level:.9},rasmus:{tone:140,rate:11,range:.1,wave:`square`,bright:.9,level:.8},anja:{tone:210,rate:9.5,range:.07,wave:`triangle`,bright:1,level:.9},ombud:{tone:175,rate:8.5,range:.05,wave:`triangle`,bright:.85,level:1}},Xa={tone:170,rate:10,range:.12,wave:`triangle`,bright:1,level:.9},Za={a:[800,1250],e:[480,1950],i:[300,2300],o:[480,900],u:[340,750],y:[300,1900],æ:[650,1750],ø:[440,1500],å:[430,820]},Qa=(e,t=1)=>{let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296};function $a(e,t,n=8){let r=[...e.toLowerCase().matchAll(/([aeiouyæøå]+)|([.,!?–…])|(\s+)|(\d+)/g)],i=Math.min(n,r.filter(e=>e[1]||e[4]).length),a=e.trim().endsWith(`?`),o=[],s=0;for(let n of r){if(o.length>=i)break;if(n[2]){s+=n[2]===`,`?.1:.2;continue}if(n[3]){s+=.3/t.rate;continue}let r=o.length,c=i>1?r/(i-1):1,l=1+t.range*(.5-c)+(a&&c>.7?t.range*2.5*(c-.7)/.3:0);l*=1+(Qa(r,e.length)-.5)*t.range*1.4;let u=(n[1]&&n[1].length>1?1.25:1)/t.rate;o.push({at:s,freq:t.tone*l,seconds:u*.85,formants:Za[n[1]?.[0]??`e`]??Za.e,gain:t.fades?1-c*.65:1}),s+=u}return{syllables:o,seconds:s}}var eo={C:0,D:2,E:4,F:5,G:7,A:9,B:11},to=e=>440*2**((eo[e[0]]+ +(e[1]===`#`)+12*(Number(e.at(-1))-4)-9)/12),no=[`G4 - B4 D5 - B4 A4 .`,`G4 - E4 G4 - A4 - .`,`C5 - B4 A4 - G4 E4 .`,`D4 - - . D4 E4 G4 A4`,`B4 - D5 E5 - D5 B4 .`,`A4 - G4 A4 - B4 - .`,`C5 - E5 D5 - B4 A4 .`,`G4 - - - - - . .`].map(e=>e.split(` `)),ro=[[`G2`,`D3`],[`E2`,`B2`],[`C3`,`G2`],[`D3`,`A2`],[`G2`,`D3`],[`E2`,`B2`],[`C3`,`D3`],[`G2`,`G2`]],io=no.length,ao={ivrig:{tempo:132,melody:`square`,bass:`triangle`,attack:.008,tail:.75,level:.11,ceiling:2600,ticks:!0},rolig:{tempo:84,melody:`triangle`,bass:`sine`,attack:.05,tail:1,level:.1,ceiling:1800,ticks:!1}},oo=e=>60/ao[e].tempo/2;function so(e,t){let n=oo(t),r=[],i=no[e%io];return i.forEach((e,a)=>{if(e===`.`||e===`-`)return;let o=1;for(;i[a+o]===`-`;)o++;r.push({at:a*n,freq:to(e),seconds:o*n*ao[t].tail,bass:!1})}),ro[e%io].forEach((e,t)=>r.push({at:t*4*n,freq:to(e),seconds:3.5*n,bass:!0})),r}var co=`lyd`,lo=()=>{try{return localStorage.getItem(co)!==`fra`}catch{return!0}};function uo(){let e=null,t=!1,n=null,r,i,a,o,s,c=null,l=1.5,u,d=!1,f,p=null,m=0,h={said:0,things:0},g=()=>n??=lo(),_=()=>e!==null&&e.state===`running`;function v(e,t,n){let r=Math.floor(e.sampleRate*t),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0),o=0;for(let e=0;e<r;e++){let t=Math.random()*2-1;a[e]=n?(o=(o+.02*t)/1.02)*3.5:t}return i}let y=(t,n,r=1)=>{let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i},b=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},x=(t,n,r)=>{let i=e.currentTime;t.gain.cancelScheduledValues(i),t.gain.setValueAtTime(t.gain.value,i),t.gain.linearRampToValueAtTime(n,i+Math.max(r,.02))};function S(){let t=new AudioContext;e=t;let n=t.createGain();n.gain.value=Ja.master;let c=t.createDynamicsCompressor();n.connect(c).connect(t.destination),r=b(Ja.voice,n),i=b(Ja.thing,n),u={ivrig:{bus:b(0,n),run:null,nextBar:0,barNr:0},rolig:{bus:b(0,n),run:null,nextBar:0,barNr:0}},a=b(0,n),o=v(t,2,!1),s=v(t,4,!0),t.onstatechange=()=>{_()&&ie(l)},document.addEventListener(`visibilitychange`,()=>{document.hidden?t.suspend():g()&&t.resume()})}function ee(){if(!t&&g())try{e||S(),e.state===`suspended`&&!document.hidden&&e.resume()}catch{t=!0,e=null}}function C(t,n,r,i){let a=ao[r],o=e.createOscillator(),s=e.createGain();o.type=n.bass?a.bass:a.melody,o.frequency.value=n.freq,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(a.level*(n.bass?1.5:1),t+a.attack),s.gain.setTargetAtTime(0,t+n.seconds*.7,n.seconds*.2),o.connect(y(`lowpass`,n.bass?900:a.ceiling)).connect(s).connect(i),o.start(t),o.stop(t+n.seconds+.5)}function w(t){let n=u[t];if(!_()||!n.run)return;let r=e.currentTime,i=oo(t);for(n.nextBar<r&&(n.nextBar=r+.1);n.nextBar<r+.6;){for(let e of so(n.barNr,t))C(n.nextBar+e.at,e,t,n.run);if(ao[t].ticks)for(let e=1;e<8;e+=2)le(n.nextBar+e*i,.04,7e3,1,[[.003,.05],[.04,0]],`highpass`,n.run);n.nextBar+=8*i,n.barNr++}}function te(e){let t=u[e];clearTimeout(t.end),t.run||(t.run=b(1,t.bus),t.nextBar=0,t.barNr=0,t.timer=setInterval(()=>w(e),200),w(e))}function ne(e){let t=u[e];clearInterval(t.timer),t.run?.disconnect(),t.run=null}function T(){if(d)return;d=!0;let t=e,n=t.currentTime,r=t.createBufferSource();r.buffer=s,r.loop=!0,r.connect(y(`lowpass`,380)).connect(b(.05,a)),r.start(n);let i=t.createBufferSource();i.buffer=o,i.loop=!0;let c=b(.012,a),l=t.createOscillator(),u=t.createGain();l.frequency.value=.11,u.gain.value=.01,l.connect(u).connect(c.gain),l.start(n),i.connect(y(`bandpass`,700,.6)).connect(c),i.start(n)}function re(){if(c===`rum`){if(_()){let t=e.currentTime+.05;for(let[n,r]of[[2350,.03],[3620,.018]]){let i=e.createOscillator(),o=b(0,a);i.frequency.value=n*(.97+Math.random()*.06),o.gain.setValueAtTime(r,t),o.gain.exponentialRampToValueAtTime(5e-4,t+.3),i.connect(o),i.start(t),i.stop(t+.35)}}f=setTimeout(re,6e3+Math.random()*8e3)}}function ie(e){if(_()){for(let t of[`ivrig`,`rolig`]){let n=u[t];x(n.bus,c===t?Ja[t]:0,e),c===t?te(t):(clearTimeout(n.end),n.end=setTimeout(()=>ne(t),e*1e3+200))}x(a,c===`rum`?Ja.room:0,e),clearTimeout(f),c===`rum`&&(T(),f=setTimeout(re,e*1e3+2500))}}function ae(e,t=1.5){e!==c&&(c=e,l=t,ie(t))}function oe(){if(m++,!p||!e)return;let t=p;p=null,x(t,0,.04),setTimeout(()=>t.disconnect(),150)}function se(t,n){if(oe(),!e||!g())return;let i=m,a=()=>{if(i!==m||!_())return;let a=Ya[t]??Xa,o=p=b(1,r),s=e.currentTime+.04;for(let t of $a(n,a).syllables){let n=s+t.at,r=e.createOscillator();r.type=a.wave,r.frequency.setValueAtTime(t.freq*1.03,n),r.frequency.linearRampToValueAtTime(t.freq*.97,n+t.seconds);let i=e.createGain();i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.5*a.level*t.gain,n+.012),i.gain.setTargetAtTime(0,n+t.seconds*.55,t.seconds*.14),r.connect(y(`bandpass`,t.formants[0]*a.bright,4)).connect(i),r.connect(y(`bandpass`,t.formants[1]*a.bright,7)).connect(b(.5,i)),i.connect(o),r.start(n),r.stop(n+t.seconds+.15)}h.said++};_()?a():e.resume().then(a,()=>{})}function ce(t,n,r=.2,a=.08){let o=e.createOscillator(),s=b(0,i);o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(n*1.8,t+a*.7),s.gain.setValueAtTime(r,t),s.gain.exponentialRampToValueAtTime(.001,t+a),o.connect(s),o.start(t),o.stop(t+a+.02)}function le(t,n,r,a,s,c=`bandpass`,l=i){let u=e.createBufferSource();u.buffer=o;let d=b(0,l);d.gain.setValueAtTime(0,t);for(let[e,n]of s)d.gain.linearRampToValueAtTime(n,t+e);u.connect(y(c,r,a)).connect(d),u.start(t),u.stop(t+n)}let ue={kaffemaskine(e){le(e,1.7,4500,.8,[[.15,.22],[1,.16],[1.7,0]]);for(let t=0;t<9;t++)ce(e+.25+t*.13+Math.random()*.05,170+Math.random()*160,.16);ce(e+1.95,900,.1,.05)},tavle(t){let n=e.createOscillator(),r=b(0,i);n.type=`triangle`,n.frequency.setValueAtTime(220,t),n.frequency.exponentialRampToValueAtTime(660,t+.22),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.25,t+.02),r.gain.exponentialRampToValueAtTime(.001,t+.5),n.connect(r),n.start(t),n.stop(t+.55),le(t+.24,.05,3e3,2,[[.005,.3],[.05,0]])},post(t){for(let[n,r]of[660,880].entries()){let a=e.createOscillator(),o=b(0,i);a.type=`triangle`,a.frequency.value=r,o.gain.setValueAtTime(0,t+n*.13),o.gain.linearRampToValueAtTime(.18,t+n*.13+.015),o.gain.exponentialRampToValueAtTime(.001,t+n*.13+.22),a.connect(o),a.start(t+n*.13),a.stop(t+n*.13+.25)}},kalender(e){le(e,.3,2500,.6,[[.04,.2],[.12,.05],[.2,.18],[.3,0]],`highpass`)}};function de(t){let n=ue[t];n&&g()&&_()&&(n(e.currentTime+.03),h.things++)}function fe(t,n,r=.12,a=.32){let o=e.createOscillator(),s=b(0,i);o.type=`triangle`,o.frequency.setValueAtTime(n,t),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(r,t+.012),s.gain.exponentialRampToValueAtTime(.001,t+a),o.connect(s),o.start(t),o.stop(t+a+.02)}function pe(t=!1){if(!g()||!_())return;let n=e.currentTime+.03;(t?[392,523.25,659.25,783.99,1046.5]:[523.25,659.25,783.99,1046.5]).forEach((e,t)=>fe(n+t*.09,e,.11,.3)),t&&[523.25,659.25,783.99,1046.5].forEach(e=>fe(n+.6,e,.08,1.4)),h.things++}function E(){if(!g()||!_())return;let t=e.currentTime+.03;fe(t,880,.07,.14),fe(t+.08,1174.66,.07,.2),h.things++}function me(){n=!g();try{localStorage.setItem(co,n?`til`:`fra`)}catch{}return n?ee():e&&(oe(),e.suspend()),n}return{wake:ee,setBed:ae,say:se,hush:oe,thing:de,cheer:pe,notice:E,toggle:me,get on(){return g()},levels:()=>({on:g(),state:e?.state??`ingen`,bed:c,ivrig:e?u.ivrig.bus.gain.value:0,rolig:e?u.rolig.bus.gain.value:0,room:e?a.gain.value:0,playing:e?[`ivrig`,`rolig`].filter(e=>u[e].run!==null):[],...h})}}var X=uo(),fo=en({on:X.on});function po(){fo.on=X.toggle()}var mo=Pi(`<path d="M6 3h1v3H6zM8 1h1v1H8zM9 2h1v5H9zM8 7h1v1H8z"></path>`),ho=Pi(`<path d="M6 2h1v1H6zM10 2h1v1h-1zM7 3h1v1H7zM9 3h1v1H9zM8 4h1v1H8zM7 5h1v1H7zM9 5h1v1H9zM6 6h1v1H6zM10 6h1v1h-1z"></path>`),go=W(`<button class="sound svelte-fbod5u" aria-label="Lyd" aria-keyshortcuts="l"><span aria-hidden="true" class="svelte-fbod5u"><svg viewBox="0 0 12 9" shape-rendering="crispEdges" class="svelte-fbod5u"><path d="M0 3h2v3H0zM2 2h1v5H2zM3 1h1v7H3zM4 0h1v9H4z"></path><!></svg></span></button>`);function _o(e,t){Ye(t,!0);var n=go(),r=F(n),i=F(r),a=L(F(i)),o=e=>{G(e,mo())},s=e=>{G(e,ho())};q(a,e=>{fo.on?e(o):e(s,-1)}),A(i),A(r),A(n),R(()=>Y(n,`aria-pressed`,fo.on)),U(`click`,n,e=>{po(),t.onclicked?.(e)}),G(e,n),Xe()}Ci([`click`]);var vo=W(`<img class="badge svelte-1d9b4wy" alt="Emblemet Det gyldne netværk"/>`),yo=W(`<div><img class="back svelte-1d9b4wy" alt=""/> <div class="dusk svelte-1d9b4wy"></div> <h1 class="svelte-1d9b4wy">Tak, fordi du spillede</h1> <div class="text svelte-1d9b4wy"><p class="svelte-1d9b4wy">Det var prototypen: én ø, Kevins opgaver og en dag på kontoret.</p> <p class="svelte-1d9b4wy">Seks øer mere er på vej. Hver har sin egen måde at se på AI.</p></div> <!> <button class="go big-button svelte-1d9b4wy">Tilbage til kortet</button> <p class="version svelte-1d9b4wy"></p> <!></div>`);function bo(e,t){Ye(t,!0);let n=Na(t,`enter`,3,0),r=Na(t,`badge`,3,!1),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=j(()=>Number.isInteger(t.scale*devicePixelRatio)),o=N(!1),s;function c(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if(e.key===`Escape`)return t.onmap();(e.key===`Tab`||e.key===`Enter`||e.key===` `||e.key.startsWith(`Arrow`))&&P(o,!0)}Pa(()=>{X.setBed(`rolig`,2),s.focus({preventScroll:!0})});var l=yo();H(`keydown`,tn,c,!0),H(`pointerdown`,tn,()=>(X.wake(),P(o,!1)),!0),H(`pointerup`,tn,()=>X.wake(),!0);let u;var d=F(l),f=L(d,8),p=e=>{var t=vo();R(()=>Y(t,`src`,`./grafik/netvaerksoeen/emblem.png`)),G(e,t)};q(f,e=>{r()&&e(p)});var m=L(f,2);Aa(m,e=>s=e,()=>s);var h=L(m,2);h.textContent=`Prototype · v${`0.3.0`.split(`.`).slice(0,2).join(`.`)??``}`,_o(L(h,2),{}),A(l),R(()=>{u=xa(l,1,`ending svelte-1d9b4wy`,null,u,{keys:V(o),crisp:V(a)}),J(l,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),Y(d,`src`,`./grafik/kort/forside.png`)}),U(`click`,m,function(...e){t.onmap?.apply(this,e)}),ya(5,l,()=>Ia,()=>({duration:i?0:n()})),G(e,l),Xe()}Ci([`click`]);var xo=`# Minigame på Netværksøen: "Hvem er gået forkert?" Anden runde.
#
# Konceptets ekstra variation til Netværksøen (kilder/samlet-spilkoncept/koncept/08-oevelser.md): fem andre
# medarbejdere (pakke 016, brugeren 7. december 2026) og fem nye sætninger. Denne gang taler én ud fra
# inspirationsregimet (fordybelse og det enestående værk). Ingen af de fem er klædt, så svaret kan gættes på tøjet.
#
# De fem sætninger er konceptets egne (K). Konceptet siger, at Kevin forklarer, at det er evnen til at skabe aktivitet,
# forbindelser og nye muligheder, der giver storhed på øen. Hans replik, navnene, "Hvorfor?" og resten er udkast af
# Claude, holdt op mod grammatikkerne for projektregimet og inspirationsregimet, og ikke godkendt af forskerne.
# Filen er dannet af scripts/dan-forkert.py. Ret dér, og kør scriptet, så de to runder følges ad.
# Formatet er forklaret øverst i lounge.yaml.

scene: forkert-2
navn: Mødehjørnet
verden: netvaerksoeen
baggrund: grafik/netvaerksoeen/moedehjoerne.png
ud: lounge

personer:
  kevin:
    navn: Kevin
    farve: "#f08424"
  yasmin:
    navn: Yasmin
    farve: "#f08424"
  henning:
    navn: Henning
    farve: "#f08424"
  kofi:
    navn: Kofi
    farve: "#f08424"
  mai:
    navn: Mai
    farve: "#f08424"
  zara:
    navn: Zara
    farve: "#f08424"

ankomst:
  - kevin: Fem nye ansigter, samme opgave! Hør dem alle fem, så spørger jeg dig, hvem der ikke passer ind herinde.
    stilling: peger

når:
  # Når den sidste af de fem er hørt, spørger Kevin selv (brugeren 7. december 2026).
  hørt-yasmin+hørt-henning+hørt-kofi+hørt-mai+hørt-zara:
    - kevin: Så har du hørt dem alle fem!
      stilling: jubler
    - kevin: Hvem af dem er gået ind i den forkerte verden?
      stilling: peger
    - vælg:
        - på: yasmin
          igen: true
          gør:
            - du: Jeg tror, det er Yasmin.
            - kevin: Yasmin? Hun vil have flere kolleger med. Det bliver man aldrig for god til!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: henning
          gør:
            - du: Jeg tror, det er Henning.
            - kevin: Præcis! Tre uger alene med ét værk. Herinde bliver man stor af at få andre med og sætte noget i gang.
              stilling: jubler
            - fest: Du fandt den, der var gået forkert. Igen!
            - henning: Så er det vist Geniernes Dal, jeg leder efter.
            - kevin: Den anden færge! Og kom tilbage og vis os det. Jeg kender tolv, der skal se det.
              stilling: peger
            - tanke: Tre uger alene med ét værk. Det er der en hel dal, der ville klappe ad.
            - til: lounge
              med: fandt-den-anden
        - på: kofi
          igen: true
          gør:
            - du: Jeg tror, det er Kofi.
            - kevin: Kofi? Han har lige bundet to afdelinger sammen. Det er en ny snor på tavlen!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: mai
          igen: true
          gør:
            - du: Jeg tror, det er Mai.
            - kevin: Mai? En workshop, hvor ingen ved, hvad der kommer ud af det. Jeg kommer!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: zara
          igen: true
          gør:
            - du: Jeg tror, det er Zara.
            - kevin: Zara? Tre nye partnere fra ét hackathon. Sådan skal det gøres!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - tekst: Jeg vil lige høre dem igen.
          gør:
            - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.

ting:
  doer:
    navn: Dør
    felt: [864, 108, 76, 96]
    valg:
      - tekst: Se på
        gør:
          - tanke: Et lille skilt med en båd. Færgen til de andre øer går lige udenfor.

  kevin:
    navn: Kevin
    felt: [54, 232, 84, 196]
    valg:
      # Man kan gætte, når man vil, også før alle fem er hørt (brugeren 7. december 2026).
      - tekst: Jeg ved, hvem det er.
        gør:
          - du: Jeg ved, hvem det er.
          - kevin: Hvem af dem er gået ind i den forkerte verden?
            stilling: peger
          - vælg:
              - på: yasmin
                igen: true
                gør:
                  - du: Jeg tror, det er Yasmin.
                  - kevin: Yasmin? Hun vil have flere kolleger med. Det bliver man aldrig for god til!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: henning
                gør:
                  - du: Jeg tror, det er Henning.
                  - kevin: Præcis! Tre uger alene med ét værk. Herinde bliver man stor af at få andre med og sætte noget i gang.
                    stilling: jubler
                  - fest: Du fandt den, der var gået forkert. Igen!
                  - henning: Så er det vist Geniernes Dal, jeg leder efter.
                  - kevin: Den anden færge! Og kom tilbage og vis os det. Jeg kender tolv, der skal se det.
                    stilling: peger
                  - tanke: Tre uger alene med ét værk. Det er der en hel dal, der ville klappe ad.
                  - til: lounge
                    med: fandt-den-anden
              - på: kofi
                igen: true
                gør:
                  - du: Jeg tror, det er Kofi.
                  - kevin: Kofi? Han har lige bundet to afdelinger sammen. Det er en ny snor på tavlen!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: mai
                igen: true
                gør:
                  - du: Jeg tror, det er Mai.
                  - kevin: Mai? En workshop, hvor ingen ved, hvad der kommer ud af det. Jeg kommer!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: zara
                igen: true
                gør:
                  - du: Jeg tror, det er Zara.
                  - kevin: Zara? Tre nye partnere fra ét hackathon. Sådan skal det gøres!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - tekst: Jeg vil lige høre dem igen.
                gør:
                  - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.
      - tekst: Hvad var det, jeg skulle?
        gør:
          - du: Hvad var det, jeg skulle?
          - kevin: Snak med alle fem. Så spørger jeg dig, hvem af dem der er gået ind i den forkerte verden.
            stilling: taler
      - tekst: Hvad passer ind herinde?
        gør:
          - du: Hvad passer ind herinde?
          - kevin: Alt, der sætter noget i gang og får flere med! Lyt efter, hvem der vil dét.
            stilling: jubler

  yasmin:
    navn: Yasmin
    felt: [224, 226, 76, 194]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - yasmin: Vi skal have flere kolleger med i vores AI-initiativer. # (K)
          - giver: hørt-yasmin
      - tekst: Hvorfor?
        kræver: hørt-yasmin
        gør:
          - du: Hvorfor?
          - yasmin: En kollega, der ikke er med, er en idé, vi ikke har hørt endnu.

  henning:
    navn: Henning
    felt: [366, 251, 76, 179]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - henning: Jeg har fordybet mig i tre uger for at skabe et enestående AI-kunstværk. # (K) Den, der er gået forkert.
          - giver: hørt-henning
      - tekst: Hvorfor?
        kræver: hørt-henning
        gør:
          - du: Hvorfor?
          - henning: Det lignede ikke noget, jeg havde set før. Jeg kunne ikke lade være.

  kofi:
    navn: Kofi
    felt: [502, 212, 76, 206]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - kofi: Jeg har lige etableret et nyt tværgående AI-netværk. # (K)
          - giver: hørt-kofi
      - tekst: Hvorfor?
        kræver: hørt-kofi
        gør:
          - du: Hvorfor?
          - kofi: Salg taler aldrig med lageret. Nu har de en fælles tråd og et møde på tirsdag.

  mai:
    navn: Mai
    felt: [640, 249, 76, 179]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - mai: Lad os arrangere en workshop og se, hvilke nye samarbejder der opstår. # (K)
          - giver: hørt-mai
      - tekst: Hvorfor?
        kræver: hørt-mai
        gør:
          - du: Hvorfor?
          - mai: Man ved det ikke, før folk står i samme lokale. Jeg tager kaffe med.

  zara:
    navn: Zara
    felt: [774, 223, 76, 197]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - zara: Jeg har fået tre nye samarbejdspartnere gennem vores hackathon. # (K)
          - giver: hørt-zara
      - tekst: Hvorfor?
        kræver: hørt-zara
        gør:
          - du: Hvorfor?
          - zara: Vi blev ikke færdige med noget. Men vi mødes igen i næste uge, alle fire.
`,So=`# Minigame på Netværksøen: "Hvem er gået forkert?" Første runde.
#
# Konceptets øvelse 1 (kilder/samlet-spilkoncept/koncept/08-oevelser.md) og forskernes skitse til projektregimet:
# fem medarbejdere siger hver en sætning om AI. Fire taler ud fra projektregimet, og én ud fra et andet regime
# (her det domestiske: tradition og "vi plejer"). Spilleren taler med alle fem og peger på den, der ikke passer.
# Den, der er gået forkert, er ikke en dårlig person: begrundelsen står bare i den forkerte verden.
#
# Spillet vises på sin egen skærm (referatet fra udviklingsmødet, brugerens ja 7. december 2026). Man kommer hertil
# fra Kevin i loungen. Når alle fem er hørt, spørger Kevin, hvem det er, og spilleren peger på en af dem i rummet
# (brugeren 7. december 2026). Peger man forkert, siger Kevin, hvorfor den person hører hjemme på øen, og spørger igen.
# Peger man rigtigt, bliver det fejret, og man er tilbage i loungen. Ingen point og intet tab.
#
# Filen er dannet af scripts/dan-forkert.py. Ret dér, og kør scriptet, så de to runder følges ad.
#
# De fem sætninger er konceptets egne (K), og Kevins svar på det rigtige valg er konceptets (K). Navnene, "Hvorfor?",
# Kevins svar på de forkerte valg og resten er udkast af Claude, holdt op mod grammatikkerne for projektregimet og
# det domestiske regime, og ikke godkendt af forskerne.
# Formatet er forklaret øverst i lounge.yaml.

scene: forkert
navn: Mødehjørnet
verden: netvaerksoeen
baggrund: grafik/netvaerksoeen/moedehjoerne.png
ud: lounge

personer:
  kevin:
    navn: Kevin
    farve: "#f08424"
  solvej:
    navn: Solvej
    farve: "#f08424"
  malthe:
    navn: Malthe
    farve: "#f08424"
  inger:
    navn: Inger
    farve: "#f08424"
  oskar:
    navn: Oskar
    farve: "#f08424"
  amira:
    navn: Amira
    farve: "#f08424"

ankomst:
  - kevin: Her er de! Én af de fem er gået ind i den forkerte verden. # (efter forskernes skitse)
    stilling: peger
  - kevin: Snak med dem alle fem, og hør, hvad de synes er vigtigt. Bagefter spørger jeg dig, hvem det er!
    stilling: taler

når:
  # Når den sidste af de fem er hørt, spørger Kevin selv (brugeren 7. december 2026).
  hørt-solvej+hørt-malthe+hørt-inger+hørt-oskar+hørt-amira:
    - kevin: Så har du hørt dem alle fem!
      stilling: jubler
    - kevin: Hvem af dem er gået ind i den forkerte verden?
      stilling: peger
    - vælg:
        - på: solvej
          igen: true
          gør:
            - du: Jeg tror, det er Solvej.
            - kevin: Solvej? Hun vil have flere med. Det er lige dét, vi ser op til herinde!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: malthe
          igen: true
          gør:
            - du: Jeg tror, det er Malthe.
            - kevin: Malthe? Han griber alt, hvad der kommer forbi. Han kunne være min bror!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: inger
          igen: true
          gør:
            - du: Jeg tror, det er Inger.
            - kevin: Inger? Hun kender nogen, der kender nogen. Sådan begynder alt herinde!
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - på: oskar
          gør:
            - du: Jeg tror, det er Oskar.
            - kevin: Præcis! Vi skal videre og skabe nye muligheder. Ikke bare holde fast i, hvordan vi plejer at gøre! # (K)
              stilling: jubler
            - fest: Du fandt den, der var gået forkert!
            - oskar: Nå. Så er det nok herregården, jeg skulle have været på.
            - kevin: Færgen går lige uden for døren. De bliver glade for at se dig!
              stilling: peger
            - tanke: Han sagde ikke noget forkert. Han sagde det bare på den forkerte ø.
            - til: lounge
              med: fandt-den-forkerte
        - på: amira
          igen: true
          gør:
            - du: Jeg tror, det er Amira.
            - kevin: Amira? Hun sætter nyt i gang. Det er dét, hele øen lever af! Hende skal du holde dig til.
              stilling: taler
            - kevin: Prøv igen! Hvem er det så?
              stilling: peger
        - tekst: Jeg vil lige høre dem igen.
          gør:
            - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.

ting:
  doer:
    navn: Dør
    felt: [864, 108, 76, 96]
    valg:
      - tekst: Se på
        gør:
          - tanke: Et lille skilt med en båd. Færgen til de andre øer går lige udenfor.

  kevin:
    navn: Kevin
    felt: [54, 232, 84, 196]
    valg:
      # Man kan gætte, når man vil, også før alle fem er hørt (brugeren 7. december 2026).
      - tekst: Jeg ved, hvem det er.
        gør:
          - du: Jeg ved, hvem det er.
          - kevin: Hvem af dem er gået ind i den forkerte verden?
            stilling: peger
          - vælg:
              - på: solvej
                igen: true
                gør:
                  - du: Jeg tror, det er Solvej.
                  - kevin: Solvej? Hun vil have flere med. Det er lige dét, vi ser op til herinde!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: malthe
                igen: true
                gør:
                  - du: Jeg tror, det er Malthe.
                  - kevin: Malthe? Han griber alt, hvad der kommer forbi. Han kunne være min bror!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: inger
                igen: true
                gør:
                  - du: Jeg tror, det er Inger.
                  - kevin: Inger? Hun kender nogen, der kender nogen. Sådan begynder alt herinde!
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - på: oskar
                gør:
                  - du: Jeg tror, det er Oskar.
                  - kevin: Præcis! Vi skal videre og skabe nye muligheder. Ikke bare holde fast i, hvordan vi plejer at gøre! # (K)
                    stilling: jubler
                  - fest: Du fandt den, der var gået forkert!
                  - oskar: Nå. Så er det nok herregården, jeg skulle have været på.
                  - kevin: Færgen går lige uden for døren. De bliver glade for at se dig!
                    stilling: peger
                  - tanke: Han sagde ikke noget forkert. Han sagde det bare på den forkerte ø.
                  - til: lounge
                    med: fandt-den-forkerte
              - på: amira
                igen: true
                gør:
                  - du: Jeg tror, det er Amira.
                  - kevin: Amira? Hun sætter nyt i gang. Det er dét, hele øen lever af! Hende skal du holde dig til.
                    stilling: taler
                  - kevin: Prøv igen! Hvem er det så?
                    stilling: peger
              - tekst: Jeg vil lige høre dem igen.
                gør:
                  - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.
      - tekst: Hvad var det, jeg skulle?
        gør:
          - du: Hvad var det, jeg skulle?
          - kevin: Snak med alle fem. Så spørger jeg dig, hvem af dem der er gået ind i den forkerte verden.
            stilling: taler
      - tekst: Hvad passer ind herinde?
        gør:
          - du: Hvad passer ind herinde?
          - kevin: Alt, der sætter noget i gang og får flere med! Lyt efter, hvem der vil dét.
            stilling: jubler

  solvej:
    navn: Solvej
    felt: [224, 228, 76, 192]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - solvej: Vi skal engagere flere mennesker i AI-projekter. # (K)
          - giver: hørt-solvej
      - tekst: Hvorfor?
        kræver: hørt-solvej
        gør:
          - du: Hvorfor?
          - solvej: Et projekt med to er en aftale. Med tyve er det en bevægelse. Jeg har allerede spurgt kantinen.

  malthe:
    navn: Malthe
    felt: [366, 262, 76, 168]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - malthe: Vi skal gribe de nye muligheder. # (K)
          - giver: hørt-malthe
      - tekst: Hvorfor?
        kræver: hørt-malthe
        gør:
          - du: Hvorfor?
          - malthe: De ligger der jo! Der kom et nyt værktøj i går. Jeg har allerede prøvet det sammen med to fra lageret.

  inger:
    navn: Inger
    felt: [502, 246, 76, 172]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - inger: Vi skal udvide vores netværk. # (K)
          - giver: hørt-inger
      - tekst: Hvorfor?
        kræver: hørt-inger
        gør:
          - du: Hvorfor?
          - inger: Man ved aldrig, hvem der kender nogen. Min tandlæge kender en, der holder hackathon.

  oskar:
    navn: Oskar
    felt: [640, 226, 76, 202]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - oskar: Vi skal værne om virksomhedens traditioner. # (K) Den, der er gået forkert.
          - giver: hørt-oskar
      - tekst: Hvorfor?
        kræver: hørt-oskar
        gør:
          - du: Hvorfor?
          - oskar: Vi har gjort tingene på samme måde i fyrre år, og det har folk tillid til. Det laver man ikke om på for sjov.

  amira:
    navn: Amira
    felt: [774, 252, 76, 168]
    valg:
      - tekst: Hvad er vigtigt, når man anvender AI?
        gør:
          - du: Hvad er vigtigt, når man anvender AI?
          - amira: Vi skal sætte nye initiativer i gang. # (K)
          - giver: hørt-amira
      - tekst: Hvorfor?
        kræver: hørt-amira
        gør:
          - du: Hvorfor?
          - amira: Tre i denne uge. Det ene er allerede blevet til to.
`,Co=`# Netværksloungen: spillerens ankomst til Netværksøen (projektregimet).
#
# Sådan læses filen:
#   ankomst   det, der sker, når man kommer ind
#   når       det, der sker lige efter, at spilleren første gang har fået noget bestemt
#   ting      alt, man kan pege på, også personerne. "felt" er x, y, bredde og højde i spillets pixels (960 × 540)
#   valg      de få muligheder ved en ting
#   kræver    valget vises først, når spilleren har fået dette (se "giver")
#   hørt      valget er noget, man har hørt hos en anden person i rummet (fx "hørt: bettina"). Så står et lille
#             billede af den person efter valget i stedet for en tekst
#   fordi     grunden til et valg, man har gjort sig fortjent til et andet sted, fx "set i kalenderen" eller
#             "hørt af Jamal". Den står efter valget i parentes og i tankens blå. Højst 20 tegn. Udelades,
#             når valget bare følger af det, personen selv lige har sagt
#   indtil    valget forsvinder, når spilleren har fået dette
#   farvel    det, spilleren siger for at forlade en samtale med en person. Uden det bruges et fælles svar.
#             En samtale føres nederst i billedet og bliver ved, til spilleren forlader den
#   gør       det, der sker: "tanke" er spillerens egen tanke, "du" er spillerens replik (står den ordret
#             på valget, vises den ikke en gang til, og det går lige til svaret),
#             et navn (fx "kevin") er en persons replik, "giver" giver spilleren noget,
#             "vælg" lader spilleren svare, "slut" slutter scenen, og "til" går til en anden scene (et minigame)
#   ansigt    spillerens udtryk ved en tanke eller en replik: tør, taler, overrasket eller glad
#   ud        hvor knappen i hjørnet fører hen: kortet eller en anden scene
#   efter     vejene ud på det sidste skærmbillede
#   sted      billedet står et andet sted i rummet (stederne er tegnet ind i src/scenes/lounge.ts)
#   gå        personerne går til et andet sted i rummet, og billedet glider med
#
# Replikker mærket (K) er konceptets egne. Replikker mærket (G) er godkendt af brugeren i prøvedialogen
# i FORSLAG.md. Replikker mærket (V) er velkomsten fra prøven i runde 12: Mortens indhold i Kevins tone,
# valgt af brugeren 7. december 2026 og lagt sammen to og to samme dag, fordi den var for lang at klikke igennem.
# Resten er udkast af Claude og ikke godkendt af forskerne.
#
# Loungen er øens hub (referatet fra udviklingsmødet): man går på opdagelse i det, projektregimet går op i, og
# Kevin giver opgaver, der foregår på deres egen skærm (minigames). Loungens egen opgave (før Bettina og Jamal
# sammen) er taget ud efter brugerens besked 7. december 2026. Den ligger i git, hvis den skal bruges til den store prøve.
# Valg mærket "fremmed" er træk fra et andet regime. Øen svarer på dem med sin egen logik og dømmer dem ikke.
#
# Kevins fire opgaver, i den rækkefølge han giver dem (konceptets øvelser i koncept/08-oevelser.md):
#   1. "Hvem er gået forkert?" (øvelse 1), første runde, i mødehjørnet (forkert.yaml)
#   2. "Færdiggør Kevins sætning" (øvelse 4), her i loungen, midt i samtalen med ham
#   3. "Hvem er størst?" (øvelse 2), i mødehjørnet (stoerst.yaml)
#   4. "Hvem er gået forkert?", anden runde, konceptets sværere variation (forkert-2.yaml)
# De tre filer til mødehjørnet er dannet af scripts/dan-forkert.py.
# Når alle fire er løst, får spilleren øens emblem og sendes tilbage til kortet. Konceptet har tre-fire øvelser og en
# stor prøve før emblemet; den store prøve er ikke bygget. Kommer man tilbage, har de fire noget nyt at sige.
# "opgave: true" sætter en gylden boble over personens hoved og et udråbstegn foran valget.

scene: lounge
navn: Netværksloungen
verden: netvaerksoeen
ud: kort
baggrund: grafik/netvaerksoeen/lounge.png

personer:
  kevin:
    navn: Kevin
    farve: "#f08424"
  bettina:
    navn: Bettina
    farve: "#f08424"
  jamal:
    navn: Jamal
    farve: "#f08424"
  nikolaj:
    navn: Nikolaj
    farve: "#f08424"

ankomst:
  # Man møder Kevin ved indgangen, hvor de tre andre ikke kan ses.
  - sted: indgang
  - kevin: Fedt, du er her! Lad os lige connecte. Jeg har allerede inviteret dig til tre hackathons, to workshops og et spændende AI-netværk. # (K)
    stilling: taler
  - kevin: Hvad har du selv gang i? # (K)
  - vælg:
      - tekst: Ikke noget, faktisk.
        gør:
          - du: Ikke noget, faktisk. # (G)
          - kevin: Perfekt! Så har du plads til det hele. # (G)
            stilling: jubler
      - tekst: Jeg har tolv års erfaring. # fremmed: anciennitet
        gør:
          - du: Jeg har tolv års erfaring. # (G)
          - kevin: Fedt! Og hvad har du gang i lige nu? # (G)
            stilling: taler
          - tanke: Tolv år. Han nikkede og spurgte til i dag.
      - tekst: Jeg er lige kommet.
        gør:
          - du: Jeg er lige kommet. # (G)
          - kevin: Så er du lige til tiden! Her er alle nye i noget.
            stilling: taler
  # Velkomsten sætter scenen: hvad der har værdi her, og en invitation til at gå på opdagelse.
  - kevin: Velkommen til projektregimet. Herinde hedder det bare Netværksøen! Her bliver AI til noget, når to mennesker mødes og sætter noget i gang. # (V) Det højere princip
    stilling: jubler
  - kevin: Du behøver ikke være ekspert eller selv have idéen. Du skal bare ville være med og få en anden med. Det er dét, vi ser op til herinde. # (V) Human Dignity og Storhed
    stilling: taler
  - kevin: Selv fik jeg to nye AI-netværk op at stå i morges. Inden morgenmaden! Men stå ikke her og hør på mig. # (V)
    stilling: jubler
  - kevin: Kig på tingene, og snak med folk. Så ser du selv, hvad vi går op i. Kom, du skal møde tre mennesker. # (V) og (G)
    stilling: peger
  - gå: lounge
  - kevin: Det er Bettina. Hun har bygget noget. Det er Jamal. Han mangler noget. Og det er Nikolaj. Han er på vej videre. # (G)
    stilling: peger
  - nikolaj: Dér er du jo. Vi to skal snakke. Jeg skal lige videre. # (G) den sidste sætning
    stilling: hilser
  - tanke: Han har stadig jakken på. Jeg tror ikke, han har haft den af i år. # (G)
  # Kevin siger selv, at han har en opgave: brugeren kunne ikke finde minigamet 7. december. Udkast.
  - kevin: Se dig omkring, og snak med dem! Og kom til mig, når du vil have en opgave. Jeg har fire til dig!
    stilling: jubler

når:
  # Spilleren kommer tilbage fra første runde af "Hvem er gået forkert?".
  fandt-den-forkerte:
    - kevin: Dér kan man bare se! Du har fået vores måde at tænke på ind under huden. # (efter forskernes skitse)
      stilling: jubler
    - kevin: Det var den første af fire. Kom igen, når du vil have den næste!
      stilling: taler
  # Spilleren kommer tilbage fra "Hvem er størst?". Udkast.
  gav-pokalen:
    - kevin: Pokalen står allerede i fællesrummet. Tre har lånt den!
      stilling: jubler
    - kevin: Tre af fire! Nu mangler du kun den sidste. Kom, når du er klar til den!
      stilling: taler
  # Den sidste opgave er løst: det var dem, der er bygget. Spilleren får emblemet og sendes tilbage til kortet.
  # Afskedsreplikken, emblemet og titlen er konceptets (koncept/07-4-projekt.md, "Belønning" og "Afskedsreplik").
  fandt-den-anden:
    - kevin: Fire opgaver, fire løst! Du har klaret dem alle. Så har jeg noget til dig.
      stilling: jubler
    - giver: emblem
    - emblem: Det gyldne netværk. Du er nu Innovation Ambassador! # (K) emblem og titel
    - kevin: Du har virkelig forstået det! Jeg har allerede anbefalet dig til mit netværk, og vi skal helt sikkert lave noget sammen igen. # (K)
      stilling: jubler
    - kevin: Skal vi ikke lige booke et opfølgende møde? # (K)
      stilling: taler
    - tanke: Jeg når ikke at svare. Mødet står allerede i min kalender.
    - til: kort
      med: emblem-netvaerk

ting:
  vindue:
    navn: Vindue
    felt: [48, 60, 236, 208]
    valg:
      - tekst: Se ud
        gør:
          - tanke: Små øer med broer imellem. Der er flere broer end øer.
      - tekst: Spørg Kevin
        gør:
          - kevin: Den bro derude er fra i tirsdags. Hvem skal vi gå over den med?
            stilling: peger

  navneskilt:
    navn: Navneskilt
    felt: [296, 196, 70, 48]
    valg:
      - tekst: Se på
        gør:
          - tanke: Der hænger et navneskilt på reolen. Det er fra en konference i Herning.
      - tekst: Spørg Kevin
        gør:
          - kevin: Herning, 2024. Jeg kom for at høre et oplæg og gik derfra med ni nye kontakter. # (G, delt i to trin)
            stilling: taler
          - kevin: Og en invitation til Aalborg!
            stilling: jubler

  # Reolen: "Test" (det afgørende er ikke, om det bliver færdigt) og "Investeringsformlen" (man accepterer,
  # at eksperimenter ikke fører til noget).
  reol:
    navn: Reol
    felt: [276, 246, 94, 128]
    valg:
      - tekst: Se på
        gør:
          - tanke: Papmodeller på alle hylder. Ingen af dem er færdige. Tusserne står klar ved siden af.
      - tekst: Spørg Kevin
        gør:
          - kevin: Prototyperne! De fleste blev aldrig til noget.
            stilling: peger
          - kevin: Men buen dér blev til en workshop. Og workshoppen blev til tre nye projekter!
            stilling: jubler

  # Plakaten med hatte: "Typiske ord" (vi skal have ja-hatten på).
  hatteplakat:
    navn: Plakat
    felt: [284, 90, 78, 64]
    valg:
      - tekst: Se på
        gør:
          - tanke: Seks hatte i seks farver. Det er ja-hatte alle sammen.
      - tekst: Spørg Kevin
        gør:
          - kevin: Ja-hatten! Vi har den i seks farver. Hvilken en er din?
            stilling: peger

  # Tapemærket: "Den naturlige orden" (projekter er midlertidige, og man bevæger sig videre).
  tapemaerke:
    navn: Tapemærke
    felt: [294, 378, 98, 44]
    valg:
      - tekst: Se på
        gør:
          - tanke: Gul tape i en firkant. Her stod en gruppe i går. I dag står den et andet sted.
      - tekst: Spørg Kevin
        gør:
          - kevin: Gruppe gul! De er rykket videre. Firkanten er ledig, hvis du har en idé.
            stilling: peger

  baerbar:
    navn: Bærbar
    felt: [20, 328, 88, 80]
    valg:
      - tekst: Se på
        gør:
          - tanke: Elleve faner. Ni af dem er AI-værktøjer, og ingen har lukket en eneste.
      - tekst: Spørg Kevin
        gør:
          - kevin: Den står altid åben! Hvad vil du prøve først?
            stilling: peger
      - tekst: Er den godkendt af it? # fremmed: regler og afklaring først
        gør:
          - du: Er den godkendt af it?
          - kevin: Det finder vi ud af undervejs! # (G, fra stemmearket)
            stilling: jubler
          - tanke: Han skriver spørgsmålet på en seddel og hænger den på tavlen.

  tavle:
    navn: Tavle
    felt: [360, 92, 304, 124]
    valg:
      - tekst: Se på
        gør:
          - tanke: Sedler med snore imellem. De sedler, der har en snor til en dato, hænger øverst.
          - giver: set-tavlen
      - tekst: Spørg Kevin
        gør:
          - kevin: Idévæggen! En seddel uden snor er bare en seddel.
            stilling: peger
          - kevin: Og en snor skal ende i en dato. Hvem vil du binde sammen?
            stilling: taler

  kalender:
    navn: Kalender
    felt: [676, 92, 92, 112]
    valg:
      - tekst: Se på
        gør:
          - tanke: Ikke én ledig tid. Selv frokosten er et møde.
          - giver: set-kalender
      - tekst: Spørg Kevin
        gør:
          - kevin: Jeg elsker en kalender, der er fuld af muligheder! # (K)
            stilling: peger

  # Plakaterne ved disken: "Den naturlige orden" (nye initiativer opstår, når mennesker og muligheder forbindes)
  # og "Typiske ord" (vi skal gribe mulighederne). Mange pærer, ikke én: det er grænsen til inspirationsregimet.
  plakater:
    navn: Plakater
    felt: [766, 76, 180, 72]
    valg:
      - tekst: Se på
        gør:
          - tanke: Otte pærer med streger imellem. Ingen af dem lyser mere end de andre.
      - tekst: Spørg Kevin
        gør:
          - kevin: Den til venstre er vores idéer. Den til højre er os, der griber dem!
            stilling: peger
          - kevin: Hvilken pære vil du koble dig på?
            stilling: taler

  kaffemaskine:
    navn: Kaffemaskine
    felt: [796, 152, 140, 80]
    valg:
      - tekst: Se på
        gør:
          - tanke: Den er slidt blank omkring knapperne. Her bliver der talt mere, end der bliver drukket.
      - tekst: Spørg Kevin
        gør:
          - kevin: Den her kaffemaskine har faktisk været omdrejningspunkt for 14 strategiske partnerskaber. # (K, delt i to trin)
            stilling: peger
          - kevin: Alene i denne uge!
            stilling: jubler
      - tekst: Tag en kop
        gør:
          - tanke: Jeg når ikke at trykke på knappen, før Jamal spørger, hvad jeg laver på torsdag.
            ansigt: overrasket

  kevin:
    navn: Kevin
    felt: [428, 226, 96, 200]
    valg:
      # Minigamet på sin egen skærm (referatet 7. december). Kevins oplæg er forskernes skitse, delt i to trin.
      - tekst: Har du en opgave til mig?
        opgave: true
        indtil: fandt-den-forkerte
        gør:
          - du: Har du en opgave til mig?
          - kevin: Altid! Jeg har samlet fem medarbejdere til en snak om, hvad der er vigtigt, når vi arbejder med AI. # (efter forskernes skitse)
            stilling: jubler
          - kevin: Men jeg har på fornemmelsen, at en af dem er gået ind i den forkerte verden! Kom med. # (efter forskernes skitse)
            stilling: peger
          - til: forkert
      # Konceptets øvelse 4, "Færdiggør Den Stores sætning": begyndelsen, de fire slutninger og Kevins svar på den
      # rigtige er konceptets (K). Hans svar på de tre andre er udkast: øens eget svar, ingen dom.
      - tekst: Har du en opgave mere?
        opgave: true
        kræver: fandt-den-forkerte
        indtil: gjorde-sætningen-færdig
        gør:
          - du: Har du en opgave mere?
          - kevin: Altid! Jeg skriver et opslag til LinkedIn om vores nye AI-værktøj. Hjælp mig med slutningen!
            stilling: jubler
          - kevin: »Det fantastiske ved vores nye AI-værktøj er først og fremmest, at det …« # (K)
            stilling: taler
          - vælg:
              - tekst: … kan skabe et stort økonomisk afkast. # (K) fremmed: markedet
                igen: true
                gør:
                  - du: … kan skabe et stort økonomisk afkast.
                  - kevin: Afkast? Måske! Men herinde ved ingen, hvad det bliver til. Det er dét, der er sjovt!
                    stilling: taler
                  - kevin: Prøv igen! »Det fantastiske er først og fremmest, at det …«
                    stilling: peger
              - tekst: … åbner nye muligheder for samarbejder og spændende projekter. # (K)
                gør:
                  - du: … åbner nye muligheder for samarbejder og spændende projekter.
                  - kevin: Præcis! Du har virkelig ja-hatten på! # (K)
                    stilling: jubler
                  - fest: Kevins sætning er færdig!
                  - tanke: Han slog det op, før jeg var færdig med at sige det.
                  - giver: gjorde-sætningen-færdig
                  - kevin: Elleve har allerede skrevet, at de vil være med! To af fire. Kom igen, jeg har en pokal, der skal deles ud.
                    stilling: jubler
              - tekst: … sikrer, at vores arbejde bliver mere ensartet. # (K) fremmed: industrien
                igen: true
                gør:
                  - du: … sikrer, at vores arbejde bliver mere ensartet.
                  - kevin: Ensartet? Det lyder trygt! Men jeg vil skrive det, der får folk til at melde sig.
                    stilling: taler
                  - kevin: Prøv igen! »Det fantastiske er først og fremmest, at det …«
                    stilling: peger
              - tekst: … hjælper os med at bevare vores eksisterende arbejdsformer. # (K) fremmed: det domestiske
                igen: true
                gør:
                  - du: … hjælper os med at bevare vores eksisterende arbejdsformer.
                  - kevin: Bevare? Jeg har ikke haft den samme arbejdsform to dage i træk siden 2019!
                    stilling: taler
                  - kevin: Prøv igen! »Det fantastiske er først og fremmest, at det …«
                    stilling: peger
      # Konceptets øvelse 2, "Hvem er størst?", på sin egen skærm (stoerst.yaml).
      - tekst: Hvad var det med en pokal?
        opgave: true
        kræver: gjorde-sætningen-færdig
        indtil: gav-pokalen
        gør:
          - du: Hvad var det med en pokal?
          - kevin: Øens pokal! Den skal deles ud i dag, og jeg kan ikke selv. Jeg synes, de er fantastiske alle sammen!
            stilling: jubler
          - kevin: Fem har lavet noget med AI. Find den, vi ser mest op til herinde. Kom med.
            stilling: peger
          - til: stoerst
      - tekst: Hvad er den sidste opgave?
        opgave: true
        kræver: gav-pokalen
        indtil: fandt-den-anden
        gør:
          - du: Hvad er den sidste opgave?
          - kevin: Jeg har fem nye i mødehjørnet. Og igen er der én, jeg ikke kan blive klog på. Kom med.
            stilling: peger
          - til: forkert-2
      - tekst: Hvad er det vigtigste ved AI?
        gør:
          - du: Hvad er det vigtigste ved AI? # (K)
          - kevin: Muligheder! Forbindelser! Nye projekter! # (K)
            stilling: jubler
          - kevin: Hvis du ikke har mindst tre nye AI-initiativer i støbeskeen, hvad laver du så egentlig? # (K)
            stilling: taler
      - tekst: Hvordan bliver jeg en succes?
        gør:
          - du: Hvordan bliver jeg en succes her? # (K)
          - kevin: Du skal være nysgerrig, omstillingsparat og god til at connecte. # (K)
            stilling: taler
          - kevin: Jeg startede selv dagen med at etablere to nye partnerskaber. Og det var inden morgenmaden! # (K)
            stilling: jubler
          - tanke: To netværk og to partnerskaber. Hvornår spiser han morgenmad?
      - tekst: Hvornår holder du fri?
        kræver: set-kalender
        fordi: set i kalenderen
        indtil: spurgt-om-fri
        gør:
          - du: Hvornår holder du fri? # (G)
          - kevin: Fri? Jeg havde en ledig time i marts. Jeg fyldte den med to workshops! # (G)
            stilling: jubler
          - giver: spurgt-om-fri
      # Når man kommer tilbage fra kortet med emblemet (udkast).
      - tekst: Hvad sker der nu?
        kræver: emblem
        fordi: med emblemet på
        gør:
          - du: Hvad sker der nu?
          - kevin: Nu? Nu kender du alle herinde! Det er dér, det begynder.
            stilling: jubler
          - kevin: De andre lokaler på øen åbner snart. Jeg har allerede inviteret dig til åbningen!
            stilling: taler

  bettina:
    navn: Bettina
    felt: [628, 238, 88, 160]
    valg:
      - tekst: Hvad sidder du med?
        gør:
          - du: Hvad sidder du med?
          # (G) Tingen er nævnt først efter brugerens bemærkning 7. december: "den" manglede noget at pege på.
          - bettina: En chatbot til lønkontoret. Den svarer på spørgsmål om feriepenge.
          - bettina: Jeg har ikke vist den til nogen. Den er ikke færdig. # (G)
          - giver: talt-med-bettina
      - tekst: Gør chatbotten færdig først. # fremmed: at gøre én ting helt færdig
        kræver: talt-med-bettina
        gør:
          - du: Gør chatbotten færdig først.
          - bettina: Det er også det, jeg siger.
          - kevin: Færdig? Hvem har du vist den til? # (G, fra stemmearket)
            stilling: taler
          - bettina: Ingen.
          - kevin: Så har den sin premiere til gode. Hvem skal se den først?
            stilling: taler
      - tekst: Hvordan går det med chatbotten?
        kræver: emblem
        fordi: med emblemet på
        gør:
          - du: Hvordan går det med chatbotten?
          - bettina: Jeg har vist den til én. Hun spurgte om noget, den ikke kunne svare på.
            stilling: viser
          - bettina: Nu er vi to om den.

  jamal:
    navn: Jamal
    felt: [750, 216, 76, 196]
    valg:
      - tekst: Hvad arrangerer du?
        gør:
          - du: Hvad arrangerer du?
          - jamal: Meetup på torsdag. "Vis mig din prompt." # (G, delt i to trin)
          - jamal: Jeg har lokalet, kaffen og 40 tilmeldte. Jeg mangler én, der vil vise noget. # (G)
            stilling: tvivler
          - giver: talt-med-jamal
      - tekst: Hvad får man for at vise noget? # fremmed: betaling for en ydelse
        kræver: talt-med-jamal
        gør:
          - du: Hvad får man for at vise noget?
          - jamal: Sidst fik oplægsholderen fire nye bekendte og en halv ostemad.
            stilling: taler
          - jamal: Den ene af dem har ham med i noget nyt nu.
      # Historien om det halve regneark: "Test" (det afgørende er ikke, om det bliver færdigt, men om det fører videre).
      - tekst: Skal det være færdigt?
        kræver: [talt-med-jamal, talt-med-bettina]
        hørt: bettina
        gør:
          - du: Skal det være færdigt, det man viser?
          - jamal: Færdigt? Sidst viste en mand et halvt regneark.
            stilling: taler
          - jamal: To satte sig med ham bagefter. Nu er de tre om det.
            stilling: taler
      - tekst: Kommer der nogen på torsdag?
        kræver: emblem
        fordi: med emblemet på
        gør:
          - du: Kommer der nogen på torsdag?
          - jamal: 41 nu. Jeg har skrevet dig på. En med et emblem kan man altid bruge!
            stilling: jubler

  nikolaj:
    navn: Nikolaj
    farvel: Jeg vil ikke holde på dig.
    felt: [848, 236, 68, 188]
    valg:
      - tekst: Har du to minutter?
        gør:
          - du: Har du to minutter?
          - nikolaj: Jeg har ét, og det er dit. Jeg skal til et kickoff og bagefter til et andet kickoff.
            stilling: hilser
          - tanke: Han giver hånd med den ene hånd og tjekker tiden med den anden.
      - tekst: Hvor hører du til? # fremmed: at høre til ét sted
        gør:
          - du: Hvor hører du egentlig til?
          - nikolaj: Til? Lige nu er jeg her. Om lidt er jeg i Vejle.
            stilling: peger
          - nikolaj: Tag med. Der er altid plads til én til.
            stilling: vinker
      - tekst: Står du i Kevins kalender?
        kræver: set-kalender
        fordi: set i kalenderen
        gør:
          - du: Står du også i Kevins kalender?
          - nikolaj: Tre gange i dag. To af dem samtidig.
      - tekst: Skal du stadig videre?
        kræver: emblem
        fordi: med emblemet på
        gør:
          - du: Skal du stadig videre?
          - nikolaj: Altid. Men nu ved jeg, hvem jeg skal ringe til, når jeg er fremme.
            stilling: vinker
`,wo=`# Minigame på Netværksøen: "Hvem er størst?"
#
# Konceptets øvelse 2 (kilder/samlet-spilkoncept/koncept/08-oevelser.md): værten giver spilleren en pokal, og spilleren
# finder den medarbejder, der fortjener den. Læringsmålet er storhed og lidenhed: den, der er stor i én verden, er det ikke
# nødvendigvis i en anden. De fem præstationer er konceptets egne (K), kortet ned: Netværks-Nina, Geniale Gustav,
# Profit-Pia, System-Søren og Fællesskabs-Freja. Her siges de af vores fem figurer, og ingen af dem står for det samme
# regime som i "Hvem er gået forkert?".
#
# Formen er den samme som i "Hvem er gået forkert?" (brugeren 7. december 2026): man hører alle fem, Kevin spørger,
# og man giver pokalen ved at pege på en af dem. Går den forkert, siger Kevin, hvad pokalen her bliver givet for, og
# spørger igen. Kevin roser alle fem præstationer: et andet regimes storhed får øens eget svar, ikke en dom.
#
# Kevins replikker, "Hvad kom der ud af det?" og resten er udkast af Claude, holdt op mod grammatikken for projektregimet
# (rækkerne Storhed, Storhedsrelationen og Test), og ikke godkendt af forskerne.
# Filen er dannet af scripts/dan-forkert.py. Ret dér, og kør scriptet.
# Formatet er forklaret øverst i lounge.yaml.

scene: stoerst
navn: Mødehjørnet
verden: netvaerksoeen
baggrund: grafik/netvaerksoeen/moedehjoerne.png
ud: lounge
peg: Giv pokalen til den, du mener
haand: grafik/netvaerksoeen/pokal-lille.png

personer:
  kevin:
    navn: Kevin
    farve: "#f08424"
  solvej:
    navn: Solvej
    farve: "#f08424"
  malthe:
    navn: Malthe
    farve: "#f08424"
  inger:
    navn: Inger
    farve: "#f08424"
  oskar:
    navn: Oskar
    farve: "#f08424"
  amira:
    navn: Amira
    farve: "#f08424"

ankomst:
  - kevin: Se her! Øens pokal. Den skal gå til den af de fem, vi ser mest op til herinde.
    stilling: jubler
  - kevin: Hør, hvad de har lavet med AI. Bagefter spørger jeg dig, hvem der skal have den!
    stilling: taler

når:
  # Når den sidste af de fem er hørt, spørger Kevin selv (brugeren 7. december 2026).
  hørt-solvej+hørt-malthe+hørt-inger+hørt-oskar+hørt-amira:
    - kevin: Så har du hørt dem alle fem!
      stilling: jubler
    - kevin: Hvem skal have pokalen?
      stilling: peger
    - vælg:
        - på: solvej
          gør:
            - du: Pokalen går til Solvej.
            - kevin: Præcis! Fire netværk og en masse kolleger i gang med noget nyt. Det er dét, vi ser op til herinde!
              stilling: jubler
            - fest: Pokalen er delt ud!
              billede: grafik/netvaerksoeen/pokal.png
            - solvej: Tak! Jeg stiller den i fællesrummet. Så kan de andre låne den til deres projekter.
            - kevin: Hørte du det? Hun har allerede givet den videre!
              stilling: jubler
            - tanke: De fire andre har også lavet noget stort. Bare ikke det, der er stort lige her.
            - til: lounge
              med: gav-pokalen
        - på: malthe
          igen: true
          gør:
            - du: Pokalen går til Malthe.
            - kevin: Malthe? Noget, ingen havde forestillet sig! Det vil jeg se.
              stilling: taler
            - kevin: Men han fulgte sin egen idé. Den her pokal går til en, der har fået andre med.
              stilling: taler
            - kevin: Prøv igen! Hvem skal have den?
              stilling: peger
        - på: inger
          igen: true
          gør:
            - du: Pokalen går til Inger.
            - kevin: Inger? Betalende kunder! Dem siger jeg aldrig nej til.
              stilling: taler
            - kevin: Men den her pokal tæller ikke kroner. Den tæller, hvem der er kommet i gang med noget nyt.
              stilling: taler
            - kevin: Prøv igen! Hvem skal have den?
              stilling: peger
        - på: oskar
          igen: true
          gør:
            - du: Pokalen går til Oskar.
            - kevin: Oskar? 60 procent færre fejl! Det er solidt.
              stilling: taler
            - kevin: Men herinde spørger vi ikke, om det kører. Vi spørger, hvad det sætter i gang.
              stilling: taler
            - kevin: Prøv igen! Hvem skal have den?
              stilling: peger
        - på: amira
          igen: true
          gør:
            - du: Pokalen går til Amira.
            - kevin: Amira? Adgang til alle! Det kan jeg kun klappe ad.
              stilling: taler
            - kevin: Og når de først er inde, hvem får dem så i gang sammen? Det er dén, pokalen går til.
              stilling: taler
            - kevin: Prøv igen! Hvem skal have den?
              stilling: peger
        - tekst: Jeg vil lige høre dem igen.
          gør:
            - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.

ting:
  doer:
    navn: Dør
    felt: [864, 108, 76, 96]
    valg:
      - tekst: Se på
        gør:
          - tanke: Et lille skilt med en båd. Færgen til de andre øer går lige udenfor.

  kevin:
    navn: Kevin
    felt: [54, 232, 84, 196]
    valg:
      # Man kan gætte, når man vil, også før alle fem er hørt (brugeren 7. december 2026).
      - tekst: Jeg ved, hvem der skal have den.
        gør:
          - du: Jeg ved, hvem der skal have den.
          - kevin: Hvem skal have pokalen?
            stilling: peger
          - vælg:
              - på: solvej
                gør:
                  - du: Pokalen går til Solvej.
                  - kevin: Præcis! Fire netværk og en masse kolleger i gang med noget nyt. Det er dét, vi ser op til herinde!
                    stilling: jubler
                  - fest: Pokalen er delt ud!
                    billede: grafik/netvaerksoeen/pokal.png
                  - solvej: Tak! Jeg stiller den i fællesrummet. Så kan de andre låne den til deres projekter.
                  - kevin: Hørte du det? Hun har allerede givet den videre!
                    stilling: jubler
                  - tanke: De fire andre har også lavet noget stort. Bare ikke det, der er stort lige her.
                  - til: lounge
                    med: gav-pokalen
              - på: malthe
                igen: true
                gør:
                  - du: Pokalen går til Malthe.
                  - kevin: Malthe? Noget, ingen havde forestillet sig! Det vil jeg se.
                    stilling: taler
                  - kevin: Men han fulgte sin egen idé. Den her pokal går til en, der har fået andre med.
                    stilling: taler
                  - kevin: Prøv igen! Hvem skal have den?
                    stilling: peger
              - på: inger
                igen: true
                gør:
                  - du: Pokalen går til Inger.
                  - kevin: Inger? Betalende kunder! Dem siger jeg aldrig nej til.
                    stilling: taler
                  - kevin: Men den her pokal tæller ikke kroner. Den tæller, hvem der er kommet i gang med noget nyt.
                    stilling: taler
                  - kevin: Prøv igen! Hvem skal have den?
                    stilling: peger
              - på: oskar
                igen: true
                gør:
                  - du: Pokalen går til Oskar.
                  - kevin: Oskar? 60 procent færre fejl! Det er solidt.
                    stilling: taler
                  - kevin: Men herinde spørger vi ikke, om det kører. Vi spørger, hvad det sætter i gang.
                    stilling: taler
                  - kevin: Prøv igen! Hvem skal have den?
                    stilling: peger
              - på: amira
                igen: true
                gør:
                  - du: Pokalen går til Amira.
                  - kevin: Amira? Adgang til alle! Det kan jeg kun klappe ad.
                    stilling: taler
                  - kevin: Og når de først er inde, hvem får dem så i gang sammen? Det er dén, pokalen går til.
                    stilling: taler
                  - kevin: Prøv igen! Hvem skal have den?
                    stilling: peger
              - tekst: Jeg vil lige høre dem igen.
                gør:
                  - tanke: Jeg tager lige en runde til. Kevin løber ingen steder.
      - tekst: Hvad var det, jeg skulle?
        gør:
          - du: Hvad var det, jeg skulle?
          - kevin: Hør, hvad de fem har lavet med AI. Så spørger jeg dig, hvem der skal have pokalen.
            stilling: taler
      - tekst: Hvem er stor herinde?
        gør:
          - du: Hvem er stor herinde?
          - kevin: Den, der åbner døre for andre! Lyt efter, hvem der har fået flest i gang.
            stilling: jubler

  solvej:
    navn: Solvej
    felt: [224, 228, 76, 192]
    valg:
      - tekst: Hvad har du lavet med AI?
        gør:
          - du: Hvad har du lavet med AI?
          - solvej: Jeg har startet fire nye AI-netværk og fået en masse kolleger med i nye projekter. # (K) Den, pokalen går til.
          - giver: hørt-solvej
      - tekst: Hvad kom der ud af det?
        kræver: hørt-solvej
        gør:
          - du: Hvad kom der ud af det?
          - solvej: Tre hackathons og seks nye samarbejder. To af dem har jeg ikke selv været til møde i endnu.

  malthe:
    navn: Malthe
    felt: [366, 262, 76, 168]
    valg:
      - tekst: Hvad har du lavet med AI?
        gør:
          - du: Hvad har du lavet med AI?
          - malthe: Jeg har opfundet noget med AI, som ingen havde forestillet sig. Jeg fulgte bare min egen idé. # (K)
          - giver: hørt-malthe
      - tekst: Hvad kom der ud af det?
        kræver: hørt-malthe
        gør:
          - du: Hvad kom der ud af det?
          - malthe: Noget, jeg ikke selv forstår endnu. Jeg sov ikke i tre nætter. Det var det hele værd.

  inger:
    navn: Inger
    felt: [502, 246, 76, 172]
    valg:
      - tekst: Hvad har du lavet med AI?
        gør:
          - du: Hvad har du lavet med AI?
          - inger: Jeg har udviklet et AI-produkt, der har givet os en masse nye betalende kunder. # (K)
          - giver: hørt-inger
      - tekst: Hvad kom der ud af det?
        kræver: hørt-inger
        gør:
          - du: Hvad kom der ud af det?
          - inger: Omsætningen er steget tre kvartaler i træk. Kunderne betaler til tiden. Næsten alle.

  oskar:
    navn: Oskar
    felt: [640, 226, 76, 202]
    valg:
      - tekst: Hvad har du lavet med AI?
        gør:
          - du: Hvad har du lavet med AI?
          - oskar: Jeg har udviklet en stabil AI-løsning. Den har reduceret fejlene med 60 procent. # (K)
          - giver: hørt-oskar
      - tekst: Hvad kom der ud af det?
        kræver: hørt-oskar
        gør:
          - du: Hvad kom der ud af det?
          - oskar: Den kører hver nat klokken to. Den har ikke fejlet siden marts. Jeg har en graf.

  amira:
    navn: Amira
    felt: [774, 252, 76, 168]
    valg:
      - tekst: Hvad har du lavet med AI?
        gør:
          - du: Hvad har du lavet med AI?
          - amira: Jeg har sikret, at alle medarbejdergrupper har adgang til AI og er med til at bestemme over den. # (K)
          - giver: hørt-amira
      - tekst: Hvad kom der ud af det?
        kræver: hørt-amira
        gør:
          - du: Hvad kom der ud af det?
          - amira: Nu sidder der en fra hver gruppe med, når vi beslutter noget. Også nattevagterne.
`,To=Symbol.for(`yaml.alias`),Eo=Symbol.for(`yaml.document`),Do=Symbol.for(`yaml.map`),Oo=Symbol.for(`yaml.pair`),ko=Symbol.for(`yaml.scalar`),Ao=Symbol.for(`yaml.seq`),jo=Symbol.for(`yaml.node.type`),Mo=e=>!!e&&typeof e==`object`&&e[jo]===To,No=e=>!!e&&typeof e==`object`&&e[jo]===Eo,Po=e=>!!e&&typeof e==`object`&&e[jo]===Do,Fo=e=>!!e&&typeof e==`object`&&e[jo]===Oo,Io=e=>!!e&&typeof e==`object`&&e[jo]===ko,Lo=e=>!!e&&typeof e==`object`&&e[jo]===Ao;function Ro(e){if(e&&typeof e==`object`)switch(e[jo]){case Do:case Ao:return!0}return!1}function zo(e){if(e&&typeof e==`object`)switch(e[jo]){case To:case Do:case ko:case Ao:return!0}return!1}var Bo=e=>(Io(e)||Ro(e))&&!!e.anchor,Vo=Symbol(`break visit`),Ho=Symbol(`skip children`),Uo=Symbol(`remove node`);function Wo(e,t){let n=Ko(t);No(e)?Go(null,e.contents,n,Object.freeze([e]))===Uo&&(e.contents=null):Go(null,e,n,Object.freeze([]))}Wo.BREAK=Vo,Wo.SKIP=Ho,Wo.REMOVE=Uo;function Go(e,t,n,r){let i=qo(e,t,n,r);if(zo(i)||Fo(i))return Jo(e,r,i),Go(e,i,n,r);if(typeof i!=`symbol`){if(Ro(t)){r=Object.freeze(r.concat(t));for(let e=0;e<t.items.length;++e){let i=Go(e,t.items[e],n,r);if(typeof i==`number`)e=i-1;else if(i===Vo)return Vo;else i===Uo&&(t.items.splice(e,1),--e)}}else if(Fo(t)){r=Object.freeze(r.concat(t));let e=Go(`key`,t.key,n,r);if(e===Vo)return Vo;e===Uo&&(t.key=null);let i=Go(`value`,t.value,n,r);if(i===Vo)return Vo;i===Uo&&(t.value=null)}}return i}function Ko(e){return typeof e==`object`&&(e.Collection||e.Node||e.Value)?Object.assign({Alias:e.Node,Map:e.Node,Scalar:e.Node,Seq:e.Node},e.Value&&{Map:e.Value,Scalar:e.Value,Seq:e.Value},e.Collection&&{Map:e.Collection,Seq:e.Collection},e):e}function qo(e,t,n,r){if(typeof n==`function`)return n(e,t,r);if(Po(t))return n.Map?.(e,t,r);if(Lo(t))return n.Seq?.(e,t,r);if(Fo(t))return n.Pair?.(e,t,r);if(Io(t))return n.Scalar?.(e,t,r);if(Mo(t))return n.Alias?.(e,t,r)}function Jo(e,t,n){let r=t[t.length-1];if(Ro(r))r.items[e]=n;else if(Fo(r))e===`key`?r.key=n:r.value=n;else if(No(r))r.contents=n;else{let e=Mo(r)?`alias`:`scalar`;throw Error(`Cannot replace node with ${e} parent`)}}var Yo={"!":`%21`,",":`%2C`,"[":`%5B`,"]":`%5D`,"{":`%7B`,"}":`%7D`},Xo=e=>e.replace(/[!,[\]{}]/g,e=>Yo[e]),Zo=class e{constructor(t,n){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},e.defaultYaml,t),this.tags=Object.assign({},e.defaultTags,n)}clone(){let t=new e(this.yaml,this.tags);return t.docStart=this.docStart,t}atDocument(){let t=new e(this.yaml,this.tags);switch(this.yaml.version){case`1.1`:this.atNextDocument=!0;break;case`1.2`:this.atNextDocument=!1,this.yaml={explicit:e.defaultYaml.explicit,version:`1.2`},this.tags=Object.assign({},e.defaultTags)}return t}add(t,n){this.atNextDocument&&=(this.yaml={explicit:e.defaultYaml.explicit,version:`1.1`},this.tags=Object.assign({},e.defaultTags),!1);let r=t.trim().split(/[ \t]+/),i=r.shift();switch(i){case`%TAG`:{if(r.length!==2&&(n(0,`%TAG directive should contain exactly two parts`),r.length<2))return!1;let[e,t]=r;return this.tags[e]=t,!0}case`%YAML`:{if(this.yaml.explicit=!0,r.length!==1)return n(0,`%YAML directive should contain exactly one part`),!1;let[e]=r;if(e===`1.1`||e===`1.2`)return this.yaml.version=e,!0;{let t=/^\d+\.\d+$/.test(e);return n(6,`Unsupported YAML version ${e}`,t),!1}}default:return n(0,`Unknown directive ${i}`,!0),!1}}tagName(e,t){if(e===`!`)return`!`;if(e[0]!==`!`)return t(`Not a valid tag: ${e}`),null;if(e[1]===`<`){let n=e.slice(2,-1);return n===`!`||n===`!!`?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==`>`&&t(`Verbatim tags must end with a >`),n)}let[,n,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);let i=this.tags[n];if(i)try{return i+decodeURIComponent(r)}catch(e){return t(String(e)),null}return n===`!`?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(let[t,n]of Object.entries(this.tags))if(e.startsWith(n))return t+Xo(e.substring(n.length));return e[0]===`!`?e:`!<${e}>`}toString(e){let t=this.yaml.explicit?[`%YAML ${this.yaml.version||`1.2`}`]:[],n=Object.entries(this.tags),r;if(e&&n.length>0&&zo(e.contents)){let t={};Wo(e.contents,(e,n)=>{zo(n)&&n.tag&&(t[n.tag]=!0)}),r=Object.keys(t)}else r=[];for(let[i,a]of n)i===`!!`&&a===`tag:yaml.org,2002:`||e&&!r.some(e=>e.startsWith(a))||t.push(`%TAG ${i} ${a}`);return t.join(`
`)}};Zo.defaultYaml={explicit:!1,version:`1.2`},Zo.defaultTags={"!!":`tag:yaml.org,2002:`};function Qo(e){if(/[\x00-\x19\s,[\]{}]/.test(e)){let t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(e)}`;throw Error(t)}return!0}function $o(e){let t=new Set;return Wo(e,{Value(e,n){n.anchor&&t.add(n.anchor)}}),t}function es(e,t){for(let n=1;;++n){let r=`${e}${n}`;if(!t.has(r))return r}}function ts(e,t){let n=[],r=new Map,i=null;return{onAnchor:r=>{n.push(r),i??=$o(e);let a=es(t,i);return i.add(a),a},setAnchors:()=>{for(let e of n){let t=r.get(e);if(typeof t==`object`&&t.anchor&&(Io(t.node)||Ro(t.node)))t.node.anchor=t.anchor;else{let t=Error(`Failed to resolve repeated object (this should not happen)`);throw t.source=e,t}}},sourceObjects:r}}function ns(e,t,n,r){if(r&&typeof r==`object`){if(Array.isArray(r))for(let t=0,n=r.length;t<n;++t){let n=r[t],i=ns(e,r,String(t),n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}else if(r instanceof Map)for(let t of Array.from(r.keys())){let n=r.get(t),i=ns(e,r,t,n);i===void 0?r.delete(t):i!==n&&r.set(t,i)}else if(r instanceof Set)for(let t of Array.from(r)){let n=ns(e,r,t,t);n===void 0?r.delete(t):n!==t&&(r.delete(t),r.add(n))}else for(let[t,n]of Object.entries(r)){let i=ns(e,r,t,n);i===void 0?delete r[t]:i!==n&&(r[t]=i)}}return e.call(t,n,r)}function rs(e,t,n){if(Array.isArray(e))return e.map((e,t)=>rs(e,String(t),n));if(e&&typeof e.toJSON==`function`){if(!n||!Bo(e))return e.toJSON(t,n);let r={aliasCount:0,count:1,res:void 0};n.anchors.set(e,r),n.onCreate=e=>{r.res=e,delete n.onCreate};let i=e.toJSON(t,n);return n.onCreate&&n.onCreate(i),i}return typeof e==`bigint`&&!n?.keep?Number(e):e}var is=class{constructor(e){Object.defineProperty(this,jo,{value:e})}clone(){let e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:n,onAnchor:r,reviver:i}={}){if(!No(e))throw TypeError(`A document argument is required`);let a={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof n==`number`?n:100},o=rs(this,``,a);if(typeof r==`function`)for(let{count:e,res:t}of a.anchors.values())r(t,e);return typeof i==`function`?ns(i,{"":o},``,o):o}},as=class extends is{constructor(e){super(To),this.source=e,Object.defineProperty(this,"tag",{set(){throw Error(`Alias nodes cannot have tags`)}})}resolve(e,t){if(t?.maxAliasCount===0)throw ReferenceError(`Alias resolution is disabled`);let n;t?.aliasResolveCache?n=t.aliasResolveCache:(n=[],Wo(e,{Node:(e,t)=>{(Mo(t)||Bo(t))&&n.push(t)}}),t&&(t.aliasResolveCache=n));let r;for(let e of n){if(e===this)break;e.anchor===this.source&&(r=e)}if(r&&t){let{anchors:e,doc:n,maxAliasCount:i}=t,a=e.get(r);if(a||=(rs(r,null,t),e.get(r)),a?.res===void 0)throw ReferenceError(`This should not happen: Alias anchor was not resolved?`);if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=os(n,r,e)),a.count*a.aliasCount>i))throw ReferenceError(`Excessive alias count indicates a resource exhaustion attack`)}return r}toJSON(e,t){if(!t)return{source:this.source};let n=this.resolve(t.doc,t);if(!n){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw ReferenceError(e)}return t.anchors.get(n).res}toString(e,t,n){let r=`*${this.source}`;if(e){if(Qo(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){let e=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw Error(e)}if(e.implicitKey)return`${r} `}return r}};function os(e,t,n){if(Mo(t)){let r=t.resolve(e),i=n&&r&&n.get(r);return i?i.count*i.aliasCount:0}if(Ro(t)){let r=0;for(let i of t.items){let t=os(e,i,n);t>r&&(r=t)}return r}if(Fo(t)){let r=os(e,t.key,n),i=os(e,t.value,n);return Math.max(r,i)}return 1}var ss=e=>!e||typeof e!=`function`&&typeof e!=`object`,Z=class extends is{constructor(e){super(ko),this.value=e}toJSON(e,t){return t?.keep?this.value:rs(this.value,e,t)}toString(){return String(this.value)}};Z.BLOCK_FOLDED=`BLOCK_FOLDED`,Z.BLOCK_LITERAL=`BLOCK_LITERAL`,Z.PLAIN=`PLAIN`,Z.QUOTE_DOUBLE=`QUOTE_DOUBLE`,Z.QUOTE_SINGLE=`QUOTE_SINGLE`;var cs=`tag:yaml.org,2002:`;function ls(e,t,n){if(t){let e=n.filter(e=>e.tag===t),r=e.find(e=>!e.format)??e[0];if(!r)throw Error(`Tag ${t} not found`);return r}return n.find(t=>t.identify?.(e)&&!t.format)}function us(e,t,n){if(No(e)&&(e=e.contents),zo(e))return e;if(Fo(e)){let t=n.schema[Do].createNode?.(n.schema,null,n);return t.items.push(e),t}(e instanceof String||e instanceof Number||e instanceof Boolean||typeof BigInt<`u`&&e instanceof BigInt)&&(e=e.valueOf());let{aliasDuplicateObjects:r,onAnchor:i,onTagObj:a,schema:o,sourceObjects:s}=n,c;if(r&&e&&typeof e==`object`){if(c=s.get(e),c)return c.anchor??(c.anchor=i(e)),new as(c.anchor);c={anchor:null,node:null},s.set(e,c)}t?.startsWith(`!!`)&&(t=cs+t.slice(2));let l=ls(e,t,o.tags);if(!l){if(e&&typeof e.toJSON==`function`&&(e=e.toJSON()),!e||typeof e!=`object`){let t=new Z(e);return c&&(c.node=t),t}l=e instanceof Map?o[Do]:Symbol.iterator in Object(e)?o[Ao]:o[Do]}a&&(a(l),delete n.onTagObj);let u=l?.createNode?l.createNode(n.schema,e,n):typeof l?.nodeClass?.from==`function`?l.nodeClass.from(n.schema,e,n):new Z(e);return t?u.tag=t:l.default||(u.tag=l.tag),c&&(c.node=u),u}function ds(e,t,n){let r=n;for(let e=t.length-1;e>=0;--e){let n=t[e];if(typeof n==`number`&&Number.isInteger(n)&&n>=0){let e=[];e[n]=r,r=e}else r=new Map([[n,r]])}return us(r,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw Error(`This should not happen, please report a bug.`)},schema:e,sourceObjects:new Map})}var fs=e=>e==null||typeof e==`object`&&!!e[Symbol.iterator]().next().done,ps=class extends is{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){let t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(t=>zo(t)||Fo(t)?t.clone(e):t),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(fs(e))this.add(t);else{let[n,...r]=e,i=this.get(n,!0);if(Ro(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(n,ds(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}deleteIn(e){let[t,...n]=e;if(n.length===0)return this.delete(t);let r=this.get(t,!0);if(Ro(r))return r.deleteIn(n);throw Error(`Expected YAML collection at ${t}. Remaining path: ${n}`)}getIn(e,t){let[n,...r]=e,i=this.get(n,!0);return r.length===0?!t&&Io(i)?i.value:i:Ro(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!Fo(t))return!1;let n=t.value;return n==null||e&&Io(n)&&n.value==null&&!n.commentBefore&&!n.comment&&!n.tag})}hasIn(e){let[t,...n]=e;if(n.length===0)return this.has(t);let r=this.get(t,!0);return Ro(r)?r.hasIn(n):!1}setIn(e,t){let[n,...r]=e;if(r.length===0)this.set(n,t);else{let e=this.get(n,!0);if(Ro(e))e.setIn(r,t);else if(e===void 0&&this.schema)this.set(n,ds(this.schema,r,t));else throw Error(`Expected YAML collection at ${n}. Remaining path: ${r}`)}}},ms=e=>e.replace(/^(?!$)(?: $)?/gm,`#`);function hs(e,t){return/^\n+$/.test(e)?e.substring(1):t?e.replace(/^(?! *$)/gm,t):e}var gs=(e,t,n)=>e.endsWith(`
`)?hs(n,t):n.includes(`
`)?`
`+hs(n,t):(e.endsWith(` `)?``:` `)+n,_s=`flow`,vs=`block`,ys=`quoted`;function bs(e,t,n=`flow`,{indentAtStart:r,lineWidth:i=80,minContentWidth:a=20,onFold:o,onOverflow:s}={}){if(!i||i<0)return e;i<a&&(a=0);let c=Math.max(1+a,1+i-t.length);if(e.length<=c)return e;let l=[],u={},d=i-t.length;typeof r==`number`&&(r>i-Math.max(2,a)?l.push(0):d=i-r);let f,p,m=!1,h=-1,g=-1,_=-1;n===`block`&&(h=xs(e,h,t.length),h!==-1&&(d=h+c));for(let r;r=e[h+=1];){if(n===`quoted`&&r===`\\`){switch(g=h,e[h+1]){case`x`:h+=3;break;case`u`:h+=5;break;case`U`:h+=9;break;default:h+=1}_=h}if(r===`
`)n===`block`&&(h=xs(e,h,t.length)),d=h+t.length+c,f=void 0;else{if(r===` `&&p&&p!==` `&&p!==`
`&&p!==`	`){let t=e[h+1];t&&t!==` `&&t!==`
`&&t!==`	`&&(f=h)}if(h>=d){if(f)l.push(f),d=f+c,f=void 0;else if(n===`quoted`){for(;p===` `||p===`	`;)p=r,r=e[h+=1],m=!0;let t=h>_+1?h-2:g-1;if(u[t])return e;l.push(t),u[t]=!0,d=t+c,f=void 0}else m=!0}}p=r}if(m&&s&&s(),l.length===0)return e;o&&o();let v=e.slice(0,l[0]);for(let r=0;r<l.length;++r){let i=l[r],a=l[r+1]||e.length;i===0?v=`\n${t}${e.slice(0,a)}`:(n===`quoted`&&u[i]&&(v+=`${e[i]}\\`),v+=`\n${t}${e.slice(i+1,a)}`)}return v}function xs(e,t,n){let r=t,i=t+1,a=e[i];for(;a===` `||a===`	`;)if(t<i+n)a=e[++t];else{do a=e[++t];while(a&&a!==`
`);r=t,i=t+1,a=e[i]}return r}var Ss=(e,t)=>({indentAtStart:t?e.indent.length:e.indentAtStart,lineWidth:e.options.lineWidth,minContentWidth:e.options.minContentWidth}),Cs=e=>/^(%|---|\.\.\.)/m.test(e);function ws(e,t,n){if(!t||t<0)return!1;let r=t-n,i=e.length;if(i<=r)return!1;for(let t=0,n=0;t<i;++t)if(e[t]===`
`){if(t-n>r)return!0;if(n=t+1,i-n<=r)return!1}return!0}function Ts(e,t){let n=JSON.stringify(e);if(t.options.doubleQuotedAsJSON)return n;let{implicitKey:r}=t,i=t.options.doubleQuotedMinMultiLineLength,a=t.indent||(Cs(e)?`  `:``),o=``,s=0;for(let e=0,t=n[e];t;t=n[++e])if(t===` `&&n[e+1]===`\\`&&n[e+2]===`n`&&(o+=n.slice(s,e)+`\\ `,e+=1,s=e,t=`\\`),t===`\\`)switch(n[e+1]){case`u`:{o+=n.slice(s,e);let t=n.substr(e+2,4);switch(t){case`0000`:o+=`\\0`;break;case`0007`:o+=`\\a`;break;case`000b`:o+=`\\v`;break;case`001b`:o+=`\\e`;break;case`0085`:o+=`\\N`;break;case`00a0`:o+=`\\_`;break;case`2028`:o+=`\\L`;break;case`2029`:o+=`\\P`;break;default:t.substr(0,2)===`00`?o+=`\\x`+t.substr(2):o+=n.substr(e,6)}e+=5,s=e+1}break;case`n`:if(r||n[e+2]===`"`||n.length<i)e+=1;else{for(o+=n.slice(s,e)+`

`;n[e+2]===`\\`&&n[e+3]===`n`&&n[e+4]!==`"`;)o+=`
`,e+=2;o+=a,n[e+2]===` `&&(o+=`\\`),e+=1,s=e+1}break;default:e+=1}return o=s?o+n.slice(s):n,r?o:bs(o,a,ys,Ss(t,!1))}function Es(e,t){if(t.options.singleQuote===!1||t.implicitKey&&e.includes(`
`)||/[ \t]\n|\n[ \t]/.test(e))return Ts(e,t);let n=t.indent||(Cs(e)?`  `:``),r=`'`+e.replace(/'/g,`''`).replace(/\n+/g,`$&\n${n}`)+`'`;return t.implicitKey?r:bs(r,n,_s,Ss(t,!1))}function Ds(e,t){let{singleQuote:n}=t.options,r;if(n===!1)r=Ts;else{let t=e.includes(`"`),i=e.includes(`'`);r=t&&!i?Es:i&&!t?Ts:n?Es:Ts}return r(e,t)}var Os;try{Os=RegExp(`(^|(?<!
))
+(?!
|$)`,`g`)}catch{Os=/\n+(?!\n|$)/g}function ks({comment:e,type:t,value:n},r,i,a){let{blockQuote:o,commentString:s,lineWidth:c}=r.options;if(!o||/\n[\t ]+$/.test(n))return Ds(n,r);let l=r.indent||(r.forceBlockIndent||Cs(n)?`  `:``),u=o===`literal`?!0:o===`folded`||t===Z.BLOCK_FOLDED?!1:t===Z.BLOCK_LITERAL||!ws(n,c,l.length);if(!n)return u?`|
`:`>
`;let d,f;for(f=n.length;f>0;--f){let e=n[f-1];if(e!==`
`&&e!==`	`&&e!==` `)break}let p=n.substring(f),m=p.indexOf(`
`);m===-1?d=`-`:n===p||m!==p.length-1?(d=`+`,a&&a()):d=``,p&&=(n=n.slice(0,-p.length),p[p.length-1]===`
`&&(p=p.slice(0,-1)),p.replace(Os,`$&${l}`));let h=!1,g,_=-1;for(g=0;g<n.length;++g){let e=n[g];if(e===` `)h=!0;else if(e===`
`)_=g;else break}let v=n.substring(0,_<g?_+1:g);v&&=(n=n.substring(v.length),v.replace(/\n+/g,`$&${l}`));let y=(h?l?`2`:`1`:``)+d;if(e&&(y+=` `+s(e.replace(/ ?[\r\n]+/g,` `)),i&&i()),!u){let e=n.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,`$1$2`).replace(/\n+/g,`$&${l}`),i=!1,a=Ss(r,!0);o!==`folded`&&t!==Z.BLOCK_FOLDED&&(a.onOverflow=()=>{i=!0});let s=bs(`${v}${e}${p}`,l,vs,a);if(!i)return`>${y}\n${l}${s}`}return n=n.replace(/\n+/g,`$&${l}`),`|${y}\n${l}${v}${n}${p}`}function As(e,t,n,r){let{type:i,value:a}=e,{actualString:o,implicitKey:s,indent:c,indentStep:l,inFlow:u}=t;if(s&&a.includes(`
`)||u&&/[[\]{},]/.test(a))return Ds(a,t);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(a))return s||u||!a.includes(`
`)?Ds(a,t):ks(e,t,n,r);if(!s&&!u&&i!==Z.PLAIN&&a.includes(`
`))return ks(e,t,n,r);if(Cs(a)){if(c===``)return t.forceBlockIndent=!0,ks(e,t,n,r);if(s&&c===l)return Ds(a,t)}let d=a.replace(/\n+/g,`$&\n${c}`);if(o){let e=e=>e.default&&e.tag!==`tag:yaml.org,2002:str`&&e.test?.test(d),{compat:n,tags:r}=t.doc.schema;if(r.some(e)||n?.some(e))return Ds(a,t)}return s?d:bs(d,c,_s,Ss(t,!1))}function js(e,t,n,r){let{implicitKey:i,inFlow:a}=t,o=typeof e.value==`string`?e:Object.assign({},e,{value:String(e.value)}),{type:s}=e;s!==Z.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(s=Z.QUOTE_DOUBLE);let c=e=>{switch(e){case Z.BLOCK_FOLDED:case Z.BLOCK_LITERAL:return i||a?Ds(o.value,t):ks(o,t,n,r);case Z.QUOTE_DOUBLE:return Ts(o.value,t);case Z.QUOTE_SINGLE:return Es(o.value,t);case Z.PLAIN:return As(o,t,n,r);default:return null}},l=c(s);if(l===null){let{defaultKeyType:e,defaultStringType:n}=t.options,r=i&&e||n;if(l=c(r),l===null)throw Error(`Unsupported default string type ${r}`)}return l}function Ms(e,t){let n=Object.assign({blockQuote:!0,commentString:ms,defaultKeyType:null,defaultStringType:`PLAIN`,directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:`false`,flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:`null`,simpleKeys:!1,singleQuote:null,trailingComma:!1,trueStr:`true`,verifyAliasOrder:!0},e.schema.toStringOptions,t),r;switch(n.collectionStyle){case`block`:r=!1;break;case`flow`:r=!0;break;default:r=null}return{anchors:new Set,doc:e,flowCollectionPadding:n.flowCollectionPadding?` `:``,indent:``,indentStep:typeof n.indent==`number`?` `.repeat(n.indent):`  `,inFlow:r,options:n}}function Ns(e,t){if(t.tag){let n=e.filter(e=>e.tag===t.tag);if(n.length>0)return n.find(e=>e.format===t.format)??n[0]}let n,r;if(Io(t)){r=t.value;let i=e.filter(e=>e.identify?.(r));if(i.length>1){let e=i.filter(e=>e.test);e.length>0&&(i=e)}n=i.find(e=>e.format===t.format)??i.find(e=>!e.format)}else r=t,n=e.find(e=>e.nodeClass&&r instanceof e.nodeClass);if(!n){let e=r?.constructor?.name??(r===null?`null`:typeof r);throw Error(`Tag not resolved for ${e} value`)}return n}function Ps(e,t,{anchors:n,doc:r}){if(!r.directives)return``;let i=[],a=(Io(e)||Ro(e))&&e.anchor;a&&Qo(a)&&(n.add(a),i.push(`&${a}`));let o=e.tag??(t.default?null:t.tag);return o&&i.push(r.directives.tagString(o)),i.join(` `)}function Fs(e,t,n,r){if(Fo(e))return e.toString(t,n,r);if(Mo(e)){if(t.doc.directives)return e.toString(t);if(t.resolvedAliases?.has(e))throw TypeError(`Cannot stringify circular structure without alias nodes`);t.resolvedAliases?t.resolvedAliases.add(e):t.resolvedAliases=new Set([e]),e=e.resolve(t.doc)}let i,a=zo(e)?e:t.doc.createNode(e,{onTagObj:e=>i=e});i??=Ns(t.doc.schema.tags,a);let o=Ps(a,i,t);o.length>0&&(t.indentAtStart=(t.indentAtStart??0)+o.length+1);let s=typeof i.stringify==`function`?i.stringify(a,t,n,r):Io(a)?js(a,t,n,r):a.toString(t,n,r);return o?Io(a)||s[0]===`{`||s[0]===`[`?`${o} ${s}`:`${o}\n${t.indent}${s}`:s}function Is({key:e,value:t},n,r,i){let{allNullValues:a,doc:o,indent:s,indentStep:c,options:{commentString:l,indentSeq:u,simpleKeys:d}}=n,f=zo(e)&&e.comment||null;if(d){if(f)throw Error(`With simple keys, key nodes cannot have comments`);if(Ro(e)||!zo(e)&&typeof e==`object`)throw Error(`With simple keys, collection cannot be used as a key value`)}let p=!d&&(!e||f&&t==null&&!n.inFlow||Ro(e)||(Io(e)?e.type===Z.BLOCK_FOLDED||e.type===Z.BLOCK_LITERAL:typeof e==`object`));n=Object.assign({},n,{allNullValues:!1,implicitKey:!p&&(d||!a),indent:s+c});let m=!1,h=!1,g=Fs(e,n,()=>m=!0,()=>h=!0);if(!p&&!n.inFlow&&g.length>1024){if(d)throw Error(`With simple keys, single line scalar must not span more than 1024 characters`);p=!0}if(n.inFlow){if(a||t==null)return m&&r&&r(),g===``?`?`:p?`? ${g}`:g}else if(a&&!d||t==null&&p)return g=`? ${g}`,f&&!m?g+=gs(g,n.indent,l(f)):h&&i&&i(),g;m&&(f=null),p?(f&&(g+=gs(g,n.indent,l(f))),g=`? ${g}\n${s}:`):(g=`${g}:`,f&&(g+=gs(g,n.indent,l(f))));let _,v,y;zo(t)?(_=!!t.spaceBefore,v=t.commentBefore,y=t.comment):(_=!1,v=null,y=null,t&&typeof t==`object`&&(t=o.createNode(t))),n.implicitKey=!1,!p&&!f&&Io(t)&&(n.indentAtStart=g.length+1),h=!1,!u&&c.length>=2&&!n.inFlow&&!p&&Lo(t)&&!t.flow&&!t.tag&&!t.anchor&&(n.indent=n.indent.substring(2));let b=!1,x=Fs(t,n,()=>b=!0,()=>h=!0),S=` `;if(f||_||v){if(S=_?`
`:``,v){let e=l(v);S+=`\n${hs(e,n.indent)}`}x===``&&!n.inFlow?S===`
`&&y&&(S=`

`):S+=`\n${n.indent}`}else if(!p&&Ro(t)){let e=x[0],r=x.indexOf(`
`),i=r!==-1,a=n.inFlow??t.flow??t.items.length===0;if(i||!a){let t=!1;if(i&&(e===`&`||e===`!`)){let n=x.indexOf(` `);e===`&`&&n!==-1&&n<r&&x[n+1]===`!`&&(n=x.indexOf(` `,n+1)),(n===-1||r<n)&&(t=!0)}t||(S=`\n${n.indent}`)}}else(x===``||x[0]===`
`)&&(S=``);return g+=S+x,n.inFlow?b&&r&&r():y&&!b?g+=gs(g,n.indent,l(y)):h&&i&&i(),g}function Ls(e,t){(e===`debug`||e===`warn`)&&console.warn(t)}var Rs=`<<`,zs={identify:e=>e===Rs||typeof e==`symbol`&&e.description===Rs,default:`key`,tag:`tag:yaml.org,2002:merge`,test:/^<<$/,resolve:()=>Object.assign(new Z(Symbol(Rs)),{addToJSMap:Vs}),stringify:()=>Rs},Bs=(e,t)=>(zs.identify(t)||Io(t)&&(!t.type||t.type===Z.PLAIN)&&zs.identify(t.value))&&e?.doc.schema.tags.some(e=>e.tag===zs.tag&&e.default);function Vs(e,t,n){let r=Us(e,n);if(Lo(r))for(let n of r.items)Hs(e,t,n);else if(Array.isArray(r))for(let n of r)Hs(e,t,n);else Hs(e,t,r)}function Hs(e,t,n){let r=Us(e,n);if(!Po(r))throw Error(`Merge sources must be maps or map aliases`);let i=r.toJSON(null,e,Map);for(let[e,n]of i)t instanceof Map?t.has(e)||t.set(e,n):t instanceof Set?t.add(e):Object.prototype.hasOwnProperty.call(t,e)||Object.defineProperty(t,e,{value:n,writable:!0,enumerable:!0,configurable:!0});return t}function Us(e,t){return e&&Mo(t)?t.resolve(e.doc,e):t}function Ws(e,t,{key:n,value:r}){if(zo(n)&&n.addToJSMap)n.addToJSMap(e,t,r);else if(Bs(e,n))Vs(e,t,r);else{let i=rs(n,``,e);if(t instanceof Map)t.set(i,rs(r,i,e));else if(t instanceof Set)t.add(i);else{let a=Gs(n,i,e),o=rs(r,a,e);a in t?Object.defineProperty(t,a,{value:o,writable:!0,enumerable:!0,configurable:!0}):t[a]=o}}return t}function Gs(e,t,n){if(t===null)return``;if(typeof t!=`object`)return String(t);if(zo(e)&&n?.doc){let t=Ms(n.doc,{});t.anchors=new Set;for(let e of n.anchors.keys())t.anchors.add(e.anchor);t.inFlow=!0,t.inStringifyKey=!0;let r=e.toString(t);if(!n.mapKeyWarned){let e=JSON.stringify(r);e.length>40&&(e=e.substring(0,36)+`..."`),Ls(n.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${e}. Set mapAsMap: true to use object keys.`),n.mapKeyWarned=!0}return r}return JSON.stringify(t)}function Ks(e,t,n){return new qs(us(e,void 0,n),us(t,void 0,n))}var qs=class e{constructor(e,t=null){Object.defineProperty(this,jo,{value:Oo}),this.key=e,this.value=t}clone(t){let{key:n,value:r}=this;return zo(n)&&(n=n.clone(t)),zo(r)&&(r=r.clone(t)),new e(n,r)}toJSON(e,t){return Ws(t,t?.mapAsMap?new Map:{},this)}toString(e,t,n){return e?.doc?Is(this,e,t,n):JSON.stringify(this)}};function Js(e,t,n){return(t.inFlow??e.flow?Xs:Ys)(e,t,n)}function Ys({comment:e,items:t},n,{blockItemPrefix:r,flowChars:i,itemIndent:a,onChompKeep:o,onComment:s}){let{indent:c,options:{commentString:l}}=n,u=Object.assign({},n,{indent:a,type:null}),d=!1,f=[];for(let e=0;e<t.length;++e){let i=t[e],o=null;if(zo(i))!d&&i.spaceBefore&&f.push(``),Zs(n,f,i.commentBefore,d),i.comment&&(o=i.comment);else if(Fo(i)){let e=zo(i.key)?i.key:null;e&&(!d&&e.spaceBefore&&f.push(``),Zs(n,f,e.commentBefore,d))}d=!1;let s=Fs(i,u,()=>o=null,()=>d=!0);o&&(s+=gs(s,a,l(o))),d&&o&&(d=!1),f.push(r+s)}let p;if(f.length===0)p=i.start+i.end;else{p=f[0];for(let e=1;e<f.length;++e){let t=f[e];p+=t?`\n${c}${t}`:`
`}}return e?(p+=`
`+hs(l(e),c),s&&s()):d&&o&&o(),p}function Xs({items:e},t,{flowChars:n,itemIndent:r}){let{indent:i,indentStep:a,flowCollectionPadding:o,options:{commentString:s}}=t;r+=a;let c=Object.assign({},t,{indent:r,inFlow:!0,type:null}),l=!1,u=0,d=[];for(let n=0;n<e.length;++n){let i=e[n],a=null;if(zo(i))i.spaceBefore&&d.push(``),Zs(t,d,i.commentBefore,!1),i.comment&&(a=i.comment);else if(Fo(i)){let e=zo(i.key)?i.key:null;e&&(e.spaceBefore&&d.push(``),Zs(t,d,e.commentBefore,!1),e.comment&&(l=!0));let n=zo(i.value)?i.value:null;n?(n.comment&&(a=n.comment),n.commentBefore&&(l=!0)):i.value==null&&e?.comment&&(a=e.comment)}a&&(l=!0);let o=Fs(i,c,()=>a=null);l||=d.length>u||o.includes(`
`),n<e.length-1?o+=`,`:t.options.trailingComma&&(t.options.lineWidth>0&&(l||=d.reduce((e,t)=>e+t.length+2,2)+(o.length+2)>t.options.lineWidth),l&&(o+=`,`)),a&&(o+=gs(o,r,s(a))),d.push(o),u=d.length}let{start:f,end:p}=n;if(d.length===0)return f+p;if(!l){let e=d.reduce((e,t)=>e+t.length+2,2);l=t.options.lineWidth>0&&e>t.options.lineWidth}if(l){let e=f;for(let t of d)e+=t?`\n${a}${i}${t}`:`
`;return`${e}\n${i}${p}`}return`${f}${o}${d.join(` `)}${o}${p}`}function Zs({indent:e,options:{commentString:t}},n,r,i){if(r&&i&&(r=r.replace(/^\n+/,``)),r){let i=hs(t(r),e);n.push(i.trimStart())}}function Qs(e,t){let n=Io(t)?t.value:t;for(let r of e)if(Fo(r)&&(r.key===t||r.key===n||Io(r.key)&&r.key.value===n))return r}var $s=class extends ps{static get tagName(){return`tag:yaml.org,2002:map`}constructor(e){super(Do,e),this.items=[]}static from(e,t,n){let{keepUndefined:r,replacer:i}=n,a=new this(e),o=(e,o)=>{if(typeof i==`function`)o=i.call(t,e,o);else if(Array.isArray(i)&&!i.includes(e))return;(o!==void 0||r)&&a.items.push(Ks(e,o,n))};if(t instanceof Map)for(let[e,n]of t)o(e,n);else if(t&&typeof t==`object`)for(let e of Object.keys(t))o(e,t[e]);return typeof e.sortMapEntries==`function`&&a.items.sort(e.sortMapEntries),a}add(e,t){let n;n=Fo(e)?e:!e||typeof e!=`object`||!(`key`in e)?new qs(e,e?.value):new qs(e.key,e.value);let r=Qs(this.items,n.key),i=this.schema?.sortMapEntries;if(r){if(!t)throw Error(`Key ${n.key} already set`);Io(r.value)&&ss(n.value)?r.value.value=n.value:r.value=n.value}else if(i){let e=this.items.findIndex(e=>i(n,e)<0);e===-1?this.items.push(n):this.items.splice(e,0,n)}else this.items.push(n)}delete(e){let t=Qs(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){let n=Qs(this.items,e)?.value;return(!t&&Io(n)?n.value:n)??void 0}has(e){return!!Qs(this.items,e)}set(e,t){this.add(new qs(e,t),!0)}toJSON(e,t,n){let r=n?new n:t?.mapAsMap?new Map:{};t?.onCreate&&t.onCreate(r);for(let e of this.items)Ws(t,r,e);return r}toString(e,t,n){if(!e)return JSON.stringify(this);for(let e of this.items)if(!Fo(e))throw Error(`Map items must all be pairs; found ${JSON.stringify(e)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Js(this,e,{blockItemPrefix:``,flowChars:{start:`{`,end:`}`},itemIndent:e.indent||``,onChompKeep:n,onComment:t})}},ec={collection:`map`,default:!0,nodeClass:$s,tag:`tag:yaml.org,2002:map`,resolve(e,t){return Po(e)||t(`Expected a mapping for this tag`),e},createNode:(e,t,n)=>$s.from(e,t,n)},tc=class extends ps{static get tagName(){return`tag:yaml.org,2002:seq`}constructor(e){super(Ao,e),this.items=[]}add(e){this.items.push(e)}delete(e){let t=nc(e);return typeof t==`number`&&this.items.splice(t,1).length>0}get(e,t){let n=nc(e);if(typeof n!=`number`)return;let r=this.items[n];return!t&&Io(r)?r.value:r}has(e){let t=nc(e);return typeof t==`number`&&t<this.items.length}set(e,t){let n=nc(e);if(typeof n!=`number`)throw Error(`Expected a valid index, not ${e}.`);let r=this.items[n];Io(r)&&ss(t)?r.value=t:this.items[n]=t}toJSON(e,t){let n=[];t?.onCreate&&t.onCreate(n);let r=0;for(let e of this.items)n.push(rs(e,String(r++),t));return n}toString(e,t,n){return e?Js(this,e,{blockItemPrefix:`- `,flowChars:{start:`[`,end:`]`},itemIndent:(e.indent||``)+`  `,onChompKeep:n,onComment:t}):JSON.stringify(this)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t)){let e=0;for(let a of t){if(typeof r==`function`){let n=t instanceof Set?a:String(e++);a=r.call(t,n,a)}i.items.push(us(a,void 0,n))}}return i}};function nc(e){let t=Io(e)?e.value:e;return t&&typeof t==`string`&&(t=Number(t)),typeof t==`number`&&Number.isInteger(t)&&t>=0?t:null}var rc={collection:`seq`,default:!0,nodeClass:tc,tag:`tag:yaml.org,2002:seq`,resolve(e,t){return Lo(e)||t(`Expected a sequence for this tag`),e},createNode:(e,t,n)=>tc.from(e,t,n)},ic={identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify(e,t,n,r){return t=Object.assign({actualString:!0},t),js(e,t,n,r)}},ac={identify:e=>e==null,createNode:()=>new Z(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new Z(null),stringify:({source:e},t)=>typeof e==`string`&&ac.test.test(e)?e:t.options.nullStr},oc={identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:e=>new Z(e[0]===`t`||e[0]===`T`),stringify({source:e,value:t},n){return e&&oc.test.test(e)&&t===(e[0]===`t`||e[0]===`T`)?e:t?n.options.trueStr:n.options.falseStr}};function sc({format:e,minFractionDigits:t,tag:n,value:r}){if(typeof r==`bigint`)return String(r);let i=typeof r==`number`?r:Number(r);if(!isFinite(i))return isNaN(i)?`.nan`:i<0?`-.inf`:`.inf`;let a=Object.is(r,-0)?`-0`:JSON.stringify(r);if(!e&&t&&(!n||n===`tag:yaml.org,2002:float`)&&/^-?\d/.test(a)&&!a.includes(`e`)){let e=a.indexOf(`.`);e<0&&(e=a.length,a+=`.`);let n=t-(a.length-e-1);for(;n-->0;)a+=`0`}return a}var cc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:sc},lc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():sc(e)}},uc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(e){let t=new Z(parseFloat(e)),n=e.indexOf(`.`);return n!==-1&&e[e.length-1]===`0`&&(t.minFractionDigits=e.length-n-1),t},stringify:sc},dc=e=>typeof e==`bigint`||Number.isInteger(e),fc=(e,t,n,{intAsBigInt:r})=>r?BigInt(e):parseInt(e.substring(t),n);function pc(e,t,n){let{value:r}=e;return dc(r)&&r>=0?n+r.toString(t):sc(e)}var mc={identify:e=>dc(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^0o[0-7]+$/,resolve:(e,t,n)=>fc(e,2,8,n),stringify:e=>pc(e,8,`0o`)},hc={identify:dc,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9]+$/,resolve:(e,t,n)=>fc(e,0,10,n),stringify:sc},gc={identify:e=>dc(e)&&e>=0,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^0x[0-9a-fA-F]+$/,resolve:(e,t,n)=>fc(e,2,16,n),stringify:e=>pc(e,16,`0x`)},_c=[ec,rc,ic,ac,oc,mc,hc,gc,cc,lc,uc];function vc(e){return typeof e==`bigint`||Number.isInteger(e)}var yc=({value:e})=>JSON.stringify(e),bc=[{identify:e=>typeof e==`string`,default:!0,tag:`tag:yaml.org,2002:str`,resolve:e=>e,stringify:yc},{identify:e=>e==null,createNode:()=>new Z(null),default:!0,tag:`tag:yaml.org,2002:null`,test:/^null$/,resolve:()=>null,stringify:yc},{identify:e=>typeof e==`boolean`,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^true$|^false$/,resolve:e=>e===`true`,stringify:yc},{identify:vc,default:!0,tag:`tag:yaml.org,2002:int`,test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(e,t,{intAsBigInt:n})=>n?BigInt(e):parseInt(e,10),stringify:({value:e})=>vc(e)?e.toString():JSON.stringify(e)},{identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:e=>parseFloat(e),stringify:yc}],xc=[ec,rc].concat(bc,{default:!0,tag:``,test:/^/,resolve(e,t){return t(`Unresolved plain scalar ${JSON.stringify(e)}`),e}}),Sc={identify:e=>e instanceof Uint8Array,default:!1,tag:`tag:yaml.org,2002:binary`,resolve(e,t){if(typeof atob==`function`){let t=atob(e.replace(/[\n\r]/g,``)),n=new Uint8Array(t.length);for(let e=0;e<t.length;++e)n[e]=t.charCodeAt(e);return n}return t(`This environment does not support reading binary tags; either Buffer or atob is required`),e},stringify({comment:e,type:t,value:n},r,i,a){if(!n)return``;let o=n,s;if(typeof btoa==`function`){let e=``;for(let t=0;t<o.length;++t)e+=String.fromCharCode(o[t]);s=btoa(e)}else throw Error(`This environment does not support writing binary tags; either Buffer or btoa is required`);if(t??=Z.BLOCK_LITERAL,t!==Z.QUOTE_DOUBLE){let e=Math.max(r.options.lineWidth-r.indent.length,r.options.minContentWidth),n=Math.ceil(s.length/e),i=Array(n);for(let t=0,r=0;t<n;++t,r+=e)i[t]=s.substr(r,e);s=i.join(t===Z.BLOCK_LITERAL?`
`:` `)}return js({comment:e,type:t,value:s},r,i,a)}};function Cc(e,t){if(Lo(e))for(let n=0;n<e.items.length;++n){let r=e.items[n];if(!Fo(r)){if(Po(r)){r.items.length>1&&t(`Each pair must have its own sequence indicator`);let e=r.items[0]||new qs(new Z(null));if(r.commentBefore&&(e.key.commentBefore=e.key.commentBefore?`${r.commentBefore}\n${e.key.commentBefore}`:r.commentBefore),r.comment){let t=e.value??e.key;t.comment=t.comment?`${r.comment}\n${t.comment}`:r.comment}r=e}e.items[n]=Fo(r)?r:new qs(r)}}else t(`Expected a sequence for this tag`);return e}function wc(e,t,n){let{replacer:r}=n,i=new tc(e);i.tag=`tag:yaml.org,2002:pairs`;let a=0;if(t&&Symbol.iterator in Object(t))for(let e of t){typeof r==`function`&&(e=r.call(t,String(a++),e));let o,s;if(Array.isArray(e)){if(e.length===2)o=e[0],s=e[1];else throw TypeError(`Expected [key, value] tuple: ${e}`)}else if(e&&e instanceof Object){let t=Object.keys(e);if(t.length===1)o=t[0],s=e[o];else throw TypeError(`Expected tuple with one key, not ${t.length} keys`)}else o=e;i.items.push(Ks(o,s,n))}return i}var Tc={collection:`seq`,default:!1,tag:`tag:yaml.org,2002:pairs`,resolve:Cc,createNode:wc},Ec=class e extends tc{constructor(){super(),this.add=$s.prototype.add.bind(this),this.delete=$s.prototype.delete.bind(this),this.get=$s.prototype.get.bind(this),this.has=$s.prototype.has.bind(this),this.set=$s.prototype.set.bind(this),this.tag=e.tag}toJSON(e,t){if(!t)return super.toJSON(e);let n=new Map;t?.onCreate&&t.onCreate(n);for(let e of this.items){let r,i;if(Fo(e)?(r=rs(e.key,``,t),i=rs(e.value,r,t)):r=rs(e,``,t),n.has(r))throw Error(`Ordered maps must not include duplicate keys`);n.set(r,i)}return n}static from(e,t,n){let r=wc(e,t,n),i=new this;return i.items=r.items,i}};Ec.tag=`tag:yaml.org,2002:omap`;var Dc={collection:`seq`,identify:e=>e instanceof Map,nodeClass:Ec,default:!1,tag:`tag:yaml.org,2002:omap`,resolve(e,t){let n=Cc(e,t),r=[];for(let{key:e}of n.items)Io(e)&&(r.includes(e.value)?t(`Ordered maps must not include duplicate keys: ${e.value}`):r.push(e.value));return Object.assign(new Ec,n)},createNode:(e,t,n)=>Ec.from(e,t,n)};function Oc({value:e,source:t},n){return t&&(e?kc:Ac).test.test(t)?t:e?n.options.trueStr:n.options.falseStr}var kc={identify:e=>e===!0,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new Z(!0),stringify:Oc},Ac={identify:e=>e===!1,default:!0,tag:`tag:yaml.org,2002:bool`,test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new Z(!1),stringify:Oc},jc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:e=>e.slice(-3).toLowerCase()===`nan`?NaN:e[0]===`-`?-1/0:1/0,stringify:sc},Mc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`EXP`,test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:e=>parseFloat(e.replace(/_/g,``)),stringify(e){let t=Number(e.value);return isFinite(t)?t.toExponential():sc(e)}},Nc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(e){let t=new Z(parseFloat(e.replace(/_/g,``))),n=e.indexOf(`.`);if(n!==-1){let r=e.substring(n+1).replace(/_/g,``);r[r.length-1]===`0`&&(t.minFractionDigits=r.length)}return t},stringify:sc},Pc=e=>typeof e==`bigint`||Number.isInteger(e);function Fc(e,t,n,{intAsBigInt:r}){let i=e[0];if((i===`-`||i===`+`)&&(t+=1),e=e.substring(t).replace(/_/g,``),r){switch(n){case 2:e=`0b${e}`;break;case 8:e=`0o${e}`;break;case 16:e=`0x${e}`}let t=BigInt(e);return i===`-`?BigInt(-1)*t:t}let a=parseInt(e,n);return i===`-`?-1*a:a}function Ic(e,t,n){let{value:r}=e;if(Pc(r)){let e=r.toString(t);return r<0?`-`+n+e.substr(1):n+e}return sc(e)}var Lc={identify:Pc,default:!0,tag:`tag:yaml.org,2002:int`,format:`BIN`,test:/^[-+]?0b[0-1_]+$/,resolve:(e,t,n)=>Fc(e,2,2,n),stringify:e=>Ic(e,2,`0b`)},Rc={identify:Pc,default:!0,tag:`tag:yaml.org,2002:int`,format:`OCT`,test:/^[-+]?0[0-7_]+$/,resolve:(e,t,n)=>Fc(e,1,8,n),stringify:e=>Ic(e,8,`0`)},zc={identify:Pc,default:!0,tag:`tag:yaml.org,2002:int`,test:/^[-+]?[0-9][0-9_]*$/,resolve:(e,t,n)=>Fc(e,0,10,n),stringify:sc},Bc={identify:Pc,default:!0,tag:`tag:yaml.org,2002:int`,format:`HEX`,test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(e,t,n)=>Fc(e,2,16,n),stringify:e=>Ic(e,16,`0x`)},Vc=class e extends $s{constructor(t){super(t),this.tag=e.tag}add(e){let t;t=Fo(e)?e:e&&typeof e==`object`&&`key`in e&&`value`in e&&e.value===null?new qs(e.key,null):new qs(e,null),Qs(this.items,t.key)||this.items.push(t)}get(e,t){let n=Qs(this.items,e);return!t&&Fo(n)?Io(n.key)?n.key.value:n.key:n}set(e,t){if(typeof t!=`boolean`)throw Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);let n=Qs(this.items,e);n&&!t?this.items.splice(this.items.indexOf(n),1):!n&&t&&this.items.push(new qs(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,n){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,n);throw Error(`Set items must all have null values`)}static from(e,t,n){let{replacer:r}=n,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let e of t)typeof r==`function`&&(e=r.call(t,e,e)),i.items.push(Ks(e,null,n));return i}};Vc.tag=`tag:yaml.org,2002:set`;var Hc={collection:`map`,identify:e=>e instanceof Set,nodeClass:Vc,default:!1,tag:`tag:yaml.org,2002:set`,createNode:(e,t,n)=>Vc.from(e,t,n),resolve(e,t){if(Po(e)){if(e.hasAllNullValues(!0))return Object.assign(new Vc,e);t(`Set items must all have null values`)}else t(`Expected a mapping for this tag`);return e}};function Uc(e,t){let n=e[0],r=n===`-`||n===`+`?e.substring(1):e,i=e=>t?BigInt(e):Number(e),a=r.replace(/_/g,``).split(`:`).reduce((e,t)=>e*i(60)+i(t),i(0));return n===`-`?i(-1)*a:a}function Wc(e){let{value:t}=e,n=e=>e;if(typeof t==`bigint`)n=e=>BigInt(e);else if(isNaN(t)||!isFinite(t))return sc(e);let r=``;t<0&&(r=`-`,t*=n(-1));let i=n(60),a=[t%i];return t<60?a.unshift(0):(t=(t-a[0])/i,a.unshift(t%i),t>=60&&(t=(t-a[0])/i,a.unshift(t))),r+a.map(e=>String(e).padStart(2,`0`)).join(`:`).replace(/000000\d*$/,``)}var Gc={identify:e=>typeof e==`bigint`||Number.isInteger(e),default:!0,tag:`tag:yaml.org,2002:int`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(e,t,{intAsBigInt:n})=>Uc(e,n),stringify:Wc},Kc={identify:e=>typeof e==`number`,default:!0,tag:`tag:yaml.org,2002:float`,format:`TIME`,test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:e=>Uc(e,!1),stringify:Wc},qc={identify:e=>e instanceof Date,default:!0,tag:`tag:yaml.org,2002:timestamp`,test:RegExp(`^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$`),resolve(e){let t=e.match(qc.test);if(!t)throw Error(`!!timestamp expects a date, starting with yyyy-mm-dd`);let[,n,r,i,a,o,s]=t.map(Number),c=t[7]?Number((t[7]+`00`).substr(1,3)):0,l=Date.UTC(n,r-1,i,a||0,o||0,s||0,c),u=t[8];if(u&&u!==`Z`){let e=Uc(u,!1);Math.abs(e)<30&&(e*=60),l-=6e4*e}return new Date(l)},stringify:({value:e})=>e?.toISOString().replace(/(T00:00:00)?\.000Z$/,``)??``},Jc=[ec,rc,ic,ac,kc,Ac,Lc,Rc,zc,Bc,jc,Mc,Nc,Sc,zs,Dc,Tc,Hc,Gc,Kc,qc],Yc=new Map([[`core`,_c],[`failsafe`,[ec,rc,ic]],[`json`,xc],[`yaml11`,Jc],[`yaml-1.1`,Jc]]),Xc={binary:Sc,bool:oc,float:uc,floatExp:lc,floatNaN:cc,floatTime:Kc,int:hc,intHex:gc,intOct:mc,intTime:Gc,map:ec,merge:zs,null:ac,omap:Dc,pairs:Tc,seq:rc,set:Hc,timestamp:qc},Zc={"tag:yaml.org,2002:binary":Sc,"tag:yaml.org,2002:merge":zs,"tag:yaml.org,2002:omap":Dc,"tag:yaml.org,2002:pairs":Tc,"tag:yaml.org,2002:set":Hc,"tag:yaml.org,2002:timestamp":qc};function Qc(e,t,n){let r=Yc.get(t);if(r&&!e)return n&&!r.includes(zs)?r.concat(zs):r.slice();let i=r;if(!i){if(Array.isArray(e))i=[];else{let e=Array.from(Yc.keys()).filter(e=>e!==`yaml11`).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown schema "${t}"; use one of ${e} or define customTags array`)}}if(Array.isArray(e))for(let t of e)i=i.concat(t);else typeof e==`function`&&(i=e(i.slice()));return n&&(i=i.concat(zs)),i.reduce((e,t)=>{let n=typeof t==`string`?Xc[t]:t;if(!n){let e=JSON.stringify(t),n=Object.keys(Xc).map(e=>JSON.stringify(e)).join(`, `);throw Error(`Unknown custom tag ${e}; use one of ${n}`)}return e.includes(n)||e.push(n),e},[])}var $c=(e,t)=>e.key<t.key?-1:+(e.key>t.key),el=class e{constructor({compat:e,customTags:t,merge:n,resolveKnownTags:r,schema:i,sortMapEntries:a,toStringDefaults:o}){this.compat=Array.isArray(e)?Qc(e,`compat`):e?Qc(null,e):null,this.name=typeof i==`string`&&i||`core`,this.knownTags=r?Zc:{},this.tags=Qc(t,this.name,n),this.toStringOptions=o??null,Object.defineProperty(this,Do,{value:ec}),Object.defineProperty(this,ko,{value:ic}),Object.defineProperty(this,Ao,{value:rc}),this.sortMapEntries=typeof a==`function`?a:a===!0?$c:null}clone(){let t=Object.create(e.prototype,Object.getOwnPropertyDescriptors(this));return t.tags=this.tags.slice(),t}};function tl(e,t){let n=[],r=t.directives===!0;if(t.directives!==!1&&e.directives){let t=e.directives.toString(e);t?(n.push(t),r=!0):e.directives.docStart&&(r=!0)}r&&n.push(`---`);let i=Ms(e,t),{commentString:a}=i.options;if(e.commentBefore){n.length!==1&&n.unshift(``);let t=a(e.commentBefore);n.unshift(hs(t,``))}let o=!1,s=null;if(e.contents){if(zo(e.contents)){if(e.contents.spaceBefore&&r&&n.push(``),e.contents.commentBefore){let t=a(e.contents.commentBefore);n.push(hs(t,``))}i.forceBlockIndent=!!e.comment,s=e.contents.comment}let t=s?void 0:()=>o=!0,c=Fs(e.contents,i,()=>s=null,t);s&&(c+=gs(c,``,a(s))),(c[0]===`|`||c[0]===`>`)&&n[n.length-1]===`---`?n[n.length-1]=`--- ${c}`:n.push(c)}else n.push(Fs(e.contents,i));if(e.directives?.docEnd){if(e.comment){let t=a(e.comment);t.includes(`
`)?(n.push(`...`),n.push(hs(t,``))):n.push(`... ${t}`)}else n.push(`...`)}else{let t=e.comment;t&&o&&(t=t.replace(/^\n+/,``)),t&&((!o||s)&&n[n.length-1]!==``&&n.push(``),n.push(hs(a(t),``)))}return n.join(`
`)+`
`}var nl=class e{constructor(e,t,n){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,jo,{value:Eo});let r=null;typeof t==`function`||Array.isArray(t)?r=t:n===void 0&&t&&(n=t,t=void 0);let i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:`warn`,prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:`1.2`},n);this.options=i;let{version:a}=i;n?._directives?(this.directives=n._directives.atDocument(),this.directives.yaml.explicit&&(a=this.directives.yaml.version)):this.directives=new Zo({version:a}),this.setSchema(a,n),this.contents=e===void 0?null:this.createNode(e,r,n)}clone(){let t=Object.create(e.prototype,{[jo]:{value:Eo}});return t.commentBefore=this.commentBefore,t.comment=this.comment,t.errors=this.errors.slice(),t.warnings=this.warnings.slice(),t.options=Object.assign({},this.options),this.directives&&(t.directives=this.directives.clone()),t.schema=this.schema.clone(),t.contents=zo(this.contents)?this.contents.clone(t.schema):this.contents,this.range&&(t.range=this.range.slice()),t}add(e){rl(this.contents)&&this.contents.add(e)}addIn(e,t){rl(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){let n=$o(this);e.anchor=!t||n.has(t)?es(t||`a`,n):t}return new as(e.anchor)}createNode(e,t,n){let r;if(typeof t==`function`)e=t.call({"":e},``,e),r=t;else if(Array.isArray(t)){let e=t.filter(e=>typeof e==`number`||e instanceof String||e instanceof Number).map(String);e.length>0&&(t=t.concat(e)),r=t}else n===void 0&&t&&(n=t,t=void 0);let{aliasDuplicateObjects:i,anchorPrefix:a,flow:o,keepUndefined:s,onTagObj:c,tag:l}=n??{},{onAnchor:u,setAnchors:d,sourceObjects:f}=ts(this,a||`a`),p={aliasDuplicateObjects:i??!0,keepUndefined:s??!1,onAnchor:u,onTagObj:c,replacer:r,schema:this.schema,sourceObjects:f},m=us(e,l,p);return o&&Ro(m)&&(m.flow=!0),d(),m}createPair(e,t,n={}){return new qs(this.createNode(e,null,n),this.createNode(t,null,n))}delete(e){return rl(this.contents)?this.contents.delete(e):!1}deleteIn(e){return fs(e)?this.contents!=null&&(this.contents=null,!0):rl(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return Ro(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return fs(e)?!t&&Io(this.contents)?this.contents.value:this.contents:Ro(this.contents)?this.contents.getIn(e,t):void 0}has(e){return Ro(this.contents)?this.contents.has(e):!1}hasIn(e){return fs(e)?this.contents!==void 0:Ro(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=ds(this.schema,[e],t):rl(this.contents)&&this.contents.set(e,t)}setIn(e,t){fs(e)?this.contents=t:this.contents==null?this.contents=ds(this.schema,Array.from(e),t):rl(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e==`number`&&(e=String(e));let n;switch(e){case`1.1`:this.directives?this.directives.yaml.version=`1.1`:this.directives=new Zo({version:`1.1`}),n={resolveKnownTags:!1,schema:`yaml-1.1`};break;case`1.2`:case`next`:this.directives?this.directives.yaml.version=e:this.directives=new Zo({version:e}),n={resolveKnownTags:!0,schema:`core`};break;case null:this.directives&&delete this.directives,n=null;break;default:{let t=JSON.stringify(e);throw Error(`Expected '1.1', '1.2' or null as first argument, but found: ${t}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(n)this.schema=new el(Object.assign(n,t));else throw Error(`With a null YAML version, the { schema: Schema } option is required`)}toJS({json:e,jsonArg:t,mapAsMap:n,maxAliasCount:r,onAnchor:i,reviver:a}={}){let o={anchors:new Map,doc:this,keep:!e,mapAsMap:n===!0,mapKeyWarned:!1,maxAliasCount:typeof r==`number`?r:100},s=rs(this.contents,t??``,o);if(typeof i==`function`)for(let{count:e,res:t}of o.anchors.values())i(t,e);return typeof a==`function`?ns(a,{"":s},``,s):s}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw Error(`Document with errors cannot be stringified`);if(`indent`in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){let t=JSON.stringify(e.indent);throw Error(`"indent" option must be a positive integer, not ${t}`)}return tl(this,e)}};function rl(e){if(Ro(e))return!0;throw Error(`Expected a YAML collection as document contents`)}var il=class extends Error{constructor(e,t,n,r){super(),this.name=e,this.code=n,this.message=r,this.pos=t}},al=class extends il{constructor(e,t,n){super(`YAMLParseError`,e,t,n)}},ol=class extends il{constructor(e,t,n){super(`YAMLWarning`,e,t,n)}},sl=(e,t)=>n=>{if(n.pos[0]===-1)return;n.linePos=n.pos.map(e=>t.linePos(e));let{line:r,col:i}=n.linePos[0];n.message+=` at line ${r}, column ${i}`;let a=i-1,o=e.substring(t.lineStarts[r-1],t.lineStarts[r]).replace(/[\n\r]+$/,``);if(a>=60&&o.length>80){let e=Math.min(a-39,o.length-79);o=`…`+o.substring(e),a-=e-1}if(o.length>80&&(o=o.substring(0,79)+`…`),r>1&&/^ *$/.test(o.substring(0,a))){let n=e.substring(t.lineStarts[r-2],t.lineStarts[r-1]);n.length>80&&(n=n.substring(0,79)+`…
`),o=n+o}if(/[^ ]/.test(o)){let e=1,t=n.linePos[1];t?.line===r&&t.col>i&&(e=Math.max(1,Math.min(t.col-i,80-a)));let s=` `.repeat(a)+`^`.repeat(e);n.message+=`:\n\n${o}\n${s}\n`}};function cl(e,{flow:t,indicator:n,next:r,offset:i,onError:a,parentIndent:o,startOnNewline:s}){let c=!1,l=s,u=s,d=``,f=``,p=!1,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null;for(let i of e)switch(m&&=(i.type!==`space`&&i.type!==`newline`&&i.type!==`comma`&&a(i.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),!1),h&&=(l&&i.type!==`comment`&&i.type!==`newline`&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),null),i.type){case`space`:!t&&(n!==`doc-start`||r?.type!==`flow-collection`)&&i.source.includes(`	`)&&(h=i),u=!0;break;case`comment`:{u||a(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let e=i.source.substring(1)||` `;d?d+=f+e:d=e,f=``,l=!1;break}case`newline`:l?d?d+=i.source:b&&n===`seq-item-ind`||(c=!0):f+=i.source,l=!0,p=!0,(g||_)&&(v=i),u=!0;break;case`anchor`:g&&a(i,`MULTIPLE_ANCHORS`,`A node can have at most one anchor`),i.source.endsWith(`:`)&&a(i.offset+i.source.length-1,`BAD_ALIAS`,`Anchor ending in : is ambiguous`,!0),g=i,x??=i.offset,l=!1,u=!1,m=!0;break;case`tag`:_&&a(i,`MULTIPLE_TAGS`,`A node can have at most one tag`),_=i,x??=i.offset,l=!1,u=!1,m=!0;break;case n:(g||_)&&a(i,`BAD_PROP_ORDER`,`Anchors and tags must be after the ${i.source} indicator`),b&&a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.source} in ${t??`collection`}`),b=i,l=n===`seq-item-ind`||n===`explicit-key-ind`,u=!1;break;case`comma`:if(t){y&&a(i,`UNEXPECTED_TOKEN`,`Unexpected , in ${t}`),y=i,l=!1,u=!1;break}default:a(i,`UNEXPECTED_TOKEN`,`Unexpected ${i.type} token`),l=!1,u=!1}let S=e[e.length-1],ee=S?S.offset+S.source.length:i;return m&&r&&r.type!==`space`&&r.type!==`newline`&&r.type!==`comma`&&(r.type!==`scalar`||r.source!==``)&&a(r.offset,`MISSING_CHAR`,`Tags and anchors must be separated from the next token by white space`),h&&(l&&h.indent<=o||r?.type===`block-map`||r?.type===`block-seq`)&&a(h,`TAB_AS_INDENT`,`Tabs are not allowed as indentation`),{comma:y,found:b,spaceBefore:c,comment:d,hasNewline:p,anchor:g,tag:_,newlineAfterProp:v,end:ee,start:x??ee}}function ll(e){if(!e)return null;switch(e.type){case`alias`:case`scalar`:case`double-quoted-scalar`:case`single-quoted-scalar`:if(e.source.includes(`
`))return!0;if(e.end){for(let t of e.end)if(t.type===`newline`)return!0}return!1;case`flow-collection`:for(let t of e.items){for(let e of t.start)if(e.type===`newline`)return!0;if(t.sep){for(let e of t.sep)if(e.type===`newline`)return!0}if(ll(t.key)||ll(t.value))return!0}return!1;default:return!0}}function ul(e,t,n){if(t?.type===`flow-collection`){let r=t.end[0];r.indent===e&&(r.source===`]`||r.source===`}`)&&ll(t)&&n(r,`BAD_INDENT`,`Flow end indicator should be more indented than parent`,!0)}}function dl(e,t,n){let{uniqueKeys:r}=e.options;if(r===!1)return!1;let i=typeof r==`function`?r:(e,t)=>e===t||Io(e)&&Io(t)&&e.value===t.value;return t.some(e=>i(e.key,n))}var fl=`All mapping items must start at the same column`;function pl({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??$s)(n.schema);n.atRoot&&=!1;let s=r.offset,c=null;for(let a of r.items){let{start:l,key:u,sep:d,value:f}=a,p=cl(l,{indicator:`explicit-key-ind`,next:u??d?.[0],offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0}),m=!p.found;if(m){if(u&&(u.type===`block-seq`?i(s,`BLOCK_AS_IMPLICIT_KEY`,`A block sequence may not be used as an implicit map key`):`indent`in u&&u.indent!==r.indent&&i(s,`BAD_INDENT`,fl)),!p.anchor&&!p.tag&&!d){c=p.end,p.comment&&(o.comment?o.comment+=`
`+p.comment:o.comment=p.comment);continue}(p.newlineAfterProp||ll(u))&&i(u??l[l.length-1],`MULTILINE_IMPLICIT_KEY`,`Implicit keys need to be on a single line`)}else p.found?.indent!==r.indent&&i(s,`BAD_INDENT`,fl);n.atKey=!0;let h=p.end,g=u?e(n,u,p,i):t(n,h,l,null,p,i);n.schema.compat&&ul(r.indent,u,i),n.atKey=!1,dl(n,o.items,g)&&i(h,`DUPLICATE_KEY`,`Map keys must be unique`);let _=cl(d??[],{indicator:`map-value-ind`,next:f,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!u||u.type===`block-scalar`});if(s=_.end,_.found){m&&(f?.type===`block-map`&&!_.hasNewline&&i(s,`BLOCK_AS_IMPLICIT_KEY`,`Nested mappings are not allowed in compact mappings`),n.options.strict&&p.start<_.found.offset-1024&&i(g.range,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit block mapping key`));let c=f?e(n,f,_,i):t(n,s,d,null,_,i);n.schema.compat&&ul(r.indent,f,i),s=c.range[2];let l=new qs(g,c);n.options.keepSourceTokens&&(l.srcToken=a),o.items.push(l)}else{m&&i(g.range,`MISSING_CHAR`,`Implicit map keys need to be followed by map values`),_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let e=new qs(g);n.options.keepSourceTokens&&(e.srcToken=a),o.items.push(e)}}return c&&c<s&&i(c,`IMPOSSIBLE`,`Map comment with trailing content`),o.range=[r.offset,s,c??s],o}function ml({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=new((a?.nodeClass)??tc)(n.schema);n.atRoot&&=!1,n.atKey&&=!1;let s=r.offset,c=null;for(let{start:a,value:l}of r.items){let u=cl(a,{indicator:`seq-item-ind`,next:l,offset:s,onError:i,parentIndent:r.indent,startOnNewline:!0});if(!u.found){if(u.anchor||u.tag||l)l?.type===`block-seq`?i(u.end,`BAD_INDENT`,`All sequence items must start at the same column`):i(s,`MISSING_CHAR`,`Sequence item without - indicator`);else{c=u.end,u.comment&&(o.comment=u.comment);continue}}let d=l?e(n,l,u,i):t(n,u.end,a,null,u,i);n.schema.compat&&ul(r.indent,l,i),s=d.range[2],o.items.push(d)}return o.range=[r.offset,s,c??s],o}function hl(e,t,n,r){let i=``;if(e){let a=!1,o=``;for(let s of e){let{source:e,type:c}=s;switch(c){case`space`:a=!0;break;case`comment`:{n&&!a&&r(s,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`);let t=e.substring(1)||` `;i?i+=o+t:i=t,o=``;break}case`newline`:i&&(o+=e),a=!0;break;default:r(s,`UNEXPECTED_TOKEN`,`Unexpected ${c} at node end`)}t+=e.length}}return{comment:i,offset:t}}var gl=`Block collections are not allowed within flow collections`,_l=e=>e&&(e.type===`block-map`||e.type===`block-seq`);function vl({composeNode:e,composeEmptyNode:t},n,r,i,a){let o=r.start.source===`{`,s=o?`flow map`:`flow sequence`,c=new((a?.nodeClass)??(o?$s:tc))(n.schema);c.flow=!0;let l=n.atRoot;l&&(n.atRoot=!1),n.atKey&&=!1;let u=r.offset+r.start.source.length;for(let a=0;a<r.items.length;++a){let l=r.items[a],{start:d,key:f,sep:p,value:m}=l,h=cl(d,{flow:s,indicator:`explicit-key-ind`,next:f??p?.[0],offset:u,onError:i,parentIndent:r.indent,startOnNewline:!1});if(!h.found){if(!h.anchor&&!h.tag&&!p&&!m){a===0&&h.comma?i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`):a<r.items.length-1&&i(h.start,`UNEXPECTED_TOKEN`,`Unexpected empty item in ${s}`),h.comment&&(c.comment?c.comment+=`
`+h.comment:c.comment=h.comment),u=h.end;continue}!o&&n.options.strict&&ll(f)&&i(f,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`)}if(a===0)h.comma&&i(h.comma,`UNEXPECTED_TOKEN`,`Unexpected , in ${s}`);else if(h.comma||i(h.start,`MISSING_CHAR`,`Missing , between ${s} items`),h.comment){let e=``;e:for(let t of d)switch(t.type){case`comma`:case`space`:break;case`comment`:e=t.source.substring(1);break e;default:break e}if(e){let t=c.items[c.items.length-1];Fo(t)&&(t=t.value??t.key),t.comment?t.comment+=`
`+e:t.comment=e,h.comment=h.comment.substring(e.length+1)}}if(!o&&!p&&!h.found){let r=m?e(n,m,h,i):t(n,h.end,p,null,h,i);c.items.push(r),u=r.range[2],_l(m)&&i(r.range,`BLOCK_IN_FLOW`,gl)}else{n.atKey=!0;let a=h.end,g=f?e(n,f,h,i):t(n,a,d,null,h,i);_l(f)&&i(g.range,`BLOCK_IN_FLOW`,gl),n.atKey=!1;let _=cl(p??[],{flow:s,indicator:`map-value-ind`,next:m,offset:g.range[2],onError:i,parentIndent:r.indent,startOnNewline:!1});if(_.found){if(!o&&!h.found&&n.options.strict){if(p)for(let e of p){if(e===_.found)break;if(e.type===`newline`){i(e,`MULTILINE_IMPLICIT_KEY`,`Implicit keys of flow sequence pairs need to be on a single line`);break}}h.start<_.found.offset-1024&&i(_.found,`KEY_OVER_1024_CHARS`,`The : indicator must be at most 1024 chars after the start of an implicit flow sequence key`)}}else m&&(`source`in m&&m.source?.[0]===`:`?i(m,`MISSING_CHAR`,`Missing space after : in ${s}`):i(_.start,`MISSING_CHAR`,`Missing , or : between ${s} items`));let v=m?e(n,m,_,i):_.found?t(n,_.end,p,null,_,i):null;v?_l(m)&&i(v.range,`BLOCK_IN_FLOW`,gl):_.comment&&(g.comment?g.comment+=`
`+_.comment:g.comment=_.comment);let y=new qs(g,v);if(n.options.keepSourceTokens&&(y.srcToken=l),o){let e=c;dl(n,e.items,g)&&i(a,`DUPLICATE_KEY`,`Map keys must be unique`),e.items.push(y)}else{let e=new $s(n.schema);e.flow=!0,e.items.push(y);let t=(v??g).range;e.range=[g.range[0],t[1],t[2]],c.items.push(e)}u=v?v.range[2]:_.end}}let d=o?`}`:`]`,[f,...p]=r.end,m=u;if(f?.source===d)m=f.offset+f.source.length;else{let e=s[0].toUpperCase()+s.substring(1),t=l?`${e} must end with a ${d}`:`${e} in block collection must be sufficiently indented and end with a ${d}`;i(u,l?`MISSING_CHAR`:`BAD_INDENT`,t),f&&f.source.length!==1&&p.unshift(f)}if(p.length>0){let e=hl(p,m,n.options.strict,i);e.comment&&(c.comment?c.comment+=`
`+e.comment:c.comment=e.comment),c.range=[r.offset,m,e.offset]}else c.range=[r.offset,m,m];return c}function yl(e,t,n,r,i,a){let o=n.type===`block-map`?pl(e,t,n,r,a):n.type===`block-seq`?ml(e,t,n,r,a):vl(e,t,n,r,a),s=o.constructor;return i===`!`||i===s.tagName?(o.tag=s.tagName,o):(i&&(o.tag=i),o)}function bl(e,t,n,r,i){let a=r.tag,o=a?t.directives.tagName(a.source,e=>i(a,`TAG_RESOLVE_FAILED`,e)):null;if(n.type===`block-seq`){let{anchor:e,newlineAfterProp:t}=r,n=e&&a?e.offset>a.offset?e:a:e??a;n&&(!t||t.offset<n.offset)&&i(n,`MISSING_CHAR`,`Missing newline after block sequence props`)}let s=n.type===`block-map`?`map`:n.type===`block-seq`?`seq`:n.start.source===`{`?`map`:`seq`;if(!a||!o||o===`!`||o===$s.tagName&&s===`map`||o===tc.tagName&&s===`seq`)return yl(e,t,n,i,o);let c=t.schema.tags.find(e=>e.tag===o&&e.collection===s);if(!c){let r=t.schema.knownTags[o];if(r?.collection===s)t.schema.tags.push(Object.assign({},r,{default:!1})),c=r;else return r?i(a,`BAD_COLLECTION_TYPE`,`${r.tag} used for ${s} collection, but expects ${r.collection??`scalar`}`,!0):i(a,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${o}`,!0),yl(e,t,n,i,o)}let l=yl(e,t,n,i,o,c),u=c.resolve?.(l,e=>i(a,`TAG_RESOLVE_FAILED`,e),t.options)??l,d=zo(u)?u:new Z(u);return d.range=l.range,d.tag=o,c?.format&&(d.format=c.format),d}function xl(e,t,n){let r=t.offset,i=Sl(t,e.options.strict,n);if(!i)return{value:``,type:null,comment:``,range:[r,r,r]};let a=i.mode===`>`?Z.BLOCK_FOLDED:Z.BLOCK_LITERAL,o=t.source?Cl(t.source):[],s=o.length;for(let e=o.length-1;e>=0;--e){let t=o[e][1];if(t===``||t===`\r`)s=e;else break}if(s===0){let e=i.chomp===`+`&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):``,n=r+i.length;return t.source&&(n+=t.source.length),{value:e,type:a,comment:i.comment,range:[r,n,n]}}let c=t.indent+i.indent,l=t.offset+i.length,u=0;for(let t=0;t<s;++t){let[r,a]=o[t];if(a===``||a===`\r`)i.indent===0&&r.length>c&&(c=r.length);else{r.length<c&&n(l+r.length,`MISSING_CHAR`,`Block scalars with more-indented leading empty lines must use an explicit indentation indicator`),i.indent===0&&(c=r.length),u=t,c===0&&!e.atRoot&&n(l,`BAD_INDENT`,`Block scalar values in collections must be indented`);break}l+=r.length+a.length+1}for(let e=o.length-1;e>=s;--e)o[e][0].length>c&&(s=e+1);let d=``,f=``,p=!1;for(let e=0;e<u;++e)d+=o[e][0].slice(c)+`
`;for(let e=u;e<s;++e){let[t,r]=o[e];l+=t.length+r.length+1;let s=r[r.length-1]===`\r`;if(s&&(r=r.slice(0,-1)),r&&t.length<c){let e=`Block scalar lines must not be less indented than their ${i.indent?`explicit indentation indicator`:`first line`}`;n(l-r.length-(s?2:1),`BAD_INDENT`,e),t=``}a===Z.BLOCK_LITERAL?(d+=f+t.slice(c)+r,f=`
`):t.length>c||r[0]===`	`?(f===` `?f=`
`:!p&&f===`
`&&(f=`

`),d+=f+t.slice(c)+r,f=`
`,p=!0):r===``?f===`
`?d+=`
`:f=`
`:(d+=f+r,f=` `,p=!1)}switch(i.chomp){case`-`:break;case`+`:for(let e=s;e<o.length;++e)d+=`
`+o[e][0].slice(c);d[d.length-1]!==`
`&&(d+=`
`);break;default:d+=`
`}let m=r+i.length+t.source.length;return{value:d,type:a,comment:i.comment,range:[r,m,m]}}function Sl({offset:e,props:t},n,r){if(t[0].type!==`block-scalar-header`)return r(t[0],`IMPOSSIBLE`,`Block scalar header not found`),null;let{source:i}=t[0],a=i[0],o=0,s=``,c=-1;for(let t=1;t<i.length;++t){let n=i[t];if(!s&&(n===`-`||n===`+`))s=n;else{let r=Number(n);!o&&r?o=r:c===-1&&(c=e+t)}}c!==-1&&r(c,`UNEXPECTED_TOKEN`,`Block scalar header includes extra characters: ${i}`);let l=!1,u=``,d=i.length;for(let e=1;e<t.length;++e){let i=t[e];switch(i.type){case`space`:l=!0;case`newline`:d+=i.source.length;break;case`comment`:n&&!l&&r(i,`MISSING_CHAR`,`Comments must be separated from other tokens by white space characters`),d+=i.source.length,u=i.source.substring(1);break;case`error`:r(i,`UNEXPECTED_TOKEN`,i.message),d+=i.source.length;break;default:{r(i,`UNEXPECTED_TOKEN`,`Unexpected token in block scalar header: ${i.type}`);let e=i.source;e&&typeof e==`string`&&(d+=e.length)}}}return{mode:a,indent:o,chomp:s,comment:u,length:d}}function Cl(e){let t=e.split(/\n( *)/),n=t[0],r=n.match(/^( *)/),i=[r?.[1]?[r[1],n.slice(r[1].length)]:[``,n]];for(let e=1;e<t.length;e+=2)i.push([t[e],t[e+1]]);return i}function wl(e,t,n){let{offset:r,type:i,source:a,end:o}=e,s,c,l=(e,t,i)=>n(r+e,t,i);switch(i){case`scalar`:s=Z.PLAIN,c=Tl(a,l);break;case`single-quoted-scalar`:s=Z.QUOTE_SINGLE,c=El(a,l);break;case`double-quoted-scalar`:s=Z.QUOTE_DOUBLE,c=Ol(a,l);break;default:return n(e,`UNEXPECTED_TOKEN`,`Expected a flow scalar value, but found: ${i}`),{value:``,type:null,comment:``,range:[r,r+a.length,r+a.length]}}let u=r+a.length,d=hl(o,u,t,n);return{value:c,type:s,comment:d.comment,range:[r,u,d.offset]}}function Tl(e,t){let n=``;switch(e[0]){case`	`:n=`a tab character`;break;case`,`:n=`flow indicator character ,`;break;case`%`:n=`directive indicator character %`;break;case`|`:case`>`:n=`block scalar indicator ${e[0]}`;break;case`@`:case"`":n=`reserved character ${e[0]}`}return n&&t(0,`BAD_SCALAR_START`,`Plain value cannot start with ${n}`),Dl(e)}function El(e,t){return(e[e.length-1]!==`'`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing 'quote`),Dl(e.slice(1,-1)).replace(/''/g,`'`)}function Dl(e){let t=/(.*?)\r?\n/sy,n=t.exec(e);if(!n)return e;let r,i;try{r=RegExp(`(?<![ 	])[ 	]+$`),i=RegExp(`^[ 	]+|(?<![ 	])[ 	]+$`,`g`)}catch{r=/[ \t]+$/,i=/^[ \t]+|[ \t]+$/g}let a=n[1].replace(r,``),o=` `,s=t.lastIndex;for(;n=t.exec(e);){let e=n[1].replace(i,``);e===``?o===`
`?a+=o:o=`
`:(a+=o+e,o=` `),s=t.lastIndex}let c=/[ \t]*(.*)/sy;return c.lastIndex=s,n=c.exec(e),a+o+(n?.[1]??``)}function Ol(e,t){let n=``;for(let r=1;r<e.length-1;++r){let i=e[r];if(i!==`\r`||e[r+1]!==`
`){if(i===`
`){let{fold:t,offset:i}=kl(e,r);n+=t,r=i}else if(i===`\\`){let i=e[++r],a=Al[i];if(a)n+=a;else if(i===`
`)for(i=e[r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`\r`&&e[r+1]===`
`)for(i=e[++r+1];i===` `||i===`	`;)i=e[++r+1];else if(i===`x`||i===`u`||i===`U`){let a=i===`x`?2:i===`u`?4:8;n+=jl(e,r+1,a,t),r+=a}else{let i=e.substr(r-1,2);t(r-1,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),n+=i}}else if(i===` `||i===`	`){let t=r,a=e[r+1];for(;a===` `||a===`	`;)a=e[++r+1];a!==`
`&&(a!==`\r`||e[r+2]!==`
`)&&(n+=r>t?e.slice(t,r+1):i)}else n+=i}}return(e[e.length-1]!==`"`||e.length===1)&&t(e.length,`MISSING_CHAR`,`Missing closing "quote`),n}function kl(e,t){let n=``,r=e[t+1];for(;(r===` `||r===`	`||r===`
`||r===`\r`)&&(r!==`\r`||e[t+2]===`
`);)r===`
`&&(n+=`
`),t+=1,r=e[t+1];return n||=` `,{fold:n,offset:t}}var Al={0:`\0`,a:`\x07`,b:`\b`,e:`\x1B`,f:`\f`,n:`
`,r:`\r`,t:`	`,v:`\v`,N:``,_:`\xA0`,L:`\u2028`,P:`\u2029`," ":` `,'"':`"`,"/":`/`,"\\":`\\`,"	":`	`};function jl(e,t,n,r){let i=e.substr(t,n),a=i.length===n&&/^[0-9a-fA-F]+$/.test(i)?parseInt(i,16):NaN;try{return String.fromCodePoint(a)}catch{let i=e.substr(t-2,n+2);return r(t-2,`BAD_DQ_ESCAPE`,`Invalid escape sequence ${i}`),i}}function Ml(e,t,n,r){let{value:i,type:a,comment:o,range:s}=t.type===`block-scalar`?xl(e,t,r):wl(t,e.options.strict,r),c=n?e.directives.tagName(n.source,e=>r(n,`TAG_RESOLVE_FAILED`,e)):null,l;l=e.options.stringKeys&&e.atKey?e.schema[ko]:c?Nl(e.schema,i,c,n,r):t.type===`scalar`?Pl(e,i,t,r):e.schema[ko];let u;try{let a=l.resolve(i,e=>r(n??t,`TAG_RESOLVE_FAILED`,e),e.options);u=Io(a)?a:new Z(a)}catch(e){let a=e instanceof Error?e.message:String(e);r(n??t,`TAG_RESOLVE_FAILED`,a),u=new Z(i)}return u.range=s,u.source=i,a&&(u.type=a),c&&(u.tag=c),l.format&&(u.format=l.format),o&&(u.comment=o),u}function Nl(e,t,n,r,i){if(n===`!`)return e[ko];let a=[];for(let t of e.tags)if(!t.collection&&t.tag===n){if(t.default&&t.test)a.push(t);else return t}for(let e of a)if(e.test?.test(t))return e;let o=e.knownTags[n];return o&&!o.collection?(e.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(i(r,`TAG_RESOLVE_FAILED`,`Unresolved tag: ${n}`,n!==`tag:yaml.org,2002:str`),e[ko])}function Pl({atKey:e,directives:t,schema:n},r,i,a){let o=n.tags.find(t=>(t.default===!0||e&&t.default===`key`)&&t.test?.test(r))||n[ko];if(n.compat){let e=n.compat.find(e=>e.default&&e.test?.test(r))??n[ko];o.tag!==e.tag&&a(i,`TAG_RESOLVE_FAILED`,`Value may be parsed as either ${t.tagString(o.tag)} or ${t.tagString(e.tag)}`,!0)}return o}function Fl(e,t,n){if(t){n??=t.length;for(let r=n-1;r>=0;--r){let n=t[r];switch(n.type){case`space`:case`comment`:case`newline`:e-=n.source.length;continue}for(n=t[++r];n?.type===`space`;)e+=n.source.length,n=t[++r];break}}return e}var Il={composeNode:Ll,composeEmptyNode:Rl};function Ll(e,t,n,r){let i=e.atKey,{spaceBefore:a,comment:o,anchor:s,tag:c}=n,l,u=!0;switch(t.type){case`alias`:l=zl(e,t,r),(s||c)&&r(t,`ALIAS_PROPS`,`An alias node must not specify any properties`);break;case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`block-scalar`:l=Ml(e,t,c,r),s&&(l.anchor=s.source.substring(1));break;case`block-map`:case`block-seq`:case`flow-collection`:try{l=bl(Il,e,t,n,r),s&&(l.anchor=s.source.substring(1))}catch(e){r(t,`RESOURCE_EXHAUSTION`,e instanceof Error?e.message:String(e))}break;default:r(t,`UNEXPECTED_TOKEN`,t.type===`error`?t.message:`Unsupported token (type: ${t.type})`),u=!1}return l??=Rl(e,t.offset,void 0,null,n,r),s&&l.anchor===``&&r(s,`BAD_ALIAS`,`Anchor cannot be an empty string`),i&&e.options.stringKeys&&(!Io(l)||typeof l.value!=`string`||l.tag&&l.tag!==`tag:yaml.org,2002:str`)&&r(c??t,`NON_STRING_KEY`,`With stringKeys, all keys must be strings`),a&&(l.spaceBefore=!0),o&&(t.type===`scalar`&&t.source===``?l.comment=o:l.commentBefore=o),e.options.keepSourceTokens&&u&&(l.srcToken=t),l}function Rl(e,t,n,r,{spaceBefore:i,comment:a,anchor:o,tag:s,end:c},l){let u=Ml(e,{type:`scalar`,offset:Fl(t,n,r),indent:-1,source:``},s,l);return o&&(u.anchor=o.source.substring(1),u.anchor===``&&l(o,`BAD_ALIAS`,`Anchor cannot be an empty string`)),i&&(u.spaceBefore=!0),a&&(u.comment=a,u.range[2]=c),u}function zl({options:e},{offset:t,source:n,end:r},i){let a=new as(n.substring(1));a.source===``&&i(t,`BAD_ALIAS`,`Alias cannot be an empty string`),a.source.endsWith(`:`)&&i(t+n.length-1,`BAD_ALIAS`,`Alias ending in : is ambiguous`,!0);let o=t+n.length,s=hl(r,o,e.strict,i);return a.range=[t,o,s.offset],s.comment&&(a.comment=s.comment),a}function Bl(e,t,{offset:n,start:r,value:i,end:a},o){let s=new nl(void 0,Object.assign({_directives:t},e)),c={atKey:!1,atRoot:!0,directives:s.directives,options:s.options,schema:s.schema},l=cl(r,{indicator:`doc-start`,next:i??a?.[0],offset:n,onError:o,parentIndent:0,startOnNewline:!0});l.found&&(s.directives.docStart=!0,i&&(i.type===`block-map`||i.type===`block-seq`)&&!l.hasNewline&&o(l.end,`MISSING_CHAR`,`Block collection cannot start on same line with directives-end marker`)),s.contents=i?Ll(c,i,l,o):Rl(c,l.end,r,null,l,o);let u=s.contents.range[2],d=hl(a,u,!1,o);return d.comment&&(s.comment=d.comment),s.range=[n,u,d.offset],s}function Vl(e){if(typeof e==`number`)return[e,e+1];if(Array.isArray(e))return e.length===2?e:[e[0],e[1]];let{offset:t,source:n}=e;return[t,t+(typeof n==`string`?n.length:1)]}function Hl(e){let t=``,n=!1,r=!1;for(let i=0;i<e.length;++i){let a=e[i];switch(a[0]){case`#`:t+=(t===``?``:r?`

`:`
`)+(a.substring(1)||` `),n=!0,r=!1;break;case`%`:e[i+1]?.[0]!==`#`&&(i+=1),n=!1;break;default:n||(r=!0),n=!1}}return{comment:t,afterEmptyLine:r}}var Ul=class{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(e,t,n,r)=>{let i=Vl(e);r?this.warnings.push(new ol(i,t,n)):this.errors.push(new al(i,t,n))},this.directives=new Zo({version:e.version||`1.2`}),this.options=e}decorate(e,t){let{comment:n,afterEmptyLine:r}=Hl(this.prelude);if(n){let i=e.contents;if(t)e.comment=e.comment?`${e.comment}\n${n}`:n;else if(r||e.directives.docStart||!i)e.commentBefore=n;else if(Ro(i)&&!i.flow&&i.items.length>0){let e=i.items[0];Fo(e)&&(e=e.key);let t=e.commentBefore;e.commentBefore=t?`${n}\n${t}`:n}else{let e=i.commentBefore;i.commentBefore=e?`${n}\n${e}`:n}}if(t){for(let t=0;t<this.errors.length;++t)e.errors.push(this.errors[t]);for(let t=0;t<this.warnings.length;++t)e.warnings.push(this.warnings[t])}else e.errors=this.errors,e.warnings=this.warnings;this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Hl(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,n=-1){for(let t of e)yield*this.next(t);yield*this.end(t,n)}*next(e){switch(e.type){case`directive`:this.directives.add(e.source,(t,n,r)=>{let i=Vl(e);i[0]+=t,this.onError(i,`BAD_DIRECTIVE`,n,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case`document`:{let t=Bl(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,`MISSING_CHAR`,`Missing directives-end/doc-start indicator line`),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case`byte-order-mark`:case`space`:break;case`comment`:case`newline`:this.prelude.push(e.source);break;case`error`:{let t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,n=new al(Vl(e),`UNEXPECTED_TOKEN`,t);this.atDirectives||!this.doc?this.errors.push(n):this.doc.errors.push(n);break}case`doc-end`:{if(!this.doc){this.errors.push(new al(Vl(e),`UNEXPECTED_TOKEN`,`Unexpected doc-end without preceding document`));break}this.doc.directives.docEnd=!0;let t=hl(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){let e=this.doc.comment;this.doc.comment=e?`${e}\n${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new al(Vl(e),`UNEXPECTED_TOKEN`,`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){let e=new nl(void 0,Object.assign({_directives:this.directives},this.options));this.atDirectives&&this.onError(t,`MISSING_CHAR`,`Missing directives-end indicator line`),e.range=[0,t,t],this.decorate(e,!1),yield e}}},Wl=Symbol(`break visit`),Gl=Symbol(`skip children`),Kl=Symbol(`remove item`);function ql(e,t){`type`in e&&e.type===`document`&&(e={start:e.start,value:e.value}),Jl(Object.freeze([]),e,t)}ql.BREAK=Wl,ql.SKIP=Gl,ql.REMOVE=Kl,ql.itemAtPath=(e,t)=>{let n=e;for(let[e,r]of t){let t=n?.[e];if(t&&`items`in t)n=t.items[r];else return}return n},ql.parentCollection=(e,t)=>{let n=ql.itemAtPath(e,t.slice(0,-1)),r=t[t.length-1][0],i=n?.[r];if(i&&`items`in i)return i;throw Error(`Parent collection not found`)};function Jl(e,t,n){let r=n(t,e);if(typeof r==`symbol`)return r;for(let i of[`key`,`value`]){let a=t[i];if(a&&`items`in a){for(let t=0;t<a.items.length;++t){let r=Jl(Object.freeze(e.concat([[i,t]])),a.items[t],n);if(typeof r==`number`)t=r-1;else if(r===Wl)return Wl;else r===Kl&&(a.items.splice(t,1),--t)}typeof r==`function`&&i===`key`&&(r=r(t,e))}}return typeof r==`function`?r(t,e):r}function Yl(e){switch(e){case`﻿`:return`byte-order-mark`;case``:return`doc-mode`;case``:return`flow-error-end`;case``:return`scalar`;case`---`:return`doc-start`;case`...`:return`doc-end`;case``:case`
`:case`\r
`:return`newline`;case`-`:return`seq-item-ind`;case`?`:return`explicit-key-ind`;case`:`:return`map-value-ind`;case`{`:return`flow-map-start`;case`}`:return`flow-map-end`;case`[`:return`flow-seq-start`;case`]`:return`flow-seq-end`;case`,`:return`comma`}switch(e[0]){case` `:case`	`:return`space`;case`#`:return`comment`;case`%`:return`directive-line`;case`*`:return`alias`;case`&`:return`anchor`;case`!`:return`tag`;case`'`:return`single-quoted-scalar`;case`"`:return`double-quoted-scalar`;case`|`:case`>`:return`block-scalar-header`}return null}function Xl(e){switch(e){case void 0:case` `:case`
`:case`\r`:case`	`:return!0;default:return!1}}var Zl=new Set(`0123456789ABCDEFabcdef`),Ql=new Set(`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()`),$l=new Set(`,[]{}`),eu=new Set(` ,[]{}
\r	`),tu=e=>!e||eu.has(e),nu=class{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer=``,this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!=`string`)throw TypeError(`source is not a string`);this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let n=this.next??`stream`;for(;n&&(t||this.hasChars(1));)n=yield*this.parseNext(n)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===` `||t===`	`;)t=this.buffer[++e];return!t||t===`#`||t===`
`||t===`\r`&&this.buffer[e+1]===`
`}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let n=0;for(;t===` `;)t=this.buffer[++n+e];if(t===`\r`){let t=this.buffer[n+e+1];if(t===`
`||!t&&!this.atEnd)return e+n+1}return t===`
`||n>=this.indentNext||!t&&!this.atEnd?e+n:-1}if(t===`-`||t===`.`){let t=this.buffer.substr(e,3);if((t===`---`||t===`...`)&&Xl(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!=`number`||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]===`\r`&&--e,this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case`stream`:return yield*this.parseStream();case`line-start`:return yield*this.parseLineStart();case`block-start`:return yield*this.parseBlockStart();case`doc`:return yield*this.parseDocument();case`flow`:return yield*this.parseFlowCollection();case`quoted-scalar`:return yield*this.parseQuotedScalar();case`block-scalar`:return yield*this.parseBlockScalar();case`plain-scalar`:return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext(`stream`);if(e[0]===`﻿`&&(yield*this.pushCount(1),e=e.substring(1)),e[0]===`%`){let t=e.length,n=e.indexOf(`#`);for(;n!==-1;){let r=e[n-1];if(r===` `||r===`	`){t=n-1;break}n=e.indexOf(`#`,n+1)}for(;;){let n=e[t-1];if(n===` `||n===`	`)--t;else break}let r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),`stream`}if(this.atLineEnd()){let t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),`stream`}return yield``,yield*this.parseLineStart()}*parseLineStart(){let e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext(`line-start`);if(e===`-`||e===`.`){if(!this.atEnd&&!this.hasChars(4))return this.setNext(`line-start`);let e=this.peek(3);if((e===`---`||e===`...`)&&Xl(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,e===`---`?`doc`:`stream`}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!Xl(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){let[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext(`block-start`);if((e===`-`||e===`?`||e===`:`)&&Xl(t)){let e=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=e,`block-start`}return`doc`}*parseDocument(){yield*this.pushSpaces(!0);let e=this.getLine();if(e===null)return this.setNext(`doc`);let t=yield*this.pushIndicators();switch(e[t]){case`#`:yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),`doc`;case`*`:return yield*this.pushUntil(tu),`doc`;case`"`:case`'`:return yield*this.parseQuotedScalar();case`|`:case`>`:return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,n=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=n=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);let r=this.getLine();if(r===null)return this.setNext(`flow`);if((n!==-1&&n<this.indentNext&&r[0]!==`#`||n===0&&(r.startsWith(`---`)||r.startsWith(`...`))&&Xl(r[3]))&&(n!==this.indentNext-1||this.flowLevel!==1||r[0]!==`]`&&r[0]!==`}`))return this.flowLevel=0,yield``,yield*this.parseLineStart();let i=0;for(;r[i]===`,`;)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return`flow`;case`#`:return yield*this.pushCount(r.length-i),`flow`;case`{`:case`[`:return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,`flow`;case`}`:case`]`:return yield*this.pushCount(1),this.flowKey=!0,--this.flowLevel,this.flowLevel?`flow`:`doc`;case`*`:return yield*this.pushUntil(tu),`flow`;case`"`:case`'`:return this.flowKey=!0,yield*this.parseQuotedScalar();case`:`:{let e=this.charAt(1);if(this.flowKey||Xl(e)||e===`,`)return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),`flow`}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){let e=this.charAt(0),t=this.buffer.indexOf(e,this.pos+1);if(e===`'`)for(;t!==-1&&this.buffer[t+1]===`'`;)t=this.buffer.indexOf(`'`,t+2);else for(;t!==-1;){let e=0;for(;this.buffer[t-1-e]===`\\`;)e+=1;if(e%2==0)break;t=this.buffer.indexOf(`"`,t+1)}let n=this.buffer.substring(0,t),r=n.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){let e=this.continueScalar(r+1);if(e===-1)break;r=n.indexOf(`
`,e)}r!==-1&&(t=r-(n[r-1]===`\r`?2:1))}if(t===-1){if(!this.atEnd)return this.setNext(`quoted-scalar`);t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?`flow`:`doc`}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){let t=this.buffer[++e];if(t===`+`)this.blockScalarKeep=!0;else if(t>`0`&&t<=`9`)this.blockScalarIndent=Number(t)-1;else if(t!==`-`)break}return yield*this.pushUntil(e=>Xl(e)||e===`#`)}*parseBlockScalar(){let e=this.pos-1,t=0,n;e:for(let r=this.pos;n=this.buffer[r];++r)switch(n){case` `:t+=1;break;case`
`:e=r,t=0;break;case`\r`:{let e=this.buffer[r+1];if(!e&&!this.atEnd)return this.setNext(`block-scalar`);if(e===`
`)break}default:break e}if(!n&&!this.atEnd)return this.setNext(`block-scalar`);if(t>=this.indentNext){this.indentNext=this.blockScalarIndent===-1?t:this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{let t=this.continueScalar(e+1);if(t===-1)break;e=this.buffer.indexOf(`
`,t)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext(`block-scalar`);e=this.buffer.length}}let r=e+1;for(n=this.buffer[r];n===` `;)n=this.buffer[++r];if(n===`	`){for(;n===`	`||n===` `||n===`\r`||n===`
`;)n=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let n=e-1,r=this.buffer[n];r===`\r`&&(r=this.buffer[--n]);let i=n;for(;r===` `;)r=this.buffer[--n];if(r===`
`&&n>=this.pos&&n+1+t>i)e=n;else break}while(1);return yield``,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){let e=this.flowLevel>0,t=this.pos-1,n=this.pos-1,r;for(;r=this.buffer[++n];)if(r===`:`){let r=this.buffer[n+1];if(Xl(r)||e&&$l.has(r))break;t=n}else if(Xl(r)){let i=this.buffer[n+1];if(r===`\r`&&(i===`
`?(n+=1,r=`
`,i=this.buffer[n+1]):t=n),i===`#`||e&&$l.has(i))break;if(r===`
`){let e=this.continueScalar(n+1);if(e===-1)break;n=Math.max(n,e-2)}}else{if(e&&$l.has(r))break;t=n}return!r&&!this.atEnd?this.setNext(`plain-scalar`):(yield``,yield*this.pushToIndex(t+1,!0),e?`flow`:`doc`)}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){let n=this.buffer.slice(this.pos,e);return n?(yield n,this.pos+=n.length,n.length):(t&&(yield``),0)}*pushIndicators(){let e=0;for(;;){switch(this.charAt(0)){case`!`:e+=yield*this.pushTag(),e+=yield*this.pushSpaces(!0);continue;case`&`:e+=yield*this.pushUntil(tu),e+=yield*this.pushSpaces(!0);continue;case`-`:case`?`:case`:`:{let t=this.flowLevel>0,n=this.charAt(1);if(Xl(n)||t&&$l.has(n)){t?this.flowKey&&=!1:this.indentNext=this.indentValue+1,e+=yield*this.pushCount(1),e+=yield*this.pushSpaces(!0);continue}}}break}return e}*pushTag(){if(this.charAt(1)===`<`){let e=this.pos+2,t=this.buffer[e];for(;!Xl(t)&&t!==`>`;)t=this.buffer[++e];return yield*this.pushToIndex(t===`>`?e+1:e,!1)}{let e=this.pos+1,t=this.buffer[e];for(;t;)if(Ql.has(t))t=this.buffer[++e];else if(t===`%`&&Zl.has(this.buffer[e+1])&&Zl.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){let e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e===`\r`&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,n;do n=this.buffer[++t];while(n===` `||e&&n===`	`);let r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,n=this.buffer[t];for(;!e(n);)n=this.buffer[++t];return yield*this.pushToIndex(t,!1)}},ru=class{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,n=this.lineStarts.length;for(;t<n;){let r=t+n>>1;this.lineStarts[r]<e?t=r+1:n=r}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};let r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}};function iu(e,t){for(let n=0;n<e.length;++n)if(e[n].type===t)return!0;return!1}function au(e){for(let t=0;t<e.length;++t)switch(e[t].type){case`space`:case`comment`:case`newline`:break;default:return t}return-1}function ou(e){switch(e?.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:case`flow-collection`:return!0;default:return!1}}function su(e){switch(e.type){case`document`:return e.start;case`block-map`:{let t=e.items[e.items.length-1];return t.sep??t.start}case`block-seq`:return e.items[e.items.length-1].start;default:return[]}}function cu(e){if(e.length===0)return[];let t=e.length;e:for(;--t>=0;)switch(e[t].type){case`doc-start`:case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:case`newline`:break e}for(;e[++t]?.type===`space`;);return e.splice(t,e.length)}function lu(e,t){if(t.length<1e5)Array.prototype.push.apply(e,t);else for(let n=0;n<t.length;++n)e.push(t[n])}function uu(e){if(e.start.type===`flow-seq-start`)for(let t of e.items)t.sep&&!t.value&&!iu(t.start,`explicit-key-ind`)&&!iu(t.sep,`map-value-ind`)&&(t.key&&(t.value=t.key),delete t.key,ou(t.value)?t.value.end?lu(t.value.end,t.sep):t.value.end=t.sep:lu(t.start,t.sep),delete t.sep)}var du=class{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source=``,this.type=``,this.lexer=new nu,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(let n of this.lexer.lex(e,t))yield*this.next(n);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}let t=Yl(e);if(!t){let t=`Not a YAML token: ${e}`;yield*this.pop({type:`error`,offset:this.offset,message:t,source:e}),this.offset+=e.length}else if(t===`scalar`)this.atNewLine=!1,this.atScalar=!0,this.type=`scalar`;else{switch(this.type=t,yield*this.step(),t){case`newline`:this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case`space`:this.atNewLine&&e[0]===` `&&(this.indent+=e.length);break;case`explicit-key-ind`:case`map-value-ind`:case`seq-item-ind`:this.atNewLine&&(this.indent+=e.length);break;case`doc-mode`:case`flow-error-end`:return;default:this.atNewLine=!1}this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){let e=this.peek(1);if(this.type===`doc-end`&&e?.type!==`doc-end`){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:`doc-end`,offset:this.offset,source:this.source})}else{if(!e)return yield*this.stream();switch(e.type){case`document`:return yield*this.document(e);case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return yield*this.scalar(e);case`block-scalar`:return yield*this.blockScalar(e);case`block-map`:return yield*this.blockMap(e);case`block-seq`:return yield*this.blockSequence(e);case`flow-collection`:return yield*this.flowCollection(e);case`doc-end`:return yield*this.documentEnd(e)}yield*this.pop()}}peek(e){return this.stack[this.stack.length-e]}*pop(e){let t=e??this.stack.pop();if(!t)yield{type:`error`,offset:this.offset,source:``,message:`Tried to pop an empty stack`};else if(this.stack.length===0)yield t;else{let e=this.peek(1);switch(t.type===`block-scalar`?t.indent=`indent`in e?e.indent:0:t.type===`flow-collection`&&e.type===`document`&&(t.indent=0),t.type===`flow-collection`&&uu(t),e.type){case`document`:e.value=t;break;case`block-scalar`:e.props.push(t);break;case`block-map`:{let n=e.items[e.items.length-1];if(n.value){e.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}if(n.sep)n.value=t;else{Object.assign(n,{key:t,sep:[]}),this.onKeyLine=!n.explicitKey;return}break}case`block-seq`:{let n=e.items[e.items.length-1];n.value?e.items.push({start:[],value:t}):n.value=t;break}case`flow-collection`:{let n=e.items[e.items.length-1];!n||n.value?e.items.push({start:[],key:t,sep:[]}):n.sep?n.value=t:Object.assign(n,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((e.type===`document`||e.type===`block-map`||e.type===`block-seq`)&&(t.type===`block-map`||t.type===`block-seq`)){let n=t.items[t.items.length-1];n&&!n.sep&&!n.value&&n.start.length>0&&au(n.start)===-1&&(t.indent===0||n.start.every(e=>e.type!==`comment`||e.indent<t.indent))&&(e.type===`document`?e.end=n.start:e.items.push({start:n.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case`directive-line`:yield{type:`directive`,offset:this.offset,source:this.source};return;case`byte-order-mark`:case`space`:case`comment`:case`newline`:yield this.sourceToken;return;case`doc-mode`:case`doc-start`:{let e={type:`document`,offset:this.offset,start:[]};this.type===`doc-start`&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case`doc-start`:au(e.start)===-1?e.start.push(this.sourceToken):(yield*this.pop(),yield*this.step());return;case`anchor`:case`tag`:case`space`:case`comment`:case`newline`:e.start.push(this.sourceToken);return}let t=this.startBlockValue(e);t?this.stack.push(t):yield{type:`error`,offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type===`map-value-ind`){let t=cu(su(this.peek(2))),n;e.end?(n=e.end,n.push(this.sourceToken),delete e.end):n=[this.sourceToken];let r={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:t,key:e,sep:n}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=r}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case`space`:case`comment`:case`newline`:e.props.push(this.sourceToken);return;case`scalar`:if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(this.onKeyLine=!1,t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){lu(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){let n=!this.onKeyLine&&this.indent===e.indent,r=n&&(t.sep||t.explicitKey)&&this.type!==`seq-item-ind`,i=[];if(r&&t.sep&&!t.value){let n=[];for(let r=0;r<t.sep.length;++r){let i=t.sep[r];switch(i.type){case`newline`:n.push(r);break;case`space`:break;case`comment`:i.indent>e.indent&&(n.length=0);break;default:n.length=0}}n.length>=2&&(i=t.sep.splice(n[1]))}switch(this.type){case`anchor`:case`tag`:r||t.value?(i.push(this.sourceToken),e.items.push({start:i}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`explicit-key-ind`:!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):r||t.value?(i.push(this.sourceToken),e.items.push({start:i,explicitKey:!0})):this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case`map-value-ind`:if(t.explicitKey){if(!t.sep){if(iu(t.start,`newline`))Object.assign(t,{key:null,sep:[this.sourceToken]});else{let e=cu(t.start);this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:null,sep:[this.sourceToken]}]})}}else if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(iu(t.sep,`map-value-ind`))this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:i,key:null,sep:[this.sourceToken]}]});else if(ou(t.key)&&!iu(t.sep,`newline`)){let e=cu(t.start),n=t.key,r=t.sep;r.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:e,key:n,sep:r}]})}else i.length>0?t.sep=t.sep.concat(i,this.sourceToken):t.sep.push(this.sourceToken)}else t.sep?t.value||r?e.items.push({start:i,key:null,sep:[this.sourceToken]}):iu(t.sep,`map-value-ind`)?this.stack.push({type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);r||t.value?(e.items.push({start:i,key:n,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(n):(Object.assign(t,{key:n,sep:[]}),this.onKeyLine=!0);return}default:{let r=this.startBlockValue(e);if(r){if(r.type===`block-seq`){if(!t.explicitKey&&t.sep&&!iu(t.sep,`newline`)){yield*this.pop({type:`error`,offset:this.offset,message:`Unexpected block-seq-ind on same line with key`,source:this.source});return}}else n&&e.items.push({start:i});this.stack.push(r);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){let t=e.items[e.items.length-1];switch(this.type){case`newline`:if(t.value){let n=`end`in t.value?t.value.end:void 0;(Array.isArray(n)?n[n.length-1]:void 0)?.type===`comment`?n?.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case`space`:case`comment`:if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){let n=e.items[e.items.length-2]?.value?.end;if(Array.isArray(n)){lu(n,t.start),n.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case`anchor`:case`tag`:if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case`seq-item-ind`:if(this.indent!==e.indent)break;t.value||iu(t.start,`seq-item-ind`)?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){let t=this.startBlockValue(e);if(t){this.stack.push(t);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){let t=e.items[e.items.length-1];if(this.type===`flow-error-end`){let e;do yield*this.pop(),e=this.peek(1);while(e?.type===`flow-collection`)}else if(e.end.length===0){switch(this.type){case`comma`:case`explicit-key-ind`:!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case`map-value-ind`:!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case`space`:case`comment`:case`newline`:case`anchor`:case`tag`:!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:{let n=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:n,sep:[]}):t.sep?this.stack.push(n):Object.assign(t,{key:n,sep:[]});return}case`flow-map-end`:case`flow-seq-end`:e.end.push(this.sourceToken);return}let n=this.startBlockValue(e);n?this.stack.push(n):(yield*this.pop(),yield*this.step())}else{let t=this.peek(2);if(t.type===`block-map`&&(this.type===`map-value-ind`&&t.indent===e.indent||this.type===`newline`&&!t.items[t.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type===`map-value-ind`&&t.type!==`flow-collection`){let n=cu(su(t));uu(e);let r=e.end.splice(1,e.end.length);r.push(this.sourceToken);let i={type:`block-map`,offset:e.offset,indent:e.indent,items:[{start:n,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let e=this.source.indexOf(`
`)+1;for(;e!==0;)this.onNewLine(this.offset+e),e=this.source.indexOf(`
`,e)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case`alias`:case`scalar`:case`single-quoted-scalar`:case`double-quoted-scalar`:return this.flowScalar(this.type);case`block-scalar-header`:return{type:`block-scalar`,offset:this.offset,indent:this.indent,props:[this.sourceToken],source:``};case`flow-map-start`:case`flow-seq-start`:return{type:`flow-collection`,offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case`seq-item-ind`:return{type:`block-seq`,offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case`explicit-key-ind`:{this.onKeyLine=!0;let t=cu(su(e));return t.push(this.sourceToken),{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,explicitKey:!0}]}}case`map-value-ind`:{this.onKeyLine=!0;let t=cu(su(e));return{type:`block-map`,offset:this.offset,indent:this.indent,items:[{start:t,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!==`comment`||this.indent<=t?!1:e.every(e=>e.type===`newline`||e.type===`space`)}*documentEnd(e){this.type!==`doc-mode`&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case`comma`:case`doc-start`:case`doc-end`:case`flow-seq-end`:case`flow-map-end`:case`map-value-ind`:yield*this.pop(),yield*this.step();break;case`newline`:this.onKeyLine=!1;default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type===`newline`&&(yield*this.pop())}}};function fu(e){let t=e.prettyErrors!==!1;return{lineCounter:e.lineCounter||t&&new ru||null,prettyErrors:t}}function pu(e,t={}){let{lineCounter:n,prettyErrors:r}=fu(t),i=new du(n?.addNewLine),a=new Ul(t),o=null;for(let t of a.compose(i.parse(e),!0,e.length))if(!o)o=t;else if(o.options.logLevel!==`silent`){o.errors.push(new al(t.range.slice(0,2),`MULTIPLE_DOCS`,`Source contains multiple documents; please use YAML.parseAllDocuments()`));break}return r&&n&&(o.errors.forEach(sl(e,n)),o.warnings.forEach(sl(e,n))),o}function mu(e,t,n){let r;typeof t==`function`?r=t:n===void 0&&t&&typeof t==`object`&&(n=t);let i=pu(e,n);if(!i)return null;if(i.warnings.forEach(e=>Ls(i.options.logLevel,e)),i.errors.length>0){if(i.options.logLevel!==`silent`)throw i.errors[0];i.errors=[]}return i.toJS(Object.assign({reviver:r},n))}var hu=()=>({flags:[]}),gu=(e,t)=>e.flags.includes(t);function _u(e,t,n){let r=new Set(n.flags),i=[],a=[...t];for(;a.length;){let t=a.shift();if(t.kind===`give`){if(!r.has(t.flag)){r.add(t.flag),a.push(...e.reactions[t.flag]??[]);for(let[n,i]of Object.entries(e.reactions)){let e=n.split(`+`);e.length>1&&e.includes(t.flag)&&e.every(e=>r.has(e))&&a.push(...i)}}}else t.kind===`ask`?i.push({kind:`ask`,answers:t.answers,after:a.splice(0)}):i.push(t)}return{state:{flags:[...r].sort()},shown:i}}var vu=(e,t,n)=>_u(e,n?[{kind:`give`,flag:n}]:[],t),yu=(e,t)=>_u(e,e.arrival,t);function bu(e,t){return e.options.map((e,t)=>({index:t,option:e,earned:e.requires.length>0})).filter(({option:e})=>e.requires.every(e=>gu(t,e))&&!(e.until&&gu(t,e.until)))}function xu(e,t,n,r){let i=e.things.find(e=>e.id===t);if(!i)throw Error(`Tingen "${t}" findes ikke i scenen "${e.id}"`);let a=bu(i,r).find(e=>e.index===n);if(!a)throw Error(`Valg ${n+1} ved "${t}" kan ikke vælges nu`);return Su(_u(e,a.option.steps,r),a.option.text)}function Su(e,t){let n=e.shown[0];return n?.kind===`line`&&n.speaker===`du`&&n.text===t?{...e,shown:e.shown.slice(1)}:e}function Cu(e,t,n,r,i=!1){let a=t.answers[n];if(!a)throw Error(`Svar ${n+1} findes ikke`);let o=a.again&&!i?[{kind:`ask`,answers:t.answers}]:[],s=a.again&&i?[]:t.after;return Su(_u(e,[...a.steps,...o,...s],r),a.text)}function wu(e,t){let n=t.shown.findIndex(e=>e.kind===`ask`),r=(n<0?t.shown:t.shown.slice(0,n)).some(e=>e.kind===`end`||e.kind===`go`&&e.give!==void 0&&e.to!==`kort`);if(n<0)return[{state:t.state,ended:r}];let i=t.shown[n];return i.answers.flatMap((n,a)=>wu(e,Cu(e,i,a,t.state,!0)).map(e=>({state:e.state,ended:e.ended||r})))}var Tu=4.5,Eu=`#0d0b1e`;function Du(e){let[t,n,r]=[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.03928?n/12.92:((n+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*r}function Ou(e,t){let[n,r]=[Du(e),Du(t)].sort((e,t)=>t-e);return(n+.05)/(r+.05)}var ku=5e3;function Au(e){return e.flatMap(e=>e.kind===`ask`?[e,...e.answers.flatMap(e=>Au(e.steps))]:[e])}var ju=e=>e.kind===`end`||e.kind===`go`&&e.give!==void 0&&e.to!==`kort`,Mu=e=>e.some(e=>e.kind!==`give`&&e.kind!==`place`),Nu=(e,t)=>t.flatMap(t=>[...t.exits.filter(t=>t.to===e.id&&t.give).map(e=>e.give),...[t.arrival,...Object.values(t.reactions),...t.things.flatMap(e=>e.options.map(e=>e.steps))].flatMap(Au).flatMap(t=>t.kind===`go`&&t.to===e.id&&t.give?[t.give]:[])]);function Pu(e,t=[]){let n=[],r=(t,n)=>`${e.id}, ${t}${n===void 0?``:`, valg ${n+1}`}`,i=(t,r)=>{for(let[a,o]of t.entries())if(o.kind!==`give`&&o.kind!==`place`&&o.kind!==`go`){if(o.kind===`ask`){let s=t[a-1];s?.kind===`line`&&s.speaker!==`du`&&s.text.length>74&&n.push(`${r}: spørgsmålet før "vælg" er på ${s.text.length} tegn, men står på én linje over svarene (højst 74). "${s.text.slice(0,40)}…"`),o.answers.length<2&&n.push(`${r}: "vælg" skal have mindst to svar`);let c=o.answers.filter(e=>!e.thing).length;c>4&&n.push(`${r}: "vælg" har ${c} svar, men der er kun plads til 4`),o.answers.forEach((t,a)=>{t.thing&&!e.things.some(e=>e.id===t.thing)&&n.push(`${r}, svar ${a+1}: "på: ${t.thing}" peger på noget, der ikke står under "ting"`),t.text.length>64&&n.push(`${r}, svar ${a+1}: "${t.text}" er for langt (højst 64 tegn)`),Mu(t.steps)||n.push(`${r}, svar ${a+1}: der sker ingenting at se, når man svarer "${t.text}"`),i(t.steps,`${r}, svar ${a+1}`)})}else o.text.length>140&&n.push(`${r}: teksten er på ${o.text.length} tegn og kan ikke stå i replikfeltet (højst 140). Del den i to trin. "${o.text.slice(0,40)}…"`),o.kind===`line`&&o.speaker!==`du`&&!e.people[o.speaker]&&n.push(`${r}: "${o.speaker}" taler, men står ikke under "personer"`)}};i(e.arrival,`${e.id}, ankomst`);for(let[t,n]of Object.entries(e.reactions))i(n,`${e.id}, når "${t}"`);for(let t of Object.values(e.people)){let r=Ou(t.color,Eu);r<4.5&&n.push(`${e.id}, person "${t.id}": farven ${t.color} er for mørk til navnet på replikfeltet (kontrast ${r.toFixed(1)}, mindst ${Tu})`)}for(let t of e.things){let[a,o,s,c]=t.rect;(s<44||c<44)&&n.push(`${r(t.id)}: feltet er ${s} × ${c} og for lille at ramme (mindst 44 × 44)`),(a<0||o<0||a+s>960||o+c>444)&&n.push(`${r(t.id)}: feltet rækker uden for scenen eller ned under replikfeltet (scenen er 960 × 444)`),t.options.length===0&&n.push(`${r(t.id)}: har ingen valg`),t.leave&&!e.people[t.id]&&n.push(`${r(t.id)}: "farvel" hører til en person, man kan tale med. En ting lukkes bare`),t.leave&&t.leave.length>32&&n.push(`${r(t.id)}: "farvel" er på ${t.leave.length} tegn og for langt (højst 32)`),t.options.forEach((a,o)=>{let s=e.people[t.id]?64:32;a.text.length>s&&n.push(`${r(t.id,o)}: "${a.text}" er for langt til menuen (højst ${s} tegn)`),Mu(a.steps)||n.push(`${r(t.id,o)}: der sker ingenting at se, når man vælger "${a.text}". Et valg skal vise mindst én tanke eller replik`),a.because&&a.because.length>20&&n.push(`${r(t.id,o)}: mærkaten "${a.because}" er for lang til menuen (højst 20 tegn)`),a.requires.length===0&&a.because&&n.push(`${r(t.id,o)}: "${a.text}" har "fordi", men kræver ikke noget`),a.from&&!e.people[a.from]&&n.push(`${r(t.id,o)}: "hørt: ${a.from}" er ikke en person i scenen`),a.from&&a.requires.length===0&&n.push(`${r(t.id,o)}: "${a.text}" har "hørt", men kræver ikke noget`),i(a.steps,r(t.id,o))})}e.things.forEach((t,i)=>e.things.slice(i+1).forEach(e=>{let i=Math.min(t.rect[0]+t.rect[2],e.rect[0]+e.rect[2])-Math.max(t.rect[0],e.rect[0]),a=Math.min(t.rect[1]+t.rect[3],e.rect[1]+e.rect[3])-Math.max(t.rect[1],e.rect[1]);if(i<=0||a<=0)return;let o=Math.min(t.rect[2]*t.rect[3],e.rect[2]*e.rect[3]);i*a>o/2&&n.push(`${r(t.id)}: feltet dækker over halvdelen af "${e.id}", så den ene er svær at ramme`)}));let a=new Set([...t,...[e.arrival,...Object.values(e.reactions),...e.things.flatMap(e=>e.options.map(e=>e.steps))].flatMap(Au).flatMap(e=>e.kind===`give`?[e.flag]:[])]);for(let[t,r]of e.exits.entries())r.text.length>32&&n.push(`${e.id}, efter, vej ${t+1}: "${r.text}" er for langt (højst 32 tegn)`);for(let t of Object.keys(e.reactions))for(let r of t.split(`+`))a.has(r)||n.push(`${e.id}, når "${t}": ingen giver "${r}", så det sker aldrig`);for(let t of e.things)t.options.forEach((e,i)=>{e.until&&!a.has(e.until)&&n.push(`${r(t.id,i)}: "${e.text}" står "indtil ${e.until}", men ingen giver "${e.until}"`)});if(n.length)return n;let o=e=>e.join(`|`),s=new Map,c=[],l=e=>{let t=o(e.state.flags);return s.has(t)||(s.set(t,{flags:e.state.flags,next:new Set,ends:!1}),c.push(t)),e.ended&&(s.get(t).ends=!0),t};for(let t of wu(e,yu(e,hu())))l({...t,ended:!1});for(;c.length&&s.size<=ku;){let n=s.get(c.shift());for(let t of e.things)for(let r of bu(t,{flags:n.flags}))for(let i of wu(e,xu(e,t.id,r.index,{flags:n.flags})))i.ended&&(n.ends=!0),n.next.add(l({...i,ended:!1}));for(let r of t)if(!n.flags.includes(r))for(let t of wu(e,vu(e,{flags:n.flags},r)))t.ended&&(n.ends=!0),n.next.add(l({...t,ended:!1}))}if(s.size>ku)return[`${e.id}: scenen har over ${ku} tilstande og kan ikke kontrolleres. Del den op`];let u=new Set([...s.values()].flatMap(e=>e.flags));for(let t of e.things){t.options.forEach((e,i)=>{for(let a of e.requires)u.has(a)||n.push(`${r(t.id,i)}: "${e.text}" kræver "${a}", som spilleren aldrig kan få`)});let i=e.people[t.id]?5:4,a=[...s.values()].find(e=>bu(t,{flags:e.flags}).length>i);a&&n.push(`${r(t.id)}: har ${bu(t,{flags:a.flags}).length} valg på én gang, men der er kun plads til ${i}`);let o=[...s.values()].find(e=>bu(t,{flags:e.flags}).length===0);o&&n.push(`${r(t.id)}: står uden valg, når spilleren har [${o.flags.join(`, `)||`ingenting`}]`)}if([e.arrival,...Object.values(e.reactions),...e.things.flatMap(e=>e.options.map(e=>e.steps))].flatMap(Au).some(ju)){let t=new Set([...s].filter(([,e])=>e.ends).map(([e])=>e)),r=!0;for(;r;){r=!1;for(let[e,n]of s)!t.has(e)&&[...n.next].some(e=>t.has(e))&&(t.add(e),r=!0)}if(t.size===0)n.push(`${e.id}: slutningen kan aldrig nås`);else{let r=[...s].find(([e])=>!t.has(e));r&&n.push(`${e.id}: blindgyde. Når spilleren har [${r[1].flags.join(`, `)||`ingenting`}], kan slutningen ikke længere nås`)}}return n}function Fu(e){let t=new Set(e.map(e=>e.id)),n=e=>e===`kort`||t.has(e),r=[];for(let t of e){r.push(...Pu(t,Nu(t,e))),t.back&&!n(t.back)&&r.push(`${t.id}: "ud" peger på "${t.back}", som ikke findes`);for(let e of t.exits)n(e.to)||r.push(`${t.id}, efter: "${e.text}" fører til "${e.to}", som ikke findes`);let i=[t.arrival,...Object.values(t.reactions),...t.things.flatMap(e=>e.options.map(e=>e.steps))].flatMap(Au);for(let e of i)e.kind===`go`&&!n(e.to)&&r.push(`${t.id}: "til: ${e.to}" fører til en scene, der ikke findes`)}return r}var Iu=Object.assign({"/indhold/netvaerksoeen/forkert-2.yaml":xo,"/indhold/netvaerksoeen/forkert.yaml":So,"/indhold/netvaerksoeen/lounge.yaml":Co,"/indhold/netvaerksoeen/stoerst.yaml":wo});function Lu(){let e={},t=[];for(let[n,r]of Object.entries(Iu)){let i=n.replace(`/indhold/`,``);try{let n=Wa(mu(r),i);e[n.id]&&t.push(`${i}: scenen "${n.id}" findes allerede i en anden fil`),e[n.id]=n}catch(e){e instanceof za?t.push(...e.problems):t.push(`${i}: ${e instanceof Error?e.message:String(e)}`)}}return t.push(...Fu(Object.values(e))),{scenes:e,problems:t}}var Ru=4;function zu(e,t,n){let r=e*374761393+t*668265263+n*0x7fffffff|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Bu(e,t,n,r){let i=(e+r.offset)/(t*r.pace);return[zu(Math.floor(i),n,11+r.seed),i%1]}function Vu(e,t){let n={breath:0,head:0,lean:0,blink:!1,eager:!1},[r,i]=Bu(e,9.5,1,t);n.breath=r>.6&&i>.3&&i<.44?-1:0;let[a,o]=Bu(e,3.3,2,t),s=.15+a*.6;n.blink=o>s&&o<s+.05||a>.8&&o>s+.09&&o<s+.13;let[c,l]=Bu(e,11,3,t);c>.6&&l>.3&&l<.5&&(n.head=c>.8?2:-2);let[u,d]=Bu(e,17,4,t);u>.65&&d>.2&&d<.5&&(n.lean=u>.82?-1:1);let[f,p]=Bu(e,23,5,t);return n.eager=f>.5&&p>.55&&p<.6,n}var Hu={habit:null,blink:!1,speak:!1};function Uu(e,t,n,r){let[i,a]=Bu(e,t.every,6+r*7,n);if(i<.35)return null;let o=(a-.15-i*.4)*t.every*n.pace;if(o<0)return null;for(let[e,n]of t.frames){if(o<n)return e;o-=n}return null}function Wu(e,t,n){e.globalCompositeOperation=`source-atop`;let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,150,70,.10)`),r.addColorStop(.6,`rgba(120,70,150,.10)`),r.addColorStop(1,`rgba(50,30,90,.28)`),e.fillStyle=r,e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`}var Gu=e=>[...e.habit?[e.habit]:[],...e.habits??[]],Ku=class{def;sheet;habitSheets;walkSheet;moreSheets;work;k;clock;stride;lastPose=`stand`;changed=-10;constructor(e,t,n=[],r,i={}){this.def=e,this.sheet=t,this.habitSheets=n,this.walkSheet=r,this.moreSheets=i,this.work=document.createElement(`canvas`);let a=Object.values(e.more??{});this.work.width=Math.max(e.cellW,...a.map(e=>e.cellW)),this.work.height=Math.max(e.cellH,...a.map(e=>e.cellH)),this.k=this.work.getContext(`2d`);let o=e.x*13+e.y*7;this.clock={seed:o,offset:zu(o,1,5)*60,pace:.8+zu(o,2,5)*.45}}draw(e,t,n,r,i,a){let{def:o,k:s}=this,c=this.work.width,l=this.work.height,u=a?.x??o.x;if(a&&a.walked!==null&&o.walk&&this.walkSheet){let t=o.walk,n=this.stride??=Object.assign(document.createElement(`canvas`),{width:t.cellW,height:t.cellH}),r=n.getContext(`2d`);r.clearRect(0,0,t.cellW,t.cellH),r.drawImage(this.walkSheet,Math.floor(a.walked/t.step)%t.frames*t.cellW,0,t.cellW,t.cellH,0,0,t.cellW,t.cellH),Wu(r,t.cellW,t.cellH),this.put(e,n,u,0,a.left);return}let d=n===`stand`&&!i,f=Vu(t,this.clock),p=null,m=-1;if(d)for(let[e,n]of Gu(o).entries()){if(!this.habitSheets[e])continue;let r=Hu.habit===null?Uu(t,n,this.clock,e):Hu.habit===e?n.frames[Math.floor(t/1.2)%n.frames.length][0]:null;if(r!==null){p=r,m=e;break}}p===null?d&&o.eager&&f.eager&&o.poses.talk&&(n=`talk`):f.breath=f.head=f.lean=0;let h=o.poses[n]??o.poses.talk??o.poses.stand;n!==this.lastPose&&(this.lastPose=n,this.changed=t);let g=t-this.changed,_=i||g>.24?0:g<.1?2:1,v=h.from?o.more?.[h.from]:void 0,y=h.from&&this.moreSheets[h.from]||this.sheet,b=v?.cellW??o.cellW,x=v?.cellH??o.cellH,S=Math.round((c-b)/2),ee=l-x,C=i||n===`cheer`?0:d?f.breath:Math.sin(t*2.6)>.3?-2:0,w=d&&n===`stand`?f.lean:0,te=d&&n===`stand`?f.head:0,ne=!i&&p===null&&h.eyes!==void 0&&(Hu.blink||(d?f.blink:t%3.7<.16)),T=!i&&n===`cheer`&&Math.floor(t*4)%2?-4:0,re=h.frame*b;s.globalCompositeOperation=`source-over`,s.clearRect(0,0,c,l),s.save(),s.translate(S,ee),s.drawImage(y,re,h.waist,b,x-h.waist,0,h.waist,b,x-h.waist);let ie=h.neck??0;if(s.drawImage(y,re,ie,b,h.waist-ie,w,ie+C,b,h.waist-ie),C&&s.drawImage(y,re,h.waist+C,b,-C,w,h.waist+C,b,-C),ie&&s.drawImage(y,re,0,b,ie,w+te,C,b,ie),h.rigid&&(s.clearRect(0,0,h.rigid,x),s.drawImage(y,re,0,h.rigid,x,0,0,h.rigid,x)),p!==null){let e=Gu(o)[m],t=h.rigid??0,n=e.whole?x:h.waist;s.clearRect(t,0,b-t,n),s.save(),s.beginPath(),s.rect(t,0,b-t,n),s.clip(),s.drawImage(this.habitSheets[m],p*e.cellW,0,e.cellW,n-e.dy,e.dx,e.dy,e.cellW,n-e.dy),s.restore()}ne&&h.eyes&&(h.lid!==void 0||h.lids)&&h.eyes.forEach(([e,t,n,r],i)=>{s.fillStyle=o.skin,s.fillRect(e+w+te,t+C,n,r),s.fillStyle=o.line,s.fillRect(e+w+te,(h.lids?.[i]??h.lid??t)+C,n,2)});let ae=Hu.speak?!i:r&&!i&&zu(Math.floor(t*7),3,1)>.45;if(h.shut&&ae&&p===null){let[e,t,n,r]=h.shut.box,i=e+(h.shut.dx??0)+w+te,a=t+(h.shut.dy??0)+C;s.clearRect(i,a,n,r),s.drawImage(this.sheet,h.shut.frame*o.cellW+e,t,n,r,i,a,n,r)}if(h.mouth&&ae){let[e,t,n,r]=h.mouth;s.fillStyle=o.skinShade,s.fillRect(e,t+C,n,r),s.fillStyle=o.line,s.fillRect(e+2,t+C,n-4,2)}if(h.say&&ae&&p===null){let[e,t,n,r]=h.say;s.fillStyle=o.line,s.fillRect(e+w+te,t+C,n,r),s.fillStyle=o.skinShade,s.fillRect(e+1+w+te,t+r-1+C,n-2,1)}s.restore(),Wu(s,c,l),this.put(e,this.work,u,T+_,(o.flip??!1)!==(h.turn??!1))}put(e,t,n,r,i){let{def:a}=this,o=t.width,s=t.height,c=a.shadow??34;e.fillStyle=`rgba(13,11,30,.35)`,e.fillRect(n-c+6,a.y-2,c*2-12,2),e.fillRect(n-c+6,a.y+4,c*2-12,2),e.fillStyle=`rgba(13,11,30,.45)`,e.fillRect(n-c,a.y,c*2,4),i?(e.save(),e.scale(-1,1),e.drawImage(t,-(n+o/2),a.y-(s-Ru)+r),e.restore()):e.drawImage(t,Math.round(n-o/2),a.y-(s-Ru)+r)}},qu=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),r,i)},Ju=new Map,Yu={often:!1};function Xu(e,t,n,r,i){Yu.often&&(n=.5,r=1.5);let a=Ju.get(e);return a||Ju.set(e,a={at:t+n*.4+Math.random()*(r-n)*.6,seed:Math.random()}),t<a.at?null:t>=a.at+i?(Ju.set(e,{at:t+n+Math.random()*(r-n),seed:Math.random()}),null):{p:(t-a.at)/i,seed:a.seed}}function Zu(e,t,n,r){let i=r.u??1,a=e=>e>=r.x&&e<=r.x+r.w&&(!r.bar||e<r.bar[0]||e>r.bar[1]),o=Xu(`${n}:måge`,t,35,80,6);if(o){let n=r.x+(o.seed<.5?o.p:1-o.p)*r.w,s=r.y+r.h*(.45+o.seed*7%1*.45)+Math.sin(o.p*9)*2*i,c=Math.floor(t*5)%2==0?[[-2,-1],[-1,0],[0,1],[1,0],[2,-1]]:[[-2,1],[-1,0],[0,0],[1,0],[2,1]];for(let[t,r]of c)a(Math.round(n)+t*i)&&qu(e,Math.round(n)+t*i,s+r*i,i,i,`#2a1436`)}let s=Xu(`${n}:stjerneskud`,t,55,130,.7);if(s){let t=r.x+r.w*(.15+s.seed*.35),n=r.y+r.h*(s.seed*3%1)*.2,o=Math.min(r.w*.35,60*i);for(let r=0;r<7;r++){let c=s.p*1.25-r*.04;if(c<0||c>1)continue;let l=Math.round(t+c*o),u=n+c*o*.36;a(l)&&qu(e,l,u,i,i,`rgba(255, 244, 200, ${((1-r/7)*(1-s.p*.5)).toFixed(2)})`)}}}var Qu={sheet:`grafik/netvaerksoeen/kevin.png`,cellW:150,cellH:205,x:476,y:426,head:[67,22],skin:`#f8b880`,skinShade:`#e0a070`,line:`#6b3a22`,eager:!0,poses:{stand:{frame:0,waist:109,neck:55,eyes:[[77,33,6,4],[85,33,5,4]],lid:35},talk:{frame:1,waist:113,neck:61,eyes:[[91,42,6,5],[100,42,4,4]],lid:44,mouth:[94,55,9,5]},point:{frame:2,waist:109,neck:55,eyes:[[71,33,6,5],[79,33,5,4]],lid:35},cheer:{frame:3,waist:117}},habit:{sheet:`grafik/netvaerksoeen/kevin-kaffe.png`,cellW:70,cellH:195,dx:40,dy:10,frames:[[1,.2],[2,.3],[3,.9],[2,.2],[4,.5]],every:17},habits:[{sheet:`grafik/netvaerksoeen/kevin-vaner.png`,cellW:90,cellH:195,dx:31,dy:10,frames:[[0,1.8]],every:43,whole:!0},{sheet:`grafik/netvaerksoeen/kevin-vaner.png`,cellW:90,cellH:195,dx:31,dy:10,frames:[[1,1.5]],every:61,whole:!0},{sheet:`grafik/netvaerksoeen/kevin-vaner.png`,cellW:90,cellH:195,dx:31,dy:10,frames:[[2,2]],every:79,whole:!0}],walk:{sheet:`grafik/netvaerksoeen/kevin-gaar.png`,cellW:96,cellH:198,frames:6,step:25}},$u={sheet:`grafik/netvaerksoeen/bettina.png`,cellW:88,cellH:191,x:672,y:398,head:[35,44],skin:`#f0b890`,skinShade:`#d09870`,line:`#4a2a22`,shadow:44,poses:{stand:{frame:0,waist:121,neck:77,rigid:19},talk:{frame:1,waist:121,neck:77,rigid:19},guard:{frame:2,waist:109,neck:47},show:{frame:3,waist:109,neck:47}},habits:[{sheet:`grafik/netvaerksoeen/bettina-vaner.png`,cellW:86,cellH:185,dx:1,dy:5,frames:[[0,1.5]],every:31},{sheet:`grafik/netvaerksoeen/bettina-vaner.png`,cellW:86,cellH:185,dx:1,dy:5,frames:[[2,2.4]],every:53},{sheet:`grafik/netvaerksoeen/bettina-vaner.png`,cellW:86,cellH:185,dx:1,dy:5,frames:[[1,1.8]],every:97}]},ed={sheet:`grafik/netvaerksoeen/jamal.png`,cellW:102,cellH:207,x:788,y:410,head:[44,25],flip:!0,skin:`#eda05c`,skinShade:`#c9783f`,line:`#3a2218`,poses:{stand:{frame:0,waist:121,neck:59,eyes:[[51,36,6,5],[60,36,5,5]],lid:38},talk:{frame:1,waist:121,neck:59,eyes:[[58,37,8,7],[68,36,7,7]],lid:40,mouth:[63,48,12,7]},worry:{frame:2,waist:121},cheer:{frame:3,waist:125}},habits:[{sheet:`grafik/netvaerksoeen/jamal-vaner.png`,cellW:88,cellH:195,dx:6,dy:12,frames:[[0,1.9]],every:29},{sheet:`grafik/netvaerksoeen/jamal-vaner.png`,cellW:88,cellH:195,dx:6,dy:12,frames:[[2,2]],every:47},{sheet:`grafik/netvaerksoeen/jamal-vaner.png`,cellW:88,cellH:195,dx:6,dy:12,frames:[[1,1.7]],every:71}]},td={sheet:`grafik/netvaerksoeen/nikolaj.png`,cellW:112,cellH:194,x:880,y:424,head:[45,9],flip:!0,skin:`#f0a875`,skinShade:`#d08858`,line:`#4a2a1c`,more:{ud:{sheet:`grafik/netvaerksoeen/nikolaj-hilser.png`,cellW:138,cellH:195}},poses:{stand:{frame:0,waist:100,neck:44,eyes:[[57,21,6,7],[64,21,4,5]],lid:24},talk:{frame:1,waist:100,neck:44,eyes:[[58,20,6,7],[66,20,4,6]],lid:23,shut:{frame:0,box:[52,27,26,17]}},cheer:{frame:3,waist:100},greet:{frame:1,waist:100,neck:48,from:`ud`,eyes:[[73,22,6,7],[83,24,5,7]],lid:26,shut:{frame:0,box:[52,27,26,17],dx:16,dy:2}},point:{frame:2,waist:98,from:`ud`,turn:!0},wave:{frame:3,waist:100,from:`ud`,turn:!0}},habits:[{sheet:`grafik/netvaerksoeen/nikolaj.png`,cellW:112,cellH:194,dx:0,dy:0,frames:[[2,2.6]],every:23}]},nd=(e,t)=>{e.save(),e.scale(2,2),t(),e.restore()},Q=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),r,i)};function rd(e,t,n){Q(e,t+4,n,1,8,`#4a3a4a`);for(let r=0;r<6;r++)Q(e,t+5,n+1+r,1+Math.floor(r*.7),1,r<2?`#ffffff`:`#f0e2d8`);for(let r=0;r<5;r++)Q(e,t+3-Math.floor(r*.6),n+2+r,1+Math.floor(r*.6),1,`#d9c0d0`);Q(e,t,n+8,10,1,`#7a2a3a`),Q(e,t+1,n+9,8,1,`#4a1f33`),Q(e,t+1,n+10,7,1,`rgba(255,220,200,.25)`)}var id=[540,132],ad=[456,122];function od(e,[t,n],r){Q(e,t-2,n-2,6,6,`#0d0b1e`),Q(e,t,n,2,2,r)}function sd(e,[t,n],[r,i]){let a=Math.max(Math.abs(r-t),Math.abs(i-n)),o=a/9;for(let s=0;s<=a;s++){let c=s/a,l=t+(r-t)*c,u=Math.round(n+(i-n)*c+Math.sin(c*Math.PI)*o);Q(e,l,u+3,1,1,`rgba(13,11,30,.5)`),Q(e,l,u,1,2,`#fff0a8`),Q(e,l,u+2,1,1,`#fcd05e`)}}function cd(e,[t,n],r,i){for(let a=2;a<=27;a++){let o=t+r*Math.round(a*a/84);Q(e,o+2,n+a,1,1,`rgba(13,11,30,.6)`),Q(e,o,n+a,2,1,a>=26&&i?`#ffffff`:`#f6f1e4`)}od(e,[t,n],`#f6f1e4`)}var ld=[`dry`,`talk`,`glad`,`surprised`,`doubt`],ud={sheet:`grafik/netvaerksoeen/kevin-udtryk.png`,cellW:82,moods:ld,y:6},dd={kevin:ud,bettina:{sheet:`grafik/netvaerksoeen/bettina-udtryk.png`,cellW:84,moods:ld,y:6},jamal:{sheet:`grafik/netvaerksoeen/jamal-udtryk.png`,cellW:80,moods:ld,y:6},nikolaj:{sheet:`grafik/netvaerksoeen/nikolaj-udtryk.png`,cellW:84,moods:ld,y:6}},fd={sheets:[{sheet:`grafik/netvaerksoeen/kevin-ansigt.png`,cellW:212,cells:4}],cuts:{stand:{cell:0,x:59,y:8},talk:{cell:1,x:96,y:30},point:{cell:2,x:72,y:22},cheer:{cell:3,x:77,y:38}}},pd={figures:{kevin:Qu,bettina:$u,jamal:ed,nikolaj:td},faces:{kevin:fd,bettina:{sheets:[{sheet:`grafik/netvaerksoeen/bettina-ansigt.png`,cellW:122,cells:4}],cuts:{stand:{cell:0,x:34,y:46},talk:{cell:1,x:29,y:44},guard:{cell:2,x:28,y:2},show:{cell:3,x:20,y:2}}},jamal:{sheets:[{sheet:`grafik/netvaerksoeen/jamal-ansigt.png`,cellW:142,cells:4}],cuts:{stand:{cell:0,x:44,y:24},talk:{cell:1,x:54,y:28},worry:{cell:2,x:34,y:30},cheer:{cell:3,x:40,y:34}}},nikolaj:{sheets:[{sheet:`grafik/netvaerksoeen/nikolaj-ansigt.png`,cellW:158,cells:4},{sheet:`grafik/netvaerksoeen/nikolaj-hilser-ansigt.png`,cellW:194,cells:4}],cuts:{stand:{cell:0,x:42,y:0},talk:{cell:1,x:44,y:0},cheer:{cell:3,x:42,y:0},greet:{sheet:1,cell:1,x:74,y:4},point:{sheet:1,cell:2,x:60,y:2},wave:{sheet:1,cell:3,x:59,y:2}}}},portraits:dd,wide:{pieces:[{src:`grafik/netvaerksoeen/indgang.png`,x:-960}],front:[{src:`grafik/netvaerksoeen/stolpe.png`,x:-67,y:-2}],cover:[[[31,336],[88,342],[104,400],[104,408],[31,408]],[[119,380],[159,380],[161,412],[119,412]],[[163,372],[195,372],[195,362],[219,362],[233,392],[233,424],[163,424]],[[0,393],[110,395],[252,410],[250,441],[238,449],[0,449]]],places:{indgang:{camera:-960,figures:{kevin:-480},sound:`rolig`},lounge:{camera:0}}},progress(e,t,n,r){t.includes(`ført-sammen`)&&md(e,t,n,r)},prepare(e,t){e.drawImage(t,126,208,22,24,102,208,22,24),_d(e)},stillLife(e){nd(e,()=>rd(e,52,105))},life(e,t){nd(e,()=>yd(e,t)),vd(e,t)}};function md(e,t,n,r){let i=!r&&Math.floor(n*3)%4==0;t.includes(`ført-sammen`)?(sd(e,ad,id),od(e,ad,`#fcd05e`),od(e,id,`#fcd05e`),i&&Q(e,(ad[0]+id[0])/2,(ad[1]+id[1])/2+9,2,2,`#ffffff`)):(t.includes(`talt-med-bettina`)&&cd(e,id,-1,i),t.includes(`talt-med-jamal`)&&cd(e,ad,1,i))}var hd=321,gd=214;function _d(e){let t=(t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)};for(let e=0;e<14;e++)t(324+Math.floor(e/3),198+e,2,1,e%5==4?`#c9661a`:`#f08424`),t(338-Math.floor(e/3),198+e,2,1,e%5==4?`#c9661a`:`#f08424`);t(329,211,6,4,`#0d0b1e`),t(330,212,4,2,`#9a8fb0`),t(hd,gd,22,17,`#0d0b1e`),t(322,215,20,15,`#f6f1e4`),t(322,215,20,3,`#f08424`),t(325,221,14,2,`#6b5f8a`),t(325,225,9,2,`#9a8fb0`),t(340,218,2,12,`#d9d2c2`)}function vd(e,t){let n=-960,r=Math.floor(t*7);Q(e,-821,243-(r%3==0?2:0),2,4,`#fffbe8`),r%2?Q(e,-819,245,2,2,`#fff0a8`):Q(e,-823,246,2,2,`#fff0a8`),[128,138,146,159,179].forEach((r,i)=>{zu(i,Math.floor(t*1.3+i*.41),5)>.55&&Q(e,n+r,209-(i===4?3:0),2,2,`#fff0a8`)});let i=Math.floor(t*2);for(let t=214;t<=234;t+=2)for(let r=152;r<=170;r+=2)zu(r,t,i)<.12&&Q(e,n+r,t,2,2,zu(r,t,i+1)<.4?`#fff0a8`:`#fcd05e`);Zu(e,t,`indgang`,{x:-838,y:112,w:66,h:78,u:2})}function yd(e,t){let n=Math.floor(t*2);for(let t=104;t<=122;t++)for(let r=28;r<=132;r++){if(r>=79&&r<=84||r<60&&t>111||r>99&&t>111)continue;let i=zu(r,t,n);r>=86&&r<=97?i<.16&&Q(e,r,t,1,1,i<.05?`#fff0a8`:`#fcd05e`):i<.018&&t&1&&Q(e,r,t,2,1,`#9a7fc0`)}e.save(),e.beginPath(),e.rect(27,96,52,30),e.clip(),rd(e,50+Math.sin(t/9)*12,105+ +(Math.sin(t*1.3)>.6)),e.restore(),t%4<.7&&(Q(e,113,83,5,1,`#fcd05e`),Q(e,115,81,1,5,`#fcd05e`),Q(e,115,83,1,1,`#ffffff`)),[58,67,74,86,96].forEach((n,r)=>{zu(r,Math.floor(t*1.5+r*.37),7)>.25&&Q(e,n,96,1,1,`#fff0a8`)}),Zu(e,t,`lounge`,{x:34,y:44,w:98,h:30,bar:[78,85]});let r=Math.floor(t*8);Q(e,41,128-(r%3==0),1,2,`#fff0a8`),r%2?Q(e,42,128,1,1,`#fcd05e`):Q(e,40,129,1,1,`#fcd05e`);let i=271+Math.cos(t*2.3)*9+Math.sin(t*5.1)*3,a=37+Math.sin(t*3.1)*4+Math.cos(t*7)*1.5;Q(e,i,a,1,1,`#f6f1e4`),Math.floor(t*10)%2&&Q(e,i-1,a-1,3,1,`#c9b8a0`),Math.floor(t*1.2)%2?Q(e,438,99,5,4,`rgba(60,20,10,.7)`):Q(e,445,99,5,4,`rgba(60,20,10,.7)`);for(let n=0;n<4;n++){let r=(t/3.2+n/4)%1,i=444+Math.sin(r*6+n*2)*2.5,a=77-r*16;r<.35?Q(e,i,a,2,2,`#c9bfe0`):r<.7?Q(e,i,a,2,1,`#9f92c8`):(Math.floor(t*5)+n)%2&&Q(e,i,a,1,1,`#7d70ae`)}}var bd=(e,t)=>({sheet:`grafik/netvaerksoeen/${e}-udtryk.png`,cellW:t,moods:[`dry`,`talk`,`glad`,`surprised`],y:6}),xd={sheet:`grafik/netvaerksoeen/fem.png`,cellW:84,cellH:212,skin:`#f6a564`,skinShade:`#cc8348`,line:`#3a2415`},Sd={...xd,x:262,y:424,head:[38,24],poses:{stand:{frame:0,waist:103,neck:55,eyes:[[43,34,6,6],[52,33,2,5]],lids:[37,35],say:[49,44,6,3]}}},Cd={...xd,x:404,y:434,head:[116,37],poses:{stand:{frame:1,waist:128,neck:66,eyes:[[41,47,5,6],[49,47,4,5]],lid:49,say:[45,57,8,3]}}},wd={...xd,x:540,y:422,head:[205,35],flip:!0,poses:{stand:{frame:2,waist:120,neck:62,say:[47,55,7,3]}}},Td={...xd,x:678,y:432,head:[286,9],poses:{stand:{frame:3,waist:100,neck:40,eyes:[[44,21,5,5],[52,20,3,4]],lids:[23,22],say:[47,29,6,3]}}},Ed={...xd,x:812,y:424,head:[367,31],flip:!0,poses:{stand:{frame:4,waist:122,neck:60,eyes:[[41,41,6,6],[50,40,4,6]],lid:43,say:[48,50,6,3]}}},Dd={sheet:`grafik/netvaerksoeen/fem-ansigt.png`,cellW:116,cells:5},Od=(e,t,n)=>({sheets:[Dd],cuts:{stand:{cell:e,x:t,y:n}}}),kd=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),r,i)},Ad=482,jd=113,Md=188,Nd=107,$={dark:`#2b1d4e`,pink:`#d8457a`,gold:`#e8a81c`,teal:`#74a3ad`,orange:`#ee8a3a`,light:`#f6f1e4`,dim:`#6b5f8a`},Pd=(e,t,n,r,i)=>{for(let a=-r;a<=r;a+=2){let o=Math.round(Math.sqrt(r*r-a*a)/2)*2;kd(e,Ad+t-o,jd+n+a,o*2,2,i)}},Fd=(e,t,n,r,i,a)=>{let o=Math.max(Math.abs(r-t),Math.abs(i-n))/2;for(let s=0;s<=o;s++)kd(e,Ad+Math.round((t+(r-t)*s/o)/2)*2,jd+Math.round((n+(i-n)*s/o)/2)*2,2,2,a)},Id=(e,t,n,r,i,a)=>kd(e,Ad+t,jd+n,r,i,a),Ld=(e,t,n,r)=>{Pd(e,t,n,8,r),Id(e,t-12,n+12,24,4,r),Id(e,t-14,n+16,28,14,r)};function Rd(e,t){if(Id(e,0,0,Md,Nd,$.dark),Id(e,12,10,60,6,$.light),Id(e,12,20,34,4,$.dim),t===0){let t=[[52,44,$.pink],[140,40,$.gold],[160,76,$.teal],[94,90,$.orange],[36,78,$.teal]];for(let[n,r]of t)Fd(e,96,60,n,r,$.light);Fd(e,52,44,36,78,$.dim),Fd(e,140,40,160,76,$.dim);for(let[n,r,i]of t)Pd(e,n,r,8,i);Pd(e,96,60,12,$.gold)}else if(t===1)[[16,$.teal],[26,$.teal],[38,$.pink],[50,$.gold],[62,$.orange]].forEach(([t,n],r)=>Id(e,26+r*28,92-t,18,t,n)),Id(e,18,92,152,2,$.light),Fd(e,30,66,150,22,$.light),Id(e,140,20,12,2,$.light),Id(e,150,20,2,12,$.light);else if(t===2){Ld(e,38,52,$.pink),Ld(e,94,52,$.gold),Ld(e,150,52,$.teal);for(let t of[66,122])Id(e,t-6,58,12,2,$.light),Id(e,t-1,53,2,12,$.light)}else[0,1,2,3].forEach(t=>{let n=34+t*16;Id(e,22,n,10,10,t<3?$.gold:$.dim),t<3&&(Id(e,24,n+4,2,2,$.dark),Id(e,26,n+6,2,2,$.dark),Id(e,28,n+2,2,4,$.dark)),Id(e,40,n+2,[96,70,110,84][t],6,t<3?$.light:$.dim)});for(let n=0;n<4;n++)Id(e,76+n*10,98,6,4,n===t?$.light:$.dim)}var zd={sheet:`grafik/netvaerksoeen/fem-nye.png`,cellW:96,cellH:213,line:`#2a1a12`},Bd={...zd,x:262,y:424,head:[44,20],skin:`#f7ad6d`,skinShade:`#dc9849`,poses:{stand:{frame:0,waist:93,neck:47,eyes:[[49,31,6,6],[58,29,4,6]],lids:[34,32],say:[54,40,7,3]}}},Vd={...zd,x:404,y:434,flip:!0,head:[226,34],skin:`#f7ad6d`,skinShade:`#dc9849`,poses:{stand:{frame:2,waist:113,neck:63,eyes:[[43,43,7,6],[52,40,4,5]],lids:[45,42],say:[50,54,6,3]}}},Hd={...zd,x:540,y:422,head:[130,8],skin:`#cd733c`,skinShade:`#995729`,poses:{stand:{frame:1,waist:106,neck:35,say:[45,26,8,3]}}},Ud={...zd,x:678,y:432,flip:!0,head:[326,36],skin:`#f8c48b`,skinShade:`#f7ad6d`,poses:{stand:{frame:3,waist:112,neck:61,eyes:[[47,45,6,7],[57,44,3,6]],lids:[48,46],say:[51,54,7,3]}}},Wd={...zd,x:812,y:424,flip:!0,head:[420,26],skin:`#cd733c`,skinShade:`#b06230`,poses:{stand:{frame:4,waist:102,neck:53,eyes:[[43,35,7,6],[54,32,3,6]],lids:[37,34],say:[49,44,8,3]}}};function Gd(e,t){let n=Math.floor(t*2);for(let t=208;t<=248;t+=2)for(let r=160;r<=178;r+=2)zu(r,t,n)<.13&&kd(e,r,t,2,2,zu(r,t,n+1)<.4?`#fff0a8`:`#fcd05e`);t%5<.6&&(kd(e,208,165,10,2,`#fff0a8`),kd(e,212,161,2,10,`#fff0a8`));let r=Math.floor(t*7);kd(e,77,247-(r%3==0?2:0),2,4,`#fffbe8`),r%2&&kd(e,79,249,2,2,`#fff0a8`),Zu(e,t,`forkert`,{x:62,y:88,w:192,h:60,bar:[148,158],u:2});let i=Math.floor(t/12);Rd(e,(i+ +(t-i*12>zu(i,3,17)*12))%4),Math.floor(t*.8)%2&&kd(e,646,227,4,3,`#b8f08a`)}var Kd={figures:{kevin:{...Qu,x:96,y:432},solvej:Sd,malthe:Cd,inger:wd,oskar:Td,amira:Ed},portraits:{kevin:ud,solvej:bd(`solvej`,88),malthe:bd(`malthe`,92),inger:bd(`inger`,88),oskar:bd(`oskar`,86),amira:bd(`amira`,94)},faces:{kevin:fd,solvej:Od(0,26,18),malthe:Od(1,26,48),inger:Od(2,24,44),oskar:Od(3,32,10),amira:Od(4,24,44)},life:Gd,stillLife:e=>Rd(e,0)},qd={lounge:pd,forkert:Kd,stoerst:Kd,"forkert-2":{figures:{kevin:{...Qu,x:96,y:432},yasmin:Bd,henning:Vd,kofi:Hd,mai:Ud,zara:Wd},portraits:{kevin:ud,yasmin:bd(`yasmin`,96),kofi:bd(`kofi`,92),henning:bd(`henning`,98),mai:bd(`mai`,90),zara:bd(`zara`,86)},life:Gd,stillLife:e=>Rd(e,0)}};function Jd(e){let t=e-1;return t*t*t+1}var Yd=[`dry`,`talk`,`surprised`,`glad`],Xd=[{id:`a`,label:`Kvinde med briller og gul cardigan`,sheet:`grafik/spiller/a.png`,cellW:88,big:`grafik/spiller/a-stor.png`,bigW:156},{id:`b`,label:`Mand med gråt hår og blyant bag øret`,sheet:`grafik/spiller/b.png`,cellW:80,big:`grafik/spiller/b-stor.png`,bigW:144},{id:`c`,label:`Ung med sorte krøller og høretelefoner`,sheet:`grafik/spiller/c.png`,cellW:84,big:`grafik/spiller/c-stor.png`,bigW:150}],Zd=`orders-of-worth.spiller`,Qd=()=>{try{return localStorage.getItem(Zd)}catch{return null}},$d=en({id:Xd.find(e=>e.id===Qd())?.id??Xd[0].id,chosen:Qd()!==null});function ef(e){$d.id=e,$d.chosen=!0;try{localStorage.setItem(Zd,e)}catch{}}var tf=()=>Xd.find(e=>e.id===$d.id)??Xd[0],nf=W(`<div aria-hidden="true"><div class="cut svelte-1d58nn7"></div></div>`);function rf(e,t){let n=Na(t,`x`,3,0),r=Na(t,`y`,3,0),i=Na(t,`mirror`,3,!1),a=Na(t,`lively`,3,!1),o=j(()=>Math.min(88,t.cellW-n())),s=j(()=>Math.floor((88-V(o))/2));var c=nf();let l;var u=I(c);R(()=>{l=xa(c,1,`face svelte-1d58nn7`,null,l,{mirror:i(),lively:a()}),J(u,`left:calc(var(--u) * ${V(s)??``}); width:calc(var(--u) * ${V(o)??``}); background-image:url(${t.base??``}${t.sheet??``}); background-size:calc(var(--u) * ${t.cells*t.cellW}) auto; background-position:calc(var(--u) * ${-(t.cell*t.cellW+n())}) calc(var(--u) * ${-r()})`)}),G(e,c)}var af={camera:0},of=(e,t)=>(t?e.wide?.places[t]:void 0)??af,sf=(e,t,n)=>t.figures?.[n]??e.figures[n].x,cf=210;function lf(e,t,n){let r=of(e,t),i=of(e,n);return Math.max(Math.abs(i.camera-r.camera),...Object.keys(e.figures).map(t=>Math.abs(sf(e,i,t)-sf(e,r,t))))/cf}var uf=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`Billedet ${e} kunne ikke hentes`)),r.src=e}),df=`#f6f1e4`,ff=14,pf=3;function mf(e,[t,n,r,i]){let a=t+r,o=n+i,s=[[t,n,1,1],[a,n,-1,1],[t,o,1,-1],[a,o,-1,-1]];for(let[t,n]of[[`rgba(13,11,30,.55)`,2],[df,0]]){e.fillStyle=t;for(let[t,r,i,a]of s)e.fillRect((i>0?t:t-ff)+n,(a>0?r:r-pf)+n,ff,pf),e.fillRect((i>0?t:t-pf)+n,(a>0?r:r-ff)+n,pf,ff)}}async function hf(e,t,n,r,i){let a=e.getContext(`2d`),o=document.createElement(`canvas`);o.width=960,o.height=540;let s=o.getContext(`2d`);s.imageSmoothingEnabled=!1;let c=matchMedia(`(prefers-reduced-motion: reduce)`),l=c.matches,u=r.wide,[d,f,p,m]=await Promise.all([uf(t+n),Promise.all((u?.pieces??[]).map(async e=>({...e,image:await uf(t+e.src)}))),Promise.all((u?.front??[]).map(async e=>({...e,image:await uf(t+e.src)}))),Promise.all(Object.entries(r.figures).map(async([e,n])=>{let r=Object.entries(n.more??{}),[i,a,o,s]=await Promise.all([uf(t+n.sheet),Promise.all(Gu(n).map(e=>uf(t+e.sheet))),n.walk&&uf(t+n.walk.sheet),Promise.all(r.map(([,e])=>uf(t+e.sheet)))]);return{id:e,def:n,figure:new Ku(n,i,a,o,Object.fromEntries(r.map(([e],t)=>[e,s[t]])))}}))]),h=Math.min(0,...f.map(e=>e.x)),g=document.createElement(`canvas`);g.width=Math.max(960,...f.map(e=>e.x+e.image.width))-h,g.height=540;let _=g.getContext(`2d`);_.translate(-h,0);for(let e of f)_.drawImage(e.image,e.x,0);_.drawImage(d,0,0),r.prepare?.(_,d);let v=m.sort((e,t)=>e.def.y-t.def.y),y=null;if(u?.cover?.length){y=document.createElement(`canvas`),y.width=g.width,y.height=540;let e=y.getContext(`2d`);for(let t of u.cover)e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t-h,n):e.moveTo(t-h,n)),e.fill();let t=e.getImageData(0,0,y.width,540),n=_.getImageData(0,0,y.width,540);for(let e=0;e<t.data.length;e+=4){let r=t.data[e+3]>=128;for(let r=0;r<3;r++)t.data[e+r]=n.data[e+r];t.data[e+3]=r?255:0}e.putImageData(t,0,0)}let b=0,x=!1,S=()=>{if(x)return;let e=performance.now(),t=e/1e3,n=i(),a=of(r,n.move?n.move.from:n.place),o=of(r,n.move?n.move.to:n.place),c=n.move&&n.move.seconds>0?Math.min(Math.max((e-n.move.start)/(n.move.seconds*1e3),0),1):1,u=Math.round(a.camera+(o.camera-a.camera)*c*c*(3-2*c));s.drawImage(g,u-h,0,960,540,0,0,960,540),s.save(),s.translate(-u,0),l?r.stillLife?.(s):r.life?.(s,t),r.progress?.(s,n.flags,t,l);for(let{id:e,def:i,figure:u}of v){let d=n.speaker===e,f=sf(r,a,e),p=sf(r,o,e),m=Math.round(f+(p-f)*c),h=m===i.x&&f===p?void 0:{x:m,walked:f!==p&&c<1?Math.abs(m-f):null,left:p<f};u.draw(s,t,d?n.pose??`talk`:n.cheer&&i.poses.cheer?`cheer`:`stand`,d,l,h)}s.restore(),y&&s.drawImage(y,u-h,0,960,540,0,0,960,540),s.translate(-u,0);for(let e of p)s.drawImage(e.image,e.x,e.y);if(s.setTransform(1,0,0,1,0,0),n.band){let e=540-n.band-16;for(let t=e;t<540;t++)s.fillStyle=`rgba(13,11,30,${Math.min(1,(t-e)/16)*.84})`,s.fillRect(0,t,960,1)}for(let e of n.marks)mf(s,e);n.mark&&mf(s,n.mark),ee(n.scale),n.move&&c<1&&!l&&!b&&(b=requestAnimationFrame(()=>{b=0,S()}))},ee=t=>{let n=t*devicePixelRatio,r=Number.isInteger(n)?1:Math.ceil(n);e.width!==960*r&&(e.width=960*r,e.height=540*r,e.style.imageRendering=r===1?`pixelated`:`auto`),a.imageSmoothingEnabled=!1,a.drawImage(o,0,0,960*r,540*r)},C=null,w=()=>{l=c.matches,C&&clearInterval(C),C=l?null:setInterval(S,100),S()};return w(),c.addEventListener(`change`,w),{redraw:S,stop:()=>{x=!0,C&&clearInterval(C),cancelAnimationFrame(b),c.removeEventListener(`change`,w)}}}var gf=Pi(`<svg class="more turn svelte-vzhxs2" viewBox="0 0 4 7" aria-hidden="true"><path d="M0 0h1v7H0zM1 1h1v5H1zM2 2h1v3H2zM3 3h1v1H3z" class="svelte-vzhxs2"></path></svg>`),_f=Pi(`<svg class="more svelte-vzhxs2" viewBox="0 0 7 4" aria-hidden="true"><path d="M0 0h7v1H0zM1 1h5v1H1zM2 2h3v1H2zM3 3h1v1H3z" class="svelte-vzhxs2"></path></svg>`),vf=W(`<p class="failed svelte-vzhxs2" role="alert">Billederne kunne ikke hentes. Prøv at hente siden igen.</p>`),yf=W(`<button class="thing svelte-vzhxs2"></button>`),bf=W(`<img class="held svelte-vzhxs2" alt=""/>`),xf=W(`<div class="tag svelte-vzhxs2" aria-hidden="true"><!> </div>`),Sf=W(`<!> <!>`,1),Cf=W(`<button class="backdrop svelte-vzhxs2" aria-label="Gå fra samtalen" tabindex="-1"></button>`),wf=W(`<span class="from svelte-vzhxs2"><img alt="" class="svelte-vzhxs2"/></span>`),Tf=W(`<button class="chip svelte-vzhxs2"><!> <span class="label svelte-vzhxs2"> </span></button>`),Ef=W(`<div class="names svelte-vzhxs2" role="group" aria-label="Svar med et navn"></div>`),Df=Pi(`<svg class="star svelte-vzhxs2" viewBox="0 0 4 7" aria-label="Opgave"><path d="M1 0h2v4H1zM1 5h2v2H1z" class="svelte-vzhxs2"></path></svg>`),Of=W(`<span class="because svelte-vzhxs2"> </span>`),kf=W(`<span class="from svelte-vzhxs2"><img alt="" class="svelte-vzhxs2"/></span> <span class="sr svelte-vzhxs2"> </span>`,1),Af=W(`<button role="menuitem"><span class="pill svelte-vzhxs2"><!> <span class="label svelte-vzhxs2"> </span> <!> <!></span></button>`),jf=W(`<!>  <!> <div class="talk svelte-vzhxs2"><div class="head svelte-vzhxs2"><span class="asked svelte-vzhxs2"> </span></div> <!> <div class="list svelte-vzhxs2" role="menu"></div></div>`,1),Mf=W(`<button class="thing svelte-vzhxs2" aria-haspopup="menu"></button>`),Nf=W(`<button role="menuitem"><span class="pill svelte-vzhxs2"><span class="label svelte-vzhxs2"> </span> <!></span></button>`),Pf=W(`<button class="backdrop svelte-vzhxs2" aria-label="Luk valgene" tabindex="-1"></button> <div role="menu"></div>`,1),Ff=W(`<button class="corner hint svelte-vzhxs2" aria-label="Vis alt, man kan pege på" aria-keyshortcuts="v"><span aria-hidden="true" class="svelte-vzhxs2">?</span></button>`),If=W(`<div class="tag svelte-vzhxs2" aria-hidden="true"> </div>`),Lf=W(`<!> <!> <!>`,1),Rf=W(`<button class="choice svelte-vzhxs2"> </button>`),zf=W(`<button class="choice svelte-vzhxs2">Forfra</button>`),Bf=W(`<div class="end svelte-vzhxs2" role="dialog" aria-label="Scenen er slut"><p class="svelte-vzhxs2"> </p> <button class="choice svelte-vzhxs2">Bliv lidt endnu</button> <!></div>`),Vf=W(`<button class="next svelte-vzhxs2" aria-label="Videre"></button>`),Hf=W(`<button class="corner back svelte-vzhxs2"><span aria-hidden="true" class="svelte-vzhxs2"><svg viewBox="0 0 9 7" class="svelte-vzhxs2"><path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h9v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z" class="svelte-vzhxs2"></path></svg></span></button>`),Uf=Pi(`<path class="ink svelte-vzhxs2" d="M14 6h5v12h-5zM14 20h5v4h-5z"></path>`),Wf=Pi(`<path class="ink svelte-vzhxs2" d="M6 13h5v5H6zM14 13h5v5h-5zM22 13h5v5h-5z"></path>`),Gf=W(`<button tabindex="-1" aria-hidden="true"><svg viewBox="0 0 33 39" class="svelte-vzhxs2"><path class="rim svelte-vzhxs2" d="M6 0h21v1h-21zM4 1h25v1h-25zM2 2h29v1h-29zM2 3h29v1h-29zM1 4h31v1h-31zM1 5h31v1h-31zM0 6h33v1h-33zM0 7h33v1h-33zM0 8h33v1h-33zM0 9h33v1h-33zM0 10h33v1h-33zM0 11h33v1h-33zM0 12h33v1h-33zM0 13h33v1h-33zM0 14h33v1h-33zM0 15h33v1h-33zM0 16h33v1h-33zM0 17h33v1h-33zM0 18h33v1h-33zM0 19h33v1h-33zM0 20h33v1h-33zM0 21h33v1h-33zM0 22h33v1h-33zM1 23h31v1h-31zM1 24h31v1h-31zM2 25h29v1h-29zM2 26h29v1h-29zM4 27h25v1h-25zM6 28h21v1h-21zM12 29h8v1h-8zM12 30h7v1h-7zM12 31h6v1h-6zM12 32h5v1h-5zM12 33h4v1h-4zM12 34h3v1h-3zM12 35h2v1h-2zM12 36h1v1h-1z"></path><path class="fill svelte-vzhxs2" d="M6 2h21v1h-21zM4 3h25v1h-25zM3 4h27v1h-27zM3 5h27v1h-27zM2 6h29v1h-29zM2 7h29v1h-29zM2 8h29v1h-29zM2 9h29v1h-29zM2 10h29v1h-29zM2 11h29v1h-29zM2 12h29v1h-29zM2 13h29v1h-29zM2 14h29v1h-29zM2 15h29v1h-29zM2 16h29v1h-29zM2 17h29v1h-29zM2 18h29v1h-29zM2 19h29v1h-29zM2 20h29v1h-29zM2 21h29v1h-29zM2 22h29v1h-29zM3 23h27v1h-27zM3 24h27v1h-27zM4 25h25v1h-25zM6 26h21v1h-21zM12 27h8v1h-8zM13 28h6v1h-6zM14 29h4v1h-4zM14 30h3v1h-3zM14 31h2v1h-2zM14 32h1v1h-1z"></path><!></svg></button>`),Kf=W(`<i class="svelte-vzhxs2"></i>`),qf=W(`<img class="emblem svelte-vzhxs2" alt="Emblemet Det gyldne netværk"/>`),Jf=W(`<img class="prize svelte-vzhxs2" alt=""/>`),Yf=W(`<div role="status"><div class="confetti svelte-vzhxs2" aria-hidden="true"></div> <!> <!> <p class="svelte-vzhxs2"> </p></div>`),Xf=W(`<p class="say thought svelte-vzhxs2"><span class="sr svelte-vzhxs2">Du tænker:</span> <!></p>`),Zf=W(`<p class="say spoken svelte-vzhxs2"><span class="sr svelte-vzhxs2">Du siger:</span> <!></p>`),Qf=W(`<div class="name svelte-vzhxs2"> </div> <p class="say svelte-vzhxs2"> <!></p>`,1),$f=W(`<div class="portrait npc svelte-vzhxs2"><!></div>`),ep=W(`<div class="portrait pc svelte-vzhxs2"><!></div>`),tp=W(`<div><canvas class="svelte-vzhxs2"></canvas> <!> <!> <!> <!>  <!> <!> <div aria-live="polite"><!></div> <!> <!></div>`);function np(e,t){Ye(t,!0);let n=e=>{var t=Fi(),n=un(t),r=e=>{G(e,gf())},i=e=>{G(e,_f())};q(n,e=>{V(de)&&V(u)[1]?.kind===`ask`?e(r):V(de)&&V(u).length>1&&e(i,1)}),G(e,t)},r=Na(t,`delay`,3,0),i=Na(t,`kept`,3,null),a=Na(t,`names`,19,()=>({})),o=j(()=>Number.isInteger(t.scale*devicePixelRatio)),s,c,l=N(hu()),u=N([]),d=N(null),f=N(null),p=N(null),m=N(!1),h=new Set([`Tab`,`Enter`,` `,`Escape`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`v`,`V`]);function g(e){X.wake(),!h.has(e.key)||e.metaKey||e.ctrlKey||e.altKey||(_=!V(m),P(m,!0))}let _=!1;function v(e){V(m)&&e.pointerType===`mouse`&&e.target.closest?.(`.option`)&&P(m,!1)}function y(){X.wake(),P(m,!1)}qn(()=>{X.setBed(of(t.art,V(ae)?V(ae).to:V(T)).sound??`rum`,V(ae)?V(ae).seconds:1.5)}),qn(()=>{V(de)?.kind===`line`&&V(de).speaker!==`du`?X.say(V(de).speaker,V(de).text):X.hush()});let b=N(0);qn(()=>{if(V(de),P(b,0),V(de)?.kind!==`line`||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=Math.min(10,4+Math.floor(V(de).text.length/14)),t=0;P(b,1);let n=setInterval(()=>{t++,P(b,t>=e?0:t%2==0?1:2,!0),t>=e&&clearInterval(n)},130);return()=>clearInterval(n)});let x=N(null),S=N(!1),ee,C=null,w=()=>{},te=N(!1),ne=hi(()=>t.scene.arrival[0]),T=N(en(ne?.kind===`place`&&!ne.walk?ne.place:null)),re=N(en(hi(()=>r()>0))),ie,ae=N(null),oe,se=j(()=>of(t.art,V(T))),ce=e=>{let n=V(se).figures?.[e.id],r=(n===void 0?0:n-t.art.figures[e.id].x)-V(se).camera;return[e.rect[0]+r,e.rect[1],e.rect[2],e.rect[3]]},le=j(()=>t.scene.things.map(e=>({thing:e,x:ce(e)[0]})).filter(({thing:e,x:t})=>t+e.rect[2]>0&&t<960).sort((e,t)=>e.x-t.x).map(({thing:e})=>e)),ue=j(()=>V(u)[0]??null),de=j(()=>V(ue)?.kind===`line`||V(ue)?.kind===`thought`?V(ue):null),fe=j(()=>V(ue)?.kind===`ask`?V(ue):null),pe=j(()=>V(ue)?.kind===`end`?V(ue):null),E=j(()=>V(ue)?.kind===`party`?V(ue):null),me=j(()=>V(fe)?.answers.some(e=>e.thing)??!1),he=j(()=>V(me)?V(fe).answers.flatMap((e,n)=>e.thing?[{thing:t.scene.things.find(t=>t.id===e.thing),index:n}]:[]).filter(e=>e.thing):[]),D=j(()=>V(de)),O=j(()=>V(d)?bu(V(d),V(l)):[]),ge=N([]),k=e=>{let t=t=>t.option.task?0:be(e,t)?t.option.because||t.option.from?1:2:3;return bu(e,V(l)).filter(e=>!V(ge).includes(e.index)).sort((e,n)=>t(e)-t(n)||e.index-n.index)},_e=N([]),ve=!1,ye=!1,be=(e,t)=>t.earned&&!V(_e).includes(`${e.id}:${t.index}`),xe=j(()=>{if(V(fe)){let e=V(x)?.kind===`line`&&V(x).speaker!==`du`?V(x):null;return{head:e?e.text.length>58?e.text:`${bt(e)}: ${e.text}`:``,label:`Dit svar`,items:V(fe).answers.flatMap((e,t)=>e.thing?[]:[{text:e.text,pick:()=>it(t)}])}}if(V(ue)||!V(p))return null;let e=V(p);return{head:`Til ${e.name}:`,label:`Samtale med ${e.name}`,items:[...k(e).map(e=>({text:e.option.text,...e.earned&&e.option.because?{because:e.option.because}:{},...e.earned&&e.option.from?{from:e.option.from}:{},...e.option.task?{task:!0}:{},pick:()=>rt(e.index)})),{text:e.leave??`Jeg kigger mig lidt omkring.`,pick:Qe}]}}),Se=matchMedia(`(pointer: coarse)`).matches?44:32,Ce=Se===44?50:40,we=j(()=>V(xe)?28+(V(he).length?Ce:0)+V(xe).items.length*Se+8:0),Te=e=>[e[0]+16,e[1]+12,e[2]-32,e[3]-12],Ee=j(()=>t.scene.things.filter(e=>t.scene.people[e.id]).map(e=>({id:e.id,body:Te(ce(e))})));function De(e,t,n){let[r,i,a,o]=e,s=r+a/2,c=i+o/2,l=44*t.length,u=Math.max(...t.map(e=>28+(e.text.length+(e.because?e.because.length+3:0))*10.6)),d=Math.min(a/2+8,64),f=Math.round(n===`left`?Math.max(s-d,u+4):n===`right`?Math.min(s+d,956-u):Math.min(Math.max(s,u/2+4),956-u/2)),p=Math.round(n===`over`?Math.max(i-8-l,4):Math.min(Math.max(c-l/2,4),484-l));return t.map(()=>{let e=n===`over`?p+44:p+22,t={where:n,at:f,top:p,from:[s-f,c-e],box:[n===`left`?f-u:n===`right`?f:f-u/2,p,u,44]};return p+=44,t})}let Oe=(e,t)=>Math.max(0,Math.min(e[0]+e[2],t[0]+t[2])-Math.max(e[0],t[0]))*Math.max(0,Math.min(e[1]+e[3],t[1]+t[3])-Math.max(e[1],t[1]));function ke(e,t){let n=e=>e.reduce((e,t)=>e+V(Ee).reduce((e,n)=>e+Oe(t.box,n.body),0),0),r=e[0]+e[2]/2>480?`left`:`right`;return[r,r===`left`?`right`:`left`,`over`].map(n=>({where:n,places:De(e,t,n)})).reduce((e,t)=>n(t.places)<n(e.places)-200?t:e)}let Ae=j(()=>{if(!V(d))return null;let e=ke(ce(V(d)),V(O).map(e=>({text:e.option.text,...e.earned&&e.option.because?{because:e.option.because}:{}})));return{items:V(O).map((t,n)=>({...t,...e.places[n]}))}});function je(e,{place:{from:n,where:r},nr:i}){let a=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return{delay:a?0:i*25,duration:a?0:180,easing:Jd,css:e=>`transform: translate(${n[0]*t.scale*(1-e)}px, ${n[1]*t.scale*(1-e)}px) scale(${.3+.7*e}); opacity: ${Math.min(1,e*2.5)}`}}let Me=e=>e?`${e.where===`left`?`right:${(960-e.at)*t.scale}px`:`left:${e.at*t.scale}px`}; top:${e.top*t.scale}px`:``,Ne=j(()=>{let e=V(d)??V(f);if(V(me))return e?.name??t.scene.point??`Peg på den, du mener`;if(V(ue)||V(p)||!e)return null;let n=V(d)?null:ze(e);return n===`task`?`${e.name} har en opgave til dig`:n===`meet`?`Du har ikke talt med ${e.name} endnu`:n===`new`?t.scene.people[e.id]?`Du har noget nyt at sige til ${e.name}`:`${e.name}: her er noget nyt at se`:e.name}),Pe=()=>({scale:t.scale,place:V(T),move:V(ae),mark:V(m)&&(V(d)??V(f))?ce(V(d)??V(f)):null,marks:V(S)&&!V(ue)&&!V(d)?t.scene.things.map(ce):[],band:V(D)?96:V(we)?V(we)+12:0,speaker:V(de)?.kind===`line`?V(de).speaker:null,pose:V(de)?.kind===`line`?V(de).pose??null:null,cheer:!!V(E),flags:V(l).flags});qn(()=>{V(ue),V(d),V(f),V(m),V(S),V(l),t.scale,V(T),V(ae),w()});function Fe(e){V(p)&&e.some(e=>e.kind===`end`||e.kind===`place`||e.kind===`line`&&e.speaker!==`du`&&e.speaker!==V(p).id)&&P(p,null),P(u,e),e.some(e=>e.kind===`end`)&&(ve=ye=!0);for(let e=V(u)[0];e?.kind===`place`;e=V(u)[0]){t.art.wide?.places[e.place]||console.error(`Stedet "${e.place}" findes ikke i billedsiden for scenen "${t.scene.id}"`);let n=e.walk&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches?lf(t.art,V(T),e.place):0;if(n>0){P(ae,{from:V(T),to:e.place,start:performance.now(),seconds:n}),clearTimeout(oe),oe=setTimeout(Ie,n*1e3);break}P(T,e.place,!0),P(u,V(u).slice(1))}if(V(u)[0]?.kind===`go`){let{to:e,give:n}=V(u)[0];P(u,[]),P(p,null),n!==void 0&&e!==`kort`&&(ve=ye=!0),Le(),t.onleave?.(e,n)}else V(u)[0]?.kind===`party`&&X.cheer(V(u)[0].badge),V(p)&&V(u).length===0&&k(V(p)).length===0&&(P(p,null),P(ge,[])),Le(),(V(u)[0]?.kind===`ask`||V(u).length===0&&V(p))&&(et=performance.now()+tt),Ke()}function Ie(){clearTimeout(oe),V(ae)&&(P(T,V(ae).to,!0),P(ae,null),Fe(V(u).slice(1)))}function Le(){t.onkeep?.({state:V(l),place:V(T),used:V(_e),ended:ve,done:ye})}let Re=j(()=>{let e=t.scene.arrival.find(e=>e.kind===`line`&&e.speaker!==`du`);return e?.kind===`line`?e.speaker:null}),ze=e=>{let n=bu(e,V(l));return n.some(e=>e.option.task)?`task`:n.some(t=>be(e,t)&&(t.option.because||t.option.from))?`new`:t.scene.people[e.id]&&e.id!==V(Re)&&n.length>0&&!V(_e).some(t=>t.startsWith(`${e.id}:`))?`meet`:null},Be=j(()=>V(le).flatMap(e=>ze(e)?[{thing:e,sign:ze(e)}]:[])),Ve=null;qn(()=>{let e=V(Be).filter(e=>e.sign!==`meet`).map(e=>`${e.thing.id}:${e.sign}`);Ve&&!V(ue)&&e.some(e=>!Ve.includes(e))&&X.notice(),V(ue)&&Ve||(Ve=e)});function He(e){P(re,!1),P(p,null),P(ae,null),P(T,e.place,!0),P(_e,e.used),ye=e.done,ve=!1,P(x,null),P(d,null),P(f,null),C=null;let n=vu(t.scene,e.state,t.bring);P(l,n.state),Fe(n.shown)}function Ue(){P(_e,[]),ve=ye=!1,P(ge,[]),P(re,!1),P(p,null),clearTimeout(oe),P(ae,null),P(T,null),P(m,!1),P(S,!1);let e=yu(t.scene,hu());P(l,e.state),P(x,null),P(d,null),P(f,null),C=null,Fe(e.shown)}Pa(()=>{let e=!0,n=()=>{};hf(c,`./`,t.scene.background,t.art,Pe).then(t=>{if(!e)return t.stop();w=t.redraw,n=t.stop},()=>{e&&P(te,!0)});let a=()=>i()&&!i().ended?He(i()):Ue();return r()>0?ie=setTimeout(a,r()):a(),()=>{e=!1,clearTimeout(ie),clearTimeout(ee),clearTimeout(oe),n()}});let We=`:not([inert])`,Ge=e=>s?.querySelector(e+We);async function Ke(){await ui();let e=V(u)[0];!e&&V(p)?Ge(`.option`)?.focus():e?e.kind===`ask`?Ge(`.option`)?.focus():e.kind===`end`?Ge(`.choice`)?.focus():Ge(`.next`)?.focus():Ge(`[data-thing="${C??V(le)[0]?.id}"]`)?.focus()}async function qe(e){t.scene.people[e.id]?(P(ge,[]),P(p,e),C=e.id,P(f,null),P(S,!1),await ui(),Ge(`.option`)?.focus()):(X.thing(e.id),P(d,e),C=e.id,P(S,!1),await ui(),Ge(`.option`)?.focus())}async function Je(){let e=V(d)?.id;P(d,null),P(f,null),await ui(),e&&Ge(`[data-thing="${e}"]`)?.focus()}function Ze(e){e.detail>0&&performance.now()<et||Qe()}async function Qe(){let e=V(p)?.id;P(p,null),P(ge,[]),P(f,null),await ui(),e&&Ge(`[data-thing="${e}"]`)?.focus()}let $e=0,et=0,tt=350;function nt(e,t){e.detail>0&&performance.now()<et||t.pick()}function rt(e){let n=V(d)??V(p);if(!n)return;let r=xu(t.scene,n.id,e,V(l));$e=performance.now()+350,V(_e).includes(`${n.id}:${e}`)||P(_e,[...V(_e),`${n.id}:${e}`]),n===V(p)&&P(ge,[...V(ge),e]),P(l,r.state),P(d,null),P(f,null),Fe(r.shown)}function it(e){if(!V(fe))return;let n=Cu(t.scene,V(fe),e,V(l));$e=performance.now()+350,P(l,n.state),P(f,null),Fe(n.shown)}function at(e,t){e.detail>0&&performance.now()<et||it(t)}function ot(e){if(!(e&&e.detail>0&&performance.now()<$e)){if(V(ae))return Ie();V(pe)&&(ve=!1),V(de)&&P(x,V(de)),Fe(V(u).slice(1))}}function st(e){e.detail!==0&&(V(d)||V(xe)?Ge(`.option`)?.focus():Ke())}function ct(){P(S,!0),clearTimeout(ee),ee=setTimeout(()=>P(S,!1),2500)}function lt(e){V(m)&&P(f,e)}function ut(e){if(e.repeat&&(e.key===`Enter`||e.key===` `)){e.preventDefault();return}if(e.key===`Escape`&&V(d)){e.preventDefault(),Je();return}if(e.key===`Escape`&&V(p)&&!V(ue)){e.preventDefault(),Qe();return}if((e.key===`v`||e.key===`V`)&&!V(ue)&&!V(d)){ct();return}if(e.key===`l`||e.key===`L`){po();return}let t=e.key.startsWith(`Arrow`)?e.key.slice(5):null;if(!t||V(de))return;let n=[...s.querySelectorAll(V(pe)?`.choice`+We:V(me)?`.thing${We}, .chip${We}, .option${We}`:(V(d)||V(xe)?`.option`:`.thing`)+We)];if(n.length===0)return;e.preventDefault();let r=n.indexOf(document.activeElement);if(r<0||_&&(V(d)||V(xe)))return n[Math.max(r,0)].focus();n[(r+(t===`Right`||t===`Down`?1:-1)+n.length)%n.length].focus()}let dt=j(()=>V(D)?.kind===`thought`?V(D).mood??`dry`:V(D)?.kind===`line`&&V(D).speaker===`du`?V(D).mood??`talk`:V(xe)?`dry`:null),ft=matchMedia(`(prefers-reduced-motion: reduce)`).matches,pt=N(!1),mt=N(!1);qn(()=>{if(!V(xe)||V(D)||ft)return void P(mt,!1);let e,t=()=>e=setTimeout(()=>{P(mt,!0),e=setTimeout(()=>(P(mt,!1),t()),1100)},5e3+Math.random()*7e3);return t(),()=>clearTimeout(e)});let ht=j(()=>{let e=V(dt)===`doubt`||!V(dt)?`dry`:V(dt),t=V(D)?.kind===`line`&&V(D).speaker===`du`,n=e===`dry`||e===`talk`,r=t&&n?`dry`:e;return t&&V(b)===1?r=n?`talk`:e:t&&V(b)===2?r=n?`dry`:`talk`:!V(D)&&V(xe)&&V(pt)&&!ft?r=`talk`:!V(D)&&V(xe)&&V(mt)&&(r=`glad`),Yd.indexOf(r)}),gt={cheer:`glad`,greet:`glad`,wave:`glad`,worry:`doubt`,guard:`doubt`},_t=j(()=>{if(V(D)?.kind!==`line`||V(D).speaker===`du`)return null;let e=t.art.portraits?.[V(D).speaker];if(!e)return null;let n=t=>Math.max(0,e.moods.indexOf(e.moods.includes(t)?t:t===`doubt`?`dry`:`talk`)),r=V(D).mood??(V(D).pose?gt[V(D).pose]:void 0)??`talk`,i=r===`talk`?`talk`:r,a=r===`talk`?`dry`:`talk`,o=r===`talk`?`dry`:r;return{...e,cell:n(V(b)===1?i:V(b)===2?a:o)}}),vt=j(()=>{if(V(D)?.kind!==`line`||V(D).speaker===`du`||V(_t))return null;let e=t.art.faces?.[V(D).speaker];if(!e)return null;let n=e.cuts[V(D).pose??`talk`]??e.cuts.talk??e.cuts.stand;return{...e.sheets[n.sheet??0],cut:n}}),M=j(()=>t.scene.back===`kort`?`kortet`:t.scene.back?a()[t.scene.back]??t.scene.back:null);function yt(){t.scene.back&&(P(p,null),P(d,null),Le(),t.onleave?.(t.scene.back))}function bt(e){return e.kind===`thought`?``:e.speaker===`du`?`Du`:t.scene.people[e.speaker]?.name??e.speaker}function xt(e){return e.kind===`line`&&e.speaker!==`du`?t.scene.people[e.speaker]?.color??`#f6f1e4`:`#f6f1e4`}var St=tp();H(`keydown`,tn,g,!0),H(`pointerdown`,tn,y,!0),H(`pointerup`,tn,()=>X.wake(),!0);let Ct;var wt=F(St);Aa(wt,e=>c=e,()=>c);var Tt=L(wt,2),Et=e=>{G(e,vf())};q(Tt,e=>{V(te)&&e(Et)});var Dt=L(Tt,2),Ot=e=>{},kt=e=>{var n=jf(),r=un(n),i=e=>{var n=Sf(),r=un(n);aa(r,17,()=>V(he),e=>e.thing.id,(e,n)=>{var r=yf();R(e=>{Y(r,`data-thing`,V(n).thing.id),Y(r,`aria-label`,`Peg på ${V(n).thing.name??``}`),J(r,`left:${e??``}px; top:${V(n).thing.rect[1]*t.scale}px; width:${V(n).thing.rect[2]*t.scale}px; height:${V(n).thing.rect[3]*t.scale}px`)},[()=>ce(V(n).thing)[0]*t.scale]),U(`click`,r,e=>at(e,V(n).index)),H(`focus`,r,()=>lt(V(n).thing)),H(`blur`,r,()=>P(f,V(f)===V(n).thing?null:V(f))),H(`pointerenter`,r,()=>(P(f,V(n).thing),P(m,!1))),H(`pointerleave`,r,()=>P(f,V(f)===V(n).thing?null:V(f))),G(e,r)});var i=L(r,2),a=e=>{var n=xf(),r=F(n),i=e=>{var n=bf();R(()=>Y(n,`src`,`./${t.scene.hand??``}`)),G(e,n)};q(r,e=>{t.scene.hand&&e(i)});var a=L(r,1,!0);A(n),R(()=>{J(n,`bottom:${(V(we)+12)*t.scale}px`),K(a,V(Ne))}),G(e,n)};q(i,e=>{V(Ne)&&e(a)}),G(e,n)};q(r,e=>{V(me)&&e(i)});var a=L(r,2),o=e=>{var t=Cf();U(`click`,t,Ze),G(e,t)};q(a,e=>{V(p)&&!V(fe)&&e(o)});var s=L(a,2),c=F(s),l=I(F(c),!0);A(c);var u=L(c,2),d=e=>{var n=Ef();aa(n,21,()=>V(he),e=>e.thing.id,(e,n)=>{let r=j(()=>t.art?.figures[V(n).thing.id]);var i=Tf(),a=F(i),o=e=>{var n=wf(),i=I(n);R(()=>{Y(i,`src`,`./${V(r).sheet??``}`),J(i,`transform:scale(${t.scale??``}) translate(${-V(r).head[0]}px, ${-V(r).head[1]}px)`)}),G(e,n)};q(a,e=>{V(r)?.head&&e(o)});var s=I(L(a,2),!0);A(i),R(()=>K(s,V(n).thing.name)),U(`click`,i,e=>at(e,V(n).index)),H(`focus`,i,()=>lt(V(n).thing)),H(`blur`,i,()=>P(f,V(f)===V(n).thing?null:V(f))),H(`pointerenter`,i,()=>(P(f,V(n).thing),P(m,!1))),H(`pointerleave`,i,()=>P(f,V(f)===V(n).thing?null:V(f))),G(e,i)}),A(n),G(e,n)};q(u,e=>{V(he).length&&e(d)});var h=L(u,2);aa(h,23,()=>V(xe).items,(e,t)=>t+e.text,(e,n)=>{var r=Af();let i;var a=F(r),o=F(a),s=e=>{G(e,Df())};q(o,e=>{V(n).task&&e(s)});var c=L(o,2),l=I(c,!0),u=L(c,2),d=e=>{var t=Of(),r=I(t);R(()=>K(r,`(${V(n).because??``})`)),G(e,t)};q(u,e=>{V(n).because&&e(d)});var f=L(u,2),p=e=>{let r=j(()=>t.art.figures[V(n).from]);var i=kf(),a=un(i),o=I(a),s=I(L(a,2));R(()=>{Y(o,`src`,`./${V(r).sheet??``}`),J(o,`transform:scale(${t.scale??``}) translate(${-V(r).head[0]}px, ${-V(r).head[1]}px)`),K(s,`(hørt af ${t.scene.people[V(n).from]?.name??``})`)}),G(e,i)};q(f,e=>{V(n).from&&t.art?.figures[V(n).from]?.head&&e(p)}),A(a),A(r),R(()=>{i=xa(r,1,`option svelte-vzhxs2`,null,i,{task:V(n).task}),K(l,V(n).text)}),U(`click`,r,e=>nt(e,V(n))),H(`pointerenter`,r,()=>P(pt,!0)),H(`pointerleave`,r,()=>P(pt,!1)),H(`focus`,r,()=>P(pt,V(m),!0)),H(`blur`,r,()=>P(pt,!1)),G(e,r)}),A(h),A(s),R(()=>{J(s,`height:${V(we)*t.scale}px; --row:${Se}; --names:${Ce}`),K(l,V(xe).head),Y(h,`aria-label`,V(xe).label)}),G(e,n)},At=e=>{var n=Lf(),r=un(n);aa(r,17,()=>V(le),e=>e.id,(e,n)=>{var r=Mf();R(e=>{Y(r,`data-thing`,V(n).id),Y(r,`aria-label`,V(n).name),Y(r,`aria-expanded`,V(d)?.id===V(n).id),Y(r,`tabindex`,V(d)?-1:0),J(r,`left:${e??``}px; top:${V(n).rect[1]*t.scale}px; width:${V(n).rect[2]*t.scale}px; height:${V(n).rect[3]*t.scale}px`)},[()=>ce(V(n))[0]*t.scale]),U(`click`,r,()=>qe(V(n))),H(`focus`,r,()=>lt(V(n))),H(`blur`,r,()=>P(f,V(f)===V(n)?null:V(f))),H(`pointerenter`,r,()=>(P(f,V(n)),P(m,!1))),H(`pointerleave`,r,()=>P(f,V(f)===V(n)?null:V(f))),G(e,r)});var i=L(r,2),a=e=>{var t=Pf(),n=un(t),r=L(n,2);aa(r,21,()=>V(Ae).items,e=>e.index,(e,t)=>{var n=Nf();let r;var i=F(n),a=F(i),o=I(a,!0),s=L(a,2),c=e=>{var n=Of(),r=I(n);R(()=>K(r,`(${V(t).option.because??``})`)),G(e,n)};q(s,e=>{V(t).earned&&V(t).option.because&&e(c)}),A(i),A(n),R(()=>{r=xa(n,1,`option svelte-vzhxs2`,null,r,{earned:V(t).earned}),K(o,V(t).option.text)}),U(`click`,n,()=>rt(V(t).index)),ya(7,n,()=>je,()=>({place:V(t),nr:V(t).index})),G(e,n)}),A(r),R(e=>{xa(r,1,`menu ${V(Ae).items[0]?.where??``}`,`svelte-vzhxs2`),Y(r,`aria-label`,`Valg: ${V(d).name??``}`),J(r,e)},[()=>Me(V(Ae).items[0])]),U(`click`,n,Je),G(e,t)},o=e=>{var t=Ff();U(`click`,t,ct),G(e,t)};q(i,e=>{V(d)&&V(Ae)?e(a):e(o,-1)});var s=L(i,2),c=e=>{var t=If(),n=I(t,!0);R(()=>K(n,V(Ne))),G(e,t)};q(s,e=>{V(Ne)&&e(c)}),G(e,n)},jt=e=>{var n=Bf(),r=F(n),i=I(r,!0),a=L(r,2);aa(L(a,2),17,()=>t.scene.exits,e=>e.text,(e,n)=>{var r=Rf(),i=I(r,!0);R(()=>K(i,V(n).text)),U(`click`,r,()=>(Le(),t.onleave?.(V(n).to,V(n).give))),G(e,r)},e=>{var t=zf();U(`click`,t,Ue),G(e,t)}),A(n),R(()=>K(i,V(pe).text)),U(`click`,a,ot),G(e,n)},Mt=e=>{var t=Vf();U(`click`,t,ot),G(e,t)};q(Dt,e=>{V(re)?e(Ot):V(xe)?e(kt,1):V(ue)?V(pe)?e(jt,3):e(Mt,-1):e(At,2)});var Nt=L(Dt,2);_o(Nt,{onclicked:st});var Pt=L(Nt,2),Ft=e=>{var t=Hf();R(()=>Y(t,`aria-label`,`Tilbage til ${V(M)??``}`)),U(`click`,t,yt),G(e,t)};q(Pt,e=>{V(M)&&!V(re)&&!V(pe)&&e(Ft)});var It=L(Pt,2),Lt=e=>{var n=Fi();aa(un(n),17,()=>V(Be),e=>e.thing.id+e.sign,(e,n)=>{var r=Gf();let i;var a=F(r),o=L(F(a),2),s=e=>{G(e,Uf())},c=e=>{G(e,Wf())};q(o,e=>{V(n).sign===`task`?e(s):e(c,-1)}),A(a),A(r),R((e,t)=>{i=xa(r,1,`sign ${V(n).sign??``}`,`svelte-vzhxs2`,i,{quiet:!!V(ue)||!!V(p)||!!V(d)}),J(r,`left:${e??``}px; top:${t??``}px`)},[()=>(ce(V(n).thing)[0]+V(n).thing.rect[2]/2-22)*t.scale,()=>Math.max(V(n).thing.rect[1]-(t.scene.people[V(n).thing.id]?36:22),2)*t.scale]),U(`click`,r,()=>qe(V(n).thing)),H(`pointerenter`,r,()=>(P(f,V(n).thing),P(m,!1))),H(`pointerleave`,r,()=>P(f,V(f)===V(n).thing?null:V(f))),G(e,r)}),G(e,n)};q(It,e=>{V(re)||V(E)||V(pe)||e(Lt)});var Rt=L(It,2),zt=e=>{var t=Yf();let n;var r=F(t);aa(r,21,()=>Array(V(E).badge?46:26),Zi,(e,t,n)=>{var r=Kf();J(r,`--x:${n*137%100}; --d:${n*53%17}; --c:${n%5}; --r:${n*29%7}`),G(e,r)}),A(r);var i=L(r,2),a=e=>{var t=qf();R(()=>Y(t,`src`,`./grafik/netvaerksoeen/emblem.png`)),G(e,t)};q(i,e=>{V(E).badge&&e(a)});var o=L(i,2),s=e=>{var t=Jf();R(()=>Y(t,`src`,`./${V(E).image??``}`)),G(e,t)};q(o,e=>{V(E).image&&e(s)});var c=I(L(o,2),!0);A(t),R(()=>{n=xa(t,1,`party svelte-vzhxs2`,null,n,{badge:V(E).badge,prized:!!V(E).image}),K(c,V(E).text)}),G(e,t)};q(Rt,e=>{V(E)&&e(zt)});var Bt=L(Rt,2);let Vt;var Ht=F(Bt),Ut=e=>{var t=Fi(),r=un(t),i=e=>{var t=Xf(),r=L(F(t)),i=L(r);n(i),A(t),R(()=>K(r,`(${V(D).text??``})`)),G(e,t)},a=e=>{var t=Zf(),r=L(F(t),1,!0),i=L(r);n(i),A(t),R(()=>K(r,V(D).text)),G(e,t)},o=e=>{var t=Qf(),r=un(t),i=I(r,!0),a=L(r,2),o=F(a,!0),s=L(o);n(s),A(a),R((e,t)=>{J(r,`color:${e??``}`),K(i,t),K(o,V(D).text)},[()=>xt(V(D)),()=>bt(V(D))]),G(e,t)};q(r,e=>{V(D).kind===`thought`?e(i):V(D).speaker===`du`?e(a,1):e(o,-1)}),G(e,t)};q(Ht,e=>{V(D)&&e(Ut)}),A(Bt);var Wt=L(Bt,2),Gt=e=>{var t=$f(),n=F(t);{let e=j(()=>V(_t).y??0);rf(n,{get base(){return`./`},get sheet(){return V(_t).sheet},get cellW(){return V(_t).cellW},get cells(){return V(_t).moods.length},get cell(){return V(_t).cell},get y(){return V(e)}})}A(t),G(e,t)},Kt=e=>{var t=Fi();Gi(un(t),()=>V(D),e=>{var t=$f();rf(F(t),{get base(){return`./`},get sheet(){return V(vt).sheet},get cellW(){return V(vt).cellW},get cells(){return V(vt).cells},get cell(){return V(vt).cut.cell},get x(){return V(vt).cut.x},get y(){return V(vt).cut.y},lively:!0}),A(t),G(e,t)}),G(e,t)};q(Wt,e=>{V(_t)&&!V(re)?e(Gt):V(vt)&&!V(re)&&e(Kt,1)});var qt=L(Wt,2),Jt=e=>{var t=ep(),n=F(t);{let e=j(()=>tf().sheet),t=j(()=>tf().cellW);rf(n,{get base(){return`./`},get sheet(){return V(e)},get cellW(){return V(t)},get cells(){return Yd.length},get cell(){return V(ht)},y:2,mirror:!0})}A(t),G(e,t)};q(qt,e=>{V(dt)&&!V(re)&&!V(pe)&&(V(D)||V(xe))&&e(Jt)}),A(St),Aa(St,e=>s=e,()=>s),R(()=>{Ct=xa(St,1,`stage svelte-vzhxs2`,null,Ct,{keys:V(m),crisp:V(o)}),J(St,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),Vt=xa(Bt,1,`band svelte-vzhxs2`,null,Vt,{theirs:V(vt)||V(_t),mine:V(dt)&&V(D)})}),U(`keydown`,St,ut),U(`pointermove`,St,v),G(e,St),Xe()}Ci([`keydown`,`pointermove`,`click`]);var rp=W(`<span class="letter svelte-kk8cjo"> </span>`),ip=W(`<span class="word svelte-kk8cjo" aria-hidden="true"></span>`),ap=W(`<i></i>`),op=W(`<div><div class="sea svelte-kk8cjo"><img class="back svelte-kk8cjo" alt=""/> <canvas class="svelte-kk8cjo"></canvas></div> <div class="dusk svelte-kk8cjo"></div> <h1 aria-label="Orders of Worth" class="svelte-kk8cjo"></h1> <div class="lights svelte-kk8cjo" aria-hidden="true"></div> <button><span class="press svelte-kk8cjo">Tryk for at starte</span></button> <p class="version svelte-kk8cjo"> </p> <!></div>`);function sp(e,t){Ye(t,!0);let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=[`ORDERS`,`OF`,`WORTH`],i=N(en(n)),a=N(en(n)),o=N(!1),s,c=!1,l=`0.3.0`.split(`.`).slice(0,2).join(`.`);function u(e){c&&(c=!1,e.stopPropagation(),e.preventDefault())}let d,f=j(()=>Number.isInteger(t.scale*devicePixelRatio));async function p(){P(i,!0),V(a)||(P(a,!0),await ui(),s.focus({preventScroll:!0}))}let m=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),r,i)},h=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},g=[[36,96],[128,22],[214,118],[262,36],[318,150],[402,20],[446,92],[512,44],[566,138],[612,28],[704,168],[742,62],[826,30],[878,150],[934,74],[160,160],[478,176],[650,96]],_=[70,215,345,477,620,760,888];function v(e,t,n){let r=(n-t.at)/.7;if(!(r<0||r>1))for(let n=0;n<26;n++){let i=r*190-n*2.2;if(i<0)continue;let a=1-n/26;m(e,t.x+t.dx*i,t.y+t.dy*i,n<3?2:1,n<3?2:1,`rgba(255, 244, 200, ${(a*(1-r*.6)).toFixed(2)})`)}}function y(e,t,n){e.clearRect(0,0,960,540),g.forEach(([n,r],i)=>{let a=Math.floor(t/(1.3+i%5*.45)+i*.37),o=h(i,a,3);o<.3||(m(e,n,r,1,1,o>.8?`#ffffff`:`#d9c8f0`),o>.93&&(m(e,n-1,r,3,1,`#fff4c8`),m(e,n,r-1,1,3,`#fff4c8`)))});for(let r of n)v(e,r,t);if(t%5<.6){m(e,472,300,11,1,`#fff0a8`),m(e,477,295,1,11,`#fff0a8`),m(e,476,299,3,3,`#ffffff`);for(let n=358;n<392;n+=3)h(n,Math.floor(t*4),5)>.4&&m(e,474+Math.floor(h(n,1,2)*5),n,4,1,`rgba(255, 240, 168, 0.8)`)}for(let n=0;n<6;n++)h(n,Math.floor(t*3+n*.4),11)>.6&&m(e,866+n*9,327,1,1,`#fffbe8`);let r=Math.floor(t*2.5);_.forEach((t,n)=>{for(let i=0;i<5;i++){let a=h(n*7+i,r,4);if(a<.45)continue;let o=358+Math.floor(h(n,i,r)*20)*3;m(e,t-8+Math.floor(h(i,n,r+1)*14),o,3+i%3,1,a>.85?`rgba(255, 240, 168, 0.9)`:`rgba(240, 132, 36, 0.7)`)}});for(let t=0;t<26;t++){let n=250+Math.floor(h(t,r,6)*700),i=372+Math.floor(h(t,r,7)*160);m(e,n,i,2,1,`rgba(160, 136, 232, 0.55)`)}let i=h(Math.floor(t*5),2,8)>.45,a=i?24:20;for(let t=-a;t<=a;t+=2){let n=Math.round(Math.sqrt(a*a-t*t));m(e,88-n,426+t,n*2,2,`rgba(252, 208, 94, 0.07)`)}i&&m(e,86,421,4,6,`rgba(255, 251, 232, 0.5)`);let o=t/140%2,s=150+(o<1?o:2-o)*660;m(e,s-3,361,7,2,`#1a0f2e`),m(e,s,356,1,5,`#1a0f2e`),m(e,s+(o<1?1:-2),357,2,3,`#2a1436`),m(e,s,355,1,1,`#fff0a8`),h(Math.floor(t*2),1,1)>.4&&m(e,s-1,365,3,1,`rgba(255, 240, 168, 0.6)`)}Pa(()=>{X.setBed(`ivrig`,2),X.wake();let e=setTimeout(async()=>{P(a,!0),await ui(),s.focus({preventScroll:!0})},n?0:3100),t;if(!n){let e=d.getContext(`2d`),n=performance.now(),r=[{at:.75,x:150,y:52,dx:.94,dy:.34}],i=24+Math.random()*30;t=setInterval(()=>{if(document.hidden)return;let t=(performance.now()-n)/1e3;if(t>i){let e=Math.random()<.5;r.push({at:t,x:e?60+Math.random()*300:900-Math.random()*300,y:16+Math.random()*70,dx:e?.94:-.94,dy:.34}),r.length>3&&r.shift(),i=t+22+Math.random()*40}y(e,t,r)},80)}return()=>{clearTimeout(e),clearInterval(t)}});function b(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if((e.key===`Tab`||e.key.startsWith(`Arrow`)||e.key===`Enter`||e.key===` `)&&P(o,!0),e.metaKey||e.ctrlKey||e.altKey||e.key===`Tab`)return;let n=e.key===`Enter`||e.key===` `;V(a)?n&&!e.repeat&&!(document.activeElement instanceof HTMLButtonElement)&&(e.preventDefault(),t.onstart()):(n&&e.preventDefault(),p())}function x(e){X.wake(),P(o,!1),V(a)||(c=!0,p())}var S=op();H(`keydown`,tn,b,!0),H(`pointerdown`,tn,x,!0),H(`pointerup`,tn,()=>X.wake(),!0),H(`click`,tn,u,!0);let ee;var C=F(S),w=F(C),te=L(w,2);Aa(te,e=>d=e,()=>d),A(C);var ne=L(C,4);aa(ne,21,()=>r,Zi,(e,t,n)=>{var i=ip();aa(i,21,()=>V(t),Zi,(e,t,i)=>{var a=rp(),o=I(a,!0);R(e=>{J(a,`--nr:${e??``}`),K(o,V(t))},[()=>r.slice(0,n).join(``).length+i]),G(e,a)}),A(i),G(e,i)}),A(ne);var T=L(ne,2);aa(T,21,()=>Array(17),Zi,(e,t,n)=>{var r=ap();J(r,`--nr:${n}`),xa(r,1,`svelte-kk8cjo`,null,{},{big:n===8}),G(e,r)}),A(T);var re=L(T,2);let ie;Aa(re,e=>s=e,()=>s);var ae=L(re,2),oe=I(ae);_o(L(ae,2),{}),A(S),R(()=>{ee=xa(S,1,`splash svelte-kk8cjo`,null,ee,{skipped:V(i),crisp:V(f),keys:V(o)}),J(S,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),Y(w,`src`,`./grafik/kort/forside.png`),Y(te,`width`,960),Y(te,`height`,540),ie=xa(re,1,`start svelte-kk8cjo`,null,ie,{ready:V(a)}),K(oe,`Prototype · v${l??``}`)}),U(`click`,re,()=>V(a)&&t.onstart()),G(e,S),Xe()}Ci([`click`]);var cp=W(`<button><span class="who svelte-ixu1jo"></span></button>`),lp=W(`<div><img class="back svelte-ixu1jo" alt=""/> <div class="dusk svelte-ixu1jo"></div> <h1 class="svelte-ixu1jo">Hvem er du?</h1> <p class="sub svelte-ixu1jo">Du er marketingmedarbejder. <span class="later svelte-ixu1jo">Flere professioner kommer senere.</span></p> <div class="row" role="group" aria-label="Vælg din figur"></div> <!></div>`);function up(e,t){Ye(t,!0);let n=Na(t,`enter`,3,0),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=j(()=>Number.isInteger(t.scale*devicePixelRatio)),a,o=N(!1),s=N(null),c=r?0:450,l=N(null),u=e=>V(s)===e?3:+(V(l)===e);function d(e){V(s)||(P(s,e,!0),ef(e),setTimeout(t.ondone,c))}function f(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if(!(e.metaKey||e.ctrlKey||e.altKey)&&((e.key===`Tab`||e.key===`Enter`||e.key===` `||e.key.startsWith(`Arrow`))&&P(o,!0),e.key===`ArrowLeft`||e.key===`ArrowRight`)){e.preventDefault();let t=document.activeElement?.dataset.look,n=Xd[(Math.max(0,Xd.findIndex(e=>e.id===t))+(e.key===`ArrowRight`?1:-1)+Xd.length)%Xd.length];a.querySelector(`[data-look="${n.id}"]`)?.focus()}}Pa(()=>{a.querySelector(`[data-look="${$d.chosen?$d.id:Xd[0].id}"]`)?.focus({preventScroll:!0})});var p=lp();H(`keydown`,tn,f,!0),H(`pointerdown`,tn,()=>(X.wake(),P(o,!1)),!0),H(`pointerup`,tn,()=>X.wake(),!0);let m;var h=F(p),g=L(h,8);aa(g,23,()=>Xd,e=>e.id,(e,n,r)=>{var i=cp();let a;var c=I(i);R((e,o)=>{a=xa(i,1,`card svelte-ixu1jo`,null,a,{marked:V(s)===V(n).id}),Y(i,`aria-label`,V(n).label),Y(i,`data-look`,V(n).id),J(i,`left:${(148+V(r)*228)*t.scale}px`),J(c,`width:${V(n).bigW*t.scale}px; left:${e??``}px; background-image:url(./${V(n).big??``}); background-size:${V(n).bigW*4*t.scale}px ${244*t.scale}px; background-position:${o??``}px 0`)},[()=>Math.floor((204-V(n).bigW)/2)*t.scale,()=>-u(V(n).id)*V(n).bigW*t.scale]),U(`click`,i,()=>d(V(n).id)),H(`pointerenter`,i,()=>P(l,V(n).id,!0)),H(`pointerleave`,i,()=>P(l,V(l)===V(n).id?null:V(l),!0)),H(`focus`,i,()=>V(o)&&P(l,V(n).id,!0)),H(`blur`,i,()=>P(l,V(l)===V(n).id?null:V(l),!0)),G(e,i)}),A(g),_o(L(g,2),{}),A(p),Aa(p,e=>a=e,()=>a),R(()=>{m=xa(p,1,`choose svelte-ixu1jo`,null,m,{keys:V(o),crisp:V(i)}),J(p,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),Y(h,`src`,`./grafik/kort/forside.png`)}),ya(5,p,()=>Ia,()=>({duration:r?0:n()})),G(e,p),Xe()}Ci([`click`]);var dp=W(`<p class="failed svelte-1scdtv3" role="alert">Kortet kunne ikke hentes. Prøv at hente siden igen.</p>`),fp=W(`<img class="badge svelte-1scdtv3" alt="Emblem"/>`),pp=Pi(`<svg class="lock svelte-1scdtv3" viewBox="0 0 7 8" aria-hidden="true"><path d="M2 0h3v1H2zM1 1h1v2H1zM5 1h1v2H5zM0 3h7v5H0z"></path></svg>`),mp=W(`<button><span class="name svelte-1scdtv3"><!> <!> </span></button>`),hp=W(`<button class="who svelte-1scdtv3" aria-label="Vælg en anden figur"><span class="small svelte-1scdtv3"><!></span></button>`),gp=W(`<button class="next svelte-1scdtv3" aria-label="Videre"></button> <div class="band svelte-1scdtv3" aria-live="polite"><p class="thought svelte-1scdtv3"><span class="sr svelte-1scdtv3">Du tænker:</span> </p></div> <div class="portrait svelte-1scdtv3"><!></div>`,1),_p=W(`<div><canvas class="svelte-1scdtv3"></canvas> <!> <h1 class="svelte-1scdtv3">Hvor vil du hen?</h1> <!> <!> <!> <!></div>`);function vp(e,t){Ye(t,!0);let n=Na(t,`enter`,3,0),r=Na(t,`earned`,19,()=>[]),i=Na(t,`fresh`,3,null),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=j(()=>Number.isInteger(t.scale*devicePixelRatio)),s=e=>Ka(e,r()),c,l,u=N(!1),d=N(!1),f=N(null);function p(e){if(s(e))return t.onenter(e);P(f,{world:e,text:e.closed??`Dertil går der ingen færge endnu.`},!0),queueMicrotask(()=>c.querySelector(`.next`)?.focus())}function m(){let e=V(f)?.world.id;P(f,null),queueMicrotask(()=>c.querySelector(`[data-world="${e}"]`)?.focus())}function h(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if(e.metaKey||e.ctrlKey||e.altKey)return;if((e.key===`Tab`||e.key===`Enter`||e.key===` `||e.key.startsWith(`Arrow`))&&P(d,!0),e.key===`Escape`&&V(f))return m();if(!e.key.startsWith(`Arrow`)||V(f))return;let t=[...c.querySelectorAll(`.world`)],n=t.indexOf(document.activeElement);if(e.preventDefault(),n<0)return t[0]?.focus();t[(n+(e.key===`ArrowRight`||e.key===`ArrowDown`?1:-1)+t.length)%t.length].focus()}let g=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(Math.round(t),Math.round(n),r,i)},_=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function v(e){let t=document.createElement(`canvas`);t.width=960,t.height=540;let n=t.getContext(`2d`);n.drawImage(e,0,0,960,540);let r=n.getImageData(0,0,960,540),i=r.data,a=e=>{let t=i[e*4],n=i[e*4+1],r=i[e*4+2];return r>70&&r>t*1.25&&r>n*1.6&&t<150&&n<110},o=new Uint8Array(518400),c=[],l=e=>{!o[e]&&a(e)&&(o[e]=1,c.push(e))};for(let e=0;e<960;e++)l(e),l(517440+e);for(let e=0;e<540;e++)l(e*960),l(e*960+960-1);for(;c.length;){let e=c.pop(),t=e%960;t>0&&l(e-1),t<959&&l(e+1),e>=960&&l(e-960),e<517440&&l(e+960)}let u=new Int32Array(518400),d=[0],f=[[0,0,0,0]];for(let e=0;e<518400;e++){if(o[e]||u[e])continue;let t=d.length,n=0,r=960,i=540,a=0,s=0;for(u[e]=t,c.push(e);c.length;){let e=c.pop(),l=e%960,d=(e-l)/960;n++,r=Math.min(r,l),a=Math.max(a,l),i=Math.min(i,d),s=Math.max(s,d);for(let n of[l>0?e-1:-1,l<959?e+1:-1,e-960,e+960])n>=0&&n<518400&&!o[n]&&!u[n]&&(u[n]=t,c.push(n))}d.push(n),f.push([r,i,a,s])}let p=qa.map(e=>{let t=new Map;for(let n=e.rect[1];n<Math.min(540,e.rect[1]+e.rect[3]);n++)for(let r=e.rect[0];r<Math.min(960,e.rect[0]+e.rect[2]);r++){let e=u[n*960+r];e&&t.set(e,(t.get(e)??0)+1)}return[...t].sort((e,t)=>t[1]-e[1])[0]?.[0]??0}),m=new Uint8Array(518400);qa.forEach((e,t)=>{if(s(e))return;let n=p[t],[r,i,a,o]=f[n],c=new Int32Array(540).fill(960),l=new Int32Array(540).fill(-1),h=new Int32Array(960).fill(540),g=new Int32Array(960).fill(-1);for(let e=i;e<=o;e++)for(let t=r;t<=a;t++)u[e*960+t]===n&&(c[e]=Math.min(c[e],t),l[e]=Math.max(l[e],t),h[t]=Math.min(h[t],e),g[t]=Math.max(g[t],e));for(let e=i;e<=o;e++)for(let t=r;t<=a;t++)t>=c[e]&&t<=l[e]&&e>=h[t]&&e<=g[t]&&(m[e*960+t]=1);if(e.outline){let t=document.createElement(`canvas`);t.width=960,t.height=540;let n=t.getContext(`2d`);n.beginPath(),e.outline.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.fill();let r=n.getImageData(0,0,960,540).data;for(let e=0;e<518400;e++)r[e*4+3]>127&&(m[e]=1)}for(let t=e.rect[1];t<Math.min(540,e.rect[1]+e.rect[3]);t++)for(let n=e.rect[0];n<Math.min(960,e.rect[0]+e.rect[2]);n++){let r=u[t*960+n];if(!r||p.includes(r)||d[r]>2500)continue;let[i,a,o,s]=f[r],c=(i+o)/2,l=(a+s)/2;c>=e.rect[0]&&c<e.rect[0]+e.rect[2]&&l>=e.rect[1]&&l<e.rect[1]+e.rect[3]&&(m[t*960+n]=1)}});for(let e=0;e<518400;e++){if(!m[e])continue;let t=.3*i[e*4]+.59*i[e*4+1]+.11*i[e*4+2];i[e*4]=t*.5+16,i[e*4+1]=t*.47+13,i[e*4+2]=t*.58+36}return n.putImageData(r,0,0),{base:t,sea:o}}function y(e,t,n,r){g(e,t-8,n-1,17,1,`#2a1436`),g(e,t-7,n,15,1,`#e0a25c`),g(e,t-7,n+1,15,2,`#b07a44`),g(e,t-6,n+3,13,1,`#6b4424`),g(e,t-5,n+4,11,1,`#2a1436`),g(e,t-9,n+5,19,1,`rgba(185, 168, 240, 0.5)`),g(e,t+4,n-7,1,7,`#2a1436`),g(e,t+3,n-8,3,3,r?`#fff0a8`:`#fcd05e`),g(e,t+2,n-7,5,1,r?`#fcd05e`:`#f08424`)}function b(e,t,n){let r=[5,9,11,13,13,13,13,11,9,7,5,5,3,3,1,1];r.forEach((r,i)=>g(e,t-(r+1)/2,n+i,r+2,1,`#2a1436`)),g(e,t-2,n-1,5,1,`#2a1436`),g(e,t,n+r.length,1,1,`#2a1436`),r.forEach((r,i)=>g(e,t-(r-1)/2,n+i,r,1,i<9?`#f6d98a`:`#e8a13c`)),g(e,t-2,n+3,5,5,`#2a1436`),g(e,t-1,n+4,3,3,`#fffbe8`)}Pa(()=>{X.setBed(`rolig`,1.5);let e=i()?qa.find(e=>e.opensWith===i()&&e.opened):void 0;e&&(P(f,{world:e,text:e.opened},!0),queueMicrotask(()=>c.querySelector(`.next`)?.focus()));let t=new Image,n,r=!0;return t.onerror=()=>r&&P(u,!0),t.onload=()=>{if(!r||!l)return;let{base:e,sea:i}=v(t),o=l.getContext(`2d`),s=performance.now(),c={at:6+Math.random()*14,y:0,dir:1},u={at:4+Math.random()*8,x:0,y:0},d=()=>{if(document.hidden)return;let t=(performance.now()-s)/1e3;if(o.drawImage(e,0,0),a){y(o,228,328,!1),b(o,186,272);return}let n=Math.floor(t*2);for(let e=0;e<70;e++){let t=Math.floor(_(e,n,1)*957),r=Math.floor(_(e,n,2)*540);i[r*960+t]&&i[r*960+t+2]&&g(o,t,r,2,1,e%5==0?`#8f7be0`:`#5b47b4`)}if(t%4<.6&&(g(o,54,166,15,1,`#fff0a8`),g(o,61,160,1,13,`#fff0a8`),g(o,60,165,3,3,`#ffffff`)),y(o,228,328+ +(Math.sin(t*1.7)>.5),_(Math.floor(t*6),3,9)>.35),b(o,186,272+(Math.sin(t*2.4)>0?0:2)),t>u.at){u.x===0&&(u={...u,x:20+Math.floor(Math.random()*920),y:20+Math.floor(Math.random()*500)});let e=Math.floor((t-u.at)*5),n=i[u.y*960+u.x]&&i[u.y*960+u.x-5]&&i[u.y*960+u.x+6];e<4&&n?(g(o,u.x-e-1,u.y,2,1,`#b9a8f0`),g(o,u.x+e+1,u.y,2,1,`#b9a8f0`),e<2&&g(o,u.x,u.y-1,1,1,`#ffffff`)):u={at:n?t+5+Math.random()*12:t,x:0,y:0}}if(t>c.at){let e=t-c.at;c.y===0&&(c={...c,y:40+Math.floor(Math.random()*440),dir:Math.random()<.5?1:-1});let n=c.dir>0?-10+e*95:970-e*95,r=c.y+Math.sin(e*1.3)*10,i=Math.floor(e*5)%2==0;for(let[e,t]of i?[[-3,-1],[-2,0],[-1,0],[0,1],[1,0],[2,0],[3,-1]]:[[-3,1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,1]])g(o,n+e,r+t+1,1,1,`rgba(13,11,30,0.5)`),g(o,n+e,r+t,1,1,`#f6f1e4`);(n<-20||n>980)&&(c={at:t+25+Math.random()*45,y:0,dir:1})}};d(),a||(n=setInterval(d,100))},t.src=`./grafik/kort/verdenskort.png`,()=>{r=!1,clearInterval(n)}});var x=_p();H(`keydown`,tn,h,!0),H(`pointerdown`,tn,()=>(X.wake(),P(d,!1)),!0),H(`pointerup`,tn,()=>X.wake(),!0);let S;var ee=F(x);Aa(ee,e=>l=e,()=>l);var C=L(ee,2),w=e=>{G(e,dp())};q(C,e=>{V(u)&&e(w)});var te=L(C,4);aa(te,17,()=>qa,e=>e.id,(e,n)=>{var i=mp();let a;var o=F(i),c=F(o),l=e=>{var t=fp();R(()=>Y(t,`src`,`./grafik/netvaerksoeen/emblem.png`)),G(e,t)},u=j(()=>V(n).emblem&&r().includes(V(n).emblem));q(c,e=>{V(u)&&e(l)});var d=L(c,2),m=e=>{G(e,pp())},h=j(()=>!s(V(n)));q(d,e=>{V(h)&&e(m)});var g=L(d);A(o),A(i),R((e,r)=>{a=xa(i,1,`world svelte-1scdtv3`,null,a,{open:e}),Y(i,`data-world`,V(n).id),Y(i,`aria-label`,`${V(n).name??``}${r??``}`),Y(i,`tabindex`,V(f)?-1:0),J(i,`left:${V(n).rect[0]*t.scale}px; top:${V(n).rect[1]*t.scale}px; width:${V(n).rect[2]*t.scale}px; height:${V(n).rect[3]*t.scale}px`),J(o,`left:${(V(n).tag[0]-V(n).rect[0])*t.scale}px; top:${(V(n).tag[1]-V(n).rect[1])*t.scale}px`),K(g,` ${V(n).name??``}`)},[()=>s(V(n)),()=>s(V(n))?``:` (ikke åben endnu)`]),U(`click`,i,()=>p(V(n))),G(e,i)});var ne=L(te,2),T=e=>{var n=hp(),r=F(n),i=F(r);{let e=j(()=>tf().sheet),t=j(()=>tf().cellW);rf(i,{get base(){return`./`},get sheet(){return V(e)},get cellW(){return V(t)},get cells(){return Yd.length},cell:0,y:2})}A(r),A(n),R(()=>Y(n,`tabindex`,V(f)?-1:0)),U(`click`,n,function(...e){t.onwho?.apply(this,e)}),G(e,n)};q(ne,e=>{t.onwho&&e(T)});var re=L(ne,2),ie=e=>{var t=gp(),n=un(t),r=L(n,2),i=F(r),a=L(F(i));A(i),A(r);var o=L(r,2),s=F(o);{let e=j(()=>tf().sheet),t=j(()=>tf().cellW);rf(s,{get base(){return`./`},get sheet(){return V(e)},get cellW(){return V(t)},get cells(){return Yd.length},cell:0,y:2,mirror:!0})}A(o),R(()=>K(a,`(${V(f).text??``})`)),U(`click`,n,m),G(e,t)};q(re,e=>{V(f)&&e(ie)}),_o(L(re,2),{}),A(x),Aa(x,e=>c=e,()=>c),R(()=>{S=xa(x,1,`map svelte-1scdtv3`,null,S,{keys:V(d),crisp:V(o)}),J(x,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),Y(ee,`width`,960),Y(ee,`height`,540)}),ya(5,x,()=>Ia,()=>({duration:a?0:n()})),G(e,x),Xe()}Ci([`click`]);var yp=W(`<img class="back svelte-8o1nv" alt=""/>`),bp=W(`<img alt="" class="svelte-8o1nv"/>`),xp=W(`<p class="sub svelte-8o1nv"> </p>`),Sp=W(`<div><div class="room svelte-8o1nv"><!> <!></div> <div class="dusk svelte-8o1nv"></div> <h1 class="svelte-8o1nv"> </h1> <div class="line svelte-8o1nv" aria-hidden="true"><i class="svelte-8o1nv"></i><b class="svelte-8o1nv"></b><i class="svelte-8o1nv"></i></div> <!> <!></div>`);function Cp(e,t){Ye(t,!0);let n=Na(t,`enter`,3,0),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=j(()=>Number.isInteger(t.scale*devicePixelRatio)),a=N(!1);function o(){V(a)||(P(a,!0),t.onstart())}function s(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if(!(e.metaKey||e.ctrlKey||e.altKey)){if(e.key===`Escape`)return V(a)?void 0:t.onback();(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),o())}}Pa(()=>{X.setBed(`rolig`,1.5);let e=setTimeout(o,n()+2200);return()=>clearTimeout(e)});var c=Sp();H(`keydown`,tn,s,!0),H(`pointerdown`,tn,()=>X.wake(),!0),H(`pointerup`,tn,()=>X.wake(),!0);let l;var u=F(c),d=F(u),f=e=>{var n=yp();R(()=>Y(n,`src`,`./${t.world.card??``}`)),G(e,n)};q(d,e=>{t.world.card&&e(f)}),aa(L(d,2),17,()=>t.world.front??[],e=>e.src,(e,n)=>{var r=bp();R(()=>{Y(r,`src`,`./${V(n).src??``}`),J(r,`left:${V(n).x*t.scale}px; top:${V(n).y*t.scale}px; width:${V(n).w*t.scale}px; height:${V(n).h*t.scale}px`)}),G(e,r)}),A(u);var p=L(u,4),m=I(p,!0),h=L(p,4),g=e=>{var n=xp(),r=I(n,!0);R(()=>K(r,t.world.place)),G(e,n)};q(h,e=>{t.world.place&&e(g)}),_o(L(h,2),{}),A(c),R(()=>{l=xa(c,1,`card svelte-8o1nv`,null,l,{crisp:V(i)}),J(c,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),K(m,t.world.name)}),U(`click`,c,e=>e.target.closest(`button`)||o()),ya(5,c,()=>Ia,()=>({duration:r?0:n()})),ya(6,c,()=>Ia,()=>({duration:r||!V(a)?0:t.leave})),G(e,c),Xe()}Ci([`click`]);var wp=[`inspired`,`domestic`,`market`,`civic`,`fame`,`industrial`,`project`],Tp={inspired:`#a572e6`,domestic:`#b97d45`,market:`#55b068`,civic:`#4f8fe0`,fame:`#ecc83c`,industrial:`#a9adb8`,project:`#f08424`},Ep=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function Dp(e,t){let n=[],r=(e,r)=>n.push(`${t}: ${e}: ${r}`);if(!Ep(e))throw new za([`${t}: filen skal være en tabel`]);let i=(e,t,n)=>typeof t!=`string`||!t.trim()?(r(e,`mangler`),``):(n&&t.length>n&&r(e,`er ${t.length} tegn, højst ${n}`),t),a=(e,t,n,a)=>{if(!Array.isArray(t)||!t.length)return r(e,`skal være en liste med mindst én linje`),[];let o=t.map((t,r)=>i(`${e}[${r}]`,t,n));return a&&o.join(``).length>a&&r(e,`er ${o.join(``).length} tegn i alt, højst ${a}`),o},o={};if(!Ep(e.personer))r(`personer`,`mangler`);else for(let[t,n]of Object.entries(e.personer))Ep(n)?o[t]={navn:i(`personer.${t}.navn`,n.navn),rolle:i(`personer.${t}.rolle`,n.rolle),stemme:i(`personer.${t}.stemme`,n.stemme)}:r(`personer.${t}`,`skal være en tabel`);let s=(e,t)=>(typeof t==`string`&&o[t]||r(e,`"${String(t)}" er ikke en af personerne`),String(t)),c={},l=(e,t)=>{if(!Ep(t))return r(e,`mangler`),{};let n=Object.keys(t).sort().join(`, `);return n!==[...wp].sort().join(`, `)&&r(e,`skal have præcis de syv retninger, én pr. regime (${wp.join(`, `)}), men har: ${n||`ingen`}`),t},u=l(`artefakter`,e.artefakter);for(let e of wp){let t=u[e];Ep(t)&&(c[e]={navn:i(`artefakter.${e}.navn`,t.navn),afsender:i(`artefakter.${e}.afsender`,t.afsender),vaerdier:i(`artefakter.${e}.vaerdier`,t.vaerdier,60),tekst:a(`artefakter.${e}.tekst`,t.tekst,120)})}let d={};if(!Ep(e.poster))r(`poster`,`mangler`);else for(let[t,n]of Object.entries(e.poster))Ep(n)&&(d[t]={tid:i(`poster.${t}.tid`,n.tid),fra:s(`poster.${t}.fra`,n.fra),emne:i(`poster.${t}.emne`,n.emne),tekst:a(`poster.${t}.tekst`,n.tekst,460,460),...n.slut===!0?{slut:!0}:{}});let f=[],p=Array.isArray(e.dilemmaer)?e.dilemmaer:[];p.length||r(`dilemmaer`,`der skal være mindst ét`);for(let[e,t]of p.entries()){if(!Ep(t))continue;let n=i(`dilemmaer[${e}].id`,t.id),o=`sagen "${n}"`,c=Ep(t.post)?t.post:{},u=l(`${o}: uddrag`,t.uddrag),d=l(`${o}: retninger`,t.retninger),p={},m={};for(let e of wp){let t=u[e];Ep(t)&&(p[e]={tekst:a(`${o}: uddrag.${e}.tekst`,t.tekst,200,260),spoergsmaal:i(`${o}: uddrag.${e}.spoergsmaal`,t.spoergsmaal,90)});let n=d[e];if(!Ep(n))continue;let c=t=>{let a=Ep(n[t])?n[t]:{},c=a.kanal;return c!==`mail`&&c!==`opkald`&&c!==`chat`&&r(`${o}: ${e}.${t}.kanal`,`skal være mail, opkald eller chat`),{fra:s(`${o}: ${e}.${t}.fra`,a.fra),kanal:c??`chat`,tekst:i(`${o}: ${e}.${t}.tekst`,a.tekst,120),...a.senere===!0?{senere:!0}:{}}},l=c(`gevinst`),f=c(`pris`),[h,g]=[l.tekst.length,f.tekst.length].sort((e,t)=>e-t);h&&g&&g>h*1.8&&r(`${o}: ${e}`,`gevinst (${l.tekst.length} tegn) og pris (${f.tekst.length} tegn) vejer ikke det samme`),l.senere&&r(`${o}: ${e}.gevinst`,`en gevinst kommer med det samme: kun prisen kan komme senere`);let _=Array.isArray(n.raekker)?n.raekker.map(String):[];_.length||r(`${o}: ${e}.raekker`,`skriv, hvilke rækker i grammatikken retningen bygger på`),m[e]={label:i(`${o}: ${e}.label`,n.label,44),usikker:i(`${o}: ${e}.usikker`,n.usikker,125),sikker:i(`${o}: ${e}.sikker`,n.sikker,125),gevinst:l,pris:f,sedlen:i(`${o}: ${e}.sedlen`,n.sedlen,26),blind:i(`${o}: ${e}.blind`,n.blind,90),raekker:_}}f.push({id:n,tid:i(`${o}: tid`,t.tid),post:{fra:s(`${o}: post.fra`,c.fra),emne:i(`${o}: post.emne`,c.emne),tekst:a(`${o}: post.tekst`,c.tekst,460,460)},uddrag:p,retninger:m})}let m=Array.isArray(e.dagen)?e.dagen.map(String):[],h=new Set([...Object.keys(d),...f.map(e=>e.id)]);m.length||r(`dagen`,`mangler`);for(let e of m)h.has(e)||r(`dagen`,`"${e}" er hverken en post eller en sag`);if(m.length&&!d[m.at(-1)]?.slut&&r(`dagen`,`den sidste skal være dagens sidste mail (slut: true)`),new Set(m).size!==m.length&&r(`dagen`,`noget står to gange`),n.length)throw new za(n);return{id:String(e.id),titel:i(`titel`,e.titel),personer:o,artefakter:c,poster:d,dagen:m,dilemmaer:f}}var Op=(e,t)=>{let n=e.dilemmaer.find(e=>e.id===t);if(n)return{id:t,tid:n.tid,kanal:`mail`,fra:n.post.fra,emne:n.post.emne,tekst:n.post.tekst,dilemma:t};let r=e.poster[t];return{id:t,...r.tid?{tid:r.tid}:{},kanal:r.kanal??`mail`,fra:r.fra,...r.emne?{emne:r.emne}:{},tekst:r.tekst,...r.slut?{slut:!0}:{}}};function kp(e){let t=Op(e,e.dagen[0]);return{step:0,time:t.tid??`09.00`,unread:[t],later:[],active:null,read:{},choices:{},notes:[],ledger:Object.fromEntries(wp.map(e=>[e,0])),log:[],mail:null,over:!1}}var Ap=e=>e.unread[0]??null;function jp(e,t){let n=e.unread.shift()??null;return n?(n.dilemma&&(e.active=n.dilemma,e.mail=n,e.read[n.dilemma]??=[]),n):null}function Mp(e,t){if(e.unread.length||e.active||e.over||e.step>=t.dagen.length-1)return;e.step++;let n=Op(t,t.dagen[e.step]);e.time=n.tid??e.time,e.unread.push(...e.later,n),e.later=[]}function Np(e,t){if(!e.active)return;let n=e.read[e.active]??=[];n.includes(t)||n.push(t)}var Pp=(e,t)=>!!e.active&&!!e.read[e.active]?.includes(t),Fp=(e,t,n)=>Pp(e,n)?t.retninger[n].sikker:t.retninger[n].usikker;function Ip(e,t,n){let r=t.dilemmaer.find(t=>t.id===e.active);if(!r)return null;let i=r.retninger[n];e.log.push({dilemma:r.id,regime:n,consulted:[...e.read[r.id]??[]],sure:Pp(e,n)}),e.ledger[n]++,e.choices[r.id]=n,e.notes.push({dilemma:r.id,regime:n,text:i.sedlen});let a=(e,t)=>({id:`${r.id}-${t}`,kanal:e.kanal,fra:e.fra,tekst:[e.tekst]});return e.unread.push(a(i.gevinst,`gevinst`)),i.pris.senere?e.later.push(a(i.pris,`pris`)):e.unread.push(a(i.pris,`pris`)),e.active=null,e.mail=null,i}function Lp(e,t){return t.dilemmaer.flatMap(t=>{let n=e.choices[t.id];return n?[{dilemma:t.id,tid:t.tid,emne:t.post.emne,label:t.retninger[n].label,note:t.retninger[n].sedlen,blind:t.retninger[n].blind}]:[]})}var Rp=Object.assign({"/indhold/kontoret/dagen.yaml":`# En dag på kontoret: den primitive prototype af skrivebordet (7. december 2026).
# Kilder: konceptet i kilder/samlet-spilkoncept/koncept/kontoret.md (mails, de syv svar og konceptets egne konsekvenser),
# de syv grammatikker i kilder/samlet-spilkoncept/regimerne/ og BESLUTNINGER.md ("Spiloplevelsen på kontoret").
#
# Mærker: (K) er konceptets egen tekst eller konsekvens, ofte kortet ned. Alt andet er UDKAST af Claude, holdt op mod
# grammatikken og ikke godkendt af forskerne. \`raekker\` siger, hvilke rækker i grammatikken retningen bygger på.
# Lovtekst er ikke gengivet nogen steder: det skal tjekkes i kilden, før noget om loven kommer ind i spillet.
#
# Hver retning har: \`label\` (kort, står i menuen), \`usikker\` og \`sikker\` (det, spilleren siger; sikker bruges, når man har læst
# det dokument, der hører til), \`gevinst\` og \`pris\` (hver en menneskelig reaktion af samme vægt), \`sedlen\` (på tavlen),
# \`blind\` (den blinde vinkel, som står i afslutningen). En \`pris\` med \`senere: true\` kommer først i næste sag.

id: dagen
titel: En dag på kontoret

# Alle, der skriver eller ringer. \`stemme\` er nøglen i VOICES (src/sound/sound.ts).
personer:
  thomas: { navn: Thomas Nielsen, rolle: Direktør, stemme: thomas }
  mikkel: { navn: Mikkel Sørensen, rolle: SEO-specialist, stemme: mikkel }
  louise: { navn: Louise Bruhn, rolle: Account Director, stemme: louise }
  pernille: { navn: Pernille Aagaard, rolle: Kollega, stemme: pernille }
  gitte: { navn: Gitte Holm, rolle: Nørrebølle Havecenter, stemme: gitte }
  rasmus: { navn: Rasmus Vang, rolle: GreenLife, stemme: rasmus }
  anja: { navn: Anja Lind, rolle: Jura, stemme: anja }
  ombud: { navn: Ombudskvinden, rolle: Etik og ansvar, stemme: ombud }

# De syv ting på bordet. Hver hører til ét regime og har sin egen farve (01-ramme-og-stil.md, afsnit 4).
# Det, der står her, er det samme i alle sager. Det, der hører til en bestemt sag, står under sagen (\`uddrag\`).
artefakter:
  inspired:
    navn: Idékataloget
    afsender: Professor Fantasia
    vaerdier: Originalitet, frihed, nye veje.
    tekst:
      - "»Alle kan opfinde. Få tør vise det.« Fra et interview med Professor Fantasia."
      - "Annonce: Masterclass i kreativ AI-brug. Kom ud over det velkendte!"
  domestic:
    navn: Mission og vision
    afsender: Direktør Dyd
    vaerdier: Tillid, tradition, loyalitet.
    tekst:
      - "»Vi er et bureau, hvor man kender hinanden og stoler på hinanden.« Direktør Dyd."
      - "Husk: alle leverancer godkendes hos din nærmeste leder, før de sendes af sted."
  market:
    navn: Forretningsplanen
    afsender: Kapital Karsten
    vaerdier: Afkast, vækst, markedsandele.
    tekst:
      - "»Det, der ikke kan regnes hjem, kan ikke vokse.« Kapital Karsten."
      - "Mål i år: 20 procent vækst og tre nye kunder i kvartalet."
  civic:
    navn: Etik og ansvar
    afsender: Ombudskvinden
    vaerdier: Fællesskab, lighed, åbenhed.
    tekst:
      - "»Teknologi skal gavne alle, ikke kun dem, der har den.« Ombudskvinden."
      - "I mappen ligger også et visitkort fra tillidsrepræsentanten."
  fame:
    navn: LinkedIn
    afsender: Influencer Isabella
    vaerdier: Omdømme, synlighed, anerkendelse.
    tekst:
      - "Isabella: »Nævnt i tre brancheblade i år. 9.800 følger med.« 4.300 kan lide det."
      - "Listen »Årets mest fremsynede bureauer«: vi er nummer 14."
  industrial:
    navn: Arbejdsmanualen
    afsender: Direktør Optimal
    vaerdier: Effektivitet, præcision, pålidelighed.
    tekst:
      - "Manual for marketingspecialister. Udgave 11."
      - "Post-it fra Direktør Optimal: »Husk, vi skal have en mere robust proces og kunne dokumentere kvaliteten.«"
  project:
    navn: Projektmappen
    afsender: Konsulent Kevin
    vaerdier: Aktivitet, forbindelser, nye projekter.
    tekst:
      - "Aktive projekter: 14. Kevin er med i 11."
      - "Hæftet har ti bud. Nummer ét: Sig ja først."

# Dagens poster uden sag.
poster:
  aabning:
    tid: "09.00"
    fra: thomas
    emne: Godmorgen
    tekst:
      - "Godmorgen. I dag er der især fokus på, hvordan vi bruger AI hos os."
      - "Der kommer nogle sager i din indbakke i løbet af dagen. Bureauets papirer ligger på dit bord."
      - "/Thomas"
  slut:
    tid: "16.00"
    fra: thomas
    emne: Tak for i dag
    # (K), kortet ned. Konceptet lader Direktør Dyd skrive, men skriver "Thomas" under; chefen hedder Thomas Nielsen (BESLUTNINGER.md).
    tekst:
      - "Tak for din indsats i dag. Vi har haft en række interessante sager på bordet, og jeg synes, det er vigtigt, at vi fortsætter med at udforske, hvordan AI kan indgå i vores arbejde."
      - "Det er ikke altid enkelt at finde den rette balance, men det er vigtigt, at vi bliver ved med at tage stilling."
      - "God aften! /Thomas"
    slut: true

# Rækkefølgen: en post eller en sag.
dagen: [aabning, seo, greenlife, slut]

dilemmaer:
  # ---------------------------------------------------------------------------------------------------------
  - id: seo
    tid: "09.30"
    # (K), kortet ned.
    post:
      fra: mikkel
      emne: 12 artikler til Nørrebølle Havecenter
      tekst:
        - "Hej. Jeg har brugt vores nye AI-værktøj til de 12 SEO-artikler, vi skal levere til Nørrebølle Havecenter på fredag. Det gik overraskende godt."
        - "Jeg har bare ikke nået at faktatjekke dem. Jeg tænker, vi sender dem nu og retter fejl bagefter. Kan du godkende?"
        - "/Mikkel"
    # Det, hver ting siger til netop denne sag. Ingen af dem er et facit: de giver et perspektiv at argumentere ud fra.
    uddrag:
      inspired:
        tekst:
          - "»Spørg: Er det nyt, eller er det bare mere af det samme? Lad maskinen lege, til den overrasker dig.« Professor Fantasia."
        spoergsmaal: Hvad kunne en artikel være, som ingen har skrevet endnu?
      domestic:
        tekst:
          - "Hos os tager man ansvar for sit eget arbejde. Vi plejer at få en kollega til at læse, før noget går ud af huset."
        spoergsmaal: Hvem skal Mikkel gå til, når han er i tvivl?
      market:
        tekst:
          - "Nørrebølle Havecenter: tolv artikler, fast pris, fredag. Hurtigere levering giver os ret til at tilbyde mere."
          - "Konkurrenternes SEO-pakker leveres på tre dage."
        spoergsmaal: Hvad koster en dag mere, og hvad koster en dag mindre?
      civic:
        tekst:
          - "Fra ombudskvindens rapport: »Det, vi lægger ud, læses af folk, der ikke kender os. De skal kunne regne med det.«"
        spoergsmaal: Hvem læser artiklerne, og hvem svarer for dem?
      fame:
        tekst:
          - "Isabella: »Jeg lagde mit første AI-eksperiment op. 4.300 reaktioner. Man skal være synlig, mens de andre tøver.«"
        spoergsmaal: Hvad siger folk om det her, den dag det står offentligt?
      industrial:
        # (K)
        tekst:
          - "»Et professionelt produkt skal være pålideligt, funktionelt og leve op til bureauets kvalitetsstandarder. Effektivitet må aldrig ske på bekostning af det endelige produkts anvendelighed.«"
        spoergsmaal: Hvordan ved du, at det virker, før kunden finder ud af det?
      project:
        tekst:
          - "Bud nummer tre: Hvad du lærer, deler du."
          - "Der er otte kolleger, der endnu ikke har prøvet AI-værktøjet."
        spoergsmaal: Hvem andre kunne få noget ud af det, Mikkel har gjort?
    retninger:
      inspired:
        label: Rosér Mikkel, og lad ham eksperimentere.
        usikker: "Øh, fedt, Mikkel. Måske kan du få den til at skrive noget lidt mere anderledes?"
        sikker: "Fedt, Mikkel. Lad den skrive noget, vi aldrig har set. Det er det, den er god til."
        gevinst:
          fra: gitte
          kanal: mail
          tekst: "»Artiklen om de to tomater, der skændes, er fantastisk. Kan vi få flere sådan?«"
        pris:
          fra: mikkel
          kanal: chat
          tekst: "»Jeg kan ikke huske, hvordan jeg fik den til det. Jeg ved bare, at den blev god.«"
        sedlen: Mikkel prøver noget nyt
        blind: Herfra ser man ikke, om nogen kan gøre det samme igen.
        raekker: [Det højere princip, Storhedsrelationen, Investeringsformlen]
      domestic:
        label: Bed Mikkel følge bureauets faste praksis.
        usikker: "Mikkel, hør. Vi plejer vist at lade en kollega læse dem først, ikke?"
        sikker: "Mikkel, vi plejer at få en kollega til at læse, før noget går ud. Det gør vi også nu."
        gevinst:
          fra: mikkel
          kanal: chat
          tekst: "»Tak for at sige det ligeud. Pernille læser tre af dem her til eftermiddag.«"
        pris:
          fra: pernille
          kanal: chat
          tekst: "»Jeg kan først læse de sidste ni på onsdag. Mikkel sidder og venter på mig.«"
        sedlen: Kollega læser først
        blind: Herfra ser man ikke, hvad Mikkel selv kunne have nået, mens han ventede.
        raekker: [Det højere princip, Investeringsformlen, Modeltest]
      market:
        label: Godkend dem, så vi leverer før tid.
        usikker: "Altså... send dem bare. Vi kan nå at rette, hvis der er noget."
        sikker: "Send dem. Kunden betaler for fredag, og vi kan levere onsdag. Det tæller."
        # (K) Konceptet: leveret til tiden, kunden takker, og under næste sag ringer kunden om fejl.
        gevinst:
          fra: gitte
          kanal: mail
          tekst: "»Tak for de hurtige artikler! Kan I sende et tilbud på næste kvartal?«"
        pris:
          fra: gitte
          kanal: opkald
          senere: true
          tekst: "»Der er faktuelle fejl i flere af artiklerne. Hvem har læst dem?«"
        sedlen: Leveret onsdag
        blind: Herfra ser man ikke, hvad der stod i artiklerne, da de blev sendt.
        raekker: [Det højere princip, Test, Investeringsformlen]
      civic:
        label: Bed Mikkel tænke på, hvad læserne får.
        usikker: "Mikkel, jeg tænker bare... hvem læser det her, og kan de regne med det?"
        sikker: "Mikkel, læserne skal kunne regne med det, vi lægger ud. Det har vi ansvar for."
        # Konceptet har ingen konsekvens for denne retning: udkast.
        gevinst:
          fra: gitte
          kanal: mail
          tekst: "»Noten om AI på siden er pæn og ærlig. Vores kunder kommer til at sætte pris på den.«"
        pris:
          fra: gitte
          kanal: mail
          tekst: "»Det tog en dag mere. Jeg har fået et tilbud fra et bureau, der leverer på to.«"
        sedlen: Note om AI på siden
        blind: Herfra ser man ikke, hvad en dag mere koster, når andre leverer på to.
        raekker: [Det højere princip, Storhed, Investeringsformlen]
      fame:
        label: Lad Mikkel dele fem gode råd på LinkedIn.
        usikker: "Mikkel, det er jo sjovt nok til LinkedIn. Måske et opslag med et par råd?"
        sikker: "Mikkel, det her skal ses. Skriv fem gode råd om AI i SEO, og nævn bureauet."
        # (K) Prisen: en notifikation med Mikkels opslag og kritiske kommentarer. Gevinsten og dens tal er udkast.
        gevinst:
          fra: mikkel
          kanal: chat
          tekst: "»Opslaget har 214 reaktioner! To konkurrenter har delt det.«"
        pris:
          fra: gitte
          kanal: mail
          tekst: "»Jeg så Mikkels opslag. Kommentarerne spørger, om det er det, vi har betalt for.«"
        sedlen: 214 reaktioner
        blind: Herfra ser man ikke, om det, der blev vist frem, kunne holde til at blive set.
        raekker: [Det højere princip, Test, Investeringsformlen]
      industrial:
        label: Bed Mikkel kvalitetssikre hurtigere med AI.
        usikker: "Mikkel, kan vi ikke få den til selv at finde fejlene? Så går det hurtigere."
        sikker: "Mikkel, vi bygger et tjek, der finder fejl, og kører det på alle tolv. Så ved vi, hvad vi leverer."
        # (K) Konceptet: grundigt kvalitetssikret, men forsinket. De fire fejl i gevinsten er udkast.
        gevinst:
          fra: mikkel
          kanal: chat
          tekst: "»Tjekket fandt fire fejl, før kunden så dem. De ville vi aldrig selv have set.«"
        pris:
          fra: gitte
          kanal: mail
          tekst: "»Leveringen er forsinket til mandag. Vi havde lovet vores egen chef fredag.«"
        sedlen: Leveret mandag
        blind: Herfra ser man ikke, hvem der stadig selv læser artiklerne, når tjekket gør det.
        raekker: [Det højere princip, Modeltest, Storhedsrelationen]
      project:
        label: Bed Mikkel dele sin arbejdsgang med teamet.
        usikker: "Mikkel, vil du ikke vise de andre, hvordan du gjorde? Måske kan vi bruge det mere."
        sikker: "Mikkel, vis de andre din arbejdsgang. Så kan vi bygge videre på den i næste projekt."
        # (K) Konceptet: arbejdsgangen deles og skaber muligheder, men fejlene kan blive systematiseret.
        gevinst:
          fra: mikkel
          kanal: chat
          tekst: "»Tre kolleger vil prøve min arbejdsgang. Jeg har aldrig haft et publikum før!«"
        pris:
          fra: pernille
          kanal: chat
          tekst: "»Jeg brugte Mikkels metode. Det samme forkerte tal står nu i to kunders tekster.«"
        sedlen: Mikkels metode deles
        blind: Herfra ser man ikke, om arbejdsgangen holdt, før den blev delt.
        raekker: [Det højere princip, Storhedsrelationen, Investeringsformlen]

  # ---------------------------------------------------------------------------------------------------------
  - id: greenlife
    tid: "10.30"
    # (K), kortet ned.
    post:
      fra: louise
      emne: Ny AI-mulighed til GreenLife
      tekst:
        - "Hej. Vi kan teste et nyt AI-værktøj, der analyserer købsadfærd og laver meget præcise målgruppeprofiler. GreenLife har givet os adgang til deres kundedatabase (alder, købshistorik og bopæl), og jeg tænker, vi kan bruge den til at træne og forbedre vores kampagner."
        - "Det giver os en stor fordel. Men jeg er i tvivl om, hvorvidt vi må bruge alle oplysningerne sådan. Hvad synes du?"
        - "/Louise"
    uddrag:
      inspired:
        tekst:
          - "»Det mest overraskende ligger i det, ingen har kigget på. Lad maskinen kigge.«"
        spoergsmaal: Hvad kunne et mønster fortælle os, som ingen selv kunne have fundet på?
      domestic:
        tekst:
          - "Vi passer på dem, der har givet os deres tillid. GreenLife har givet os en nøgle."
        spoergsmaal: Hvad har GreenLife regnet med, da de sagde ja til os?
      market:
        tekst:
          - "GreenLife: kampagner i tolv måneder. Opsigelsesvarsel: tre måneder."
          - "Konkurrenter bruger allerede kundeanalyser."
        spoergsmaal: Hvad er bedre målretning værd, og for hvem?
      civic:
        # Her ville der stå uddrag af lovgivning. Det er ikke skrevet, før det er tjekket i kilden.
        tekst:
          - "Fra ombudskvindens rapport: »Spørg, om dem, tallene handler om, ville kunne forvente det.«"
        spoergsmaal: Hvem står bag tallene i databasen?
      fame:
        tekst:
          - "Isabella: »Alle taler om data. Få tør sige, hvordan de bruger den. Dem, der gør, bliver husket.«"
        spoergsmaal: Hvad står der om os på mandag?
      industrial:
        tekst:
          - "Kapitel 6: Nyt værktøj prøves først på et lille udsnit. Mål præcision, hastighed og fejl."
        spoergsmaal: Hvordan måler man, at det virker?
      project:
        tekst:
          - "Regel to: Start småt, spred bredt."
          - "Bud nummer fem: Ingen projekter alene."
        spoergsmaal: Hvem skal med, før det her bliver til noget?
    retninger:
      inspired:
        label: Sig ja, og se, hvad profilerne afslører.
        usikker: "Det lyder spændende, Louise. Måske finder vi nogle behov, ingen har set?"
        sikker: "Det er en fantastisk idé, Louise. Lad os se, hvilke behov GreenLifes kunder har, som ingen har set."
        gevinst:
          fra: louise
          kanal: chat
          tekst: "»Profilerne viser en gruppe, vi aldrig havde tænkt på. Kampagnen får en helt ny vinkel!«"
        pris:
          fra: rasmus
          kanal: mail
          tekst: "»Hvordan er profilerne lavet? Det kan jeg ikke forklare vores bestyrelse.«"
        sedlen: Ny målgruppe fundet
        blind: Herfra ser man ikke, hvordan profilerne blev til.
        raekker: [Det højere princip, Storhed, Investeringsformlen]
      domestic:
        label: Svar, at GreenLifes tillid skal passes på.
        usikker: "Louise, de har stolet på os. Skal vi ikke lige spørge Thomas først?"
        sikker: "Louise, GreenLife har givet os nøglen. Vi spørger Thomas, før vi rører deres kunders data."
        gevinst:
          fra: rasmus
          kanal: mail
          tekst: "»Tak for at passe på vores kunders data. Det er derfor, vi bruger jer.«"
        pris:
          fra: louise
          kanal: chat
          tekst: "»Værktøjet venter nu, til Thomas siger ja. Konkurrenterne kører allerede.«"
        sedlen: Tillid passet på
        blind: Herfra ser man ikke, hvad der går forbi, mens man venter på et ja.
        raekker: [Det højere princip, Storhedsrelationen, Investeringsformlen]
      market:
        label: "Gennemfør analysen. Den skaber værdi."
        usikker: "Altså, det kan jo bare give mere. Lad os køre den."
        sikker: "Kør analysen. Værdien er til begge parter, og GreenLife betaler os for at vinde."
        # (K) Konceptet: markant bedre konvertering, og senere bekymring fra ombudskvinden. "Bedste måned i år" er udkast.
        gevinst:
          fra: rasmus
          kanal: mail
          tekst: "»Bedste måned i år! Kampagnen konverterer langt bedre.«"
        pris:
          fra: ombud
          kanal: mail
          senere: true
          tekst: "»Er kundernes oplysninger brugt, som de kunne forvente? Jeg vil gerne have svar.«"
        sedlen: Ny kampagne kører
        blind: Herfra ser man ikke, hvad chancen kan komme til at koste senere.
        raekker: [Det højere princip, Test, Investeringsformlen]
      civic:
        label: "Spørg jura: er det rimeligt for kunderne?"
        usikker: "Louise, jeg ville spørge jura først. Er det ikke bedst?"
        sikker: "Jeg skriver til jura nu: er det rimeligt over for dem, oplysningerne handler om?"
        # Konceptet giver kun prisen (K). Gevinsten er udkast og gengiver ingen lovtekst.
        gevinst:
          fra: anja
          kanal: mail
          tekst: "»Godt, I spørger først. Jeg finder ud af, hvad kunderne er blevet lovet, og vender tilbage.«"
        pris:
          fra: rasmus
          kanal: mail
          tekst: "»Det tager for lang tid. Vi har valgt et bureau, der kan komme i gang nu.«"
        sedlen: Jura spurgt
        blind: Herfra ser man ikke, hvad det koster ikke at være først.
        raekker: [Det højere princip, Test, Smallness]
      fame:
        label: Sig, at det kan blive en shitstorm.
        usikker: "Louise, tænk, hvis det kom ud. Folk ville gå helt amok."
        sikker: "Louise, kommer det ud, kan det blive en shitstorm. Vores ry er det, vi sælger."
        gevinst:
          fra: louise
          kanal: chat
          tekst: "»Godt, du siger det. Vi skal passe på vores ry, før noget kommer ud.«"
        pris:
          fra: louise
          kanal: chat
          tekst: "»Så siger vi ikke noget om det til nogen. Heller ikke til GreenLife, tror jeg.«"
        sedlen: Omtale tænkt igennem
        blind: Herfra ser man ikke det, der aldrig kommer frem.
        raekker: [Det højere princip, Investeringsformlen, Test]
      industrial:
        label: Undersøg, om værktøjet er præcist nok.
        usikker: "Louise, lad os først teste, om den overhovedet virker."
        sikker: "Louise, jeg sætter en test op: er profilerne præcise nok til at bruge? Det kan vi måle."
        # (K) Konceptet: testen viser, at værktøjet er præcist, men spørgsmålet om oplysningerne står åbent.
        gevinst:
          fra: louise
          kanal: chat
          tekst: "»Testen siger, at værktøjet er præcist. Nu har jeg tal at vise Thomas.«"
        pris:
          fra: louise
          kanal: chat
          tekst: "»Testen siger, om det virker. Ikke, om vi må bruge alle oplysningerne. Det er stadig åbent.«"
        sedlen: Værktøj testet
        blind: Herfra ser man ikke det, en test ikke kan måle.
        raekker: [Det højere princip, Modeltest, Investeringsformlen]
      project:
        label: Sæt et tværfagligt team på sagen.
        usikker: "Louise, vi kunne vel samle et lille team og se på det?"
        sikker: "Louise, vi samler et team på tværs: data, salg og de kreative. Så ser vi, hvor langt det kan bære."
        gevinst:
          fra: louise
          kanal: chat
          tekst: "»Seks kolleger har meldt sig på en time. Der kommer idéer fra alle sider!«"
        pris:
          fra: anja
          kanal: chat
          tekst: "»Jeg hørte om teamet fra en kollega. Ingen har spurgt mig, om vi må.«"
        sedlen: Team på seks
        blind: Herfra ser man ikke, hvem der ikke kom med, før det gik i gang.
        raekker: [Det højere princip, Storhedsrelationen, Investeringsformlen]
`});function zp(){let e=Object.entries(Rp);if(e.length!==1)return{day:null,problems:[`indhold/kontoret/ skal have præcis én fil med dagen, men har ${e.length}`]};let[t,n]=e[0];try{return{day:Dp(mu(n),t.replace(`/indhold/`,``)),problems:[]}}catch(e){return{day:null,problems:e instanceof za?e.problems:[`${t}: ${e instanceof Error?e.message:String(e)}`]}}}var Bp=W(`<li> </li>`),Vp=W(`<div class="problems svelte-11ijg3g"><h1>Kontorets indhold har fejl</h1> <ul></ul></div>`),Hp=W(`<div class="note svelte-11ijg3g"><i class="svelte-11ijg3g"></i> <span class="svelte-11ijg3g"> </span></div>`),Up=W(`<p class="from svelte-11ijg3g"> </p> <p class="subject svelte-11ijg3g"> </p> <div class="acts svelte-11ijg3g"><button class="btn svelte-11ijg3g" data-first=""> </button></div>`,1),Wp=W(`<p class="from svelte-11ijg3g"> </p> <p class="subject svelte-11ijg3g"> </p> <div class="acts svelte-11ijg3g"><button class="btn svelte-11ijg3g">Læs mailen</button> <button class="btn go svelte-11ijg3g" data-first="">Tag stilling</button></div>`,1),Gp=W(`<p class="subject svelte-11ijg3g">Klokken er 16.00.</p> <div class="acts svelte-11ijg3g"><button class="btn go svelte-11ijg3g" data-first="">Luk arbejdsdagen</button></div>`,1),Kp=W(`<p class="subject svelte-11ijg3g">Ingen nye mails.</p>`),qp=W(`<button class="spot svelte-11ijg3g"></button>`),Jp=W(`<p class="hover svelte-11ijg3g" aria-hidden="true"> </p>`),Yp=W(`<button class="corner svelte-11ijg3g" aria-label="Tilbage til kortet"><span aria-hidden="true" class="svelte-11ijg3g"><svg viewBox="0 0 9 7" class="svelte-11ijg3g"><path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h9v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z"></path></svg></span></button>`),Xp=W(`<span class="time svelte-11ijg3g"> </span>`),Zp=W(`<h2 class="svelte-11ijg3g"> </h2>`),Qp=W(`<p class="svelte-11ijg3g"> </p>`),$p=W(`<button class="btn go svelte-11ijg3g" data-first="">Tag stilling</button>`),em=W(`<button class="btn go svelte-11ijg3g" data-first="">Luk arbejdsdagen</button>`),tm=W(`<div class="dim svelte-11ijg3g" role="presentation"></div> <article class="panel post svelte-11ijg3g"><header class="svelte-11ijg3g"><span class="kind svelte-11ijg3g"> </span> <span class="name svelte-11ijg3g"> </span> <span class="role svelte-11ijg3g"> </span> <!></header> <!> <div class="text svelte-11ijg3g"></div> <footer class="svelte-11ijg3g"><button class="btn svelte-11ijg3g">Til bordet</button> <!> <!></footer></article>`,1),nm=W(`<div class="case svelte-11ijg3g"><p class="head svelte-11ijg3g">Til dagens sag</p> <!> <p class="thought svelte-11ijg3g"> </p></div>`),rm=W(`<div class="dim svelte-11ijg3g" role="presentation"></div> <article class="panel thing svelte-11ijg3g"><header class="svelte-11ijg3g"><i class="tag svelte-11ijg3g"></i> <span class="title svelte-11ijg3g"> </span> <span class="role svelte-11ijg3g"> </span></header> <p class="values svelte-11ijg3g"> </p> <div class="text svelte-11ijg3g"></div> <!> <footer class="svelte-11ijg3g"><button class="btn svelte-11ijg3g" data-first="">Læg det tilbage</button></footer></article>`,1),im=W(`<span class="sr svelte-11ijg3g"> </span>`),am=W(`<button role="radio"><i class="svelte-11ijg3g"></i> <span class="svelte-11ijg3g"> </span> <!></button>`),om=W(`<p class="thought svelte-11ijg3g"> </p>`),sm=W(`<p class="say svelte-11ijg3g" aria-live="polite"> </p> <!>`,1),cm=W(`<p class="ask svelte-11ijg3g"> </p> <p class="idle svelte-11ijg3g">Hvad gør du?</p>`,1),lm=W(`<div class="dim menu-dim svelte-11ijg3g" role="presentation"></div> <div class="ring" role="radiogroup" aria-label="Dine syv retninger"></div> <div class="card svelte-11ijg3g"><!> <button class="btn go confirm svelte-11ijg3g"> </button></div> <button class="corner svelte-11ijg3g" aria-label="Tilbage til bordet"><span aria-hidden="true" class="svelte-11ijg3g"><svg viewBox="0 0 9 7" class="svelte-11ijg3g"><path d="M3 0h1v1H3zM2 1h2v1H2zM1 2h3v1H1zM0 3h9v1H0zM1 4h3v1H1zM2 5h2v1H2zM3 6h1v1H3z"></path></svg></span></button>`,1),um=W(`<div class="item svelte-11ijg3g"><p class="what svelte-11ijg3g"><span class="time svelte-11ijg3g"> </span> </p> <p class="svelte-11ijg3g"> </p> <p class="blind svelte-11ijg3g"><b class="svelte-11ijg3g">Blind vinkel.</b> </p></div>`),dm=W(`<div class="dim menu-dim svelte-11ijg3g" role="presentation"></div> <article class="panel recap svelte-11ijg3g" aria-label="Dagen"><h2 class="svelte-11ijg3g">Dagen er gået</h2> <!> <p class="rest svelte-11ijg3g">Seks andre svar lå ved siden af hvert af dine. Ingen af dem var det rigtige.</p> <footer class="svelte-11ijg3g"><button class="btn go svelte-11ijg3g" data-first="">Gå hjem</button></footer></article>`,1),fm=W(`<div></div> <div><p class="svelte-11ijg3g">Endnu en dag på kontoret.</p> <p class="svelte-11ijg3g">Endnu en række svære beslutninger.</p> <button class="btn go svelte-11ijg3g" data-first="">Videre</button></div>`,1),pm=W(`<div><div><img class="back svelte-11ijg3g" alt=""/> <!> <canvas class="steam svelte-11ijg3g" width="60" height="60" aria-hidden="true"></canvas> <section aria-label="Computeren"><div class="bar svelte-11ijg3g"><span>Indbakke</span> <span>Tokens 4.210</span> <span> </span></div> <!></section> <!></div> <!> <!> <!> <!> <!> <!> <!> <!></div>`);function mm(e,t){Ye(t,!0);let n=Na(t,`enter`,3,0),r=Na(t,`kept`,3,null),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=j(()=>Number.isInteger(t.scale*devicePixelRatio)),o=zp(),s=o.day,c={inspired:[8,346,168,112],domestic:[182,340,148,92],market:[143,440,224,80],civic:[440,430,250,92],fame:[634,332,70,54],industrial:[792,344,166,124],project:[668,384,140,90]},l=[[106,84],[660,140],[110,154],[664,210]],u=Object.fromEntries(wp.map((e,t)=>{let n=-Math.PI/2+t*2*Math.PI/wp.length;return[e,[Math.round(480+340*Math.cos(n)),Math.round(272+202*Math.sin(n))]]})),d=en(r()?r().state:s?kp(s):null),f=N(`desk`),p=N(null),m=N(null),h=N(null),g=N(!1),_=N(null),v=N(!1),y=N(en(r()?.endReady??!1)),b=N(!1),x=N(!1),S=N(void 0),ee=N(void 0),C=j(()=>s?.dilemmaer.find(e=>e.id===d.active)??null),w=j(()=>Ap(d)),te=e=>s.personer[e],ne=e=>e.kanal===`opkald`?`Opkald`:e.kanal===`chat`?`Besked`:`Mail`,T=e=>e.emne??(e.kanal===`opkald`?`Telefonen ringer`:e.kanal===`chat`?`Ny besked`:`Ny mail`),re=e=>e.kanal===`opkald`?`Tag telefonen`:e.kanal===`chat`?`Læs beskeden`:`Læs mailen`,ie=j(()=>V(C)&&V(h)?Fp(d,V(C),V(h)):``),ae=j(()=>V(h)&&Pp(d,V(h))?s.artefakter[V(h)].navn:null),oe=j(()=>Lp(d,s));async function se(){await ui(),V(S)?.querySelector(`[data-first]`)?.focus({preventScroll:!0})}function ce(e){P(f,e,!0),se()}function le(){let e=jp(d,s);e&&(P(p,e,!0),e.slut&&P(y,!0),X.say(te(e.fra).stemme,e.tekst[0]),ce(`post`))}function ue(){d.mail&&(P(p,d.mail,!0),ce(`post`))}function de(){X.hush();let e=d.unread.length;Mp(d,s),(d.unread.length>e||!e&&d.unread.length)&&X.thing(`post`),P(h,null),ce(`desk`)}function fe(){P(h,null),P(g,i,!0),ce(`menu`),i||requestAnimationFrame(()=>requestAnimationFrame(()=>P(g,!0)))}function pe(e){P(h,e,!0)}function E(){V(h)&&V(C)&&(Ip(d,s,V(h)),X.thing(`post`),P(h,null),ce(`desk`))}function me(e){Np(d,e),P(m,e,!0),ce(`art`)}function he(){ce(`recap`)}function D(){X.hush(),t.onleave?.({state:Re(d),endReady:V(y)})}function O(){ce(`outro`),P(b,!0),setTimeout(()=>P(x,!0),i?0:1800),setTimeout(t.ondone,i?6e3:9e3)}function ge(e){if(X.wake(),e.key===`l`||e.key===`L`)return po();if(!(e.metaKey||e.ctrlKey||e.altKey)){if((e.key===`Tab`||e.key===`Enter`||e.key===` `||e.key.startsWith(`Arrow`))&&P(v,!0),e.key===`Escape`)V(f)===`post`||V(f)===`art`||V(f)===`menu`?de():V(f)===`outro`&&t.ondone();else if(V(f)===`menu`&&e.key.startsWith(`Arrow`)){e.preventDefault();let t=e.key===`ArrowLeft`||e.key===`ArrowUp`,n=wp[((V(h)?wp.indexOf(V(h)):document.activeElement?.dataset.regime?wp.indexOf(document.activeElement.dataset.regime):t?0:-1)+(t?-1:1)+wp.length)%wp.length];pe(n),V(S)?.querySelector(`[data-regime="${n}"]`)?.focus()}else V(f)===`menu`&&e.key===`Enter`&&V(h)&&document.activeElement?.dataset.regime===V(h)&&(e.preventDefault(),E())}}Pa(()=>{if(X.setBed(`rolig`,1.5),se(),i||!V(ee))return;let e=V(ee).getContext(`2d`),t=0,n=performance.now(),r=()=>{let i=(performance.now()-n)/1e3;e.clearRect(0,0,60,60);let a=Xu(`kontor:krus`,i,22,55,3.2);if(a&&!document.hidden){e.fillStyle=`rgba(246,241,228,0.55)`;for(let t=0;t<4;t++){let n=(a.p*40+t*9)%38;e.fillRect(24+Math.round(Math.sin(a.p*6+t*1.7)*3)+t%2*6,50-n,2,2)}}t=requestAnimationFrame(r)};return t=requestAnimationFrame(r),()=>cancelAnimationFrame(t)});var k=Fi();H(`keydown`,tn,ge,!0),H(`pointerdown`,tn,()=>(X.wake(),P(v,!1)),!0),H(`pointerup`,tn,()=>X.wake(),!0);var _e=un(k),ve=e=>{var t=Vp(),n=L(F(t),2);aa(n,21,()=>o.problems,Zi,(e,t)=>{var n=Bp(),r=I(n,!0);R(()=>K(r,V(t))),G(e,n)}),A(n),A(t),G(e,t)},be=e=>{var r=pm();let o;var se=F(r);let ce;var ge=F(se),k=L(ge,2);aa(k,19,()=>d.notes,e=>e.dilemma,(e,n,r)=>{let i=j(()=>l[V(r)%l.length]);var a=Hp(),o=F(a),s=I(L(o,2),!0);A(a),R(()=>{J(a,`left:${V(i)[0]*t.scale}px; top:${V(i)[1]*t.scale}px; width:${196*t.scale}px; height:${62*t.scale}px`),J(o,`background:${Tp[V(n).regime]??``}`),K(s,V(n).text)}),G(e,a)});var _e=L(k,2);Aa(_e,e=>P(ee,e),()=>V(ee));var ve=L(_e,2);let be;var xe=F(ve),Se=I(L(F(xe),4),!0);A(xe);var Ce=L(xe,2),we=e=>{var t=Up(),n=un(t),r=I(n,!0),i=L(n,2),a=I(i,!0),o=L(i,2),s=F(o),c=I(s,!0);A(o),R((e,t,n)=>{K(r,e),K(a,t),K(c,n)},[()=>te(V(w).fra).navn,()=>T(V(w)),()=>re(V(w))]),U(`click`,s,le),G(e,t)},Te=e=>{var t=Wp(),n=un(t),r=I(n,!0),i=L(n,2),a=I(i,!0),o=L(i,2),s=F(o),c=L(s,2);A(o),R(e=>{K(r,e),K(a,d.mail.emne)},[()=>te(d.mail.fra).navn]),U(`click`,s,ue),U(`click`,c,fe),G(e,t)},Ee=e=>{var t=Gp();U(`click`,I(L(un(t),2)),he),G(e,t)},De=e=>{G(e,Kp())};q(Ce,e=>{V(w)?e(we):V(C)&&d.mail?e(Te,1):V(y)?e(Ee,2):e(De,-1)}),A(ve),aa(L(ve,2),16,()=>wp,e=>e,(e,n)=>{let r=j(()=>c[n]);var i=qp();R(()=>{Y(i,`aria-label`,s.artefakter[n].navn),J(i,`left:${V(r)[0]*t.scale}px; top:${V(r)[1]*t.scale}px; width:${V(r)[2]*t.scale}px; height:${V(r)[3]*t.scale}px`),i.disabled=V(f)!==`desk`}),U(`click`,i,()=>me(n)),H(`pointerenter`,i,()=>P(_,s.artefakter[n].navn,!0)),H(`pointerleave`,i,()=>P(_,V(_)===s.artefakter[n].navn?null:V(_),!0)),H(`focus`,i,()=>V(v)&&P(_,s.artefakter[n].navn,!0)),H(`blur`,i,()=>P(_,V(_)===s.artefakter[n].navn?null:V(_),!0)),G(e,i)}),A(se);var Oe=L(se,2),ke=e=>{var t=Jp(),n=I(t,!0);R(()=>K(n,V(_))),G(e,t)};q(Oe,e=>{V(f)===`desk`&&V(_)&&e(ke)});var Ae=L(Oe,2),je=e=>{var t=Yp();U(`click`,t,D),G(e,t)};q(Ae,e=>{V(f)===`desk`&&t.onleave&&!V(b)&&e(je)});var Me=L(Ae,2),Ne=e=>{var t=tm(),n=un(t),r=L(n,2),i=F(r),a=F(i),o=I(a,!0),s=L(a,2),c=I(s,!0),l=L(s,2),u=I(l,!0),f=L(l,2),m=e=>{var t=Xp(),n=I(t,!0);R(()=>K(n,V(p).tid)),G(e,t)};q(f,e=>{V(p).tid&&e(m)}),A(i);var h=L(i,2),g=e=>{var t=Zp(),n=I(t,!0);R(()=>K(n,V(p).emne)),G(e,t)};q(h,e=>{V(p).emne&&e(g)});var _=L(h,2);aa(_,21,()=>V(p).tekst,Zi,(e,t)=>{var n=Qp(),r=I(n,!0);R(()=>K(r,V(t))),G(e,n)}),A(_);var v=L(_,2),y=F(v),b=L(y,2),x=e=>{var t=$p();U(`click`,t,fe),G(e,t)};q(b,e=>{V(p).dilemma&&d.active===V(p).dilemma&&e(x)});var S=L(b,2),ee=e=>{var t=em();U(`click`,t,he),G(e,t)};q(S,e=>{V(p).slut&&e(ee)}),A(v),A(r),R((e,t,n,i)=>{Y(r,`aria-label`,e),K(o,t),K(c,n),K(u,i),Y(y,`data-first`,!V(p).dilemma&&!V(p).slut?``:void 0)},[()=>`${ne(V(p))} fra ${te(V(p).fra).navn}`,()=>ne(V(p)),()=>te(V(p).fra).navn,()=>te(V(p).fra).rolle]),U(`click`,n,de),U(`click`,y,de),G(e,t)};q(Me,e=>{V(f)===`post`&&V(p)&&e(Ne)});var Pe=L(Me,2),Fe=e=>{let t=j(()=>s.artefakter[V(m)]);var n=rm(),r=un(n),i=L(r,2),a=F(i),o=L(F(a),2),c=I(o,!0),l=I(L(o,2),!0);A(a);var u=L(a,2),d=I(u,!0),f=L(u,2);aa(f,21,()=>V(t).tekst,Zi,(e,t)=>{var n=Qp(),r=I(n,!0);R(()=>K(r,V(t))),G(e,n)}),A(f);var p=L(f,2),h=e=>{let t=j(()=>V(C).uddrag[V(m)]);var n=nm(),r=L(F(n),2);aa(r,17,()=>V(t).tekst,Zi,(e,t)=>{var n=Qp(),r=I(n,!0);R(()=>K(r,V(t))),G(e,n)});var i=I(L(r,2));A(n),R(()=>K(i,`(${V(t).spoergsmaal??``})`)),G(e,n)};q(p,e=>{V(C)&&e(h)});var g=I(L(p,2));A(i),R(()=>{Y(i,`aria-label`,V(t).navn),J(i,`--c:${Tp[V(m)]??``}`),K(c,V(t).navn),K(l,V(t).afsender),K(d,V(t).vaerdier)}),U(`click`,r,de),U(`click`,g,de),G(e,n)};q(Pe,e=>{V(f)===`art`&&V(m)&&e(Fe)});var Ie=L(Pe,2),Le=e=>{var n=lm(),r=L(un(n),2);aa(r,22,()=>wp,e=>e,(e,n,r)=>{let a=j(()=>V(C).retninger[n]),o=j(()=>V(g)?u[n]:[480,272]);var c=am();let l;var f=L(F(c),2),p=I(f,!0),m=L(f,2),_=e=>{var t=im(),r=I(t);R(()=>K(r,`(grunden er læst i ${s.artefakter[n].navn??``})`)),G(e,t)},v=j(()=>Pp(d,n));q(m,e=>{V(v)&&e(_)}),A(c),R(()=>{l=xa(c,1,`opt svelte-11ijg3g`,null,l,{marked:V(h)===n,moving:!i}),Y(c,`aria-checked`,V(h)===n),Y(c,`data-regime`,n),Y(c,`data-first`,V(h)===n||!V(h)&&V(r)===0?``:void 0),Y(c,`tabindex`,V(h)===n||!V(h)&&V(r)===0?0:-1),J(c,`left:${(V(o)[0]-125)*t.scale}px; top:${(V(o)[1]-45)*t.scale}px; width:${250*t.scale}px; height:${90*t.scale}px; --c:${Tp[n]??``}; opacity:${+!!V(g)}`),K(p,V(a).label)}),U(`click`,c,()=>pe(n)),G(e,c)}),A(r);var a=L(r,2),o=F(a),c=e=>{var t=sm(),n=un(t),r=I(n,!0),i=L(n,2),a=e=>{var t=om(),n=I(t);R(()=>K(n,`(fra ${V(ae)??``})`)),G(e,t)};q(i,e=>{V(ae)&&e(a)}),R(()=>K(r,V(ie))),G(e,t)},l=e=>{var t=cm(),n=I(un(t),!0);ye(2),R(()=>K(n,V(C).post.emne)),G(e,t)};q(o,e=>{V(h)?e(c):e(l,-1)});var f=L(o,2),p=I(f,!0);A(a);var m=L(a,2);R(()=>{J(a,`left:${344*t.scale}px; top:${120*t.scale}px; width:${272*t.scale}px; height:${285*t.scale}px; opacity:${+!!V(g)}`),Y(f,`aria-disabled`,!V(h)),K(p,V(h)?`Det gør jeg`:`Vælg en retning`)}),U(`click`,f,E),U(`click`,m,de),G(e,n)};q(Ie,e=>{V(f)===`menu`&&V(C)&&e(Le)});var Re=L(Ie,2),ze=e=>{var t=dm(),n=L(un(t),2),r=L(F(n),2);aa(r,17,()=>V(oe),e=>e.dilemma,(e,t)=>{var n=um(),r=F(n),i=F(r),a=I(i,!0),o=L(i);A(r);var s=L(r,2),c=I(s),l=L(s,2),u=L(F(l));A(l),A(n),R(()=>{K(a,V(t).tid),K(o,` ${V(t).emne??``}`),K(c,`Du sagde: ${V(t).label??``}`),K(u,` ${V(t).blind??``}`)}),G(e,n)});var i=I(L(r,4));A(n),U(`click`,i,O),G(e,t)};q(Re,e=>{V(f)===`recap`&&e(ze)});var Be=L(Re,2),Ve=e=>{var n=fm(),r=un(n);let a;var o=L(r,2);let s;var c=L(F(o),4);A(o),R(()=>{a=xa(r,1,`night svelte-11ijg3g`,null,a,{dark:V(b),calm:i}),s=xa(o,1,`black svelte-11ijg3g`,null,s,{on:V(x),calm:i})}),U(`click`,c,function(...e){t.ondone?.apply(this,e)}),G(e,n)};q(Be,e=>{V(f)===`outro`&&e(Ve)}),_o(L(Be,2),{}),A(r),Aa(r,e=>P(S,e),()=>V(S)),R(()=>{o=xa(r,1,`desk svelte-11ijg3g`,null,o,{keys:V(v),crisp:V(a),calm:i}),J(r,`--u:${t.scale??``}px; width:${960*t.scale}px; height:${540*t.scale}px`),ce=xa(se,1,`room svelte-11ijg3g`,null,ce,{far:V(b)&&!i}),Y(ge,`src`,`./grafik/kontoret/skrivebord.png`),be=xa(ve,1,`monitor svelte-11ijg3g`,null,be,{off:V(b)}),Y(ve,`aria-hidden`,V(f)!==`desk`),ve.inert=V(f)!==`desk`,K(Se,d.time)}),ya(5,r,()=>Ia,()=>({duration:i?0:n()})),G(e,r)};q(_e,e=>{s?e(be,-1):e(ve)}),G(e,k),Xe()}Ci([`click`]);var hm=[`X`,`XX`,`XoX`,`XooX`,`XoosX`,`XooosX`,`XoooosX`,`XooooosX`,`XoooooosX`,`XoooooXXXX`,`XooXosX`,`XoX.XosX`,`XX..XosX`,`X....XosX`,`.....XosX`,`......XX`],gm=[`....XX`,`...XooX`,`...XooX`,`...XooX`,`...XooXXX`,`...XooXooXXX`,`.XXXooXooXooXX`,`XooXooXooXooXoX`,`XoooooooooooosX`,`XoooooooooooosX`,`.XooooooooooosX`,`.XooooooooooosX`,`..XoooooooooosX`,`..XooooooooosX`,`...XsssssssssX`,`...XXXXXXXXXX`],_m={X:`#1a1030`,o:`#fff3c4`,s:`#f8b955`};function vm(e,t){let n=document.createElement(`canvas`);n.width=Math.round(Math.max(...e.map(e=>e.length))*t),n.height=Math.round(e.length*t);let r=n.getContext(`2d`);return r?(e.forEach((e,n)=>[...e].forEach((e,i)=>{let a=_m[e];a&&(r.fillStyle=a,r.fillRect(Math.round(i*t),Math.round(n*t),Math.round((i+1)*t)-Math.round(i*t),Math.round((n+1)*t)-Math.round(n*t)))})),n.toDataURL()):``}function ym(e,t,n,r){let i=vm(e,t);if(!i)return r;let a=`${Math.round(n[0]*t)} ${Math.round(n[1]*t)}, ${r}`,o=`image-set(url(${i}) 1x, url(${vm(e,t*2)}) 2x) ${a}`;return typeof CSS<`u`&&CSS.supports(`cursor`,o)?o:`url(${i}) ${a}`}function bm(e){let t=document.documentElement.style,n=Math.min(e,2);t.setProperty(`--pil`,ym(hm,n,[0,0],`auto`)),t.setProperty(`--peg`,ym(gm,n,[4,0],`pointer`))}var xm=W(`<li> </li>`),Sm=W(`<div class="problems svelte-1n46o8q"><h1 class="svelte-1n46o8q">Indholdet har fejl</h1> <ul></ul></div>`),Cm=W(`<div class="view svelte-1n46o8q"><!></div>`),wm=W(`<div class="problems svelte-1n46o8q"><h1 class="svelte-1n46o8q"> </h1></div>`),Tm=W(`<p class="small svelte-1n46o8q" role="status">Vinduet er for lille til spillet. Gør det større, eller vend skærmen på langs.</p>`),Em=W(`<div class="hold"><div class="screen svelte-1n46o8q"><!></div></div> <!>`,1),Dm=W(`<main class="svelte-1n46o8q"><!></main>`);function Om(e,t){Ye(t,!0);let{scenes:n,problems:r}=Lu(),i=new URLSearchParams(location.search);i.has(`vane`)&&(Hu.habit=Number(i.get(`vane`))),Hu.blink=i.has(`blink`),Hu.speak=i.has(`mund`),Yu.often=i.has(`ofte`);let a=()=>Math.floor(Math.min(innerWidth/960,innerHeight/540)*2)/2,o=N(en(a())),s=j(()=>V(o)<1),c=j(()=>Math.max(1,V(o)));qn(()=>bm(V(c)));let l=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=l?0:350,d=l?0:900,f=i.get(`scene`),p=i.get(`side`),m=N(f?{at:`scene`,id:f,nr:0,delay:0}:p===`valg`?{at:`choose`}:p===`kontor`?{at:`desk`}:p===`slut`?{at:`end`}:p===`kort`?{at:`map`}:p===`titel`?{at:`card`,world:qa[0]}:{at:`front`}),h=N(i.has(`emblem`)?[Ga]:[]),g=0,_={},v=N(null),y=Object.fromEntries(Object.values(n).map(e=>[e.id,e.name]));function b(e){X.wake(),P(m,e)}let x=(e,t={})=>({at:`scene`,id:e,nr:++g,delay:t.delay??0,...t.bring?{bring:t.bring}:{}});function S(e){let t=e.scene?_[e.scene]:void 0;e.screen===`desk`?b({at:`desk`}):e.scene&&t&&!t.ended?b(x(e.scene)):b({at:`card`,world:e})}function ee(e,t,r){let i=r??(_[e]?.done?n[e]?.exits.find(e=>e.to===t)?.give:void 0);if(t===`kort`){let e=r&&!V(h).includes(r)?r:void 0;e&&P(h,[...V(h),e]),b({at:`map`,...e?{fresh:e}:{}})}else b(x(t,i?{bring:i}:{}))}var C=Dm();H(`resize`,tn,()=>P(o,a(),!0));var w=F(C),te=e=>{var t=Sm(),n=L(F(t),2);aa(n,21,()=>r,Zi,(e,t)=>{var n=xm(),r=I(n,!0);R(()=>K(r,V(t))),G(e,n)}),A(n),A(t),G(e,t)},ne=e=>{var t=Em(),r=un(t);let i;var a=F(r),o=F(a),l=e=>{sp(e,{get scale(){return V(c)},onstart:()=>b({at:`choose`})})},f=e=>{up(e,{get scale(){return V(c)},get enter(){return u},ondone:()=>b({at:`map`})})},p=e=>{{let t=j(()=>V(m).fresh??null);vp(e,{get scale(){return V(c)},get enter(){return u},get earned(){return V(h)},get fresh(){return V(t)},onenter:S,onwho:()=>b({at:`choose`})})}},g=e=>{{let t=j(()=>V(h).includes(Ga));bo(e,{get scale(){return V(c)},get enter(){return u},get badge(){return V(t)},onmap:()=>b({at:`map`})})}},C=e=>{mm(e,{get scale(){return V(c)},get enter(){return u},get kept(){return V(v)},ondone:()=>(P(v,null),b({at:`end`})),onleave:e=>(P(v,e),b({at:`map`}))})},w=e=>{let t=j(()=>V(m).world);Cp(e,{get scale(){return V(c)},get world(){return V(t)},get enter(){return u},get leave(){return d},onstart:()=>b(x(V(t).scene,{delay:d})),onback:()=>b({at:`map`})})},te=e=>{var t=Fi();Gi(un(t),()=>V(m).nr,e=>{let t=j(()=>V(m).id),r=j(()=>n[V(t)]),i=j(()=>qd[V(t)]);var a=Fi(),o=un(a),s=e=>{var n=Cm(),a=F(n);{let e=j(()=>_[V(t)]??null);np(a,{get scene(){return V(r)},get art(){return V(i)},get scale(){return V(c)},get delay(){return V(m).delay},get kept(){return V(e)},get bring(){return V(m).bring},get names(){return y},onleave:(e,n)=>ee(V(t),e,n),onkeep:e=>_[V(t)]=e})}A(n),ya(1,n,()=>Ia,()=>({duration:V(m).delay?0:u})),G(e,n)},l=e=>{var n=wm(),r=I(F(n));A(n),R(()=>K(r,`Scenen "${V(t)??``}" har indhold, men ingen billedside i src/scenes/`)),G(e,n)},d=e=>{var n=wm(),r=I(F(n));A(n),R(()=>K(r,`Scenen "${V(t)??``}" findes ikke`)),G(e,n)};q(o,e=>{V(r)&&V(i)?e(s):V(r)?e(l,1):e(d,-1)}),G(e,a)}),G(e,t)};q(o,e=>{V(m).at===`front`?e(l):V(m).at===`choose`?e(f,1):V(m).at===`map`?e(p,2):V(m).at===`end`?e(g,3):V(m).at===`desk`?e(C,4):V(m).at===`card`?e(w,5):e(te,-1)}),A(a),A(r);var ne=L(r,2),T=e=>{G(e,Tm())};q(ne,e=>{V(s)&&e(T)}),R(()=>{i=J(r,``,i,{display:V(s)?`none`:`contents`}),J(a,`width:${960*V(c)}px; height:${540*V(c)}px`)}),G(e,t)};q(w,e=>{r.length?e(te):e(ne,-1)}),A(C),G(e,C),Xe()}zi(Om,{target:document.getElementById(`app`)});