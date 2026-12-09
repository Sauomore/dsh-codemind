window.__ModuleLoader__.load({id:"dsh-ariadne",factory:function(require){
  var __report = function (stage, error) {
    try {
      var text = String((error && (error.stack || error.message)) || error || "");
      fetch("/ariadne/rpc", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ cmd: "client-error", stage: stage, error: text.slice(0, 4000) }) }).catch(function () {});
    } catch (_) {}
  };
  __report("factory-enter", "");
  try {
    var module={exports:{}};var exports=module.exports;var React=require("react");
var Th=Object.create;var Wn=Object.defineProperty;var Lh=Object.getOwnPropertyDescriptor;var $h=Object.getOwnPropertyNames;var Hh=Object.getPrototypeOf,Vh=Object.prototype.hasOwnProperty;var Q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Bh=(e,t)=>{for(var n in t)Wn(e,n,{get:t[n],enumerable:!0})},ma=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of $h(t))!Vh.call(e,o)&&o!==n&&Wn(e,o,{get:()=>t[o],enumerable:!(r=Lh(t,o))||r.enumerable});return e};var _e=(e,t,n)=>(n=e!=null?Th(Hh(e)):{},ma(t||!e||!e.__esModule?Wn(n,"default",{value:e,enumerable:!0}):n,e)),Fh=e=>ma(Wn({},"__esModule",{value:!0}),e);var _l=Q(kl=>{"use strict";var ln=require("react");function m0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var y0=typeof Object.is=="function"?Object.is:m0,x0=ln.useState,b0=ln.useEffect,w0=ln.useLayoutEffect,v0=ln.useDebugValue;function k0(e,t){var n=t(),r=x0({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return w0(function(){o.value=n,o.getSnapshot=t,hi(o)&&i({inst:o})},[e,n,t]),b0(function(){return hi(o)&&i({inst:o}),e(function(){hi(o)&&i({inst:o})})},[e]),v0(n),n}function hi(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!y0(e,n)}catch{return!0}}function _0(e,t){return t()}var E0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?_0:k0;kl.useSyncExternalStore=ln.useSyncExternalStore!==void 0?ln.useSyncExternalStore:E0});var Nl=Q((J_,El)=>{"use strict";El.exports=_l()});var Cl=Q(Sl=>{"use strict";var Rr=require("react"),N0=Nl();function S0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var C0=typeof Object.is=="function"?Object.is:S0,M0=N0.useSyncExternalStore,I0=Rr.useRef,P0=Rr.useEffect,A0=Rr.useMemo,O0=Rr.useDebugValue;Sl.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=I0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=A0(function(){function l(p){if(!c){if(c=!0,d=p,p=r(p),o!==void 0&&a.hasValue){var g=a.value;if(o(g,p))return f=g}return f=p}if(g=f,C0(d,p))return g;var y=r(p);return o!==void 0&&o(g,y)?(d=p,g):(d=p,f=y)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,r,o]);var s=M0(e,i[0],i[1]);return P0(function(){a.hasValue=!0,a.value=s},[s]),O0(s),s}});var Il=Q((tE,Ml)=>{"use strict";Ml.exports=Cl()});var Vr=Q((NE,Qc)=>{"use strict";var Qb="\0",Vt="\0",Zc="",ki=class{_isDirected=!0;_isMultigraph=!1;_isCompound=!1;_label;_defaultNodeLabelFn=()=>{};_defaultEdgeLabelFn=()=>{};_nodes={};_in={};_preds={};_out={};_sucs={};_edgeObjs={};_edgeLabels={};_nodeCount=0;_edgeCount=0;_parent;_children;constructor(t){t&&(this._isDirected=Object.hasOwn(t,"directed")?t.directed:!0,this._isMultigraph=Object.hasOwn(t,"multigraph")?t.multigraph:!1,this._isCompound=Object.hasOwn(t,"compound")?t.compound:!1),this._isCompound&&(this._parent={},this._children={},this._children[Vt]={})}isDirected(){return this._isDirected}isMultigraph(){return this._isMultigraph}isCompound(){return this._isCompound}setGraph(t){return this._label=t,this}graph(){return this._label}setDefaultNodeLabel(t){return this._defaultNodeLabelFn=t,typeof t!="function"&&(this._defaultNodeLabelFn=()=>t),this}nodeCount(){return this._nodeCount}nodes(){return Object.keys(this._nodes)}sources(){var t=this;return this.nodes().filter(n=>Object.keys(t._in[n]).length===0)}sinks(){var t=this;return this.nodes().filter(n=>Object.keys(t._out[n]).length===0)}setNodes(t,n){var r=arguments,o=this;return t.forEach(function(i){r.length>1?o.setNode(i,n):o.setNode(i)}),this}setNode(t,n){return Object.hasOwn(this._nodes,t)?(arguments.length>1&&(this._nodes[t]=n),this):(this._nodes[t]=arguments.length>1?n:this._defaultNodeLabelFn(t),this._isCompound&&(this._parent[t]=Vt,this._children[t]={},this._children[Vt][t]=!0),this._in[t]={},this._preds[t]={},this._out[t]={},this._sucs[t]={},++this._nodeCount,this)}node(t){return this._nodes[t]}hasNode(t){return Object.hasOwn(this._nodes,t)}removeNode(t){var n=this;if(Object.hasOwn(this._nodes,t)){var r=o=>n.removeEdge(n._edgeObjs[o]);delete this._nodes[t],this._isCompound&&(this._removeFromParentsChildList(t),delete this._parent[t],this.children(t).forEach(function(o){n.setParent(o)}),delete this._children[t]),Object.keys(this._in[t]).forEach(r),delete this._in[t],delete this._preds[t],Object.keys(this._out[t]).forEach(r),delete this._out[t],delete this._sucs[t],--this._nodeCount}return this}setParent(t,n){if(!this._isCompound)throw new Error("Cannot set parent in a non-compound graph");if(n===void 0)n=Vt;else{n+="";for(var r=n;r!==void 0;r=this.parent(r))if(r===t)throw new Error("Setting "+n+" as parent of "+t+" would create a cycle");this.setNode(n)}return this.setNode(t),this._removeFromParentsChildList(t),this._parent[t]=n,this._children[n][t]=!0,this}_removeFromParentsChildList(t){delete this._children[this._parent[t]][t]}parent(t){if(this._isCompound){var n=this._parent[t];if(n!==Vt)return n}}children(t=Vt){if(this._isCompound){var n=this._children[t];if(n)return Object.keys(n)}else{if(t===Vt)return this.nodes();if(this.hasNode(t))return[]}}predecessors(t){var n=this._preds[t];if(n)return Object.keys(n)}successors(t){var n=this._sucs[t];if(n)return Object.keys(n)}neighbors(t){var n=this.predecessors(t);if(n){let o=new Set(n);for(var r of this.successors(t))o.add(r);return Array.from(o.values())}}isLeaf(t){var n;return this.isDirected()?n=this.successors(t):n=this.neighbors(t),n.length===0}filterNodes(t){var n=new this.constructor({directed:this._isDirected,multigraph:this._isMultigraph,compound:this._isCompound});n.setGraph(this.graph());var r=this;Object.entries(this._nodes).forEach(function([a,s]){t(a)&&n.setNode(a,s)}),Object.values(this._edgeObjs).forEach(function(a){n.hasNode(a.v)&&n.hasNode(a.w)&&n.setEdge(a,r.edge(a))});var o={};function i(a){var s=r.parent(a);return s===void 0||n.hasNode(s)?(o[a]=s,s):s in o?o[s]:i(s)}return this._isCompound&&n.nodes().forEach(a=>n.setParent(a,i(a))),n}setDefaultEdgeLabel(t){return this._defaultEdgeLabelFn=t,typeof t!="function"&&(this._defaultEdgeLabelFn=()=>t),this}edgeCount(){return this._edgeCount}edges(){return Object.values(this._edgeObjs)}setPath(t,n){var r=this,o=arguments;return t.reduce(function(i,a){return o.length>1?r.setEdge(i,a,n):r.setEdge(i,a),a}),this}setEdge(){var t,n,r,o,i=!1,a=arguments[0];typeof a=="object"&&a!==null&&"v"in a?(t=a.v,n=a.w,r=a.name,arguments.length===2&&(o=arguments[1],i=!0)):(t=a,n=arguments[1],r=arguments[3],arguments.length>2&&(o=arguments[2],i=!0)),t=""+t,n=""+n,r!==void 0&&(r=""+r);var s=$n(this._isDirected,t,n,r);if(Object.hasOwn(this._edgeLabels,s))return i&&(this._edgeLabels[s]=o),this;if(r!==void 0&&!this._isMultigraph)throw new Error("Cannot set a named edge when isMultigraph = false");this.setNode(t),this.setNode(n),this._edgeLabels[s]=i?o:this._defaultEdgeLabelFn(t,n,r);var l=Jb(this._isDirected,t,n,r);return t=l.v,n=l.w,Object.freeze(l),this._edgeObjs[s]=l,Kc(this._preds[n],t),Kc(this._sucs[t],n),this._in[n][s]=l,this._out[t][s]=l,this._edgeCount++,this}edge(t,n,r){var o=arguments.length===1?vi(this._isDirected,arguments[0]):$n(this._isDirected,t,n,r);return this._edgeLabels[o]}edgeAsObj(){let t=this.edge(...arguments);return typeof t!="object"?{label:t}:t}hasEdge(t,n,r){var o=arguments.length===1?vi(this._isDirected,arguments[0]):$n(this._isDirected,t,n,r);return Object.hasOwn(this._edgeLabels,o)}removeEdge(t,n,r){var o=arguments.length===1?vi(this._isDirected,arguments[0]):$n(this._isDirected,t,n,r),i=this._edgeObjs[o];return i&&(t=i.v,n=i.w,delete this._edgeLabels[o],delete this._edgeObjs[o],Uc(this._preds[n],t),Uc(this._sucs[t],n),delete this._in[n][o],delete this._out[t][o],this._edgeCount--),this}inEdges(t,n){var r=this._in[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.v===n):o}}outEdges(t,n){var r=this._out[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.w===n):o}}nodeEdges(t,n){var r=this.inEdges(t,n);if(r)return r.concat(this.outEdges(t,n))}};function Kc(e,t){e[t]?e[t]++:e[t]=1}function Uc(e,t){--e[t]||delete e[t]}function $n(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}return o+Zc+i+Zc+(r===void 0?Qb:r)}function Jb(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}var s={v:o,w:i};return r&&(s.name=r),s}function vi(e,t){return $n(e,t.v,t.w,t.name)}Qc.exports=ki});var ed=Q((SE,Jc)=>{Jc.exports="2.2.4"});var nd=Q((CE,td)=>{td.exports={Graph:Vr(),version:ed()}});var od=Q((ME,rd)=>{var ew=Vr();rd.exports={write:tw,read:ow};function tw(e){var t={options:{directed:e.isDirected(),multigraph:e.isMultigraph(),compound:e.isCompound()},nodes:nw(e),edges:rw(e)};return e.graph()!==void 0&&(t.value=structuredClone(e.graph())),t}function nw(e){return e.nodes().map(function(t){var n=e.node(t),r=e.parent(t),o={v:t};return n!==void 0&&(o.value=n),r!==void 0&&(o.parent=r),o})}function rw(e){return e.edges().map(function(t){var n=e.edge(t),r={v:t.v,w:t.w};return t.name!==void 0&&(r.name=t.name),n!==void 0&&(r.value=n),r})}function ow(e){var t=new ew(e.options).setGraph(e.value);return e.nodes.forEach(function(n){t.setNode(n.v,n.value),n.parent&&t.setParent(n.v,n.parent)}),e.edges.forEach(function(n){t.setEdge({v:n.v,w:n.w,name:n.name},n.value)}),t}});var ad=Q((IE,id)=>{id.exports=iw;function iw(e){var t={},n=[],r;function o(i){Object.hasOwn(t,i)||(t[i]=!0,r.push(i),e.successors(i).forEach(o),e.predecessors(i).forEach(o))}return e.nodes().forEach(function(i){r=[],o(i),r.length&&n.push(r)}),n}});var Ei=Q((PE,sd)=>{var _i=class{_arr=[];_keyIndices={};size(){return this._arr.length}keys(){return this._arr.map(function(t){return t.key})}has(t){return Object.hasOwn(this._keyIndices,t)}priority(t){var n=this._keyIndices[t];if(n!==void 0)return this._arr[n].priority}min(){if(this.size()===0)throw new Error("Queue underflow");return this._arr[0].key}add(t,n){var r=this._keyIndices;if(t=String(t),!Object.hasOwn(r,t)){var o=this._arr,i=o.length;return r[t]=i,o.push({key:t,priority:n}),this._decrease(i),!0}return!1}removeMin(){this._swap(0,this._arr.length-1);var t=this._arr.pop();return delete this._keyIndices[t.key],this._heapify(0),t.key}decrease(t,n){var r=this._keyIndices[t];if(n>this._arr[r].priority)throw new Error("New priority is greater than current priority. Key: "+t+" Old: "+this._arr[r].priority+" New: "+n);this._arr[r].priority=n,this._decrease(r)}_heapify(t){var n=this._arr,r=2*t,o=r+1,i=t;r<n.length&&(i=n[r].priority<n[i].priority?r:i,o<n.length&&(i=n[o].priority<n[i].priority?o:i),i!==t&&(this._swap(t,i),this._heapify(i)))}_decrease(t){for(var n=this._arr,r=n[t].priority,o;t!==0&&(o=t>>1,!(n[o].priority<r));)this._swap(t,o),t=o}_swap(t,n){var r=this._arr,o=this._keyIndices,i=r[t],a=r[n];r[t]=a,r[n]=i,o[a.key]=t,o[i.key]=n}};sd.exports=_i});var Ni=Q((AE,ld)=>{var aw=Ei();ld.exports=lw;var sw=()=>1;function lw(e,t,n,r){return cw(e,String(t),n||sw,r||function(o){return e.outEdges(o)})}function cw(e,t,n,r){var o={},i=new aw,a,s,l=function(c){var d=c.v!==a?c.v:c.w,f=o[d],u=n(c),p=s.distance+u;if(u<0)throw new Error("dijkstra does not allow negative edge weights. Bad edge: "+c+" Weight: "+u);p<f.distance&&(f.distance=p,f.predecessor=a,i.decrease(d,p))};for(e.nodes().forEach(function(c){var d=c===t?0:Number.POSITIVE_INFINITY;o[c]={distance:d},i.add(c,d)});i.size()>0&&(a=i.removeMin(),s=o[a],s.distance!==Number.POSITIVE_INFINITY);)r(a).forEach(l);return o}});var dd=Q((OE,cd)=>{var dw=Ni();cd.exports=uw;function uw(e,t,n){return e.nodes().reduce(function(r,o){return r[o]=dw(e,o,t,n),r},{})}});var Si=Q((RE,ud)=>{ud.exports=fw;function fw(e){var t=0,n=[],r={},o=[];function i(a){var s=r[a]={onStack:!0,lowlink:t,index:t++};if(n.push(a),e.successors(a).forEach(function(d){Object.hasOwn(r,d)?r[d].onStack&&(s.lowlink=Math.min(s.lowlink,r[d].index)):(i(d),s.lowlink=Math.min(s.lowlink,r[d].lowlink))}),s.lowlink===s.index){var l=[],c;do c=n.pop(),r[c].onStack=!1,l.push(c);while(a!==c);o.push(l)}}return e.nodes().forEach(function(a){Object.hasOwn(r,a)||i(a)}),o}});var hd=Q((zE,fd)=>{var hw=Si();fd.exports=pw;function pw(e){return hw(e).filter(function(t){return t.length>1||t.length===1&&e.hasEdge(t[0],t[0])})}});var gd=Q((DE,pd)=>{pd.exports=mw;var gw=()=>1;function mw(e,t,n){return yw(e,t||gw,n||function(r){return e.outEdges(r)})}function yw(e,t,n){var r={},o=e.nodes();return o.forEach(function(i){r[i]={},r[i][i]={distance:0},o.forEach(function(a){i!==a&&(r[i][a]={distance:Number.POSITIVE_INFINITY})}),n(i).forEach(function(a){var s=a.v===i?a.w:a.v,l=t(a);r[i][s]={distance:l,predecessor:i}})}),o.forEach(function(i){var a=r[i];o.forEach(function(s){var l=r[s];o.forEach(function(c){var d=l[i],f=a[c],u=l[c],p=d.distance+f.distance;p<u.distance&&(u.distance=p,u.predecessor=f.predecessor)})})}),r}});var Ci=Q((TE,yd)=>{function md(e){var t={},n={},r=[];function o(i){if(Object.hasOwn(n,i))throw new Hn;Object.hasOwn(t,i)||(n[i]=!0,t[i]=!0,e.predecessors(i).forEach(o),delete n[i],r.push(i))}if(e.sinks().forEach(o),Object.keys(t).length!==e.nodeCount())throw new Hn;return r}var Hn=class extends Error{constructor(){super(...arguments)}};yd.exports=md;md.CycleException=Hn});var wd=Q((LE,bd)=>{var xd=Ci();bd.exports=xw;function xw(e){try{xd(e)}catch(t){if(t instanceof xd.CycleException)return!1;throw t}return!0}});var Mi=Q(($E,kd)=>{kd.exports=bw;function bw(e,t,n){Array.isArray(t)||(t=[t]);var r=e.isDirected()?s=>e.successors(s):s=>e.neighbors(s),o=n==="post"?ww:vw,i=[],a={};return t.forEach(s=>{if(!e.hasNode(s))throw new Error("Graph does not have node: "+s);o(s,r,a,i)}),i}function ww(e,t,n,r){for(var o=[[e,!1]];o.length>0;){var i=o.pop();i[1]?r.push(i[0]):Object.hasOwn(n,i[0])||(n[i[0]]=!0,o.push([i[0],!0]),vd(t(i[0]),a=>o.push([a,!1])))}}function vw(e,t,n,r){for(var o=[e];o.length>0;){var i=o.pop();Object.hasOwn(n,i)||(n[i]=!0,r.push(i),vd(t(i),a=>o.push(a)))}}function vd(e,t){for(var n=e.length;n--;)t(e[n],n,e);return e}});var Ed=Q((HE,_d)=>{var kw=Mi();_d.exports=_w;function _w(e,t){return kw(e,t,"post")}});var Sd=Q((VE,Nd)=>{var Ew=Mi();Nd.exports=Nw;function Nw(e,t){return Ew(e,t,"pre")}});var Md=Q((BE,Cd)=>{var Sw=Vr(),Cw=Ei();Cd.exports=Mw;function Mw(e,t){var n=new Sw,r={},o=new Cw,i;function a(l){var c=l.v===i?l.w:l.v,d=o.priority(c);if(d!==void 0){var f=t(l);f<d&&(r[c]=i,o.decrease(c,f))}}if(e.nodeCount()===0)return n;e.nodes().forEach(function(l){o.add(l,Number.POSITIVE_INFINITY),n.setNode(l)}),o.decrease(e.nodes()[0],0);for(var s=!1;o.size()>0;){if(i=o.removeMin(),Object.hasOwn(r,i))n.setEdge(i,r[i]);else{if(s)throw new Error("Input graph is not connected: "+e);s=!0}e.nodeEdges(i).forEach(a)}return n}});var Pd=Q((FE,Id)=>{Id.exports={components:ad(),dijkstra:Ni(),dijkstraAll:dd(),findCycles:hd(),floydWarshall:gd(),isAcyclic:wd(),postorder:Ed(),preorder:Sd(),prim:Md(),tarjan:Si(),topsort:Ci()}});var Re=Q((jE,Od)=>{var Ad=nd();Od.exports={Graph:Ad.Graph,json:od(),alg:Pd(),version:Ad.version}});var Dd=Q((qE,zd)=>{var Ii=class{constructor(){let t={};t._next=t._prev=t,this._sentinel=t}dequeue(){let t=this._sentinel,n=t._prev;if(n!==t)return Rd(n),n}enqueue(t){let n=this._sentinel;t._prev&&t._next&&Rd(t),t._next=n._next,n._next._prev=t,n._next=t,t._prev=n}toString(){let t=[],n=this._sentinel,r=n._prev;for(;r!==n;)t.push(JSON.stringify(r,Iw)),r=r._prev;return"["+t.join(", ")+"]"}};function Rd(e){e._prev._next=e._next,e._next._prev=e._prev,delete e._next,delete e._prev}function Iw(e,t){if(e!=="_next"&&e!=="_prev")return t}zd.exports=Ii});var Ld=Q((WE,Td)=>{var Pw=Re().Graph,Aw=Dd();Td.exports=Rw;var Ow=()=>1;function Rw(e,t){if(e.nodeCount()<=1)return[];let n=Dw(e,t||Ow);return zw(n.graph,n.buckets,n.zeroIdx).flatMap(o=>e.outEdges(o.v,o.w))}function zw(e,t,n){let r=[],o=t[t.length-1],i=t[0],a;for(;e.nodeCount();){for(;a=i.dequeue();)Pi(e,t,n,a);for(;a=o.dequeue();)Pi(e,t,n,a);if(e.nodeCount()){for(let s=t.length-2;s>0;--s)if(a=t[s].dequeue(),a){r=r.concat(Pi(e,t,n,a,!0));break}}}return r}function Pi(e,t,n,r,o){let i=o?[]:void 0;return e.inEdges(r.v).forEach(a=>{let s=e.edge(a),l=e.node(a.v);o&&i.push({v:a.v,w:a.w}),l.out-=s,Ai(t,n,l)}),e.outEdges(r.v).forEach(a=>{let s=e.edge(a),l=a.w,c=e.node(l);c.in-=s,Ai(t,n,c)}),e.removeNode(r.v),i}function Dw(e,t){let n=new Pw,r=0,o=0;e.nodes().forEach(s=>{n.setNode(s,{v:s,in:0,out:0})}),e.edges().forEach(s=>{let l=n.edge(s.v,s.w)||0,c=t(s),d=l+c;n.setEdge(s.v,s.w,d),o=Math.max(o,n.node(s.v).out+=c),r=Math.max(r,n.node(s.w).in+=c)});let i=Tw(o+r+3).map(()=>new Aw),a=r+1;return n.nodes().forEach(s=>{Ai(i,a,n.node(s))}),{graph:n,buckets:i,zeroIdx:a}}function Ai(e,t,n){n.out?n.in?e[n.out-n.in+t].enqueue(n):e[e.length-1].enqueue(n):e[0].enqueue(n)}function Tw(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}});var ge=Q((YE,qd)=>{"use strict";var $d=Re().Graph;qd.exports={addBorderNode:Ww,addDummyNode:Hd,applyWithChunking:Br,asNonCompoundGraph:$w,buildLayerMatrix:Fw,intersectRect:Bw,mapValues:Qw,maxRank:Bd,normalizeRanks:jw,notime:Zw,partition:Gw,pick:Uw,predecessorWeights:Vw,range:jd,removeEmptyRanks:qw,simplify:Lw,successorWeights:Hw,time:Xw,uniqueId:Fd,zipObject:Oi};function Hd(e,t,n,r){for(var o=r;e.hasNode(o);)o=Fd(r);return n.dummy=t,e.setNode(o,n),o}function Lw(e){let t=new $d().setGraph(e.graph());return e.nodes().forEach(n=>t.setNode(n,e.node(n))),e.edges().forEach(n=>{let r=t.edge(n.v,n.w)||{weight:0,minlen:1},o=e.edge(n);t.setEdge(n.v,n.w,{weight:r.weight+o.weight,minlen:Math.max(r.minlen,o.minlen)})}),t}function $w(e){let t=new $d({multigraph:e.isMultigraph()}).setGraph(e.graph());return e.nodes().forEach(n=>{e.children(n).length||t.setNode(n,e.node(n))}),e.edges().forEach(n=>{t.setEdge(n,e.edge(n))}),t}function Hw(e){let t=e.nodes().map(n=>{let r={};return e.outEdges(n).forEach(o=>{r[o.w]=(r[o.w]||0)+e.edge(o).weight}),r});return Oi(e.nodes(),t)}function Vw(e){let t=e.nodes().map(n=>{let r={};return e.inEdges(n).forEach(o=>{r[o.v]=(r[o.v]||0)+e.edge(o).weight}),r});return Oi(e.nodes(),t)}function Bw(e,t){let n=e.x,r=e.y,o=t.x-n,i=t.y-r,a=e.width/2,s=e.height/2;if(!o&&!i)throw new Error("Not possible to find intersection inside of the rectangle");let l,c;return Math.abs(i)*a>Math.abs(o)*s?(i<0&&(s=-s),l=s*o/i,c=s):(o<0&&(a=-a),l=a,c=a*i/o),{x:n+l,y:r+c}}function Fw(e){let t=jd(Bd(e)+1).map(()=>[]);return e.nodes().forEach(n=>{let r=e.node(n),o=r.rank;o!==void 0&&(t[o][r.order]=n)}),t}function jw(e){let t=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MAX_VALUE:o}),n=Br(Math.min,t);e.nodes().forEach(r=>{let o=e.node(r);Object.hasOwn(o,"rank")&&(o.rank-=n)})}function qw(e){let t=e.nodes().map(a=>e.node(a).rank),n=Br(Math.min,t),r=[];e.nodes().forEach(a=>{let s=e.node(a).rank-n;r[s]||(r[s]=[]),r[s].push(a)});let o=0,i=e.graph().nodeRankFactor;Array.from(r).forEach((a,s)=>{a===void 0&&s%i!==0?--o:a!==void 0&&o&&a.forEach(l=>e.node(l).rank+=o)})}function Ww(e,t,n,r){let o={width:0,height:0};return arguments.length>=4&&(o.rank=n,o.order=r),Hd(e,"border",o,t)}function Yw(e,t=Vd){let n=[];for(let r=0;r<e.length;r+=t){let o=e.slice(r,r+t);n.push(o)}return n}var Vd=65535;function Br(e,t){if(t.length>Vd){let n=Yw(t);return e.apply(null,n.map(r=>e.apply(null,r)))}else return e.apply(null,t)}function Bd(e){let n=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MIN_VALUE:o});return Br(Math.max,n)}function Gw(e,t){let n={lhs:[],rhs:[]};return e.forEach(r=>{t(r)?n.lhs.push(r):n.rhs.push(r)}),n}function Xw(e,t){let n=Date.now();try{return t()}finally{console.log(e+" time: "+(Date.now()-n)+"ms")}}function Zw(e,t){return t()}var Kw=0;function Fd(e){var t=++Kw;return e+(""+t)}function jd(e,t,n=1){t==null&&(t=e,e=0);let r=i=>i<t;n<0&&(r=i=>t<i);let o=[];for(let i=e;r(i);i+=n)o.push(i);return o}function Uw(e,t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}function Qw(e,t){let n=t;return typeof t=="string"&&(n=r=>r[t]),Object.entries(e).reduce((r,[o,i])=>(r[o]=n(i,o),r),{})}function Oi(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}});var Yd=Q((GE,Wd)=>{"use strict";var Jw=Ld(),ev=ge().uniqueId;Wd.exports={run:tv,undo:rv};function tv(e){(e.graph().acyclicer==="greedy"?Jw(e,n(e)):nv(e)).forEach(r=>{let o=e.edge(r);e.removeEdge(r),o.forwardName=r.name,o.reversed=!0,e.setEdge(r.w,r.v,o,ev("rev"))});function n(r){return o=>r.edge(o).weight}}function nv(e){let t=[],n={},r={};function o(i){Object.hasOwn(r,i)||(r[i]=!0,n[i]=!0,e.outEdges(i).forEach(a=>{Object.hasOwn(n,a.w)?t.push(a):o(a.w)}),delete n[i])}return e.nodes().forEach(o),t}function rv(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.reversed){e.removeEdge(t);let r=n.forwardName;delete n.reversed,delete n.forwardName,e.setEdge(t.w,t.v,n,r)}})}});var Xd=Q((XE,Gd)=>{"use strict";var ov=ge();Gd.exports={run:iv,undo:sv};function iv(e){e.graph().dummyChains=[],e.edges().forEach(t=>av(e,t))}function av(e,t){let n=t.v,r=e.node(n).rank,o=t.w,i=e.node(o).rank,a=t.name,s=e.edge(t),l=s.labelRank;if(i===r+1)return;e.removeEdge(t);let c,d,f;for(f=0,++r;r<i;++f,++r)s.points=[],d={width:0,height:0,edgeLabel:s,edgeObj:t,rank:r},c=ov.addDummyNode(e,"edge",d,"_d"),r===l&&(d.width=s.width,d.height=s.height,d.dummy="edge-label",d.labelpos=s.labelpos),e.setEdge(n,c,{weight:s.weight},a),f===0&&e.graph().dummyChains.push(c),n=c;e.setEdge(n,o,{weight:s.weight},a)}function sv(e){e.graph().dummyChains.forEach(t=>{let n=e.node(t),r=n.edgeLabel,o;for(e.setEdge(n.edgeObj,r);n.dummy;)o=e.successors(t)[0],e.removeNode(t),r.points.push({x:n.x,y:n.y}),n.dummy==="edge-label"&&(r.x=n.x,r.y=n.y,r.width=n.width,r.height=n.height),t=o,n=e.node(t)})}});var Vn=Q((ZE,Zd)=>{"use strict";var{applyWithChunking:lv}=ge();Zd.exports={longestPath:cv,slack:dv};function cv(e){var t={};function n(r){var o=e.node(r);if(Object.hasOwn(t,r))return o.rank;t[r]=!0;let i=e.outEdges(r).map(s=>s==null?Number.POSITIVE_INFINITY:n(s.w)-e.edge(s).minlen);var a=lv(Math.min,i);return a===Number.POSITIVE_INFINITY&&(a=0),o.rank=a}e.sources().forEach(n)}function dv(e,t){return e.node(t.w).rank-e.node(t.v).rank-e.edge(t).minlen}});var Ri=Q((KE,Kd)=>{"use strict";var uv=Re().Graph,Fr=Vn().slack;Kd.exports=fv;function fv(e){var t=new uv({directed:!1}),n=e.nodes()[0],r=e.nodeCount();t.setNode(n,{});for(var o,i;hv(t,e)<r;)o=pv(t,e),i=t.hasNode(o.v)?Fr(e,o):-Fr(e,o),gv(t,e,i);return t}function hv(e,t){function n(r){t.nodeEdges(r).forEach(o=>{var i=o.v,a=r===i?o.w:i;!e.hasNode(a)&&!Fr(t,o)&&(e.setNode(a,{}),e.setEdge(r,a,{}),n(a))})}return e.nodes().forEach(n),e.nodeCount()}function pv(e,t){return t.edges().reduce((r,o)=>{let i=Number.POSITIVE_INFINITY;return e.hasNode(o.v)!==e.hasNode(o.w)&&(i=Fr(t,o)),i<r[0]?[i,o]:r},[Number.POSITIVE_INFINITY,null])[1]}function gv(e,t,n){e.nodes().forEach(r=>t.node(r).rank+=n)}});var iu=Q((UE,ou)=>{"use strict";var mv=Ri(),Ud=Vn().slack,yv=Vn().longestPath,xv=Re().alg.preorder,bv=Re().alg.postorder,wv=ge().simplify;ou.exports=Bt;Bt.initLowLimValues=Di;Bt.initCutValues=zi;Bt.calcCutValue=Jd;Bt.leaveEdge=tu;Bt.enterEdge=nu;Bt.exchangeEdges=ru;function Bt(e){e=wv(e),yv(e);var t=mv(e);Di(t),zi(t,e);for(var n,r;n=tu(t);)r=nu(t,e,n),ru(t,e,n,r)}function zi(e,t){var n=bv(e,e.nodes());n=n.slice(0,n.length-1),n.forEach(r=>vv(e,t,r))}function vv(e,t,n){var r=e.node(n),o=r.parent;e.edge(n,o).cutvalue=Jd(e,t,n)}function Jd(e,t,n){var r=e.node(n),o=r.parent,i=!0,a=t.edge(n,o),s=0;return a||(i=!1,a=t.edge(o,n)),s=a.weight,t.nodeEdges(n).forEach(l=>{var c=l.v===n,d=c?l.w:l.v;if(d!==o){var f=c===i,u=t.edge(l).weight;if(s+=f?u:-u,_v(e,n,d)){var p=e.edge(n,d).cutvalue;s+=f?-p:p}}}),s}function Di(e,t){arguments.length<2&&(t=e.nodes()[0]),eu(e,{},1,t)}function eu(e,t,n,r,o){var i=n,a=e.node(r);return t[r]=!0,e.neighbors(r).forEach(s=>{Object.hasOwn(t,s)||(n=eu(e,t,n,s,r))}),a.low=i,a.lim=n++,o?a.parent=o:delete a.parent,n}function tu(e){return e.edges().find(t=>e.edge(t).cutvalue<0)}function nu(e,t,n){var r=n.v,o=n.w;t.hasEdge(r,o)||(r=n.w,o=n.v);var i=e.node(r),a=e.node(o),s=i,l=!1;i.lim>a.lim&&(s=a,l=!0);var c=t.edges().filter(d=>l===Qd(e,e.node(d.v),s)&&l!==Qd(e,e.node(d.w),s));return c.reduce((d,f)=>Ud(t,f)<Ud(t,d)?f:d)}function ru(e,t,n,r){var o=n.v,i=n.w;e.removeEdge(o,i),e.setEdge(r.v,r.w,{}),Di(e),zi(e,t),kv(e,t)}function kv(e,t){var n=e.nodes().find(o=>!t.node(o).parent),r=xv(e,n);r=r.slice(1),r.forEach(o=>{var i=e.node(o).parent,a=t.edge(o,i),s=!1;a||(a=t.edge(i,o),s=!0),t.node(o).rank=t.node(i).rank+(s?a.minlen:-a.minlen)})}function _v(e,t,n){return e.hasEdge(t,n)}function Qd(e,t,n){return n.low<=t.lim&&t.lim<=n.lim}});var cu=Q((QE,lu)=>{"use strict";var Ev=Vn(),su=Ev.longestPath,Nv=Ri(),Sv=iu();lu.exports=Cv;function Cv(e){var t=e.graph().ranker;if(t instanceof Function)return t(e);switch(e.graph().ranker){case"network-simplex":au(e);break;case"tight-tree":Iv(e);break;case"longest-path":Mv(e);break;case"none":break;default:au(e)}}var Mv=su;function Iv(e){su(e),Nv(e)}function au(e){Sv(e)}});var uu=Q((JE,du)=>{du.exports=Pv;function Pv(e){let t=Ov(e);e.graph().dummyChains.forEach(n=>{let r=e.node(n),o=r.edgeObj,i=Av(e,t,o.v,o.w),a=i.path,s=i.lca,l=0,c=a[l],d=!0;for(;n!==o.w;){if(r=e.node(n),d){for(;(c=a[l])!==s&&e.node(c).maxRank<r.rank;)l++;c===s&&(d=!1)}if(!d){for(;l<a.length-1&&e.node(c=a[l+1]).minRank<=r.rank;)l++;c=a[l]}e.setParent(n,c),n=e.successors(n)[0]}})}function Av(e,t,n,r){let o=[],i=[],a=Math.min(t[n].low,t[r].low),s=Math.max(t[n].lim,t[r].lim),l,c;l=n;do l=e.parent(l),o.push(l);while(l&&(t[l].low>a||s>t[l].lim));for(c=l,l=r;(l=e.parent(l))!==c;)i.push(l);return{path:o.concat(i.reverse()),lca:c}}function Ov(e){let t={},n=0;function r(o){let i=n;e.children(o).forEach(r),t[o]={low:i,lim:n++}}return e.children().forEach(r),t}});var pu=Q((eN,hu)=>{var jr=ge();hu.exports={run:Rv,cleanup:Tv};function Rv(e){let t=jr.addDummyNode(e,"root",{},"_root"),n=zv(e),r=Object.values(n),o=jr.applyWithChunking(Math.max,r)-1,i=2*o+1;e.graph().nestingRoot=t,e.edges().forEach(s=>e.edge(s).minlen*=i);let a=Dv(e)+1;e.children().forEach(s=>fu(e,t,i,a,o,n,s)),e.graph().nodeRankFactor=i}function fu(e,t,n,r,o,i,a){let s=e.children(a);if(!s.length){a!==t&&e.setEdge(t,a,{weight:0,minlen:n});return}let l=jr.addBorderNode(e,"_bt"),c=jr.addBorderNode(e,"_bb"),d=e.node(a);e.setParent(l,a),d.borderTop=l,e.setParent(c,a),d.borderBottom=c,s.forEach(f=>{fu(e,t,n,r,o,i,f);let u=e.node(f),p=u.borderTop?u.borderTop:f,g=u.borderBottom?u.borderBottom:f,y=u.borderTop?r:2*r,b=p!==g?1:o-i[a]+1;e.setEdge(l,p,{weight:y,minlen:b,nestingEdge:!0}),e.setEdge(g,c,{weight:y,minlen:b,nestingEdge:!0})}),e.parent(a)||e.setEdge(t,l,{weight:0,minlen:o+i[a]})}function zv(e){var t={};function n(r,o){var i=e.children(r);i&&i.length&&i.forEach(a=>n(a,o+1)),t[r]=o}return e.children().forEach(r=>n(r,1)),t}function Dv(e){return e.edges().reduce((t,n)=>t+e.edge(n).weight,0)}function Tv(e){var t=e.graph();e.removeNode(t.nestingRoot),delete t.nestingRoot,e.edges().forEach(n=>{var r=e.edge(n);r.nestingEdge&&e.removeEdge(n)})}});var yu=Q((tN,mu)=>{var Lv=ge();mu.exports=$v;function $v(e){function t(n){let r=e.children(n),o=e.node(n);if(r.length&&r.forEach(t),Object.hasOwn(o,"minRank")){o.borderLeft=[],o.borderRight=[];for(let i=o.minRank,a=o.maxRank+1;i<a;++i)gu(e,"borderLeft","_bl",n,o,i),gu(e,"borderRight","_br",n,o,i)}}e.children().forEach(t)}function gu(e,t,n,r,o,i){let a={width:0,height:0,rank:i,borderType:t},s=o[t][i-1],l=Lv.addDummyNode(e,"border",a,n);o[t][i]=l,e.setParent(l,r),s&&e.setEdge(s,l,{weight:1})}});var vu=Q((nN,wu)=>{"use strict";wu.exports={adjust:Hv,undo:Vv};function Hv(e){let t=e.graph().rankdir.toLowerCase();(t==="lr"||t==="rl")&&bu(e)}function Vv(e){let t=e.graph().rankdir.toLowerCase();(t==="bt"||t==="rl")&&Bv(e),(t==="lr"||t==="rl")&&(Fv(e),bu(e))}function bu(e){e.nodes().forEach(t=>xu(e.node(t))),e.edges().forEach(t=>xu(e.edge(t)))}function xu(e){let t=e.width;e.width=e.height,e.height=t}function Bv(e){e.nodes().forEach(t=>Ti(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Ti),Object.hasOwn(n,"y")&&Ti(n)})}function Ti(e){e.y=-e.y}function Fv(e){e.nodes().forEach(t=>Li(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Li),Object.hasOwn(n,"x")&&Li(n)})}function Li(e){let t=e.x;e.x=e.y,e.y=t}});var Eu=Q((rN,_u)=>{"use strict";var ku=ge();_u.exports=jv;function jv(e){let t={},n=e.nodes().filter(l=>!e.children(l).length),r=n.map(l=>e.node(l).rank),o=ku.applyWithChunking(Math.max,r),i=ku.range(o+1).map(()=>[]);function a(l){if(t[l])return;t[l]=!0;let c=e.node(l);i[c.rank].push(l),e.successors(l).forEach(a)}return n.sort((l,c)=>e.node(l).rank-e.node(c).rank).forEach(a),i}});var Su=Q((oN,Nu)=>{"use strict";var qv=ge().zipObject;Nu.exports=Wv;function Wv(e,t){let n=0;for(let r=1;r<t.length;++r)n+=Yv(e,t[r-1],t[r]);return n}function Yv(e,t,n){let r=qv(n,n.map((c,d)=>d)),o=t.flatMap(c=>e.outEdges(c).map(d=>({pos:r[d.w],weight:e.edge(d).weight})).sort((d,f)=>d.pos-f.pos)),i=1;for(;i<n.length;)i<<=1;let a=2*i-1;i-=1;let s=new Array(a).fill(0),l=0;return o.forEach(c=>{let d=c.pos+i;s[d]+=c.weight;let f=0;for(;d>0;)d%2&&(f+=s[d+1]),d=d-1>>1,s[d]+=c.weight;l+=c.weight*f}),l}});var Mu=Q((iN,Cu)=>{Cu.exports=Gv;function Gv(e,t=[]){return t.map(n=>{let r=e.inEdges(n);if(r.length){let o=r.reduce((i,a)=>{let s=e.edge(a),l=e.node(a.v);return{sum:i.sum+s.weight*l.order,weight:i.weight+s.weight}},{sum:0,weight:0});return{v:n,barycenter:o.sum/o.weight,weight:o.weight}}else return{v:n}})}});var Pu=Q((aN,Iu)=>{"use strict";var Xv=ge();Iu.exports=Zv;function Zv(e,t){let n={};e.forEach((o,i)=>{let a=n[o.v]={indegree:0,in:[],out:[],vs:[o.v],i};o.barycenter!==void 0&&(a.barycenter=o.barycenter,a.weight=o.weight)}),t.edges().forEach(o=>{let i=n[o.v],a=n[o.w];i!==void 0&&a!==void 0&&(a.indegree++,i.out.push(n[o.w]))});let r=Object.values(n).filter(o=>!o.indegree);return Kv(r)}function Kv(e){let t=[];function n(o){return i=>{i.merged||(i.barycenter===void 0||o.barycenter===void 0||i.barycenter>=o.barycenter)&&Uv(o,i)}}function r(o){return i=>{i.in.push(o),--i.indegree===0&&e.push(i)}}for(;e.length;){let o=e.pop();t.push(o),o.in.reverse().forEach(n(o)),o.out.forEach(r(o))}return t.filter(o=>!o.merged).map(o=>Xv.pick(o,["vs","i","barycenter","weight"]))}function Uv(e,t){let n=0,r=0;e.weight&&(n+=e.barycenter*e.weight,r+=e.weight),t.weight&&(n+=t.barycenter*t.weight,r+=t.weight),e.vs=t.vs.concat(e.vs),e.barycenter=n/r,e.weight=r,e.i=Math.min(t.i,e.i),t.merged=!0}});var Ru=Q((sN,Ou)=>{var Qv=ge();Ou.exports=Jv;function Jv(e,t){let n=Qv.partition(e,d=>Object.hasOwn(d,"barycenter")),r=n.lhs,o=n.rhs.sort((d,f)=>f.i-d.i),i=[],a=0,s=0,l=0;r.sort(e1(!!t)),l=Au(i,o,l),r.forEach(d=>{l+=d.vs.length,i.push(d.vs),a+=d.barycenter*d.weight,s+=d.weight,l=Au(i,o,l)});let c={vs:i.flat(!0)};return s&&(c.barycenter=a/s,c.weight=s),c}function Au(e,t,n){let r;for(;t.length&&(r=t[t.length-1]).i<=n;)t.pop(),e.push(r.vs),n++;return n}function e1(e){return(t,n)=>t.barycenter<n.barycenter?-1:t.barycenter>n.barycenter?1:e?n.i-t.i:t.i-n.i}});var Tu=Q((lN,Du)=>{var t1=Mu(),n1=Pu(),r1=Ru();Du.exports=zu;function zu(e,t,n,r){let o=e.children(t),i=e.node(t),a=i?i.borderLeft:void 0,s=i?i.borderRight:void 0,l={};a&&(o=o.filter(u=>u!==a&&u!==s));let c=t1(e,o);c.forEach(u=>{if(e.children(u.v).length){let p=zu(e,u.v,n,r);l[u.v]=p,Object.hasOwn(p,"barycenter")&&i1(u,p)}});let d=n1(c,n);o1(d,l);let f=r1(d,r);if(a&&(f.vs=[a,f.vs,s].flat(!0),e.predecessors(a).length)){let u=e.node(e.predecessors(a)[0]),p=e.node(e.predecessors(s)[0]);Object.hasOwn(f,"barycenter")||(f.barycenter=0,f.weight=0),f.barycenter=(f.barycenter*f.weight+u.order+p.order)/(f.weight+2),f.weight+=2}return f}function o1(e,t){e.forEach(n=>{n.vs=n.vs.flatMap(r=>t[r]?t[r].vs:r)})}function i1(e,t){e.barycenter!==void 0?(e.barycenter=(e.barycenter*e.weight+t.barycenter*t.weight)/(e.weight+t.weight),e.weight+=t.weight):(e.barycenter=t.barycenter,e.weight=t.weight)}});var $u=Q((cN,Lu)=>{var a1=Re().Graph,s1=ge();Lu.exports=l1;function l1(e,t,n,r){r||(r=e.nodes());let o=c1(e),i=new a1({compound:!0}).setGraph({root:o}).setDefaultNodeLabel(a=>e.node(a));return r.forEach(a=>{let s=e.node(a),l=e.parent(a);(s.rank===t||s.minRank<=t&&t<=s.maxRank)&&(i.setNode(a),i.setParent(a,l||o),e[n](a).forEach(c=>{let d=c.v===a?c.w:c.v,f=i.edge(d,a),u=f!==void 0?f.weight:0;i.setEdge(d,a,{weight:e.edge(c).weight+u})}),Object.hasOwn(s,"minRank")&&i.setNode(a,{borderLeft:s.borderLeft[t],borderRight:s.borderRight[t]}))}),i}function c1(e){for(var t;e.hasNode(t=s1.uniqueId("_root")););return t}});var Vu=Q((dN,Hu)=>{Hu.exports=d1;function d1(e,t,n){let r={},o;n.forEach(i=>{let a=e.parent(i),s,l;for(;a;){if(s=e.parent(a),s?(l=r[s],r[s]=a):(l=o,o=a),l&&l!==a){t.setEdge(l,a);return}a=s}})}});var Wu=Q((uN,qu)=>{"use strict";var u1=Eu(),f1=Su(),h1=Tu(),p1=$u(),g1=Vu(),m1=Re().Graph,qr=ge();qu.exports=ju;function ju(e,t){if(t&&typeof t.customOrder=="function"){t.customOrder(e,ju);return}let n=qr.maxRank(e),r=Bu(e,qr.range(1,n+1),"inEdges"),o=Bu(e,qr.range(n-1,-1,-1),"outEdges"),i=u1(e);if(Fu(e,i),t&&t.disableOptimalOrderHeuristic)return;let a=Number.POSITIVE_INFINITY,s;for(let l=0,c=0;c<4;++l,++c){y1(l%2?r:o,l%4>=2),i=qr.buildLayerMatrix(e);let d=f1(e,i);d<a&&(c=0,s=Object.assign({},i),a=d)}Fu(e,s)}function Bu(e,t,n){let r=new Map,o=(i,a)=>{r.has(i)||r.set(i,[]),r.get(i).push(a)};for(let i of e.nodes()){let a=e.node(i);if(typeof a.rank=="number"&&o(a.rank,i),typeof a.minRank=="number"&&typeof a.maxRank=="number")for(let s=a.minRank;s<=a.maxRank;s++)s!==a.rank&&o(s,i)}return t.map(function(i){return p1(e,i,n,r.get(i)||[])})}function y1(e,t){let n=new m1;e.forEach(function(r){let o=r.graph().root,i=h1(r,o,n,t);i.vs.forEach((a,s)=>r.node(a).order=s),g1(r,n,i.vs)})}function Fu(e,t){Object.values(t).forEach(n=>n.forEach((r,o)=>e.node(r).order=o))}});var tf=Q((fN,ef)=>{"use strict";var x1=Re().Graph,dt=ge();ef.exports={positionX:v1,findType1Conflicts:Yu,findType2Conflicts:Gu,addConflict:$i,hasConflict:Xu,verticalAlignment:Zu,horizontalCompaction:Ku,alignCoordinates:Qu,findSmallestWidthAlignment:Uu,balance:Ju};function Yu(e,t){let n={};function r(o,i){let a=0,s=0,l=o.length,c=i[i.length-1];return i.forEach((d,f)=>{let u=b1(e,d),p=u?e.node(u).order:l;(u||d===c)&&(i.slice(s,f+1).forEach(g=>{e.predecessors(g).forEach(y=>{let b=e.node(y),x=b.order;(x<a||p<x)&&!(b.dummy&&e.node(g).dummy)&&$i(n,y,g)})}),s=f+1,a=p)}),i}return t.length&&t.reduce(r),n}function Gu(e,t){let n={};function r(i,a,s,l,c){let d;dt.range(a,s).forEach(f=>{d=i[f],e.node(d).dummy&&e.predecessors(d).forEach(u=>{let p=e.node(u);p.dummy&&(p.order<l||p.order>c)&&$i(n,u,d)})})}function o(i,a){let s=-1,l,c=0;return a.forEach((d,f)=>{if(e.node(d).dummy==="border"){let u=e.predecessors(d);u.length&&(l=e.node(u[0]).order,r(a,c,f,s,l),c=f,s=l)}r(a,c,a.length,l,i.length)}),a}return t.length&&t.reduce(o),n}function b1(e,t){if(e.node(t).dummy)return e.predecessors(t).find(n=>e.node(n).dummy)}function $i(e,t,n){if(t>n){let o=t;t=n,n=o}let r=e[t];r||(e[t]=r={}),r[n]=!0}function Xu(e,t,n){if(t>n){let r=t;t=n,n=r}return!!e[t]&&Object.hasOwn(e[t],n)}function Zu(e,t,n,r){let o={},i={},a={};return t.forEach(s=>{s.forEach((l,c)=>{o[l]=l,i[l]=l,a[l]=c})}),t.forEach(s=>{let l=-1;s.forEach(c=>{let d=r(c);if(d.length){d=d.sort((u,p)=>a[u]-a[p]);let f=(d.length-1)/2;for(let u=Math.floor(f),p=Math.ceil(f);u<=p;++u){let g=d[u];i[c]===c&&l<a[g]&&!Xu(n,c,g)&&(i[g]=c,i[c]=o[c]=o[g],l=a[g])}}})}),{root:o,align:i}}function Ku(e,t,n,r,o){let i={},a=w1(e,t,n,o),s=o?"borderLeft":"borderRight";function l(f,u){let p=a.nodes(),g=p.pop(),y={};for(;g;)y[g]?f(g):(y[g]=!0,p.push(g),p=p.concat(u(g))),g=p.pop()}function c(f){i[f]=a.inEdges(f).reduce((u,p)=>Math.max(u,i[p.v]+a.edge(p)),0)}function d(f){let u=a.outEdges(f).reduce((g,y)=>Math.min(g,i[y.w]-a.edge(y)),Number.POSITIVE_INFINITY),p=e.node(f);u!==Number.POSITIVE_INFINITY&&p.borderType!==s&&(i[f]=Math.max(i[f],u))}return l(c,a.predecessors.bind(a)),l(d,a.successors.bind(a)),Object.keys(r).forEach(f=>i[f]=i[n[f]]),i}function w1(e,t,n,r){let o=new x1,i=e.graph(),a=k1(i.nodesep,i.edgesep,r);return t.forEach(s=>{let l;s.forEach(c=>{let d=n[c];if(o.setNode(d),l){var f=n[l],u=o.edge(f,d);o.setEdge(f,d,Math.max(a(e,c,l),u||0))}l=c})}),o}function Uu(e,t){return Object.values(t).reduce((n,r)=>{let o=Number.NEGATIVE_INFINITY,i=Number.POSITIVE_INFINITY;Object.entries(r).forEach(([s,l])=>{let c=_1(e,s)/2;o=Math.max(l+c,o),i=Math.min(l-c,i)});let a=o-i;return a<n[0]&&(n=[a,r]),n},[Number.POSITIVE_INFINITY,null])[1]}function Qu(e,t){let n=Object.values(t),r=dt.applyWithChunking(Math.min,n),o=dt.applyWithChunking(Math.max,n);["u","d"].forEach(i=>{["l","r"].forEach(a=>{let s=i+a,l=e[s];if(l===t)return;let c=Object.values(l),d=r-dt.applyWithChunking(Math.min,c);a!=="l"&&(d=o-dt.applyWithChunking(Math.max,c)),d&&(e[s]=dt.mapValues(l,f=>f+d))})})}function Ju(e,t){return dt.mapValues(e.ul,(n,r)=>{if(t)return e[t.toLowerCase()][r];{let o=Object.values(e).map(i=>i[r]).sort((i,a)=>i-a);return(o[1]+o[2])/2}})}function v1(e){let t=dt.buildLayerMatrix(e),n=Object.assign(Yu(e,t),Gu(e,t)),r={},o;["u","d"].forEach(a=>{o=a==="u"?t:Object.values(t).reverse(),["l","r"].forEach(s=>{s==="r"&&(o=o.map(f=>Object.values(f).reverse()));let l=(a==="u"?e.predecessors:e.successors).bind(e),c=Zu(e,o,n,l),d=Ku(e,o,c.root,c.align,s==="r");s==="r"&&(d=dt.mapValues(d,f=>-f)),r[a+s]=d})});let i=Uu(e,r);return Qu(r,i),Ju(r,e.graph().align)}function k1(e,t,n){return(r,o,i)=>{let a=r.node(o),s=r.node(i),l=0,c;if(l+=a.width/2,Object.hasOwn(a,"labelpos"))switch(a.labelpos.toLowerCase()){case"l":c=-a.width/2;break;case"r":c=a.width/2;break}if(c&&(l+=n?c:-c),c=0,l+=(a.dummy?t:e)/2,l+=(s.dummy?t:e)/2,l+=s.width/2,Object.hasOwn(s,"labelpos"))switch(s.labelpos.toLowerCase()){case"l":c=s.width/2;break;case"r":c=-s.width/2;break}return c&&(l+=n?c:-c),c=0,l}}function _1(e,t){return e.node(t).width}});var of=Q((hN,rf)=>{"use strict";var nf=ge(),E1=tf().positionX;rf.exports=N1;function N1(e){e=nf.asNonCompoundGraph(e),S1(e),Object.entries(E1(e)).forEach(([t,n])=>e.node(t).x=n)}function S1(e){let t=nf.buildLayerMatrix(e),n=e.graph().ranksep,r=0;t.forEach(o=>{let i=o.reduce((a,s)=>{let l=e.node(s).height;return a>l?a:l},0);o.forEach(a=>e.node(a).y=r+i/2),r+=i+n})}});var ff=Q((pN,uf)=>{"use strict";var af=Yd(),sf=Xd(),C1=cu(),M1=ge().normalizeRanks,I1=uu(),P1=ge().removeEmptyRanks,lf=pu(),A1=yu(),cf=vu(),O1=Wu(),R1=of(),ze=ge(),z1=Re().Graph;uf.exports=D1;function D1(e,t){let n=t&&t.debugTiming?ze.time:ze.notime;n("layout",()=>{let r=n("  buildLayoutGraph",()=>W1(e));n("  runLayout",()=>T1(r,n,t)),n("  updateInputGraph",()=>L1(e,r))})}function T1(e,t,n){t("    makeSpaceForEdgeLabels",()=>Y1(e)),t("    removeSelfEdges",()=>tk(e)),t("    acyclic",()=>af.run(e)),t("    nestingGraph.run",()=>lf.run(e)),t("    rank",()=>C1(ze.asNonCompoundGraph(e))),t("    injectEdgeLabelProxies",()=>G1(e)),t("    removeEmptyRanks",()=>P1(e)),t("    nestingGraph.cleanup",()=>lf.cleanup(e)),t("    normalizeRanks",()=>M1(e)),t("    assignRankMinMax",()=>X1(e)),t("    removeEdgeLabelProxies",()=>Z1(e)),t("    normalize.run",()=>sf.run(e)),t("    parentDummyChains",()=>I1(e)),t("    addBorderSegments",()=>A1(e)),t("    order",()=>O1(e,n)),t("    insertSelfEdges",()=>nk(e)),t("    adjustCoordinateSystem",()=>cf.adjust(e)),t("    position",()=>R1(e)),t("    positionSelfEdges",()=>rk(e)),t("    removeBorderNodes",()=>ek(e)),t("    normalize.undo",()=>sf.undo(e)),t("    fixupEdgeLabelCoords",()=>Q1(e)),t("    undoCoordinateSystem",()=>cf.undo(e)),t("    translateGraph",()=>K1(e)),t("    assignNodeIntersects",()=>U1(e)),t("    reversePoints",()=>J1(e)),t("    acyclic.undo",()=>af.undo(e))}function L1(e,t){e.nodes().forEach(n=>{let r=e.node(n),o=t.node(n);r&&(r.x=o.x,r.y=o.y,r.rank=o.rank,t.children(n).length&&(r.width=o.width,r.height=o.height))}),e.edges().forEach(n=>{let r=e.edge(n),o=t.edge(n);r.points=o.points,Object.hasOwn(o,"x")&&(r.x=o.x,r.y=o.y)}),e.graph().width=t.graph().width,e.graph().height=t.graph().height}var $1=["nodesep","edgesep","ranksep","marginx","marginy"],H1={ranksep:50,edgesep:20,nodesep:50,rankdir:"tb"},V1=["acyclicer","ranker","rankdir","align"],B1=["width","height","rank"],df={width:0,height:0},F1=["minlen","weight","width","height","labeloffset"],j1={minlen:1,weight:1,width:0,height:0,labeloffset:10,labelpos:"r"},q1=["labelpos"];function W1(e){let t=new z1({multigraph:!0,compound:!0}),n=Vi(e.graph());return t.setGraph(Object.assign({},H1,Hi(n,$1),ze.pick(n,V1))),e.nodes().forEach(r=>{let o=Vi(e.node(r)),i=Hi(o,B1);Object.keys(df).forEach(a=>{i[a]===void 0&&(i[a]=df[a])}),t.setNode(r,i),t.setParent(r,e.parent(r))}),e.edges().forEach(r=>{let o=Vi(e.edge(r));t.setEdge(r,Object.assign({},j1,Hi(o,F1),ze.pick(o,q1)))}),t}function Y1(e){let t=e.graph();t.ranksep/=2,e.edges().forEach(n=>{let r=e.edge(n);r.minlen*=2,r.labelpos.toLowerCase()!=="c"&&(t.rankdir==="TB"||t.rankdir==="BT"?r.width+=r.labeloffset:r.height+=r.labeloffset)})}function G1(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.width&&n.height){let r=e.node(t.v),i={rank:(e.node(t.w).rank-r.rank)/2+r.rank,e:t};ze.addDummyNode(e,"edge-proxy",i,"_ep")}})}function X1(e){let t=0;e.nodes().forEach(n=>{let r=e.node(n);r.borderTop&&(r.minRank=e.node(r.borderTop).rank,r.maxRank=e.node(r.borderBottom).rank,t=Math.max(t,r.maxRank))}),e.graph().maxRank=t}function Z1(e){e.nodes().forEach(t=>{let n=e.node(t);n.dummy==="edge-proxy"&&(e.edge(n.e).labelRank=n.rank,e.removeNode(t))})}function K1(e){let t=Number.POSITIVE_INFINITY,n=0,r=Number.POSITIVE_INFINITY,o=0,i=e.graph(),a=i.marginx||0,s=i.marginy||0;function l(c){let d=c.x,f=c.y,u=c.width,p=c.height;t=Math.min(t,d-u/2),n=Math.max(n,d+u/2),r=Math.min(r,f-p/2),o=Math.max(o,f+p/2)}e.nodes().forEach(c=>l(e.node(c))),e.edges().forEach(c=>{let d=e.edge(c);Object.hasOwn(d,"x")&&l(d)}),t-=a,r-=s,e.nodes().forEach(c=>{let d=e.node(c);d.x-=t,d.y-=r}),e.edges().forEach(c=>{let d=e.edge(c);d.points.forEach(f=>{f.x-=t,f.y-=r}),Object.hasOwn(d,"x")&&(d.x-=t),Object.hasOwn(d,"y")&&(d.y-=r)}),i.width=n-t+a,i.height=o-r+s}function U1(e){e.edges().forEach(t=>{let n=e.edge(t),r=e.node(t.v),o=e.node(t.w),i,a;n.points?(i=n.points[0],a=n.points[n.points.length-1]):(n.points=[],i=o,a=r),n.points.unshift(ze.intersectRect(r,i)),n.points.push(ze.intersectRect(o,a))})}function Q1(e){e.edges().forEach(t=>{let n=e.edge(t);if(Object.hasOwn(n,"x"))switch((n.labelpos==="l"||n.labelpos==="r")&&(n.width-=n.labeloffset),n.labelpos){case"l":n.x-=n.width/2+n.labeloffset;break;case"r":n.x+=n.width/2+n.labeloffset;break}})}function J1(e){e.edges().forEach(t=>{let n=e.edge(t);n.reversed&&n.points.reverse()})}function ek(e){e.nodes().forEach(t=>{if(e.children(t).length){let n=e.node(t),r=e.node(n.borderTop),o=e.node(n.borderBottom),i=e.node(n.borderLeft[n.borderLeft.length-1]),a=e.node(n.borderRight[n.borderRight.length-1]);n.width=Math.abs(a.x-i.x),n.height=Math.abs(o.y-r.y),n.x=i.x+n.width/2,n.y=r.y+n.height/2}}),e.nodes().forEach(t=>{e.node(t).dummy==="border"&&e.removeNode(t)})}function tk(e){e.edges().forEach(t=>{if(t.v===t.w){var n=e.node(t.v);n.selfEdges||(n.selfEdges=[]),n.selfEdges.push({e:t,label:e.edge(t)}),e.removeEdge(t)}})}function nk(e){var t=ze.buildLayerMatrix(e);t.forEach(n=>{var r=0;n.forEach((o,i)=>{var a=e.node(o);a.order=i+r,(a.selfEdges||[]).forEach(s=>{ze.addDummyNode(e,"selfedge",{width:s.label.width,height:s.label.height,rank:a.rank,order:i+ ++r,e:s.e,label:s.label},"_se")}),delete a.selfEdges})})}function rk(e){e.nodes().forEach(t=>{var n=e.node(t);if(n.dummy==="selfedge"){var r=e.node(n.e.v),o=r.x+r.width/2,i=r.y,a=n.x-o,s=r.height/2;e.setEdge(n.e,n.label),e.removeNode(t),n.label.points=[{x:o+2*a/3,y:i-s},{x:o+5*a/6,y:i-s},{x:o+a,y:i},{x:o+5*a/6,y:i+s},{x:o+2*a/3,y:i+s}],n.label.x=n.x,n.label.y=n.y}})}function Hi(e,t){return ze.mapValues(ze.pick(e,t),Number)}function Vi(e){var t={};return e&&Object.entries(e).forEach(([n,r])=>{typeof n=="string"&&(n=n.toLowerCase()),t[n]=r}),t}});var pf=Q((gN,hf)=>{var ok=ge(),ik=Re().Graph;hf.exports={debugOrdering:ak};function ak(e){let t=ok.buildLayerMatrix(e),n=new ik({compound:!0,multigraph:!0}).setGraph({});return e.nodes().forEach(r=>{n.setNode(r,{label:r}),n.setParent(r,"layer"+e.node(r).rank)}),e.edges().forEach(r=>n.setEdge(r.v,r.w,{},r.name)),t.forEach((r,o)=>{let i="layer"+o;n.setNode(i,{rank:"same"}),r.reduce((a,s)=>(n.setEdge(a,s,{style:"invis"}),s))}),n}});var mf=Q((mN,gf)=>{gf.exports="1.1.8"});var xf=Q((yN,yf)=>{yf.exports={graphlib:Re(),layout:ff(),debug:pf(),util:{time:ge().time,notime:ge().notime},version:mf()}});var Bk={};Bh(Bk,{__internals:()=>Vk,apply:()=>Hk,inject:()=>Lk});module.exports=Fh(Bk);var ue=_e(require("react"),1);var ya=`/* this gets exported as style.css and can be used for the default theming */
/* these are the necessary styles for React/Svelte Flow, they get used by base.css and style.css */
.react-flow {
  direction: ltr;

  --xy-edge-stroke-default: #b1b1b7;
  --xy-edge-stroke-width-default: 1;
  --xy-edge-stroke-selected-default: #555;

  --xy-connectionline-stroke-default: #b1b1b7;
  --xy-connectionline-stroke-width-default: 1;

  --xy-attribution-background-color-default: rgba(255, 255, 255, 0.5);

  --xy-minimap-background-color-default: #fff;
  --xy-minimap-mask-background-color-default: rgba(240, 240, 240, 0.6);
  --xy-minimap-mask-stroke-color-default: transparent;
  --xy-minimap-mask-stroke-width-default: 1;
  --xy-minimap-node-background-color-default: #e2e2e2;
  --xy-minimap-node-stroke-color-default: transparent;
  --xy-minimap-node-stroke-width-default: 2;

  --xy-background-color-default: transparent;
  --xy-background-pattern-dots-color-default: #91919a;
  --xy-background-pattern-lines-color-default: #eee;
  --xy-background-pattern-cross-color-default: #e2e2e2;
  background-color: var(--xy-background-color, var(--xy-background-color-default));
  --xy-node-color-default: inherit;
  --xy-node-border-default: 1px solid #1a192b;
  --xy-node-background-color-default: #fff;
  --xy-node-group-background-color-default: rgba(240, 240, 240, 0.25);
  --xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, 0.08);
  --xy-node-boxshadow-selected-default: 0 0 0 0.5px #1a192b;
  --xy-node-border-radius-default: 3px;

  --xy-handle-background-color-default: #1a192b;
  --xy-handle-border-color-default: #fff;

  --xy-selection-background-color-default: rgba(0, 89, 220, 0.08);
  --xy-selection-border-default: 1px dotted rgba(0, 89, 220, 0.8);

  --xy-controls-button-background-color-default: #fefefe;
  --xy-controls-button-background-color-hover-default: #f4f4f4;
  --xy-controls-button-color-default: inherit;
  --xy-controls-button-color-hover-default: inherit;
  --xy-controls-button-border-color-default: #eee;
  --xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, 0.08);

  --xy-edge-label-background-color-default: #ffffff;
  --xy-edge-label-color-default: inherit;
  --xy-resize-background-color-default: #3367d9;
}
.react-flow.dark {
  --xy-edge-stroke-default: #3e3e3e;
  --xy-edge-stroke-width-default: 1;
  --xy-edge-stroke-selected-default: #727272;

  --xy-connectionline-stroke-default: #b1b1b7;
  --xy-connectionline-stroke-width-default: 1;

  --xy-attribution-background-color-default: rgba(150, 150, 150, 0.25);

  --xy-minimap-background-color-default: #141414;
  --xy-minimap-mask-background-color-default: rgba(60, 60, 60, 0.6);
  --xy-minimap-mask-stroke-color-default: transparent;
  --xy-minimap-mask-stroke-width-default: 1;
  --xy-minimap-node-background-color-default: #2b2b2b;
  --xy-minimap-node-stroke-color-default: transparent;
  --xy-minimap-node-stroke-width-default: 2;

  --xy-background-color-default: #141414;
  --xy-background-pattern-dots-color-default: #555;
  --xy-background-pattern-lines-color-default: #333;
  --xy-background-pattern-cross-color-default: #333;
  --xy-node-color-default: #f8f8f8;
  --xy-node-border-default: 1px solid #3c3c3c;
  --xy-node-background-color-default: #1e1e1e;
  --xy-node-group-background-color-default: rgba(240, 240, 240, 0.25);
  --xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, 0.08);
  --xy-node-boxshadow-selected-default: 0 0 0 0.5px #999;

  --xy-handle-background-color-default: #bebebe;
  --xy-handle-border-color-default: #1e1e1e;

  --xy-selection-background-color-default: rgba(200, 200, 220, 0.08);
  --xy-selection-border-default: 1px dotted rgba(200, 200, 220, 0.8);

  --xy-controls-button-background-color-default: #2b2b2b;
  --xy-controls-button-background-color-hover-default: #3e3e3e;
  --xy-controls-button-color-default: #f8f8f8;
  --xy-controls-button-color-hover-default: #fff;
  --xy-controls-button-border-color-default: #5b5b5b;
  --xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, 0.08);

  --xy-edge-label-background-color-default: #141414;
  --xy-edge-label-color-default: #f8f8f8;
}
.react-flow__background {
  background-color: var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));
  pointer-events: none;
  z-index: -1;
}
.react-flow__container {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}
.react-flow__pane {
  z-index: 1;
  touch-action: none;
}
.react-flow__pane.draggable {
    cursor: grab;
  }
.react-flow__pane.dragging {
    cursor: grabbing;
  }
.react-flow__pane.selection {
    cursor: pointer;
  }
.react-flow__viewport {
  transform-origin: 0 0;
  z-index: 2;
  pointer-events: none;
}
.react-flow__renderer {
  z-index: 4;
}
.react-flow__selection {
  z-index: 6;
}
.react-flow__nodesselection-rect:focus,
.react-flow__nodesselection-rect:focus-visible {
  outline: none;
}
.react-flow__edge-path {
  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
  stroke-width: var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));
  fill: none;
}
.react-flow__connection-path {
  stroke: var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));
  stroke-width: var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));
  fill: none;
}
.react-flow .react-flow__edges {
  position: absolute;
}
.react-flow .react-flow__edges svg {
    overflow: visible;
    position: absolute;
    pointer-events: none;
  }
.react-flow__edge {
  pointer-events: visibleStroke;
}
.react-flow__edge.selectable {
    cursor: pointer;
  }
.react-flow__edge.animated path {
    stroke-dasharray: 5;
    animation: dashdraw 0.5s linear infinite;
  }
.react-flow__edge.animated path.react-flow__edge-interaction {
    stroke-dasharray: none;
    animation: none;
  }
.react-flow__edge.inactive {
    pointer-events: none;
  }
.react-flow__edge.selected,
  .react-flow__edge:focus,
  .react-flow__edge:focus-visible {
    outline: none;
  }
.react-flow__edge.selected .react-flow__edge-path,
  .react-flow__edge.selectable:focus .react-flow__edge-path,
  .react-flow__edge.selectable:focus-visible .react-flow__edge-path {
    stroke: var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default));
  }
.react-flow__edge-textwrapper {
    pointer-events: all;
  }
.react-flow__edge .react-flow__edge-text {
    pointer-events: none;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
  }
/* Arrowhead marker styles - use CSS custom properties as default */
.react-flow__arrowhead polyline {
  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
}
.react-flow__arrowhead polyline.arrowclosed {
  fill: var(--xy-edge-stroke, var(--xy-edge-stroke-default));
}
.react-flow__connection {
  pointer-events: none;
}
.react-flow__connection .animated {
    stroke-dasharray: 5;
    animation: dashdraw 0.5s linear infinite;
  }
svg.react-flow__connectionline {
  z-index: 1001;
  overflow: visible;
  position: absolute;
}
.react-flow__nodes {
  pointer-events: none;
  transform-origin: 0 0;
}
.react-flow__node {
  position: absolute;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  pointer-events: all;
  transform-origin: 0 0;
  box-sizing: border-box;
  cursor: default;
}
.react-flow__node.selectable {
    cursor: pointer;
  }
.react-flow__node.draggable {
    cursor: grab;
    pointer-events: all;
  }
.react-flow__node.draggable.dragging {
      cursor: grabbing;
    }
.react-flow__nodesselection {
  z-index: 3;
  transform-origin: left top;
  pointer-events: none;
}
.react-flow__nodesselection-rect {
    position: absolute;
    pointer-events: all;
    cursor: grab;
  }
.react-flow__handle {
  position: absolute;
  pointer-events: none;
  min-width: 5px;
  min-height: 5px;
  width: 6px;
  height: 6px;
  background-color: var(--xy-handle-background-color, var(--xy-handle-background-color-default));
  border: 1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));
  border-radius: 100%;
}
.react-flow__handle.connectingfrom {
    pointer-events: all;
  }
.react-flow__handle.connectionindicator {
    pointer-events: all;
    cursor: crosshair;
  }
.react-flow__handle-bottom {
    top: auto;
    left: 50%;
    bottom: 0;
    transform: translate(-50%, 50%);
  }
.react-flow__handle-top {
    top: 0;
    left: 50%;
    transform: translate(-50%, -50%);
  }
.react-flow__handle-left {
    top: 50%;
    left: 0;
    transform: translate(-50%, -50%);
  }
.react-flow__handle-right {
    top: 50%;
    right: 0;
    transform: translate(50%, -50%);
  }
.react-flow__edgeupdater {
  cursor: move;
  pointer-events: all;
}
.react-flow__pane.selection .react-flow__panel {
  pointer-events: none;
}
.react-flow__panel {
  position: absolute;
  z-index: 5;
  margin: 15px;
}
.react-flow__panel.top {
    top: 0;
  }
.react-flow__panel.bottom {
    bottom: 0;
  }
.react-flow__panel.top.center, .react-flow__panel.bottom.center {
      left: 50%;
      transform: translateX(-15px) translateX(-50%);
    }
.react-flow__panel.left {
    left: 0;
  }
.react-flow__panel.right {
    right: 0;
  }
.react-flow__panel.left.center, .react-flow__panel.right.center {
      top: 50%;
      transform: translateY(-15px) translateY(-50%);
    }
.react-flow__attribution {
  font-size: 10px;
  background: var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));
  padding: 2px 3px;
  margin: 0;
}
.react-flow__attribution a {
    text-decoration: none;
    color: #999;
  }
@keyframes dashdraw {
  from {
    stroke-dashoffset: 10;
  }
}
.react-flow__edgelabel-renderer {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  left: 0;
  top: 0;
}
.react-flow__viewport-portal {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}
.react-flow__minimap {
  background: var(
    --xy-minimap-background-color-props,
    var(--xy-minimap-background-color, var(--xy-minimap-background-color-default))
  );
}
.react-flow__minimap-svg {
    display: block;
  }
.react-flow__minimap-mask {
    fill: var(
      --xy-minimap-mask-background-color-props,
      var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default))
    );
    stroke: var(
      --xy-minimap-mask-stroke-color-props,
      var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default))
    );
    stroke-width: var(
      --xy-minimap-mask-stroke-width-props,
      var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default))
    );
  }
.react-flow__minimap-node {
    fill: var(
      --xy-minimap-node-background-color-props,
      var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default))
    );
    stroke: var(
      --xy-minimap-node-stroke-color-props,
      var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default))
    );
    stroke-width: var(
      --xy-minimap-node-stroke-width-props,
      var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default))
    );
  }
.react-flow__background-pattern.dots {
    fill: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default))
    );
  }
.react-flow__background-pattern.lines {
    stroke: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default))
    );
  }
.react-flow__background-pattern.cross {
    stroke: var(
      --xy-background-pattern-color-props,
      var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default))
    );
  }
.react-flow__controls {
  display: flex;
  flex-direction: column;
  box-shadow: var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default));
}
.react-flow__controls.horizontal {
    flex-direction: row;
  }
.react-flow__controls-button {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 26px;
    width: 26px;
    padding: 4px;
    border: none;
    background: var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));
    border-bottom: 1px solid
      var(
        --xy-controls-button-border-color-props,
        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))
      );
    color: var(
      --xy-controls-button-color-props,
      var(--xy-controls-button-color, var(--xy-controls-button-color-default))
    );
    cursor: pointer;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
  }
.react-flow__controls-button svg {
      width: 100%;
      max-width: 12px;
      max-height: 12px;
      fill: currentColor;
    }
.react-flow__edge.updating .react-flow__edge-path {
      stroke: #777;
    }
.react-flow__edge-text {
    font-size: 10px;
  }
.react-flow__node.selectable:focus,
  .react-flow__node.selectable:focus-visible {
    outline: none;
  }
.react-flow__node-input,
.react-flow__node-default,
.react-flow__node-output,
.react-flow__node-group {
  padding: 10px;
  border-radius: var(--xy-node-border-radius, var(--xy-node-border-radius-default));
  width: 150px;
  font-size: 12px;
  color: var(--xy-node-color, var(--xy-node-color-default));
  text-align: center;
  border: var(--xy-node-border, var(--xy-node-border-default));
  background-color: var(--xy-node-background-color, var(--xy-node-background-color-default));
}
.react-flow__node-input.selectable:hover, .react-flow__node-default.selectable:hover, .react-flow__node-output.selectable:hover, .react-flow__node-group.selectable:hover {
      box-shadow: var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default));
    }
.react-flow__node-input.selectable.selected,
    .react-flow__node-input.selectable:focus,
    .react-flow__node-input.selectable:focus-visible,
    .react-flow__node-default.selectable.selected,
    .react-flow__node-default.selectable:focus,
    .react-flow__node-default.selectable:focus-visible,
    .react-flow__node-output.selectable.selected,
    .react-flow__node-output.selectable:focus,
    .react-flow__node-output.selectable:focus-visible,
    .react-flow__node-group.selectable.selected,
    .react-flow__node-group.selectable:focus,
    .react-flow__node-group.selectable:focus-visible {
      box-shadow: var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default));
    }
.react-flow__node-group {
  background-color: var(--xy-node-group-background-color, var(--xy-node-group-background-color-default));
}
.react-flow__nodesselection-rect,
.react-flow__selection {
  background: var(--xy-selection-background-color, var(--xy-selection-background-color-default));
  border: var(--xy-selection-border, var(--xy-selection-border-default));
}
.react-flow__nodesselection-rect:focus,
  .react-flow__nodesselection-rect:focus-visible,
  .react-flow__selection:focus,
  .react-flow__selection:focus-visible {
    outline: none;
  }
.react-flow__controls-button:hover {
      background: var(
        --xy-controls-button-background-color-hover-props,
        var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default))
      );
      color: var(
        --xy-controls-button-color-hover-props,
        var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default))
      );
    }
.react-flow__controls-button:disabled {
      pointer-events: none;
    }
.react-flow__controls-button:disabled svg {
        fill-opacity: 0.4;
      }
.react-flow__controls-button:last-child {
    border-bottom: none;
  }
.react-flow__controls.horizontal .react-flow__controls-button {
    border-bottom: none;
    border-right: 1px solid
      var(
        --xy-controls-button-border-color-props,
        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))
      );
  }
.react-flow__controls.horizontal .react-flow__controls-button:last-child {
    border-right: none;
  }
.react-flow__resize-control {
  position: absolute;
}
.react-flow__resize-control.left,
.react-flow__resize-control.right {
  cursor: ew-resize;
}
.react-flow__resize-control.top,
.react-flow__resize-control.bottom {
  cursor: ns-resize;
}
.react-flow__resize-control.top.left,
.react-flow__resize-control.bottom.right {
  cursor: nwse-resize;
}
.react-flow__resize-control.bottom.left,
.react-flow__resize-control.top.right {
  cursor: nesw-resize;
}
/* handle styles */
.react-flow__resize-control.handle {
  width: 5px;
  height: 5px;
  border: 1px solid #fff;
  border-radius: 1px;
  background-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));
  translate: -50% -50%;
}
.react-flow__resize-control.handle.left {
  left: 0;
  top: 50%;
}
.react-flow__resize-control.handle.right {
  left: 100%;
  top: 50%;
}
.react-flow__resize-control.handle.top {
  left: 50%;
  top: 0;
}
.react-flow__resize-control.handle.bottom {
  left: 50%;
  top: 100%;
}
.react-flow__resize-control.handle.top.left {
  left: 0;
}
.react-flow__resize-control.handle.bottom.left {
  left: 0;
}
.react-flow__resize-control.handle.top.right {
  left: 100%;
}
.react-flow__resize-control.handle.bottom.right {
  left: 100%;
}
/* line styles */
.react-flow__resize-control.line {
  border-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));
  border-width: 0;
  border-style: solid;
}
.react-flow__resize-control.line.left,
.react-flow__resize-control.line.right {
  width: 1px;
  transform: translate(-50%, 0);
  top: 0;
  height: 100%;
}
.react-flow__resize-control.line.left {
  left: 0;
  border-left-width: 1px;
}
.react-flow__resize-control.line.right {
  left: 100%;
  border-right-width: 1px;
}
.react-flow__resize-control.line.top,
.react-flow__resize-control.line.bottom {
  height: 1px;
  transform: translate(0, -50%);
  left: 0;
  width: 100%;
}
.react-flow__resize-control.line.top {
  top: 0;
  border-top-width: 1px;
}
.react-flow__resize-control.line.bottom {
  border-bottom-width: 1px;
  top: 100%;
}
.react-flow__edge-textbg {
  fill: var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default));
}
.react-flow__edge-text {
  fill: var(--xy-edge-label-color, var(--xy-edge-label-color-default));
}
`;var xa=`/* Ariadne \u2014\u2014 \u5168\u90E8\u6837\u5F0F\u3002\u7C7B\u540D\u7EDF\u4E00 ari- \u524D\u7F00\uFF0C\u989C\u8272\u53EA\u7528\u5BBF\u4E3B\u4E3B\u9898 token\u3002 */

.ari-root {
  --ari-bg: var(--dsw-alias-bg-base, #ffffff);
  --ari-layer: var(--dsw-alias-bg-layer-1, #ffffff);
  --ari-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);
  --ari-card: var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2, #f7f7f8));
  --ari-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  --ari-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));
  --ari-text: var(--dsw-alias-label-primary, #17181a);
  --ari-text-2: var(--dsw-alias-label-secondary, #5b5e66);
  --ari-text-3: var(--dsw-alias-label-tertiary, #8b8f98);
  --ari-text-4: var(--dsw-alias-label-caption, #a3a7b0);
  /* Ariadne \u81EA\u5DF1\u7684\u5F3A\u8C03\u8272\uFF1A\u53EA\u5728\u201C\u9009\u4E2D/AI\u201D\u8FD9\u7C7B\u5730\u65B9\u51FA\u73B0\uFF0C\u5176\u4F59\u4E00\u5F8B\u8D70\u4E3B\u9898 token\u3002 */
  --ari-accent: #d6318f;
  --ari-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));
  --ari-active: var(--dsw-alias-interactive-bg-active, rgba(0, 0, 0, 0.06));
  --ari-selected: var(--dsw-alias-border-selected, rgba(0, 0, 0, 0.2));
  --ari-link: var(--dsw-alias-link, #2563eb);
  --ari-k-route: var(--dsw-alias-brand-primary, #d6318f);
  --ari-k-component: var(--dsw-alias-state-business-primary, #5b6cf0);
  --ari-k-function: var(--dsw-alias-label-secondary, #5b5e66);
  --ari-k-data: var(--dsw-alias-state-success-primary, #1f9d63);
  --ari-k-db: var(--dsw-alias-state-warn-primary, #c98a12);
  --ari-k-env: var(--dsw-alias-label-caption, #a3a7b0);
  --ari-k-entry: var(--dsw-alias-state-error-primary, #d0453b);
  --ari-k-ai: var(--dsw-alias-brand-primary, #d6318f);

  position: relative;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  height: 100%;
  min-height: 100%;
  width: 100%;
  background: var(--ari-bg);
  color: var(--ari-text);
  font-size: var(--dsh-content-font-size, 14px);
  overflow: hidden;
}

.ari-root *,
.ari-root *::before,
.ari-root *::after {
  box-sizing: border-box;
}

/* ------------------------------- \u9876\u680F ------------------------------- */

.ari-topbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
  min-height: 52px;
  padding: calc(6px + var(--dsh-frame-top-clearance, 0px) * 0.35) 18px 6px;
  border-bottom: 0.5px solid var(--ari-border);
}

.ari-brand {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.ari-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  color: var(--ari-accent);
  background: color-mix(in srgb, var(--ari-accent) 10%, transparent);
  flex: 0 0 auto;
}

.ari-title {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.ari-project {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  margin-left: 4px;
}

.ari-project-name {
  font-size: 13px;
  color: var(--ari-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;
}

.ari-project-path {
  font-family: var(--dsh-font-family-mono, ui-monospace, monospace);
  font-size: 11px;
  color: var(--ari-text-4);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 380px;
  direction: rtl;
  text-align: left;
}

.ari-spacer {
  flex: 1 1 auto;
  min-width: 8px;
}

/* \u72B6\u6001\u836F\u4E38 */
.ari-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  border: 0.5px solid var(--ari-border);
  background: var(--ari-layer-2);
  color: var(--ari-text-2);
  font-size: 11.5px;
  white-space: nowrap;
}

.ari-pill[data-tone='busy'] {
  color: var(--ari-accent);
  border-color: color-mix(in srgb, var(--ari-accent) 35%, transparent);
  background: color-mix(in srgb, var(--ari-accent) 7%, transparent);
}

.ari-pill[data-tone='ok'] {
  color: var(--ari-k-data);
  border-color: color-mix(in srgb, var(--ari-k-data) 30%, transparent);
  background: color-mix(in srgb, var(--ari-k-data) 7%, transparent);
}

.ari-pill[data-tone='error'] {
  color: var(--ari-k-entry);
  border-color: color-mix(in srgb, var(--ari-k-entry) 30%, transparent);
  background: color-mix(in srgb, var(--ari-k-entry) 7%, transparent);
}

.ari-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex: 0 0 auto;
}

.ari-dot[data-pulse='1'] {
  animation: ari-pulse 1.1s ease-in-out infinite;
}

@keyframes ari-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1); }
}

/* ------------------------------ \u89C6\u56FE\u6807\u7B7E ------------------------------ */

.ari-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 0 0 auto;
  padding: 6px 14px 0;
  border-bottom: 0.5px solid var(--ari-border);
  overflow-x: auto;
  scrollbar-width: none;
}

.ari-tabs::-webkit-scrollbar {
  display: none;
}

.ari-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 11px;
  border: none;
  border-radius: 8px 8px 0 0;
  background: transparent;
  color: var(--ari-text-3);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}

.ari-tab:hover {
  color: var(--ari-text);
  background: var(--ari-hover);
}

.ari-tab[data-active='1'] {
  color: var(--ari-text);
  font-weight: 600;
}

.ari-tab[data-active='1']::after {
  content: '';
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: -0.5px;
  height: 2px;
  border-radius: 2px;
  background: var(--ari-accent);
}

.ari-tab-badge {
  min-width: 18px;
  height: 16px;
  padding: 0 5px;
  border-radius: 8px;
  background: var(--ari-layer-2);
  color: var(--ari-text-3);
  font-size: 10.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
}

.ari-tab[data-active='1'] .ari-tab-badge {
  color: var(--ari-accent);
  background: color-mix(in srgb, var(--ari-accent) 10%, transparent);
}

/* ------------------------------- \u4E3B\u4F53 ------------------------------- */

.ari-body {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

.ari-main {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.ari-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 16px 18px 28px;
}

.ari-scroll::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.ari-scroll::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));
  border-radius: 999px;
  border: 3px solid transparent;
  background-clip: padding-box;
}

.ari-scroll::-webkit-scrollbar-track {
  background: transparent;
}

/* ------------------------------- \u5361\u7247 ------------------------------- */

.ari-cards {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 12px;
  align-items: start;
}

.ari-card {
  grid-column: span 12;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border: 0.5px solid var(--ari-border);
  border-radius: 12px;
  background: var(--ari-card);
  min-width: 0;
}

.ari-card[data-span='6'] { grid-column: span 6; }
.ari-card[data-span='4'] { grid-column: span 4; }
.ari-card[data-span='8'] { grid-column: span 8; }
.ari-card[data-span='12'] { grid-column: span 12; }
.ari-card[data-flat='1'] { background: transparent; }

@media (max-width: 980px) {
  .ari-card[data-span='6'],
  .ari-card[data-span='4'],
  .ari-card[data-span='8'] { grid-column: span 12; }
}

.ari-card-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.ari-card-title {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.ari-card-sub {
  font-size: 11.5px;
  color: var(--ari-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ari-card-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* \u6307\u6807 */
.ari-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(78px, 1fr));
  gap: 10px 8px;
}

.ari-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ari-metric-num {
  font-size: 20px;
  line-height: 1.1;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}

.ari-metric-label {
  font-size: 11px;
  color: var(--ari-text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ari-metrics[data-compact='1'] .ari-metric-num {
  font-size: 15px;
}

/* \u5806\u6808 chips */
.ari-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ari-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  border: 0.5px solid var(--ari-border);
  background: color-mix(in srgb, var(--ari-text) 3%, transparent);
  color: var(--ari-text-2);
  font-size: 11.5px;
  white-space: nowrap;
}

.ari-chip[data-tone='accent'] {
  color: var(--ari-accent);
  border-color: color-mix(in srgb, var(--ari-accent) 26%, transparent);
  background: color-mix(in srgb, var(--ari-accent) 7%, transparent);
}

.ari-chip[data-tone='ai'] {
  color: #fff;
  background: var(--ari-accent);
  border-color: transparent;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.ari-chip[data-clickable='1'] {
  cursor: pointer;
}

.ari-chip[data-clickable='1']:hover {
  background: var(--ari-hover);
}

/* \u5217\u8868 */
.ari-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0 -6px;
}

.ari-list-row {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 6px;
  border-radius: 7px;
  cursor: pointer;
  min-width: 0;
}

.ari-list-row:hover {
  background: var(--ari-hover);
}

.ari-list-main {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1 1 auto;
}

.ari-list-title {
  font-size: 12.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ari-list-sub {
  font-size: 11px;
  color: var(--ari-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ari-mono {
  font-family: var(--dsh-font-family-mono, ui-monospace, SFMono-Regular, monospace);
  font-size: 11.5px;
}

.ari-num {
  margin-left: auto;
  font-size: 11.5px;
  color: var(--ari-text-3);
  font-variant-numeric: tabular-nums;
  flex: 0 0 auto;
}

/* ------------------------------- \u56FE ------------------------------- */

.ari-graph {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(circle at 20% 0%, color-mix(in srgb, var(--ari-accent) 4%, transparent), transparent 55%),
    var(--ari-bg);
}

.ari-graph-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  padding: 9px 14px;
  border-bottom: 0.5px solid var(--ari-border);
  min-height: 44px;
}

.ari-graph-sub {
  font-size: 11.5px;
  color: var(--ari-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ari-canvas {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
}

.ari-canvas .react-flow__attribution {
  display: none;
}

.ari-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 11px;
  color: var(--ari-text-3);
}

.ari-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ari-legend-swatch {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: currentColor;
}

/* \u8282\u70B9 */
.ari-node {
  position: relative;
  display: flex;
  align-items: stretch;
  width: 208px;
  min-height: 50px;
  border-radius: 10px;
  border: 0.5px solid var(--ari-border-strong);
  /* \u5BBF\u4E3B\u7684 layer-1 \u5728\u6DF1\u8272\u4E3B\u9898\u4E0B\u662F\u5E26 alpha \u7684\u53E0\u8272\uFF0C\u76F4\u63A5\u7528\u4F1A\u8BA9\u8FDE\u7EBF\u4ECE\u8282\u70B9\u91CC\u900F\u51FA\u6765\u3002
     \u5148\u94FA\u4E0D\u900F\u660E\u5E95\u8272\uFF0C\u518D\u628A layer \u53E0\u4E0A\u53BB\uFF1A\u89C2\u611F\u4E0D\u53D8\uFF0C\u4F46\u76D2\u5B50\u771F\u7684\u4E0D\u900F\u660E\u3002 */
  background-color: var(--ari-bg, var(--dsw-alias-bg-base, #fff));
  background-image: linear-gradient(
    var(--ari-layer, var(--dsw-alias-bg-layer-1, transparent)),
    var(--ari-layer, var(--dsw-alias-bg-layer-1, transparent))
  );
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;
}

.ari-node:hover {
  border-color: var(--ari-selected);
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.09);
}

.ari-node[data-selected='1'] {
  border-color: var(--ari-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ari-accent) 22%, transparent);
}

.ari-node[data-dim='1'] {
  opacity: 0.22;
  transition: opacity 0.16s ease;
}

/* \u7126\u70B9\u5185\u7684\u8282\u70B9\uFF1A\u7A0D\u5FAE\u63D0\u4EAE\uFF0C\u548C\u6E10\u9690\u7684\u5176\u4F59\u90E8\u5206\u62C9\u5F00\u5C42\u6B21 */
.ari-node[data-focus='1'] {
  transition: opacity 0.16s ease;
}

/* \u6B63\u4EA4\u5E03\u7EBF\u8FB9\uFF1A\u62D0\u89D2\u81EA\u7136\u8FC7\u6E21\uFF0C\u9690\u85CF React Flow \u9ED8\u8BA4\u7684\u4EA4\u4E92\u70ED\u533A\u8FB9\u6846 */
.react-flow__edge.ariOrtho path {
  transition: opacity 0.16s ease, stroke-width 0.16s ease;
}

.ari-edge-label {
  position: absolute;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--ari-bg);
  color: var(--ari-text-3);
  font-size: 10.5px;
  pointer-events: none;
}

/* \u56DB\u5411\u8FDE\u63A5\u70B9\u53EA\u7528\u6765\u7ED9\u8FB9\u5B9A\u951A\u70B9\uFF1A\u4E0D\u53EF\u89C1\u3001\u4E0D\u53EF\u70B9\u3001\u4E0D\u53EF\u62D6\uFF0C\u4F46\u5FC5\u987B\u5B58\u5728 */
.ari-handle {
  opacity: 0 !important;
  pointer-events: none !important;
  width: 1px !important;
  height: 1px !important;
  min-width: 0 !important;
  min-height: 0 !important;
  border: 0 !important;
  background: transparent !important;
}

.ari-node-bar {
  width: 3px;
  flex: 0 0 auto;
  background: var(--ari-kind, var(--ari-text-3));
}

.ari-node-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
  padding: 7px 9px;
  min-width: 0;
  flex: 1 1 auto;
}

.ari-node-top {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.ari-node-label {
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1.25;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.ari-node-sub {
  font-size: 10.5px;
  color: var(--ari-text-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ari-node-ai {
  flex: 0 0 auto;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fff;
  background: var(--ari-accent);
  border-radius: 4px;
  padding: 1px 4px;
  line-height: 1.2;
}

.ari-node[data-layer='1'] {
  width: 168px;
  min-height: 40px;
  background: transparent;
  border-style: dashed;
  box-shadow: none;
}

.ari-node[data-layer='1'] .ari-node-label {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ari-text-2);
  letter-spacing: 0.04em;
}

.react-flow__edge-path {
  stroke: var(--ari-border-strong);
  stroke-width: 1.2;
}

.react-flow__edge.ari-edge-ai .react-flow__edge-path {
  stroke: var(--ari-accent);
  stroke-dasharray: 5 4;
}

.react-flow__edge.ari-edge-dim .react-flow__edge-path {
  opacity: 0.18;
}

.react-flow__controls {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.react-flow__controls-button {
  background: var(--ari-layer);
  border-bottom: 0.5px solid var(--ari-border);
  fill: var(--ari-text-2);
}

.react-flow__controls-button:hover {
  background: var(--ari-hover);
}

.react-flow__minimap {
  border-radius: 8px;
  overflow: hidden;
  border: 0.5px solid var(--ari-border);
  background: var(--ari-layer);
}

/* ------------------------------- \u8BE6\u60C5\u62BD\u5C49 ------------------------------- */

.ari-detail {
  flex: 0 0 372px;
  width: 372px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  border-left: 0.5px solid var(--ari-border);
  background: var(--ari-layer);
  min-height: 0;
}

@media (max-width: 1100px) {
  .ari-detail {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: min(380px, 88%);
    z-index: 6;
    box-shadow: -12px 0 32px rgba(0, 0, 0, 0.14);
  }
}

.ari-detail-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 12px 10px 14px;
  border-bottom: 0.5px solid var(--ari-border);
}

.ari-detail-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1 1 auto;
}

.ari-detail-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  word-break: break-word;
}

.ari-detail-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: 12px 14px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ari-section-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ari-text-3);
  margin-bottom: 6px;
}

.ari-kv {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 10px;
  font-size: 12px;
}

.ari-kv dt {
  color: var(--ari-text-3);
  white-space: nowrap;
}

.ari-kv dd {
  margin: 0;
  min-width: 0;
  word-break: break-all;
}

.ari-snippet {
  margin: 0;
  padding: 10px 11px;
  border-radius: 9px;
  border: 0.5px solid var(--ari-border);
  background: var(--dsw-alias-markdown-code-block, var(--ari-layer-2));
  color: var(--ari-text-2);
  font-family: var(--dsh-font-family-mono, ui-monospace, monospace);
  font-size: 11px;
  line-height: 1.55;
  overflow: auto;
  max-height: 320px;
  white-space: pre;
  tab-size: 2;
}

/* AI \u6CE8\u89E3 / Markdown \u6E32\u67D3 */
.ari-md {
  font-size: 12.5px;
  line-height: 1.72;
  color: var(--ari-text);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ari-md p {
  margin: 0;
  white-space: pre-wrap;
}

.ari-md h3,
.ari-md h4,
.ari-md h5,
.ari-md h6 {
  margin: 2px 0 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}

.ari-md ul,
.ari-md ol {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ari-md li {
  white-space: pre-wrap;
}

.ari-md strong {
  font-weight: 600;
  color: var(--ari-text);
}

.ari-md em {
  font-style: normal;
  color: var(--ari-text-2);
}

.ari-md code {
  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 0.92em;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--ari-layer-2);
  border: 0.5px solid var(--ari-border);
  white-space: pre-wrap;
  word-break: break-word;
}

.ari-md pre.ari-md-code {
  margin: 0;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--ari-layer-2);
  border: 0.5px solid var(--ari-border);
  overflow: auto;
  max-height: 260px;
}

.ari-md pre.ari-md-code code {
  padding: 0;
  background: none;
  border: 0;
  font-size: 11.5px;
  line-height: 1.6;
}

.ari-md blockquote {
  margin: 0;
  padding: 2px 0 2px 10px;
  border-left: 2px solid var(--ari-accent);
  color: var(--ari-text-2);
}

.ari-md hr {
  width: 100%;
  margin: 2px 0;
  border: 0;
  border-top: 0.5px solid var(--ari-border);
}

.ari-md a {
  color: var(--ari-accent);
  text-decoration: none;
}

.ari-md a:hover {
  text-decoration: underline;
}

.ari-md-compact {
  font-size: 12px;
  gap: 6px;
}

.ari-note-empty {
  font-size: 12px;
  color: var(--ari-text-3);
  padding: 8px 0;
}

/* \u56FE\u4E0B\u65B9\u7684 AI \u89E3\u8BFB\u9762\u677F */
.ari-ai-panel {
  border-top: 0.5px solid var(--ari-border);
  padding: 12px 16px;
  max-height: 240px;
  overflow: auto;
  background: var(--ari-layer);
}

.ari-inline .ari-ai-panel {
  max-height: 150px;
}

/* \u7B49\u5F85\u6A21\u578B\u65F6\u7684\u5360\u4F4D\uFF1A\u6709\u8F6C\u5708\u3001\u6709\u6587\u5B57\uFF0C\u4E0D\u4F1A\u8BA9\u4EBA\u4EE5\u4E3A\u201C\u70B9\u4E86\u6CA1\u53CD\u5E94\u201D */
.ari-note-pending {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
  font-size: 12px;
  color: var(--ari-text-3);
}

.ari-spinner {
  width: 11px;
  height: 11px;
  flex: 0 0 auto;
  border-radius: 50%;
  border: 1.5px solid var(--ari-border-strong);
  border-top-color: var(--ari-accent);
  animation: ari-spin 0.7s linear infinite;
}

@keyframes ari-spin {
  to { transform: rotate(360deg); }
}

.ari-note-text {
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ari-text-2);
  white-space: pre-wrap;
  word-break: break-word;
}

/* ------------------------------- \u63A7\u4EF6 ------------------------------- */

.ari-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: 7px;
  border: 0.5px solid var(--ari-border-strong);
  background: var(--ari-layer);
  color: var(--ari-text);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
}

.ari-btn:hover {
  background: var(--ari-hover);
}

.ari-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.ari-btn[data-variant='primary'] {
  background: var(--ari-accent);
  border-color: transparent;
  color: #fff;
}

.ari-btn[data-variant='primary']:hover {
  background: color-mix(in srgb, var(--ari-accent) 88%, #000);
}

.ari-btn[data-variant='ghost'] {
  border-color: transparent;
  background: transparent;
  color: var(--ari-text-2);
}

.ari-btn[data-variant='ghost']:hover {
  background: var(--ari-hover);
  color: var(--ari-text);
}

.ari-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--ari-text-3);
  cursor: pointer;
  flex: 0 0 auto;
}

.ari-icon-btn:hover {
  background: var(--ari-hover);
  color: var(--ari-text);
}

.ari-seg {
  display: inline-flex;
  padding: 2px;
  gap: 2px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--ari-text) 5%, transparent);
}

.ari-seg-btn {
  height: 24px;
  padding: 0 9px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--ari-text-2);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.ari-seg-btn[data-on='1'] {
  background: var(--ari-layer);
  color: var(--ari-text);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.ari-switch {
  position: relative;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  border: none;
  background: color-mix(in srgb, var(--ari-text) 16%, transparent);
  cursor: pointer;
  flex: 0 0 auto;
  transition: background 0.15s ease;
  padding: 0;
}

.ari-switch[data-on='1'] {
  background: var(--ari-accent);
}

.ari-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.15s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.ari-switch[data-on='1']::after {
  transform: translateX(14px);
}

.ari-input,
.ari-textarea,
.ari-select {
  width: 100%;
  border-radius: 7px;
  border: 0.5px solid var(--ari-border-strong);
  background: var(--ari-layer);
  color: var(--ari-text);
  font: inherit;
  font-size: 12.5px;
  padding: 5px 8px;
  outline: none;
}

.ari-input:focus,
.ari-textarea:focus,
.ari-select:focus {
  border-color: var(--ari-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ari-accent) 14%, transparent);
}

.ari-textarea {
  min-height: 62px;
  resize: vertical;
  line-height: 1.55;
}

.ari-select {
  height: 28px;
  padding: 0 8px;
}

.ari-search {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  border-radius: 7px;
  border: 0.5px solid var(--ari-border);
  background: var(--ari-layer);
  color: var(--ari-text-3);
  min-width: 150px;
  max-width: 240px;
}

.ari-search input {
  border: none;
  outline: none;
  background: transparent;
  color: var(--ari-text);
  font: inherit;
  font-size: 12.5px;
  width: 100%;
  min-width: 0;
}

/* ------------------------------- \u8BBE\u7F6E ------------------------------- */

.ari-settings {
  --ari-bg: var(--dsw-alias-bg-base, #fff);
  --ari-layer: var(--dsw-alias-bg-layer-1, #fff);
  --ari-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);
  --ari-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));
  --ari-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));
  --ari-text: var(--dsw-alias-label-primary, #17181a);
  --ari-text-2: var(--dsw-alias-label-secondary, #5b5e66);
  --ari-text-3: var(--dsw-alias-label-tertiary, #8b8f98);
  --ari-accent: #d6318f;
  --ari-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-width: 720px;
  padding: 4px 2px 32px;
  color: var(--ari-text);
  font-size: var(--dsh-content-font-size, 14px);
}

.ari-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ari-group-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--ari-text-2);
  padding-bottom: 4px;
}

.ari-group-hint {
  font-size: 11.5px;
  color: var(--ari-text-3);
  padding-bottom: 6px;
  line-height: 1.5;
}

.ari-row {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 11px 2px;
  border-bottom: 0.5px solid var(--ari-border);
  min-height: 46px;
}

.ari-row:last-child {
  border-bottom: none;
}

.ari-row[data-stack='1'] {
  align-items: flex-start;
  flex-direction: column;
  gap: 8px;
}

.ari-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 auto;
}

.ari-row-label {
  font-size: 13px;
  color: var(--ari-text);
}

.ari-row-hint {
  font-size: 11.5px;
  color: var(--ari-text-3);
  line-height: 1.5;
}

.ari-row-ctl {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.ari-row-ctl[data-wide='1'] {
  flex: 1 1 auto;
  width: 100%;
}

/* ------------------------------- \u63D0\u793A / \u7A7A\u6001 ------------------------------- */

.ari-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 56px 20px;
  text-align: center;
  color: var(--ari-text-3);
  flex: 1 1 auto;
}

.ari-empty-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--ari-text);
}

.ari-empty-hint {
  font-size: 12.5px;
  max-width: 420px;
  line-height: 1.6;
}

.ari-toast {
  position: absolute;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  padding: 8px 14px;
  border-radius: 999px;
  background: var(--dsw-alias-toast-bg, rgba(20, 20, 22, 0.92));
  color: var(--dsw-alias-toast-label, #fff);
  font-size: 12.5px;
  z-index: 20;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);
  pointer-events: none;
  animation: ari-toast-in 0.16s ease;
}

@keyframes ari-toast-in {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

.ari-error {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 10px 18px 0;
  padding: 8px 11px;
  border-radius: 8px;
  border: 0.5px solid color-mix(in srgb, var(--ari-k-entry) 30%, transparent);
  background: color-mix(in srgb, var(--ari-k-entry) 7%, transparent);
  color: var(--ari-k-entry);
  font-size: 12px;
  line-height: 1.5;
}

.ari-progress {
  width: 120px;
  height: 3px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--ari-text) 8%, transparent);
  overflow: hidden;
}

.ari-progress > i {
  display: block;
  height: 100%;
  background: var(--ari-accent);
  border-radius: 999px;
  transition: width 0.3s ease;
}

/* ------------------------- \u53F3\u4FA7\u680F / \u4F1A\u8BDD\u89C6\u56FE ------------------------- */

.ari-right {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow: auto;
  padding: 12px 13px 20px;
  gap: 16px;
  color: var(--ari-text);
  font-size: 13px;
}

.ari-right::-webkit-scrollbar {
  width: 10px;
}

.ari-right::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));
  border-radius: 999px;
  border: 3px solid transparent;
  background-clip: padding-box;
}

.ari-right-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ari-right-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ari-right-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ari-text-3);
}

.ari-inline {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  color: var(--ari-text);
  background: var(--ari-bg);
}

.ari-inline .ari-tabs {
  padding-left: 8px;
}

.ari-inline-note {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-bottom: 0.5px solid var(--ari-border);
  color: var(--ari-text-3);
  font-size: 11.5px;
}

.ari-link {
  color: var(--ari-link);
  cursor: pointer;
  text-decoration: none;
}

.ari-link:hover {
  text-decoration: underline;
}

.ari-scroll-thin {
  scrollbar-width: thin;
}

/* \u6DF1\u8272\u4E3B\u9898\u4E0B\u628A\u5F3A\u8C03\u8272\u63D0\u4EAE\u4E00\u6863\uFF0C\u907F\u514D\u5728\u6DF1\u5E95\u4E0A\u53D1\u95F7 */
body[data-ds-dark-theme] .ari-root,
body[data-ds-dark-theme] .ari-settings {
  --ari-accent: #ef5aa6;
}

`;var Wh={snapshot:null,activeView:"overview",graphs:{},node:null,nodeLoading:!1,busy:!1,error:null,toast:null,connected:!1,focusNonce:0,aiText:{}};async function Ee(e,t={}){let n=null;for(let r=0;r<2;r++)try{let o=await fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:e,...t})}),i=null;try{i=await o.json()}catch{i=null}if(i&&i.ok)return i.data;let a=i?.error||`HTTP ${o.status}`,s=new Error(`${e}: ${a}`);if(o.status===405||o.status===404||o.status>=500){n=s,await new Promise(l=>setTimeout(l,350));continue}throw s}catch(o){if(n=new Error(`${e}: ${String(o?.message??o)}`),r===0){await new Promise(i=>setTimeout(i,350));continue}throw o}throw n instanceof Error?n:new Error(String(n??"rpc failed"))}var pn=class{state=Wh;listeners=new Set;source=null;booted=!1;toastTimer=0;getSnapshot=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});update(t){this.state={...this.state,...t};for(let n of[...this.listeners])try{n()}catch{}}toast(t){this.update({toast:t}),this.toastTimer&&clearTimeout(this.toastTimer),t&&(this.toastTimer=setTimeout(()=>this.update({toast:null}),2600))}async boot(){if(!this.booted){this.booted=!0;try{let t=await Ee("hello");this.applySnapshot(t),this.connect();let n=t.active?.root||t.suggestedRoot||t.settings?.lastProject;!t.active&&n?await this.activate(n):t.active&&this.loadView(this.viewFor(t)).catch(()=>{})}catch(t){this.booted=!1,this.update({error:String(t?.message??t)})}}}connect(){if(!this.source)try{let t=new EventSource("/ariadne/events");this.source=t,t.addEventListener("open",()=>this.update({connected:!0})),t.addEventListener("error",()=>this.update({connected:!1})),t.addEventListener("hello",n=>{try{this.applySnapshot(JSON.parse(n.data)),this.update({connected:!0})}catch{}}),t.addEventListener("state",n=>{try{this.applySnapshot(JSON.parse(n.data))}catch{}}),t.addEventListener("progress",n=>{try{let r=JSON.parse(n.data);if(this.state.snapshot){let o={...this.state.snapshot,status:r.status};if(this.signatureOf(o)===this.signatureOf(this.state.snapshot))return;this.update({snapshot:o})}}catch{}}),t.addEventListener("focus",n=>{try{let r=JSON.parse(n.data);this.onFocus(r)}catch{}})}catch{}}dispose(){try{this.source?.close()}catch{}this.source=null,this.listeners.clear()}viewFor(t){let n=this.state.activeView;return n&&t.views?.includes(n)?n:t.settings?.defaultView||"overview"}signatureOf(t){return t?JSON.stringify([t.revision,t.active?.root??null,t.overlay?.updatedAt??null,t.status?.phase??null,t.status?.done??null,t.status?.total??null,t.status?.message??null,t.settings?JSON.stringify(t.settings):null]):""}applySnapshot(t){if(this.signatureOf(this.state.snapshot)===this.signatureOf(t))return;let n=this.state.activeView&&t.views?.includes(this.state.activeView)?this.state.activeView:this.viewFor(t),r=this.state.snapshot?.active?.root===t.active?.root;this.update({snapshot:t,activeView:n,graphs:r?this.state.graphs:{}}),t.active&&!this.state.graphs[n]&&this.loadView(n).catch(()=>{})}onFocus(t){t.nonce!==this.state.focusNonce&&(this.update({focusNonce:t.nonce}),t.view&&this.setView(t.view),t.nodeId&&this.findNode(t.nodeId)&&this.selectNode(t.nodeId),t.open&&(this.pendingOpen=!0))}pendingOpen=!1;viewRequests=new Map;findNode(t){for(let n of Object.values(this.state.graphs)){let r=n.nodes.find(o=>o.id===t);if(r)return r}return null}async reload(){this.booted=!1;try{this.source?.close()}catch{}this.source=null,this.update({error:null}),await this.boot();let t=this.state.activeView;this.update({graphs:{}}),await this.loadView(t)}clearError(){this.update({error:null})}async activate(t){try{let n=await Ee("activate",{root:t});this.applySnapshot(n),n.active&&await this.loadView(this.viewFor(n))}catch(n){this.update({error:String(n?.message??n)})}}async loadView(t){let n=this.state.snapshot;if(!n?.active)return;let r=this.state.graphs[t];if(r&&r.revision===n.revision)return;let o=`${t}@${n.revision}`,i=this.viewRequests.get(o);if(i)return i;this.update({busy:!0});let a=(async()=>{try{let s=await Ee("view",{view:t});this.update({graphs:{...this.state.graphs,[t]:s},busy:!1})}catch(s){this.update({busy:!1,error:String(s?.message??s)})}finally{this.viewRequests.delete(o)}})();return this.viewRequests.set(o,a),a}setView(t){this.state.activeView===t&&this.state.graphs[t]||(this.update({activeView:t}),this.loadView(t).catch(()=>{}))}async scan(){this.update({busy:!0,error:null});try{await Ee("scan",{force:!0}),this.toast("\u5DF2\u5F00\u59CB\u5206\u6790")}catch(t){this.update({error:String(t?.message??t)})}finally{this.update({busy:!1})}}async selectNode(t){if(!t){this.update({node:null});return}this.update({nodeLoading:!0});try{let n=await Ee("node",{id:t});this.update({node:n,nodeLoading:!1})}catch(n){this.update({nodeLoading:!1,error:String(n?.message??n)})}}async saveSettings(t){try{let n=await Ee("settings",{patch:t});return this.state.snapshot&&this.update({snapshot:{...this.state.snapshot,settings:n}}),t.defaultView&&this.state.snapshot&&this.update({activeView:String(t.defaultView)}),n}catch(n){return this.update({error:String(n?.message??n)}),null}}async interpret(t){this.update({busy:!0,error:null});try{let n=!t.nodeId,r=await Ee("interpret",{...t,save:n}),o=String(r?.text??"").trim();if(!o)throw new Error("\u6A21\u578B\u8FD4\u56DE\u4E86\u7A7A\u5185\u5BB9\uFF0C\u5DF2\u4FDD\u7559\u539F\u6709\u89E3\u8BFB");let i=t.nodeId?`node:${t.nodeId}`:`view:${t.view}`;return this.update({aiText:{...this.state.aiText,[i]:o},busy:!1}),o}catch(n){return this.update({busy:!1,error:String(n?.message??n)}),null}}async saveNote(t,n){try{let r=await Ee("note",{id:t,text:n});this.update({node:r}),this.toast("\u6CE8\u89E3\u5DF2\u4FDD\u5B58"),this.loadView(this.state.activeView).catch(()=>{})}catch(r){this.update({error:String(r?.message??r)})}}async models(){return Ee("models")}},Wk=new pn;var T=_e(require("react"),1);var Ne=_e(require("react"),1);function Le({size:e=18,active:t=!1}){return Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.2a8.8 8.8 0 1 1-8.6 10.6",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round"}),Ne.createElement("path",{d:"M12 7.1a4.9 4.9 0 1 1-4.75 6.1",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round",opacity:.72}),Ne.createElement("circle",{cx:"12",cy:"12",r:"1.55",fill:"currentColor"}))}var $e=(e,t=16,n)=>Ne.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"},...n},Ne.createElement("path",{d:e,stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})),nt=({size:e=15})=>$e("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",e),ba=({size:e=15})=>$e("M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",e),Ur=({size:e=15})=>$e("M6 6l12 12M18 6L6 18",e),wa=({size:e=14})=>$e("M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3",e),va=({size:e=14})=>$e("M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1",e),ka=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("circle",{cx:"11",cy:"11",r:"6.4",stroke:"currentColor",strokeWidth:1.7}),Ne.createElement("path",{d:"M16 16l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round"})),Nt=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round"}),Ne.createElement("path",{d:"M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z",fill:"currentColor",opacity:.55}));var Yh=({size:e=14})=>$e("M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2",e),Gh=({size:e=14})=>$e("M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1",e),Xh=({size:e=14})=>$e("M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3",e),Zh=({size:e=14})=>$e("M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6",e);var Kh=({size:e=14})=>$e("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",e),gn=({size:e=14})=>$e("M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",e),Ft={overview:Kh,interaction:Gh,logic:Yh,flow:Xh,data:Zh},ut={route:"var(--ari-k-route)",entry:"var(--ari-k-entry)",component:"var(--ari-k-component)",function:"var(--ari-k-function)",handler:"var(--ari-k-function)",event:"var(--ari-k-function)",module:"var(--ari-k-function)",hook:"var(--ari-k-function)",service:"var(--ari-k-function)",state:"var(--ari-k-function)",util:"var(--ari-k-function)",type:"var(--ari-k-env)",test:"var(--ari-k-env)",data:"var(--ari-k-data)",api:"var(--ari-k-data)",endpoint:"var(--ari-k-data)",db:"var(--ari-k-db)",env:"var(--ari-k-env)",storage:"var(--ari-k-env)",layer:"var(--ari-k-env)",placeholder:"var(--ari-k-env)",note:"var(--ari-k-ai)"};var se=_e(require("react"),1);function de(e){let{children:t,onClick:n,variant:r="default",disabled:o,title:i,icon:a}=e;return se.createElement("button",{type:"button",className:"ari-btn","data-variant":r,onClick:n,disabled:o,title:i},a,t)}function He(e){return se.createElement("button",{type:"button",className:"ari-icon-btn",onClick:e.onClick,title:e.title,"aria-label":e.title},e.children)}function Se(e){let{children:t,tone:n,onClick:r,title:o}=e;return se.createElement("span",{className:"ari-chip","data-tone":n,"data-clickable":r?"1":void 0,onClick:r,title:o,role:r?"button":void 0,tabIndex:r?0:void 0,onKeyDown:r?i=>{(i.key==="Enter"||i.key===" ")&&r()}:void 0},t)}function St(e){return se.createElement("section",{className:"ari-card","data-span":e.span??12,"data-flat":e.flat?"1":void 0},(e.title||e.actions)&&se.createElement("header",{className:"ari-card-head"},e.title&&se.createElement("span",{className:"ari-card-title"},e.title),e.sub&&se.createElement("span",{className:"ari-card-sub"},e.sub),e.actions&&se.createElement("div",{className:"ari-card-actions"},e.actions)),e.children)}function me(e){return se.createElement("div",{className:"ari-row","data-stack":e.stack?"1":void 0},se.createElement("div",{className:"ari-row-text"},se.createElement("div",{className:"ari-row-label"},e.label),e.hint&&se.createElement("div",{className:"ari-row-hint"},e.hint)),se.createElement("div",{className:"ari-row-ctl","data-wide":e.stack||e.wide?"1":void 0},e.children))}function ft(e){return se.createElement("div",{className:"ari-seg",role:"group"},e.options.map(t=>se.createElement("button",{key:t.id,type:"button",className:"ari-seg-btn","data-on":e.value===t.id?"1":"0",disabled:e.disabled,onClick:()=>e.onChange(t.id)},t.label)))}function Yn(e){return se.createElement("button",{type:"button",className:"ari-switch","data-on":e.checked?"1":"0",disabled:e.disabled,title:e.title,role:"switch","aria-checked":e.checked,onClick:()=>e.onChange(!e.checked)})}function _a(e){let[t,n]=se.useState(e.value),[r,o]=se.useState(!1);se.useEffect(()=>{r||n(e.value)},[e.value,r]);let i=()=>{let a=t.trim();a!==e.value&&e.onCommit(a)};return se.createElement("input",{className:"ari-input",style:e.mono?{fontFamily:"var(--dsh-font-family-mono, ui-monospace, monospace)",fontSize:11.5}:void 0,value:t,placeholder:e.placeholder,disabled:e.disabled,onChange:a=>n(a.target.value),onFocus:()=>o(!0),onBlur:()=>{o(!1),i()},onKeyDown:a=>{a.key==="Enter"&&a.currentTarget.blur()}})}function Qr(e){let[t,n]=se.useState(String(e.value));return se.useEffect(()=>n(String(e.value)),[e.value]),se.createElement("input",{className:"ari-input",type:"number",style:{width:110},value:t,min:e.min,max:e.max,step:e.step??1,onChange:r=>n(r.target.value),onBlur:()=>{let r=Number(t);Number.isFinite(r)?e.onCommit(r):n(String(e.value))},onKeyDown:r=>{r.key==="Enter"&&r.currentTarget.blur()}})}function Jr(e){return se.createElement("select",{className:"ari-select",style:e.width?{width:e.width}:{width:190},value:e.value,disabled:e.disabled,onChange:t=>e.onChange(t.target.value)},e.options.map(t=>se.createElement("option",{key:t.id,value:t.id},t.label)))}function Ce(e){return se.createElement("div",{className:"ari-empty"},se.createElement("div",{className:"ari-empty-title"},e.title),e.hint&&se.createElement("div",{className:"ari-empty-hint"},e.hint),e.action)}function Ea(e){let t=Math.max(0,Math.min(100,Math.round(e.value*100)));return se.createElement("div",{className:"ari-progress",role:"progressbar","aria-valuenow":t},se.createElement("i",{style:{width:`${t}%`}}))}function Na(e){return e.text?se.createElement("div",{className:"ari-toast"},e.text):null}var j=_e(require("react"),1);var ye=_e(require("react"),1),Uh=/^(#{1,6})\s+(.*)$/,eo=/^[-*+]\s+(.*)$/,to=/^(\d+)[.)]\s+(.*)$/,Qh=/^>\s?(.*)$/,Jh=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,Sa=/^\s*```(\w*)\s*$/;function ep(e){let t=String(e??"").replace(/\r\n?/g,`
`).split(`
`),n=[],r=[],o=()=>{r.length&&(n.push({kind:"p",text:r.join(`
`)}),r=[])};for(let i=0;i<t.length;i++){let a=t[i],s=Sa.exec(a);if(s){o();let d=[];for(i++;i<t.length&&!Sa.test(t[i]);)d.push(t[i++]);n.push({kind:"code",text:d.join(`
`),lang:s[1]||""});continue}if(!a.trim()){o();continue}if(Jh.test(a)){o(),n.push({kind:"hr"});continue}let l=Uh.exec(a);if(l){o(),n.push({kind:"h",level:l[1].length,text:l[2]});continue}let c=Qh.exec(a);if(c){o(),n.push({kind:"quote",text:c[1]});continue}if(eo.test(a)){o();let d=[],f=i;for(;f<t.length&&eo.test(t[f]);)d.push(eo.exec(t[f])[1]),f++;i=f-1,n.push({kind:"ul",items:d});continue}if(to.test(a)){o();let d=[],f=i;for(;f<t.length&&to.test(t[f]);)d.push(to.exec(t[f])[2]),f++;i=f-1,n.push({kind:"ol",items:d});continue}r.push(a)}return o(),n}var Ca=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g;function mn(e,t){let n=[],r=0,o;for(Ca.lastIndex=0;(o=Ca.exec(e))!==null;){o.index>r&&n.push(e.slice(r,o.index));let i=o[0],a=`${t}:${o.index}`;if(i.startsWith("`"))n.push(ye.createElement("code",{key:a},i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(ye.createElement("strong",{key:a},i.slice(2,-2)));else if(i.startsWith("*")||i.startsWith("_"))n.push(ye.createElement("em",{key:a},i.slice(1,-1)));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(i);s?n.push(ye.createElement("a",{key:a,href:s[2],target:"_blank",rel:"noreferrer noopener"},s[1])):n.push(i)}r=o.index+i.length}return r<e.length&&n.push(e.slice(r)),n}function We(e){let t=String(e.text??""),n=ye.useMemo(()=>ep(t),[t]);return t.trim()?ye.createElement("div",{className:`ari-md${e.compact?" ari-md-compact":""}${e.className?` ${e.className}`:""}`},n.map((r,o)=>{let i=`b${o}`;if(r.kind==="h"){let a=`h${Math.min(6,Math.max(3,r.level+1))}`;return ye.createElement(a,{key:i},mn(r.text,i))}return r.kind==="hr"?ye.createElement("hr",{key:i}):r.kind==="code"?ye.createElement("pre",{key:i,className:"ari-md-code"},ye.createElement("code",null,r.text)):r.kind==="quote"?ye.createElement("blockquote",{key:i},mn(r.text,i)):r.kind==="ul"?ye.createElement("ul",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},mn(a,`${i}:${s}`)))):r.kind==="ol"?ye.createElement("ol",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},mn(a,`${i}:${s}`)))):ye.createElement("p",{key:i},mn(r.text,i))})):null}var P=_e(require("react"),1);var ae=_e(require("react"),1);var A=require("react/jsx-runtime"),O=require("react");function pe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,r;n<e.length;n++)(r=pe(e[n]))!==""&&(t+=(t&&" ")+r);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var tp={value:()=>{}};function Ct(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Gn(n)}function Gn(e){this._=e}function np(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",o=n.indexOf(".");if(o>=0&&(r=n.slice(o+1),n=n.slice(0,o)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Gn.prototype=Ct.prototype={constructor:Gn,on:function(e,t){var n=this._,r=np(e+"",n),o,i=-1,a=r.length;if(arguments.length<2){for(;++i<a;)if((o=(e=r[i]).type)&&(o=rp(n[o],e.name)))return o;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<a;)if(o=(e=r[i]).type)n[o]=Ma(n[o],e.name,t);else if(t==null)for(o in n)n[o]=Ma(n[o],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Gn(e)},call:function(e,t){if((o=arguments.length-2)>0)for(var n=new Array(o),r=0,o,i;r<o;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(t,n)}};function rp(e,t){for(var n=0,r=e.length,o;n<r;++n)if((o=e[n]).name===t)return o.value}function Ma(e,t,n){for(var r=0,o=e.length;r<o;++r)if(e[r].name===t){e[r]=tp,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var no="http://www.w3.org/1999/xhtml",Ia={svg:"http://www.w3.org/2000/svg",xhtml:no,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function yn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Ia.hasOwnProperty(t)?{space:Ia[t],local:e}:e}function op(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===no&&t.documentElement.namespaceURI===no?t.createElement(e):t.createElementNS(n,e)}}function ip(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Pa(e){var t=yn(e);return(t.local?ip:op)(t)}function ap(){}function Zn(e){return e==null?ap:function(){return this.querySelector(e)}}function sp(e){typeof e!="function"&&(e=Zn(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=new Array(a),l,c,d=0;d<a;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),s[d]=c);return new Me(r,this._parents)}function lp(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function cp(){return[]}function oo(e){return e==null?cp:function(){return this.querySelectorAll(e)}}function dp(e){return function(){return lp(e.apply(this,arguments))}}function up(e){typeof e=="function"?e=dp(e):e=oo(e);for(var t=this._groups,n=t.length,r=[],o=[],i=0;i<n;++i)for(var a=t[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&(r.push(e.call(l,l.__data__,c,a)),o.push(l));return new Me(r,o)}function io(e){return function(){return this.matches(e)}}function Aa(e){return function(t){return t.matches(e)}}var fp=Array.prototype.find;function hp(e){return function(){return fp.call(this.children,e)}}function pp(){return this.firstElementChild}function gp(e){return this.select(e==null?pp:hp(typeof e=="function"?e:Aa(e)))}var mp=Array.prototype.filter;function yp(){return Array.from(this.children)}function xp(e){return function(){return mp.call(this.children,e)}}function bp(e){return this.selectAll(e==null?yp:xp(typeof e=="function"?e:Aa(e)))}function wp(e){typeof e!="function"&&(e=io(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new Me(r,this._parents)}function Oa(e){return new Array(e.length)}function vp(){return new Me(this._enter||this._groups.map(Oa),this._parents)}function Xn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Xn.prototype={constructor:Xn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function kp(e){return function(){return e}}function _p(e,t,n,r,o,i){for(var a=0,s,l=t.length,c=i.length;a<c;++a)(s=t[a])?(s.__data__=i[a],r[a]=s):n[a]=new Xn(e,i[a]);for(;a<l;++a)(s=t[a])&&(o[a]=s)}function Ep(e,t,n,r,o,i,a){var s,l,c=new Map,d=t.length,f=i.length,u=new Array(d),p;for(s=0;s<d;++s)(l=t[s])&&(u[s]=p=a.call(l,l.__data__,s,t)+"",c.has(p)?o[s]=l:c.set(p,l));for(s=0;s<f;++s)p=a.call(e,i[s],s,i)+"",(l=c.get(p))?(r[s]=l,l.__data__=i[s],c.delete(p)):n[s]=new Xn(e,i[s]);for(s=0;s<d;++s)(l=t[s])&&c.get(u[s])===l&&(o[s]=l)}function Np(e){return e.__data__}function Sp(e,t){if(!arguments.length)return Array.from(this,Np);var n=t?Ep:_p,r=this._parents,o=this._groups;typeof e!="function"&&(e=kp(e));for(var i=o.length,a=new Array(i),s=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],f=o[c],u=f.length,p=Cp(e.call(d,d&&d.__data__,c,r)),g=p.length,y=s[c]=new Array(g),b=a[c]=new Array(g),x=l[c]=new Array(u);n(d,f,y,b,x,p,t);for(var _=0,m=0,h,w;_<g;++_)if(h=y[_]){for(_>=m&&(m=_+1);!(w=b[m])&&++m<g;);h._next=w||null}}return a=new Me(a,r),a._enter=s,a._exit=l,a}function Cp(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Mp(){return new Me(this._exit||this._groups.map(Oa),this._parents)}function Ip(e,t,n){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(o=t(o),o&&(o=o.selection())),n==null?i.remove():n(i),r&&o?r.merge(o).order():o}function Pp(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,o=n.length,i=r.length,a=Math.min(o,i),s=new Array(o),l=0;l<a;++l)for(var c=n[l],d=r[l],f=c.length,u=s[l]=new Array(f),p,g=0;g<f;++g)(p=c[g]||d[g])&&(u[g]=p);for(;l<o;++l)s[l]=n[l];return new Me(s,this._parents)}function Ap(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],o=r.length-1,i=r[o],a;--o>=0;)(a=r[o])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function Op(e){e||(e=Rp);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,r=n.length,o=new Array(r),i=0;i<r;++i){for(var a=n[i],s=a.length,l=o[i]=new Array(s),c,d=0;d<s;++d)(c=a[d])&&(l[d]=c);l.sort(t)}return new Me(o,this._parents).order()}function Rp(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function zp(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Dp(){return Array.from(this)}function Tp(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length;o<i;++o){var a=r[o];if(a)return a}return null}function Lp(){let e=0;for(let t of this)++e;return e}function $p(){return!this.node()}function Hp(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var o=t[n],i=0,a=o.length,s;i<a;++i)(s=o[i])&&e.call(s,s.__data__,i,o);return this}function Vp(e){return function(){this.removeAttribute(e)}}function Bp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Fp(e,t){return function(){this.setAttribute(e,t)}}function jp(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function qp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Wp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Yp(e,t){var n=yn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Bp:Vp:typeof t=="function"?n.local?Wp:qp:n.local?jp:Fp)(n,t))}function Ra(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Gp(e){return function(){this.style.removeProperty(e)}}function Xp(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Zp(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Kp(e,t,n){return arguments.length>1?this.each((t==null?Gp:typeof t=="function"?Zp:Xp)(e,t,n??"")):Mt(this.node(),e)}function Mt(e,t){return e.style.getPropertyValue(t)||Ra(e).getComputedStyle(e,null).getPropertyValue(t)}function Up(e){return function(){delete this[e]}}function Qp(e,t){return function(){this[e]=t}}function Jp(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function eg(e,t){return arguments.length>1?this.each((t==null?Up:typeof t=="function"?Jp:Qp)(e,t)):this.node()[e]}function za(e){return e.trim().split(/^|\s+/)}function ao(e){return e.classList||new Da(e)}function Da(e){this._node=e,this._names=za(e.getAttribute("class")||"")}Da.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Ta(e,t){for(var n=ao(e),r=-1,o=t.length;++r<o;)n.add(t[r])}function La(e,t){for(var n=ao(e),r=-1,o=t.length;++r<o;)n.remove(t[r])}function tg(e){return function(){Ta(this,e)}}function ng(e){return function(){La(this,e)}}function rg(e,t){return function(){(t.apply(this,arguments)?Ta:La)(this,e)}}function og(e,t){var n=za(e+"");if(arguments.length<2){for(var r=ao(this.node()),o=-1,i=n.length;++o<i;)if(!r.contains(n[o]))return!1;return!0}return this.each((typeof t=="function"?rg:t?tg:ng)(n,t))}function ig(){this.textContent=""}function ag(e){return function(){this.textContent=e}}function sg(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function lg(e){return arguments.length?this.each(e==null?ig:(typeof e=="function"?sg:ag)(e)):this.node().textContent}function cg(){this.innerHTML=""}function dg(e){return function(){this.innerHTML=e}}function ug(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function fg(e){return arguments.length?this.each(e==null?cg:(typeof e=="function"?ug:dg)(e)):this.node().innerHTML}function hg(){this.nextSibling&&this.parentNode.appendChild(this)}function pg(){return this.each(hg)}function gg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function mg(){return this.each(gg)}function yg(e){var t=typeof e=="function"?e:Pa(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function xg(){return null}function bg(e,t){var n=typeof e=="function"?e:Pa(e),r=t==null?xg:typeof t=="function"?t:Zn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function wg(){var e=this.parentNode;e&&e.removeChild(this)}function vg(){return this.each(wg)}function kg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function _g(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Eg(e){return this.select(e?_g:kg)}function Ng(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Sg(e){return function(t){e.call(this,t,this.__data__)}}function Cg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function Mg(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,o=t.length,i;n<o;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function Ig(e,t,n){return function(){var r=this.__on,o,i=Sg(t);if(r){for(var a=0,s=r.length;a<s;++a)if((o=r[a]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=n),o.value=t;return}}this.addEventListener(e.type,i,n),o={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(o):this.__on=[o]}}function Pg(e,t,n){var r=Cg(e+""),o,i=r.length,a;if(arguments.length<2){var s=this.node().__on;if(s){for(var l=0,c=s.length,d;l<c;++l)for(o=0,d=s[l];o<i;++o)if((a=r[o]).type===d.type&&a.name===d.name)return d.value}return}for(s=t?Ig:Mg,o=0;o<i;++o)this.each(s(r[o],t,n));return this}function $a(e,t,n){var r=Ra(e),o=r.CustomEvent;typeof o=="function"?o=new o(t,n):(o=r.document.createEvent("Event"),n?(o.initEvent(t,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(t,!1,!1)),e.dispatchEvent(o)}function Ag(e,t){return function(){return $a(this,e,t)}}function Og(e,t){return function(){return $a(this,e,t.apply(this,arguments))}}function Rg(e,t){return this.each((typeof t=="function"?Og:Ag)(e,t))}function*zg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length,a;o<i;++o)(a=r[o])&&(yield a)}var Ha=[null];function Me(e,t){this._groups=e,this._parents=t}function It(){return new Me([[document.documentElement]],Ha)}function Dg(){return this}Me.prototype=It.prototype={constructor:Me,select:sp,selectAll:up,selectChild:gp,selectChildren:bp,filter:wp,data:Sp,enter:vp,exit:Mp,join:Ip,merge:Pp,selection:Dg,order:Ap,sort:Op,call:zp,nodes:Dp,node:Tp,size:Lp,empty:$p,each:Hp,attr:Yp,style:Kp,property:eg,classed:og,text:lg,html:fg,raise:pg,lower:mg,append:yg,insert:bg,remove:vg,clone:Eg,datum:Ng,on:Pg,dispatch:Rg,[Symbol.iterator]:zg};function we(e){return typeof e=="string"?new Me([[document.querySelector(e)]],[document.documentElement]):new Me([[e]],Ha)}var Tg=0;function Lg(){return new ro}function ro(){this._="@"+(++Tg).toString(36)}ro.prototype=Lg.prototype={constructor:ro,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function $g(e){let t;for(;t=e.sourceEvent;)e=t;return e}function ve(e,t){if(e=$g(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var o=t.getBoundingClientRect();return[e.clientX-o.left-t.clientLeft,e.clientY-o.top-t.clientTop]}}return[e.pageX,e.pageY]}var Hg={passive:!1},xn={capture:!0,passive:!1};function so(e){e.stopImmediatePropagation()}function jt(e){e.preventDefault(),e.stopImmediatePropagation()}function co(e){var t=e.document.documentElement,n=we(e).on("dragstart.drag",jt,xn);"onselectstart"in t?n.on("selectstart.drag",jt,xn):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function uo(e,t){var n=e.document.documentElement,r=we(e).on("dragstart.drag",null);t&&(r.on("click.drag",jt,xn),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in n?r.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Kn=e=>()=>e;function lo(e,{sourceEvent:t,subject:n,target:r,identifier:o,active:i,x:a,y:s,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}lo.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Vg(e){return!e.ctrlKey&&!e.button}function Bg(){return this.parentNode}function Fg(e,t){return t??{x:e.x,y:e.y}}function jg(){return navigator.maxTouchPoints||"ontouchstart"in this}function fo(){var e=Vg,t=Bg,n=Fg,r=jg,o={},i=Ct("start","drag","end"),a=0,s,l,c,d,f=0;function u(h){h.on("mousedown.drag",p).filter(r).on("touchstart.drag",b).on("touchmove.drag",x,Hg).on("touchend.drag touchcancel.drag",_).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function p(h,w){if(!(d||!e.call(this,h,w))){var k=m(this,t.call(this,h,w),h,w,"mouse");k&&(we(h.view).on("mousemove.drag",g,xn).on("mouseup.drag",y,xn),co(h.view),so(h),c=!1,s=h.clientX,l=h.clientY,k("start",h))}}function g(h){if(jt(h),!c){var w=h.clientX-s,k=h.clientY-l;c=w*w+k*k>f}o.mouse("drag",h)}function y(h){we(h.view).on("mousemove.drag mouseup.drag",null),uo(h.view,c),jt(h),o.mouse("end",h)}function b(h,w){if(e.call(this,h,w)){var k=h.changedTouches,E=t.call(this,h,w),C=k.length,M,H;for(M=0;M<C;++M)(H=m(this,E,h,w,k[M].identifier,k[M]))&&(so(h),H("start",h,k[M]))}}function x(h){var w=h.changedTouches,k=w.length,E,C;for(E=0;E<k;++E)(C=o[w[E].identifier])&&(jt(h),C("drag",h,w[E]))}function _(h){var w=h.changedTouches,k=w.length,E,C;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),E=0;E<k;++E)(C=o[w[E].identifier])&&(so(h),C("end",h,w[E]))}function m(h,w,k,E,C,M){var H=i.copy(),D=ve(M||k,w),V,$,v;if((v=n.call(h,new lo("beforestart",{sourceEvent:k,target:u,identifier:C,active:a,x:D[0],y:D[1],dx:0,dy:0,dispatch:H}),E))!=null)return V=v.x-D[0]||0,$=v.y-D[1]||0,function N(S,I,R){var z=D,F;switch(S){case"start":o[C]=N,F=a++;break;case"end":delete o[C],--a;case"drag":D=ve(R||I,w),F=a;break}H.call(S,h,new lo(S,{sourceEvent:I,subject:v,target:u,identifier:C,active:F,x:D[0]+V,y:D[1]+$,dx:D[0]-z[0],dy:D[1]-z[1],dispatch:H}),E)}}return u.filter=function(h){return arguments.length?(e=typeof h=="function"?h:Kn(!!h),u):e},u.container=function(h){return arguments.length?(t=typeof h=="function"?h:Kn(h),u):t},u.subject=function(h){return arguments.length?(n=typeof h=="function"?h:Kn(h),u):n},u.touchable=function(h){return arguments.length?(r=typeof h=="function"?h:Kn(!!h),u):r},u.on=function(){var h=i.on.apply(i,arguments);return h===i?u:h},u.clickDistance=function(h){return arguments.length?(f=(h=+h)*h,u):Math.sqrt(f)},u}function Gt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function vn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ht(){}var Rt=.7,Yt=1/Rt,qt="\\s*([+-]?\\d+)\\s*",bn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ye="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",qg=/^#([0-9a-f]{3,8})$/,Wg=new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`),Yg=new RegExp(`^rgb\\(${Ye},${Ye},${Ye}\\)$`),Gg=new RegExp(`^rgba\\(${qt},${qt},${qt},${bn}\\)$`),Xg=new RegExp(`^rgba\\(${Ye},${Ye},${Ye},${bn}\\)$`),Zg=new RegExp(`^hsl\\(${bn},${Ye},${Ye}\\)$`),Kg=new RegExp(`^hsla\\(${bn},${Ye},${Ye},${bn}\\)$`),Va={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Gt(ht,ot,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ba,formatHex:Ba,formatHex8:Ug,formatHsl:Qg,formatRgb:Fa,toString:Fa});function Ba(){return this.rgb().formatHex()}function Ug(){return this.rgb().formatHex8()}function Qg(){return Ua(this).formatHsl()}function Fa(){return this.rgb().formatRgb()}function ot(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=qg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?ja(t):n===3?new xe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Un(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Un(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Wg.exec(e))?new xe(t[1],t[2],t[3],1):(t=Yg.exec(e))?new xe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Gg.exec(e))?Un(t[1],t[2],t[3],t[4]):(t=Xg.exec(e))?Un(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Zg.exec(e))?Ya(t[1],t[2]/100,t[3]/100,1):(t=Kg.exec(e))?Ya(t[1],t[2]/100,t[3]/100,t[4]):Va.hasOwnProperty(e)?ja(Va[e]):e==="transparent"?new xe(NaN,NaN,NaN,0):null}function ja(e){return new xe(e>>16&255,e>>8&255,e&255,1)}function Un(e,t,n,r){return r<=0&&(e=t=n=NaN),new xe(e,t,n,r)}function xo(e){return e instanceof ht||(e=ot(e)),e?(e=e.rgb(),new xe(e.r,e.g,e.b,e.opacity)):new xe}function kn(e,t,n,r){return arguments.length===1?xo(e):new xe(e,t,n,r??1)}function xe(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Gt(xe,kn,vn(ht,{brighter(e){return e=e==null?Yt:Math.pow(Yt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new xe(At(this.r),At(this.g),At(this.b),Jn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:qa,formatHex:qa,formatHex8:Jg,formatRgb:Wa,toString:Wa}));function qa(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}`}function Jg(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}${Pt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Wa(){let e=Jn(this.opacity);return`${e===1?"rgb(":"rgba("}${At(this.r)}, ${At(this.g)}, ${At(this.b)}${e===1?")":`, ${e})`}`}function Jn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function At(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Pt(e){return e=At(e),(e<16?"0":"")+e.toString(16)}function Ya(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ve(e,t,n,r)}function Ua(e){if(e instanceof Ve)return new Ve(e.h,e.s,e.l,e.opacity);if(e instanceof ht||(e=ot(e)),!e)return new Ve;if(e instanceof Ve)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),i=Math.max(t,n,r),a=NaN,s=i-o,l=(i+o)/2;return s?(t===i?a=(n-r)/s+(n<r)*6:n===i?a=(r-t)/s+2:a=(t-n)/s+4,s/=l<.5?i+o:2-i-o,a*=60):s=l>0&&l<1?0:a,new Ve(a,s,l,e.opacity)}function tr(e,t,n,r){return arguments.length===1?Ua(e):new Ve(e,t,n,r??1)}function Ve(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Gt(Ve,tr,vn(ht,{brighter(e){return e=e==null?Yt:Math.pow(Yt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new xe(ho(e>=240?e-240:e+120,o,r),ho(e,o,r),ho(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new Ve(Ga(this.h),Qn(this.s),Qn(this.l),Jn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Jn(this.opacity);return`${e===1?"hsl(":"hsla("}${Ga(this.h)}, ${Qn(this.s)*100}%, ${Qn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ga(e){return e=(e||0)%360,e<0?e+360:e}function Qn(e){return Math.max(0,Math.min(1,e||0))}function ho(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Qa=Math.PI/180,Ja=180/Math.PI,er=18,es=.96422,ts=1,ns=.82521,rs=4/29,Wt=6/29,os=3*Wt*Wt,em=Wt*Wt*Wt;function is(e){if(e instanceof Ge)return new Ge(e.l,e.a,e.b,e.opacity);if(e instanceof rt)return ss(e);e instanceof xe||(e=xo(e));var t=yo(e.r),n=yo(e.g),r=yo(e.b),o=po((.2225045*t+.7168786*n+.0606169*r)/ts),i,a;return t===n&&n===r?i=a=o:(i=po((.4360747*t+.3850649*n+.1430804*r)/es),a=po((.0139322*t+.0971045*n+.7141733*r)/ns)),new Ge(116*o-16,500*(i-o),200*(o-a),e.opacity)}function as(e,t,n,r){return arguments.length===1?is(e):new Ge(e,t,n,r??1)}function Ge(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Gt(Ge,as,vn(ht,{brighter(e){return new Ge(this.l+er*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ge(this.l-er*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=es*go(t),e=ts*go(e),n=ns*go(n),new xe(mo(3.1338561*t-1.6168667*e-.4906146*n),mo(-.9787684*t+1.9161415*e+.033454*n),mo(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function po(e){return e>em?Math.pow(e,1/3):e/os+rs}function go(e){return e>Wt?e*e*e:os*(e-rs)}function mo(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function yo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function tm(e){if(e instanceof rt)return new rt(e.h,e.c,e.l,e.opacity);if(e instanceof Ge||(e=is(e)),e.a===0&&e.b===0)return new rt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Ja;return new rt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function nr(e,t,n,r){return arguments.length===1?tm(e):new rt(e,t,n,r??1)}function rt(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function ss(e){if(isNaN(e.h))return new Ge(e.l,0,0,e.opacity);var t=e.h*Qa;return new Ge(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Gt(rt,nr,vn(ht,{brighter(e){return new rt(this.h,this.c,this.l+er*(e??1),this.opacity)},darker(e){return new rt(this.h,this.c,this.l-er*(e??1),this.opacity)},rgb(){return ss(this).rgb()}}));var ls=-.14861,bo=1.78277,wo=-.29227,rr=-.90649,wn=1.97294,Xa=wn*rr,Za=wn*bo,Ka=bo*wo-rr*ls;function nm(e){if(e instanceof Ot)return new Ot(e.h,e.s,e.l,e.opacity);e instanceof xe||(e=xo(e));var t=e.r/255,n=e.g/255,r=e.b/255,o=(Ka*r+Xa*t-Za*n)/(Ka+Xa-Za),i=r-o,a=(wn*(n-o)-wo*i)/rr,s=Math.sqrt(a*a+i*i)/(wn*o*(1-o)),l=s?Math.atan2(a,i)*Ja-120:NaN;return new Ot(l<0?l+360:l,s,o,e.opacity)}function or(e,t,n,r){return arguments.length===1?nm(e):new Ot(e,t,n,r??1)}function Ot(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Gt(Ot,or,vn(ht,{brighter(e){return e=e==null?Yt:Math.pow(Yt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Qa,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),o=Math.sin(e);return new xe(255*(t+n*(ls*r+bo*o)),255*(t+n*(wo*r+rr*o)),255*(t+n*(wn*r)),this.opacity)}}));function us(e,t,n,r,o){var i=e*e,a=i*e;return((1-3*e+3*i-a)*t+(4-6*i+3*a)*n+(1+3*e+3*i-3*a)*r+a*o)/6}function rm(e){var t=e.length-1;return function(n){var r=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),o=e[r],i=e[r+1],a=r>0?e[r-1]:2*o-i,s=r<t-1?e[r+2]:2*i-o;return us((n-r/t)*t,a,o,i,s)}}function om(e){var t=e.length;return function(n){var r=Math.floor(((n%=1)<0?++n:n)*t),o=e[(r+t-1)%t],i=e[r%t],a=e[(r+1)%t],s=e[(r+2)%t];return us((n-r/t)*t,o,i,a,s)}}var ar=e=>()=>e;function fs(e,t){return function(n){return e+n*t}}function im(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Eo(e,t){var n=t-e;return n?fs(e,n>180||n<-180?n-360*Math.round(n/360):n):ar(isNaN(e)?t:e)}function am(e){return(e=+e)==1?ke:function(t,n){return n-t?im(t,n,e):ar(isNaN(t)?n:t)}}function ke(e,t){var n=t-e;return n?fs(e,n):ar(isNaN(e)?t:e)}var _n=(function e(t){var n=am(t);function r(o,i){var a=n((o=kn(o)).r,(i=kn(i)).r),s=n(o.g,i.g),l=n(o.b,i.b),c=ke(o.opacity,i.opacity);return function(d){return o.r=a(d),o.g=s(d),o.b=l(d),o.opacity=c(d),o+""}}return r.gamma=e,r})(1);function hs(e){return function(t){var n=t.length,r=new Array(n),o=new Array(n),i=new Array(n),a,s;for(a=0;a<n;++a)s=kn(t[a]),r[a]=s.r||0,o[a]=s.g||0,i[a]=s.b||0;return r=e(r),o=e(o),i=e(i),s.opacity=1,function(l){return s.r=r(l),s.g=o(l),s.b=i(l),s+""}}}var o_=hs(rm),i_=hs(om);function sm(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(i){for(o=0;o<n;++o)r[o]=e[o]*(1-i)+t[o]*i;return r}}function lm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function cm(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),i=new Array(n),a;for(a=0;a<r;++a)o[a]=Xt(e[a],t[a]);for(;a<n;++a)i[a]=t[a];return function(s){for(a=0;a<r;++a)i[a]=o[a](s);return i}}function dm(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function um(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Xt(e[o],t[o]):r[o]=t[o];return function(i){for(o in n)r[o]=n[o](i);return r}}var ko=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,vo=new RegExp(ko.source,"g");function fm(e){return function(){return e}}function hm(e){return function(t){return e(t)+""}}function No(e,t){var n=ko.lastIndex=vo.lastIndex=0,r,o,i,a=-1,s=[],l=[];for(e=e+"",t=t+"";(r=ko.exec(e))&&(o=vo.exec(t));)(i=o.index)>n&&(i=t.slice(n,i),s[a]?s[a]+=i:s[++a]=i),(r=r[0])===(o=o[0])?s[a]?s[a]+=o:s[++a]=o:(s[++a]=null,l.push({i:a,x:Be(r,o)})),n=vo.lastIndex;return n<t.length&&(i=t.slice(n),s[a]?s[a]+=i:s[++a]=i),s.length<2?l[0]?hm(l[0].x):fm(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)s[(f=l[d]).i]=f.x(c);return s.join("")})}function Xt(e,t){var n=typeof t,r;return t==null||n==="boolean"?ar(t):(n==="number"?Be:n==="string"?(r=ot(t))?(t=r,_n):No:t instanceof ot?_n:t instanceof Date?dm:lm(t)?sm:Array.isArray(t)?cm:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?um:Be)(e,t)}var cs=180/Math.PI,_o={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ps(e,t,n,r,o,i){var a,s,l;return(a=Math.sqrt(e*e+t*t))&&(e/=a,t/=a),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,l/=s),e*r<t*n&&(e=-e,t=-t,l=-l,a=-a),{translateX:o,translateY:i,rotate:Math.atan2(t,e)*cs,skewX:Math.atan(l)*cs,scaleX:a,scaleY:s}}var ir;function pm(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?_o:ps(t.a,t.b,t.c,t.d,t.e,t.f)}function gm(e){return e==null||(ir||(ir=document.createElementNS("http://www.w3.org/2000/svg","g")),ir.setAttribute("transform",e),!(e=ir.transform.baseVal.consolidate()))?_o:(e=e.matrix,ps(e.a,e.b,e.c,e.d,e.e,e.f))}function gs(e,t,n,r){function o(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,p,g){if(c!==f||d!==u){var y=p.push("translate(",null,t,null,n);g.push({i:y-4,x:Be(c,f)},{i:y-2,x:Be(d,u)})}else(f||u)&&p.push("translate("+f+t+u+n)}function a(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(o(f)+"rotate(",null,r)-2,x:Be(c,d)})):d&&f.push(o(f)+"rotate("+d+r)}function s(c,d,f,u){c!==d?u.push({i:f.push(o(f)+"skewX(",null,r)-2,x:Be(c,d)}):d&&f.push(o(f)+"skewX("+d+r)}function l(c,d,f,u,p,g){if(c!==f||d!==u){var y=p.push(o(p)+"scale(",null,",",null,")");g.push({i:y-4,x:Be(c,f)},{i:y-2,x:Be(d,u)})}else(f!==1||u!==1)&&p.push(o(p)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),a(c.rotate,d.rotate,f,u),s(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(p){for(var g=-1,y=u.length,b;++g<y;)f[(b=u[g]).i]=b.x(p);return f.join("")}}}var ms=gs(pm,"px, ","px)","deg)"),ys=gs(gm,", ",")",")"),mm=1e-12;function ds(e){return((e=Math.exp(e))+1/e)/2}function ym(e){return((e=Math.exp(e))-1/e)/2}function xm(e){return((e=Math.exp(2*e))-1)/(e+1)}var Zt=(function e(t,n,r){function o(i,a){var s=i[0],l=i[1],c=i[2],d=a[0],f=a[1],u=a[2],p=d-s,g=f-l,y=p*p+g*g,b,x;if(y<mm)x=Math.log(u/c)/t,b=function(E){return[s+E*p,l+E*g,c*Math.exp(t*E*x)]};else{var _=Math.sqrt(y),m=(u*u-c*c+r*y)/(2*c*n*_),h=(u*u-c*c-r*y)/(2*u*n*_),w=Math.log(Math.sqrt(m*m+1)-m),k=Math.log(Math.sqrt(h*h+1)-h);x=(k-w)/t,b=function(E){var C=E*x,M=ds(w),H=c/(n*_)*(M*xm(t*C+w)-ym(w));return[s+H*p,l+H*g,c*M/ds(t*C+w)]}}return b.duration=Math.abs(x)*1e3*t/Math.SQRT2,b}return o.rho=function(i){var a=Math.max(.001,+i),s=a*a,l=s*s;return e(a,s,l)},o})(Math.SQRT2,2,4);function xs(e){return function(t,n){var r=e((t=tr(t)).h,(n=tr(n)).h),o=ke(t.s,n.s),i=ke(t.l,n.l),a=ke(t.opacity,n.opacity);return function(s){return t.h=r(s),t.s=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var a_=xs(Eo),s_=xs(ke);function bs(e){return function(t,n){var r=e((t=nr(t)).h,(n=nr(n)).h),o=ke(t.c,n.c),i=ke(t.l,n.l),a=ke(t.opacity,n.opacity);return function(s){return t.h=r(s),t.c=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var l_=bs(Eo),c_=bs(ke);function ws(e){return(function t(n){n=+n;function r(o,i){var a=e((o=or(o)).h,(i=or(i)).h),s=ke(o.s,i.s),l=ke(o.l,i.l),c=ke(o.opacity,i.opacity);return function(d){return o.h=a(d),o.s=s(d),o.l=l(Math.pow(d,n)),o.opacity=c(d),o+""}}return r.gamma=t,r})(1)}var d_=ws(Eo),u_=ws(ke);var Kt=0,Nn=0,En=0,ks=1e3,sr,Sn,lr=0,zt=0,dr=0,Cn=typeof performance=="object"&&performance.now?performance:Date,_s=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ur(){return zt||(_s(bm),zt=Cn.now()+dr)}function bm(){zt=0}function cr(){this._call=this._time=this._next=null}cr.prototype=Co.prototype={constructor:cr,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?ur():+n)+(t==null?0:+t),!this._next&&Sn!==this&&(Sn?Sn._next=this:sr=this,Sn=this),this._call=e,this._time=n,So()},stop:function(){this._call&&(this._call=null,this._time=1/0,So())}};function Co(e,t,n){var r=new cr;return r.restart(e,t,n),r}function wm(){ur(),++Kt;for(var e=sr,t;e;)(t=zt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Kt}function vs(){zt=(lr=Cn.now())+dr,Kt=Nn=0;try{wm()}finally{Kt=0,km(),zt=0}}function vm(){var e=Cn.now(),t=e-lr;t>ks&&(dr-=t,lr=e)}function km(){for(var e,t=sr,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:sr=n);Sn=e,So(r)}function So(e){if(!Kt){Nn&&(Nn=clearTimeout(Nn));var t=e-zt;t>24?(e<1/0&&(Nn=setTimeout(vs,Math.ceil(e-Cn.now()-dr)+1)),En&&(En=clearInterval(En))):(En||(lr=Cn.now(),En=setInterval(vm,ks)),Kt=1,_s(vs))}}function Mo(e,t,n){var r=new cr;return t=t==null?0:+t,r.restart(o=>{r.stop(),e(o+t)},t,n),r}function Ns(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Io=3,p_=(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Io),g_=(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Io),m_=(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Io),_m=Math.PI,y_=_m/2;function fr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Es=4/11,x_=6/11,b_=8/11,w_=3/4,v_=9/11,k_=10/11,__=15/16,E_=21/22,N_=63/64,S_=1/Es/Es;var Po=1.70158,C_=(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Po),M_=(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Po),I_=(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Po),Ut=2*Math.PI,Ao=1,Oo=.3,P_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ut);function o(i){return t*fr(- --i)*Math.sin((r-i)/n)}return o.amplitude=function(i){return e(i,n*Ut)},o.period=function(i){return e(t,i)},o})(Ao,Oo),A_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ut);function o(i){return 1-t*fr(i=+i)*Math.sin((i+r)/n)}return o.amplitude=function(i){return e(i,n*Ut)},o.period=function(i){return e(t,i)},o})(Ao,Oo),O_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ut);function o(i){return((i=i*2-1)<0?t*fr(-i)*Math.sin((r-i)/n):2-t*fr(i)*Math.sin((r+i)/n))/2}return o.amplitude=function(i){return e(i,n*Ut)},o.period=function(i){return e(t,i)},o})(Ao,Oo);var Em=Ct("start","end","cancel","interrupt"),Nm=[],Ms=0,Ss=1,Ro=2,hr=3,Cs=4,zo=5,pr=6;function gr(e,t,n,r,o,i){var a=e.__transition;if(!a)e.__transition={};else if(n in a)return;Sm(e,n,{name:t,index:r,group:o,on:Em,tween:Nm,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Ms})}function Do(e,t){var n=Fe(e,t);if(n.state>Ms)throw new Error("too late; already scheduled");return n}function Xe(e,t){var n=Fe(e,t);if(n.state>hr)throw new Error("too late; already running");return n}function Fe(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Sm(e,t,n){var r=e.__transition,o;r[t]=n,n.timer=Co(i,0,n.time);function i(c){n.state=Ss,n.timer.restart(a,n.delay,n.time),n.delay<=c&&a(c-n.delay)}function a(c){var d,f,u,p;if(n.state!==Ss)return l();for(d in r)if(p=r[d],p.name===n.name){if(p.state===hr)return Mo(a);p.state===Cs?(p.state=pr,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete r[d]):+d<t&&(p.state=pr,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete r[d])}if(Mo(function(){n.state===hr&&(n.state=Cs,n.timer.restart(s,n.delay,n.time),s(c))}),n.state=Ro,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Ro){for(n.state=hr,o=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(o[++f]=p);o.length=f+1}}function s(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=zo,1),f=-1,u=o.length;++f<u;)o[f].call(e,d);n.state===zo&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=pr,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function Mn(e,t){var n=e.__transition,r,o,i=!0,a;if(n){t=t==null?null:t+"";for(a in n){if((r=n[a]).name!==t){i=!1;continue}o=r.state>Ro&&r.state<zo,r.state=pr,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[a]}i&&delete e.__transition}}function Cm(e){return this.each(function(){Mn(this,e)})}function Mm(e,t){var n,r;return function(){var o=Xe(this,e),i=o.tween;if(i!==n){r=n=i;for(var a=0,s=r.length;a<s;++a)if(r[a].name===t){r=r.slice(),r.splice(a,1);break}}o.tween=r}}function Im(e,t,n){var r,o;if(typeof n!="function")throw new Error;return function(){var i=Xe(this,e),a=i.tween;if(a!==r){o=(r=a).slice();for(var s={name:t,value:n},l=0,c=o.length;l<c;++l)if(o[l].name===t){o[l]=s;break}l===c&&o.push(s)}i.tween=o}}function Pm(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=Fe(this.node(),n).tween,o=0,i=r.length,a;o<i;++o)if((a=r[o]).name===e)return a.value;return null}return this.each((t==null?Mm:Im)(n,e,t))}function To(e,t,n){var r=e._id;return e.each(function(){var o=Xe(this,r);(o.value||(o.value={}))[t]=n.apply(this,arguments)}),function(o){return Fe(o,r).value[t]}}function Is(e,t){var n;return(typeof t=="number"?Be:t instanceof ot?_n:(n=ot(t))?(t=n,_n):No)(e,t)}function Am(e){return function(){this.removeAttribute(e)}}function Om(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Rm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttribute(e);return a===o?null:a===r?i:i=t(r=a,n)}}function zm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===o?null:a===r?i:i=t(r=a,n)}}function Dm(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttribute(e):(a=this.getAttribute(e),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Tm(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Lm(e,t){var n=yn(e),r=n==="transform"?ys:Is;return this.attrTween(e,typeof t=="function"?(n.local?Tm:Dm)(n,r,To(this,"attr."+e,t)):t==null?(n.local?Om:Am)(n):(n.local?zm:Rm)(n,r,t))}function $m(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Hm(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Vm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Hm(e,i)),n}return o._value=t,o}function Bm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&$m(e,i)),n}return o._value=t,o}function Fm(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=yn(e);return this.tween(n,(r.local?Vm:Bm)(r,t))}function jm(e,t){return function(){Do(this,e).delay=+t.apply(this,arguments)}}function qm(e,t){return t=+t,function(){Do(this,e).delay=t}}function Wm(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?jm:qm)(t,e)):Fe(this.node(),t).delay}function Ym(e,t){return function(){Xe(this,e).duration=+t.apply(this,arguments)}}function Gm(e,t){return t=+t,function(){Xe(this,e).duration=t}}function Xm(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ym:Gm)(t,e)):Fe(this.node(),t).duration}function Zm(e,t){if(typeof t!="function")throw new Error;return function(){Xe(this,e).ease=t}}function Km(e){var t=this._id;return arguments.length?this.each(Zm(t,e)):Fe(this.node(),t).ease}function Um(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Xe(this,e).ease=n}}function Qm(e){if(typeof e!="function")throw new Error;return this.each(Um(this._id,e))}function Jm(e){typeof e!="function"&&(e=io(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new at(r,this._parents,this._name,this._id)}function ey(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,o=n.length,i=Math.min(r,o),a=new Array(r),s=0;s<i;++s)for(var l=t[s],c=n[s],d=l.length,f=a[s]=new Array(d),u,p=0;p<d;++p)(u=l[p]||c[p])&&(f[p]=u);for(;s<r;++s)a[s]=t[s];return new at(a,this._parents,this._name,this._id)}function ty(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function ny(e,t,n){var r,o,i=ty(t)?Do:Xe;return function(){var a=i(this,e),s=a.on;s!==r&&(o=(r=s).copy()).on(t,n),a.on=o}}function ry(e,t){var n=this._id;return arguments.length<2?Fe(this.node(),n).on.on(e):this.each(ny(n,e,t))}function oy(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function iy(){return this.on("end.remove",oy(this._id))}function ay(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Zn(e));for(var r=this._groups,o=r.length,i=new Array(o),a=0;a<o;++a)for(var s=r[a],l=s.length,c=i[a]=new Array(l),d,f,u=0;u<l;++u)(d=s[u])&&(f=e.call(d,d.__data__,u,s))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,gr(c[u],t,n,u,c,Fe(d,n)));return new at(i,this._parents,t,n)}function sy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=oo(e));for(var r=this._groups,o=r.length,i=[],a=[],s=0;s<o;++s)for(var l=r[s],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),p,g=Fe(d,n),y=0,b=u.length;y<b;++y)(p=u[y])&&gr(p,t,n,y,u,g);i.push(u),a.push(d)}return new at(i,a,t,n)}var ly=It.prototype.constructor;function cy(){return new ly(this._groups,this._parents)}function dy(e,t){var n,r,o;return function(){var i=Mt(this,e),a=(this.style.removeProperty(e),Mt(this,e));return i===a?null:i===n&&a===r?o:o=t(n=i,r=a)}}function Ps(e){return function(){this.style.removeProperty(e)}}function uy(e,t,n){var r,o=n+"",i;return function(){var a=Mt(this,e);return a===o?null:a===r?i:i=t(r=a,n)}}function fy(e,t,n){var r,o,i;return function(){var a=Mt(this,e),s=n(this),l=s+"";return s==null&&(l=s=(this.style.removeProperty(e),Mt(this,e))),a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s))}}function hy(e,t){var n,r,o,i="style."+t,a="end."+i,s;return function(){var l=Xe(this,e),c=l.on,d=l.value[i]==null?s||(s=Ps(t)):void 0;(c!==n||o!==d)&&(r=(n=c).copy()).on(a,o=d),l.on=r}}function py(e,t,n){var r=(e+="")=="transform"?ms:Is;return t==null?this.styleTween(e,dy(e,r)).on("end.style."+e,Ps(e)):typeof t=="function"?this.styleTween(e,fy(e,r,To(this,"style."+e,t))).each(hy(this._id,e)):this.styleTween(e,uy(e,r,t),n).on("end.style."+e,null)}function gy(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function my(e,t,n){var r,o;function i(){var a=t.apply(this,arguments);return a!==o&&(r=(o=a)&&gy(e,a,n)),r}return i._value=t,i}function yy(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,my(e,t,n??""))}function xy(e){return function(){this.textContent=e}}function by(e){return function(){var t=e(this);this.textContent=t??""}}function wy(e){return this.tween("text",typeof e=="function"?by(To(this,"text",e)):xy(e==null?"":e+""))}function vy(e){return function(t){this.textContent=e.call(this,t)}}function ky(e){var t,n;function r(){var o=e.apply(this,arguments);return o!==n&&(t=(n=o)&&vy(o)),t}return r._value=e,r}function _y(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,ky(e))}function Ey(){for(var e=this._name,t=this._id,n=As(),r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)if(l=a[c]){var d=Fe(l,t);gr(l,e,n,c,a,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new at(r,this._parents,e,n)}function Ny(){var e,t,n=this,r=n._id,o=n.size();return new Promise(function(i,a){var s={value:a},l={value:function(){--o===0&&i()}};n.each(function(){var c=Xe(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(l)),c.on=t}),o===0&&i()})}var Sy=0;function at(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Cy(e){return It().transition(e)}function As(){return++Sy}var it=It.prototype;at.prototype=Cy.prototype={constructor:at,select:ay,selectAll:sy,selectChild:it.selectChild,selectChildren:it.selectChildren,filter:Jm,merge:ey,selection:cy,transition:Ey,call:it.call,nodes:it.nodes,node:it.node,size:it.size,empty:it.empty,each:it.each,on:ry,attr:Lm,attrTween:Fm,style:py,styleTween:yy,text:wy,textTween:_y,remove:iy,tween:Pm,delay:Wm,duration:Xm,ease:Km,easeVarying:Qm,end:Ny,[Symbol.iterator]:it[Symbol.iterator]};var My={time:null,delay:0,duration:250,ease:Ns};function Iy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Py(e){var t,n;e instanceof at?(t=e._id,e=e._name):(t=As(),(n=My).time=ur(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&gr(l,e,t,c,a,n||Iy(l,t));return new at(r,this._parents,e,t)}It.prototype.interrupt=Cm;It.prototype.transition=Py;var mr=e=>()=>e;function Ay(e,{sourceEvent:t,target:n,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function st(e,t,n){this.k=e,this.x=t,this.y=n}st.prototype={constructor:st,scale:function(e){return e===1?this:new st(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new st(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Pn=new st(1,0,0);$o.prototype=st.prototype;function $o(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Pn;return e.__zoom}function Lo(e){e.stopImmediatePropagation()}function In(e){e.preventDefault(),e.stopImmediatePropagation()}function Oy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Ry(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Os(){return this.__zoom||Pn}function zy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Dy(){return navigator.maxTouchPoints||"ontouchstart"in this}function Ty(e,t,n){var r=e.invertX(t[0][0])-n[0][0],o=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],a=e.invertY(t[1][1])-n[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function Ho(){var e=Oy,t=Ry,n=Ty,r=zy,o=Dy,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],s=250,l=Zt,c=Ct("start","zoom","end"),d,f,u,p=500,g=150,y=0,b=10;function x(v){v.property("__zoom",Os).on("wheel.zoom",C,{passive:!1}).on("mousedown.zoom",M).on("dblclick.zoom",H).filter(o).on("touchstart.zoom",D).on("touchmove.zoom",V).on("touchend.zoom touchcancel.zoom",$).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}x.transform=function(v,N,S,I){var R=v.selection?v.selection():v;R.property("__zoom",Os),v!==R?w(v,N,S,I):R.interrupt().each(function(){k(this,arguments).event(I).start().zoom(null,typeof N=="function"?N.apply(this,arguments):N).end()})},x.scaleBy=function(v,N,S,I){x.scaleTo(v,function(){var R=this.__zoom.k,z=typeof N=="function"?N.apply(this,arguments):N;return R*z},S,I)},x.scaleTo=function(v,N,S,I){x.transform(v,function(){var R=t.apply(this,arguments),z=this.__zoom,F=S==null?h(R):typeof S=="function"?S.apply(this,arguments):S,B=z.invert(F),q=typeof N=="function"?N.apply(this,arguments):N;return n(m(_(z,q),F,B),R,a)},S,I)},x.translateBy=function(v,N,S,I){x.transform(v,function(){return n(this.__zoom.translate(typeof N=="function"?N.apply(this,arguments):N,typeof S=="function"?S.apply(this,arguments):S),t.apply(this,arguments),a)},null,I)},x.translateTo=function(v,N,S,I,R){x.transform(v,function(){var z=t.apply(this,arguments),F=this.__zoom,B=I==null?h(z):typeof I=="function"?I.apply(this,arguments):I;return n(Pn.translate(B[0],B[1]).scale(F.k).translate(typeof N=="function"?-N.apply(this,arguments):-N,typeof S=="function"?-S.apply(this,arguments):-S),z,a)},I,R)};function _(v,N){return N=Math.max(i[0],Math.min(i[1],N)),N===v.k?v:new st(N,v.x,v.y)}function m(v,N,S){var I=N[0]-S[0]*v.k,R=N[1]-S[1]*v.k;return I===v.x&&R===v.y?v:new st(v.k,I,R)}function h(v){return[(+v[0][0]+ +v[1][0])/2,(+v[0][1]+ +v[1][1])/2]}function w(v,N,S,I){v.on("start.zoom",function(){k(this,arguments).event(I).start()}).on("interrupt.zoom end.zoom",function(){k(this,arguments).event(I).end()}).tween("zoom",function(){var R=this,z=arguments,F=k(R,z).event(I),B=t.apply(R,z),q=S==null?h(B):typeof S=="function"?S.apply(R,z):S,J=Math.max(B[1][0]-B[0][0],B[1][1]-B[0][1]),G=R.__zoom,ee=typeof N=="function"?N.apply(R,z):N,re=l(G.invert(q).concat(J/G.k),ee.invert(q).concat(J/ee.k));return function(U){if(U===1)U=ee;else{var L=re(U),Y=J/L[2];U=new st(Y,q[0]-L[0]*Y,q[1]-L[1]*Y)}F.zoom(null,U)}})}function k(v,N,S){return!S&&v.__zooming||new E(v,N)}function E(v,N){this.that=v,this.args=N,this.active=0,this.sourceEvent=null,this.extent=t.apply(v,N),this.taps=0}E.prototype={event:function(v){return v&&(this.sourceEvent=v),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(v,N){return this.mouse&&v!=="mouse"&&(this.mouse[1]=N.invert(this.mouse[0])),this.touch0&&v!=="touch"&&(this.touch0[1]=N.invert(this.touch0[0])),this.touch1&&v!=="touch"&&(this.touch1[1]=N.invert(this.touch1[0])),this.that.__zoom=N,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(v){var N=we(this.that).datum();c.call(v,this.that,new Ay(v,{sourceEvent:this.sourceEvent,target:x,transform:this.that.__zoom,dispatch:c}),N)}};function C(v,...N){if(!e.apply(this,arguments))return;var S=k(this,N).event(v),I=this.__zoom,R=Math.max(i[0],Math.min(i[1],I.k*Math.pow(2,r.apply(this,arguments)))),z=ve(v);if(S.wheel)(S.mouse[0][0]!==z[0]||S.mouse[0][1]!==z[1])&&(S.mouse[1]=I.invert(S.mouse[0]=z)),clearTimeout(S.wheel);else{if(I.k===R)return;S.mouse=[z,I.invert(z)],Mn(this),S.start()}In(v),S.wheel=setTimeout(F,g),S.zoom("mouse",n(m(_(I,R),S.mouse[0],S.mouse[1]),S.extent,a));function F(){S.wheel=null,S.end()}}function M(v,...N){if(u||!e.apply(this,arguments))return;var S=v.currentTarget,I=k(this,N,!0).event(v),R=we(v.view).on("mousemove.zoom",q,!0).on("mouseup.zoom",J,!0),z=ve(v,S),F=v.clientX,B=v.clientY;co(v.view),Lo(v),I.mouse=[z,this.__zoom.invert(z)],Mn(this),I.start();function q(G){if(In(G),!I.moved){var ee=G.clientX-F,re=G.clientY-B;I.moved=ee*ee+re*re>y}I.event(G).zoom("mouse",n(m(I.that.__zoom,I.mouse[0]=ve(G,S),I.mouse[1]),I.extent,a))}function J(G){R.on("mousemove.zoom mouseup.zoom",null),uo(G.view,I.moved),In(G),I.event(G).end()}}function H(v,...N){if(e.apply(this,arguments)){var S=this.__zoom,I=ve(v.changedTouches?v.changedTouches[0]:v,this),R=S.invert(I),z=S.k*(v.shiftKey?.5:2),F=n(m(_(S,z),I,R),t.apply(this,N),a);In(v),s>0?we(this).transition().duration(s).call(w,F,I,v):we(this).call(x.transform,F,I,v)}}function D(v,...N){if(e.apply(this,arguments)){var S=v.touches,I=S.length,R=k(this,N,v.changedTouches.length===I).event(v),z,F,B,q;for(Lo(v),F=0;F<I;++F)B=S[F],q=ve(B,this),q=[q,this.__zoom.invert(q),B.identifier],R.touch0?!R.touch1&&R.touch0[2]!==q[2]&&(R.touch1=q,R.taps=0):(R.touch0=q,z=!0,R.taps=1+!!d);d&&(d=clearTimeout(d)),z&&(R.taps<2&&(f=q[0],d=setTimeout(function(){d=null},p)),Mn(this),R.start())}}function V(v,...N){if(this.__zooming){var S=k(this,N).event(v),I=v.changedTouches,R=I.length,z,F,B,q;for(In(v),z=0;z<R;++z)F=I[z],B=ve(F,this),S.touch0&&S.touch0[2]===F.identifier?S.touch0[0]=B:S.touch1&&S.touch1[2]===F.identifier&&(S.touch1[0]=B);if(F=S.that.__zoom,S.touch1){var J=S.touch0[0],G=S.touch0[1],ee=S.touch1[0],re=S.touch1[1],U=(U=ee[0]-J[0])*U+(U=ee[1]-J[1])*U,L=(L=re[0]-G[0])*L+(L=re[1]-G[1])*L;F=_(F,Math.sqrt(U/L)),B=[(J[0]+ee[0])/2,(J[1]+ee[1])/2],q=[(G[0]+re[0])/2,(G[1]+re[1])/2]}else if(S.touch0)B=S.touch0[0],q=S.touch0[1];else return;S.zoom("touch",n(m(F,B,q),S.extent,a))}}function $(v,...N){if(this.__zooming){var S=k(this,N).event(v),I=v.changedTouches,R=I.length,z,F;for(Lo(v),u&&clearTimeout(u),u=setTimeout(function(){u=null},p),z=0;z<R;++z)F=I[z],S.touch0&&S.touch0[2]===F.identifier?delete S.touch0:S.touch1&&S.touch1[2]===F.identifier&&delete S.touch1;if(S.touch1&&!S.touch0&&(S.touch0=S.touch1,delete S.touch1),S.touch0)S.touch0[1]=this.__zoom.invert(S.touch0[0]);else if(S.end(),S.taps===2&&(F=ve(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<b)){var B=we(this).on("dblclick.zoom");B&&B.apply(this,arguments)}}}return x.wheelDelta=function(v){return arguments.length?(r=typeof v=="function"?v:mr(+v),x):r},x.filter=function(v){return arguments.length?(e=typeof v=="function"?v:mr(!!v),x):e},x.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:mr(!!v),x):o},x.extent=function(v){return arguments.length?(t=typeof v=="function"?v:mr([[+v[0][0],+v[0][1]],[+v[1][0],+v[1][1]]]),x):t},x.scaleExtent=function(v){return arguments.length?(i[0]=+v[0],i[1]=+v[1],x):[i[0],i[1]]},x.translateExtent=function(v){return arguments.length?(a[0][0]=+v[0][0],a[1][0]=+v[1][0],a[0][1]=+v[0][1],a[1][1]=+v[1][1],x):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},x.constrain=function(v){return arguments.length?(n=v,x):n},x.duration=function(v){return arguments.length?(s=+v,x):s},x.interpolate=function(v){return arguments.length?(l=v,x):l},x.on=function(){var v=c.on.apply(c,arguments);return v===c?x:v},x.clickDistance=function(v){return arguments.length?(y=(v=+v)*v,x):Math.sqrt(y)},x.tapDistance=function(v){return arguments.length?(b=+v,x):b},x}var Ie={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:r}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},tn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],qo=["Enter"," ","Escape"],Wo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},yt;(function(e){e.Strict="strict",e.Loose="loose"})(yt||(yt={}));var lt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(lt||(lt={}));var Dt;(function(e){e.Partial="partial",e.Full="full"})(Dt||(Dt={}));var Yo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ze;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ze||(Ze={}));var Jt;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Jt||(Jt={}));var X;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(X||(X={}));var Rs={[X.Left]:X.Right,[X.Right]:X.Left,[X.Top]:X.Bottom,[X.Bottom]:X.Top},Go=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Ys=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Xo=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var On=(e,t=[0,0])=>{let{width:n,height:r}=Oe(e),o=e.origin??t,i=n*o[0],a=r*o[1];return{x:e.position.x-i,y:e.position.y-a}},Zo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,r=e.reduce((o,i)=>{let a=typeof i=="string",s=!t.nodeLookup&&!a?i:void 0;return t.nodeLookup&&(s=a?t.nodeLookup.get(i):Xo(i)?i:t.nodeLookup.get(i.id)),s?(n=!0,kr(o,br(s,t.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?_r(r):{x:0,y:0,width:0,height:0}},nn=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(t.filter===void 0||t.filter(o))&&(n=kr(n,br(o)),r=!0)}),r?_r(n):{x:0,y:0,width:0,height:0}},wr=(e,t,[n,r,o]=[0,0,1],i=!1,a=!1)=>{let s=(t.x-n)/o,l=(t.y-r)/o,c=t.width/o,d=t.height/o,f=[];for(let u of e.values()){let{measured:p,selectable:g=!0,hidden:y=!1}=u;if(a&&!g||y)continue;let b=p.width??u.width??u.initialWidth??0,x=p.height??u.height??u.initialHeight??0,{x:_,y:m}=u.internals.positionAbsolute,h=Us(s,l,c,d,_,m,b,x),w=b*x,k=i&&h>0;(!u.internals.handleBounds||k||h>=w||u.dragging)&&f.push(u)}return f},Gs=(e,t)=>{let n=new Set;return e.forEach(r=>{n.add(r.id)}),t.filter(r=>n.has(r.source)||n.has(r.target))};function Ly(e,t){let n=new Map,r=t?.nodes?new Set(t.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(t?.includeHiddenNodes){let{width:a,height:s}=Oe(o);i=a>0&&s>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&n.set(o.id,o)}),n}async function Xs({nodes:e,width:t,height:n,panZoom:r,minZoom:o,maxZoom:i},a){if(e.size===0)return!0;let s=Ly(e,a),l=nn(s),c=zn(l,t,n,a?.minZoom??o,a?.maxZoom??i,a?.padding??.1);return await r.setViewport(c,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function Ko({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let a=n.get(e),s=a.parentId?n.get(a.parentId):void 0,{x:l,y:c}=s?s.internals.positionAbsolute:{x:0,y:0},d=a.origin??r,f=a.extent||o;if(a.extent==="parent"&&!a.expandParent)if(!s)i?.("005",Ie.error005());else{let{width:p,height:g}=Oe(s);p&&g&&(f=[[l,c],[l+p,c+g]])}else s&&$t(a.extent)&&(f=[[a.extent[0][0]+l,a.extent[0][1]+c],[a.extent[1][0]+l,a.extent[1][1]+c]]);let u=$t(f)?Tt(t,f,a.measured):t;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",Ie.error015()),{position:{x:u.x-l+(a.measured.width??0)*d[0],y:u.y-c+(a.measured.height??0)*d[1]},positionAbsolute:u}}async function Zs({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:r,onBeforeDelete:o}){let i=new Set(e.map(u=>u.id)),a=[];for(let u of n){if(u.deletable===!1)continue;let p=i.has(u.id),g=!p&&u.parentId&&a.find(y=>y.id===u.parentId);(p||g)&&a.push(u)}let s=new Set(t.map(u=>u.id)),l=r.filter(u=>u.deletable!==!1),d=Gs(a,l);for(let u of l)s.has(u.id)&&!d.find(g=>g.id===u.id)&&d.push(u);if(!o)return{edges:d,nodes:a};let f=await o({nodes:a,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:a}:{edges:[],nodes:[]}:f}var en=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Tt=(e={x:0,y:0},t,n)=>({x:en(e.x,t[0][0],t[1][0]-(n?.width??0)),y:en(e.y,t[0][1],t[1][1]-(n?.height??0))});function Ks(e,t,n){let{width:r,height:o}=Oe(n),{x:i,y:a}=n.internals.positionAbsolute;return Tt(e,[[i,a],[i+r,a+o]],t)}var zs=(e,t,n)=>e<t?en(Math.abs(e-t),1,t)/t:e>n?-en(Math.abs(e-n),1,t)/t:0,vr=(e,t,n=15,r=40)=>{let o=zs(e.x,r,t.width-r)*n,i=zs(e.y,r,t.height-r)*n;return[o,i]},kr=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),jo=({x:e,y:t,width:n,height:r})=>({x:e,y:t,x2:e+n,y2:t+r}),_r=({x:e,y:t,x2:n,y2:r})=>({x:e,y:t,width:n-e,height:r-t}),rn=(e,t=[0,0])=>{let{x:n,y:r}=Xo(e)?e.internals.positionAbsolute:On(e,t);return{x:n,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},br=(e,t=[0,0])=>{let{x:n,y:r}=Xo(e)?e.internals.positionAbsolute:On(e,t);return{x:n,y:r,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},Uo=(e,t)=>_r(kr(jo(e),jo(t))),Us=(e,t,n,r,o,i,a,s)=>{let l=Math.max(0,Math.min(e+n,o+a)-Math.max(e,o)),c=Math.max(0,Math.min(t+r,i+s)-Math.max(t,i));return Math.ceil(l*c)},Rn=(e,t)=>Us(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Qo=e=>Pe(e.width)&&Pe(e.height)&&Pe(e.x)&&Pe(e.y),Pe=e=>!isNaN(e)&&isFinite(e),Jo=(e,t)=>(n,r)=>{},on=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),an=({x:e,y:t},[n,r,o],i=!1,a=[1,1])=>{let s={x:(e-n)/o,y:(t-r)/o};return i?on(s,a):s},Lt=({x:e,y:t},[n,r,o])=>({x:e*o+n,y:t*o+r});function Qt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function $y(e,t,n){if(typeof e=="string"||typeof e=="number"){let r=Qt(e,n),o=Qt(e,t);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=Qt(e.top??e.y??0,n),o=Qt(e.bottom??e.y??0,n),i=Qt(e.left??e.x??0,t),a=Qt(e.right??e.x??0,t);return{top:r,right:a,bottom:o,left:i,x:i+a,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Hy(e,t,n,r,o,i){let{x:a,y:s}=Lt(e,[t,n,r]),{x:l,y:c}=Lt({x:e.x+e.width,y:e.y+e.height},[t,n,r]),d=o-l,f=i-c;return{left:Math.floor(a),top:Math.floor(s),right:Math.floor(d),bottom:Math.floor(f)}}var zn=(e,t,n,r,o,i)=>{let a=$y(i,t,n),s=(t-a.x)/e.width,l=(n-a.y)/e.height,c=Math.min(s,l),d=en(c,r,o),f=e.x+e.width/2,u=e.y+e.height/2,p=t/2-f*d,g=n/2-u*d,y=Hy(e,p,g,d,t,n),b={left:Math.min(y.left-a.left,0),top:Math.min(y.top-a.top,0),right:Math.min(y.right-a.right,0),bottom:Math.min(y.bottom-a.bottom,0)};return{x:p-b.left+b.right,y:g-b.top+b.bottom,zoom:d}},sn=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function $t(e){return e!=null&&e!=="parent"}function Oe(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function ei(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function ti(e,t={width:0,height:0},n,r,o){let i={...e},a=r.get(n);if(a){let s=a.origin||o;i.x+=a.internals.positionAbsolute.x-(t.width??0)*s[0],i.y+=a.internals.positionAbsolute.y-(t.height??0)*s[1]}return i}function ni(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function Qs(){let e,t;return{promise:new Promise((r,o)=>{e=r,t=o}),resolve:e,reject:t}}function Js(e){return{...Wo,...e||{}}}function ri(e){return e===null?null:e?"valid":"invalid"}function An(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:r,containerBounds:o}){let{x:i,y:a}=Ae(e),s=an({x:i-(o?.left??0),y:a-(o?.top??0)},r),{x:l,y:c}=n?on(s,t):s;return{xSnapped:l,ySnapped:c,...s}}var Er=e=>({width:e.offsetWidth,height:e.offsetHeight}),oi=e=>e?.getRootNode?.()||window?.document,Vy=["INPUT","SELECT","TEXTAREA"];function ii(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:Vy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var ai=e=>"clientX"in e,Ae=(e,t)=>{let n=ai(e),r=n?e.clientX:e.touches?.[0].clientX,o=n?e.clientY:e.touches?.[0].clientY;return{x:r-(t?.left??0),y:o-(t?.top??0)}},Ds=(e,t,n,r,o)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let s=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:o,position:a.getAttribute("data-handlepos"),x:(s.left-n.left)/r,y:(s.top-n.top)/r,...Er(a)}})};function Nr({sourceX:e,sourceY:t,targetX:n,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:a,targetControlY:s}){let l=e*.125+o*.375+a*.375+n*.125,c=t*.125+i*.375+s*.375+r*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function yr(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Ts({pos:e,x1:t,y1:n,x2:r,y2:o,c:i}){switch(e){case X.Left:return[t-yr(t-r,i),n];case X.Right:return[t+yr(r-t,i),n];case X.Top:return[t,n-yr(n-o,i)];case X.Bottom:return[t,n+yr(o-n,i)]}}function Sr({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,curvature:a=.25}){let[s,l]=Ts({pos:n,x1:e,y1:t,x2:r,y2:o,c:a}),[c,d]=Ts({pos:i,x1:r,y1:o,x2:e,y2:t,c:a}),[f,u,p,g]=Nr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${s},${l} ${c},${d} ${r},${o}`,f,u,p,g]}function si({sourceX:e,sourceY:t,targetX:n,targetY:r}){let o=Math.abs(n-e)/2,i=n<e?n+o:n-o,a=Math.abs(r-t)/2,s=r<t?r+a:r-a;return[i,s,o,a]}function el({sourceNode:e,targetNode:t,selected:n=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let a=o&&n?r+1e3:r,s=Math.max(e.parentId||o&&e.selected?e.internals.z:0,t.parentId||o&&t.selected?t.internals.z:0);return a+s}function tl({sourceNode:e,targetNode:t,width:n,height:r,transform:o}){let i=kr(br(e),br(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-o[0]/o[2],y:-o[1]/o[2],width:n/o[2],height:r/o[2]};return Rn(a,_r(i))>0}var By=({source:e,sourceHandle:t,target:n,targetHandle:r})=>`xy-edge__${e}${t||""}-${n}${r||""}`,Fy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),nl=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ie.error006()),t;let r=n.getEdgeId||By,o;return Go(e)?o={...e}:o={...e,id:r(e)},Fy(o,t)?t:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,t.concat(o))};function Cr({sourceX:e,sourceY:t,targetX:n,targetY:r}){let[o,i,a,s]=si({sourceX:e,sourceY:t,targetX:n,targetY:r});return[`M ${e},${t}L ${n},${r}`,o,i,a,s]}var Ls={[X.Left]:{x:-1,y:0},[X.Right]:{x:1,y:0},[X.Top]:{x:0,y:-1},[X.Bottom]:{x:0,y:1}},jy=({source:e,sourcePosition:t=X.Bottom,target:n})=>t===X.Left||t===X.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},$s=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),qy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Wy({source:e,sourcePosition:t=X.Bottom,target:n,targetPosition:r=X.Top,center:o,offset:i,stepPosition:a}){let s=Ls[t],l=Ls[r],c={x:e.x+s.x*i,y:e.y+s.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=jy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",p=f[u],g=[],y,b,x={x:0,y:0},_={x:0,y:0},[,,m,h]=si({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(s[u]*l[u]===-1){u==="x"?(y=o.x??c.x+(d.x-c.x)*a,b=o.y??(c.y+d.y)/2):(y=o.x??(c.x+d.x)/2,b=o.y??c.y+(d.y-c.y)*a);let C=[{x:y,y:c.y},{x:y,y:d.y}],M=[{x:c.x,y:b},{x:d.x,y:b}];s[u]===p?g=u==="x"?C:M:g=u==="x"?M:C}else{let C=[{x:c.x,y:d.y}],M=[{x:d.x,y:c.y}];if(u==="x"?g=s.x===p?M:C:g=s.y===p?C:M,t===r){let v=Math.abs(e[u]-n[u]);if(v<=i){let N=Math.min(i-1,i-v);s[u]===p?x[u]=(c[u]>e[u]?-1:1)*N:_[u]=(d[u]>n[u]?-1:1)*N}}if(t!==r){let v=u==="x"?"y":"x",N=s[u]===l[v],S=c[v]>d[v],I=c[v]<d[v];(s[u]===1&&(!N&&S||N&&I)||s[u]!==1&&(!N&&I||N&&S))&&(g=u==="x"?C:M)}let H={x:c.x+x.x,y:c.y+x.y},D={x:d.x+_.x,y:d.y+_.y},V=Math.max(Math.abs(H.x-g[0].x),Math.abs(D.x-g[0].x)),$=Math.max(Math.abs(H.y-g[0].y),Math.abs(D.y-g[0].y));V>=$?(y=(H.x+D.x)/2,b=g[0].y):(y=g[0].x,b=(H.y+D.y)/2)}let w={x:c.x+x.x,y:c.y+x.y},k={x:d.x+_.x,y:d.y+_.y},E=[];for(let C of[e,w,...g,k,n]){let[M,H]=E.slice(-2);H&&qy(M,H,C)&&E.pop(),E.push(C)}return[E,y,b,m,h]}function Yy(e,t,n,r){let o=Math.min($s(e,t)/2,$s(t,n)/2,r),{x:i,y:a}=t;if(e.x===i&&i===n.x||e.y===a&&a===n.y)return`L${i} ${a}`;if(e.y===a){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+o*c},${a}Q ${i},${a} ${i},${a+o*d}`}let s=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${a+o*l}Q ${i},${a} ${i+o*s},${a}`}function Dn({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,borderRadius:a=5,centerX:s,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,p,g,y]=Wy({source:{x:e,y:t},sourcePosition:n,target:{x:r,y:o},targetPosition:i,center:{x:s,y:l},offset:c,stepPosition:d}),b=`M${f[0].x} ${f[0].y}`;for(let x=1;x<f.length-1;x++)b+=Yy(f[x-1],f[x],f[x+1],a);return b+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[b,u,p,g,y]}function Hs(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function rl(e){let{sourceNode:t,targetNode:n}=e;if(!Hs(t)||!Hs(n))return null;let r=t.internals.handleBounds||Vs(t.handles),o=n.internals.handleBounds||Vs(n.handles),i=Bs(r?.source??[],e.sourceHandle),a=Bs(e.connectionMode===yt.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",Ie.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let s=i?.position||X.Bottom,l=a?.position||X.Top,c=xt(t,i,s),d=xt(n,a,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:s,targetPosition:l}}function Vs(e){if(!e)return null;let t=[],n=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?t.push(r):r.type==="target"&&n.push(r);return{source:t,target:n}}function xt(e,t,n=X.Left,r=!1){let o=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:a,height:s}=t??Oe(e);if(r)return{x:o+a/2,y:i+s/2};switch(t?.position??n){case X.Top:return{x:o+a/2,y:i};case X.Right:return{x:o+a,y:i+s/2};case X.Bottom:return{x:o+a/2,y:i+s};case X.Left:return{x:o,y:i+s/2}}}function Bs(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Mr(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function ol(e,{id:t,defaultColor:n,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((a,s)=>([s.markerStart||r,s.markerEnd||o].forEach(l=>{if(l&&typeof l=="object"){let c=Mr(l,t);i.has(c)||(a.push({id:c,color:l.color||n,...l}),i.add(c))}}),a),[]).sort((a,s)=>a.id.localeCompare(s.id))}var il=1e3,Gy=10,li={nodeOrigin:[0,0],nodeExtent:tn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Xy={...li,checkEquality:!0};function ci(e,t){let n={...e};for(let r in t)t[r]!==void 0&&(n[r]=t[r]);return n}function al(e,t,n){let r=ci(li,n);for(let o of e.values())if(o.parentId)ui(o,e,t,r);else{let i=On(o,r.nodeOrigin),a=$t(o.extent)?o.extent:r.nodeExtent,s=Tt(i,a,Oe(o));o.internals.positionAbsolute=s}}function Zy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?n.push(i):o.type==="target"&&r.push(i)}return{source:n,target:r}}function di(e){return e==="manual"}function Ir(e,t,n,r={}){let o=ci(Xy,r),i={i:0},a=new Map(t),s=o?.elevateNodesOnSelect&&!di(o.zIndexMode)?il:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=a.get(d.id);if(o.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=On(d,o.nodeOrigin),p=$t(d.extent)?d.extent:o.nodeExtent,g=Tt(u,p,Oe(d));f={...o.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:g,handleBounds:Zy(d,f),z:sl(d,s,o.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&ui(f,t,n,r,i),c||=d.selected??!1}return{nodesInitialized:l,hasSelectedNodes:c}}function Ky(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function ui(e,t,n,r,o){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:s,zIndexMode:l}=ci(li,r),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Ky(e,n),o&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++o.i,d.internals.z=d.internals.z+o.i*Gy),o&&d.internals.rootParentIndex!==void 0&&(o.i=d.internals.rootParentIndex);let f=i&&!di(l)?il:0,{x:u,y:p,z:g}=Uy(e,d,a,s,f,l),{positionAbsolute:y}=e.internals,b=u!==y.x||p!==y.y;(b||g!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:b?{x:u,y:p}:y,z:g}})}function sl(e,t,n){let r=Pe(e.zIndex)?e.zIndex:0;return di(n)?r:r+(e.selected?t:0)}function Uy(e,t,n,r,o,i){let{x:a,y:s}=t.internals.positionAbsolute,l=Oe(e),c=On(e,n),d=$t(e.extent)?Tt(c,e.extent,l):c,f=Tt({x:a+d.x,y:s+d.y},r,l);e.extent==="parent"&&(f=Ks(f,l,t));let u=sl(e,o,i),p=t.internals.z??0;return{x:f.x,y:f.y,z:p>=u?p+1:u}}function Pr(e,t,n,r=[0,0]){let o=[],i=new Map;for(let a of e){let s=t.get(a.parentId);if(!s)continue;let l=i.get(a.parentId)?.expandedRect??rn(s),c=Uo(l,a.rect);i.set(a.parentId,{expandedRect:c,parent:s})}return i.size>0&&i.forEach(({expandedRect:a,parent:s},l)=>{let c=s.internals.positionAbsolute,d=Oe(s),f=s.origin??r,u=a.x<c.x?Math.round(Math.abs(c.x-a.x)):0,p=a.y<c.y?Math.round(Math.abs(c.y-a.y)):0,g=Math.max(d.width,Math.round(a.width)),y=Math.max(d.height,Math.round(a.height)),b=(g-d.width)*f[0],x=(y-d.height)*f[1];(u>0||p>0||b||x)&&(o.push({id:l,type:"position",position:{x:s.position.x-u+b,y:s.position.y-p+x}}),n.get(l)?.forEach(_=>{e.some(m=>m.id===_.id)||o.push({id:_.id,type:"position",position:{x:_.position.x+u,y:_.position.y+p}})})),(d.width<a.width||d.height<a.height||u||p)&&o.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:g+(u?f[0]*u-b:0),height:y+(p?f[1]*p-x:0)}})}),o}function ll(e,t,n,r,o,i,a){let s=r?.querySelector(".xyflow__viewport"),l=!1;if(!s)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(s),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let p of e.values()){let g=t.get(p.id);if(!g)continue;if(g.hidden){t.set(g.id,{...g,internals:{...g.internals,handleBounds:void 0}}),l=!0;continue}let y=Er(p.nodeElement),b=g.measured.width!==y.width||g.measured.height!==y.height;if(!!(y.width&&y.height&&(b||!g.internals.handleBounds||p.force))){let _=p.nodeElement.getBoundingClientRect(),m=$t(g.extent)?g.extent:i,{positionAbsolute:h}=g.internals;if(g.parentId&&g.extent==="parent"){let k=t.get(g.parentId);k&&(h=Ks(h,y,k))}else m&&(h=Tt(h,m,y));let w={...g,measured:y,internals:{...g.internals,positionAbsolute:h,handleBounds:{source:Ds("source",p.nodeElement,_,f,g.id),target:Ds("target",p.nodeElement,_,f,g.id)}}};t.set(g.id,w),g.parentId&&ui(w,t,n,{nodeOrigin:o,zIndexMode:a}),l=!0,b&&(c.push({id:g.id,type:"dimensions",dimensions:y}),g.expandParent&&g.parentId&&u.push({id:g.id,parentId:g.parentId,rect:rn(w,o)}))}}if(u.length>0){let p=Pr(u,t,n,o);c.push(...p)}return{changes:c,updatedInternals:l}}async function cl({delta:e,panZoom:t,transform:n,translateExtent:r,width:o,height:i}){if(!t||!e.x&&!e.y)return!1;let a=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[o,i]],r);return!!a&&(a.x!==n[0]||a.y!==n[1]||a.k!==n[2])}function Fs(e,t,n,r,o,i){let a=o,s=r.get(a)||new Map;r.set(a,s.set(n,t)),a=`${o}-${e}`;let l=r.get(a)||new Map;if(r.set(a,l.set(n,t)),i){a=`${o}-${e}-${i}`;let c=r.get(a)||new Map;r.set(a,c.set(n,t))}}function fi(e,t,n){e.clear(),t.clear();for(let r of n){let{source:o,target:i,sourceHandle:a=null,targetHandle:s=null}=r,l={edgeId:r.id,source:o,target:i,sourceHandle:a,targetHandle:s},c=`${o}-${a}--${i}-${s}`,d=`${i}-${s}--${o}-${a}`;Fs("source",l,d,e,o,a),Fs("target",l,c,e,i,s),t.set(r.id,r)}}function dl(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:dl(n,t):!1}function js(e,t,n){let r=e;do{if(r?.matches?.(t))return!0;if(r===n)return!1;r=r?.parentElement}while(r);return!1}function Qy(e,t,n,r,o){let i=new Map;for(let[a,s]of e)if((o?s.id===r:s.selected||s.id===r)&&(o||!s.parentId||!dl(s,e))&&(s.draggable||t&&typeof s.draggable>"u")){let c=e.get(a);c&&i.set(a,{id:a,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Vo({nodeId:e,dragItems:t,nodeLookup:n,dragging:r=!0}){let o=[];for(let[a,s]of t){let l=n.get(a)?.internals.userNode;l&&o.push({...l,position:s.position,dragging:r})}if(!e)return[o[0],o];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:r}:o[0],o]}function Jy({dragItems:e,snapGrid:t,x:n,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:n-o.distance.x,y:r-o.distance.y},a=on(i,t);return{x:a.x-i.x,y:a.y-i.y}}function ul({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:r,onDragStop:o}){let i={x:null,y:null},a=0,s=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,p=!1,g=!1,y=null;function b({noDragClassName:_,handleSelector:m,domNode:h,isSelectable:w,nodeId:k,nodeClickDistance:E=0}){u=we(h);function C({x:V,y:$}){let{nodeLookup:v,nodeExtent:N,snapGrid:S,snapToGrid:I,nodeOrigin:R,onNodeDrag:z,onSelectionDrag:F,onError:B,updateNodePositions:q}=t();i={x:V,y:$};let J=!1,G=s.size>1,ee=G&&N?jo(nn(s)):null,re=G&&I?Jy({dragItems:s,snapGrid:S,x:V,y:$}):null;for(let[U,L]of s){if(!v.has(U))continue;let Y={x:V-L.distance.x,y:$-L.distance.y};I&&(Y=re?{x:Math.round(Y.x+re.x),y:Math.round(Y.y+re.y)}:on(Y,S));let ne=null;if(G&&N&&!L.extent&&ee){let{positionAbsolute:K}=L.internals,oe=K.x-ee.x+N[0][0],ie=K.x+L.measured.width-ee.x2+N[1][0],ce=K.y-ee.y+N[0][1],be=K.y+L.measured.height-ee.y2+N[1][1];ne=[[oe,ce],[ie,be]]}let{position:te,positionAbsolute:Z}=Ko({nodeId:U,nextPosition:Y,nodeLookup:v,nodeExtent:ne||N,nodeOrigin:R,onError:B});J=J||L.position.x!==te.x||L.position.y!==te.y,L.position=te,L.internals.positionAbsolute=Z}if(g=g||J,!!J&&(q(s,!0),y&&(r||z||!k&&F))){let[U,L]=Vo({nodeId:k,dragItems:s,nodeLookup:v});r?.(y,s,U,L),z?.(y,U,L),k||F?.(y,L)}}async function M(){if(!d)return;let{transform:V,panBy:$,autoPanSpeed:v,autoPanOnNodeDrag:N}=t();if(!N){l=!1,cancelAnimationFrame(a);return}let[S,I]=vr(c,d,v);(S!==0||I!==0)&&(i.x=(i.x??0)-S/V[2],i.y=(i.y??0)-I/V[2],await $({x:S,y:I})&&C(i)),a=requestAnimationFrame(M)}function H(V){let{nodeLookup:$,multiSelectionActive:v,nodesDraggable:N,transform:S,snapGrid:I,snapToGrid:R,selectNodesOnDrag:z,onNodeDragStart:F,onSelectionDragStart:B,unselectNodesAndEdges:q}=t();f=!0;let J=!!k&&!v&&!$.get(k)?.selected;(!z||!w)&&!v&&k&&($.get(k)?.selected||q()),w&&z&&k&&e?.(k);let G=An(V.sourceEvent,{transform:S,snapGrid:I,snapToGrid:R,containerBounds:d});if(i=G,s=Qy($,N,G,k,J),s.size>0&&(n||F||!k&&B)){let[ee,re]=Vo({nodeId:k,dragItems:s,nodeLookup:$});n?.(V.sourceEvent,s,ee,re),F?.(V.sourceEvent,ee,re),k||B?.(V.sourceEvent,re)}}let D=fo().clickDistance(E).on("start",V=>{let{domNode:$,nodeDragThreshold:v,transform:N,snapGrid:S,snapToGrid:I}=t();d=$?.getBoundingClientRect()||null,p=!1,g=!1,y=V.sourceEvent,v===0&&H(V),i=An(V.sourceEvent,{transform:N,snapGrid:S,snapToGrid:I,containerBounds:d}),c=Ae(V.sourceEvent,d)}).on("drag",V=>{let{autoPanOnNodeDrag:$,transform:v,snapGrid:N,snapToGrid:S,nodeDragThreshold:I,nodeLookup:R}=t(),z=An(V.sourceEvent,{transform:v,snapGrid:N,snapToGrid:S,containerBounds:d});if(y=V.sourceEvent,(V.sourceEvent.type==="touchmove"&&V.sourceEvent.touches.length>1||k&&!R.has(k))&&(p=!0),!p){if(!l&&$&&f&&(l=!0,M()),!f){let F=Ae(V.sourceEvent,d),B=F.x-c.x,q=F.y-c.y;Math.sqrt(B*B+q*q)>I&&H(V)}(i.x!==z.xSnapped||i.y!==z.ySnapped)&&s&&f&&(c=Ae(V.sourceEvent,d),C(z))}}).on("end",V=>{if(!f||p){p&&s.size>0&&t().updateNodePositions(s,!1);return}if(l=!1,f=!1,cancelAnimationFrame(a),s.size>0){let{nodeLookup:$,updateNodePositions:v,onNodeDragStop:N,onSelectionDragStop:S}=t();if(g&&(v(s,!1),g=!1),o||N||!k&&S){let[I,R]=Vo({nodeId:k,dragItems:s,nodeLookup:$,dragging:!1});o?.(V.sourceEvent,s,I,R),N?.(V.sourceEvent,I,R),k||S?.(V.sourceEvent,R)}}}).filter(V=>{let $=V.target;return!V.button&&(!_||!js($,`.${_}`,h))&&(!m||js($,m,h))});u.call(D)}function x(){u?.on(".drag",null)}return{update:b,destroy:x}}function e0(e,t,n){let r=[],o={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Rn(o,rn(i))>0&&r.push(i);return r}var t0=250;function n0(e,t,n,r){let o=[],i=1/0,a=e0(e,n,t+t0);for(let s of a){let l=[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]];for(let c of l){if(r.nodeId===c.nodeId&&r.type===c.type&&r.id===c.id)continue;let{x:d,y:f}=xt(s,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(o=[{...c,x:d,y:f}],i=u):u===i&&o.push({...c,x:d,y:f}))}}if(!o.length)return null;if(o.length>1){let s=r.type==="source"?"target":"source";return o.find(l=>l.type===s)??o[0]}return o[0]}function fl(e,t,n,r,o,i=!1){let a=r.get(e);if(!a)return null;let s=o==="strict"?a.internals.handleBounds?.[t]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],l=(n?s?.find(c=>c.id===n):s?.[0])??null;return l&&i?{...l,...xt(a,l,l.position,!0)}:l}function hl(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function r0(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var pl=()=>!0;function o0(e,{connectionMode:t,connectionRadius:n,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:a,domNode:s,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:p,onConnectStart:g,onConnect:y,onConnectEnd:b,isValidConnection:x=pl,onReconnectEnd:_,updateConnection:m,getTransform:h,getFromHandle:w,autoPanSpeed:k,dragThreshold:E=1,handleDomNode:C}){let M=oi(e.target),H=0,D,{x:V,y:$}=Ae(e),v=hl(i,C),N=s?.getBoundingClientRect(),S=!1;if(!N||!v)return;let I=fl(o,v,r,l,t);if(!I)return;let R=Ae(e,N),z=!1,F=null,B=!1,q=null;function J(){if(!d||!N)return;let[te,Z]=vr(R,N,k);u({x:te,y:Z}),H=requestAnimationFrame(J)}let G={...I,nodeId:o,type:v,position:I.position},ee=l.get(o),U={inProgress:!0,isValid:null,from:xt(ee,G,X.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ee,to:R,toHandle:null,toPosition:Rs[G.position],toNode:null,pointer:R};function L(){S=!0,m(U),g?.(e,{nodeId:o,handleId:r,handleType:v})}E===0&&L();function Y(te){if(!S){let{x:be,y:Qe}=Ae(te),je=be-V,qe=Qe-$;if(!(je*je+qe*qe>E*E))return;L()}if(!w()||!G){ne(te);return}let Z=h();R=Ae(te,N),D=n0(an(R,Z,!1,[1,1]),n,l,G),z||(J(),z=!0);let K=gl(te,{handle:D,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:a?"target":"source",isValidConnection:x,doc:M,lib:c,flowId:f,nodeLookup:l});q=K.handleDomNode,F=K.connection,B=r0(!!D,K.isValid);let oe=l.get(o),ie=oe?xt(oe,G,X.Left,!0):U.from,ce={...U,from:ie,isValid:B,to:K.toHandle&&B?Lt({x:K.toHandle.x,y:K.toHandle.y},Z):R,toHandle:K.toHandle,toPosition:B&&K.toHandle?K.toHandle.position:Rs[G.position],toNode:K.toHandle?l.get(K.toHandle.nodeId):null,pointer:R};m(ce),U=ce}function ne(te){if(!("touches"in te&&te.touches.length>0)){if(S){(D||q)&&F&&B&&y?.(F);let{inProgress:Z,...K}=U,oe={...K,toPosition:U.toHandle?U.toPosition:null};b?.(te,oe),i&&_?.(te,oe)}p(),cancelAnimationFrame(H),z=!1,B=!1,F=null,q=null,M.removeEventListener("mousemove",Y),M.removeEventListener("mouseup",ne),M.removeEventListener("touchmove",Y),M.removeEventListener("touchend",ne)}}M.addEventListener("mousemove",Y),M.addEventListener("mouseup",ne),M.addEventListener("touchmove",Y),M.addEventListener("touchend",ne)}function gl(e,{handle:t,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:i,doc:a,lib:s,flowId:l,isValidConnection:c=pl,nodeLookup:d}){let f=i==="target",u=t?a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:p,y:g}=Ae(e),y=a.elementFromPoint(p,g),b=y?.classList.contains(`${s}-flow__handle`)?y:u,x={handleDomNode:b,isValid:!1,connection:null,toHandle:null};if(b){let _=hl(void 0,b),m=b.getAttribute("data-nodeid"),h=b.getAttribute("data-handleid"),w=b.classList.contains("connectable"),k=b.classList.contains("connectableend");if(!m||!_)return x;let E={source:f?m:r,sourceHandle:f?h:o,target:f?r:m,targetHandle:f?o:h};x.connection=E;let M=w&&k&&(n===yt.Strict?f&&_==="source"||!f&&_==="target":m!==r||h!==o);x.isValid=M&&c(E),x.toHandle=fl(m,_,h,d,n,!0)}return x}var Ar={onPointerDown:o0,isValid:gl};function ml({domNode:e,panZoom:t,getTransform:n,getViewScale:r}){let o=we(e);function i({translateExtent:s,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:p=!1}){let g=m=>{if(m.sourceEvent.type!=="wheel"||!t)return;let h=n(),w=m.sourceEvent.ctrlKey&&sn()?10:1,k=-m.sourceEvent.deltaY*(m.sourceEvent.deltaMode===1?.05:m.sourceEvent.deltaMode?1:.002)*d,E=h[2]*Math.pow(2,k*w);t.scaleTo(E)},y=[0,0],b=m=>{(m.sourceEvent.type==="mousedown"||m.sourceEvent.type==="touchstart")&&(y=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY])},x=m=>{let h=n();if(m.sourceEvent.type!=="mousemove"&&m.sourceEvent.type!=="touchmove"||!t)return;let w=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY],k=[w[0]-y[0],w[1]-y[1]];y=w;let E=r()*Math.max(h[2],Math.log(h[2]))*(p?-1:1),C={x:h[0]-k[0]*E,y:h[1]-k[1]*E},M=[[0,0],[l,c]];t.setViewportConstrained({x:C.x,y:C.y,zoom:h[2]},M,s)},_=Ho().on("start",b).on("zoom",f?x:null).on("zoom.wheel",u?g:null);o.call(_,{})}function a(){o.on("zoom",null)}return{update:i,destroy:a,pointer:ve}}var Or=e=>({x:e.x,y:e.y,zoom:e.k}),Bo=({x:e,y:t,zoom:n})=>Pn.translate(e,t).scale(n),mt=(e,t)=>e.target.closest(`.${t}`),yl=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),i0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Fo=(e,t=0,n=i0,r=()=>{})=>{let o=typeof t=="number"&&t>0;return o||r(),o?e.transition().duration(t).ease(n).on("end",r):e},xl=e=>{let t=e.ctrlKey&&sn()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function a0({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:s,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(mt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&a){let b=ve(d),x=xl(d),_=f*Math.pow(2,x);r.scaleTo(n,_,b,d);return}let u=d.deltaMode===1?20:1,p=o===lt.Vertical?0:d.deltaX*u,g=o===lt.Horizontal?0:d.deltaY*u;!sn()&&d.shiftKey&&o!==lt.Vertical&&(p=d.deltaY*u,g=0),r.translateBy(n,-(p/f)*i,-(g/f)*i,{internal:!0});let y=Or(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,y):(e.isPanScrolling=!0,s?.(d,y)),e.panScrollTimeout=setTimeout(()=>{c?.(d,y),e.isPanScrolling=!1},150)}}function s0({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(r,o){let i=r.type==="wheel",a=!t&&i&&!r.ctrlKey,s=mt(r,e);if(r.ctrlKey&&i&&s&&r.preventDefault(),a||s)return null;r.preventDefault(),n.call(this,r,o)}}function l0({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return r=>{if(r.sourceEvent?.internal)return;let o=Or(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(r.sourceEvent,o)}}function c0({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(n&&yl(t,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,Or(i.transform))}}function d0({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&yl(t,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let s=Or(a.transform);e.prevViewport=s,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(a.sourceEvent,s)},n?150:0)}}}function u0({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:s,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let p=t||n,g=r&&u.ctrlKey,y=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(mt(u,`${d}-flow__node`)||mt(u,`${d}-flow__edge`)||mt(u,`${d}-flow__selection`)||mt(u,`${d}-flow__nodesselection`)))return!0;if(!o&&!p&&!i&&!a&&!r||s||f&&!y||mt(u,l)&&y||mt(u,c)&&(!y||i&&y&&!t)||!r&&u.ctrlKey&&y)return!1;if(!r&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!p&&!i&&!g&&y||!o&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(o)&&!o.includes(u.button)&&u.type==="mousedown")return!1;let b=Array.isArray(o)&&o.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||y||e)&&b}}function bl({domNode:e,minZoom:t,maxZoom:n,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:s,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver($=>{let v=$[0];v?.contentRect&&(f=[[0,0],[v.contentRect.width,v.contentRect.height]])}):null;u?.observe(e);let p=Ho().extent(()=>f).scaleExtent([t,n]).translateExtent(r),g=we(e).call(p);h({x:o.x,y:o.y,zoom:en(o.zoom,t,n)},[[0,0],[d.width,d.height]],r);let y=g.on("wheel.zoom"),b=g.on("dblclick.zoom");p.wheelDelta(xl);async function x($,v){return g?new Promise(N=>{p?.interpolate(v?.interpolate==="linear"?Xt:Zt).transform(Fo(g,v?.duration,v?.ease,()=>N(!0)),$)}):!1}function _({noWheelClassName:$,noPanClassName:v,onPaneContextMenu:N,userSelectionActive:S,panOnScroll:I,panOnDrag:R,panOnScrollMode:z,panOnScrollSpeed:F,preventScrolling:B,zoomOnPinch:q,zoomOnScroll:J,zoomOnDoubleClick:G,panActivationKeyPressed:ee=!1,zoomActivationKeyPressed:re,lib:U,onTransformChange:L,connectionInProgress:Y,paneClickDistance:ne,selectionOnDrag:te}){S&&!c.isZoomingOrPanning&&p.on("zoom",null);let Z=I&&!re&&!S;p.clickDistance(te?1/0:!Pe(ne)||ne<0?0:ne);let K=Z?a0({zoomPanValues:c,noWheelClassName:$,d3Selection:g,d3Zoom:p,panOnScrollMode:z,panOnScrollSpeed:F,zoomOnPinch:q,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:s}):s0({noWheelClassName:$,preventScrolling:B,d3ZoomHandler:y});g.on("wheel.zoom",K,{passive:!1});let oe=l0({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:a});p.on("start",oe);let ie=c0({zoomPanValues:c,panOnDrag:R,onPaneContextMenu:!!N,onPanZoom:i,onTransformChange:L});p.on("zoom",ie);let ce=d0({zoomPanValues:c,panOnDrag:R,panOnScroll:I,onPaneContextMenu:N,onPanZoomEnd:s,onDraggingChange:l});p.on("end",ce);let be=u0({panActivationKeyPressed:ee,zoomActivationKeyPressed:re,panOnDrag:R,zoomOnScroll:J,panOnScroll:I,zoomOnDoubleClick:G,zoomOnPinch:q,userSelectionActive:S,noPanClassName:v,noWheelClassName:$,lib:U,connectionInProgress:Y});p.filter(be),G?g.on("dblclick.zoom",b):g.on("dblclick.zoom",null)}function m(){p.on("zoom",null),u?.disconnect()}async function h($,v,N){let S=Bo($),I=p?.constrain()(S,v,N);return I&&await x(I),I}async function w($,v){let N=Bo($);return await x(N,v),N}function k($){if(g){let v=Bo($),N=g.property("__zoom");(N.k!==$.zoom||N.x!==$.x||N.y!==$.y)&&p?.transform(g,v,null,{sync:!0})}}function E(){let $=g?$o(g.node()):{x:0,y:0,k:1};return{x:$.x,y:$.y,zoom:$.k}}async function C($,v){return g?new Promise(N=>{p?.interpolate(v?.interpolate==="linear"?Xt:Zt).scaleTo(Fo(g,v?.duration,v?.ease,()=>N(!0)),$)}):!1}async function M($,v){return g?new Promise(N=>{p?.interpolate(v?.interpolate==="linear"?Xt:Zt).scaleBy(Fo(g,v?.duration,v?.ease,()=>N(!0)),$)}):!1}function H($){p?.scaleExtent($)}function D($){p?.translateExtent($)}function V($){let v=!Pe($)||$<0?0:$;p?.clickDistance(v)}return{update:_,destroy:m,setViewport:w,setViewportConstrained:h,getViewport:E,scaleTo:C,scaleBy:M,setScaleExtent:H,setTranslateExtent:D,syncViewport:k,setClickDistance:V}}var bt;(function(e){e.Line="line",e.Handle="handle"})(bt||(bt={}));function f0({width:e,prevWidth:t,height:n,prevHeight:r,affectsX:o,affectsY:i}){let a=e-t,s=n-r,l=[a>0?1:a<0?-1:0,s>0?1:s<0?-1:0];return a&&o&&(l[0]=l[0]*-1),s&&i&&(l[1]=l[1]*-1),l}function qs(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:r,affectsY:o}}function pt(e,t){return Math.max(0,t-e)}function gt(e,t){return Math.max(0,e-t)}function xr(e,t,n){return Math.max(0,t-e,e-n)}function Ws(e,t){return e?!t:t}function h0(e,t,n,r,o,i,a,s){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:p,ySnapped:g}=n,{minWidth:y,maxWidth:b,minHeight:x,maxHeight:_}=r,{x:m,y:h,width:w,height:k,aspectRatio:E}=e,C=Math.floor(d?p-e.pointerX:0),M=Math.floor(f?g-e.pointerY:0),H=w+(l?-C:C),D=k+(c?-M:M),V=-i[0]*w,$=-i[1]*k,v=xr(H,y,b),N=xr(D,x,_);if(a){let R=0,z=0;l&&C<0?R=pt(m+C+V,a[0][0]):!l&&C>0&&(R=gt(m+H+V,a[1][0])),c&&M<0?z=pt(h+M+$,a[0][1]):!c&&M>0&&(z=gt(h+D+$,a[1][1])),v=Math.max(v,R),N=Math.max(N,z)}if(s){let R=0,z=0;l&&C>0?R=gt(m+C,s[0][0]):!l&&C<0&&(R=pt(m+H,s[1][0])),c&&M>0?z=gt(h+M,s[0][1]):!c&&M<0&&(z=pt(h+D,s[1][1])),v=Math.max(v,R),N=Math.max(N,z)}if(o){if(d){let R=xr(H/E,x,_)*E;if(v=Math.max(v,R),a){let z=0;!l&&!c||l&&!c&&u?z=gt(h+$+H/E,a[1][1])*E:z=pt(h+$+(l?C:-C)/E,a[0][1])*E,v=Math.max(v,z)}if(s){let z=0;!l&&!c||l&&!c&&u?z=pt(h+H/E,s[1][1])*E:z=gt(h+(l?C:-C)/E,s[0][1])*E,v=Math.max(v,z)}}if(f){let R=xr(D*E,y,b)/E;if(N=Math.max(N,R),a){let z=0;!l&&!c||c&&!l&&u?z=gt(m+D*E+V,a[1][0])/E:z=pt(m+(c?M:-M)*E+V,a[0][0])/E,N=Math.max(N,z)}if(s){let z=0;!l&&!c||c&&!l&&u?z=pt(m+D*E,s[1][0])/E:z=gt(m+(c?M:-M)*E,s[0][0])/E,N=Math.max(N,z)}}}M=M+(M<0?N:-N),C=C+(C<0?v:-v),o&&(u?H>D*E?M=(Ws(l,c)?-C:C)/E:C=(Ws(l,c)?-M:M)*E:d?(M=C/E,c=l):(C=M*E,l=c));let S=l?m+C:m,I=c?h+M:h;return{width:w+(l?-C:C),height:k+(c?-M:M),x:i[0]*C*(l?-1:1)+S,y:i[1]*M*(c?-1:1)+I}}var wl={width:0,height:0,x:0,y:0},p0={...wl,pointerX:0,pointerY:0,aspectRatio:1};function g0(e,t,n){let r=t.position.x+e.position.x,o=t.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,s=n[0]*i,l=n[1]*a;return[[r-s,o-l],[r+i-s,o+a-l]]}function vl({domNode:e,nodeId:t,getStoreItems:n,onChange:r,onEnd:o}){let i=we(e),a={controlDirection:qs("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function s({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:p,onResize:g,onResizeEnd:y,shouldResize:b}){let x={...wl},_={...p0};a={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:qs(c)};let m,h=null,w=[],k,E,C,M=fo().on("start",H=>{let{nodeLookup:D,transform:V,snapGrid:$,snapToGrid:v,nodeOrigin:N,paneDomNode:S}=n();if(m=D.get(t),!m)return;h=S?.getBoundingClientRect()??null;let{xSnapped:I,ySnapped:R}=An(H.sourceEvent,{transform:V,snapGrid:$,snapToGrid:v,containerBounds:h});x={width:m.measured.width??0,height:m.measured.height??0,x:m.position.x??0,y:m.position.y??0},_={...x,pointerX:I,pointerY:R,aspectRatio:x.width/x.height},k=void 0,E=$t(m.extent)?m.extent:void 0,m.parentId&&(m.extent==="parent"||m.expandParent)&&(k=D.get(m.parentId)),k&&m.extent==="parent"&&(E=[[0,0],[k.measured.width,k.measured.height]]),w=[],C=void 0;for(let[z,F]of D)if(F.parentId===t&&(w.push({id:z,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let B=g0(F,m,F.origin??N);C?C=[[Math.min(B[0][0],C[0][0]),Math.min(B[0][1],C[0][1])],[Math.max(B[1][0],C[1][0]),Math.max(B[1][1],C[1][1])]]:C=B}p?.(H,{...x})}).on("drag",H=>{let{transform:D,snapGrid:V,snapToGrid:$,nodeOrigin:v}=n(),N=An(H.sourceEvent,{transform:D,snapGrid:V,snapToGrid:$,containerBounds:h}),S=[];if(!m)return;let{x:I,y:R,width:z,height:F}=x,B={},q=m.origin??v,{width:J,height:G,x:ee,y:re}=h0(_,a.controlDirection,N,a.boundaries,a.keepAspectRatio,q,E,C),U=J!==z,L=G!==F,Y=ee!==I&&U,ne=re!==R&&L;if(!Y&&!ne&&!U&&!L)return;let te={prevValues:{...x},startX:_.x,startY:_.y,childNodes:w.map(ie=>({...ie,position:{...ie.position}}))};if((Y||ne||q[0]===1||q[1]===1)&&(B.x=Y?ee:x.x,B.y=ne?re:x.y,x.x=B.x,x.y=B.y,w.length>0)){let ie=ee-I,ce=re-R;for(let be of w)be.position={x:be.position.x-ie+q[0]*(J-z),y:be.position.y-ce+q[1]*(G-F)},S.push(be)}if((U||L)&&(B.width=U&&(!a.resizeDirection||a.resizeDirection==="horizontal")?J:x.width,B.height=L&&(!a.resizeDirection||a.resizeDirection==="vertical")?G:x.height,x.width=B.width,x.height=B.height),k&&m.expandParent){let ie=q[0]*(B.width??0);B.x&&B.x<ie&&(x.x=ie,_.x=_.x-(B.x-ie));let ce=q[1]*(B.height??0);B.y&&B.y<ce&&(x.y=ce,_.y=_.y-(B.y-ce))}let Z=f0({width:x.width,prevWidth:z,height:x.height,prevHeight:F,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),K={...x,direction:Z};if(b?.(H,K)===!1){x=te.prevValues,_.x=te.startX,_.y=te.startY,w.forEach((ie,ce)=>{ie.position=te.childNodes[ce].position});return}g?.(H,K),r(B,S)}).on("end",H=>{y?.(H,{...x}),o?.({...x})});i.call(M)}function l(){i.on(".drag",null)}return{update:s,destroy:l}}var zl=_e(require("react"),1),Dl=_e(Il(),1);var Al={},Pl=e=>{let t,n=new Set,r=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let p=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(g=>g(t,p))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Al.env?Al.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(r,o,l);return l},Ol=e=>e?Pl(e):Pl;var{useDebugValue:R0}=zl.default,{useSyncExternalStoreWithSelector:z0}=Dl.default,D0=e=>e;function pi(e,t=D0,n){let r=z0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return R0(r),r}var Rl=(e,t)=>{let n=Ol(e),r=(o,i=t)=>pi(n,o,i);return Object.assign(r,n),r},Tl=(e,t)=>e?Rl(e,t):Rl;function he(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[r,o]of e)if(!Object.is(o,t.get(r)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n)if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.is(e[r],t[r]))return!1;return!0}var cc=require("react-dom"),Lr=(0,O.createContext)(null),T0=Lr.Provider,dc=Ie.error001("react");function le(e,t){let n=(0,O.useContext)(Lr);if(n===null)throw new Error(dc);return pi(n,e,t)}function fe(){let e=(0,O.useContext)(Lr);if(e===null)throw new Error(dc);return(0,O.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Ll={display:"none"},L0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},uc="react-flow__node-desc",fc="react-flow__edge-desc",$0="react-flow__aria-live",H0=e=>e.ariaLiveMessage,V0=e=>e.ariaLabelConfig;function B0({rfId:e}){let t=le(H0);return(0,A.jsx)("div",{id:`${$0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:L0,children:t})}function F0({rfId:e,disableKeyboardA11y:t}){let n=le(V0);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{id:`${uc}-${e}`,style:Ll,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,A.jsx)("div",{id:`${fc}-${e}`,style:Ll,children:n["edge.a11yDescription.default"]}),!t&&(0,A.jsx)(B0,{rfId:e})]})}var $r=(0,O.forwardRef)(({position:e="top-left",children:t,className:n,style:r,...o},i)=>{let a=`${e}`.split("-");return(0,A.jsx)("div",{className:pe(["react-flow__panel",n,...a]),style:r,ref:i,...o,children:t})});$r.displayName="Panel";var $l="https://reactflow.dev?utm_source=attribution";function j0({proOptions:e,position:t="bottom-right"}){return(0,O.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,A.jsx)($r,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${$l}`,children:(0,A.jsx)("a",{href:$l,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var q0=e=>{let t=[],n=[];for(let[,r]of e.nodeLookup)r.selected&&t.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&n.push(r);return{selectedNodes:t,selectedEdges:n}},zr=e=>e.id;function W0(e,t){return he(e.selectedNodes.map(zr),t.selectedNodes.map(zr))&&he(e.selectedEdges.map(zr),t.selectedEdges.map(zr))}function Y0({onSelectionChange:e}){let t=fe(),{selectedNodes:n,selectedEdges:r}=le(q0,W0);return(0,O.useEffect)(()=>{let o={nodes:n,edges:r};e?.(o),t.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[n,r,e]),null}var G0=e=>!!e.onSelectionChangeHandlers;function X0({onSelectionChange:e}){let t=le(G0);return e||t?(0,A.jsx)(Y0,{onSelectionChange:e}):null}var hc=[0,0],Z0={x:0,y:0,zoom:1},K0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Hl=[...K0,"rfId"],U0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Vl={translateExtent:tn,nodeOrigin:hc,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function Q0(e){let{setNodes:t,setEdges:n,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:a,reset:s,setDefaultNodesAndEdges:l}=le(U0,he),c=fe();(0,O.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Vl,s()}),[]);let d=(0,O.useRef)(Vl);return(0,O.useEffect)(()=>{for(let f of Hl){let u=e[f],p=d.current[f];u!==p&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?r(u):f==="maxZoom"?o(u):f==="translateExtent"?i(u):f==="nodeExtent"?a(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:Js(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Hl.map(f=>e[f])),null}function Bl(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function J0(e){let[t,n]=(0,O.useState)(e==="system"?null:e);return(0,O.useEffect)(()=>{if(e!=="system"){n(e);return}let r=Bl(),o=()=>n(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),t!==null?t:Bl()?.matches?"dark":"light"}var Fl=typeof document<"u"?document:null;function Tn(e=null,t={target:Fl,actInsideInputWithModifier:!0}){let[n,r]=(0,O.useState)(!1),o=(0,O.useRef)(!1),i=(0,O.useRef)(new Set([])),[a,s]=(0,O.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,O.useEffect)(()=>{let l=t?.target??Fl,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=p=>{if(o.current=p.ctrlKey||p.metaKey||p.shiftKey||p.altKey,(!o.current||o.current&&!c)&&ii(p))return!1;let y=ql(p.code,s);if(i.current.add(p[y]),jl(a,i.current,!1)){let b=p.composedPath?.()?.[0]||p.target,x=b?.nodeName==="BUTTON"||b?.nodeName==="A";t.preventDefault!==!1&&(o.current||!x)&&p.preventDefault(),r(!0)}},f=p=>{let g=ql(p.code,s);jl(a,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(p[g]),p.key==="Meta"&&i.current.clear(),o.current=!1},u=()=>{i.current.clear(),r(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,r]),n}function jl(e,t,n){return e.filter(r=>n||r.length===t.size).some(r=>r.every(o=>t.has(o)))}function ql(e,t){return t.includes(e)?"code":"key"}var ex=()=>{let e=fe();return(0,O.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[r,o,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:t.x??r,y:t.y??o,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,r]=e.getState().transform;return{x:t,y:n,zoom:r}},setCenter:async(t,n,r)=>e.getState().setCenter(t,n,r),fitBounds:async(t,n)=>{let{width:r,height:o,minZoom:i,maxZoom:a,panZoom:s}=e.getState(),l=zn(t,r,o,i,a,n?.padding??.1);return s?(await s.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:a}=e.getState();if(!a)return t;let{x:s,y:l}=a.getBoundingClientRect(),c={x:t.x-s,y:t.y-l},d=n.snapGrid??o,f=n.snapToGrid??i;return an(c,r,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:r}=e.getState();if(!r)return t;let{x:o,y:i}=r.getBoundingClientRect(),a=Lt(t,n);return{x:a.x+o,y:a.y+i}}}),[])};function pc(e,t){let n=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let a=r.get(i.id);a?a.push(i):r.set(i.id,[i])}for(let i of t){let a=r.get(i.id);if(!a){n.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){n.push({...a[0].item});continue}let s={...i};for(let l of a)tx(l,s);n.push(s)}return o.length&&o.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function tx(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function xi(e,t){return pc(e,t)}function nx(e,t){return pc(e,t)}function Ht(e,t){return{id:e,type:"select",selected:t}}function cn(e,t=new Set){let n=[];for(let[r,o]of e){let i=t.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&n.push(Ht(o.id,i))}return n}function Wl({items:e=[],lookup:t}){let n=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let a=t.get(i.id),s=a?.internals?.userNode??a;s!==void 0&&s!==i&&n.push({id:i.id,item:i,type:"replace"}),s===void 0&&n.push({item:i,type:"add",index:o})}for(let[o]of t)r.get(o)===void 0&&n.push({id:o,type:"remove"});return n}function Yl(e){return{id:e.id,type:"remove"}}var rx=Jo("React Flow","https://reactflow.dev/");function ox(e,t,n={}){return nl(e,t,{...n,onError:n.onError??rx})}var Gl=e=>Ys(e),ix=e=>Go(e);function gc(e){return(0,O.forwardRef)(e)}var mc=typeof window<"u"?O.useLayoutEffect:O.useEffect;function Xl(e){let[t,n]=(0,O.useState)(BigInt(0)),[r]=(0,O.useState)(()=>ax(()=>n(o=>o+BigInt(1))));return mc(()=>{let o=r.get();o.length&&(e(o),r.reset())},[t]),r}function ax(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var yc=(0,O.createContext)(null);function sx({children:e}){let t=fe(),n=(0,O.useCallback)(s=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:p,onNodesChangeMiddlewareMap:g}=t.getState(),y=l;for(let x of s)y=typeof x=="function"?x(y):x;let b=Wl({items:y,lookup:u});for(let x of g.values())b=x(b);d&&c(y),b.length>0?f?.(b):p&&window.requestAnimationFrame(()=>{let{fitViewQueued:x,nodes:_,setNodes:m}=t.getState();x&&m(_)})},[]),r=Xl(n),o=(0,O.useCallback)(s=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),p=l;for(let g of s)p=typeof g=="function"?g(p):g;d?c(p):f&&f(Wl({items:p,lookup:u}))},[]),i=Xl(o),a=(0,O.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,A.jsx)(yc.Provider,{value:a,children:e})}function lx(){let e=(0,O.useContext)(yc);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var cx=e=>!!e.panZoom;function Ln(){let e=ex(),t=fe(),n=lx(),r=le(cx),o=(0,O.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),a=f=>{n.nodeQueue.push(f)},s=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState(),g=Gl(f)?f:u.get(f.id),y=g.parentId?ti(g.position,g.measured,g.parentId,u,p):g.position,b={...g,position:y,width:g.measured?.width??g.width,height:g.measured?.height??g.height};return rn(b,g.parentId?void 0:p)},c=(f,u,p={replace:!1})=>{a(g=>g.map(y=>{if(y.id===f){let b=typeof u=="function"?u(y):u;return p.replace&&Gl(b)?b:{...y,...b}}return y}))},d=(f,u,p={replace:!1})=>{s(g=>g.map(y=>{if(y.id===f){let b=typeof u=="function"?u(y):u;return p.replace&&ix(b)?b:{...y,...b}}return y}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:a,setEdges:s,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(p=>[...p,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(p=>[...p,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:p}=t.getState(),[g,y,b]=p;return{nodes:f.map(x=>({...x})),edges:u.map(x=>({...x})),viewport:{x:g,y,zoom:b}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:p,edges:g,onNodesDelete:y,onEdgesDelete:b,triggerNodeChanges:x,triggerEdgeChanges:_,onDelete:m,onBeforeDelete:h}=t.getState(),{nodes:w,edges:k}=await Zs({nodesToRemove:f,edgesToRemove:u,nodes:p,edges:g,onBeforeDelete:h}),E=k.length>0,C=w.length>0;if(E){let M=k.map(Yl);b?.(k),_(M)}if(C){let M=w.map(Yl);y?.(w),x(M)}return(C||E)&&m?.({nodes:w,edges:k}),{deletedNodes:w,deletedEdges:k}},getIntersectingNodes:(f,u=!0,p)=>{let g=Qo(f),y=g?f:l(f),b=p!==void 0;if(!y)return[];let{nodeOrigin:x}=t.getState();return(p||t.getState().nodes).filter(_=>{let m=t.getState().nodeLookup.get(_.id);if(m&&!g&&(_.id===f.id||!m.internals.positionAbsolute))return!1;let h=rn(b?_:m,x),w=Rn(h,y);return u&&w>0||w>=h.width*h.height||w>=y.width*y.height})},isNodeIntersecting:(f,u,p=!0)=>{let y=Qo(f)?f:l(f);if(!y)return!1;let b=Rn(y,u);return p&&b>0||b>=u.width*u.height||b>=y.width*y.height},updateNode:c,updateNodeData:(f,u,p={replace:!1})=>{c(f,g=>{let y=typeof u=="function"?u(g):u;return p.replace?{...g,data:y}:{...g,data:{...g.data,...y}}},p)},updateEdge:d,updateEdgeData:(f,u,p={replace:!1})=>{d(f,g=>{let y=typeof u=="function"?u(g):u;return p.replace?{...g,data:y}:{...g,data:{...g.data,...y}}},p)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:p}=t.getState();return Zo(f,{nodeLookup:u,nodeOrigin:p})},getHandleConnections:({type:f,id:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:p})=>Array.from(t.getState().connectionLookup.get(`${p}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??Qs();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(p=>[...p]),u.promise}}},[]);return(0,O.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var Zl=e=>e.selected,dx=typeof window<"u"?window:void 0;function ux({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=fe(),{deleteElements:r}=Ln(),o=Tn(e,{actInsideInputWithModifier:!1}),i=Tn(t,{target:dx});(0,O.useEffect)(()=>{if(o){let{edges:a,nodes:s}=n.getState();r({nodes:s.filter(Zl),edges:a.filter(Zl)}),n.setState({nodesSelectionActive:!1})}},[o]),(0,O.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function fx(e){let t=fe();(0,O.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=Er(e.current);(r.height===0||r.width===0)&&t.getState().onError?.("004",Ie.error004()),t.setState({width:r.width||500,height:r.height||500})};if(e.current){n(),window.addEventListener("resize",n);let r=new ResizeObserver(()=>n());return r.observe(e.current),()=>{window.removeEventListener("resize",n),r.disconnect()}}},[])}var Hr={position:"absolute",width:"100%",height:"100%",top:0,left:0},hx=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function px({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:a=lt.Free,zoomOnDoubleClick:s=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:p,preventScrolling:g=!0,children:y,noWheelClassName:b,noPanClassName:x,onViewportChange:_,isControlledViewport:m,paneClickDistance:h,selectionOnDrag:w}){let k=fe(),E=(0,O.useRef)(null),{userSelectionActive:C,lib:M,connectionInProgress:H}=le(hx,he),D=Tn(p),V=(0,O.useRef)();fx(E);let $=(0,O.useCallback)(v=>{_?.({x:v[0],y:v[1],zoom:v[2]}),m||k.setState({transform:v})},[_,m]);return(0,O.useEffect)(()=>{if(E.current){V.current=bl({domNode:E.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:I=>k.setState(R=>R.paneDragging===I?R:{paneDragging:I}),onPanZoomStart:(I,R)=>{let{onViewportChangeStart:z,onMoveStart:F}=k.getState();F?.(I,R),z?.(R)},onPanZoom:(I,R)=>{let{onViewportChange:z,onMove:F}=k.getState();F?.(I,R),z?.(R)},onPanZoomEnd:(I,R)=>{let{onViewportChangeEnd:z,onMoveEnd:F}=k.getState();F?.(I,R),z?.(R)}});let{x:v,y:N,zoom:S}=V.current.getViewport();return k.setState({panZoom:V.current,transform:[v,N,S],domNode:E.current.closest(".react-flow")}),()=>{V.current?.destroy()}}},[]),(0,O.useEffect)(()=>{V.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:s,panOnDrag:l,zoomActivationKeyPressed:D,preventScrolling:g,noPanClassName:x,userSelectionActive:C,noWheelClassName:b,lib:M,onTransformChange:$,connectionInProgress:H,selectionOnDrag:w,paneClickDistance:h})},[e,t,n,r,o,i,a,s,l,D,g,x,C,b,M,$,H,w,h]),(0,A.jsx)("div",{className:"react-flow__renderer",ref:E,style:Hr,children:y})}var gx=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function mx(){let{userSelectionActive:e,userSelectionRect:t}=le(gx,he);return e&&t?(0,A.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var gi=(e,t)=>n=>{n.target===t.current&&e?.(n)},yx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function xx({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Dt.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:s,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:p,onPaneMouseLeave:g,children:y}){let b=(0,O.useRef)(0),x=fe(),{userSelectionActive:_,elementsSelectable:m,dragging:h,panBy:w,autoPanSpeed:k}=le(yx,he),E=m&&(e||_),C=(0,O.useRef)(null),M=(0,O.useRef)(),H=(0,O.useRef)(new Set),D=(0,O.useRef)(new Set),V=(0,O.useRef)(!1),$=(0,O.useRef)(!1),v=(0,O.useRef)({x:0,y:0}),N=(0,O.useRef)(!1),S=L=>{if($.current||V.current||x.getState().connection.inProgress){$.current=!1,V.current=!1;return}let{connectionClickStartHandle:Y,connection:ne,onClickConnectEnd:te,resetSelectedElements:Z}=x.getState();if(Y){let K=structuredClone(ne);delete K.inProgress,K.toPosition=K.toHandle?K.toHandle.position:null,te?.(L.nativeEvent,K),x.setState({connectionClickStartHandle:null})}c?.(L),Z(),x.setState({nodesSelectionActive:!1})},I=L=>{if(Array.isArray(r)&&r?.includes(2)){L.preventDefault();return}d?.(L)},R=f?L=>f(L):void 0,z=L=>{$.current&&(L.stopPropagation(),$.current=!1)},F=L=>{if(L.pointerType==="touch"&&r!==!1&&!t)return;let{domNode:Y,transform:ne}=x.getState();if(M.current=Y?.getBoundingClientRect(),!M.current)return;let te=L.target===C.current;if(!te&&!!L.target.closest(".nokey")||!e||!(a&&te||t)||L.button!==0||!L.isPrimary)return;L.target?.setPointerCapture?.(L.pointerId),$.current=!1;let{x:oe,y:ie}=Ae(L.nativeEvent,M.current),ce=an({x:oe,y:ie},ne);x.setState({userSelectionRect:{width:0,height:0,startX:ce.x,startY:ce.y,x:oe,y:ie}}),te||(L.stopPropagation(),L.preventDefault())};function B(L,Y){let{userSelectionRect:ne}=x.getState();if(!ne)return;let{transform:te,nodeLookup:Z,edgeLookup:K,connectionLookup:oe,triggerNodeChanges:ie,triggerEdgeChanges:ce,defaultEdgeOptions:be}=x.getState(),Qe={x:ne.startX,y:ne.startY},{x:je,y:qe}=Lt(Qe,te),Je={startX:Qe.x,startY:Qe.y,x:L<je?L:je,y:Y<qe?Y:qe,width:Math.abs(L-je),height:Math.abs(Y-qe)},hn=H.current,kt=D.current;H.current=new Set(wr(Z,Je,te,n===Dt.Partial,!0).map(Te=>Te.id)),D.current=new Set;let _t=be?.selectable??!0;for(let Te of H.current){let et=oe.get(Te);if(et)for(let{edgeId:tt}of et.values()){let Et=K.get(tt);Et&&(Et.selectable??_t)&&D.current.add(tt)}}if(!ni(hn,H.current)){let Te=cn(Z,H.current);ie(Te)}if(!ni(kt,D.current)){let Te=cn(K,D.current);ce(Te)}x.setState({userSelectionRect:Je,userSelectionActive:!0,nodesSelectionActive:!1})}function q(){if(!o||!M.current)return;let[L,Y]=vr(v.current,M.current,k);w({x:L,y:Y}).then(ne=>{if(!$.current||!ne){b.current=requestAnimationFrame(q);return}let{x:te,y:Z}=v.current;B(te,Z),b.current=requestAnimationFrame(q)})}let J=()=>{cancelAnimationFrame(b.current),b.current=0,N.current=!1};(0,O.useEffect)(()=>()=>J(),[]);let G=L=>{let{userSelectionRect:Y,transform:ne,resetSelectedElements:te}=x.getState();if(!M.current||!Y)return;let{x:Z,y:K}=Ae(L.nativeEvent,M.current);v.current={x:Z,y:K};let oe=Lt({x:Y.startX,y:Y.startY},ne);if(!$.current){let ie=t?0:i;if(Math.hypot(Z-oe.x,K-oe.y)<=ie)return;te(),s?.(L)}$.current=!0,N.current||(q(),N.current=!0),B(Z,K)},ee=L=>{if(!E){L.target===C.current&&x.getState().connection.inProgress&&(V.current=!0);return}L.button===0&&(L.target?.releasePointerCapture?.(L.pointerId),!_&&L.target===C.current&&x.getState().userSelectionRect&&S?.(L),x.setState({userSelectionActive:!1,userSelectionRect:null}),$.current&&(l?.(L),x.setState({nodesSelectionActive:H.current.size>0})),J())},re=L=>{L.target?.releasePointerCapture?.(L.pointerId),J()},U=r===!0||Array.isArray(r)&&r.includes(0);return(0,A.jsxs)("div",{className:pe(["react-flow__pane",{draggable:U,dragging:h,selection:e}]),onClick:E?void 0:gi(S,C),onContextMenu:gi(I,C),onWheel:gi(R,C),onPointerEnter:E?void 0:u,onPointerMove:E?G:p,onPointerUp:ee,onPointerCancel:E?re:void 0,onPointerDownCapture:E?F:void 0,onClickCapture:E?z:void 0,onPointerLeave:g,ref:C,style:Hr,children:[y,(0,A.jsx)(mx,{})]})}function yi({id:e,store:t,unselect:n=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:s,onError:l}=t.getState(),c=s.get(e);if(!c){l?.("012",Ie.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&a)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function xc({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:a}){let s=fe(),[l,c]=(0,O.useState)(!1),d=(0,O.useRef)();return(0,O.useEffect)(()=>{if(!t)return d.current=ul({getStoreItems:()=>s.getState(),onNodeMouseDown:f=>{yi({id:f,store:s,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,s,e]),(0,O.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:a})},[n,r,t,i,e,o,a]),l}var bx=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function bc(){let e=fe();return(0,O.useCallback)(n=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:a,onError:s,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=bx(a),p=o?i[0]:5,g=o?i[1]:5,y=n.direction.x*p*n.factor,b=n.direction.y*g*n.factor;for(let[,x]of c){if(!u(x))continue;let _={x:x.internals.positionAbsolute.x+y,y:x.internals.positionAbsolute.y+b};o&&(_=on(_,i));let{position:m,positionAbsolute:h}=Ko({nodeId:x.id,nextPosition:_,nodeLookup:c,nodeExtent:r,nodeOrigin:d,onError:s});x.position=m,x.internals.positionAbsolute=h,f.set(x.id,x)}l(f)},[])}var bi=(0,O.createContext)(null),wx=bi.Provider;bi.Consumer;var wc=()=>(0,O.useContext)(bi),vx=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),vc=(0,O.createContext)(null);function kx({children:e}){let t=le(vx,he);return(0,A.jsx)(vc.Provider,{value:t,children:e})}function _x(){let e=(0,O.useContext)(vc);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Ex={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Nx=(e,t,n)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:a}=r,{fromHandle:s,toHandle:l,isValid:c}=a;if(!s&&!o)return Ex;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:s?.nodeId===e&&s?.id===t&&s?.type===n,connectingTo:d,clickConnecting:o?.nodeId===e&&o?.id===t&&o?.type===n,isPossibleEndHandle:i===yt.Strict?s?.type!==n:e!==s?.nodeId||t!==s?.id,connectionInProcess:!!s,clickConnectionInProcess:!!o,valid:d&&c}};function Sx({type:e="source",position:t=X.Top,isValidConnection:n,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:a,onConnect:s,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},p){let g=a||null,y=e==="target",b=fe(),x=wc(),{connectOnClick:_,noPanClassName:m,rfId:h}=_x(),{connectingFrom:w,connectingTo:k,clickConnecting:E,isPossibleEndHandle:C,connectionInProcess:M,clickConnectionInProcess:H,valid:D}=le(Nx(x,g,e),he);x||b.getState().onError?.("010",Ie.error010());let V=N=>{let{defaultEdgeOptions:S,onConnect:I,hasDefaultEdges:R}=b.getState(),z={...S,...N};if(R){let{edges:F,setEdges:B,onError:q}=b.getState();B(ox(z,F,{onError:q}))}I?.(z),s?.(z)},$=N=>{if(!x)return;let S=ai(N.nativeEvent);if(o&&(S&&N.button===0||!S)){let I=b.getState();Ar.onPointerDown(N.nativeEvent,{handleDomNode:N.currentTarget,autoPanOnConnect:I.autoPanOnConnect,connectionMode:I.connectionMode,connectionRadius:I.connectionRadius,domNode:I.domNode,nodeLookup:I.nodeLookup,lib:I.lib,isTarget:y,handleId:g,nodeId:x,flowId:I.rfId,panBy:I.panBy,cancelConnection:I.cancelConnection,onConnectStart:I.onConnectStart,onConnectEnd:(...R)=>b.getState().onConnectEnd?.(...R),updateConnection:I.updateConnection,onConnect:V,isValidConnection:n||((...R)=>b.getState().isValidConnection?.(...R)??!0),getTransform:()=>b.getState().transform,getFromHandle:()=>b.getState().connection.fromHandle,autoPanSpeed:I.autoPanSpeed,dragThreshold:I.connectionDragThreshold})}S?d?.(N):f?.(N)},v=N=>{let{onClickConnectStart:S,onClickConnectEnd:I,connectionClickStartHandle:R,connectionMode:z,isValidConnection:F,lib:B,rfId:q,nodeLookup:J,connection:G}=b.getState();if(!x||!R&&!o)return;if(!R){S?.(N.nativeEvent,{nodeId:x,handleId:g,handleType:e}),b.setState({connectionClickStartHandle:{nodeId:x,type:e,id:g}});return}let ee=oi(N.target),re=n||F,{connection:U,isValid:L}=Ar.isValid(N.nativeEvent,{handle:{nodeId:x,id:g,type:e},connectionMode:z,fromNodeId:R.nodeId,fromHandleId:R.id||null,fromType:R.type,isValidConnection:re,flowId:q,doc:ee,lib:B,nodeLookup:J});L&&U&&V(U);let Y=structuredClone(G);delete Y.inProgress,Y.toPosition=Y.toHandle?Y.toHandle.position:null,I?.(N,Y),b.setState({connectionClickStartHandle:null})};return(0,A.jsx)("div",{"data-handleid":g,"data-nodeid":x,"data-handlepos":t,"data-id":`${h}-${x}-${g}-${e}`,className:pe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",m,c,{source:!y,target:y,connectable:r,connectablestart:o,connectableend:i,clickconnecting:E,connectingfrom:w,connectingto:k,valid:D,connectionindicator:r&&(!M||C)&&(M||H?i:o)}]),onMouseDown:$,onTouchStart:$,onClick:_?v:void 0,ref:p,...u,children:l})}var ct=(0,O.memo)(gc(Sx));function Cx({data:e,isConnectable:t,sourcePosition:n=X.Bottom}){return(0,A.jsxs)(A.Fragment,{children:[e?.label,(0,A.jsx)(ct,{type:"source",position:n,isConnectable:t})]})}function Mx({data:e,isConnectable:t,targetPosition:n=X.Top,sourcePosition:r=X.Bottom}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ct,{type:"target",position:n,isConnectable:t}),e?.label,(0,A.jsx)(ct,{type:"source",position:r,isConnectable:t})]})}function Ix(){return null}function Px({data:e,isConnectable:t,targetPosition:n=X.Top}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ct,{type:"target",position:n,isConnectable:t}),e?.label]})}var Tr={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Kl={input:Cx,default:Mx,output:Px,group:Ix};function Ax(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Ox=e=>{let{width:t,height:n,x:r,y:o}=nn(e.nodeLookup,{filter:i=>!!i.selected});return{width:Pe(t)?t:null,height:Pe(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function Rx({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let r=fe(),{width:o,height:i,transformString:a,userSelectionActive:s}=le(Ox,he),l=bc(),c=(0,O.useRef)(null);(0,O.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!s&&o!==null&&i!==null;if(xc({nodeRef:c,disabled:!d}),!d)return null;let f=e?p=>{let g=r.getState().nodes.filter(y=>y.selected);e(p,g)}:void 0,u=p=>{Object.prototype.hasOwnProperty.call(Tr,p.key)&&(p.preventDefault(),l({direction:Tr[p.key],factor:p.shiftKey?4:1}))};return(0,A.jsx)("div",{className:pe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:a},children:(0,A.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:o,height:i}})})}var Ul=typeof window<"u"?window:void 0,zx=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function kc({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:s,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:g,panActivationKeyCode:y,zoomActivationKeyCode:b,elementsSelectable:x,zoomOnScroll:_,zoomOnPinch:m,panOnScroll:h,panOnScrollSpeed:w,panOnScrollMode:k,zoomOnDoubleClick:E,panOnDrag:C,autoPanOnSelection:M,defaultViewport:H,translateExtent:D,minZoom:V,maxZoom:$,preventScrolling:v,onSelectionContextMenu:N,noWheelClassName:S,noPanClassName:I,disableKeyboardA11y:R,onViewportChange:z,isControlledViewport:F}){let{nodesSelectionActive:B,userSelectionActive:q}=le(zx,he),J=Tn(c,{target:Ul}),G=Tn(y,{target:Ul}),ee=G||C,re=G||h,U=d&&ee!==!0,L=J||q||U;return ux({deleteKeyCode:l,multiSelectionKeyCode:g}),(0,A.jsx)(px,{onPaneContextMenu:i,elementsSelectable:x,zoomOnScroll:_,zoomOnPinch:m,panOnScroll:re,panActivationKeyPressed:G,panOnScrollSpeed:w,panOnScrollMode:k,zoomOnDoubleClick:E,panOnDrag:!J&&ee,defaultViewport:H,translateExtent:D,minZoom:V,maxZoom:$,zoomActivationKeyCode:b,preventScrolling:v,noWheelClassName:S,noPanClassName:I,onViewportChange:z,isControlledViewport:F,paneClickDistance:s,selectionOnDrag:U,children:(0,A.jsxs)(xx,{onSelectionStart:u,onSelectionEnd:p,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ee,autoPanOnSelection:M,isSelecting:!!L,selectionMode:f,selectionKeyPressed:J,paneClickDistance:s,selectionOnDrag:U,children:[e,B&&(0,A.jsx)(Rx,{onSelectionContextMenu:N,noPanClassName:I,disableKeyboardA11y:R})]})})}kc.displayName="FlowRenderer";var Dx=(0,O.memo)(kc),Tx=e=>t=>e?wr(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function Lx(e){return le((0,O.useCallback)(Tx(e),[e]),he)}var $x=e=>e.updateNodeInternals;function Hx(){let e=le($x),[t]=(0,O.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let r=new Map;n.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,O.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function Vx({node:e,nodeType:t,hasDimensions:n,resizeObserver:r}){let o=fe(),i=(0,O.useRef)(null),a=(0,O.useRef)(null),s=(0,O.useRef)(e.sourcePosition),l=(0,O.useRef)(e.targetPosition),c=(0,O.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,O.useEffect)(()=>{i.current&&!e.hidden&&(!d||a.current!==i.current)&&(a.current&&r?.unobserve(a.current),r?.observe(i.current),a.current=i.current)},[d,e.hidden]),(0,O.useEffect)(()=>()=>{a.current&&(r?.unobserve(a.current),a.current=null)},[]),(0,O.useEffect)(()=>{if(i.current){let f=c.current!==t,u=s.current!==e.sourcePosition,p=l.current!==e.targetPosition;(f||u||p)&&(c.current=t,s.current=e.sourcePosition,l.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function Bx({id:e,onClick:t,onMouseEnter:n,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:a,nodesDraggable:s,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:p,disableKeyboardA11y:g,rfId:y,nodeTypes:b,nodeClickDistance:x,onError:_}){let{node:m,internals:h,isParent:w}=le(L=>{let Y=L.nodeLookup.get(e),ne=L.parentLookup.has(e);return{node:Y,internals:Y.internals,isParent:ne}},he),k=m.type||"default",E=b?.[k]||Kl[k];E===void 0&&(_?.("003",Ie.error003(k)),k="default",E=b?.default||Kl.default);let C=!!(m.draggable||s&&typeof m.draggable>"u"),M=!!(m.selectable||l&&typeof m.selectable>"u"),H=!!(m.connectable||c&&typeof m.connectable>"u"),D=!!(m.focusable||d&&typeof m.focusable>"u"),V=fe(),$=ei(m),v=Vx({node:m,nodeType:k,hasDimensions:$,resizeObserver:f}),N=xc({nodeRef:v,disabled:m.hidden||!C,noDragClassName:u,handleSelector:m.dragHandle,nodeId:e,isSelectable:M,nodeClickDistance:x}),S=bc();if(m.hidden)return null;let I=Oe(m),R=Ax(m),z=M||C||t||n||r||o,F=n?L=>n(L,{...h.userNode}):void 0,B=r?L=>r(L,{...h.userNode}):void 0,q=o?L=>o(L,{...h.userNode}):void 0,J=i?L=>i(L,{...h.userNode}):void 0,G=a?L=>a(L,{...h.userNode}):void 0,ee=L=>{let{selectNodesOnDrag:Y,nodeDragThreshold:ne}=V.getState();M&&(!Y||!C||ne>0)&&yi({id:e,store:V,nodeRef:v}),t&&t(L,{...h.userNode})},re=L=>{if(!(ii(L.nativeEvent)||g)){if(qo.includes(L.key)&&M){let Y=L.key==="Escape";yi({id:e,store:V,unselect:Y,nodeRef:v})}else if(C&&m.selected&&Object.prototype.hasOwnProperty.call(Tr,L.key)){L.preventDefault();let{ariaLabelConfig:Y}=V.getState();V.setState({ariaLiveMessage:Y["node.a11yDescription.ariaLiveMessage"]({direction:L.key.replace("Arrow","").toLowerCase(),x:~~h.positionAbsolute.x,y:~~h.positionAbsolute.y})}),S({direction:Tr[L.key],factor:L.shiftKey?4:1})}}},U=()=>{if(g||!v.current?.matches(":focus-visible"))return;let{transform:L,width:Y,height:ne,autoPanOnNodeFocus:te,setCenter:Z}=V.getState();if(!te)return;wr(new Map([[e,m]]),{x:0,y:0,width:Y,height:ne},L,!0).length>0||Z(m.position.x+I.width/2,m.position.y+I.height/2,{zoom:L[2]})};return(0,A.jsx)("div",{className:pe(["react-flow__node",`react-flow__node-${k}`,{[p]:C},m.className,{selected:m.selected,selectable:M,parent:w,draggable:C,dragging:N}]),ref:v,style:{zIndex:h.z,transform:`translate(${h.positionAbsolute.x}px,${h.positionAbsolute.y}px)`,pointerEvents:z?"all":"none",visibility:$?"visible":"hidden",...m.style,...R},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:B,onMouseLeave:q,onContextMenu:J,onClick:ee,onDoubleClick:G,onKeyDown:D?re:void 0,tabIndex:D?0:void 0,onFocus:D?U:void 0,role:m.ariaRole??(D?"group":void 0),"aria-roledescription":"node","aria-describedby":g?void 0:`${uc}-${y}`,"aria-label":m.ariaLabel,...m.domAttributes,children:(0,A.jsx)(wx,{value:e,children:(0,A.jsx)(E,{id:e,data:m.data,type:k,positionAbsoluteX:h.positionAbsolute.x,positionAbsoluteY:h.positionAbsolute.y,selected:m.selected??!1,selectable:M,draggable:C,deletable:m.deletable??!0,isConnectable:H,sourcePosition:m.sourcePosition,targetPosition:m.targetPosition,dragging:N,dragHandle:m.dragHandle,zIndex:h.z,parentId:m.parentId,...I})})})}var Fx=(0,O.memo)(Bx),jx=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function _c(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,onError:o}=le(jx,he),i=Lx(e.onlyRenderVisibleElements),a=Hx();return(0,A.jsx)("div",{className:"react-flow__nodes",style:Hr,children:i.map(s=>(0,A.jsx)(Fx,{id:s,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},s))})}_c.displayName="NodeRenderer";var qx=(0,O.memo)(_c);function Wx(e){return le((0,O.useCallback)(n=>{if(!e)return n.edges.map(o=>o.id);let r=[];if(n.width&&n.height)for(let o of n.edges){let i=n.nodeLookup.get(o.source),a=n.nodeLookup.get(o.target);i&&a&&tl({sourceNode:i,targetNode:a,width:n.width,height:n.height,transform:n.transform})&&r.push(o.id)}return r},[e]),he)}var Yx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,A.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Gx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,A.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Ql={[Jt.Arrow]:Yx,[Jt.ArrowClosed]:Gx};function Xx(e){let t=fe();return(0,O.useMemo)(()=>Object.prototype.hasOwnProperty.call(Ql,e)?Ql[e]:(t.getState().onError?.("009",Ie.error009(e)),null),[e])}var Zx=({id:e,type:t,color:n,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:s="auto-start-reverse"})=>{let l=Xx(t);return l?(0,A.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:s,refX:"0",refY:"0",children:(0,A.jsx)(l,{color:n,strokeWidth:a})}):null},Ec=({defaultColor:e,rfId:t})=>{let n=le(i=>i.edges),r=le(i=>i.defaultEdgeOptions),o=(0,O.useMemo)(()=>ol(n,{id:t,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[n,r,t,e]);return o.length?(0,A.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,A.jsx)("defs",{children:o.map(i=>(0,A.jsx)(Zx,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Ec.displayName="MarkerDefinitions";var Kx=(0,O.memo)(Ec);function Nc({x:e,y:t,label:n,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:s=2,children:l,className:c,...d}){let[f,u]=(0,O.useState)({x:1,y:0,width:0,height:0}),p=pe(["react-flow__edge-textwrapper",c]),g=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(g.current){let y=g.current.getBBox();u({x:y.x,y:y.y,width:y.width,height:y.height})}},[n]),n?(0,A.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:p,visibility:f.width?"visible":"hidden",...d,children:[o&&(0,A.jsx)("rect",{width:f.width+2*a[0],x:-a[0],y:-a[1],height:f.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:s,ry:s}),(0,A.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:g,style:r,children:n}),l]}):null}Nc.displayName="EdgeText";var Ux=(0,O.memo)(Nc);function dn({path:e,labelX:t,labelY:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{...d,d:e,fill:"none",className:pe(["react-flow__edge-path",d.className])}),c?(0,A.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,r&&Pe(t)&&Pe(n)?(0,A.jsx)(Ux,{x:t,y:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l}):null]})}function Jl({pos:e,x1:t,y1:n,x2:r,y2:o}){return e===X.Left||e===X.Right?[.5*(t+r),n]:[t,.5*(n+o)]}function Sc({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top}){let[a,s]=Jl({pos:n,x1:e,y1:t,x2:r,y2:o}),[l,c]=Jl({pos:i,x1:r,y1:o,x2:e,y2:t}),[d,f,u,p]=Nr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:a,sourceControlY:s,targetControlX:l,targetControlY:c});return[`M${e},${t} C${a},${s} ${l},${c} ${r},${o}`,d,f,u,p]}function Cc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a,targetPosition:s,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:y,markerStart:b,interactionWidth:x})=>{let[_,m,h]=Sc({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s}),w=e.isInternal?void 0:t;return(0,A.jsx)(dn,{id:w,path:_,labelX:m,labelY:h,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:y,markerStart:b,interactionWidth:x})})}var Qx=Cc({isInternal:!1}),Mc=Cc({isInternal:!0});Qx.displayName="SimpleBezierEdge";Mc.displayName="SimpleBezierEdgeInternal";function Ic(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:p=X.Bottom,targetPosition:g=X.Top,markerEnd:y,markerStart:b,pathOptions:x,interactionWidth:_})=>{let[m,h,w]=Dn({sourceX:n,sourceY:r,sourcePosition:p,targetX:o,targetY:i,targetPosition:g,borderRadius:x?.borderRadius,offset:x?.offset,stepPosition:x?.stepPosition}),k=e.isInternal?void 0:t;return(0,A.jsx)(dn,{id:k,path:m,labelX:h,labelY:w,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:y,markerStart:b,interactionWidth:_})})}var Pc=Ic({isInternal:!1}),Ac=Ic({isInternal:!0});Pc.displayName="SmoothStepEdge";Ac.displayName="SmoothStepEdgeInternal";function Oc(e){return(0,O.memo)(({id:t,...n})=>{let r=e.isInternal?void 0:t;return(0,A.jsx)(Pc,{...n,id:r,pathOptions:(0,O.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Jx=Oc({isInternal:!1}),Rc=Oc({isInternal:!0});Jx.displayName="StepEdge";Rc.displayName="StepEdgeInternal";function zc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:g,interactionWidth:y})=>{let[b,x,_]=Cr({sourceX:n,sourceY:r,targetX:o,targetY:i}),m=e.isInternal?void 0:t;return(0,A.jsx)(dn,{id:m,path:b,labelX:x,labelY:_,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:p,markerStart:g,interactionWidth:y})})}var eb=zc({isInternal:!1}),Dc=zc({isInternal:!0});eb.displayName="StraightEdge";Dc.displayName="StraightEdgeInternal";function Tc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a=X.Bottom,targetPosition:s=X.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:y,markerStart:b,pathOptions:x,interactionWidth:_})=>{let[m,h,w]=Sr({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s,curvature:x?.curvature}),k=e.isInternal?void 0:t;return(0,A.jsx)(dn,{id:k,path:m,labelX:h,labelY:w,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:p,style:g,markerEnd:y,markerStart:b,interactionWidth:_})})}var tb=Tc({isInternal:!1}),Lc=Tc({isInternal:!0});tb.displayName="BezierEdge";Lc.displayName="BezierEdgeInternal";var ec={default:Lc,straight:Dc,step:Rc,smoothstep:Ac,simplebezier:Mc},tc={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},nb=(e,t,n)=>n===X.Left?e-t:n===X.Right?e+t:e,rb=(e,t,n)=>n===X.Top?e-t:n===X.Bottom?e+t:e,nc="react-flow__edgeupdater";function rc({position:e,centerX:t,centerY:n,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:a,type:s}){return(0,A.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:a,className:pe([nc,`${nc}-${s}`]),cx:nb(t,r,e),cy:rb(n,r,e),r,stroke:"transparent",fill:"transparent"})}function ob({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:r,sourceY:o,targetX:i,targetY:a,sourcePosition:s,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:p}){let g=fe(),y=(h,w)=>{if(h.button!==0)return;let{autoPanOnConnect:k,domNode:E,connectionMode:C,connectionRadius:M,lib:H,onConnectStart:D,cancelConnection:V,nodeLookup:$,rfId:v,panBy:N,updateConnection:S}=g.getState(),I=w.type==="target",R=(B,q)=>{u(!1),f?.(B,n,w.type,q)},z=B=>c?.(n,B),F=(B,q)=>{u(!0),d?.(h,n,w.type),D?.(B,q)};Ar.onPointerDown(h.nativeEvent,{autoPanOnConnect:k,connectionMode:C,connectionRadius:M,domNode:E,handleId:w.id,nodeId:w.nodeId,nodeLookup:$,isTarget:I,edgeUpdaterType:w.type,lib:H,flowId:v,cancelConnection:V,panBy:N,isValidConnection:(...B)=>g.getState().isValidConnection?.(...B)??!0,onConnect:z,onConnectStart:F,onConnectEnd:(...B)=>g.getState().onConnectEnd?.(...B),onReconnectEnd:R,updateConnection:S,getTransform:()=>g.getState().transform,getFromHandle:()=>g.getState().connection.fromHandle,dragThreshold:g.getState().connectionDragThreshold,handleDomNode:h.currentTarget})},b=h=>y(h,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),x=h=>y(h,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),_=()=>p(!0),m=()=>p(!1);return(0,A.jsxs)(A.Fragment,{children:[(e===!0||e==="source")&&(0,A.jsx)(rc,{position:s,centerX:r,centerY:o,radius:t,onMouseDown:b,onMouseEnter:_,onMouseOut:m,type:"source"}),(e===!0||e==="target")&&(0,A.jsx)(rc,{position:l,centerX:i,centerY:a,radius:t,onMouseDown:x,onMouseEnter:_,onMouseOut:m,type:"target"})]})}function ib({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,rfId:g,edgeTypes:y,noPanClassName:b,onError:x,disableKeyboardA11y:_}){let m=le(Z=>Z.edgeLookup.get(e)),h=le(Z=>Z.defaultEdgeOptions);m=h?{...h,...m}:m;let w=m.type||"default",k=y?.[w]||ec[w];k===void 0&&(x?.("011",Ie.error011(w)),w="default",k=y?.default||ec.default);let E=!!(m.focusable||t&&typeof m.focusable>"u"),C=typeof f<"u"&&(m.reconnectable||n&&typeof m.reconnectable>"u"),M=!!(m.selectable||r&&typeof m.selectable>"u"),H=(0,O.useRef)(null),[D,V]=(0,O.useState)(!1),[$,v]=(0,O.useState)(!1),N=fe(),{zIndex:S=m.zIndex,sourceX:I,sourceY:R,targetX:z,targetY:F,sourcePosition:B,targetPosition:q}=le((0,O.useCallback)(Z=>{let K=Z.nodeLookup.get(m.source),oe=Z.nodeLookup.get(m.target);if(!K||!oe)return tc;let ie=rl({id:e,sourceNode:K,targetNode:oe,sourceHandle:m.sourceHandle||null,targetHandle:m.targetHandle||null,connectionMode:Z.connectionMode,onError:x}),ce=el({selected:m.selected,zIndex:m.zIndex,sourceNode:K,targetNode:oe,elevateOnSelect:Z.elevateEdgesOnSelect,zIndexMode:Z.zIndexMode});return{...ie||tc,zIndex:ce}},[m.source,m.target,m.sourceHandle,m.targetHandle,m.selected,m.zIndex,x]),he),J=(0,O.useMemo)(()=>m.markerStart?`url('#${Mr(m.markerStart,g)}')`:void 0,[m.markerStart,g]),G=(0,O.useMemo)(()=>m.markerEnd?`url('#${Mr(m.markerEnd,g)}')`:void 0,[m.markerEnd,g]);if(m.hidden||I===null||R===null||z===null||F===null)return null;let ee=Z=>{let{addSelectedEdges:K,unselectNodesAndEdges:oe,multiSelectionActive:ie}=N.getState();M&&(N.setState({nodesSelectionActive:!1}),m.selected&&ie?(oe({nodes:[],edges:[m]}),H.current?.blur()):K([e])),o&&o(Z,m)},re=i?Z=>{i(Z,{...m})}:void 0,U=a?Z=>{a(Z,{...m})}:void 0,L=s?Z=>{s(Z,{...m})}:void 0,Y=l?Z=>{l(Z,{...m})}:void 0,ne=c?Z=>{c(Z,{...m})}:void 0,te=Z=>{if(!_&&qo.includes(Z.key)&&M){let{unselectNodesAndEdges:K,addSelectedEdges:oe}=N.getState();Z.key==="Escape"?(H.current?.blur(),K({edges:[m]})):oe([e])}};return(0,A.jsx)("svg",{style:{zIndex:S},children:(0,A.jsxs)("g",{className:pe(["react-flow__edge",`react-flow__edge-${w}`,m.className,b,{selected:m.selected,animated:m.animated,inactive:!M&&!o,updating:D,selectable:M}]),onClick:ee,onDoubleClick:re,onContextMenu:U,onMouseEnter:L,onMouseMove:Y,onMouseLeave:ne,onKeyDown:E?te:void 0,tabIndex:E?0:void 0,role:m.ariaRole??(E?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":m.ariaLabel===null?void 0:m.ariaLabel||`Edge from ${m.source} to ${m.target}`,"aria-describedby":E?`${fc}-${g}`:void 0,ref:H,...m.domAttributes,children:[!$&&(0,A.jsx)(k,{id:e,source:m.source,target:m.target,type:m.type,selected:m.selected,animated:m.animated,selectable:M,deletable:m.deletable??!0,label:m.label,labelStyle:m.labelStyle,labelShowBg:m.labelShowBg,labelBgStyle:m.labelBgStyle,labelBgPadding:m.labelBgPadding,labelBgBorderRadius:m.labelBgBorderRadius,sourceX:I,sourceY:R,targetX:z,targetY:F,sourcePosition:B,targetPosition:q,data:m.data,style:m.style,sourceHandleId:m.sourceHandle,targetHandleId:m.targetHandle,markerStart:J,markerEnd:G,pathOptions:"pathOptions"in m?m.pathOptions:void 0,interactionWidth:m.interactionWidth}),C&&(0,A.jsx)(ob,{edge:m,isReconnectable:C,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:p,sourceX:I,sourceY:R,targetX:z,targetY:F,sourcePosition:B,targetPosition:q,setUpdateHover:V,setReconnecting:v})]})})}var ab=(0,O.memo)(ib),sb=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function $c({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:s,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:p,onReconnectEnd:g,disableKeyboardA11y:y}){let{edgesFocusable:b,edgesReconnectable:x,elementsSelectable:_,onError:m}=le(sb,he),h=Wx(t);return(0,A.jsxs)("div",{className:"react-flow__edges",children:[(0,A.jsx)(Kx,{defaultColor:e,rfId:n}),h.map(w=>(0,A.jsx)(ab,{id:w,edgesFocusable:b,edgesReconnectable:x,elementsSelectable:_,noPanClassName:o,onReconnect:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:p,onReconnectEnd:g,rfId:n,onError:m,edgeTypes:r,disableKeyboardA11y:y},w))]})}$c.displayName="EdgeRenderer";var lb=(0,O.memo)($c),oc=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function cb({children:e}){let t=fe(),n=(0,O.useRef)(null),[r]=(0,O.useState)(()=>t.getState().transform);return mc(()=>{let o=null,i=()=>{let a=t.getState().transform;o&&a[0]===o[0]&&a[1]===o[1]&&a[2]===o[2]||(o=a,n.current&&(n.current.style.transform=oc(a)))};return i(),t.subscribe(i)},[t]),(0,A.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:oc(r)},children:e})}function db(e){let t=Ln(),n=(0,O.useRef)(!1);(0,O.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var ub=e=>e.panZoom?.syncViewport;function fb(e){let t=le(ub),n=fe();return(0,O.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ic(e){return e.connection.inProgress?{...e.connection,to:an(e.connection.to,e.transform)}:{...e.connection}}function hb(e){return e?n=>{let r=ic(n);return e(r)}:ic}function pb(e){let t=hb(e);return le(t,he)}var gb=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function mb({containerStyle:e,style:t,type:n,component:r}){let{nodesConnectable:o,width:i,height:a,isValid:s,inProgress:l}=le(gb,he);return!(i&&o&&l)?null:(0,A.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,A.jsx)("g",{className:pe(["react-flow__connection",ri(s)]),children:(0,A.jsx)(Hc,{style:t,type:n,CustomComponent:r,isValid:s})})})}var Hc=({style:e,type:t=Ze.Bezier,CustomComponent:n,isValid:r})=>{let{inProgress:o,from:i,fromNode:a,fromHandle:s,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:p}=pb();if(!o)return;if(n)return(0,A.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:a,fromHandle:s,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:ri(r),toNode:d,toHandle:f,pointer:p});let g="",y={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ze.Bezier:[g]=Sr(y);break;case Ze.SimpleBezier:[g]=Sc(y);break;case Ze.Step:[g]=Dn({...y,borderRadius:0});break;case Ze.SmoothStep:[g]=Dn(y);break;default:[g]=Cr(y)}return(0,A.jsx)("path",{d:g,fill:"none",className:"react-flow__connection-path",style:e})};Hc.displayName="ConnectionLine";var yb={};function ac(e=yb){let t=(0,O.useRef)(e),n=fe();(0,O.useEffect)(()=>{},[e])}function xb(){let e=fe(),t=(0,O.useRef)(!1);(0,O.useEffect)(()=>{},[])}function Vc({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:p,connectionLineType:g,connectionLineStyle:y,connectionLineComponent:b,connectionLineContainerStyle:x,selectionKeyCode:_,selectionOnDrag:m,selectionMode:h,multiSelectionKeyCode:w,panActivationKeyCode:k,zoomActivationKeyCode:E,deleteKeyCode:C,onlyRenderVisibleElements:M,elementsSelectable:H,defaultViewport:D,translateExtent:V,minZoom:$,maxZoom:v,preventScrolling:N,defaultMarkerColor:S,zoomOnScroll:I,zoomOnPinch:R,panOnScroll:z,panOnScrollSpeed:F,panOnScrollMode:B,zoomOnDoubleClick:q,panOnDrag:J,autoPanOnSelection:G,onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:L,onPaneScroll:Y,onPaneContextMenu:ne,paneClickDistance:te,nodeClickDistance:Z,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:be,onReconnect:Qe,onReconnectStart:je,onReconnectEnd:qe,noDragClassName:Je,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,nodeExtent:Te,rfId:et,viewport:tt,onViewportChange:Et,nodesDraggable:Xr}){return ac(e),ac(t),xb(),db(n),fb(tt),(0,A.jsx)(Dx,{onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:L,onPaneContextMenu:ne,onPaneScroll:Y,paneClickDistance:te,deleteKeyCode:C,selectionKeyCode:_,selectionOnDrag:m,selectionMode:h,onSelectionStart:u,onSelectionEnd:p,multiSelectionKeyCode:w,panActivationKeyCode:k,zoomActivationKeyCode:E,elementsSelectable:H,zoomOnScroll:I,zoomOnPinch:R,zoomOnDoubleClick:q,panOnScroll:z,panOnScrollSpeed:F,panOnScrollMode:B,panOnDrag:J,autoPanOnSelection:G,defaultViewport:D,translateExtent:V,minZoom:$,maxZoom:v,onSelectionContextMenu:f,preventScrolling:N,noDragClassName:Je,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,onViewportChange:Et,isControlledViewport:!!tt,children:(0,A.jsxs)(cb,{children:[(0,A.jsx)(lb,{edgeTypes:t,onEdgeClick:o,onEdgeDoubleClick:a,onReconnect:Qe,onReconnectStart:je,onReconnectEnd:qe,onlyRenderVisibleElements:M,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:be,defaultMarkerColor:S,noPanClassName:kt,disableKeyboardA11y:_t,rfId:et}),(0,A.jsx)(mb,{style:y,type:g,component:b,containerStyle:x}),(0,A.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,A.jsx)(qx,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Z,onlyRenderVisibleElements:M,noPanClassName:kt,noDragClassName:Je,disableKeyboardA11y:_t,nodeExtent:Te,rfId:et,nodesDraggable:Xr}),(0,A.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Vc.displayName="GraphView";var bb=(0,O.memo)(Vc),wb=Jo("React Flow","https://reactflow.dev/"),sc=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let p=new Map,g=new Map,y=new Map,b=new Map,x=r??t??[],_=n??e??[],m=d??[0,0],h=f??tn;fi(y,b,x);let{nodesInitialized:w}=Ir(_,p,g,{nodeOrigin:m,nodeExtent:h,zIndexMode:u}),k=[0,0,1];if(a&&o&&i){let E=nn(p,{filter:D=>!!((D.width||D.initialWidth)&&(D.height||D.initialHeight))}),{x:C,y:M,zoom:H}=zn(E,o,i,l,c,s?.padding??.1);k=[C,M,H]}return{rfId:"1",width:o??0,height:i??0,transform:k,nodes:_,nodesInitialized:w,nodeLookup:p,parentLookup:g,edges:x,edgeLookup:b,connectionLookup:y,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:tn,nodeExtent:h,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:yt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:m,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:s,fitViewResolver:null,connection:{...Yo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:wb,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Wo,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},vb=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Tl((p,g)=>{async function y(){let{nodeLookup:b,panZoom:x,fitViewOptions:_,fitViewResolver:m,width:h,height:w,minZoom:k,maxZoom:E}=g();x&&(await Xs({nodes:b,width:h,height:w,panZoom:x,minZoom:k,maxZoom:E},_),m?.resolve(!0),p({fitViewResolver:null}))}return{...sc({nodes:e,edges:t,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:r,zIndexMode:u}),setNodes:b=>{let{nodeLookup:x,parentLookup:_,nodeOrigin:m,nodeExtent:h,elevateNodesOnSelect:w,fitViewQueued:k,zIndexMode:E,nodesSelectionActive:C}=g(),{nodesInitialized:M,hasSelectedNodes:H}=Ir(b,x,_,{nodeOrigin:m,nodeExtent:h,elevateNodesOnSelect:w,checkEquality:!0,zIndexMode:E}),D=C&&H;k&&M?(y(),p({nodes:b,nodesInitialized:M,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:D})):p({nodes:b,nodesInitialized:M,nodesSelectionActive:D})},setEdges:b=>{let{connectionLookup:x,edgeLookup:_}=g();fi(x,_,b),p({edges:b})},setDefaultNodesAndEdges:(b,x)=>{if(b){let{setNodes:_}=g();_(b),p({hasDefaultNodes:!0})}if(x){let{setEdges:_}=g();_(x),p({hasDefaultEdges:!0})}},updateNodeInternals:b=>{let{triggerNodeChanges:x,nodeLookup:_,parentLookup:m,domNode:h,nodeOrigin:w,nodeExtent:k,debug:E,fitViewQueued:C,zIndexMode:M}=g(),{changes:H,updatedInternals:D}=ll(b,_,m,h,w,k,M);D&&(al(_,m,{nodeOrigin:w,nodeExtent:k,zIndexMode:M}),C?(y(),p({fitViewQueued:!1,fitViewOptions:void 0})):p({}),H?.length>0&&(E&&console.log("React Flow: trigger node changes",H),x?.(H)))},updateNodePositions:(b,x=!1)=>{let _=[],m=[],{nodeLookup:h,triggerNodeChanges:w,connection:k,updateConnection:E,onNodesChangeMiddlewareMap:C}=g();for(let[M,H]of b){let D=h.get(M),V=!!(D?.expandParent&&D?.parentId&&H?.position),$={id:M,type:"position",position:V?{x:Math.max(0,H.position.x),y:Math.max(0,H.position.y)}:H.position,dragging:x};if(D&&k.inProgress&&k.fromNode.id===D.id){let v=xt(D,k.fromHandle,X.Left,!0);E({...k,from:v})}V&&D.parentId&&_.push({id:M,parentId:D.parentId,rect:{...H.internals.positionAbsolute,width:H.measured.width??0,height:H.measured.height??0}}),m.push($)}if(_.length>0){let{parentLookup:M,nodeOrigin:H}=g(),D=Pr(_,h,M,H);m.push(...D)}for(let M of C.values())m=M(m);w(m)},triggerNodeChanges:b=>{let{onNodesChange:x,setNodes:_,nodes:m,hasDefaultNodes:h,debug:w}=g();if(b?.length){if(h){let k=xi(b,m);_(k)}w&&console.log("React Flow: trigger node changes",b),x?.(b)}},triggerEdgeChanges:b=>{let{onEdgesChange:x,setEdges:_,edges:m,hasDefaultEdges:h,debug:w}=g();if(b?.length){if(h){let k=nx(b,m);_(k)}w&&console.log("React Flow: trigger edge changes",b),x?.(b)}},addSelectedNodes:b=>{let{multiSelectionActive:x,edgeLookup:_,nodeLookup:m,triggerNodeChanges:h,triggerEdgeChanges:w}=g();if(x){let k=b.map(E=>Ht(E,!0));h(k);return}h(cn(m,new Set([...b]))),w(cn(_))},addSelectedEdges:b=>{let{multiSelectionActive:x,edgeLookup:_,nodeLookup:m,triggerNodeChanges:h,triggerEdgeChanges:w}=g();if(x){let k=b.map(E=>Ht(E,!0));w(k);return}w(cn(_,new Set([...b]))),h(cn(m,new Set))},unselectNodesAndEdges:({nodes:b,edges:x}={})=>{let{edges:_,nodes:m,nodeLookup:h,triggerNodeChanges:w,triggerEdgeChanges:k}=g(),E=b||m,C=x||_,M=[];for(let D of E)D.selected&&M.push(Ht(D.id,!1));let H=[];for(let D of C)D.selected&&H.push(Ht(D.id,!1));w(M),k(H)},setMinZoom:b=>{let{panZoom:x,maxZoom:_}=g();x?.setScaleExtent([b,_]),p({minZoom:b})},setMaxZoom:b=>{let{panZoom:x,minZoom:_}=g();x?.setScaleExtent([_,b]),p({maxZoom:b})},setTranslateExtent:b=>{g().panZoom?.setTranslateExtent(b),p({translateExtent:b})},resetSelectedElements:()=>{let{edges:b,nodes:x,triggerNodeChanges:_,triggerEdgeChanges:m,elementsSelectable:h}=g();if(!h)return;let w=x.reduce((E,C)=>C.selected?[...E,Ht(C.id,!1)]:E,[]),k=b.reduce((E,C)=>C.selected?[...E,Ht(C.id,!1)]:E,[]);_(w),m(k)},setNodeExtent:b=>{let{nodes:x,nodeLookup:_,parentLookup:m,nodeOrigin:h,elevateNodesOnSelect:w,nodeExtent:k,zIndexMode:E}=g();b[0][0]===k[0][0]&&b[0][1]===k[0][1]&&b[1][0]===k[1][0]&&b[1][1]===k[1][1]||(Ir(x,_,m,{nodeOrigin:h,nodeExtent:b,elevateNodesOnSelect:w,checkEquality:!1,zIndexMode:E}),p({nodeExtent:b}))},panBy:b=>{let{transform:x,width:_,height:m,panZoom:h,translateExtent:w}=g();return cl({delta:b,panZoom:h,transform:x,translateExtent:w,width:_,height:m})},setCenter:async(b,x,_)=>{let{width:m,height:h,maxZoom:w,panZoom:k}=g();if(!k)return!1;let E=typeof _?.zoom<"u"?_.zoom:w;return await k.setViewport({x:m/2-b*E,y:h/2-x*E,zoom:E},{duration:_?.duration,ease:_?.ease,interpolate:_?.interpolate}),!0},cancelConnection:()=>{p({connection:{...Yo}})},updateConnection:b=>{p({connection:b})},reset:()=>p({...sc()})}},Object.is);function wi({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:a,initialMaxZoom:s,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:p}){let[g]=(0,O.useState)(()=>vb({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:c,minZoom:a,maxZoom:s,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,A.jsx)(T0,{value:g,children:(0,A.jsx)(sx,{children:(0,A.jsx)(kx,{children:p})})})}function kb({children:e,nodes:t,edges:n,defaultNodes:r,defaultEdges:o,width:i,height:a,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p}){return(0,O.useContext)(Lr)?(0,A.jsx)(A.Fragment,{children:e}):(0,A.jsx)(wi,{initialNodes:t,initialEdges:n,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:a,fitView:s,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:p,children:e})}var _b={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Eb({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:a,onNodeClick:s,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:p,onConnectStart:g,onConnectEnd:y,onClickConnectStart:b,onClickConnectEnd:x,onNodeMouseEnter:_,onNodeMouseMove:m,onNodeMouseLeave:h,onNodeContextMenu:w,onNodeDoubleClick:k,onNodeDragStart:E,onNodeDrag:C,onNodeDragStop:M,onNodesDelete:H,onEdgesDelete:D,onDelete:V,onSelectionChange:$,onSelectionDragStart:v,onSelectionDrag:N,onSelectionDragStop:S,onSelectionContextMenu:I,onSelectionStart:R,onSelectionEnd:z,onBeforeDelete:F,connectionMode:B,connectionLineType:q=Ze.Bezier,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,deleteKeyCode:re="Backspace",selectionKeyCode:U="Shift",selectionOnDrag:L=!1,selectionMode:Y=Dt.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:te=sn()?"Meta":"Control",zoomActivationKeyCode:Z=sn()?"Meta":"Control",snapToGrid:K,snapGrid:oe,onlyRenderVisibleElements:ie=!1,selectNodesOnDrag:ce,nodesDraggable:be,autoPanOnNodeFocus:Qe,nodesConnectable:je,nodesFocusable:qe,nodeOrigin:Je=hc,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t=!0,defaultViewport:Te=Z0,minZoom:et=.5,maxZoom:tt=2,translateExtent:Et=tn,preventScrolling:Xr=!0,nodeExtent:Zr,defaultMarkerColor:Rf="#b1b1b7",zoomOnScroll:zf=!0,zoomOnPinch:Df=!0,panOnScroll:Tf=!1,panOnScrollSpeed:Lf=.5,panOnScrollMode:$f=lt.Free,zoomOnDoubleClick:Hf=!0,panOnDrag:Vf=!0,onPaneClick:Bf,onPaneMouseEnter:Ff,onPaneMouseMove:jf,onPaneMouseLeave:qf,onPaneScroll:Wf,onPaneContextMenu:Yf,paneClickDistance:Gf=1,nodeClickDistance:Xf=0,children:Zf,onReconnect:Kf,onReconnectStart:Uf,onReconnectEnd:Qf,onEdgeContextMenu:Jf,onEdgeDoubleClick:eh,onEdgeMouseEnter:th,onEdgeMouseMove:nh,onEdgeMouseLeave:rh,reconnectRadius:oh=10,onNodesChange:ih,onEdgesChange:ah,noDragClassName:sh="nodrag",noWheelClassName:lh="nowheel",noPanClassName:la="nopan",fitView:ca,fitViewOptions:da,connectOnClick:ch,attributionPosition:dh,proOptions:uh,defaultEdgeOptions:fh,elevateNodesOnSelect:hh=!0,elevateEdgesOnSelect:ph=!1,disableKeyboardA11y:ua=!1,autoPanOnConnect:gh,autoPanOnNodeDrag:mh,autoPanOnSelection:yh=!0,autoPanSpeed:xh,connectionRadius:bh,isValidConnection:wh,onError:vh,style:kh,id:fa,nodeDragThreshold:_h,connectionDragThreshold:Eh,viewport:Nh,onViewportChange:Sh,width:Ch,height:Mh,colorMode:Ih="light",debug:Ph,onScroll:ha,ariaLabelConfig:Ah,zIndexMode:pa="basic",...Oh},Rh){let Kr=fa||"1",zh=J0(Ih),Dh=(0,O.useCallback)(ga=>{ga.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ha?.(ga)},[ha]);return(0,A.jsx)("div",{"data-testid":"rf__wrapper",...Oh,onScroll:Dh,style:{...kh,..._b},ref:Rh,className:pe(["react-flow",o,zh]),id:fa,role:"application",children:(0,A.jsxs)(kb,{nodes:e,edges:t,width:Ch,height:Mh,fitView:ca,fitViewOptions:da,minZoom:et,maxZoom:tt,nodeOrigin:Je,nodeExtent:Zr,zIndexMode:pa,children:[(0,A.jsx)(Q0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:p,onConnectStart:g,onConnectEnd:y,onClickConnectStart:b,onClickConnectEnd:x,nodesDraggable:be,autoPanOnNodeFocus:Qe,nodesConnectable:je,nodesFocusable:qe,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t,elevateNodesOnSelect:hh,elevateEdgesOnSelect:ph,minZoom:et,maxZoom:tt,nodeExtent:Zr,onNodesChange:ih,onEdgesChange:ah,snapToGrid:K,snapGrid:oe,connectionMode:B,translateExtent:Et,connectOnClick:ch,defaultEdgeOptions:fh,fitView:ca,fitViewOptions:da,onNodesDelete:H,onEdgesDelete:D,onDelete:V,onNodeDragStart:E,onNodeDrag:C,onNodeDragStop:M,onSelectionDrag:N,onSelectionDragStart:v,onSelectionDragStop:S,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:la,nodeOrigin:Je,rfId:Kr,autoPanOnConnect:gh,autoPanOnNodeDrag:mh,autoPanSpeed:xh,onError:vh,connectionRadius:bh,isValidConnection:wh,selectNodesOnDrag:ce,nodeDragThreshold:_h,connectionDragThreshold:Eh,onBeforeDelete:F,debug:Ph,ariaLabelConfig:Ah,zIndexMode:pa}),(0,A.jsx)(bb,{onInit:c,onNodeClick:s,onEdgeClick:l,onNodeMouseEnter:_,onNodeMouseMove:m,onNodeMouseLeave:h,onNodeContextMenu:w,onNodeDoubleClick:k,nodeTypes:i,edgeTypes:a,connectionLineType:q,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,selectionKeyCode:U,selectionOnDrag:L,selectionMode:Y,deleteKeyCode:re,multiSelectionKeyCode:te,panActivationKeyCode:ne,zoomActivationKeyCode:Z,onlyRenderVisibleElements:ie,defaultViewport:Te,translateExtent:Et,minZoom:et,maxZoom:tt,preventScrolling:Xr,zoomOnScroll:zf,zoomOnPinch:Df,zoomOnDoubleClick:Hf,panOnScroll:Tf,panOnScrollSpeed:Lf,panOnScrollMode:$f,panOnDrag:Vf,autoPanOnSelection:yh,onPaneClick:Bf,onPaneMouseEnter:Ff,onPaneMouseMove:jf,onPaneMouseLeave:qf,onPaneScroll:Wf,onPaneContextMenu:Yf,paneClickDistance:Gf,nodeClickDistance:Xf,onSelectionContextMenu:I,onSelectionStart:R,onSelectionEnd:z,onReconnect:Kf,onReconnectStart:Uf,onReconnectEnd:Qf,onEdgeContextMenu:Jf,onEdgeDoubleClick:eh,onEdgeMouseEnter:th,onEdgeMouseMove:nh,onEdgeMouseLeave:rh,reconnectRadius:oh,defaultMarkerColor:Rf,noDragClassName:sh,noWheelClassName:lh,noPanClassName:la,rfId:Kr,disableKeyboardA11y:ua,nodeExtent:Zr,viewport:Nh,onViewportChange:Sh,nodesDraggable:be}),(0,A.jsx)(X0,{onSelectionChange:$}),Zf,(0,A.jsx)(j0,{proOptions:uh,position:dh}),(0,A.jsx)(F0,{rfId:Kr,disableKeyboardA11y:ua})]})})}var Bc=gc(Eb),Nb=e=>e.domNode?.querySelector(".react-flow__edgelabel-renderer");function Fc({children:e}){let t=le(Nb);return t?(0,cc.createPortal)(e,t):null}var vE=Ie.error014();function Sb({dimensions:e,lineWidth:t,variant:n,className:r}){return(0,A.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:pe(["react-flow__background-pattern",n,r])})}function Cb({radius:e,className:t}){return(0,A.jsx)("circle",{cx:e,cy:e,r:e,className:pe(["react-flow__background-pattern","dots",t])})}var Ke;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ke||(Ke={}));var Mb={[Ke.Dots]:1,[Ke.Lines]:1,[Ke.Cross]:6},Ib=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function jc({id:e,variant:t=Ke.Dots,gap:n=20,size:r,lineWidth:o=1,offset:i=0,color:a,bgColor:s,style:l,className:c,patternClassName:d}){let f=(0,O.useRef)(null),{transform:u,patternId:p}=le(Ib,he),g=r||Mb[t],y=t===Ke.Dots,b=t===Ke.Cross,x=Array.isArray(n)?n:[n,n],_=[x[0]*u[2]||1,x[1]*u[2]||1],m=g*u[2],h=Array.isArray(i)?i:[i,i],w=b?[m,m]:_,k=[h[0]*u[2]+w[0]/2,h[1]*u[2]+w[1]/2],E=`${p}${e||""}`;return(0,A.jsxs)("svg",{className:pe(["react-flow__background",c]),style:{...l,...Hr,"--xy-background-color-props":s,"--xy-background-pattern-color-props":a},ref:f,"data-testid":"rf__background",children:[(0,A.jsx)("pattern",{id:E,x:u[0]%_[0],y:u[1]%_[1],width:_[0],height:_[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${k[0]},-${k[1]})`,children:y?(0,A.jsx)(Cb,{radius:m/2,className:d}):(0,A.jsx)(Sb,{dimensions:w,lineWidth:o,variant:t,className:d})}),(0,A.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${E})`})]})}jc.displayName="Background";var qc=(0,O.memo)(jc);function Pb(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,A.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Ab(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,A.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Ob(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,A.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Rb(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,A.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function zb(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,A.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Dr({children:e,className:t,...n}){return(0,A.jsx)("button",{type:"button",className:pe(["react-flow__controls-button",t]),...n,children:e})}var Db=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Wc({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:a,onFitView:s,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":p}){let g=fe(),{isInteractive:y,minZoomReached:b,maxZoomReached:x,ariaLabelConfig:_}=le(Db,he),{zoomIn:m,zoomOut:h,fitView:w}=Ln(),k=()=>{m(),i?.()},E=()=>{h(),a?.()},C=()=>{w(o),s?.()},M=()=>{g.setState({nodesDraggable:!y,nodesConnectable:!y,elementsSelectable:!y}),l?.(!y)};return(0,A.jsxs)($r,{className:pe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":p??_["controls.ariaLabel"],children:[t&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Dr,{onClick:k,className:"react-flow__controls-zoomin",title:_["controls.zoomIn.ariaLabel"],"aria-label":_["controls.zoomIn.ariaLabel"],disabled:x,children:(0,A.jsx)(Pb,{})}),(0,A.jsx)(Dr,{onClick:E,className:"react-flow__controls-zoomout",title:_["controls.zoomOut.ariaLabel"],"aria-label":_["controls.zoomOut.ariaLabel"],disabled:b,children:(0,A.jsx)(Ab,{})})]}),n&&(0,A.jsx)(Dr,{className:"react-flow__controls-fitview",onClick:C,title:_["controls.fitView.ariaLabel"],"aria-label":_["controls.fitView.ariaLabel"],children:(0,A.jsx)(Ob,{})}),r&&(0,A.jsx)(Dr,{className:"react-flow__controls-interactive",onClick:M,title:_["controls.interactive.ariaLabel"],"aria-label":_["controls.interactive.ariaLabel"],children:y?(0,A.jsx)(zb,{}):(0,A.jsx)(Rb,{})}),d]})}Wc.displayName="Controls";var Yc=(0,O.memo)(Wc);function Tb({id:e,x:t,y:n,width:r,height:o,style:i,color:a,strokeColor:s,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:p}){let{background:g,backgroundColor:y}=i||{},b=a||g||y;return(0,A.jsx)("rect",{className:pe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:r,height:o,style:{fill:b,stroke:s,strokeWidth:l},shapeRendering:f,onClick:p?x=>p(x,e):void 0})}var Lb=(0,O.memo)(Tb),$b=e=>e.nodes.map(t=>t.id),mi=e=>e instanceof Function?e:()=>e;function Hb({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Lb,onClick:a}){let s=le($b,he),l=mi(t),c=mi(e),d=mi(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,A.jsx)(A.Fragment,{children:s.map(u=>(0,A.jsx)(Bb,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:a,shapeRendering:f},u))})}function Vb({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:s,onClick:l}){let{node:c,x:d,y:f,width:u,height:p}=le(g=>{let y=g.nodeLookup.get(e);if(!y)return{node:void 0,x:0,y:0,width:0,height:0};let b=y.internals.userNode,{x,y:_}=y.internals.positionAbsolute,{width:m,height:h}=Oe(b);return{node:b,x,y:_,width:m,height:h}},he);return!c||c.hidden||!ei(c)?null:(0,A.jsx)(s,{x:d,y:f,width:u,height:p,style:c.style,selected:!!c.selected,className:r(c),color:t(c),borderRadius:o,strokeColor:n(c),strokeWidth:i,shapeRendering:a,onClick:l,id:c.id})}var Bb=(0,O.memo)(Vb),Fb=(0,O.memo)(Hb),jb=200,qb=150,Wb=e=>!e.hidden,Yb=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let r of e.nodeLookup.values())if(!r.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Uo(nn(e.nodeLookup,{filter:Wb}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},lc=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,Gb=(e,t)=>lc(e.viewBB,t.viewBB)&&lc(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Xb="react-flow__minimap-desc";function Gc({style:e,className:t,nodeStrokeColor:n,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:s,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:p,onNodeClick:g,pannable:y=!1,zoomable:b=!1,ariaLabel:x,inversePan:_,zoomStep:m=1,offsetScale:h=5}){let w=fe(),k=(0,O.useRef)(null),{boundingRect:E,panZoom:C,viewBB:M,rfId:H,translateExtent:D,flowWidth:V,flowHeight:$,ariaLabelConfig:v}=le(Yb,Gb),N=e?.width??jb,S=e?.height??qb,I=E.width/N,R=E.height/S,z=Math.max(I,R),F=z*N,B=z*S,q=h*z,J=E.x-(F-E.width)/2-q,G=E.y-(B-E.height)/2-q,ee=F+q*2,re=B+q*2,U=`${Xb}-${H}`,L=(0,O.useRef)(0),Y=(0,O.useRef)();L.current=z,(0,O.useEffect)(()=>{let oe=w.getState().panZoom;if(k.current&&oe)return Y.current=ml({domNode:k.current,panZoom:oe,getTransform:()=>w.getState().transform,getViewScale:()=>L.current}),()=>{Y.current?.destroy()}},[C]),(0,O.useEffect)(()=>{Y.current?.update({translateExtent:D,width:V,height:$,inversePan:_,pannable:y,zoomStep:m,zoomable:b})},[y,b,_,m,D,V,$]);let ne=p?oe=>{let[ie,ce]=Y.current?.pointer(oe)||[0,0];p(oe,{x:ie,y:ce})}:void 0,te=(0,O.useCallback)((oe,ie)=>{let ce=w.getState().nodeLookup.get(ie).internals.userNode;g?.(oe,ce)},[g]),Z=g?te:void 0,K=x??v["minimap.ariaLabel"];return(0,A.jsx)($r,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*z:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:pe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,A.jsxs)("svg",{width:N,height:S,viewBox:`${J} ${G} ${ee} ${re}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":U,ref:k,onClick:ne,children:[K&&(0,A.jsx)("title",{id:U,children:K}),(0,A.jsx)(Fb,{onClick:Z,nodeColor:r,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:a,nodeComponent:s}),(0,A.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-q},${G-q}h${ee+q*2}v${re+q*2}h${-ee-q*2}z
        M${M.x},${M.y}h${M.width}v${M.height}h${-M.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Gc.displayName="MiniMap";var Xc=(0,O.memo)(Gc),Zb=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Kb={[bt.Line]:"right",[bt.Handle]:"bottom-right"};function Ub({nodeId:e,position:t,variant:n=bt.Handle,className:r,style:o=void 0,children:i,color:a,minWidth:s=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:p=!0,shouldResize:g,onResizeStart:y,onResize:b,onResizeEnd:x}){let _=wc(),m=typeof e=="string"?e:_,h=fe(),w=(0,O.useRef)(null),k=n===bt.Handle,E=le((0,O.useCallback)(Zb(k&&p),[k,p]),he),C=(0,O.useRef)(null),M=t??Kb[n];(0,O.useEffect)(()=>{if(!(!w.current||!m))return C.current||(C.current=vl({domNode:w.current,nodeId:m,getStoreItems:()=>{let{nodeLookup:D,transform:V,snapGrid:$,snapToGrid:v,nodeOrigin:N,domNode:S}=h.getState();return{nodeLookup:D,transform:V,snapGrid:$,snapToGrid:v,nodeOrigin:N,paneDomNode:S}},onChange:(D,V)=>{let{triggerNodeChanges:$,nodeLookup:v,parentLookup:N,nodeOrigin:S}=h.getState(),I=[],R={x:D.x,y:D.y},z=v.get(m);if(z&&z.expandParent&&z.parentId){let F=z.origin??S,B=D.width??z.measured.width??0,q=D.height??z.measured.height??0,J={id:z.id,parentId:z.parentId,rect:{width:B,height:q,...ti({x:D.x??z.position.x,y:D.y??z.position.y},{width:B,height:q},z.parentId,v,F)}},G=Pr([J],v,N,S);I.push(...G),R.x=D.x?Math.max(F[0]*B,D.x):void 0,R.y=D.y?Math.max(F[1]*q,D.y):void 0}if(R.x!==void 0&&R.y!==void 0){let F={id:m,type:"position",position:{...R}};I.push(F)}if(D.width!==void 0&&D.height!==void 0){let B={id:m,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:D.width,height:D.height}};I.push(B)}for(let F of V){let B={...F,type:"position"};I.push(B)}$(I)},onEnd:({width:D,height:V})=>{let $={id:m,type:"dimensions",resizing:!1,dimensions:{width:D,height:V}};h.getState().triggerNodeChanges([$])}})),C.current.update({controlPosition:M,boundaries:{minWidth:s,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:y,onResize:b,onResizeEnd:x,shouldResize:g}),()=>{C.current?.destroy()}},[M,s,l,c,d,f,y,b,x,g]);let H=M.split("-");return(0,A.jsx)("div",{className:pe(["react-flow__resize-control","nodrag",...H,n,r]),ref:w,style:{...o,scale:E,...a&&{[k?"backgroundColor":"borderColor"]:a}},children:i})}var kE=(0,O.memo)(Ub);var Fi=_e(xf(),1);function sk(e,t){return Math.abs(e.x-t.x)<.5?`L${Ue(t.x)} ${Ue(t.y)}`:Math.abs(e.y-t.y)<.5?`L${Ue(t.x)} ${Ue(t.y)}`:`L${Ue(t.x)} ${Ue(e.y)} L${Ue(t.x)} ${Ue(t.y)}`}function Ue(e){return Math.round(e*10)/10}function wt(e,t){switch(t){case"l":return{x:e.x,y:e.y+e.h/2};case"r":return{x:e.x+e.w,y:e.y+e.h/2};case"t":return{x:e.x+e.w/2,y:e.y};case"b":return{x:e.x+e.w/2,y:e.y+e.h}}}function vt(e,t){switch(t){case"l":return{x:e.x-16,y:e.y};case"r":return{x:e.x+16,y:e.y};case"t":return{x:e.x,y:e.y-16};case"b":return{x:e.x,y:e.y+16}}}function bf(e,t){let n=e.x+e.w/2,r=e.y+e.h/2,o=t.x+t.w/2,i=t.y+t.h/2,a=o-n,s=i-r;return Math.abs(a)>(e.w+t.w)/2?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:Math.abs(s)>(e.h+t.h)/2?s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}:Math.abs(a)>=Math.abs(s)?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}}function wf(e,t,n,r,o,i){if(i===r||i===o)return!1;let a=Math.min(e.x,t.x),s=Math.max(e.x,t.x),l=Math.min(e.y,t.y),c=Math.max(e.y,t.y);return!(s<n.x+5||a>n.x+n.w-5||c<n.y+5||l>n.y+n.h-5)}function Bi(e,t,n,r){let o=0;for(let i=0;i<e.length-1;i++){let a=e[i],s=e[i+1];for(let l of t)wf(a,s,l.rect,n,r,l.id)&&o++}return o}function lk(e,t,n,r){for(let o=0;o<e.length-1;o++){let i=e[o],a=e[o+1];for(let s of t)if(wf(i,a,s.rect,n,r,s.id))return{box:s,index:o}}return null}function ck(e,t,n,r,o,i,a,s){let l=wt(n,o),c=wt(r,i),d=vt(l,o),f=vt(c,i),u=o==="r"||o==="l",p=lk(e,t,a,s),g=t.filter(h=>h.id!==a&&h.id!==s),y=[];if(!p)return null;let b=p.box.rect;if(u)for(let h of[b.y-10,b.y+b.h+10])y.push([l,d,{x:d.x,y:h},{x:f.x,y:h},f,c]);else for(let h of[b.x-10,b.x+b.w+10])y.push([l,d,{x:h,y:d.y},{x:h,y:f.y},f,c]);u&&(y.push([l,d,{x:d.x,y:Math.min(...g.map(h=>h.rect.y))-10},{x:f.x,y:Math.min(...g.map(h=>h.rect.y))-10},f,c]),y.push([l,d,{x:d.x,y:Math.max(...g.map(h=>h.rect.y+h.rect.h))+10},{x:f.x,y:Math.max(...g.map(h=>h.rect.y+h.rect.h))+10},f,c]));let x=null,_=Number.POSITIVE_INFINITY,m=Number.POSITIVE_INFINITY;for(let h of y){let w=Bi(h,t,a,s),k=vf(h);(w<_||w===_&&k<m)&&(x=h,_=w,m=k)}return x?{points:x,hits:_}:null}function dk(e,t,n,r,o,i,a,s){let l=wt(e,r),c=wt(t,o),d=vt(l,r),f=vt(c,o),u=r==="r"||r==="l",p=h=>h==="r"||h==="b"?1:-1,g=n.filter(h=>h.id!==a&&h.id!==s),y=(i-1)*7,b=[];if(u){let h=new Set;for(let w of g)h.add(w.rect.y-10-y),h.add(w.rect.y+w.rect.h+10+y);h.add(Math.min(e.y,t.y)-30-y),h.add(Math.max(e.y+e.h,t.y+t.h)+30+y);for(let w of h)b.push([l,d,{x:d.x,y:w},{x:f.x,y:w},f,c]);b.push([l,d,{x:d.x,y:(d.y+f.y)/2},{x:f.x,y:(d.y+f.y)/2},f,c])}else{let h=new Set;for(let w of g)h.add(w.rect.x-10-y),h.add(w.rect.x+w.rect.w+10+y);h.add(Math.min(e.x,t.x)-30-y),h.add(Math.max(e.x+e.w,t.x+t.w)+30+y);for(let w of h)b.push([l,d,{x:w,y:d.y},{x:w,y:f.y},f,c]);b.push([l,d,{x:(d.x+f.x)/2,y:d.y},{x:(d.x+f.x)/2,y:f.y},f,c])}let x=b[0],_=Number.POSITIVE_INFINITY,m=Number.POSITIVE_INFINITY;for(let h of b){let w=Bi(h,n,a,s),k=vf(h);(w<_||w===_&&k<m)&&(x=h,_=w,m=k)}return{points:x,hits:_}}function vf(e){let t=0;for(let n=0;n<e.length-1;n++)t+=Math.abs(e[n].x-e[n+1].x)+Math.abs(e[n].y-e[n+1].y);return t}function uk(e){let t=[];for(let r of e){let o=t[t.length-1];o&&Math.abs(o.x-r.x)<.6&&Math.abs(o.y-r.y)<.6||t.push(r)}if(t.length<2)return"";let n=`M${Ue(t[0].x)} ${Ue(t[0].y)}`;for(let r=1;r<t.length;r++)n+=sk(t[r-1],t[r]);return n}function kf(e,t){let n=[...t.entries()].map(([a,s])=>({id:a,rect:s})),r=new Map,o=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=bf(s,l),d=`${c.source}${c.target}`,f=(r.get(d)||0)+1;r.set(d,f),o.set(a.id,(f-1)%9+1)}let i=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=bf(s,l),d=o.get(a.id)||1,f=c.source,u=c.target,p=f==="r"||f==="l",g=s.x+s.w/2<=l.x+l.w/2?s:l,y=g===s?l:s,b=s.y+s.h/2<=l.y+l.h/2?s:l,x=b===s?l:s,_;if(p){let k=f==="r"?g:y,E=k===s?l:s,C=wt(k,f),M=wt(E,u),H=vt(C,f),D=vt(M,u),V=(H.x+D.x)/2;V=f==="r"?Math.max(V,H.x+8,D.x+8):Math.min(V,H.x-8,D.x-8),V+=(d-1)*7*(f==="r"?1:-1),_=[C,H,{x:V,y:H.y},{x:V,y:D.y},D,M]}else{let k=f==="b"?b:x,E=k===s?l:s,C=wt(k,f),M=wt(E,u),H=vt(C,f),D=vt(M,u),V=(H.y+D.y)/2;V=f==="b"?Math.max(V,H.y+8,D.y+8):Math.min(V,H.y-8,D.y-8),V+=(d-1)*7*(f==="b"?1:-1),_=[C,H,{x:H.x,y:V},{x:D.x,y:V},D,M]}let m=!1,h=Bi(_,n,a.source,a.target);if(h>0){let k=ck(_,n,s,l,c.source,c.target,a.source,a.target);if(k&&k.hits<h&&(_=k.points,h=k.hits,m=!0),h>0){let E=dk(s,l,n,c.source,c.target,d,a.source,a.target);E.hits<h&&(_=E.points,h=E.hits,m=!0)}}let w=uk(_);w&&i.set(a.id,{path:w,sourceSide:c.source,targetSide:c.target,detour:m})}return i}var Wi=208,Wr=52,ji=156,_f=36;function qi(e){return e?.meta?.isLayer?{w:ji,h:_f}:e?.kind==="layer"?{w:ji,h:_f}:{w:Wi,h:Wr}}function Bn(e,t,n,r,o){return{id:e.id,type:"ariKind",position:{x:t,y:n},width:r.w,height:r.h,draggable:o.draggable,data:{node:e}}}var fk={import:"var(--ari-border-strong)",render:"var(--ari-k-component)",route:"var(--ari-k-route)",event:"var(--ari-k-route)",call:"var(--ari-k-function)",data:"var(--ari-k-data)",flow:"var(--ari-k-component)",serves:"var(--ari-k-data)",used:"var(--ari-k-db)",feeds:"var(--ari-k-data)"};function hk(e,t){let n=!!e.ai,r=t.highlight.size>0&&!(t.highlight.has(e.source)&&t.highlight.has(e.target)),o=n?"var(--ari-accent)":fk[String(e.kind||"")]||"var(--ari-border-strong)";return{id:e.id,source:e.source,target:e.target,type:"ariOrtho",animated:t.animated&&n,markerEnd:{type:"arrowclosed",width:9,height:9,color:o},style:{stroke:o,strokeWidth:1.35,opacity:r?.08:.72},data:{label:e.label,kind:e.kind}}}function Yi(e,t,n,r){let o=new Map;for(let[c,d]of n)o.set(c,{x:d.x,y:d.y,w:d.w,h:d.h});let i=r.filter(c=>o.has(c.source)&&o.has(c.target)),a=kf(i,o),s=new Map(e.edges.map(c=>[c.id,c])),l=`${e.view}:${e.generatedAt||0}`;return i.map(c=>{let d=hk(s.get(c.id)||c,t),f=a.get(c.id);return f&&(d.path=f.path),d.data={...d.data||{},layoutKey:l},d})}function pk(e,t){let n=["entry","ui","logic","data"],r=new Map,o=new Map;for(let u of e.nodes){if(u.meta?.isLayer||u.kind==="layer"){o.set(String(u.meta?.row||""),u);continue}let p=String(u.meta?.row||"logic");r.has(p)||r.set(p,[]),r.get(p).push(u)}let i=[],a=new Map,s=t.compact?18:26,l=t.compact?96:118,c=8;for(let u of n){let p=r.get(u)||[],g=o.get(u);if(g){let b=qi(g);i.push(Bn(g,0,c+8,b,{draggable:t.draggable})),a.set(g.id,{x:0,y:c+8,w:b.w,h:b.h})}let y=ji+34;for(let b of p){let x=qi(b);i.push(Bn(b,y,c,x,{draggable:t.draggable})),a.set(b.id,{x:y,y:c,w:x.w,h:x.h}),y+=x.w+s}c+=l}let d=new Set(i.map(u=>u.id)),f=Yi(e,t,a,e.edges.filter(u=>d.has(u.source)&&d.has(u.target)));return{nodes:i,edges:f,height:c}}function gk(e,t){let n=new Fi.default.graphlib.Graph({multigraph:!0,compound:!1}),r=t.density==="compact",o=t.direction==="RIGHT",i=r?74:112,a=r?26:40;n.setGraph({rankdir:t.direction,nodesep:a,ranksep:i,edgesep:20,marginx:24,marginy:24,ranker:"tight-tree",acyclicer:"greedy",align:"UL"}),n.setDefaultEdgeLabel(()=>({}));let s=new Map;for(let h of e.nodes){let w=qi(h);s.set(h.id,w),n.setNode(h.id,{width:w.w,height:w.h})}for(let h of e.edges)if(!(!s.has(h.source)||!s.has(h.target)))try{n.setEdge(h.source,h.target,{},h.id)}catch{}try{Fi.default.layout(n)}catch{}let l=new Map,c=[];for(let h of e.nodes){let w=n.node(h.id),k=s.get(h.id)||{w:Wi,h:Wr};if(!w||!Number.isFinite(w.x)){c.push({node:h,dim:k});continue}let E=o?w.x:w.y,C=Math.round(E/10);l.has(C)||l.set(C,[]),l.get(C).push({node:h,dim:k,center:o?w.y:w.x})}let d=new Map,f=[],u=[...l.keys()].sort((h,w)=>h-w),p=o?i:a,g=o?a:i,y=u.map(h=>{let w=l.get(h).sort((C,M)=>C.center-M.center),k=w.reduce((C,M)=>C+(o?M.dim.h:M.dim.w),0)+g*(w.length-1),E=Math.max(...w.map(C=>o?C.dim.w:C.dim.h));return{col:h,items:w,extent:k,depth:E}}),b=Math.max(0,...y.map(h=>h.extent)),x=0;for(let h of y){let k=(b-h.extent)/2;for(let E of h.items){let C=o?h.depth:E.dim.w,M=o?E.dim.h:h.depth,H=o?x:k,D=o?k:x,V=o?x:k+(C-E.dim.w)/2,$=o?k+(M-E.dim.h)/2:x;d.set(E.node.id,{x:V,y:$,w:E.dim.w,h:E.dim.h}),f.push(Bn(E.node,V,$,E.dim,{draggable:t.draggable})),k+=(o?E.dim.h:E.dim.w)+g}x+=h.depth+p}let _=x;for(let h of c)d.set(h.node.id,{x:o?_:0,y:o?0:_,w:h.dim.w,h:h.dim.h}),f.push(Bn(h.node,o?_:0,o?0:_,h.dim,{draggable:t.draggable})),_+=(o?h.dim.w:h.dim.h)+g;let m=Yi(e,t,d,e.edges);return{nodes:f,edges:m,height:0}}function mk(e,t){let n=new Map;for(let c of e.nodes){let d=String(c.chain||c.meta?.chain||"\u4E3B\u6D41\u7A0B"),f=/@(\d+)$/.exec(String(c.id)),u=f?Number(f[1]):Number.MAX_SAFE_INTEGER;n.has(d)||n.set(d,[]),n.get(d).push({node:c,step:u})}let r=[],o=new Map,i=t.compact?44:62,a=t.compact?26:38,s=8;for(let[,c]of n){c.sort((f,u)=>f.step-u.step);let d=0;for(let f of c){let u={w:Wi,h:Wr};r.push(Bn(f.node,d,s,u,{draggable:t.draggable})),o.set(f.node.id,{x:d,y:s,w:u.w,h:u.h}),d+=u.w+i}s+=Wr+a}let l=Yi(e,t,o,e.edges);return{nodes:r,edges:l,height:s}}function Ef(e,t){let n=t.highlight??new Set,r={draggable:!0,animated:t.animate,highlight:n,compact:!!t.compact};return e.view==="overview"?pk(e,r):e.view==="flow"?mk(e,r):gk(e,{...r,direction:t.direction,density:t.density})}var De=_e(require("react"),1);function Gi(e){if(!e.match(/-?\d+(?:\.\d+)?/g))return[];let n=e.match(/[MLA][^MLA]*/g)||[],r=[],o={x:0,y:0};for(let i of n){let a=(i.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),s=i[0];if(s==="M"||s==="L"){let l={x:a[0],y:a[1]};s==="L"&&r.push([o,l]),o=l}else s==="A"&&(o={x:a[5]??o.x,y:a[6]??o.y})}return r.filter(([i,a])=>Math.abs(i.x-a.x)<.5||Math.abs(i.y-a.y)<.5)}function yk(e,t,n){let[r,o]=e,[i,a]=t,s=Math.abs(r.y-o.y)<.5,l=Math.abs(i.y-a.y)<.5;if(s===l)return null;let[c,d]=s?[e,t]:[t,e],f=c[0].y,u=d[0].x,p=(g,y,b)=>g>Math.min(y,b)+n&&g<Math.max(y,b)-n;return!p(u,c[0].x,c[1].x)||!p(f,d[0].y,d[1].y)?null:{x:u,y:f}}function xk(e,t){if(!t.length||!Gi(e).length)return e;let r=5.5,o=e.match(/[MLA][^MLA]*/g)||[],i=c=>(c.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a="",s={x:0,y:0},l=c=>(Math.round(c*10)/10).toString();for(let c of o){let d=i(c),f=c[0];if(f==="M"){s={x:d[0],y:d[1]},a+=`M${l(s.x)} ${l(s.y)}`;continue}if(f==="A"){a+=c,s={x:d[5]??s.x,y:d[6]??s.y};continue}let u={x:d[0],y:d[1]},g=Math.abs(s.y-u.y)<.5?t.filter(b=>Math.abs(b.y-s.y)<.5&&b.x>Math.min(s.x,u.x)+r+2&&b.x<Math.max(s.x,u.x)-r-2).sort((b,x)=>(b.x-x.x)*Math.sign(u.x-s.x)):[];if(!g.length){a+=`L${l(u.x)} ${l(u.y)}`,s=u;continue}let y=s;for(let b of g){let x=Math.sign(u.x-s.x)||1,_={x:b.x-r*x,y:b.y},m={x:b.x+r*x,y:b.y};a+=`L${l(_.x)} ${l(_.y)}`,a+=`A${r} ${r} 0 0 1 ${l(m.x)} ${l(m.y)}`,y=m}a+=`L${l(u.x)} ${l(u.y)}`,s=u}return a}function bk(e){let{id:t,data:n,style:r,markerEnd:o,label:i}=e,a=n?.path||"",s=n?.layoutKey||"",[l,c]=De.useState(""),[d,f]=De.useState([]);if(De.useEffect(()=>{if(!a)return;let p=globalThis.__ariEdgePaths||=new Map;globalThis.__ariEdgeKey!==s&&(p.clear(),globalThis.__ariEdgeKey=s),p.set(t,a);let g=[...p.keys()].sort(),y=[];for(let h of g){if(h===t)break;let w=p.get(h);w&&y.push(w)}let b=Gi(a),x=[];for(let h of y)for(let w of Gi(h))for(let k of b){let E=yk(k,w,7);E&&x.push(E)}let _=[];for(let h of x)_.some(w=>Math.abs(w.x-h.x)<3&&Math.abs(w.y-h.y)<3)||_.push(h);_.length>20&&(_.length=20);let m=`${s}|${_.map(h=>`${Math.round(h.x)},${Math.round(h.y)}`).join("|")}`;m!==l&&(c(m),f(_))},[a,t,s,l]),!a)return null;let u=xk(a,d);return De.createElement(De.Fragment,null,De.createElement(dn,{id:t,path:u,style:r,markerEnd:o,interactionWidth:14}),i?De.createElement(Fc,null,De.createElement("div",{className:"ari-edge-label",style:{transform:`translate(-50%, -50%) translate(${n?.labelX??0}px, ${n?.labelY??0}px)`}},i)):null)}var Nf={ariOrtho:bk};var wk=ae.memo(function(t){let{data:n,selected:r}=t,o=n.node||{},i=!!(o.meta&&o.meta.isLayer)||o.kind==="layer",a=ut[o.kind]||"var(--ari-k-function)";return ae.createElement("div",{className:"ari-node","data-selected":r?"1":"0","data-dim":n.dim?"1":void 0,"data-focus":n.focus?"1":void 0,"data-layer":i?"1":void 0,style:{"--ari-kind":a},title:o.sub?`${o.label}
${o.sub}`:o.label},ae.createElement("span",{className:"ari-node-bar"}),ae.createElement("div",{className:"ari-node-body"},ae.createElement("div",{className:"ari-node-top"},ae.createElement("span",{className:"ari-node-label"},o.label),o.ai?ae.createElement("span",{className:"ari-node-ai"},"AI"):null),o.sub?ae.createElement("span",{className:"ari-node-sub"},o.sub):null),ae.createElement(ct,{id:"l",type:"target",position:X.Left,className:"ari-handle",isConnectable:!1}),ae.createElement(ct,{id:"r",type:"source",position:X.Right,className:"ari-handle",isConnectable:!1}),ae.createElement(ct,{id:"t",type:"target",position:X.Top,className:"ari-handle",isConnectable:!1}),ae.createElement(ct,{id:"b",type:"source",position:X.Bottom,className:"ari-handle",isConnectable:!1}))}),vk={ariKind:wk},kk={type:"ariOrtho"};function _k(e,t,n){let r=new Set([n]);for(let o of t)o.source===n?r.add(o.target):o.target===n&&r.add(o.source);return r}function Ek(e){let{graph:t,direction:n,density:r,animate:o,selectedId:i,highlight:a,highlightKey:s,onSelect:l}=e,{fitView:c}=Ln(),[d,f]=ae.useState([]),[u,p]=ae.useState([]),g=`${t.view}:${t.generatedAt||0}:${t.nodes.length}:${t.edges.length}:${n}:${r}`;ae.useEffect(()=>{let w=typeof performance<"u"?performance.now():Date.now(),k=Ef(t,{direction:n,density:r,animate:o,highlight:new Set});f(k.nodes),p(k.edges);let E=(typeof performance<"u"?performance.now():Date.now())-w;try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:"perf:layout",error:`${t.view} nodes=${k.nodes.length} edges=${k.edges.length} layout=${E.toFixed(1)}ms`})}).catch(()=>{})}catch{}let C=setTimeout(()=>{try{c({padding:.12,duration:o?240:0,maxZoom:1.1})}catch{}},50);return()=>clearTimeout(C)},[g]),ae.useEffect(()=>{globalThis.__ariEdgePaths=new Map},[g]);let y=ae.useMemo(()=>s?a.size?{ids:a,key:`h:${s}`}:null:i?{ids:_k(d,u,i),key:`s:${i}`}:null,[i,s,a,d,u]),b=ae.useMemo(()=>d.map(w=>{let k=y?y.ids.has(w.id):!0,E=y?!k:!1,C=w.id===i,M=!!w.data?.dim,H=!!w.data?.focus;return M===E&&H===k&&!!w.selected===C?w:{...w,selected:C,data:{...w.data,dim:E,focus:k}}}),[d,i,y]),x=ae.useMemo(()=>y?u.map(w=>{let k=y.ids.has(w.source)&&y.ids.has(w.target);return{...w,zIndex:k?2:0,style:k?{...w.style||{},opacity:1,strokeWidth:1.8}:{...w.style||{},opacity:.07}}}):u.some(w=>w.zIndex!==void 0)?u.map(w=>{let k={...w};return delete k.zIndex,k}):u,[u,y]),_=ae.useCallback(w=>f(k=>xi(w,k)),[]),m=ae.useCallback((w,k)=>l(k.data?.node),[l]),h=ae.useCallback(()=>l(null),[l]);return ae.createElement(Bc,{nodes:b,edges:x,nodeTypes:vk,edgeTypes:Nf,onNodesChange:_,onNodeClick:m,onPaneClick:h,nodesDraggable:!0,nodesConnectable:!1,elementsSelectable:!0,onlyRenderVisibleElements:!0,fitView:!0,minZoom:.12,maxZoom:1.8,proOptions:{hideAttribution:!0},defaultEdgeOptions:kk},ae.createElement(qc,{variant:Ke.Dots,gap:20,size:1,color:"var(--ari-border)"}),ae.createElement(Yc,{showInteractive:!1,position:"bottom-right"}),ae.createElement(Xc,{pannable:!0,zoomable:!0,position:"bottom-left",maskColor:"color-mix(in srgb, var(--ari-bg) 72%, transparent)",style:{width:132,height:88},nodeColor:w=>{let k=w?.data?.node||{};return ut[k.kind]||"var(--ari-text-3)"}}))}var Nk=ae.memo(Ek,(e,t)=>e.graph===t.graph&&e.selectedId===t.selectedId&&e.highlightKey===t.highlightKey&&e.highlight===t.highlight&&e.direction===t.direction&&e.density===t.density&&e.animate===t.animate&&e.compact===t.compact);function Xi(e){return ae.createElement(wi,null,ae.createElement(Nk,{...e}))}var Sk={route:"kindRoute",entry:"kindEntry",component:"kindComponent",function:"kindFunction",handler:"kindHandler",event:"kindEvent",module:"kindModule",data:"kindData",api:"kindApi",db:"kindDb",env:"kindEnv",layer:"kindLayer",placeholder:"kindPlaceholder",note:"kindNote"};function Fn(e,t){let n=Sk[t];return n?e(n):t}function Yr(e){let t=String(e.status?.phase||"idle"),n=!["idle","error","ready"].includes(t),r=t==="error"?"error":n?"busy":t==="ready"?"ok":"idle",o=Number(e.status?.total||0),i=Number(e.status?.done||0),a=String(e.status?.message||""),s=t==="error"?e.tr("statusError"):n?`${e.tr("statusRunning")}${o?` ${i}/${o}`:""}`:t==="ready"?`${e.tr("statusDone")} \xB7 ${e.status?.memoryFiles||o||0} ${e.tr("statusFiles")}`:e.tr("statusIdle");return P.createElement("span",{className:"ari-pill","data-tone":r,title:a||s},P.createElement("span",{className:"ari-dot","data-pulse":n?"1":"0"}),s,n&&o>0?P.createElement(Ea,{value:i/Math.max(1,o)}):null)}function Ck(e){let[t,n]=P.useState("");return P.createElement("div",{style:{display:"flex",gap:8,width:"100%",maxWidth:520}},P.createElement("input",{className:"ari-input",value:t,placeholder:e.tr("pathPlaceholder"),onChange:r=>n(r.target.value),onKeyDown:r=>{r.key==="Enter"&&t.trim()&&e.onPick(t.trim())}}),P.createElement(de,{variant:"primary",onClick:()=>t.trim()&&e.onPick(t.trim())},e.tr("scanNow")))}function Mk({nodes:e,tr:t}){let n=P.useMemo(()=>{let r=new Map;for(let o of e)o.meta?.isLayer||r.set(o.kind,(r.get(o.kind)||0)+1);return[...r.entries()].sort((o,i)=>i[1]-o[1]).slice(0,6)},[e]);return n.length===0?null:P.createElement("div",{className:"ari-legend"},n.map(([r,o])=>P.createElement("span",{className:"ari-legend-item",key:r,style:{color:ut[r]||"var(--ari-text-3)"}},P.createElement("span",{className:"ari-legend-swatch"}),P.createElement("span",{style:{color:"var(--ari-text-3)"}},Fn(t,r)," \xB7 ",o))))}function Zi(e){let{state:t,actions:n,tr:r}=e,o=t.snapshot,i=t.graphs.overview,a=t.aiText["view:overview"]||i?.overviewText||i?.viewSummary||"",s=!!(i?.overviewText||i?.viewSummary),[l,c]=P.useState(!1);if(!o)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}));if(!o.active)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint"),action:P.createElement(Ck,{tr:r,onPick:n.activate})}));if(!i)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("statusRunning"),hint:r("emptyNoFactsHint")}));if(i.empty)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:P.createElement(de,{variant:"primary",icon:P.createElement(nt,null),onClick:n.scan},r("scanNow"))}));let d=i.nodes||[],f=o.summary,u=f?.counts||{},p=f?.stack||[],g=i.metrics||{},y=d.filter(h=>h.kind==="route"||h.kind==="entry").slice(0,7),b=d.filter(h=>h.meta&&h.meta.inDegree!==void 0).sort((h,w)=>Number(w.meta.inDegree)-Number(h.meta.inDegree)).slice(0,6),x=d.filter(h=>["api","db","data","env"].includes(h.kind)).slice(0,5),_=P.useMemo(()=>{let h=[];y.length&&h.push(`\u5165\u53E3\uFF1A${y.slice(0,3).map(k=>k.label).join("\u3001")}`);let w=d.filter(k=>k.kind==="component").slice(0,4);return w.length&&h.push(`\u754C\u9762\uFF1A${w.map(k=>k.label).join("\u3001")}`),b.length&&h.push(`\u67A2\u7EBD\uFF1A${b.slice(0,3).map(k=>k.label).join("\u3001")}`),x.length&&h.push(`\u6570\u636E\uFF1A${x.slice(0,3).map(k=>k.label).join("\u3001")}`),h},[d.length]),m=async()=>{c(!0);try{await n.interpret({view:"overview"})}finally{c(!1)}};return P.createElement("div",{className:"ari-scroll"},P.createElement("div",{className:"ari-cards"},P.createElement(St,{span:8,title:r("projectCard"),sub:o.active.name,actions:P.createElement(P.Fragment,null,P.createElement(de,{icon:P.createElement(nt,null),onClick:n.scan,title:r("refresh")},r("rescan")))},P.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0}},P.createElement("span",{className:"ari-logo",style:{width:34,height:34,borderRadius:10}},P.createElement(Le,{size:20,active:!0})),P.createElement("div",{style:{display:"flex",flexDirection:"column",gap:3,minWidth:0}},P.createElement("div",{style:{fontSize:15,fontWeight:600,letterSpacing:"-0.01em"}},f?.name||o.active.name),P.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:o.active.root},o.active.root))),P.createElement("div",{className:"ari-chips"},p.length>0?p.map(h=>P.createElement(Se,{key:h.name},h.name)):P.createElement(Se,null,"\u672A\u8BC6\u522B\u6280\u672F\u6808")),P.createElement("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:11.5,color:"var(--ari-text-3)"}},P.createElement("span",null,"\u626B\u63CF\u4E8E ",f?.scannedAt?new Date(f.scannedAt).toLocaleString():"\u2014"),P.createElement("span",null,"\u8017\u65F6 ",f?.durationMs?`${(f.durationMs/1e3).toFixed(1)}s`:"\u2014"),P.createElement("span",null,"\u5F15\u64CE TS \xB7 ",f?.engine?.py||"off"),f?.engine?.truncated?P.createElement("span",{style:{color:"var(--ari-k-db)"}},"\u5DF2\u6309\u89C4\u6A21\u4E0A\u9650\u88C1\u526A"):null)),P.createElement(St,{span:4,title:r("scaleCard"),sub:`${Object.keys(u).length} \u9879\u6307\u6807`},P.createElement("div",{className:"ari-metrics"},P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.files??0),P.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.loc??0),P.createElement("span",{className:"ari-metric-label"},"\u884C\u6570")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.components??0),P.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.routes??0),P.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.functions??0),P.createElement("span",{className:"ari-metric-label"},"\u51FD\u6570")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.requests??0),P.createElement("span",{className:"ari-metric-label"},"\u8BF7\u6C42\u70B9")))),P.createElement(St,{span:7,title:r("entryCard"),sub:r("entryHint")},y.length>0?P.createElement("div",{className:"ari-list"},y.map(h=>P.createElement("div",{className:"ari-list-row",key:h.id,onClick:()=>n.selectNode(h.id)},P.createElement("span",{className:"ari-legend-swatch",style:{color:ut[h.kind]||"var(--ari-text-3)",width:6,height:6,borderRadius:3}}),P.createElement("div",{className:"ari-list-main"},P.createElement("span",{className:"ari-list-title"},h.label),P.createElement("span",{className:"ari-list-sub ari-mono"},h.file,h.line?`:${h.line}`:""))))):P.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(St,{span:5,title:r("hubCard"),sub:r("hubHint")},b.length>0?P.createElement("div",{className:"ari-list"},b.map(h=>P.createElement("div",{className:"ari-list-row",key:h.id,onClick:()=>n.selectNode(h.id)},P.createElement("div",{className:"ari-list-main"},P.createElement("span",{className:"ari-list-title"},h.label),P.createElement("span",{className:"ari-list-sub ari-mono"},h.file)),P.createElement("span",{className:"ari-num"},"\u88AB\u5F15 ",String(h.meta?.inDegree??0))))):P.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(St,{span:12,title:r("orderCard"),sub:s?r("aiSaved"):a?"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u843D\u76D8":"",actions:P.createElement(de,{icon:P.createElement(Nt,null),disabled:l,onClick:m},r(l?"interpreting":"interpret"))},a?P.createElement(We,{text:a}):_.length>0?P.createElement("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:6,fontSize:12.5,lineHeight:1.6,color:"var(--ari-text-2)"}},_.map((h,w)=>P.createElement("li",{key:w},h))):P.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(St,{span:12,title:r("mapCard"),sub:r("mapHint"),flat:!0},P.createElement("div",{style:{height:e.compact?340:460,border:"0.5px solid var(--ari-border)",borderRadius:12,overflow:"hidden",background:"var(--ari-bg)"}},P.createElement(Xi,{graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,selectedId:t.node?.id||null,highlight:new Set,highlightKey:"",onSelect:h=>n.selectNode(h?.id||null),compact:e.compact})))))}function Ki(e){let{state:t,actions:n,tr:r,view:o}=e,i=t.graphs[o],[a,s]=P.useState(""),[l,c]=P.useState(0),[d,f]=P.useState(!1);P.useEffect(()=>{if(!t.snapshot?.active)return;let m=String(t.snapshot.status?.phase||"idle");["idle","ready","error"].includes(m)&&n.loadView(o)},[o,t.snapshot?.active?.root,t.snapshot?.revision,t.snapshot?.status?.phase]);let u=P.useMemo(()=>{let m=a.trim().toLowerCase();if(!m||!i)return[];let h=new Set;for(let w of i.nodes)(String(w.label).toLowerCase().includes(m)||String(w.id).toLowerCase().includes(m)||String(w.file||"").toLowerCase().includes(m))&&h.add(w.id);for(let w of i.edges)h.has(w.source)?h.add(w.target):h.has(w.target)&&h.add(w.source);return[...h].sort()},[a,i]),p=u.join("|"),g=P.useMemo(()=>new Set(u),[p]),y=a.trim(),b=y?u.length:0;if(!i){let m=String(t.snapshot?.status?.phase||"idle"),h=!["idle","ready","error"].includes(m);return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r(h?"statusRunning":"emptyNoFacts"),hint:h?String(t.snapshot?.status?.message||r("emptyNoFactsHint")):r("emptyNoFactsHint"),action:h?void 0:P.createElement(de,{variant:"primary",icon:P.createElement(nt,null),onClick:n.scan},r("scanNow"))}))}if(i.empty)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:P.createElement(de,{variant:"primary",icon:P.createElement(nt,null),onClick:n.scan},r("scanNow"))}));if((i.nodes||[]).length===0)return P.createElement("div",{className:"ari-scroll"},P.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")}));let x=t.aiText[`view:${o}`]||i.viewSummary||"",_=async()=>{f(!0);try{await n.interpret({view:o})}finally{f(!1)}};return P.createElement("div",{className:"ari-graph"},P.createElement("div",{className:"ari-graph-toolbar"},P.createElement("span",{className:"ari-graph-sub",title:i.subtitle},i.subtitle||""," \xB7 ",(i.nodes||[]).length," ",r("nodesCount")," / ",(i.edges||[]).length," ",r("edgesCount")),P.createElement("div",{className:"ari-spacer"}),i.view==="logic"||i.view==="flow"?P.createElement(Mk,{nodes:i.nodes,tr:r}):null,P.createElement("label",{className:"ari-search"},P.createElement(ka,null),P.createElement("input",{value:a,placeholder:r("search"),onChange:m=>s(m.target.value)}),y?P.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",whiteSpace:"nowrap"}},b>0?`${b} \u547D\u4E2D`:"\u65E0\u5339\u914D"):null),y?P.createElement("button",{type:"button",className:"ari-btn","data-variant":"ghost",onClick:()=>s("")},r("cancel")):null,P.createElement(He,{title:r("fit"),onClick:()=>c(m=>m+1)},P.createElement(ba,null)),P.createElement(de,{icon:P.createElement(Nt,null),disabled:d||t.snapshot?.settings?.ai?.enabled===!1,onClick:_},r(d?"interpreting":"interpret"))),P.createElement("div",{className:"ari-canvas"},P.createElement(Xi,{key:l,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,selectedId:t.node?.id||null,highlight:g,highlightKey:p,onSelect:m=>n.selectNode(m?.id||null),compact:e.compact})),d?P.createElement("div",{className:"ari-ai-panel"},P.createElement("div",{className:"ari-section-title"},r("aiCard")),P.createElement("div",{className:"ari-note-pending"},P.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09")):x?P.createElement("div",{className:"ari-ai-panel"},P.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("aiCard"),P.createElement("span",{style:{flex:1}}),P.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",fontWeight:400}},i.viewSummary?"\u5DF2\u4FDD\u5B58\u5230 overlay.json":"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u4FDD\u5B58")),P.createElement(We,{text:x,compact:!0})):null)}function Ui(e){let{state:t,tr:n}=e,r=t.snapshot?.catalog||[],o=t.snapshot?.views||["overview","interaction","logic","flow","data"],i=a=>{let s=r.find(c=>c.id===a),l=`view${a.charAt(0).toUpperCase()}${a.slice(1)}`;return s?.title||n(l)};return P.createElement("div",{className:"ari-tabs",role:"tablist"},o.map(a=>{let s=Ft[a]||Ft.overview,c=t.graphs[a]?.nodes?.length??r.find(d=>d.id===a)?.count;return P.createElement("button",{key:a,type:"button",role:"tab","aria-selected":t.activeView===a,className:"ari-tab","data-active":t.activeView===a?"1":"0",onClick:()=>e.onPick(a)},P.createElement(s,{size:14}),i(a),c?P.createElement("span",{className:"ari-tab-badge"},c):null)}))}function Qi(e){let{detail:t,loading:n,tr:r,actions:o}=e,[i,a]=j.useState(null),[s,l]=j.useState(!1),[c,d]=j.useState(!1),[f,u]=j.useState(!1);if(j.useEffect(()=>{a(null),d(!1),u(!1)},[t?.id]),n)return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},r("statusRunning"))),j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(Ur,null))));if(!t)return null;let p=t.stats||{},g=t.note?.text||"",y=typeof i=="string"?i:g,b=i!==null&&i!==g,x=()=>{o.saveNote(t.id,y),a(null),d(!1),u(!1)},_=()=>{a(null),d(!1),u(!1)},m=async()=>{l(!0);try{let h=await o.interpret({nodeId:t.id});h&&(a(h),d(!0))}finally{l(!1)}};return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},t.name),j.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},j.createElement(Se,null,Fn(r,t.kind)),t.file?j.createElement("span",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.file,":",t.line):null)),j.createElement("div",{style:{display:"flex",gap:2}},t.file?j.createElement(He,{title:r("openFile"),onClick:()=>o.openFile(t.file,t.line)},j.createElement(gn,null)):null,t.file?j.createElement(He,{title:r("copyPath"),onClick:()=>o.copy(`${t.file}${t.line?":"+t.line:""}`)},j.createElement(va,null)):null,j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(Ur,null)))),j.createElement("div",{className:"ari-detail-body"},Object.keys(p).length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailOverview")),j.createElement("dl",{className:"ari-kv"},p.loc?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u884C\u6570"),j.createElement("dd",null,String(p.loc))):null,p.symbols!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u7B26\u53F7"),j.createElement("dd",null,String(p.symbols))):null,p.exports!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,r("detailExports")),j.createElement("dd",null,String(p.exports))):null,p.in!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u88AB\u5F15\u7528"),j.createElement("dd",null,String(p.in))):null,p.out!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u4F9D\u8D56"),j.createElement("dd",null,String(p.out))):null,p.role?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u89D2\u8272"),j.createElement("dd",null,String(p.role))):null)),j.createElement("section",null,j.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("detailNote"),j.createElement("span",{style:{flex:1}}),f?null:j.createElement(de,{variant:"ghost",icon:j.createElement(wa,{size:13}),onClick:()=>{a(y),u(!0)}},r("edit")),j.createElement(de,{variant:"ghost",icon:j.createElement(Nt,{size:13}),disabled:s,onClick:m},r(s?"interpreting":"interpret"))),f?j.createElement(j.Fragment,null,j.createElement("textarea",{className:"ari-textarea",value:y,placeholder:r("detailNoteHint"),onChange:h=>a(h.target.value),rows:8,autoFocus:!0}),j.createElement("div",{style:{display:"flex",gap:6,marginTop:6,alignItems:"center"}},j.createElement(de,{variant:"primary",onClick:x},r("save")),j.createElement(de,{variant:"ghost",onClick:_},r("cancel")),j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"\u652F\u6301 Markdown"))):s?j.createElement("div",{className:"ari-note-pending"},j.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09"):j.createElement(j.Fragment,null,y.trim()?j.createElement(We,{text:y,compact:!0}):j.createElement("div",{className:"ari-note-empty"},r("detailNoteHint")),b?j.createElement("div",{style:{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}},j.createElement(de,{variant:"primary",onClick:x},r("save")),j.createElement(de,{variant:"ghost",onClick:_},r("cancel")),c?j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"AI \u5EFA\u8BAE \xB7 \u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165 overlay.json"):null):null)),t.symbols.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSymbols")," \xB7 ",t.symbols.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.symbols.slice(0,40).map(h=>j.createElement(Se,{key:`${h.kind}:${h.name}`,title:`${h.kind} \xB7 ${h.line}`},h.name)))),t.imports.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailDeps")," \xB7 ",t.imports.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.imports.slice(0,24).map(h=>j.createElement(Se,{key:h,onClick:()=>o.copy(h),title:h},h)))),t.importers.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailImporters")," \xB7 ",t.importers.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.importers.slice(0,24).map(h=>j.createElement(Se,{key:h,onClick:()=>o.copy(h),title:h},h.split("/").pop())))),t.snippet&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSnippet")),j.createElement("pre",{className:"ari-snippet"},t.snippet))))}var Ji={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"\u9879\u76EE\u7ED3\u6784\u56FE\u4E0E AI \u89E3\u8BFB",viewOverview:"\u603B\u89C8",viewInteraction:"\u4EA4\u4E92\u5C42",viewLogic:"\u4EE3\u7801\u903B\u8F91",viewFlow:"\u6D41\u7A0B",viewData:"\u6570\u636E\u6D41",refresh:"\u91CD\u65B0\u5206\u6790",analyzing:"\u5206\u6790\u4E2D",ready:"\u5DF2\u5206\u6790",idle:"\u672A\u5206\u6790",failed:"\u5206\u6790\u5931\u8D25",scanning:"\u6B63\u5728\u626B\u63CF",loadCached:"\u5DF2\u8F7D\u5165\u4E0A\u6B21\u5206\u6790",fit:"\u9002\u914D\u89C6\u56FE",search:"\u641C\u7D22\u8282\u70B9",openFull:"\u5728\u5B8C\u6574\u9875\u9762\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236",interpret:"AI \u89E3\u8BFB",interpreting:"\u89E3\u8BFB\u4E2D\u2026",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",close:"\u5173\u95ED",edit:"\u7F16\u8F91",scanNow:"\u5F00\u59CB\u5206\u6790",rescan:"\u91CD\u65B0\u626B\u63CF",openNode:"\u67E5\u770B\u8BE6\u60C5",chooseProject:"\u9009\u62E9\u9879\u76EE",projectCard:"\u9879\u76EE",scaleCard:"\u89C4\u6A21",entryCard:"\u5165\u53E3",entryHint:"\u8BF7\u6C42\u4ECE\u8FD9\u4E9B\u5730\u65B9\u8FDB\u5165\u7CFB\u7EDF",hubCard:"\u67A2\u7EBD",hubHint:"\u88AB\u5F15\u7528\u6700\u591A\u3001\u7B26\u53F7\u6700\u591A\u7684\u6A21\u5757",orderCard:"\u9605\u8BFB\u987A\u5E8F",mapCard:"\u7ED3\u6784\u5730\u56FE",mapHint:"\u70B9\u51FB\u8282\u70B9\u67E5\u770B\u8BE6\u60C5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u62D6\u62FD\u5E73\u79FB",aiCard:"AI \u89E3\u8BFB",aiEmpty:"\u8FD8\u6CA1\u6709\u89E3\u8BFB\u3002\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u8BA9\u5F53\u524D\u6A21\u578B\u8BFB\u4E00\u904D\u8FD9\u5F20\u56FE\u3002",aiSaved:"\u89E3\u8BFB\u5DF2\u5199\u5165 overlay.json\uFF0C\u4E0B\u6B21\u6253\u5F00\u8FD8\u5728\u3002",emptyNoProject:"\u8FD8\u6CA1\u6709\u9009\u62E9\u8981\u5206\u6790\u7684\u9879\u76EE",emptyNoProjectHint:"Ariadne \u4F1A\u81EA\u52A8\u5206\u6790\u5F53\u524D\u4F1A\u8BDD\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u624B\u52A8\u586B\u4E00\u4E2A\u7EDD\u5BF9\u8DEF\u5F84\u3002",emptyNoFacts:"\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",emptyNoFactsHint:"\u70B9\u300C\u5F00\u59CB\u5206\u6790\u300D\u626B\u63CF\u9879\u76EE\u7ED3\u6784\u3002\u5927\u4ED3\u5E93\u4F1A\u5148\u7ED9\u51FA\u4E3B\u5E72\u7684\u5F62\u72B6\uFF0C\u518D\u6309\u9700\u5C55\u5F00\u3002",emptyView:"\u8FD9\u4E2A\u89C6\u56FE\u6CA1\u6709\u5185\u5BB9",emptyViewHint:"\u53EF\u80FD\u662F\u9879\u76EE\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u7ED3\u6784\uFF0C\u6216\u8005\u5F53\u524D\u5206\u6790\u6DF1\u5EA6\u6CA1\u6709\u8986\u76D6\u5230\u3002",pathPlaceholder:"/absolute/path/to/project",kindRoute:"\u8DEF\u7531",kindEntry:"\u5165\u53E3",kindComponent:"\u7EC4\u4EF6",kindFunction:"\u51FD\u6570",kindHandler:"\u5904\u7406",kindEvent:"\u4E8B\u4EF6",kindModule:"\u6A21\u5757",kindData:"\u6570\u636E",kindApi:"\u63A5\u53E3",kindDb:"\u6570\u636E\u5E93",kindEnv:"\u73AF\u5883",kindLayer:"\u5206\u5C42",kindPlaceholder:"\u7A7A",kindNote:"\u6CE8\u89E3",detailOverview:"\u6982\u89C8",detailSymbols:"\u7B26\u53F7",detailDeps:"\u4F9D\u8D56",detailImporters:"\u88AB\u5F15\u7528",detailSnippet:"\u4EE3\u7801\u7247\u6BB5",detailNote:"\u6CE8\u89E3",detailNoteHint:"\u5199\u5728\u8FD9\u91CC\u7684\u6CE8\u89E3\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u91CC\u7684 overlay.json\uFF0C\u548C AI \u7684\u6539\u52A8\u653E\u5728\u4E00\u8D77\u3002",detailNoFile:"\u8FD9\u4E2A\u8282\u70B9\u6CA1\u6709\u5BF9\u5E94\u6587\u4EF6",detailLines:"\u884C",detailExports:"\u5BFC\u51FA",statusRunning:"\u6B63\u5728\u5206\u6790",statusIdle:"\u5F85\u5206\u6790",statusDone:"\u5206\u6790\u5B8C\u6210",statusError:"\u51FA\u9519\u4E86",statusFiles:"\u6587\u4EF6",legend:"\u56FE\u4F8B",nodesCount:"\u8282\u70B9",edgesCount:"\u8FDE\u7EBF",zoomHint:"\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB",rightTitle:"\u7ED3\u6784\u901F\u89C8",rightContext:"\u5F53\u524D\u8282\u70B9",rightNoSelection:"\u5728 Ariadne \u9875\u9762\u91CC\u70B9\u4E00\u4E2A\u8282\u70B9\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u7684\u7ED3\u6784\u3002",rightSummary:"\u9879\u76EE\u6458\u8981",rightViews:"\u89C6\u56FE",rightAi:"AI \u89E3\u8BFB",rightStatus:"\u5206\u6790\u72B6\u6001",rightOpenPage:"\u6253\u5F00\u5B8C\u6574\u9875\u9762",setView:"\u9ED8\u8BA4\u9875\u9762",setViewHint:"\u6253\u5F00 Ariadne \u65F6\u5148\u770B\u5230\u54EA\u4E00\u9875\u3002",setAuto:"\u81EA\u52A8\u5206\u6790",setAutoHint:"\u6253\u5F00\u9875\u9762\u65F6\u662F\u5426\u81EA\u52A8\u626B\u63CF\uFF1Bwatch \u4F1A\u5728\u540E\u7EED\u7248\u672C\u652F\u6301\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u3002",setAutoOnOpen:"\u6253\u5F00\u5373\u5206\u6790",setAutoManual:"\u624B\u52A8",setAutoWatch:"\u6587\u4EF6\u53D8\u66F4\u589E\u91CF",setDepth:"\u5206\u6790\u89C4\u6A21",setDepthHint:"\u5355\u6B21\u6700\u591A\u89E3\u6790\u591A\u5C11\u4E2A\u4EE3\u7801\u6587\u4EF6\uFF1B\u8D85\u51FA\u540E\u6309\u201C\u6D45\u5C42\u3001\u6E90\u7801\u76EE\u5F55\u3001\u975E\u6D4B\u8BD5\u201D\u4F18\u5148\u4FDD\u7559\u3002",setMaxFiles:"\u6700\u5927\u6587\u4EF6\u6570",setMaxBytes:"\u5355\u6587\u4EF6\u4E0A\u9650",setInclude:"\u5305\u542B glob",setIncludeHint:"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u7A7A = \u5168\u90E8\u4EE3\u7801\u6587\u4EF6\u3002\u4F8B\u5982 src/**",setExclude:"\u6392\u9664 glob",setExcludeHint:"\u6BCF\u884C\u4E00\u4E2A\u3002\u4F8B\u5982 **/*.test.ts\u3001legacy/**",setPython:"\u89E3\u6790 Python",setPythonHint:"\u7528 CPython \u7684 ast \u6A21\u5757\u89E3\u6790 .py\uFF1B\u627E\u4E0D\u5230\u89E3\u91CA\u5668\u65F6\u9000\u5316\u4E3A\u6B63\u5219\u8FD1\u4F3C\u3002",setAi:"AI \u89E3\u8BFB",setAiHint:"\u5141\u8BB8\u9875\u9762\u4E0A\u7684\u300CAI \u89E3\u8BFB\u300D\u6309\u94AE\u8C03\u7528\u6A21\u578B\u3002",setModel:"\u89E3\u8BFB\u6A21\u578B",setModelHint:"\u9ED8\u8BA4\u8DDF\u968F DSH \u7684\u9ED8\u8BA4\u6A21\u578B\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u6307\u5B9A\u3002",setScope:"\u89E3\u8BFB\u7C92\u5EA6",setScopeView:"\u6574\u5F20\u56FE",setScopeModule:"\u5355\u4E2A\u6A21\u5757",setLayout:"\u56FE\u5E03\u5C40",setDirection:"\u65B9\u5411",setDirectionRight:"\u4ECE\u5DE6\u5230\u53F3",setDirectionDown:"\u4ECE\u4E0A\u5230\u4E0B",setDensity:"\u5BC6\u5EA6",setDensityCompact:"\u7D27\u51D1",setDensityComfortable:"\u5BBD\u677E",setAnimate:"\u52A8\u753B",setAnimateHint:"AI \u65B0\u589E\u7684\u8FDE\u7EBF\u4F7F\u7528\u6D41\u52A8\u865A\u7EBF\u3002",setLang:"\u754C\u9762\u8BED\u8A00",setLangAuto:"\u8DDF\u968F\u5BBF\u4E3B",setStorage:"\u5B58\u50A8",setStorageHint:"\u5206\u6790\u4EA7\u7269\u5199\u5728\u9879\u76EE\u91CC\u7684\u8FD9\u4E2A\u76EE\u5F55\uFF0C\u53EF\u63D0\u4EA4\u3001\u53EF\u5206\u4EAB\u3002",setAtlasDir:"\u4EA7\u7269\u76EE\u5F55",setClearCache:"\u6E05\u7A7A\u672C\u673A\u7F13\u5B58",setClearCacheHint:"\u5220\u9664\u4E8B\u5B9E\u5C42\u7F13\u5B58\uFF08\u4E0D\u52A8 overlay.json\uFF09\uFF0C\u4E0B\u6B21\u6253\u5F00\u4F1A\u91CD\u65B0\u626B\u63CF\u3002",setClearOverlay:"\u5220\u9664\u9879\u76EE\u91CC\u7684 overlay.json",setClearOverlayHint:"\u6062\u590D\u4E3A\u7EAF\u81EA\u52A8\u7ED3\u679C\uFF0CAI \u7684\u6539\u52A8\u4E0E\u6CE8\u89E3\u4F1A\u4E00\u8D77\u6D88\u5931\u3002",setCurrentProject:"\u5F53\u524D\u9879\u76EE",setPythonFound:"Python \u89E3\u6790\u5668",setPythonMissing:"\u672A\u627E\u5230 Python \u89E3\u91CA\u5668\uFF08\u4F7F\u7528\u6B63\u5219\u8FD1\u4F3C\uFF09",setSaved:"\u5DF2\u4FDD\u5B58",setDanger:"\u5371\u9669\u64CD\u4F5C",toastScanStarted:"\u5DF2\u5F00\u59CB\u5206\u6790",toastNoteSaved:"\u6CE8\u89E3\u5DF2\u4FDD\u5B58",toastSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",toastCleared:"\u5DF2\u6E05\u7A7A",aiDisabled:"AI \u89E3\u8BFB\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED",noModel:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u91CC\u6307\u5B9A",openInPage:"\u5728 Ariadne \u4E2D\u6253\u5F00",openFile:"\u6253\u5F00\u6587\u4EF6",selectProject:"\u5207\u6362\u9879\u76EE\u2026"},Ik={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"Project structure graphs and AI reading",viewOverview:"Overview",viewInteraction:"Interaction",viewLogic:"Code logic",viewFlow:"Flow",viewData:"Data flow",refresh:"Analyze again",analyzing:"Analyzing",ready:"Analyzed",idle:"Not analyzed",failed:"Failed",scanning:"Scanning",loadCached:"Loaded from cache",fit:"Fit view",search:"Find node",openFull:"Open full page",copyPath:"Copy path",copied:"Copied",interpret:"Explain with AI",interpreting:"Explaining\u2026",save:"Save",cancel:"Cancel",close:"Close",edit:"Edit",scanNow:"Start analysis",rescan:"Analyze again",openNode:"Details",chooseProject:"Choose project",projectCard:"Project",scaleCard:"Size",entryCard:"Entry points",entryHint:"Where requests enter the system",hubCard:"Hubs",hubHint:"Modules with the most references and symbols",orderCard:"Reading order",mapCard:"Structure map",mapHint:"Click a node for details; scroll to zoom, drag to pan",aiCard:"AI reading",aiEmpty:"No reading yet. Ask the current model to read this graph.",aiSaved:"Saved into overlay.json and kept for next time.",emptyNoProject:"No project selected",emptyNoProjectHint:"Ariadne follows the session working directory. You can also paste an absolute path.",emptyNoFacts:"Nothing analyzed yet",emptyNoFactsHint:"Start an analysis. Large repos first get the backbone shape, then details on demand.",emptyView:"This view is empty",emptyViewHint:"The project may not have that structure, or the current depth missed it.",pathPlaceholder:"/absolute/path/to/project",kindRoute:"route",kindEntry:"entry",kindComponent:"component",kindFunction:"function",kindHandler:"handler",kindEvent:"event",kindModule:"module",kindData:"data",kindApi:"API",kindDb:"database",kindEnv:"env",kindLayer:"layer",kindPlaceholder:"empty",kindNote:"note",detailOverview:"Overview",detailSymbols:"Symbols",detailDeps:"Imports",detailImporters:"Imported by",detailSnippet:"Snippet",detailNote:"Note",detailNoteHint:"Notes are stored in the project overlay.json together with AI edits.",detailNoFile:"This node has no file",detailLines:"lines",detailExports:"Exports",statusRunning:"Analyzing",statusIdle:"Idle",statusDone:"Ready",statusError:"Error",statusFiles:"files",legend:"Legend",nodesCount:"nodes",edgesCount:"edges",zoomHint:"Scroll to zoom \xB7 drag to pan",rightTitle:"Structure",rightContext:"Selected node",rightNoSelection:"Click a node in the Ariadne page to see its structure here.",rightSummary:"Project summary",rightViews:"Views",rightAi:"AI reading",rightStatus:"Analysis",rightOpenPage:"Open full page",setView:"Default page",setViewHint:"Which page opens first.",setAuto:"Analyze on open",setAutoHint:"Scan when the page opens; watch mode arrives later.",setAutoOnOpen:"On open",setAutoManual:"Manual",setAutoWatch:"On file change",setDepth:"Analysis size",setDepthHint:"Maximum code files parsed per run; the rest are dropped by depth and role.",setMaxFiles:"Max files",setMaxBytes:"Max file size",setInclude:"Include globs",setIncludeHint:"One per line; empty = all code files, e.g. src/**",setExclude:"Exclude globs",setExcludeHint:"One per line, e.g. **/*.test.ts, legacy/**",setPython:"Parse Python",setPythonHint:"Uses CPython ast; falls back to a regex approximation without an interpreter.",setAi:"AI reading",setAiHint:"Allow the on-page Explain button to call a model.",setModel:"Model",setModelHint:"Follows the DSH default model unless set here.",setScope:"Scope",setScopeView:"Whole graph",setScopeModule:"Single module",setLayout:"Layout",setDirection:"Direction",setDirectionRight:"Left to right",setDirectionDown:"Top to bottom",setDensity:"Density",setDensityCompact:"Compact",setDensityComfortable:"Comfortable",setAnimate:"Animation",setAnimateHint:"AI-added edges render as flowing dashes.",setLang:"Interface language",setLangAuto:"Follow host",setStorage:"Storage",setStorageHint:"Analysis artifacts live in this project folder and can be committed.",setAtlasDir:"Artifact folder",setClearCache:"Clear local cache",setClearCacheHint:"Drops the facts cache (keeps overlay.json); next open rescans.",setClearOverlay:"Delete overlay.json",setClearOverlayHint:"Restores pure automatic output; AI edits and notes are removed.",setCurrentProject:"Current project",setPythonFound:"Python parser",setPythonMissing:"No Python interpreter (regex approximation)",setSaved:"Saved",setDanger:"Danger zone",toastScanStarted:"Analysis started",toastNoteSaved:"Note saved",toastSettingsSaved:"Settings saved",toastCleared:"Cleared",aiDisabled:"AI reading is disabled in settings",noModel:"No model available; pick one in settings",openInPage:"Open in Ariadne",openFile:"Open file",selectProject:"Switch project\u2026"},Pk={zh:Ji,en:Ik};function jn(e){let t=Pk[e]||Ji,n=Ji;return r=>t[r]??n[r]??r}function qn(e,t){if(e==="zh"||e==="en")return e;let n=String(t||"").toLowerCase();return n.startsWith("zh")?"zh":n.startsWith("en")?"en":"zh"}function ta(e,t){let n=(()=>{try{if(typeof t=="function"){let i=t();if(typeof i=="string"&&i.trim())return i}}catch{}try{return document.documentElement.lang||"zh"}catch{return"zh"}})(),r=qn(e.snapshot?.settings?.locale,n);return[T.useMemo(()=>jn(r),[r]),r]}function ea(e){let t=e.snapshot?.active;return t?{name:t.name,root:t.root}:null}function Ak(e){let{state:t,tr:n,actions:r}=e,o=ea(t),[i,a]=T.useState(!1),[s,l]=T.useState(""),c=()=>{let d=s.trim();d&&r.activate(d),a(!1),l("")};return T.createElement("div",{className:"ari-topbar",style:{flexWrap:"wrap"}},T.createElement("div",{className:"ari-brand"},T.createElement("span",{className:"ari-logo"},T.createElement(Le,{size:16,active:!0})),T.createElement("span",{className:"ari-title"},"Ariadne")),o?T.createElement("div",{className:"ari-project"},T.createElement("button",{type:"button",className:"ari-project-name ari-link",title:n("selectProject"),onClick:()=>a(d=>!d),style:{border:"none",background:"transparent",padding:0,font:"inherit",cursor:"pointer"}},o.name),e.compact?null:T.createElement("span",{className:"ari-project-path",title:o.root},o.root)):null,T.createElement("div",{className:"ari-spacer"}),T.createElement(Yr,{status:t.snapshot?.status,tr:n}),o?T.createElement(T.Fragment,null,T.createElement(de,{variant:"ghost",onClick:()=>a(d=>!d),title:n("selectProject")},n("selectProject").replace("\u2026","")),T.createElement(de,{icon:T.createElement(nt,null),onClick:r.scan},n("rescan"))):null,i?T.createElement("div",{style:{flexBasis:"100%",display:"flex",gap:8,paddingTop:6}},T.createElement("input",{className:"ari-input",style:{fontFamily:"var(--dsh-font-family-code, ui-monospace, monospace)",fontSize:11.5},value:s,placeholder:n("pathPlaceholder"),onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Enter"&&c(),d.key==="Escape"&&a(!1)},autoFocus:!0}),T.createElement(de,{variant:"primary",onClick:c},n("scanNow")),T.createElement(de,{variant:"ghost",onClick:()=>a(!1)},n("cancel"))):null)}function na(e){let{state:t,actions:n}=e,[r]=ta(t,e.hostLanguage),o=t.activeView||"overview",i=a=>n.setView(a);return T.createElement("div",{className:"ari-root"},T.createElement(Ak,{state:t,tr:r,actions:n}),t.error?T.createElement("div",{className:"ari-error",style:{alignItems:"center"}},T.createElement("span",{style:{flex:1}},t.error),n.retry?T.createElement(de,{variant:"ghost",onClick:n.retry},"\u91CD\u8BD5"):null,n.dismissError?T.createElement(He,{title:r("close"),onClick:n.dismissError},T.createElement("span",{style:{fontSize:12}},"\u2715")):null):null,T.createElement("div",{className:"ari-body"},T.createElement("div",{className:"ari-main"},t.snapshot?.active?T.createElement(Ui,{state:t,tr:r,onPick:i}):null,o==="overview"?T.createElement(Zi,{state:t,actions:n,tr:r,lang:"zh"}):T.createElement(Ki,{state:t,actions:n,tr:r,view:o})),t.node||t.nodeLoading?T.createElement(Qi,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?T.createElement("div",{className:"ari-toast"},t.toast):null)}function ra(e){let{state:t,actions:n}=e,[r]=ta(t,e.hostLanguage),o=t.activeView||"overview";return T.createElement("div",{className:"ari-root ari-inline"},T.createElement("div",{className:"ari-topbar",style:{minHeight:44,paddingTop:0}},T.createElement("div",{className:"ari-brand"},T.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},T.createElement(Le,{size:14,active:!0})),T.createElement("span",{className:"ari-title",style:{fontSize:13}},"Ariadne")),ea(t)?T.createElement("span",{className:"ari-project-name"},ea(t).name):null,T.createElement("div",{className:"ari-spacer"}),T.createElement(Yr,{status:t.snapshot?.status,tr:r}),T.createElement(de,{variant:"ghost",icon:T.createElement(gn,{size:13}),onClick:()=>e.onOpenPanel?.()},r("openFull")),T.createElement(de,{icon:T.createElement(nt,null),onClick:n.scan},r("rescan"))),t.snapshot?.active?T.createElement(Ui,{state:t,tr:r,onPick:i=>n.setView(i),compact:!0}):null,t.error?T.createElement("div",{className:"ari-error"},t.error):null,T.createElement("div",{className:"ari-body"},T.createElement("div",{className:"ari-main"},o==="overview"?T.createElement(Zi,{state:t,actions:n,tr:r,lang:"zh",compact:!0}):T.createElement(Ki,{state:t,actions:n,tr:r,view:o,compact:!0})),t.node||t.nodeLoading?T.createElement(Qi,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?T.createElement("div",{className:"ari-toast"},t.toast):null)}function oa(e){let{state:t,actions:n}=e,[r]=ta(t,e.hostLanguage),[o,i]=T.useState(!1),a=t.snapshot,s=a?.summary,l=s?.counts||{},c=t.node,d=t.activeView||"overview",f=t.aiText[`view:${d}`]||d==="overview"&&t.graphs.overview?.overviewText||"",u=a?.settings?.ai?.enabled!==!1,p=async()=>{if(c){i(!0);try{await n.interpret({nodeId:c.id})}finally{i(!1)}}};return T.createElement("div",{className:"ari-root ari-right"},T.createElement("div",{className:"ari-right-head"},T.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},T.createElement(Le,{size:14,active:!0})),T.createElement("strong",{style:{fontSize:13}},r("rightTitle")),T.createElement("div",{className:"ari-spacer"}),T.createElement(He,{title:r("rightOpenPage"),onClick:()=>e.onOpenPanel?.()},T.createElement(gn,{size:14})),T.createElement(He,{title:r("rescan"),onClick:n.scan},T.createElement(nt,{size:14}))),t.error?T.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,a?.active?T.createElement(T.Fragment,null,T.createElement("section",{className:"ari-right-section"},T.createElement("div",{className:"ari-right-title"},r("rightStatus")),T.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},T.createElement(Yr,{status:a.status,tr:r}),s?.durationMs?T.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},`${(s.durationMs/1e3).toFixed(1)}s`):null)),s?T.createElement("section",{className:"ari-right-section"},T.createElement("div",{className:"ari-right-title"},r("rightSummary")),T.createElement("div",{style:{fontSize:13,fontWeight:600}},s.name),T.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:s.root},s.root),T.createElement("div",{className:"ari-metrics","data-compact":"1",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))",marginTop:4}},T.createElement("div",{className:"ari-metric"},T.createElement("span",{className:"ari-metric-num"},l.files??0),T.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),T.createElement("div",{className:"ari-metric"},T.createElement("span",{className:"ari-metric-num"},l.components??0),T.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),T.createElement("div",{className:"ari-metric"},T.createElement("span",{className:"ari-metric-num"},l.routes??0),T.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531"))),T.createElement("div",{className:"ari-chips",style:{marginTop:2}},(s.stack||[]).slice(0,6).map(g=>T.createElement(Se,{key:g.name},g.name)))):null,T.createElement("section",{className:"ari-right-section"},T.createElement("div",{className:"ari-right-title"},r("rightViews")),T.createElement("div",{className:"ari-chips"},(a?.views||[]).map(g=>{let y=Ft[g]||Ft.overview,b=(a?.catalog||[]).find(x=>x.id===g);return T.createElement(Se,{key:g,tone:d===g?"accent":void 0,onClick:()=>n.setView(g),title:b?.title},T.createElement(y,{size:12}),b?.title||g,b?.count?T.createElement("span",{style:{opacity:.6}},b.count):null)}))),T.createElement("section",{className:"ari-right-section"},T.createElement("div",{className:"ari-right-title"},r("rightContext")),c?T.createElement("div",{style:{display:"flex",flexDirection:"column",gap:6}},T.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0}},T.createElement("span",{className:"ari-legend-swatch",style:{color:ut[c.kind]||"var(--ari-text-3)",width:7,height:7,borderRadius:4}}),T.createElement("span",{style:{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},c.name),T.createElement(Se,null,Fn(r,c.kind))),c.file?T.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)"}},c.file,":",c.line):null,c.symbols?.length?T.createElement("div",{className:"ari-chips"},c.symbols.slice(0,8).map(g=>T.createElement(Se,{key:g.name,title:g.kind},g.name))):null,c.note?.text?T.createElement(We,{text:c.note.text,compact:!0}):null,T.createElement("div",{style:{display:"flex",gap:6}},T.createElement(de,{variant:"ghost",icon:T.createElement(Nt,{size:13}),disabled:o||!u,title:u?void 0:r("aiDisabled"),onClick:p},r(o?"interpreting":"interpret")),T.createElement(de,{variant:"ghost",onClick:()=>e.onOpenPanel?.()},r("rightOpenPage")))):T.createElement("div",{style:{fontSize:12,color:"var(--ari-text-3)",lineHeight:1.6}},r("rightNoSelection"))),f?T.createElement("section",{className:"ari-right-section"},T.createElement("div",{className:"ari-right-title"},r("rightAi")),T.createElement(We,{text:f,compact:!0})):null):T.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}))}function ia(e){return T.createElement(Le,{size:e.size||18,active:e.active})}var W=_e(require("react"),1);var Ok=["overview","interaction","logic","flow","data"];function Rk(e,t){return e(`view${t.charAt(0).toUpperCase()}${t.slice(1)}`)}function aa(e){let{state:t,tr:n,api:r}=e,o=t.snapshot?.settings,[i,a]=W.useState(null),[s,l]=W.useState(""),[c,d]=W.useState(""),[f,u]=W.useState("");if(W.useEffect(()=>{r.models().then(a).catch(()=>a({available:[],resolved:null}))},[]),W.useEffect(()=>{o&&(l((o.analysis.include||[]).join(`
`)),d((o.analysis.exclude||[]).join(`
`)),u(o.atlasDir))},[o?.analysis.include?.join("|"),o?.analysis.exclude?.join("|"),o?.atlasDir]),!o)return W.createElement("div",{className:"ari-settings"},"\u2026");let p=async h=>{let w=await r.save(h);return w?r.toast(n("setSaved")):r.toast(String(t.error||n("failed"))),w},g=h=>{try{return typeof window<"u"&&window.confirm(h)}catch{return!1}},y=i?.available||[],b=[{id:"",label:"\u8DDF\u968F DSH \u9ED8\u8BA4"},...y.map(h=>({id:h.id,label:h.name||h.id}))],x=o.ai.provider||"",_=W.useMemo(()=>{let w=y.find(k=>k.id===x)?.models||[];return[{id:"",label:"\u9ED8\u8BA4\u6A21\u578B"},...w.map(k=>({id:k.id,label:k.name||k.id}))]},[y,x]),m=t.snapshot?.status?.python;return W.createElement("div",{className:"ari-settings"},t.error?W.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setView")),W.createElement("div",{className:"ari-group-hint"},n("setViewHint")),W.createElement(me,{label:n("setView")},W.createElement(ft,{value:o.defaultView,options:Ok.map(h=>({id:h,label:Rk(n,h)})),onChange:h=>p({defaultView:h})})),W.createElement(me,{label:n("setLang")},W.createElement(ft,{value:o.locale,options:[{id:"auto",label:n("setLangAuto")},{id:"zh",label:"\u4E2D\u6587"},{id:"en",label:"English"}],onChange:h=>p({locale:h})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setLayout")),W.createElement(me,{label:n("setDirection")},W.createElement(ft,{value:o.layout.direction,options:[{id:"RIGHT",label:n("setDirectionRight")},{id:"DOWN",label:n("setDirectionDown")}],onChange:h=>p({layout:{direction:h}})})),W.createElement(me,{label:n("setDensity")},W.createElement(ft,{value:o.layout.density,options:[{id:"compact",label:n("setDensityCompact")},{id:"comfortable",label:n("setDensityComfortable")}],onChange:h=>p({layout:{density:h}})})),W.createElement(me,{label:n("setAnimate"),hint:n("setAnimateHint")},W.createElement(Yn,{checked:o.layout.animate!==!1,onChange:h=>p({layout:{animate:h}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAuto")),W.createElement("div",{className:"ari-group-hint"},n("setAutoHint")),W.createElement(me,{label:n("setAuto")},W.createElement(ft,{value:o.autoAnalyze,options:[{id:"onOpen",label:n("setAutoOnOpen")},{id:"manual",label:n("setAutoManual")},{id:"watch",label:`${n("setAutoWatch")} \xB7 \u672A\u652F\u6301`}],onChange:h=>{if(h==="watch"){r.toast("\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u8FD8\u6CA1\u5B9E\u73B0\uFF0C\u5148\u6309\u201C\u624B\u52A8\u201D\u5904\u7406");return}p({autoAnalyze:h})}})),W.createElement(me,{label:n("setDepth"),hint:n("setDepthHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-end"}},W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxFiles"),W.createElement(Qr,{value:o.analysis.maxFiles,min:0,max:5e4,step:200,onCommit:h=>p({analysis:{maxFiles:h}})})),W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxBytes")," (KB)",W.createElement(Qr,{value:Math.round(o.analysis.maxFileBytes/1024),min:8,max:8192,step:64,onCommit:h=>p({analysis:{maxFileBytes:h*1024}})})))),W.createElement(me,{label:n("setInclude"),hint:n("setIncludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:s,rows:3,spellCheck:!1,onChange:h=>l(h.target.value),onBlur:()=>p({analysis:{include:s.split(`
`).map(h=>h.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setExclude"),hint:n("setExcludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:c,rows:3,spellCheck:!1,onChange:h=>d(h.target.value),onBlur:()=>p({analysis:{exclude:c.split(`
`).map(h=>h.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setPython"),hint:m?.available?`${n("setPythonFound")} \xB7 ${m.version}`:n("setPythonMissing")},W.createElement(Yn,{checked:o.analysis.python!==!1,onChange:h=>p({analysis:{python:h}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAi")),W.createElement(me,{label:n("setAi"),hint:n("setAiHint")},W.createElement(Yn,{checked:o.ai.enabled!==!1,onChange:h=>p({ai:{enabled:h}})})),W.createElement(me,{label:n("setModel"),hint:i?.resolved?`\u5F53\u524D\u751F\u6548\uFF1A${i.resolved.provider} / ${i.resolved.model}`:n("setModelHint")},W.createElement("div",{style:{display:"flex",gap:8}},W.createElement(Jr,{value:x,width:150,options:b,onChange:h=>p({ai:{provider:h||null,model:null}})}),W.createElement(Jr,{value:o.ai.model||"",width:170,options:_,onChange:h=>p({ai:{model:h||null}})}))),W.createElement(me,{label:n("setScope"),hint:n("setModelHint")},W.createElement(ft,{value:o.ai.scope,options:[{id:"view",label:n("setScopeView")},{id:"module",label:n("setScopeModule")}],onChange:h=>p({ai:{scope:h}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setStorage")),W.createElement("div",{className:"ari-group-hint"},n("setStorageHint")),W.createElement(me,{label:n("setAtlasDir"),stack:!0},W.createElement(_a,{value:f,mono:!0,onCommit:h=>p({atlasDir:h})})),W.createElement(me,{label:n("setCurrentProject"),stack:!0},W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-2)",wordBreak:"break-all"}},t.snapshot?.active?.root||"\u2014"),t.snapshot?.overlay?W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.snapshot.overlay.file):null)),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title",style:{color:"var(--ari-k-entry)"}},n("setDanger")),W.createElement(me,{label:n("setClearCache"),hint:n("setClearCacheHint")},W.createElement(de,{onClick:()=>{g(n("setClearCacheHint"))&&r.resetCache()}},n("setClearCache"))),W.createElement(me,{label:n("setClearOverlay"),hint:n("setClearOverlayHint")},W.createElement(de,{onClick:()=>{g(n("setClearOverlayHint"))&&r.resetOverlay()}},n("setClearOverlay")))),W.createElement(Na,{text:t.toast}))}var un="ariadne",sa="ariadne",zk="ariadne",Sf="ariadne-structure",Cf="dsh-ariadne/structure",Dk=`${String(ya)}
${String(xa)}`,Tk={zh:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"\u9879\u76EE\u7ED3\u6784\u56FE\uFF1A\u4EA4\u4E92\u5C42\u3001\u4EE3\u7801\u903B\u8F91\u3001\u6D41\u7A0B\u4E0E\u6570\u636E\u6D41",rightTitle:"\u7ED3\u6784\u901F\u89C8"},en:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"Project structure graphs: interaction, logic, flow and data",rightTitle:"Structure"}},Lk=["slots","locale"];function $k(e){return e.replace(/\\/g,"/").split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t).replace(/%3A/gi,":")).join("/")}function Hk(e){let t=new pn,n={steps:[],errors:[]},r=(u,p,g)=>{try{let y=p();return n.steps.push(u),y}catch(y){return n.errors.push({step:u,message:String(y?.message??y)}),g}},o=()=>{try{n.href=typeof location<"u"?`${location.origin}${location.pathname}`:"",Ee("client-report",{report:n,ua:typeof navigator<"u"?navigator.userAgent:""}).catch(()=>{})}catch{}},i=(u,p,g)=>r(u,()=>e.effect(p,g),()=>{});r("locale",()=>e.effect(()=>e.locale.register(un,Tk),"ariadne: locale dictionaries"),()=>{});let a=e.locale.bind(un);i("styles",()=>{let u=document.createElement("style");return u.setAttribute("data-ariadne-style","1"),u.textContent=Dk,document.head.appendChild(u),()=>{try{u.remove()}catch{}}},"ariadne: styles"),i("bridge",()=>(t.boot(),()=>t.dispose()),"ariadne: host bridge");let s=()=>{try{let u=e.locale,p=[typeof u.get=="function"?u.get():void 0,typeof u.current=="function"?u.current():void 0,u.language,u.locale,u.preference];for(let g of p)if(typeof g=="string"&&g.trim())return g}catch{}return document.documentElement.lang||"zh"},l=()=>{try{e.layout?.selectPanel?.(sa)}catch{}},c=()=>{try{e.get?.("sidebarRight")?.openTab?.(Sf)}catch{}},d=u=>{try{navigator.clipboard?.writeText(u),t.toast("\u5DF2\u590D\u5236")}catch{}},f={scan:()=>t.scan(),setView:u=>t.setView(u),activate:u=>t.activate(u),selectNode:u=>t.selectNode(u),interpret:u=>t.interpret(u),saveNote:(u,p)=>t.saveNote(u,p),loadView:u=>t.loadView(u),copy:d,openFile:(u,p)=>{let g=t.state.snapshot?.active?.root;if(!g)return;let y=`${g.replace(/\\/g,"/")}/${u}`;try{let b=`dsh-resource://file/absolute/${$k(y)}`;if(e.sidebarRight?.openResource?.(b,{params:{line:p}})!==void 0)return}catch{}d(y)},saveSettings:u=>t.saveSettings(u),models:()=>t.models(),resetCache:async()=>{try{await Ee("reset",{what:"cache"}),t.toast("\u5DF2\u6E05\u7A7A\u7F13\u5B58"),t.scan()}catch(u){t.toast(String(u?.message??u))}},resetOverlay:async()=>{try{let u=t.state.snapshot?.overlay?.file;await Ee("reset",{what:"overlay",file:u}),t.toast("\u5DF2\u5220\u9664 overlay.json"),t.loadView(t.state.activeView)}catch(u){t.toast(String(u?.message??u))}},toast:u=>t.toast(u),retry:()=>t.reload(),dismissError:()=>t.clearError(),openPanel:l,openRightTab:c,hostLanguage:s};i("sidebar-entry",()=>{let u=e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:sa,order:32,label:"Ariadne"},ia));return()=>{try{u?.()}catch{}}},"ariadne: sidebar entry"),i("main-panel",()=>{let u=e.slots.inject("main",()=>e.slots.register({name:"main",key:sa,locale:un,inject:()=>({api:f,hostLanguage:s,onOpenPanel:l,hooks:{ariadne:t}})},If));return()=>{try{u?.()}catch{}}},"ariadne: main panel"),i("settings-section",()=>{let u=[];return u.push(e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"ariadne",order:34,label:()=>a("settingsSection"),locale:un,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t}})},Of))),u.push(e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"ariadne"},p=>ue.createElement(Le,{size:p?.size||16,active:p?.active})))),()=>{for(let p of u)try{p?.()}catch{}}},"ariadne: settings section"),i("conversation-view",()=>{let u=e.slots.inject("conversation.view",()=>e.slots.register({name:"conversation.view",id:zk,order:30,locale:un,label:()=>a("viewTab"),inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l,onOpenRightTab:c})},Pf));return()=>{try{u?.()}catch{}}},"ariadne: conversation view"),i("right-tab",()=>{let u=e.get?.("sidebarRightTabs");if(!u?.register)return()=>{};let p=u.register({id:Cf,kind:Sf,priority:"extension",title:()=>a("rightTitle"),guide:[{id:"structure",order:30,title:()=>a("rightTitle"),description:()=>a("settingsDescription"),icon:y=>ue.createElement(Le,{size:y?.size||20,active:!0})}],keepMounted:!0}),g=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Cf,locale:un,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l})},Af));return()=>{try{g?.()}catch{}try{p?.()}catch{}}},"ariadne: right sidebar tab"),i("focus-navigation",()=>{let u=!1,p=t.subscribe(()=>{t.pendingOpen&&!u&&(u=!0,t.pendingOpen=!1,l(),setTimeout(()=>{u=!1},400))});return()=>p()},"ariadne: focus navigation"),setTimeout(o,400),setTimeout(o,2500)}function Mf(e,t){try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:e,error:String(t?.stack??t??"").slice(0,4e3)})}).catch(()=>{})}catch{}}var fn=class extends ue.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t){Mf(`render:${this.props.label}`,t)}render(){return this.state.error?ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error",style:{margin:0}},"Ariadne \u6E32\u67D3\u5931\u8D25\uFF1A",String(this.state.error?.message??this.state.error))):this.props.children}};function Gr(e){return(typeof e?.useAriadne=="function"?e.useAriadne:()=>null)(n=>n)}function If(e){let t=Gr(e);return ue.useEffect(()=>{Mf("main-props",new Error("keys="+Object.keys(e).join(",")+" hooks="+typeof e.useAriadne+" api="+typeof e.api))},[]),t?ue.createElement(fn,{label:"main"},ue.createElement(na,{state:t,actions:e.api,hostLanguage:e.hostLanguage})):ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Pf(e){let t=Gr(e);return t?ue.createElement(fn,{label:"inline"},ue.createElement(ra,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-inline",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Af(e){let t=Gr(e);return t?ue.createElement(fn,{label:"right"},ue.createElement(oa,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-right",style:{padding:16}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Of(e){let t=Gr(e),n=qn(t?.snapshot?.settings?.locale,typeof e.hostLanguage=="function"?e.hostLanguage():"zh"),r=ue.useMemo(()=>jn(n),[n]);return t?ue.createElement(fn,{label:"settings"},ue.createElement(aa,{state:t,tr:r,api:e.api})):ue.createElement("div",{className:"ari-settings"},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}var Vk={Markdown:We,MainPage:na,InlinePage:ra,RightPane:oa,SettingsSection:aa,SidebarIcon:ia,MainSlot:If,InlineSlot:Pf,RightSlot:Af,SettingsSlot:Of,AriadneMark:Le,makeT:jn,detectLang:qn};

    var __apply = module.exports && module.exports.apply;
    if (typeof __apply === "function" && !__apply.__wrapped) {
      var __orig = __apply;
      var __wrapped = function (ctx) {
        __report("apply-enter", "");
        try { return __orig(ctx); } catch (error) { __report("apply", error); throw error; }
      };
      __wrapped.__wrapped = true;
      module.exports.apply = __wrapped;
    }
    return module.exports;
  } catch (error) {
    __report("factory", error);
    throw error;
  }
}});
