window.__ModuleLoader__.load({id:"dsh-codemind",factory:function(require){
  var __report = function (stage, error) {
    try {
      var text = String((error && (error.stack || error.message)) || error || "");
      fetch("/codemind/rpc", { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ cmd: "client-error", stage: stage, error: text.slice(0, 4000) }) }).catch(function () {});
    } catch (_) {}
  };
  __report("factory-enter", "");
  try {
    var module={exports:{}};var exports=module.exports;var React=require("react");
var Vh=Object.create;var Gn=Object.defineProperty;var Bh=Object.getOwnPropertyDescriptor;var Fh=Object.getOwnPropertyNames;var jh=Object.getPrototypeOf,Wh=Object.prototype.hasOwnProperty;var Q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),qh=(e,t)=>{for(var n in t)Gn(e,n,{get:t[n],enumerable:!0})},ws=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Fh(t))!Wh.call(e,r)&&r!==n&&Gn(e,r,{get:()=>t[r],enumerable:!(o=Bh(t,r))||o.enumerable});return e};var Ee=(e,t,n)=>(n=e!=null?Vh(jh(e)):{},ws(t||!e||!e.__esModule?Gn(n,"default",{value:e,enumerable:!0}):n,e)),Yh=e=>ws(Gn({},"__esModule",{value:!0}),e);var Sc=Q(Nc=>{"use strict";var ln=require("react");function v0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var k0=typeof Object.is=="function"?Object.is:v0,_0=ln.useState,E0=ln.useEffect,N0=ln.useLayoutEffect,S0=ln.useDebugValue;function C0(e,t){var n=t(),o=_0({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return N0(function(){r.value=n,r.getSnapshot=t,wi(r)&&i({inst:r})},[e,n,t]),E0(function(){return wi(r)&&i({inst:r}),e(function(){wi(r)&&i({inst:r})})},[e]),S0(n),n}function wi(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!k0(e,n)}catch{return!0}}function M0(e,t){return t()}var I0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?M0:C0;Nc.useSyncExternalStore=ln.useSyncExternalStore!==void 0?ln.useSyncExternalStore:I0});var Mc=Q((lE,Cc)=>{"use strict";Cc.exports=Sc()});var Pc=Q(Ic=>{"use strict";var Do=require("react"),P0=Mc();function O0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var R0=typeof Object.is=="function"?Object.is:O0,A0=P0.useSyncExternalStore,z0=Do.useRef,D0=Do.useEffect,T0=Do.useMemo,L0=Do.useDebugValue;Ic.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=z0(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=T0(function(){function c(h){if(!l){if(l=!0,d=h,h=o(h),r!==void 0&&s.hasValue){var p=s.value;if(r(p,h))return f=p}return f=h}if(p=f,R0(d,h))return p;var y=o(h);return r!==void 0&&r(p,y)?(d=h,p):(d=h,f=y)}var l=!1,d,f,u=n===void 0?null:n;return[function(){return c(t())},u===null?void 0:function(){return c(u())}]},[t,n,o,r]);var a=A0(e,i[0],i[1]);return D0(function(){s.hasValue=!0,s.value=a},[a]),L0(a),a}});var Rc=Q((uE,Oc)=>{"use strict";Oc.exports=Pc()});var Fo=Q((DE,td)=>{"use strict";var ow="\0",Bt="\0",Ql="",Ii=class{_isDirected=!0;_isMultigraph=!1;_isCompound=!1;_label;_defaultNodeLabelFn=()=>{};_defaultEdgeLabelFn=()=>{};_nodes={};_in={};_preds={};_out={};_sucs={};_edgeObjs={};_edgeLabels={};_nodeCount=0;_edgeCount=0;_parent;_children;constructor(t){t&&(this._isDirected=Object.hasOwn(t,"directed")?t.directed:!0,this._isMultigraph=Object.hasOwn(t,"multigraph")?t.multigraph:!1,this._isCompound=Object.hasOwn(t,"compound")?t.compound:!1),this._isCompound&&(this._parent={},this._children={},this._children[Bt]={})}isDirected(){return this._isDirected}isMultigraph(){return this._isMultigraph}isCompound(){return this._isCompound}setGraph(t){return this._label=t,this}graph(){return this._label}setDefaultNodeLabel(t){return this._defaultNodeLabelFn=t,typeof t!="function"&&(this._defaultNodeLabelFn=()=>t),this}nodeCount(){return this._nodeCount}nodes(){return Object.keys(this._nodes)}sources(){var t=this;return this.nodes().filter(n=>Object.keys(t._in[n]).length===0)}sinks(){var t=this;return this.nodes().filter(n=>Object.keys(t._out[n]).length===0)}setNodes(t,n){var o=arguments,r=this;return t.forEach(function(i){o.length>1?r.setNode(i,n):r.setNode(i)}),this}setNode(t,n){return Object.hasOwn(this._nodes,t)?(arguments.length>1&&(this._nodes[t]=n),this):(this._nodes[t]=arguments.length>1?n:this._defaultNodeLabelFn(t),this._isCompound&&(this._parent[t]=Bt,this._children[t]={},this._children[Bt][t]=!0),this._in[t]={},this._preds[t]={},this._out[t]={},this._sucs[t]={},++this._nodeCount,this)}node(t){return this._nodes[t]}hasNode(t){return Object.hasOwn(this._nodes,t)}removeNode(t){var n=this;if(Object.hasOwn(this._nodes,t)){var o=r=>n.removeEdge(n._edgeObjs[r]);delete this._nodes[t],this._isCompound&&(this._removeFromParentsChildList(t),delete this._parent[t],this.children(t).forEach(function(r){n.setParent(r)}),delete this._children[t]),Object.keys(this._in[t]).forEach(o),delete this._in[t],delete this._preds[t],Object.keys(this._out[t]).forEach(o),delete this._out[t],delete this._sucs[t],--this._nodeCount}return this}setParent(t,n){if(!this._isCompound)throw new Error("Cannot set parent in a non-compound graph");if(n===void 0)n=Bt;else{n+="";for(var o=n;o!==void 0;o=this.parent(o))if(o===t)throw new Error("Setting "+n+" as parent of "+t+" would create a cycle");this.setNode(n)}return this.setNode(t),this._removeFromParentsChildList(t),this._parent[t]=n,this._children[n][t]=!0,this}_removeFromParentsChildList(t){delete this._children[this._parent[t]][t]}parent(t){if(this._isCompound){var n=this._parent[t];if(n!==Bt)return n}}children(t=Bt){if(this._isCompound){var n=this._children[t];if(n)return Object.keys(n)}else{if(t===Bt)return this.nodes();if(this.hasNode(t))return[]}}predecessors(t){var n=this._preds[t];if(n)return Object.keys(n)}successors(t){var n=this._sucs[t];if(n)return Object.keys(n)}neighbors(t){var n=this.predecessors(t);if(n){let r=new Set(n);for(var o of this.successors(t))r.add(o);return Array.from(r.values())}}isLeaf(t){var n;return this.isDirected()?n=this.successors(t):n=this.neighbors(t),n.length===0}filterNodes(t){var n=new this.constructor({directed:this._isDirected,multigraph:this._isMultigraph,compound:this._isCompound});n.setGraph(this.graph());var o=this;Object.entries(this._nodes).forEach(function([s,a]){t(s)&&n.setNode(s,a)}),Object.values(this._edgeObjs).forEach(function(s){n.hasNode(s.v)&&n.hasNode(s.w)&&n.setEdge(s,o.edge(s))});var r={};function i(s){var a=o.parent(s);return a===void 0||n.hasNode(a)?(r[s]=a,a):a in r?r[a]:i(a)}return this._isCompound&&n.nodes().forEach(s=>n.setParent(s,i(s))),n}setDefaultEdgeLabel(t){return this._defaultEdgeLabelFn=t,typeof t!="function"&&(this._defaultEdgeLabelFn=()=>t),this}edgeCount(){return this._edgeCount}edges(){return Object.values(this._edgeObjs)}setPath(t,n){var o=this,r=arguments;return t.reduce(function(i,s){return r.length>1?o.setEdge(i,s,n):o.setEdge(i,s),s}),this}setEdge(){var t,n,o,r,i=!1,s=arguments[0];typeof s=="object"&&s!==null&&"v"in s?(t=s.v,n=s.w,o=s.name,arguments.length===2&&(r=arguments[1],i=!0)):(t=s,n=arguments[1],o=arguments[3],arguments.length>2&&(r=arguments[2],i=!0)),t=""+t,n=""+n,o!==void 0&&(o=""+o);var a=Hn(this._isDirected,t,n,o);if(Object.hasOwn(this._edgeLabels,a))return i&&(this._edgeLabels[a]=r),this;if(o!==void 0&&!this._isMultigraph)throw new Error("Cannot set a named edge when isMultigraph = false");this.setNode(t),this.setNode(n),this._edgeLabels[a]=i?r:this._defaultEdgeLabelFn(t,n,o);var c=rw(this._isDirected,t,n,o);return t=c.v,n=c.w,Object.freeze(c),this._edgeObjs[a]=c,Jl(this._preds[n],t),Jl(this._sucs[t],n),this._in[n][a]=c,this._out[t][a]=c,this._edgeCount++,this}edge(t,n,o){var r=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,o);return this._edgeLabels[r]}edgeAsObj(){let t=this.edge(...arguments);return typeof t!="object"?{label:t}:t}hasEdge(t,n,o){var r=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,o);return Object.hasOwn(this._edgeLabels,r)}removeEdge(t,n,o){var r=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,o),i=this._edgeObjs[r];return i&&(t=i.v,n=i.w,delete this._edgeLabels[r],delete this._edgeObjs[r],ed(this._preds[n],t),ed(this._sucs[t],n),delete this._in[n][r],delete this._out[t][r],this._edgeCount--),this}inEdges(t,n){var o=this._in[t];if(o){var r=Object.values(o);return n?r.filter(i=>i.v===n):r}}outEdges(t,n){var o=this._out[t];if(o){var r=Object.values(o);return n?r.filter(i=>i.w===n):r}}nodeEdges(t,n){var o=this.inEdges(t,n);if(o)return o.concat(this.outEdges(t,n))}};function Jl(e,t){e[t]?e[t]++:e[t]=1}function ed(e,t){--e[t]||delete e[t]}function Hn(e,t,n,o){var r=""+t,i=""+n;if(!e&&r>i){var s=r;r=i,i=s}return r+Ql+i+Ql+(o===void 0?ow:o)}function rw(e,t,n,o){var r=""+t,i=""+n;if(!e&&r>i){var s=r;r=i,i=s}var a={v:r,w:i};return o&&(a.name=o),a}function Mi(e,t){return Hn(e,t.v,t.w,t.name)}td.exports=Ii});var od=Q((TE,nd)=>{nd.exports="2.2.4"});var id=Q((LE,rd)=>{rd.exports={Graph:Fo(),version:od()}});var ad=Q(($E,sd)=>{var iw=Fo();sd.exports={write:sw,read:lw};function sw(e){var t={options:{directed:e.isDirected(),multigraph:e.isMultigraph(),compound:e.isCompound()},nodes:aw(e),edges:cw(e)};return e.graph()!==void 0&&(t.value=structuredClone(e.graph())),t}function aw(e){return e.nodes().map(function(t){var n=e.node(t),o=e.parent(t),r={v:t};return n!==void 0&&(r.value=n),o!==void 0&&(r.parent=o),r})}function cw(e){return e.edges().map(function(t){var n=e.edge(t),o={v:t.v,w:t.w};return t.name!==void 0&&(o.name=t.name),n!==void 0&&(o.value=n),o})}function lw(e){var t=new iw(e.options).setGraph(e.value);return e.nodes.forEach(function(n){t.setNode(n.v,n.value),n.parent&&t.setParent(n.v,n.parent)}),e.edges.forEach(function(n){t.setEdge({v:n.v,w:n.w,name:n.name},n.value)}),t}});var ld=Q((HE,cd)=>{cd.exports=dw;function dw(e){var t={},n=[],o;function r(i){Object.hasOwn(t,i)||(t[i]=!0,o.push(i),e.successors(i).forEach(r),e.predecessors(i).forEach(r))}return e.nodes().forEach(function(i){o=[],r(i),o.length&&n.push(o)}),n}});var Oi=Q((VE,dd)=>{var Pi=class{_arr=[];_keyIndices={};size(){return this._arr.length}keys(){return this._arr.map(function(t){return t.key})}has(t){return Object.hasOwn(this._keyIndices,t)}priority(t){var n=this._keyIndices[t];if(n!==void 0)return this._arr[n].priority}min(){if(this.size()===0)throw new Error("Queue underflow");return this._arr[0].key}add(t,n){var o=this._keyIndices;if(t=String(t),!Object.hasOwn(o,t)){var r=this._arr,i=r.length;return o[t]=i,r.push({key:t,priority:n}),this._decrease(i),!0}return!1}removeMin(){this._swap(0,this._arr.length-1);var t=this._arr.pop();return delete this._keyIndices[t.key],this._heapify(0),t.key}decrease(t,n){var o=this._keyIndices[t];if(n>this._arr[o].priority)throw new Error("New priority is greater than current priority. Key: "+t+" Old: "+this._arr[o].priority+" New: "+n);this._arr[o].priority=n,this._decrease(o)}_heapify(t){var n=this._arr,o=2*t,r=o+1,i=t;o<n.length&&(i=n[o].priority<n[i].priority?o:i,r<n.length&&(i=n[r].priority<n[i].priority?r:i),i!==t&&(this._swap(t,i),this._heapify(i)))}_decrease(t){for(var n=this._arr,o=n[t].priority,r;t!==0&&(r=t>>1,!(n[r].priority<o));)this._swap(t,r),t=r}_swap(t,n){var o=this._arr,r=this._keyIndices,i=o[t],s=o[n];o[t]=s,o[n]=i,r[s.key]=t,r[i.key]=n}};dd.exports=Pi});var Ri=Q((BE,ud)=>{var uw=Oi();ud.exports=hw;var fw=()=>1;function hw(e,t,n,o){return pw(e,String(t),n||fw,o||function(r){return e.outEdges(r)})}function pw(e,t,n,o){var r={},i=new uw,s,a,c=function(l){var d=l.v!==s?l.v:l.w,f=r[d],u=n(l),h=a.distance+u;if(u<0)throw new Error("dijkstra does not allow negative edge weights. Bad edge: "+l+" Weight: "+u);h<f.distance&&(f.distance=h,f.predecessor=s,i.decrease(d,h))};for(e.nodes().forEach(function(l){var d=l===t?0:Number.POSITIVE_INFINITY;r[l]={distance:d},i.add(l,d)});i.size()>0&&(s=i.removeMin(),a=r[s],a.distance!==Number.POSITIVE_INFINITY);)o(s).forEach(c);return r}});var hd=Q((FE,fd)=>{var mw=Ri();fd.exports=gw;function gw(e,t,n){return e.nodes().reduce(function(o,r){return o[r]=mw(e,r,t,n),o},{})}});var Ai=Q((jE,pd)=>{pd.exports=yw;function yw(e){var t=0,n=[],o={},r=[];function i(s){var a=o[s]={onStack:!0,lowlink:t,index:t++};if(n.push(s),e.successors(s).forEach(function(d){Object.hasOwn(o,d)?o[d].onStack&&(a.lowlink=Math.min(a.lowlink,o[d].index)):(i(d),a.lowlink=Math.min(a.lowlink,o[d].lowlink))}),a.lowlink===a.index){var c=[],l;do l=n.pop(),o[l].onStack=!1,c.push(l);while(s!==l);r.push(c)}}return e.nodes().forEach(function(s){Object.hasOwn(o,s)||i(s)}),r}});var gd=Q((WE,md)=>{var bw=Ai();md.exports=xw;function xw(e){return bw(e).filter(function(t){return t.length>1||t.length===1&&e.hasEdge(t[0],t[0])})}});var bd=Q((qE,yd)=>{yd.exports=vw;var ww=()=>1;function vw(e,t,n){return kw(e,t||ww,n||function(o){return e.outEdges(o)})}function kw(e,t,n){var o={},r=e.nodes();return r.forEach(function(i){o[i]={},o[i][i]={distance:0},r.forEach(function(s){i!==s&&(o[i][s]={distance:Number.POSITIVE_INFINITY})}),n(i).forEach(function(s){var a=s.v===i?s.w:s.v,c=t(s);o[i][a]={distance:c,predecessor:i}})}),r.forEach(function(i){var s=o[i];r.forEach(function(a){var c=o[a];r.forEach(function(l){var d=c[i],f=s[l],u=c[l],h=d.distance+f.distance;h<u.distance&&(u.distance=h,u.predecessor=f.predecessor)})})}),o}});var zi=Q((YE,wd)=>{function xd(e){var t={},n={},o=[];function r(i){if(Object.hasOwn(n,i))throw new Vn;Object.hasOwn(t,i)||(n[i]=!0,t[i]=!0,e.predecessors(i).forEach(r),delete n[i],o.push(i))}if(e.sinks().forEach(r),Object.keys(t).length!==e.nodeCount())throw new Vn;return o}var Vn=class extends Error{constructor(){super(...arguments)}};wd.exports=xd;xd.CycleException=Vn});var _d=Q((GE,kd)=>{var vd=zi();kd.exports=_w;function _w(e){try{vd(e)}catch(t){if(t instanceof vd.CycleException)return!1;throw t}return!0}});var Di=Q((XE,Nd)=>{Nd.exports=Ew;function Ew(e,t,n){Array.isArray(t)||(t=[t]);var o=e.isDirected()?a=>e.successors(a):a=>e.neighbors(a),r=n==="post"?Nw:Sw,i=[],s={};return t.forEach(a=>{if(!e.hasNode(a))throw new Error("Graph does not have node: "+a);r(a,o,s,i)}),i}function Nw(e,t,n,o){for(var r=[[e,!1]];r.length>0;){var i=r.pop();i[1]?o.push(i[0]):Object.hasOwn(n,i[0])||(n[i[0]]=!0,r.push([i[0],!0]),Ed(t(i[0]),s=>r.push([s,!1])))}}function Sw(e,t,n,o){for(var r=[e];r.length>0;){var i=r.pop();Object.hasOwn(n,i)||(n[i]=!0,o.push(i),Ed(t(i),s=>r.push(s)))}}function Ed(e,t){for(var n=e.length;n--;)t(e[n],n,e);return e}});var Cd=Q((ZE,Sd)=>{var Cw=Di();Sd.exports=Mw;function Mw(e,t){return Cw(e,t,"post")}});var Id=Q((KE,Md)=>{var Iw=Di();Md.exports=Pw;function Pw(e,t){return Iw(e,t,"pre")}});var Od=Q((UE,Pd)=>{var Ow=Fo(),Rw=Oi();Pd.exports=Aw;function Aw(e,t){var n=new Ow,o={},r=new Rw,i;function s(c){var l=c.v===i?c.w:c.v,d=r.priority(l);if(d!==void 0){var f=t(c);f<d&&(o[l]=i,r.decrease(l,f))}}if(e.nodeCount()===0)return n;e.nodes().forEach(function(c){r.add(c,Number.POSITIVE_INFINITY),n.setNode(c)}),r.decrease(e.nodes()[0],0);for(var a=!1;r.size()>0;){if(i=r.removeMin(),Object.hasOwn(o,i))n.setEdge(i,o[i]);else{if(a)throw new Error("Input graph is not connected: "+e);a=!0}e.nodeEdges(i).forEach(s)}return n}});var Ad=Q((QE,Rd)=>{Rd.exports={components:ld(),dijkstra:Ri(),dijkstraAll:hd(),findCycles:gd(),floydWarshall:bd(),isAcyclic:_d(),postorder:Cd(),preorder:Id(),prim:Od(),tarjan:Ai(),topsort:zi()}});var ze=Q((JE,Dd)=>{var zd=id();Dd.exports={Graph:zd.Graph,json:ad(),alg:Ad(),version:zd.version}});var $d=Q((eN,Ld)=>{var Ti=class{constructor(){let t={};t._next=t._prev=t,this._sentinel=t}dequeue(){let t=this._sentinel,n=t._prev;if(n!==t)return Td(n),n}enqueue(t){let n=this._sentinel;t._prev&&t._next&&Td(t),t._next=n._next,n._next._prev=t,n._next=t,t._prev=n}toString(){let t=[],n=this._sentinel,o=n._prev;for(;o!==n;)t.push(JSON.stringify(o,zw)),o=o._prev;return"["+t.join(", ")+"]"}};function Td(e){e._prev._next=e._next,e._next._prev=e._prev,delete e._next,delete e._prev}function zw(e,t){if(e!=="_next"&&e!=="_prev")return t}Ld.exports=Ti});var Vd=Q((tN,Hd)=>{var Dw=ze().Graph,Tw=$d();Hd.exports=$w;var Lw=()=>1;function $w(e,t){if(e.nodeCount()<=1)return[];let n=Vw(e,t||Lw);return Hw(n.graph,n.buckets,n.zeroIdx).flatMap(r=>e.outEdges(r.v,r.w))}function Hw(e,t,n){let o=[],r=t[t.length-1],i=t[0],s;for(;e.nodeCount();){for(;s=i.dequeue();)Li(e,t,n,s);for(;s=r.dequeue();)Li(e,t,n,s);if(e.nodeCount()){for(let a=t.length-2;a>0;--a)if(s=t[a].dequeue(),s){o=o.concat(Li(e,t,n,s,!0));break}}}return o}function Li(e,t,n,o,r){let i=r?[]:void 0;return e.inEdges(o.v).forEach(s=>{let a=e.edge(s),c=e.node(s.v);r&&i.push({v:s.v,w:s.w}),c.out-=a,$i(t,n,c)}),e.outEdges(o.v).forEach(s=>{let a=e.edge(s),c=s.w,l=e.node(c);l.in-=a,$i(t,n,l)}),e.removeNode(o.v),i}function Vw(e,t){let n=new Dw,o=0,r=0;e.nodes().forEach(a=>{n.setNode(a,{v:a,in:0,out:0})}),e.edges().forEach(a=>{let c=n.edge(a.v,a.w)||0,l=t(a),d=c+l;n.setEdge(a.v,a.w,d),r=Math.max(r,n.node(a.v).out+=l),o=Math.max(o,n.node(a.w).in+=l)});let i=Bw(r+o+3).map(()=>new Tw),s=o+1;return n.nodes().forEach(a=>{$i(i,s,n.node(a))}),{graph:n,buckets:i,zeroIdx:s}}function $i(e,t,n){n.out?n.in?e[n.out-n.in+t].enqueue(n):e[e.length-1].enqueue(n):e[0].enqueue(n)}function Bw(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}});var ge=Q((nN,Gd)=>{"use strict";var Bd=ze().Graph;Gd.exports={addBorderNode:Kw,addDummyNode:Fd,applyWithChunking:jo,asNonCompoundGraph:jw,buildLayerMatrix:Gw,intersectRect:Yw,mapValues:ov,maxRank:Wd,normalizeRanks:Xw,notime:ev,partition:Qw,pick:nv,predecessorWeights:qw,range:Yd,removeEmptyRanks:Zw,simplify:Fw,successorWeights:Ww,time:Jw,uniqueId:qd,zipObject:Hi};function Fd(e,t,n,o){for(var r=o;e.hasNode(r);)r=qd(o);return n.dummy=t,e.setNode(r,n),r}function Fw(e){let t=new Bd().setGraph(e.graph());return e.nodes().forEach(n=>t.setNode(n,e.node(n))),e.edges().forEach(n=>{let o=t.edge(n.v,n.w)||{weight:0,minlen:1},r=e.edge(n);t.setEdge(n.v,n.w,{weight:o.weight+r.weight,minlen:Math.max(o.minlen,r.minlen)})}),t}function jw(e){let t=new Bd({multigraph:e.isMultigraph()}).setGraph(e.graph());return e.nodes().forEach(n=>{e.children(n).length||t.setNode(n,e.node(n))}),e.edges().forEach(n=>{t.setEdge(n,e.edge(n))}),t}function Ww(e){let t=e.nodes().map(n=>{let o={};return e.outEdges(n).forEach(r=>{o[r.w]=(o[r.w]||0)+e.edge(r).weight}),o});return Hi(e.nodes(),t)}function qw(e){let t=e.nodes().map(n=>{let o={};return e.inEdges(n).forEach(r=>{o[r.v]=(o[r.v]||0)+e.edge(r).weight}),o});return Hi(e.nodes(),t)}function Yw(e,t){let n=e.x,o=e.y,r=t.x-n,i=t.y-o,s=e.width/2,a=e.height/2;if(!r&&!i)throw new Error("Not possible to find intersection inside of the rectangle");let c,l;return Math.abs(i)*s>Math.abs(r)*a?(i<0&&(a=-a),c=a*r/i,l=a):(r<0&&(s=-s),c=s,l=s*i/r),{x:n+c,y:o+l}}function Gw(e){let t=Yd(Wd(e)+1).map(()=>[]);return e.nodes().forEach(n=>{let o=e.node(n),r=o.rank;r!==void 0&&(t[r][o.order]=n)}),t}function Xw(e){let t=e.nodes().map(o=>{let r=e.node(o).rank;return r===void 0?Number.MAX_VALUE:r}),n=jo(Math.min,t);e.nodes().forEach(o=>{let r=e.node(o);Object.hasOwn(r,"rank")&&(r.rank-=n)})}function Zw(e){let t=e.nodes().map(s=>e.node(s).rank),n=jo(Math.min,t),o=[];e.nodes().forEach(s=>{let a=e.node(s).rank-n;o[a]||(o[a]=[]),o[a].push(s)});let r=0,i=e.graph().nodeRankFactor;Array.from(o).forEach((s,a)=>{s===void 0&&a%i!==0?--r:s!==void 0&&r&&s.forEach(c=>e.node(c).rank+=r)})}function Kw(e,t,n,o){let r={width:0,height:0};return arguments.length>=4&&(r.rank=n,r.order=o),Fd(e,"border",r,t)}function Uw(e,t=jd){let n=[];for(let o=0;o<e.length;o+=t){let r=e.slice(o,o+t);n.push(r)}return n}var jd=65535;function jo(e,t){if(t.length>jd){let n=Uw(t);return e.apply(null,n.map(o=>e.apply(null,o)))}else return e.apply(null,t)}function Wd(e){let n=e.nodes().map(o=>{let r=e.node(o).rank;return r===void 0?Number.MIN_VALUE:r});return jo(Math.max,n)}function Qw(e,t){let n={lhs:[],rhs:[]};return e.forEach(o=>{t(o)?n.lhs.push(o):n.rhs.push(o)}),n}function Jw(e,t){let n=Date.now();try{return t()}finally{console.log(e+" time: "+(Date.now()-n)+"ms")}}function ev(e,t){return t()}var tv=0;function qd(e){var t=++tv;return e+(""+t)}function Yd(e,t,n=1){t==null&&(t=e,e=0);let o=i=>i<t;n<0&&(o=i=>t<i);let r=[];for(let i=e;o(i);i+=n)r.push(i);return r}function nv(e,t){let n={};for(let o of t)e[o]!==void 0&&(n[o]=e[o]);return n}function ov(e,t){let n=t;return typeof t=="string"&&(n=o=>o[t]),Object.entries(e).reduce((o,[r,i])=>(o[r]=n(i,r),o),{})}function Hi(e,t){return e.reduce((n,o,r)=>(n[o]=t[r],n),{})}});var Zd=Q((oN,Xd)=>{"use strict";var rv=Vd(),iv=ge().uniqueId;Xd.exports={run:sv,undo:cv};function sv(e){(e.graph().acyclicer==="greedy"?rv(e,n(e)):av(e)).forEach(o=>{let r=e.edge(o);e.removeEdge(o),r.forwardName=o.name,r.reversed=!0,e.setEdge(o.w,o.v,r,iv("rev"))});function n(o){return r=>o.edge(r).weight}}function av(e){let t=[],n={},o={};function r(i){Object.hasOwn(o,i)||(o[i]=!0,n[i]=!0,e.outEdges(i).forEach(s=>{Object.hasOwn(n,s.w)?t.push(s):r(s.w)}),delete n[i])}return e.nodes().forEach(r),t}function cv(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.reversed){e.removeEdge(t);let o=n.forwardName;delete n.reversed,delete n.forwardName,e.setEdge(t.w,t.v,n,o)}})}});var Ud=Q((rN,Kd)=>{"use strict";var lv=ge();Kd.exports={run:dv,undo:fv};function dv(e){e.graph().dummyChains=[],e.edges().forEach(t=>uv(e,t))}function uv(e,t){let n=t.v,o=e.node(n).rank,r=t.w,i=e.node(r).rank,s=t.name,a=e.edge(t),c=a.labelRank;if(i===o+1)return;e.removeEdge(t);let l,d,f;for(f=0,++o;o<i;++f,++o)a.points=[],d={width:0,height:0,edgeLabel:a,edgeObj:t,rank:o},l=lv.addDummyNode(e,"edge",d,"_d"),o===c&&(d.width=a.width,d.height=a.height,d.dummy="edge-label",d.labelpos=a.labelpos),e.setEdge(n,l,{weight:a.weight},s),f===0&&e.graph().dummyChains.push(l),n=l;e.setEdge(n,r,{weight:a.weight},s)}function fv(e){e.graph().dummyChains.forEach(t=>{let n=e.node(t),o=n.edgeLabel,r;for(e.setEdge(n.edgeObj,o);n.dummy;)r=e.successors(t)[0],e.removeNode(t),o.points.push({x:n.x,y:n.y}),n.dummy==="edge-label"&&(o.x=n.x,o.y=n.y,o.width=n.width,o.height=n.height),t=r,n=e.node(t)})}});var Bn=Q((iN,Qd)=>{"use strict";var{applyWithChunking:hv}=ge();Qd.exports={longestPath:pv,slack:mv};function pv(e){var t={};function n(o){var r=e.node(o);if(Object.hasOwn(t,o))return r.rank;t[o]=!0;let i=e.outEdges(o).map(a=>a==null?Number.POSITIVE_INFINITY:n(a.w)-e.edge(a).minlen);var s=hv(Math.min,i);return s===Number.POSITIVE_INFINITY&&(s=0),r.rank=s}e.sources().forEach(n)}function mv(e,t){return e.node(t.w).rank-e.node(t.v).rank-e.edge(t).minlen}});var Vi=Q((sN,Jd)=>{"use strict";var gv=ze().Graph,Wo=Bn().slack;Jd.exports=yv;function yv(e){var t=new gv({directed:!1}),n=e.nodes()[0],o=e.nodeCount();t.setNode(n,{});for(var r,i;bv(t,e)<o;)r=xv(t,e),i=t.hasNode(r.v)?Wo(e,r):-Wo(e,r),wv(t,e,i);return t}function bv(e,t){function n(o){t.nodeEdges(o).forEach(r=>{var i=r.v,s=o===i?r.w:i;!e.hasNode(s)&&!Wo(t,r)&&(e.setNode(s,{}),e.setEdge(o,s,{}),n(s))})}return e.nodes().forEach(n),e.nodeCount()}function xv(e,t){return t.edges().reduce((o,r)=>{let i=Number.POSITIVE_INFINITY;return e.hasNode(r.v)!==e.hasNode(r.w)&&(i=Wo(t,r)),i<o[0]?[i,r]:o},[Number.POSITIVE_INFINITY,null])[1]}function wv(e,t,n){e.nodes().forEach(o=>t.node(o).rank+=n)}});var cu=Q((aN,au)=>{"use strict";var vv=Vi(),eu=Bn().slack,kv=Bn().longestPath,_v=ze().alg.preorder,Ev=ze().alg.postorder,Nv=ge().simplify;au.exports=Ft;Ft.initLowLimValues=Fi;Ft.initCutValues=Bi;Ft.calcCutValue=nu;Ft.leaveEdge=ru;Ft.enterEdge=iu;Ft.exchangeEdges=su;function Ft(e){e=Nv(e),kv(e);var t=vv(e);Fi(t),Bi(t,e);for(var n,o;n=ru(t);)o=iu(t,e,n),su(t,e,n,o)}function Bi(e,t){var n=Ev(e,e.nodes());n=n.slice(0,n.length-1),n.forEach(o=>Sv(e,t,o))}function Sv(e,t,n){var o=e.node(n),r=o.parent;e.edge(n,r).cutvalue=nu(e,t,n)}function nu(e,t,n){var o=e.node(n),r=o.parent,i=!0,s=t.edge(n,r),a=0;return s||(i=!1,s=t.edge(r,n)),a=s.weight,t.nodeEdges(n).forEach(c=>{var l=c.v===n,d=l?c.w:c.v;if(d!==r){var f=l===i,u=t.edge(c).weight;if(a+=f?u:-u,Mv(e,n,d)){var h=e.edge(n,d).cutvalue;a+=f?-h:h}}}),a}function Fi(e,t){arguments.length<2&&(t=e.nodes()[0]),ou(e,{},1,t)}function ou(e,t,n,o,r){var i=n,s=e.node(o);return t[o]=!0,e.neighbors(o).forEach(a=>{Object.hasOwn(t,a)||(n=ou(e,t,n,a,o))}),s.low=i,s.lim=n++,r?s.parent=r:delete s.parent,n}function ru(e){return e.edges().find(t=>e.edge(t).cutvalue<0)}function iu(e,t,n){var o=n.v,r=n.w;t.hasEdge(o,r)||(o=n.w,r=n.v);var i=e.node(o),s=e.node(r),a=i,c=!1;i.lim>s.lim&&(a=s,c=!0);var l=t.edges().filter(d=>c===tu(e,e.node(d.v),a)&&c!==tu(e,e.node(d.w),a));return l.reduce((d,f)=>eu(t,f)<eu(t,d)?f:d)}function su(e,t,n,o){var r=n.v,i=n.w;e.removeEdge(r,i),e.setEdge(o.v,o.w,{}),Fi(e),Bi(e,t),Cv(e,t)}function Cv(e,t){var n=e.nodes().find(r=>!t.node(r).parent),o=_v(e,n);o=o.slice(1),o.forEach(r=>{var i=e.node(r).parent,s=t.edge(r,i),a=!1;s||(s=t.edge(i,r),a=!0),t.node(r).rank=t.node(i).rank+(a?s.minlen:-s.minlen)})}function Mv(e,t,n){return e.hasEdge(t,n)}function tu(e,t,n){return n.low<=t.lim&&t.lim<=n.lim}});var fu=Q((cN,uu)=>{"use strict";var Iv=Bn(),du=Iv.longestPath,Pv=Vi(),Ov=cu();uu.exports=Rv;function Rv(e){var t=e.graph().ranker;if(t instanceof Function)return t(e);switch(e.graph().ranker){case"network-simplex":lu(e);break;case"tight-tree":zv(e);break;case"longest-path":Av(e);break;case"none":break;default:lu(e)}}var Av=du;function zv(e){du(e),Pv(e)}function lu(e){Ov(e)}});var pu=Q((lN,hu)=>{hu.exports=Dv;function Dv(e){let t=Lv(e);e.graph().dummyChains.forEach(n=>{let o=e.node(n),r=o.edgeObj,i=Tv(e,t,r.v,r.w),s=i.path,a=i.lca,c=0,l=s[c],d=!0;for(;n!==r.w;){if(o=e.node(n),d){for(;(l=s[c])!==a&&e.node(l).maxRank<o.rank;)c++;l===a&&(d=!1)}if(!d){for(;c<s.length-1&&e.node(l=s[c+1]).minRank<=o.rank;)c++;l=s[c]}e.setParent(n,l),n=e.successors(n)[0]}})}function Tv(e,t,n,o){let r=[],i=[],s=Math.min(t[n].low,t[o].low),a=Math.max(t[n].lim,t[o].lim),c,l;c=n;do c=e.parent(c),r.push(c);while(c&&(t[c].low>s||a>t[c].lim));for(l=c,c=o;(c=e.parent(c))!==l;)i.push(c);return{path:r.concat(i.reverse()),lca:l}}function Lv(e){let t={},n=0;function o(r){let i=n;e.children(r).forEach(o),t[r]={low:i,lim:n++}}return e.children().forEach(o),t}});var yu=Q((dN,gu)=>{var qo=ge();gu.exports={run:$v,cleanup:Bv};function $v(e){let t=qo.addDummyNode(e,"root",{},"_root"),n=Hv(e),o=Object.values(n),r=qo.applyWithChunking(Math.max,o)-1,i=2*r+1;e.graph().nestingRoot=t,e.edges().forEach(a=>e.edge(a).minlen*=i);let s=Vv(e)+1;e.children().forEach(a=>mu(e,t,i,s,r,n,a)),e.graph().nodeRankFactor=i}function mu(e,t,n,o,r,i,s){let a=e.children(s);if(!a.length){s!==t&&e.setEdge(t,s,{weight:0,minlen:n});return}let c=qo.addBorderNode(e,"_bt"),l=qo.addBorderNode(e,"_bb"),d=e.node(s);e.setParent(c,s),d.borderTop=c,e.setParent(l,s),d.borderBottom=l,a.forEach(f=>{mu(e,t,n,o,r,i,f);let u=e.node(f),h=u.borderTop?u.borderTop:f,p=u.borderBottom?u.borderBottom:f,y=u.borderTop?o:2*o,x=h!==p?1:r-i[s]+1;e.setEdge(c,h,{weight:y,minlen:x,nestingEdge:!0}),e.setEdge(p,l,{weight:y,minlen:x,nestingEdge:!0})}),e.parent(s)||e.setEdge(t,c,{weight:0,minlen:r+i[s]})}function Hv(e){var t={};function n(o,r){var i=e.children(o);i&&i.length&&i.forEach(s=>n(s,r+1)),t[o]=r}return e.children().forEach(o=>n(o,1)),t}function Vv(e){return e.edges().reduce((t,n)=>t+e.edge(n).weight,0)}function Bv(e){var t=e.graph();e.removeNode(t.nestingRoot),delete t.nestingRoot,e.edges().forEach(n=>{var o=e.edge(n);o.nestingEdge&&e.removeEdge(n)})}});var wu=Q((uN,xu)=>{var Fv=ge();xu.exports=jv;function jv(e){function t(n){let o=e.children(n),r=e.node(n);if(o.length&&o.forEach(t),Object.hasOwn(r,"minRank")){r.borderLeft=[],r.borderRight=[];for(let i=r.minRank,s=r.maxRank+1;i<s;++i)bu(e,"borderLeft","_bl",n,r,i),bu(e,"borderRight","_br",n,r,i)}}e.children().forEach(t)}function bu(e,t,n,o,r,i){let s={width:0,height:0,rank:i,borderType:t},a=r[t][i-1],c=Fv.addDummyNode(e,"border",s,n);r[t][i]=c,e.setParent(c,o),a&&e.setEdge(a,c,{weight:1})}});var Eu=Q((fN,_u)=>{"use strict";_u.exports={adjust:Wv,undo:qv};function Wv(e){let t=e.graph().rankdir.toLowerCase();(t==="lr"||t==="rl")&&ku(e)}function qv(e){let t=e.graph().rankdir.toLowerCase();(t==="bt"||t==="rl")&&Yv(e),(t==="lr"||t==="rl")&&(Gv(e),ku(e))}function ku(e){e.nodes().forEach(t=>vu(e.node(t))),e.edges().forEach(t=>vu(e.edge(t)))}function vu(e){let t=e.width;e.width=e.height,e.height=t}function Yv(e){e.nodes().forEach(t=>ji(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(ji),Object.hasOwn(n,"y")&&ji(n)})}function ji(e){e.y=-e.y}function Gv(e){e.nodes().forEach(t=>Wi(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Wi),Object.hasOwn(n,"x")&&Wi(n)})}function Wi(e){let t=e.x;e.x=e.y,e.y=t}});var Cu=Q((hN,Su)=>{"use strict";var Nu=ge();Su.exports=Xv;function Xv(e){let t={},n=e.nodes().filter(c=>!e.children(c).length),o=n.map(c=>e.node(c).rank),r=Nu.applyWithChunking(Math.max,o),i=Nu.range(r+1).map(()=>[]);function s(c){if(t[c])return;t[c]=!0;let l=e.node(c);i[l.rank].push(c),e.successors(c).forEach(s)}return n.sort((c,l)=>e.node(c).rank-e.node(l).rank).forEach(s),i}});var Iu=Q((pN,Mu)=>{"use strict";var Zv=ge().zipObject;Mu.exports=Kv;function Kv(e,t){let n=0;for(let o=1;o<t.length;++o)n+=Uv(e,t[o-1],t[o]);return n}function Uv(e,t,n){let o=Zv(n,n.map((l,d)=>d)),r=t.flatMap(l=>e.outEdges(l).map(d=>({pos:o[d.w],weight:e.edge(d).weight})).sort((d,f)=>d.pos-f.pos)),i=1;for(;i<n.length;)i<<=1;let s=2*i-1;i-=1;let a=new Array(s).fill(0),c=0;return r.forEach(l=>{let d=l.pos+i;a[d]+=l.weight;let f=0;for(;d>0;)d%2&&(f+=a[d+1]),d=d-1>>1,a[d]+=l.weight;c+=l.weight*f}),c}});var Ou=Q((mN,Pu)=>{Pu.exports=Qv;function Qv(e,t=[]){return t.map(n=>{let o=e.inEdges(n);if(o.length){let r=o.reduce((i,s)=>{let a=e.edge(s),c=e.node(s.v);return{sum:i.sum+a.weight*c.order,weight:i.weight+a.weight}},{sum:0,weight:0});return{v:n,barycenter:r.sum/r.weight,weight:r.weight}}else return{v:n}})}});var Au=Q((gN,Ru)=>{"use strict";var Jv=ge();Ru.exports=e1;function e1(e,t){let n={};e.forEach((r,i)=>{let s=n[r.v]={indegree:0,in:[],out:[],vs:[r.v],i};r.barycenter!==void 0&&(s.barycenter=r.barycenter,s.weight=r.weight)}),t.edges().forEach(r=>{let i=n[r.v],s=n[r.w];i!==void 0&&s!==void 0&&(s.indegree++,i.out.push(n[r.w]))});let o=Object.values(n).filter(r=>!r.indegree);return t1(o)}function t1(e){let t=[];function n(r){return i=>{i.merged||(i.barycenter===void 0||r.barycenter===void 0||i.barycenter>=r.barycenter)&&n1(r,i)}}function o(r){return i=>{i.in.push(r),--i.indegree===0&&e.push(i)}}for(;e.length;){let r=e.pop();t.push(r),r.in.reverse().forEach(n(r)),r.out.forEach(o(r))}return t.filter(r=>!r.merged).map(r=>Jv.pick(r,["vs","i","barycenter","weight"]))}function n1(e,t){let n=0,o=0;e.weight&&(n+=e.barycenter*e.weight,o+=e.weight),t.weight&&(n+=t.barycenter*t.weight,o+=t.weight),e.vs=t.vs.concat(e.vs),e.barycenter=n/o,e.weight=o,e.i=Math.min(t.i,e.i),t.merged=!0}});var Tu=Q((yN,Du)=>{var o1=ge();Du.exports=r1;function r1(e,t){let n=o1.partition(e,d=>Object.hasOwn(d,"barycenter")),o=n.lhs,r=n.rhs.sort((d,f)=>f.i-d.i),i=[],s=0,a=0,c=0;o.sort(i1(!!t)),c=zu(i,r,c),o.forEach(d=>{c+=d.vs.length,i.push(d.vs),s+=d.barycenter*d.weight,a+=d.weight,c=zu(i,r,c)});let l={vs:i.flat(!0)};return a&&(l.barycenter=s/a,l.weight=a),l}function zu(e,t,n){let o;for(;t.length&&(o=t[t.length-1]).i<=n;)t.pop(),e.push(o.vs),n++;return n}function i1(e){return(t,n)=>t.barycenter<n.barycenter?-1:t.barycenter>n.barycenter?1:e?n.i-t.i:t.i-n.i}});var Hu=Q((bN,$u)=>{var s1=Ou(),a1=Au(),c1=Tu();$u.exports=Lu;function Lu(e,t,n,o){let r=e.children(t),i=e.node(t),s=i?i.borderLeft:void 0,a=i?i.borderRight:void 0,c={};s&&(r=r.filter(u=>u!==s&&u!==a));let l=s1(e,r);l.forEach(u=>{if(e.children(u.v).length){let h=Lu(e,u.v,n,o);c[u.v]=h,Object.hasOwn(h,"barycenter")&&d1(u,h)}});let d=a1(l,n);l1(d,c);let f=c1(d,o);if(s&&(f.vs=[s,f.vs,a].flat(!0),e.predecessors(s).length)){let u=e.node(e.predecessors(s)[0]),h=e.node(e.predecessors(a)[0]);Object.hasOwn(f,"barycenter")||(f.barycenter=0,f.weight=0),f.barycenter=(f.barycenter*f.weight+u.order+h.order)/(f.weight+2),f.weight+=2}return f}function l1(e,t){e.forEach(n=>{n.vs=n.vs.flatMap(o=>t[o]?t[o].vs:o)})}function d1(e,t){e.barycenter!==void 0?(e.barycenter=(e.barycenter*e.weight+t.barycenter*t.weight)/(e.weight+t.weight),e.weight+=t.weight):(e.barycenter=t.barycenter,e.weight=t.weight)}});var Bu=Q((xN,Vu)=>{var u1=ze().Graph,f1=ge();Vu.exports=h1;function h1(e,t,n,o){o||(o=e.nodes());let r=p1(e),i=new u1({compound:!0}).setGraph({root:r}).setDefaultNodeLabel(s=>e.node(s));return o.forEach(s=>{let a=e.node(s),c=e.parent(s);(a.rank===t||a.minRank<=t&&t<=a.maxRank)&&(i.setNode(s),i.setParent(s,c||r),e[n](s).forEach(l=>{let d=l.v===s?l.w:l.v,f=i.edge(d,s),u=f!==void 0?f.weight:0;i.setEdge(d,s,{weight:e.edge(l).weight+u})}),Object.hasOwn(a,"minRank")&&i.setNode(s,{borderLeft:a.borderLeft[t],borderRight:a.borderRight[t]}))}),i}function p1(e){for(var t;e.hasNode(t=f1.uniqueId("_root")););return t}});var ju=Q((wN,Fu)=>{Fu.exports=m1;function m1(e,t,n){let o={},r;n.forEach(i=>{let s=e.parent(i),a,c;for(;s;){if(a=e.parent(s),a?(c=o[a],o[a]=s):(c=r,r=s),c&&c!==s){t.setEdge(c,s);return}s=a}})}});var Xu=Q((vN,Gu)=>{"use strict";var g1=Cu(),y1=Iu(),b1=Hu(),x1=Bu(),w1=ju(),v1=ze().Graph,Yo=ge();Gu.exports=Yu;function Yu(e,t){if(t&&typeof t.customOrder=="function"){t.customOrder(e,Yu);return}let n=Yo.maxRank(e),o=Wu(e,Yo.range(1,n+1),"inEdges"),r=Wu(e,Yo.range(n-1,-1,-1),"outEdges"),i=g1(e);if(qu(e,i),t&&t.disableOptimalOrderHeuristic)return;let s=Number.POSITIVE_INFINITY,a;for(let c=0,l=0;l<4;++c,++l){k1(c%2?o:r,c%4>=2),i=Yo.buildLayerMatrix(e);let d=y1(e,i);d<s&&(l=0,a=Object.assign({},i),s=d)}qu(e,a)}function Wu(e,t,n){let o=new Map,r=(i,s)=>{o.has(i)||o.set(i,[]),o.get(i).push(s)};for(let i of e.nodes()){let s=e.node(i);if(typeof s.rank=="number"&&r(s.rank,i),typeof s.minRank=="number"&&typeof s.maxRank=="number")for(let a=s.minRank;a<=s.maxRank;a++)a!==s.rank&&r(a,i)}return t.map(function(i){return x1(e,i,n,o.get(i)||[])})}function k1(e,t){let n=new v1;e.forEach(function(o){let r=o.graph().root,i=b1(o,r,n,t);i.vs.forEach((s,a)=>o.node(s).order=a),w1(o,n,i.vs)})}function qu(e,t){Object.values(t).forEach(n=>n.forEach((o,r)=>e.node(o).order=r))}});var rf=Q((kN,of)=>{"use strict";var _1=ze().Graph,ut=ge();of.exports={positionX:S1,findType1Conflicts:Zu,findType2Conflicts:Ku,addConflict:qi,hasConflict:Uu,verticalAlignment:Qu,horizontalCompaction:Ju,alignCoordinates:tf,findSmallestWidthAlignment:ef,balance:nf};function Zu(e,t){let n={};function o(r,i){let s=0,a=0,c=r.length,l=i[i.length-1];return i.forEach((d,f)=>{let u=E1(e,d),h=u?e.node(u).order:c;(u||d===l)&&(i.slice(a,f+1).forEach(p=>{e.predecessors(p).forEach(y=>{let x=e.node(y),b=x.order;(b<s||h<b)&&!(x.dummy&&e.node(p).dummy)&&qi(n,y,p)})}),a=f+1,s=h)}),i}return t.length&&t.reduce(o),n}function Ku(e,t){let n={};function o(i,s,a,c,l){let d;ut.range(s,a).forEach(f=>{d=i[f],e.node(d).dummy&&e.predecessors(d).forEach(u=>{let h=e.node(u);h.dummy&&(h.order<c||h.order>l)&&qi(n,u,d)})})}function r(i,s){let a=-1,c,l=0;return s.forEach((d,f)=>{if(e.node(d).dummy==="border"){let u=e.predecessors(d);u.length&&(c=e.node(u[0]).order,o(s,l,f,a,c),l=f,a=c)}o(s,l,s.length,c,i.length)}),s}return t.length&&t.reduce(r),n}function E1(e,t){if(e.node(t).dummy)return e.predecessors(t).find(n=>e.node(n).dummy)}function qi(e,t,n){if(t>n){let r=t;t=n,n=r}let o=e[t];o||(e[t]=o={}),o[n]=!0}function Uu(e,t,n){if(t>n){let o=t;t=n,n=o}return!!e[t]&&Object.hasOwn(e[t],n)}function Qu(e,t,n,o){let r={},i={},s={};return t.forEach(a=>{a.forEach((c,l)=>{r[c]=c,i[c]=c,s[c]=l})}),t.forEach(a=>{let c=-1;a.forEach(l=>{let d=o(l);if(d.length){d=d.sort((u,h)=>s[u]-s[h]);let f=(d.length-1)/2;for(let u=Math.floor(f),h=Math.ceil(f);u<=h;++u){let p=d[u];i[l]===l&&c<s[p]&&!Uu(n,l,p)&&(i[p]=l,i[l]=r[l]=r[p],c=s[p])}}})}),{root:r,align:i}}function Ju(e,t,n,o,r){let i={},s=N1(e,t,n,r),a=r?"borderLeft":"borderRight";function c(f,u){let h=s.nodes(),p=h.pop(),y={};for(;p;)y[p]?f(p):(y[p]=!0,h.push(p),h=h.concat(u(p))),p=h.pop()}function l(f){i[f]=s.inEdges(f).reduce((u,h)=>Math.max(u,i[h.v]+s.edge(h)),0)}function d(f){let u=s.outEdges(f).reduce((p,y)=>Math.min(p,i[y.w]-s.edge(y)),Number.POSITIVE_INFINITY),h=e.node(f);u!==Number.POSITIVE_INFINITY&&h.borderType!==a&&(i[f]=Math.max(i[f],u))}return c(l,s.predecessors.bind(s)),c(d,s.successors.bind(s)),Object.keys(o).forEach(f=>i[f]=i[n[f]]),i}function N1(e,t,n,o){let r=new _1,i=e.graph(),s=C1(i.nodesep,i.edgesep,o);return t.forEach(a=>{let c;a.forEach(l=>{let d=n[l];if(r.setNode(d),c){var f=n[c],u=r.edge(f,d);r.setEdge(f,d,Math.max(s(e,l,c),u||0))}c=l})}),r}function ef(e,t){return Object.values(t).reduce((n,o)=>{let r=Number.NEGATIVE_INFINITY,i=Number.POSITIVE_INFINITY;Object.entries(o).forEach(([a,c])=>{let l=M1(e,a)/2;r=Math.max(c+l,r),i=Math.min(c-l,i)});let s=r-i;return s<n[0]&&(n=[s,o]),n},[Number.POSITIVE_INFINITY,null])[1]}function tf(e,t){let n=Object.values(t),o=ut.applyWithChunking(Math.min,n),r=ut.applyWithChunking(Math.max,n);["u","d"].forEach(i=>{["l","r"].forEach(s=>{let a=i+s,c=e[a];if(c===t)return;let l=Object.values(c),d=o-ut.applyWithChunking(Math.min,l);s!=="l"&&(d=r-ut.applyWithChunking(Math.max,l)),d&&(e[a]=ut.mapValues(c,f=>f+d))})})}function nf(e,t){return ut.mapValues(e.ul,(n,o)=>{if(t)return e[t.toLowerCase()][o];{let r=Object.values(e).map(i=>i[o]).sort((i,s)=>i-s);return(r[1]+r[2])/2}})}function S1(e){let t=ut.buildLayerMatrix(e),n=Object.assign(Zu(e,t),Ku(e,t)),o={},r;["u","d"].forEach(s=>{r=s==="u"?t:Object.values(t).reverse(),["l","r"].forEach(a=>{a==="r"&&(r=r.map(f=>Object.values(f).reverse()));let c=(s==="u"?e.predecessors:e.successors).bind(e),l=Qu(e,r,n,c),d=Ju(e,r,l.root,l.align,a==="r");a==="r"&&(d=ut.mapValues(d,f=>-f)),o[s+a]=d})});let i=ef(e,o);return tf(o,i),nf(o,e.graph().align)}function C1(e,t,n){return(o,r,i)=>{let s=o.node(r),a=o.node(i),c=0,l;if(c+=s.width/2,Object.hasOwn(s,"labelpos"))switch(s.labelpos.toLowerCase()){case"l":l=-s.width/2;break;case"r":l=s.width/2;break}if(l&&(c+=n?l:-l),l=0,c+=(s.dummy?t:e)/2,c+=(a.dummy?t:e)/2,c+=a.width/2,Object.hasOwn(a,"labelpos"))switch(a.labelpos.toLowerCase()){case"l":l=a.width/2;break;case"r":l=-a.width/2;break}return l&&(c+=n?l:-l),l=0,c}}function M1(e,t){return e.node(t).width}});var cf=Q((_N,af)=>{"use strict";var sf=ge(),I1=rf().positionX;af.exports=P1;function P1(e){e=sf.asNonCompoundGraph(e),O1(e),Object.entries(I1(e)).forEach(([t,n])=>e.node(t).x=n)}function O1(e){let t=sf.buildLayerMatrix(e),n=e.graph().ranksep,o=0;t.forEach(r=>{let i=r.reduce((s,a)=>{let c=e.node(a).height;return s>c?s:c},0);r.forEach(s=>e.node(s).y=o+i/2),o+=i+n})}});var mf=Q((EN,pf)=>{"use strict";var lf=Zd(),df=Ud(),R1=fu(),A1=ge().normalizeRanks,z1=pu(),D1=ge().removeEmptyRanks,uf=yu(),T1=wu(),ff=Eu(),L1=Xu(),$1=cf(),De=ge(),H1=ze().Graph;pf.exports=V1;function V1(e,t){let n=t&&t.debugTiming?De.time:De.notime;n("layout",()=>{let o=n("  buildLayoutGraph",()=>K1(e));n("  runLayout",()=>B1(o,n,t)),n("  updateInputGraph",()=>F1(e,o))})}function B1(e,t,n){t("    makeSpaceForEdgeLabels",()=>U1(e)),t("    removeSelfEdges",()=>sk(e)),t("    acyclic",()=>lf.run(e)),t("    nestingGraph.run",()=>uf.run(e)),t("    rank",()=>R1(De.asNonCompoundGraph(e))),t("    injectEdgeLabelProxies",()=>Q1(e)),t("    removeEmptyRanks",()=>D1(e)),t("    nestingGraph.cleanup",()=>uf.cleanup(e)),t("    normalizeRanks",()=>A1(e)),t("    assignRankMinMax",()=>J1(e)),t("    removeEdgeLabelProxies",()=>ek(e)),t("    normalize.run",()=>df.run(e)),t("    parentDummyChains",()=>z1(e)),t("    addBorderSegments",()=>T1(e)),t("    order",()=>L1(e,n)),t("    insertSelfEdges",()=>ak(e)),t("    adjustCoordinateSystem",()=>ff.adjust(e)),t("    position",()=>$1(e)),t("    positionSelfEdges",()=>ck(e)),t("    removeBorderNodes",()=>ik(e)),t("    normalize.undo",()=>df.undo(e)),t("    fixupEdgeLabelCoords",()=>ok(e)),t("    undoCoordinateSystem",()=>ff.undo(e)),t("    translateGraph",()=>tk(e)),t("    assignNodeIntersects",()=>nk(e)),t("    reversePoints",()=>rk(e)),t("    acyclic.undo",()=>lf.undo(e))}function F1(e,t){e.nodes().forEach(n=>{let o=e.node(n),r=t.node(n);o&&(o.x=r.x,o.y=r.y,o.rank=r.rank,t.children(n).length&&(o.width=r.width,o.height=r.height))}),e.edges().forEach(n=>{let o=e.edge(n),r=t.edge(n);o.points=r.points,Object.hasOwn(r,"x")&&(o.x=r.x,o.y=r.y)}),e.graph().width=t.graph().width,e.graph().height=t.graph().height}var j1=["nodesep","edgesep","ranksep","marginx","marginy"],W1={ranksep:50,edgesep:20,nodesep:50,rankdir:"tb"},q1=["acyclicer","ranker","rankdir","align"],Y1=["width","height","rank"],hf={width:0,height:0},G1=["minlen","weight","width","height","labeloffset"],X1={minlen:1,weight:1,width:0,height:0,labeloffset:10,labelpos:"r"},Z1=["labelpos"];function K1(e){let t=new H1({multigraph:!0,compound:!0}),n=Gi(e.graph());return t.setGraph(Object.assign({},W1,Yi(n,j1),De.pick(n,q1))),e.nodes().forEach(o=>{let r=Gi(e.node(o)),i=Yi(r,Y1);Object.keys(hf).forEach(s=>{i[s]===void 0&&(i[s]=hf[s])}),t.setNode(o,i),t.setParent(o,e.parent(o))}),e.edges().forEach(o=>{let r=Gi(e.edge(o));t.setEdge(o,Object.assign({},X1,Yi(r,G1),De.pick(r,Z1)))}),t}function U1(e){let t=e.graph();t.ranksep/=2,e.edges().forEach(n=>{let o=e.edge(n);o.minlen*=2,o.labelpos.toLowerCase()!=="c"&&(t.rankdir==="TB"||t.rankdir==="BT"?o.width+=o.labeloffset:o.height+=o.labeloffset)})}function Q1(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.width&&n.height){let o=e.node(t.v),i={rank:(e.node(t.w).rank-o.rank)/2+o.rank,e:t};De.addDummyNode(e,"edge-proxy",i,"_ep")}})}function J1(e){let t=0;e.nodes().forEach(n=>{let o=e.node(n);o.borderTop&&(o.minRank=e.node(o.borderTop).rank,o.maxRank=e.node(o.borderBottom).rank,t=Math.max(t,o.maxRank))}),e.graph().maxRank=t}function ek(e){e.nodes().forEach(t=>{let n=e.node(t);n.dummy==="edge-proxy"&&(e.edge(n.e).labelRank=n.rank,e.removeNode(t))})}function tk(e){let t=Number.POSITIVE_INFINITY,n=0,o=Number.POSITIVE_INFINITY,r=0,i=e.graph(),s=i.marginx||0,a=i.marginy||0;function c(l){let d=l.x,f=l.y,u=l.width,h=l.height;t=Math.min(t,d-u/2),n=Math.max(n,d+u/2),o=Math.min(o,f-h/2),r=Math.max(r,f+h/2)}e.nodes().forEach(l=>c(e.node(l))),e.edges().forEach(l=>{let d=e.edge(l);Object.hasOwn(d,"x")&&c(d)}),t-=s,o-=a,e.nodes().forEach(l=>{let d=e.node(l);d.x-=t,d.y-=o}),e.edges().forEach(l=>{let d=e.edge(l);d.points.forEach(f=>{f.x-=t,f.y-=o}),Object.hasOwn(d,"x")&&(d.x-=t),Object.hasOwn(d,"y")&&(d.y-=o)}),i.width=n-t+s,i.height=r-o+a}function nk(e){e.edges().forEach(t=>{let n=e.edge(t),o=e.node(t.v),r=e.node(t.w),i,s;n.points?(i=n.points[0],s=n.points[n.points.length-1]):(n.points=[],i=r,s=o),n.points.unshift(De.intersectRect(o,i)),n.points.push(De.intersectRect(r,s))})}function ok(e){e.edges().forEach(t=>{let n=e.edge(t);if(Object.hasOwn(n,"x"))switch((n.labelpos==="l"||n.labelpos==="r")&&(n.width-=n.labeloffset),n.labelpos){case"l":n.x-=n.width/2+n.labeloffset;break;case"r":n.x+=n.width/2+n.labeloffset;break}})}function rk(e){e.edges().forEach(t=>{let n=e.edge(t);n.reversed&&n.points.reverse()})}function ik(e){e.nodes().forEach(t=>{if(e.children(t).length){let n=e.node(t),o=e.node(n.borderTop),r=e.node(n.borderBottom),i=e.node(n.borderLeft[n.borderLeft.length-1]),s=e.node(n.borderRight[n.borderRight.length-1]);n.width=Math.abs(s.x-i.x),n.height=Math.abs(r.y-o.y),n.x=i.x+n.width/2,n.y=o.y+n.height/2}}),e.nodes().forEach(t=>{e.node(t).dummy==="border"&&e.removeNode(t)})}function sk(e){e.edges().forEach(t=>{if(t.v===t.w){var n=e.node(t.v);n.selfEdges||(n.selfEdges=[]),n.selfEdges.push({e:t,label:e.edge(t)}),e.removeEdge(t)}})}function ak(e){var t=De.buildLayerMatrix(e);t.forEach(n=>{var o=0;n.forEach((r,i)=>{var s=e.node(r);s.order=i+o,(s.selfEdges||[]).forEach(a=>{De.addDummyNode(e,"selfedge",{width:a.label.width,height:a.label.height,rank:s.rank,order:i+ ++o,e:a.e,label:a.label},"_se")}),delete s.selfEdges})})}function ck(e){e.nodes().forEach(t=>{var n=e.node(t);if(n.dummy==="selfedge"){var o=e.node(n.e.v),r=o.x+o.width/2,i=o.y,s=n.x-r,a=o.height/2;e.setEdge(n.e,n.label),e.removeNode(t),n.label.points=[{x:r+2*s/3,y:i-a},{x:r+5*s/6,y:i-a},{x:r+s,y:i},{x:r+5*s/6,y:i+a},{x:r+2*s/3,y:i+a}],n.label.x=n.x,n.label.y=n.y}})}function Yi(e,t){return De.mapValues(De.pick(e,t),Number)}function Gi(e){var t={};return e&&Object.entries(e).forEach(([n,o])=>{typeof n=="string"&&(n=n.toLowerCase()),t[n]=o}),t}});var yf=Q((NN,gf)=>{var lk=ge(),dk=ze().Graph;gf.exports={debugOrdering:uk};function uk(e){let t=lk.buildLayerMatrix(e),n=new dk({compound:!0,multigraph:!0}).setGraph({});return e.nodes().forEach(o=>{n.setNode(o,{label:o}),n.setParent(o,"layer"+e.node(o).rank)}),e.edges().forEach(o=>n.setEdge(o.v,o.w,{},o.name)),t.forEach((o,r)=>{let i="layer"+r;n.setNode(i,{rank:"same"}),o.reduce((s,a)=>(n.setEdge(s,a,{style:"invis"}),a))}),n}});var xf=Q((SN,bf)=>{bf.exports="1.1.8"});var vf=Q((CN,wf)=>{wf.exports={graphlib:ze(),layout:mf(),debug:yf(),util:{time:ge().time,notime:ge().notime},version:xf()}});var Uk={};qh(Uk,{__internals:()=>Kk,apply:()=>Zk,inject:()=>Gk});module.exports=Yh(Uk);var le=Ee(require("react"),1);var vs=`/* this gets exported as style.css and can be used for the default theming */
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
`;var ks=`/* codemind \u2014\u2014 \u5168\u90E8\u6837\u5F0F\u3002\u7C7B\u540D\u7EDF\u4E00 cm- \u524D\u7F00\uFF0C\u989C\u8272\u53EA\u7528\u5BBF\u4E3B\u4E3B\u9898 token\u3002 */\r
\r
.cm-root {\r
  --cm-bg: var(--dsw-alias-bg-base, #ffffff);\r
  --cm-layer: var(--dsw-alias-bg-layer-1, #ffffff);\r
  --cm-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);\r
  --cm-card: var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2, #f7f7f8));\r
  --cm-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));\r
  --cm-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));\r
  --cm-text: var(--dsw-alias-label-primary, #17181a);\r
  --cm-text-2: var(--dsw-alias-label-secondary, #5b5e66);\r
  --cm-text-3: var(--dsw-alias-label-tertiary, #8b8f98);\r
  --cm-text-4: var(--dsw-alias-label-caption, #a3a7b0);\r
  /* codemind \u81EA\u5DF1\u7684\u5F3A\u8C03\u8272\uFF1A\u53EA\u5728\u201C\u9009\u4E2D/AI\u201D\u8FD9\u7C7B\u5730\u65B9\u51FA\u73B0\uFF0C\u5176\u4F59\u4E00\u5F8B\u8D70\u4E3B\u9898 token\u3002 */\r
  --cm-accent: #d6318f;\r
  --cm-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));\r
  --cm-active: var(--dsw-alias-interactive-bg-active, rgba(0, 0, 0, 0.06));\r
  --cm-selected: var(--dsw-alias-border-selected, rgba(0, 0, 0, 0.2));\r
  --cm-link: var(--dsw-alias-link, #2563eb);\r
  --cm-k-route: var(--dsw-alias-brand-primary, #d6318f);  --cm-k-component: var(--dsw-alias-state-business-primary, #5b6cf0);\r
  /* \u8FDE\u7EBF\u8C03\u8272\u677F\uFF1A\u5355\u4E00\u5173\u7CFB\u89C6\u56FE\u9760\u5B83\u533A\u5206\u4E0D\u540C\u6765\u6E90\u7684\u7EBF */\r
  --cm-edge-1: #6aa9ff;\r
  --cm-edge-2: #d77ae0;\r
  --cm-edge-3: #58c9a3;\r
  --cm-edge-4: #e0a35c;\r
  --cm-edge-5: #8f8ef0;\r
  --cm-edge-6: #4fc3d9;\r
  --cm-edge-7: #d98a9e;\r
  --cm-edge-8: #a9c05c;\r
  --cm-k-function: var(--dsw-alias-label-secondary, #5b5e66);\r
  --cm-k-data: var(--dsw-alias-state-success-primary, #1f9d63);\r
  --cm-k-db: var(--dsw-alias-state-warn-primary, #c98a12);\r
  --cm-k-env: var(--dsw-alias-label-caption, #a3a7b0);\r
  --cm-k-entry: var(--dsw-alias-state-error-primary, #d0453b);\r
  --cm-k-ai: var(--dsw-alias-brand-primary, #d6318f);\r
\r
  position: relative;\r
  display: flex;\r
  flex: 1 1 auto;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 100%;\r
  width: 100%;\r
  background: var(--cm-bg);\r
  color: var(--cm-text);\r
  font-size: var(--dsh-content-font-size, 14px);\r
  overflow: hidden;\r
}\r
\r
.cm-root *,\r
.cm-root *::before,\r
.cm-root *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* ------------------------------- \u9876\u680F ------------------------------- */\r
\r
.cm-topbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex: 0 0 auto;\r
  min-height: 52px;\r
  padding: calc(6px + var(--dsh-frame-top-clearance, 0px) * 0.35) 18px 6px;\r
  border-bottom: 0.5px solid var(--cm-border);\r
}\r
\r
.cm-brand {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  min-width: 0;\r
}\r
\r
.cm-logo {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 8px;\r
  color: var(--cm-accent);\r
  background: color-mix(in srgb, var(--cm-accent) 10%, transparent);\r
  flex: 0 0 auto;\r
}\r
\r
.cm-title {\r
  font-size: 14px;\r
  font-weight: 600;\r
  letter-spacing: 0.01em;\r
  white-space: nowrap;\r
}\r
\r
.cm-project {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  min-width: 0;\r
  margin-left: 4px;\r
}\r
\r
.cm-project-name {\r
  font-size: 13px;\r
  color: var(--cm-text-2);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  max-width: 220px;\r
}\r
\r
.cm-project-path {\r
  font-family: var(--dsh-font-family-mono, ui-monospace, monospace);\r
  font-size: 11px;\r
  color: var(--cm-text-4);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  max-width: 380px;\r
  direction: rtl;\r
  text-align: left;\r
}\r
\r
.cm-spacer {\r
  flex: 1 1 auto;\r
  min-width: 8px;\r
}\r
\r
/* \u72B6\u6001\u836F\u4E38 */\r
.cm-pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  height: 24px;\r
  padding: 0 10px;\r
  border-radius: 999px;\r
  border: 0.5px solid var(--cm-border);\r
  background: var(--cm-layer-2);\r
  color: var(--cm-text-2);\r
  font-size: 11.5px;\r
  white-space: nowrap;\r
}\r
\r
.cm-pill[data-tone='busy'] {\r
  color: var(--cm-accent);\r
  border-color: color-mix(in srgb, var(--cm-accent) 35%, transparent);\r
  background: color-mix(in srgb, var(--cm-accent) 7%, transparent);\r
}\r
\r
.cm-pill[data-tone='ok'] {\r
  color: var(--cm-k-data);\r
  border-color: color-mix(in srgb, var(--cm-k-data) 30%, transparent);\r
  background: color-mix(in srgb, var(--cm-k-data) 7%, transparent);\r
}\r
\r
.cm-pill[data-tone='error'] {\r
  color: var(--cm-k-entry);\r
  border-color: color-mix(in srgb, var(--cm-k-entry) 30%, transparent);\r
  background: color-mix(in srgb, var(--cm-k-entry) 7%, transparent);\r
}\r
\r
.cm-dot {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: currentColor;\r
  flex: 0 0 auto;\r
}\r
\r
.cm-dot[data-pulse='1'] {\r
  animation: cm-pulse 1.1s ease-in-out infinite;\r
}\r
\r
@keyframes cm-pulse {\r
  0%, 100% { opacity: 0.35; transform: scale(0.85); }\r
  50% { opacity: 1; transform: scale(1); }\r
}\r
\r
/* ------------------------------ \u89C6\u56FE\u6807\u7B7E ------------------------------ */\r
\r
.cm-tabs {\r
  display: flex;\r
  align-items: center;\r
  gap: 2px;\r
  flex: 0 0 auto;\r
  padding: 6px 14px 0;\r
  border-bottom: 0.5px solid var(--cm-border);\r
  overflow-x: auto;\r
  scrollbar-width: none;\r
}\r
\r
.cm-tabs::-webkit-scrollbar {\r
  display: none;\r
}\r
\r
.cm-tab {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  height: 34px;\r
  padding: 0 11px;\r
  border: none;\r
  border-radius: 8px 8px 0 0;\r
  background: transparent;\r
  color: var(--cm-text-3);\r
  font: inherit;\r
  font-size: 13px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.cm-tab:hover {\r
  color: var(--cm-text);\r
  background: var(--cm-hover);\r
}\r
\r
.cm-tab[data-active='1'] {\r
  color: var(--cm-text);\r
  font-weight: 600;\r
}\r
\r
.cm-tab[data-active='1']::after {\r
  content: '';\r
  position: absolute;\r
  left: 8px;\r
  right: 8px;\r
  bottom: -0.5px;\r
  height: 2px;\r
  border-radius: 2px;\r
  background: var(--cm-accent);\r
}\r
\r
.cm-tab-badge {\r
  min-width: 18px;\r
  height: 16px;\r
  padding: 0 5px;\r
  border-radius: 8px;\r
  background: var(--cm-layer-2);\r
  color: var(--cm-text-3);\r
  font-size: 10.5px;\r
  font-weight: 500;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.cm-tab[data-active='1'] .cm-tab-badge {\r
  color: var(--cm-accent);\r
  background: color-mix(in srgb, var(--cm-accent) 10%, transparent);\r
}\r
\r
/* ------------------------------- \u4E3B\u4F53 ------------------------------- */\r
\r
.cm-body {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  display: flex;\r
}\r
\r
.cm-main {\r
  flex: 1 1 auto;\r
  min-width: 0;\r
  min-height: 0;\r
  display: flex;\r
  flex-direction: column;\r
}\r
\r
.cm-scroll {\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 16px 18px 28px;\r
}\r
\r
.cm-scroll::-webkit-scrollbar {\r
  width: 10px;\r
  height: 10px;\r
}\r
\r
.cm-scroll::-webkit-scrollbar-thumb {\r
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));\r
  border-radius: 999px;\r
  border: 3px solid transparent;\r
  background-clip: padding-box;\r
}\r
\r
.cm-scroll::-webkit-scrollbar-track {\r
  background: transparent;\r
}\r
\r
/* ------------------------------- \u5361\u7247 ------------------------------- */\r
\r
.cm-cards {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 12px;\r
  align-items: start;\r
}\r
\r
.cm-card {\r
  grid-column: span 12;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  padding: 14px 16px;\r
  border: 0.5px solid var(--cm-border);\r
  border-radius: 12px;\r
  background: var(--cm-card);\r
  min-width: 0;\r
}\r
\r
.cm-card[data-span='6'] { grid-column: span 6; }\r
.cm-card[data-span='4'] { grid-column: span 4; }\r
.cm-card[data-span='8'] { grid-column: span 8; }\r
.cm-card[data-span='12'] { grid-column: span 12; }\r
.cm-card[data-flat='1'] { background: transparent; }\r
\r
@media (max-width: 980px) {\r
  .cm-card[data-span='6'],\r
  .cm-card[data-span='4'],\r
  .cm-card[data-span='8'] { grid-column: span 12; }\r
}\r
\r
.cm-card-head {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
\r
.cm-card-title {\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.01em;\r
}\r
\r
.cm-card-sub {\r
  font-size: 11.5px;\r
  color: var(--cm-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.cm-card-actions {\r
  margin-left: auto;\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
\r
/* \u6307\u6807 */\r
.cm-metrics {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(78px, 1fr));\r
  gap: 10px 8px;\r
}\r
\r
.cm-metric {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
\r
.cm-metric-num {\r
  font-size: 20px;\r
  line-height: 1.1;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.01em;\r
}\r
\r
.cm-metric-label {\r
  font-size: 11px;\r
  color: var(--cm-text-3);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.cm-metrics[data-compact='1'] .cm-metric-num {\r
  font-size: 15px;\r
}\r
\r
/* \u5806\u6808 chips */\r
.cm-chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.cm-chip {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  height: 22px;\r
  padding: 0 8px;\r
  border-radius: 6px;\r
  border: 0.5px solid var(--cm-border);\r
  background: color-mix(in srgb, var(--cm-text) 3%, transparent);\r
  color: var(--cm-text-2);\r
  font-size: 11.5px;\r
  white-space: nowrap;\r
}\r
\r
.cm-chip[data-tone='accent'] {\r
  color: var(--cm-accent);\r
  border-color: color-mix(in srgb, var(--cm-accent) 26%, transparent);\r
  background: color-mix(in srgb, var(--cm-accent) 7%, transparent);\r
}\r
\r
.cm-chip[data-tone='ai'] {\r
  color: #fff;\r
  background: var(--cm-accent);\r
  border-color: transparent;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
}\r
\r
.cm-chip[data-clickable='1'] {\r
  cursor: pointer;\r
}\r
\r
.cm-chip[data-clickable='1']:hover {\r
  background: var(--cm-hover);\r
}\r
\r
/* \u5217\u8868 */\r
.cm-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 1px;\r
  margin: 0 -6px;\r
}\r
\r
.cm-list-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  padding: 6px 6px;\r
  border-radius: 7px;\r
  cursor: pointer;\r
  min-width: 0;\r
}\r
\r
.cm-list-row:hover {\r
  background: var(--cm-hover);\r
}\r
\r
.cm-list-main {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 1px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.cm-list-title {\r
  font-size: 12.5px;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.cm-list-sub {\r
  font-size: 11px;\r
  color: var(--cm-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.cm-mono {\r
  font-family: var(--dsh-font-family-mono, ui-monospace, SFMono-Regular, monospace);\r
  font-size: 11.5px;\r
}\r
\r
.cm-num {\r
  margin-left: auto;\r
  font-size: 11.5px;\r
  color: var(--cm-text-3);\r
  font-variant-numeric: tabular-nums;\r
  flex: 0 0 auto;\r
}\r
\r
/* ------------------------------- \u56FE ------------------------------- */\r
\r
.cm-graph {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  display: flex;\r
  flex-direction: column;\r
  background:\r
    radial-gradient(circle at 20% 0%, color-mix(in srgb, var(--cm-accent) 4%, transparent), transparent 55%),\r
    var(--cm-bg);\r
}\r
\r
.cm-graph-toolbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  flex: 0 0 auto;\r
  padding: 9px 14px;\r
  border-bottom: 0.5px solid var(--cm-border);\r
  min-height: 44px;\r
}\r
\r
.cm-graph-sub {\r
  font-size: 11.5px;\r
  color: var(--cm-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.cm-canvas {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
}\r
\r
.cm-canvas .react-flow__attribution {\r
  display: none;\r
}\r
\r
/* \u5E76\u6392\u6A21\u5F0F\uFF1A\u5DE6 2D / \u53F3 3D\uFF0C\u5404\u5360\u4E00\u534A\uFF0C\u4E2D\u95F4\u4E00\u6761\u5206\u9694\u7EBF */\r
.cm-canvas[data-split='1'] {\r
  display: grid;\r
  grid-template-columns: 1fr 1px 1fr;\r
}\r
\r
.cm-canvas[data-split='1'] > .react-flow {\r
  min-width: 0;\r
}\r
\r
.cm-split-divider {\r
  background: var(--cm-border);\r
}\r
\r
/* 3D \u6A21\u5F0F\uFF1A\u8282\u70B9\u505A\u51FA\u539A\u5EA6\u4E0E\u6295\u5F71\uFF0C\u8FDE\u7EBF\u4E5F\u5E26\u4E00\u70B9\u9634\u5F71 */\r
.cm-flow-3d .cm-node {\r
  box-shadow:\r
    0 1px 2px rgba(0, 0, 0, 0.35),\r
    0 7px 16px rgba(0, 0, 0, 0.3),\r
    inset 0 1px 0 rgba(255, 255, 255, 0.05);\r
}\r
\r
.cm-flow-3d .react-flow__edge path {\r
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));\r
}\r
\r
.cm-legend {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
  font-size: 11px;\r
  color: var(--cm-text-3);\r
}\r
\r
.cm-legend-item {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
}\r
\r
.cm-legend-swatch {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 2px;\r
  background: currentColor;\r
}\r
\r
/* \u8282\u70B9 */\r
.cm-node {\r
  position: relative;\r
  display: flex;\r
  align-items: stretch;\r
  width: 208px;\r
  min-height: 50px;\r
  border-radius: 10px;\r
  border: 0.5px solid var(--cm-border-strong);\r
  /* \u5BBF\u4E3B\u7684 layer-1 \u5728\u6DF1\u8272\u4E3B\u9898\u4E0B\u662F\u5E26 alpha \u7684\u53E0\u8272\uFF0C\u76F4\u63A5\u7528\u4F1A\u8BA9\u8FDE\u7EBF\u4ECE\u8282\u70B9\u91CC\u900F\u51FA\u6765\u3002\r
     \u5148\u94FA\u4E0D\u900F\u660E\u5E95\u8272\uFF0C\u518D\u628A layer \u53E0\u4E0A\u53BB\uFF1A\u89C2\u611F\u4E0D\u53D8\uFF0C\u4F46\u76D2\u5B50\u771F\u7684\u4E0D\u900F\u660E\u3002 */\r
  background-color: var(--cm-bg, var(--dsw-alias-bg-base, #fff));\r
  background-image: linear-gradient(\r
    var(--cm-layer, var(--dsw-alias-bg-layer-1, transparent)),\r
    var(--cm-layer, var(--dsw-alias-bg-layer-1, transparent))\r
  );\r
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\r
  overflow: hidden;\r
  cursor: pointer;\r
  transition: border-color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;\r
}\r
\r
.cm-node:hover {\r
  border-color: var(--cm-selected);\r
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.09);\r
}\r
\r
.cm-node[data-selected='1'] {\r
  border-color: var(--cm-accent);\r
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cm-accent) 22%, transparent);\r
}\r
\r
.cm-node[data-dim='1'] {\r
  opacity: 0.22;\r
  transition: opacity 0.16s ease;\r
}\r
\r
/* \u7126\u70B9\u5185\u7684\u8282\u70B9\uFF1A\u7A0D\u5FAE\u63D0\u4EAE\uFF0C\u548C\u6E10\u9690\u7684\u5176\u4F59\u90E8\u5206\u62C9\u5F00\u5C42\u6B21 */\r
.cm-node[data-focus='1'] {\r
  transition: opacity 0.16s ease;\r
}\r
\r
/* \u6B63\u4EA4\u5E03\u7EBF\u8FB9\uFF1A\u62D0\u89D2\u81EA\u7136\u8FC7\u6E21\uFF0C\u9690\u85CF React Flow \u9ED8\u8BA4\u7684\u4EA4\u4E92\u70ED\u533A\u8FB9\u6846 */\r
.react-flow__edge.ariOrtho path {\r
  transition: opacity 0.16s ease, stroke-width 0.16s ease;\r
}\r
\r
.cm-edge-label {\r
  position: absolute;\r
  padding: 1px 5px;\r
  border-radius: 4px;\r
  background: var(--cm-bg);\r
  color: var(--cm-text-3);\r
  font-size: 10.5px;\r
  pointer-events: none;\r
}\r
\r
/* \u56DB\u5411\u8FDE\u63A5\u70B9\u53EA\u7528\u6765\u7ED9\u8FB9\u5B9A\u951A\u70B9\uFF1A\u4E0D\u53EF\u89C1\u3001\u4E0D\u53EF\u70B9\uFF0C\u4F46\u5FC5\u987B\u4FDD\u7559\u5C3A\u5BF8\uFF08\u5426\u5219\u8FB9\u7AEF\u70B9\u7B97\u4E0D\u51FA\u6765\uFF09 */\r
.cm-handle {\r
  opacity: 0 !important;\r
  pointer-events: none !important;\r
}\r
\r
.cm-node-bar {\r
  width: 3px;\r
  flex: 0 0 auto;\r
  background: var(--cm-kind, var(--cm-text-3));\r
}\r
\r
.cm-node-body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  justify-content: center;\r
  padding: 7px 9px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.cm-node-top {\r
  display: flex;\r
  align-items: center;\r
  gap: 5px;\r
  min-width: 0;\r
}\r
\r
.cm-node-label {\r
  font-size: 12.5px;\r
  font-weight: 550;\r
  line-height: 1.25;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  min-width: 0;\r
}\r
\r
.cm-node-sub {\r
  font-size: 10.5px;\r
  color: var(--cm-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.cm-node-ai {\r
  flex: 0 0 auto;\r
  font-size: 9px;\r
  font-weight: 700;\r
  letter-spacing: 0.04em;\r
  color: #fff;\r
  background: var(--cm-accent);\r
  border-radius: 4px;\r
  padding: 1px 4px;\r
  line-height: 1.2;\r
}\r
\r
.cm-node[data-layer='1'] {\r
  width: 168px;\r
  min-height: 40px;\r
  background: transparent;\r
  border-style: dashed;\r
  box-shadow: none;\r
}\r
\r
.cm-node[data-layer='1'] .cm-node-label {\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  color: var(--cm-text-2);\r
  letter-spacing: 0.04em;\r
}\r
\r
.react-flow__edge-path {\r
  stroke: var(--cm-border-strong);\r
  stroke-width: 1.2;\r
}\r
\r
.react-flow__edge.cm-edge-ai .react-flow__edge-path {\r
  stroke: var(--cm-accent);\r
  stroke-dasharray: 5 4;\r
}\r
\r
.react-flow__edge.cm-edge-dim .react-flow__edge-path {\r
  opacity: 0.18;\r
}\r
\r
.react-flow__controls {\r
  border-radius: 8px;\r
  overflow: hidden;\r
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);\r
}\r
\r
.react-flow__controls-button {\r
  background: var(--cm-layer);\r
  border-bottom: 0.5px solid var(--cm-border);\r
  fill: var(--cm-text-2);\r
}\r
\r
.react-flow__controls-button:hover {\r
  background: var(--cm-hover);\r
}\r
\r
.react-flow__minimap {\r
  border-radius: 8px;\r
  overflow: hidden;\r
  border: 0.5px solid var(--cm-border);\r
  background: var(--cm-layer);\r
}\r
\r
/* ------------------------------- \u8BE6\u60C5\u62BD\u5C49 ------------------------------- */\r
\r
.cm-detail {\r
  flex: 0 0 372px;\r
  width: 372px;\r
  min-width: 0;\r
  display: flex;\r
  flex-direction: column;\r
  border-left: 0.5px solid var(--cm-border);\r
  background: var(--cm-layer);\r
  min-height: 0;\r
}\r
\r
@media (max-width: 1100px) {\r
  .cm-detail {\r
    position: absolute;\r
    right: 0;\r
    top: 0;\r
    bottom: 0;\r
    width: min(380px, 88%);\r
    z-index: 6;\r
    box-shadow: -12px 0 32px rgba(0, 0, 0, 0.14);\r
  }\r
}\r
\r
.cm-detail-head {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  padding: 12px 12px 10px 14px;\r
  border-bottom: 0.5px solid var(--cm-border);\r
}\r
\r
.cm-detail-title {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 3px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.cm-detail-name {\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
  word-break: break-word;\r
}\r
\r
.cm-detail-body {\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 12px 14px 20px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
}\r
\r
.cm-section-title {\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--cm-text-3);\r
  margin-bottom: 6px;\r
}\r
\r
.cm-kv {\r
  display: grid;\r
  grid-template-columns: auto 1fr;\r
  gap: 4px 10px;\r
  font-size: 12px;\r
}\r
\r
.cm-kv dt {\r
  color: var(--cm-text-3);\r
  white-space: nowrap;\r
}\r
\r
.cm-kv dd {\r
  margin: 0;\r
  min-width: 0;\r
  word-break: break-all;\r
}\r
\r
.cm-snippet {\r
  margin: 0;\r
  padding: 10px 11px;\r
  border-radius: 9px;\r
  border: 0.5px solid var(--cm-border);\r
  background: var(--dsw-alias-markdown-code-block, var(--cm-layer-2));\r
  color: var(--cm-text-2);\r
  font-family: var(--dsh-font-family-mono, ui-monospace, monospace);\r
  font-size: 11px;\r
  line-height: 1.55;\r
  overflow: auto;\r
  max-height: 320px;\r
  white-space: pre;\r
  tab-size: 2;\r
}\r
\r
/* AI \u6CE8\u89E3 / Markdown \u6E32\u67D3 */\r
.cm-md {\r
  font-size: 12.5px;\r
  line-height: 1.72;\r
  color: var(--cm-text);\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.cm-md p {\r
  margin: 0;\r
  white-space: pre-wrap;\r
}\r
\r
.cm-md h3,\r
.cm-md h4,\r
.cm-md h5,\r
.cm-md h6 {\r
  margin: 2px 0 0;\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1.5;\r
}\r
\r
.cm-md ul,\r
.cm-md ol {\r
  margin: 0;\r
  padding-left: 18px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
\r
.cm-md li {\r
  white-space: pre-wrap;\r
}\r
\r
.cm-md strong {\r
  font-weight: 600;\r
  color: var(--cm-text);\r
}\r
\r
.cm-md em {\r
  font-style: normal;\r
  color: var(--cm-text-2);\r
}\r
\r
.cm-md code {\r
  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  font-size: 0.92em;\r
  padding: 1px 4px;\r
  border-radius: 4px;\r
  background: var(--cm-layer-2);\r
  border: 0.5px solid var(--cm-border);\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
.cm-md pre.cm-md-code {\r
  margin: 0;\r
  padding: 8px 10px;\r
  border-radius: 6px;\r
  background: var(--cm-layer-2);\r
  border: 0.5px solid var(--cm-border);\r
  overflow: auto;\r
  max-height: 260px;\r
}\r
\r
.cm-md pre.cm-md-code code {\r
  padding: 0;\r
  background: none;\r
  border: 0;\r
  font-size: 11.5px;\r
  line-height: 1.6;\r
}\r
\r
.cm-md blockquote {\r
  margin: 0;\r
  padding: 2px 0 2px 10px;\r
  border-left: 2px solid var(--cm-accent);\r
  color: var(--cm-text-2);\r
}\r
\r
.cm-md hr {\r
  width: 100%;\r
  margin: 2px 0;\r
  border: 0;\r
  border-top: 0.5px solid var(--cm-border);\r
}\r
\r
.cm-md a {\r
  color: var(--cm-accent);\r
  text-decoration: none;\r
}\r
\r
.cm-md a:hover {\r
  text-decoration: underline;\r
}\r
\r
.cm-md-compact {\r
  font-size: 12px;\r
  gap: 6px;\r
}\r
\r
.cm-note-empty {\r
  font-size: 12px;\r
  color: var(--cm-text-3);\r
  padding: 8px 0;\r
}\r
\r
/* \u56FE\u4E0B\u65B9\u7684 AI \u89E3\u8BFB\u9762\u677F */\r
.cm-ai-panel {\r
  border-top: 0.5px solid var(--cm-border);\r
  padding: 12px 16px;\r
  max-height: 240px;\r
  overflow: auto;\r
  background: var(--cm-layer);\r
}\r
\r
.cm-inline .cm-ai-panel {\r
  max-height: 150px;\r
}\r
\r
/* \u7B49\u5F85\u6A21\u578B\u65F6\u7684\u5360\u4F4D\uFF1A\u6709\u8F6C\u5708\u3001\u6709\u6587\u5B57\uFF0C\u4E0D\u4F1A\u8BA9\u4EBA\u4EE5\u4E3A\u201C\u70B9\u4E86\u6CA1\u53CD\u5E94\u201D */\r
.cm-note-pending {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 10px 0;\r
  font-size: 12px;\r
  color: var(--cm-text-3);\r
}\r
\r
.cm-spinner {\r
  width: 11px;\r
  height: 11px;\r
  flex: 0 0 auto;\r
  border-radius: 50%;\r
  border: 1.5px solid var(--cm-border-strong);\r
  border-top-color: var(--cm-accent);\r
  animation: cm-spin 0.7s linear infinite;\r
}\r
\r
/* \u6A21\u578B\u81EA\u68C0\u7ED3\u679C */\r
.cm-probe {\r
  margin-top: 8px;\r
  padding: 8px 10px;\r
  border-radius: 6px;\r
  font-size: 11.5px;\r
  line-height: 1.6;\r
  border: 0.5px solid var(--cm-border);\r
  background: var(--cm-layer-2);\r
  color: var(--cm-text-2);\r
}\r
\r
.cm-probe[data-ok='1'] {\r
  border-color: color-mix(in srgb, var(--cm-k-data) 45%, var(--cm-border));\r
}\r
\r
.cm-probe[data-ok='0'] {\r
  border-color: color-mix(in srgb, var(--cm-k-entry) 45%, var(--cm-border));\r
}\r
\r
.cm-probe-head {\r
  margin-top: 4px;\r
  color: var(--cm-text-3);\r
  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\r
  font-size: 11px;\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
@keyframes cm-spin {\r
  to { transform: rotate(360deg); }\r
}\r
\r
.cm-note-text {\r
  font-size: 12.5px;\r
  line-height: 1.65;\r
  color: var(--cm-text-2);\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
/* ------------------------------- \u63A7\u4EF6 ------------------------------- */\r
\r
.cm-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  height: 28px;\r
  padding: 0 10px;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--cm-border-strong);\r
  background: var(--cm-layer);\r
  color: var(--cm-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;\r
}\r
\r
.cm-btn:hover {\r
  background: var(--cm-hover);\r
}\r
\r
.cm-btn:disabled {\r
  opacity: 0.45;\r
  cursor: default;\r
}\r
\r
.cm-btn[data-variant='primary'] {\r
  background: var(--cm-accent);\r
  border-color: transparent;\r
  color: #fff;\r
}\r
\r
.cm-btn[data-variant='primary']:hover {\r
  background: color-mix(in srgb, var(--cm-accent) 88%, #000);\r
}\r
\r
.cm-btn[data-variant='ghost'] {\r
  border-color: transparent;\r
  background: transparent;\r
  color: var(--cm-text-2);\r
}\r
\r
.cm-btn[data-variant='ghost']:hover {\r
  background: var(--cm-hover);\r
  color: var(--cm-text);\r
}\r
\r
.cm-icon-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 6px;\r
  border: none;\r
  background: transparent;\r
  color: var(--cm-text-3);\r
  cursor: pointer;\r
  flex: 0 0 auto;\r
}\r
\r
.cm-icon-btn:hover {\r
  background: var(--cm-hover);\r
  color: var(--cm-text);\r
}\r
\r
.cm-seg {\r
  display: inline-flex;\r
  padding: 2px;\r
  gap: 2px;\r
  border-radius: 8px;\r
  background: color-mix(in srgb, var(--cm-text) 5%, transparent);\r
}\r
\r
.cm-seg-btn {\r
  height: 24px;\r
  padding: 0 9px;\r
  border: none;\r
  border-radius: 6px;\r
  background: transparent;\r
  color: var(--cm-text-2);\r
  font: inherit;\r
  font-size: 12px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.cm-seg-btn[data-on='1'] {\r
  background: var(--cm-layer);\r
  color: var(--cm-text);\r
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\r
}\r
\r
.cm-switch {\r
  position: relative;\r
  width: 34px;\r
  height: 20px;\r
  border-radius: 999px;\r
  border: none;\r
  background: color-mix(in srgb, var(--cm-text) 16%, transparent);\r
  cursor: pointer;\r
  flex: 0 0 auto;\r
  transition: background 0.15s ease;\r
  padding: 0;\r
}\r
\r
.cm-switch[data-on='1'] {\r
  background: var(--cm-accent);\r
}\r
\r
.cm-switch::after {\r
  content: '';\r
  position: absolute;\r
  top: 2px;\r
  left: 2px;\r
  width: 16px;\r
  height: 16px;\r
  border-radius: 50%;\r
  background: #fff;\r
  transition: transform 0.15s ease;\r
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);\r
}\r
\r
.cm-switch[data-on='1']::after {\r
  transform: translateX(14px);\r
}\r
\r
.cm-input,\r
.cm-textarea,\r
.cm-select {\r
  width: 100%;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--cm-border-strong);\r
  background: var(--cm-layer);\r
  color: var(--cm-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  padding: 5px 8px;\r
  outline: none;\r
}\r
\r
.cm-input:focus,\r
.cm-textarea:focus,\r
.cm-select:focus {\r
  border-color: var(--cm-accent);\r
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cm-accent) 14%, transparent);\r
}\r
\r
.cm-textarea {\r
  min-height: 62px;\r
  resize: vertical;\r
  line-height: 1.55;\r
}\r
\r
.cm-select {\r
  height: 28px;\r
  padding: 0 8px;\r
}\r
\r
.cm-search {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  height: 28px;\r
  padding: 0 8px;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--cm-border);\r
  background: var(--cm-layer);\r
  color: var(--cm-text-3);\r
  min-width: 150px;\r
  max-width: 240px;\r
}\r
\r
.cm-search input {\r
  border: none;\r
  outline: none;\r
  background: transparent;\r
  color: var(--cm-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  width: 100%;\r
  min-width: 0;\r
}\r
\r
/* ------------------------------- \u8BBE\u7F6E ------------------------------- */\r
\r
.cm-settings {\r
  --cm-bg: var(--dsw-alias-bg-base, #fff);\r
  --cm-layer: var(--dsw-alias-bg-layer-1, #fff);\r
  --cm-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);\r
  --cm-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));\r
  --cm-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));\r
  --cm-text: var(--dsw-alias-label-primary, #17181a);\r
  --cm-text-2: var(--dsw-alias-label-secondary, #5b5e66);\r
  --cm-text-3: var(--dsw-alias-label-tertiary, #8b8f98);\r
  --cm-accent: #d6318f;\r
  --cm-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 22px;\r
  max-width: 720px;\r
  padding: 4px 2px 32px;\r
  color: var(--cm-text);\r
  font-size: var(--dsh-content-font-size, 14px);\r
}\r
\r
.cm-group {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
}\r
\r
.cm-group-title {\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
  color: var(--cm-text-2);\r
  padding-bottom: 4px;\r
}\r
\r
.cm-group-hint {\r
  font-size: 11.5px;\r
  color: var(--cm-text-3);\r
  padding-bottom: 6px;\r
  line-height: 1.5;\r
}\r
\r
.cm-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 11px 2px;\r
  border-bottom: 0.5px solid var(--cm-border);\r
  min-height: 46px;\r
}\r
\r
.cm-row:last-child {\r
  border-bottom: none;\r
}\r
\r
.cm-row[data-stack='1'] {\r
  align-items: flex-start;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.cm-row-text {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.cm-row-label {\r
  font-size: 13px;\r
  color: var(--cm-text);\r
}\r
\r
.cm-row-hint {\r
  font-size: 11.5px;\r
  color: var(--cm-text-3);\r
  line-height: 1.5;\r
}\r
\r
.cm-row-ctl {\r
  flex: 0 0 auto;\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
\r
.cm-row-ctl[data-wide='1'] {\r
  flex: 1 1 auto;\r
  width: 100%;\r
}\r
\r
/* ------------------------------- \u63D0\u793A / \u7A7A\u6001 ------------------------------- */\r
\r
.cm-empty {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  padding: 56px 20px;\r
  text-align: center;\r
  color: var(--cm-text-3);\r
  flex: 1 1 auto;\r
}\r
\r
.cm-empty-title {\r
  font-size: 14px;\r
  font-weight: 600;\r
  color: var(--cm-text);\r
}\r
\r
.cm-empty-hint {\r
  font-size: 12.5px;\r
  max-width: 420px;\r
  line-height: 1.6;\r
}\r
\r
.cm-toast {\r
  position: absolute;\r
  left: 50%;\r
  bottom: 22px;\r
  transform: translateX(-50%);\r
  padding: 8px 14px;\r
  border-radius: 999px;\r
  background: var(--dsw-alias-toast-bg, rgba(20, 20, 22, 0.92));\r
  color: var(--dsw-alias-toast-label, #fff);\r
  font-size: 12.5px;\r
  z-index: 20;\r
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);\r
  pointer-events: none;\r
  animation: cm-toast-in 0.16s ease;\r
}\r
\r
@keyframes cm-toast-in {\r
  from { opacity: 0; transform: translate(-50%, 6px); }\r
  to { opacity: 1; transform: translate(-50%, 0); }\r
}\r
\r
.cm-error {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  margin: 10px 18px 0;\r
  padding: 8px 11px;\r
  border-radius: 8px;\r
  border: 0.5px solid color-mix(in srgb, var(--cm-k-entry) 30%, transparent);\r
  background: color-mix(in srgb, var(--cm-k-entry) 7%, transparent);\r
  color: var(--cm-k-entry);\r
  font-size: 12px;\r
  line-height: 1.5;\r
}\r
\r
.cm-progress {\r
  width: 120px;\r
  height: 3px;\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--cm-text) 8%, transparent);\r
  overflow: hidden;\r
}\r
\r
.cm-progress > i {\r
  display: block;\r
  height: 100%;\r
  background: var(--cm-accent);\r
  border-radius: 999px;\r
  transition: width 0.3s ease;\r
}\r
\r
/* ------------------------- \u53F3\u4FA7\u680F / \u4F1A\u8BDD\u89C6\u56FE ------------------------- */\r
\r
.cm-right {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 12px 13px 20px;\r
  gap: 16px;\r
  color: var(--cm-text);\r
  font-size: 13px;\r
}\r
\r
.cm-right::-webkit-scrollbar {\r
  width: 10px;\r
}\r
\r
.cm-right::-webkit-scrollbar-thumb {\r
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));\r
  border-radius: 999px;\r
  border: 3px solid transparent;\r
  background-clip: padding-box;\r
}\r
\r
.cm-right-head {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.cm-right-section {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 7px;\r
}\r
\r
.cm-right-title {\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--cm-text-3);\r
}\r
\r
.cm-inline {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 0;\r
  color: var(--cm-text);\r
  background: var(--cm-bg);\r
}\r
\r
.cm-inline .cm-tabs {\r
  padding-left: 8px;\r
}\r
\r
.cm-inline-note {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 8px 14px;\r
  border-bottom: 0.5px solid var(--cm-border);\r
  color: var(--cm-text-3);\r
  font-size: 11.5px;\r
}\r
\r
.cm-link {\r
  color: var(--cm-link);\r
  cursor: pointer;\r
  text-decoration: none;\r
}\r
\r
.cm-link:hover {\r
  text-decoration: underline;\r
}\r
\r
.cm-scroll-thin {\r
  scrollbar-width: thin;\r
}\r
\r
/* \u6DF1\u8272\u4E3B\u9898\u4E0B\u628A\u5F3A\u8C03\u8272\u63D0\u4EAE\u4E00\u6863\uFF0C\u907F\u514D\u5728\u6DF1\u5E95\u4E0A\u53D1\u95F7 */\r
body[data-ds-dark-theme] .cm-root,\r
body[data-ds-dark-theme] .cm-settings {\r
  --cm-accent: #ef5aa6;\r
}\r
\r
`;var Zh={snapshot:null,activeView:"overview",graphs:{},node:null,nodeLoading:!1,busy:!1,error:null,toast:null,connected:!1,focusNonce:0,aiText:{}};function Kh(){try{let e=window,t=e.__DSH_BOOT__?.sessionId??e.__DSH_SESSION_ID__;if(typeof t=="string"&&t)return t;let n=String(location.hash||"").match(/session[=/]([\w-]{6,})/i);if(n)return n[1]}catch{}}async function ve(e,t={}){let n=null;for(let o=0;o<2;o++)try{let r=await fetch("/codemind/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:e,sessionId:Kh(),...t})}),i=null;try{i=await r.json()}catch{i=null}if(i&&i.ok)return i.data;let s=i?.error||`HTTP ${r.status}`,a=new Error(`${e}: ${s}`);if(r.status===405||r.status===404||r.status>=500){n=a,await new Promise(c=>setTimeout(c,350));continue}throw a}catch(r){if(n=new Error(`${e}: ${String(r?.message??r)}`),o===0){await new Promise(i=>setTimeout(i,350));continue}throw r}throw n instanceof Error?n:new Error(String(n??"rpc failed"))}var pn=class{state=Zh;listeners=new Set;source=null;booted=!1;toastTimer=0;getSnapshot=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});update(t){this.state={...this.state,...t};for(let n of[...this.listeners])try{n()}catch{}}toast(t){this.update({toast:t}),this.toastTimer&&clearTimeout(this.toastTimer),t&&(this.toastTimer=setTimeout(()=>this.update({toast:null}),2600))}async boot(){if(!this.booted){this.booted=!0;try{let t=await ve("hello");this.applySnapshot(t),this.connect();let n=t.active?.root||t.suggestedRoot||t.settings?.lastProject;!t.active&&n?await this.activate(n):t.active&&this.loadView(this.viewFor(t)).catch(()=>{})}catch(t){this.booted=!1,this.update({error:String(t?.message??t)})}}}connect(){if(!this.source)try{let t=new EventSource("/codemind/events");this.source=t,t.addEventListener("open",()=>this.update({connected:!0})),t.addEventListener("error",()=>this.update({connected:!1})),t.addEventListener("hello",n=>{try{this.applySnapshot(JSON.parse(n.data)),this.update({connected:!0})}catch{}}),t.addEventListener("state",n=>{try{this.applySnapshot(JSON.parse(n.data))}catch{}}),t.addEventListener("progress",n=>{try{let o=JSON.parse(n.data);if(this.state.snapshot){let r={...this.state.snapshot,status:o.status};if(this.signatureOf(r)===this.signatureOf(this.state.snapshot))return;this.update({snapshot:r})}}catch{}}),t.addEventListener("focus",n=>{try{let o=JSON.parse(n.data);this.onFocus(o)}catch{}})}catch{}}dispose(){try{this.source?.close()}catch{}this.source=null,this.listeners.clear()}viewFor(t){let n=this.state.activeView;return n&&t.views?.includes(n)?n:t.settings?.defaultView||"overview"}signatureOf(t){return t?JSON.stringify([t.revision,t.active?.root??null,t.overlay?.updatedAt??null,t.status?.phase??null,t.status?.done??null,t.status?.total??null,t.status?.message??null,t.settings?JSON.stringify(t.settings):null]):""}applySnapshot(t){if(this.signatureOf(this.state.snapshot)===this.signatureOf(t))return;let n=this.state.activeView&&t.views?.includes(this.state.activeView)?this.state.activeView:this.viewFor(t),o=this.state.snapshot?.active?.root===t.active?.root;this.update({snapshot:t,activeView:n,graphs:o?this.state.graphs:{}}),t.active&&!this.state.graphs[n]&&this.loadView(n).catch(()=>{})}onFocus(t){t.nonce!==this.state.focusNonce&&(this.update({focusNonce:t.nonce}),t.view&&this.setView(t.view),t.nodeId&&this.findNode(t.nodeId)&&this.selectNode(t.nodeId),t.open&&(this.pendingOpen=!0))}pendingOpen=!1;viewRequests=new Map;findNode(t){for(let n of Object.values(this.state.graphs)){let o=n.nodes.find(r=>r.id===t);if(o)return o}return null}async reload(){this.booted=!1;try{this.source?.close()}catch{}this.source=null,this.update({error:null}),await this.boot();let t=this.state.activeView;this.update({graphs:{}}),await this.loadView(t)}clearError(){this.update({error:null})}async activate(t){try{let n=await ve("activate",{root:t});this.applySnapshot(n),n.active&&await this.loadView(this.viewFor(n))}catch(n){this.update({error:String(n?.message??n)})}}async loadView(t){let n=this.state.snapshot;if(!n?.active)return;let o=this.state.graphs[t];if(o&&o.revision===n.revision)return;let r=`${t}@${n.revision}`,i=this.viewRequests.get(r);if(i)return i;this.update({busy:!0});let s=(async()=>{try{let a=await ve("view",{view:t});this.update({graphs:{...this.state.graphs,[t]:a},busy:!1})}catch(a){this.update({busy:!1,error:String(a?.message??a)})}finally{this.viewRequests.delete(r)}})();return this.viewRequests.set(r,s),s}setView(t){this.state.activeView===t&&this.state.graphs[t]||(this.update({activeView:t}),this.loadView(t).catch(()=>{}))}async scan(){this.update({busy:!0,error:null});try{await ve("scan",{force:!0}),this.toast("\u5DF2\u5F00\u59CB\u5206\u6790")}catch(t){this.update({error:String(t?.message??t)})}finally{this.update({busy:!1})}}async selectNode(t){if(!t){this.update({node:null});return}this.update({nodeLoading:!0});try{let n=await ve("node",{id:t});this.update({node:n,nodeLoading:!1})}catch(n){this.update({nodeLoading:!1,error:String(n?.message??n)})}}async saveSettings(t){try{let n=await ve("settings",{patch:t});return this.state.snapshot&&this.update({snapshot:{...this.state.snapshot,settings:n}}),t.defaultView&&this.state.snapshot&&this.update({activeView:String(t.defaultView)}),n}catch(n){return this.update({error:String(n?.message??n)}),null}}async probeModel(t,n){return ve("llm-probe",{...t?{provider:t}:{},...n?{model:n}:{}})}async interpret(t){this.update({busy:!0,error:null});try{let n=!t.nodeId,o=await ve("interpret",{...t,save:n}),r=String(o?.text??"").trim();if(!r)throw new Error("\u6A21\u578B\u8FD4\u56DE\u4E86\u7A7A\u5185\u5BB9\uFF0C\u5DF2\u4FDD\u7559\u539F\u6709\u89E3\u8BFB");let i=t.nodeId?`node:${t.nodeId}`:`view:${t.view}`;return this.update({aiText:{...this.state.aiText,[i]:r},busy:!1}),r}catch(n){return this.update({busy:!1,error:String(n?.message??n)}),null}}async saveNote(t,n){try{let o=await ve("note",{id:t,text:n});this.update({node:o}),this.toast("\u6CE8\u89E3\u5DF2\u4FDD\u5B58"),this.loadView(this.state.activeView).catch(()=>{})}catch(o){this.update({error:String(o?.message??o)})}}async models(){return ve("models")}},t_=new pn;var H=Ee(require("react"),1);var Ne=Ee(require("react"),1);function Le({size:e=18,active:t=!1}){return Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.2a8.8 8.8 0 1 1-8.6 10.6",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round"}),Ne.createElement("path",{d:"M12 7.1a4.9 4.9 0 1 1-4.75 6.1",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round",opacity:.72}),Ne.createElement("circle",{cx:"12",cy:"12",r:"1.55",fill:"currentColor"}))}var $e=(e,t=16,n)=>Ne.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"},...n},Ne.createElement("path",{d:e,stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})),ot=({size:e=15})=>$e("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",e),_s=({size:e=15})=>$e("M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",e),rr=({size:e=15})=>$e("M6 6l12 12M18 6L6 18",e),Es=({size:e=14})=>$e("M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3",e),Ns=({size:e=14})=>$e("M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1",e),Ss=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("circle",{cx:"11",cy:"11",r:"6.4",stroke:"currentColor",strokeWidth:1.7}),Ne.createElement("path",{d:"M16 16l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round"})),Nt=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round"}),Ne.createElement("path",{d:"M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z",fill:"currentColor",opacity:.55}));var Uh=({size:e=14})=>$e("M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2",e),Qh=({size:e=14})=>$e("M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1",e),Jh=({size:e=14})=>$e("M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3",e),ep=({size:e=14})=>$e("M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6",e);var tp=({size:e=14})=>$e("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",e),mn=({size:e=14})=>$e("M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",e),jt={overview:tp,interaction:Qh,logic:Uh,flow:Jh,data:ep},ft={route:"var(--cm-k-route)",entry:"var(--cm-k-entry)",component:"var(--cm-k-component)",function:"var(--cm-k-function)",handler:"var(--cm-k-function)",event:"var(--cm-k-function)",module:"var(--cm-k-function)",hook:"var(--cm-k-function)",service:"var(--cm-k-function)",state:"var(--cm-k-function)",util:"var(--cm-k-function)",type:"var(--cm-k-env)",test:"var(--cm-k-env)",data:"var(--cm-k-data)",api:"var(--cm-k-data)",endpoint:"var(--cm-k-data)",db:"var(--cm-k-db)",env:"var(--cm-k-env)",storage:"var(--cm-k-env)",layer:"var(--cm-k-env)",placeholder:"var(--cm-k-env)",note:"var(--cm-k-ai)"};var ae=Ee(require("react"),1);function ue(e){let{children:t,onClick:n,variant:o="default",disabled:r,title:i,icon:s}=e;return ae.createElement("button",{type:"button",className:"cm-btn","data-variant":o,onClick:n,disabled:r,title:i},s,t)}function He(e){return ae.createElement("button",{type:"button",className:"cm-icon-btn",onClick:e.onClick,title:e.title,"aria-label":e.title},e.children)}function Se(e){let{children:t,tone:n,onClick:o,title:r}=e;return ae.createElement("span",{className:"cm-chip","data-tone":n,"data-clickable":o?"1":void 0,onClick:o,title:r,role:o?"button":void 0,tabIndex:o?0:void 0,onKeyDown:o?i=>{(i.key==="Enter"||i.key===" ")&&o()}:void 0},t)}function St(e){return ae.createElement("section",{className:"cm-card","data-span":e.span??12,"data-flat":e.flat?"1":void 0},(e.title||e.actions)&&ae.createElement("header",{className:"cm-card-head"},e.title&&ae.createElement("span",{className:"cm-card-title"},e.title),e.sub&&ae.createElement("span",{className:"cm-card-sub"},e.sub),e.actions&&ae.createElement("div",{className:"cm-card-actions"},e.actions)),e.children)}function me(e){return ae.createElement("div",{className:"cm-row","data-stack":e.stack?"1":void 0},ae.createElement("div",{className:"cm-row-text"},ae.createElement("div",{className:"cm-row-label"},e.label),e.hint&&ae.createElement("div",{className:"cm-row-hint"},e.hint)),ae.createElement("div",{className:"cm-row-ctl","data-wide":e.stack||e.wide?"1":void 0},e.children))}function qe(e){return ae.createElement("div",{className:"cm-seg",role:"group"},e.options.map(t=>ae.createElement("button",{key:t.id,type:"button",className:"cm-seg-btn","data-on":e.value===t.id?"1":"0",disabled:e.disabled,onClick:()=>e.onChange(t.id)},t.label)))}function gn(e){return ae.createElement("button",{type:"button",className:"cm-switch","data-on":e.checked?"1":"0",disabled:e.disabled,title:e.title,role:"switch","aria-checked":e.checked,onClick:()=>e.onChange(!e.checked)})}function ir(e){let[t,n]=ae.useState(e.value),[o,r]=ae.useState(!1);ae.useEffect(()=>{o||n(e.value)},[e.value,o]);let i=()=>{let s=t.trim();s!==e.value&&e.onCommit(s)};return ae.createElement("input",{className:"cm-input",style:e.mono?{fontFamily:"var(--dsh-font-family-mono, ui-monospace, monospace)",fontSize:11.5}:void 0,value:t,placeholder:e.placeholder,disabled:e.disabled,onChange:s=>n(s.target.value),onFocus:()=>r(!0),onBlur:()=>{r(!1),i()},onKeyDown:s=>{s.key==="Enter"&&s.currentTarget.blur()}})}function sr(e){let[t,n]=ae.useState(String(e.value));return ae.useEffect(()=>n(String(e.value)),[e.value]),ae.createElement("input",{className:"cm-input",type:"number",style:{width:110},value:t,min:e.min,max:e.max,step:e.step??1,onChange:o=>n(o.target.value),onBlur:()=>{let o=Number(t);Number.isFinite(o)?e.onCommit(o):n(String(e.value))},onKeyDown:o=>{o.key==="Enter"&&o.currentTarget.blur()}})}function ar(e){return ae.createElement("select",{className:"cm-select",style:e.width?{width:e.width}:{width:190},value:e.value,disabled:e.disabled,onChange:t=>e.onChange(t.target.value)},e.options.map(t=>ae.createElement("option",{key:t.id,value:t.id},t.label)))}function Ce(e){return ae.createElement("div",{className:"cm-empty"},ae.createElement("div",{className:"cm-empty-title"},e.title),e.hint&&ae.createElement("div",{className:"cm-empty-hint"},e.hint),e.action)}function Cs(e){let t=Math.max(0,Math.min(100,Math.round(e.value*100)));return ae.createElement("div",{className:"cm-progress",role:"progressbar","aria-valuenow":t},ae.createElement("i",{style:{width:`${t}%`}}))}function Ms(e){return e.text?ae.createElement("div",{className:"cm-toast"},e.text):null}var j=Ee(require("react"),1);var ye=Ee(require("react"),1),np=/^(#{1,6})\s+(.*)$/,cr=/^[-*+]\s+(.*)$/,lr=/^(\d+)[.)]\s+(.*)$/,op=/^>\s?(.*)$/,rp=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,Is=/^\s*```(\w*)\s*$/;function ip(e){let t=String(e??"").replace(/\r\n?/g,`
`).split(`
`),n=[],o=[],r=()=>{o.length&&(n.push({kind:"p",text:o.join(`
`)}),o=[])};for(let i=0;i<t.length;i++){let s=t[i],a=Is.exec(s);if(a){r();let d=[];for(i++;i<t.length&&!Is.test(t[i]);)d.push(t[i++]);n.push({kind:"code",text:d.join(`
`),lang:a[1]||""});continue}if(!s.trim()){r();continue}if(rp.test(s)){r(),n.push({kind:"hr"});continue}let c=np.exec(s);if(c){r(),n.push({kind:"h",level:c[1].length,text:c[2]});continue}let l=op.exec(s);if(l){r(),n.push({kind:"quote",text:l[1]});continue}if(cr.test(s)){r();let d=[],f=i;for(;f<t.length&&cr.test(t[f]);)d.push(cr.exec(t[f])[1]),f++;i=f-1,n.push({kind:"ul",items:d});continue}if(lr.test(s)){r();let d=[],f=i;for(;f<t.length&&lr.test(t[f]);)d.push(lr.exec(t[f])[2]),f++;i=f-1,n.push({kind:"ol",items:d});continue}o.push(s)}return r(),n}var Ps=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g;function yn(e,t){let n=[],o=0,r;for(Ps.lastIndex=0;(r=Ps.exec(e))!==null;){r.index>o&&n.push(e.slice(o,r.index));let i=r[0],s=`${t}:${r.index}`;if(i.startsWith("`"))n.push(ye.createElement("code",{key:s},i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(ye.createElement("strong",{key:s},i.slice(2,-2)));else if(i.startsWith("*")||i.startsWith("_"))n.push(ye.createElement("em",{key:s},i.slice(1,-1)));else{let a=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(i);a?n.push(ye.createElement("a",{key:s,href:a[2],target:"_blank",rel:"noreferrer noopener"},a[1])):n.push(i)}o=r.index+i.length}return o<e.length&&n.push(e.slice(o)),n}function Ye(e){let t=String(e.text??""),n=ye.useMemo(()=>ip(t),[t]);return t.trim()?ye.createElement("div",{className:`cm-md${e.compact?" cm-md-compact":""}${e.className?` ${e.className}`:""}`},n.map((o,r)=>{let i=`b${r}`;if(o.kind==="h"){let s=`h${Math.min(6,Math.max(3,o.level+1))}`;return ye.createElement(s,{key:i},yn(o.text,i))}return o.kind==="hr"?ye.createElement("hr",{key:i}):o.kind==="code"?ye.createElement("pre",{key:i,className:"cm-md-code"},ye.createElement("code",null,o.text)):o.kind==="quote"?ye.createElement("blockquote",{key:i},yn(o.text,i)):o.kind==="ul"?ye.createElement("ul",{key:i},o.items.map((s,a)=>ye.createElement("li",{key:`${i}:${a}`},yn(s,`${i}:${a}`)))):o.kind==="ol"?ye.createElement("ol",{key:i},o.items.map((s,a)=>ye.createElement("li",{key:`${i}:${a}`},yn(s,`${i}:${a}`)))):ye.createElement("p",{key:i},yn(o.text,i))})):null}var R=Ee(require("react"),1);var re=Ee(require("react"),1);var A=require("react/jsx-runtime"),z=require("react");function pe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,o;n<e.length;n++)(o=pe(e[n]))!==""&&(t+=(t&&" ")+o);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var sp={value:()=>{}};function Ct(){for(var e=0,t=arguments.length,n={},o;e<t;++e){if(!(o=arguments[e]+"")||o in n||/[\s.]/.test(o))throw new Error("illegal type: "+o);n[o]=[]}return new Xn(n)}function Xn(e){this._=e}function ap(e,t){return e.trim().split(/^|\s+/).map(function(n){var o="",r=n.indexOf(".");if(r>=0&&(o=n.slice(r+1),n=n.slice(0,r)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:o}})}Xn.prototype=Ct.prototype={constructor:Xn,on:function(e,t){var n=this._,o=ap(e+"",n),r,i=-1,s=o.length;if(arguments.length<2){for(;++i<s;)if((r=(e=o[i]).type)&&(r=cp(n[r],e.name)))return r;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(r=(e=o[i]).type)n[r]=Os(n[r],e.name,t);else if(t==null)for(r in n)n[r]=Os(n[r],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Xn(e)},call:function(e,t){if((r=arguments.length-2)>0)for(var n=new Array(r),o=0,r,i;o<r;++o)n[o]=arguments[o+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],o=0,r=i.length;o<r;++o)i[o].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var o=this._[e],r=0,i=o.length;r<i;++r)o[r].value.apply(t,n)}};function cp(e,t){for(var n=0,o=e.length,r;n<o;++n)if((r=e[n]).name===t)return r.value}function Os(e,t,n){for(var o=0,r=e.length;o<r;++o)if(e[o].name===t){e[o]=sp,e=e.slice(0,o).concat(e.slice(o+1));break}return n!=null&&e.push({name:t,value:n}),e}var dr="http://www.w3.org/1999/xhtml",Rs={svg:"http://www.w3.org/2000/svg",xhtml:dr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function bn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Rs.hasOwnProperty(t)?{space:Rs[t],local:e}:e}function lp(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===dr&&t.documentElement.namespaceURI===dr?t.createElement(e):t.createElementNS(n,e)}}function dp(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function As(e){var t=bn(e);return(t.local?dp:lp)(t)}function up(){}function Kn(e){return e==null?up:function(){return this.querySelector(e)}}function fp(e){typeof e!="function"&&(e=Kn(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=new Array(s),c,l,d=0;d<s;++d)(c=i[d])&&(l=e.call(c,c.__data__,d,i))&&("__data__"in c&&(l.__data__=c.__data__),a[d]=l);return new Me(o,this._parents)}function hp(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function pp(){return[]}function fr(e){return e==null?pp:function(){return this.querySelectorAll(e)}}function mp(e){return function(){return hp(e.apply(this,arguments))}}function gp(e){typeof e=="function"?e=mp(e):e=fr(e);for(var t=this._groups,n=t.length,o=[],r=[],i=0;i<n;++i)for(var s=t[i],a=s.length,c,l=0;l<a;++l)(c=s[l])&&(o.push(e.call(c,c.__data__,l,s)),r.push(c));return new Me(o,r)}function hr(e){return function(){return this.matches(e)}}function zs(e){return function(t){return t.matches(e)}}var yp=Array.prototype.find;function bp(e){return function(){return yp.call(this.children,e)}}function xp(){return this.firstElementChild}function wp(e){return this.select(e==null?xp:bp(typeof e=="function"?e:zs(e)))}var vp=Array.prototype.filter;function kp(){return Array.from(this.children)}function _p(e){return function(){return vp.call(this.children,e)}}function Ep(e){return this.selectAll(e==null?kp:_p(typeof e=="function"?e:zs(e)))}function Np(e){typeof e!="function"&&(e=hr(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],c,l=0;l<s;++l)(c=i[l])&&e.call(c,c.__data__,l,i)&&a.push(c);return new Me(o,this._parents)}function Ds(e){return new Array(e.length)}function Sp(){return new Me(this._enter||this._groups.map(Ds),this._parents)}function Zn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Zn.prototype={constructor:Zn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Cp(e){return function(){return e}}function Mp(e,t,n,o,r,i){for(var s=0,a,c=t.length,l=i.length;s<l;++s)(a=t[s])?(a.__data__=i[s],o[s]=a):n[s]=new Zn(e,i[s]);for(;s<c;++s)(a=t[s])&&(r[s]=a)}function Ip(e,t,n,o,r,i,s){var a,c,l=new Map,d=t.length,f=i.length,u=new Array(d),h;for(a=0;a<d;++a)(c=t[a])&&(u[a]=h=s.call(c,c.__data__,a,t)+"",l.has(h)?r[a]=c:l.set(h,c));for(a=0;a<f;++a)h=s.call(e,i[a],a,i)+"",(c=l.get(h))?(o[a]=c,c.__data__=i[a],l.delete(h)):n[a]=new Zn(e,i[a]);for(a=0;a<d;++a)(c=t[a])&&l.get(u[a])===c&&(r[a]=c)}function Pp(e){return e.__data__}function Op(e,t){if(!arguments.length)return Array.from(this,Pp);var n=t?Ip:Mp,o=this._parents,r=this._groups;typeof e!="function"&&(e=Cp(e));for(var i=r.length,s=new Array(i),a=new Array(i),c=new Array(i),l=0;l<i;++l){var d=o[l],f=r[l],u=f.length,h=Rp(e.call(d,d&&d.__data__,l,o)),p=h.length,y=a[l]=new Array(p),x=s[l]=new Array(p),b=c[l]=new Array(u);n(d,f,y,x,b,h,t);for(var v=0,g=0,m,k;v<p;++v)if(m=y[v]){for(v>=g&&(g=v+1);!(k=x[g])&&++g<p;);m._next=k||null}}return s=new Me(s,o),s._enter=a,s._exit=c,s}function Rp(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Ap(){return new Me(this._exit||this._groups.map(Ds),this._parents)}function zp(e,t,n){var o=this.enter(),r=this,i=this.exit();return typeof e=="function"?(o=e(o),o&&(o=o.selection())):o=o.append(e+""),t!=null&&(r=t(r),r&&(r=r.selection())),n==null?i.remove():n(i),o&&r?o.merge(r).order():r}function Dp(e){for(var t=e.selection?e.selection():e,n=this._groups,o=t._groups,r=n.length,i=o.length,s=Math.min(r,i),a=new Array(r),c=0;c<s;++c)for(var l=n[c],d=o[c],f=l.length,u=a[c]=new Array(f),h,p=0;p<f;++p)(h=l[p]||d[p])&&(u[p]=h);for(;c<r;++c)a[c]=n[c];return new Me(a,this._parents)}function Tp(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var o=e[t],r=o.length-1,i=o[r],s;--r>=0;)(s=o[r])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function Lp(e){e||(e=$p);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,o=n.length,r=new Array(o),i=0;i<o;++i){for(var s=n[i],a=s.length,c=r[i]=new Array(a),l,d=0;d<a;++d)(l=s[d])&&(c[d]=l);c.sort(t)}return new Me(r,this._parents).order()}function $p(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Hp(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Vp(){return Array.from(this)}function Bp(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length;r<i;++r){var s=o[r];if(s)return s}return null}function Fp(){let e=0;for(let t of this)++e;return e}function jp(){return!this.node()}function Wp(e){for(var t=this._groups,n=0,o=t.length;n<o;++n)for(var r=t[n],i=0,s=r.length,a;i<s;++i)(a=r[i])&&e.call(a,a.__data__,i,r);return this}function qp(e){return function(){this.removeAttribute(e)}}function Yp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Gp(e,t){return function(){this.setAttribute(e,t)}}function Xp(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Zp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Kp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Up(e,t){var n=bn(e);if(arguments.length<2){var o=this.node();return n.local?o.getAttributeNS(n.space,n.local):o.getAttribute(n)}return this.each((t==null?n.local?Yp:qp:typeof t=="function"?n.local?Kp:Zp:n.local?Xp:Gp)(n,t))}function Ts(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Qp(e){return function(){this.style.removeProperty(e)}}function Jp(e,t,n){return function(){this.style.setProperty(e,t,n)}}function em(e,t,n){return function(){var o=t.apply(this,arguments);o==null?this.style.removeProperty(e):this.style.setProperty(e,o,n)}}function tm(e,t,n){return arguments.length>1?this.each((t==null?Qp:typeof t=="function"?em:Jp)(e,t,n??"")):Mt(this.node(),e)}function Mt(e,t){return e.style.getPropertyValue(t)||Ts(e).getComputedStyle(e,null).getPropertyValue(t)}function nm(e){return function(){delete this[e]}}function om(e,t){return function(){this[e]=t}}function rm(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function im(e,t){return arguments.length>1?this.each((t==null?nm:typeof t=="function"?rm:om)(e,t)):this.node()[e]}function Ls(e){return e.trim().split(/^|\s+/)}function pr(e){return e.classList||new $s(e)}function $s(e){this._node=e,this._names=Ls(e.getAttribute("class")||"")}$s.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Hs(e,t){for(var n=pr(e),o=-1,r=t.length;++o<r;)n.add(t[o])}function Vs(e,t){for(var n=pr(e),o=-1,r=t.length;++o<r;)n.remove(t[o])}function sm(e){return function(){Hs(this,e)}}function am(e){return function(){Vs(this,e)}}function cm(e,t){return function(){(t.apply(this,arguments)?Hs:Vs)(this,e)}}function lm(e,t){var n=Ls(e+"");if(arguments.length<2){for(var o=pr(this.node()),r=-1,i=n.length;++r<i;)if(!o.contains(n[r]))return!1;return!0}return this.each((typeof t=="function"?cm:t?sm:am)(n,t))}function dm(){this.textContent=""}function um(e){return function(){this.textContent=e}}function fm(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function hm(e){return arguments.length?this.each(e==null?dm:(typeof e=="function"?fm:um)(e)):this.node().textContent}function pm(){this.innerHTML=""}function mm(e){return function(){this.innerHTML=e}}function gm(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function ym(e){return arguments.length?this.each(e==null?pm:(typeof e=="function"?gm:mm)(e)):this.node().innerHTML}function bm(){this.nextSibling&&this.parentNode.appendChild(this)}function xm(){return this.each(bm)}function wm(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function vm(){return this.each(wm)}function km(e){var t=typeof e=="function"?e:As(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function _m(){return null}function Em(e,t){var n=typeof e=="function"?e:As(e),o=t==null?_m:typeof t=="function"?t:Kn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),o.apply(this,arguments)||null)})}function Nm(){var e=this.parentNode;e&&e.removeChild(this)}function Sm(){return this.each(Nm)}function Cm(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Mm(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Im(e){return this.select(e?Mm:Cm)}function Pm(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Om(e){return function(t){e.call(this,t,this.__data__)}}function Rm(e){return e.trim().split(/^|\s+/).map(function(t){var n="",o=t.indexOf(".");return o>=0&&(n=t.slice(o+1),t=t.slice(0,o)),{type:t,name:n}})}function Am(e){return function(){var t=this.__on;if(t){for(var n=0,o=-1,r=t.length,i;n<r;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++o]=i;++o?t.length=o:delete this.__on}}}function zm(e,t,n){return function(){var o=this.__on,r,i=Om(t);if(o){for(var s=0,a=o.length;s<a;++s)if((r=o[s]).type===e.type&&r.name===e.name){this.removeEventListener(r.type,r.listener,r.options),this.addEventListener(r.type,r.listener=i,r.options=n),r.value=t;return}}this.addEventListener(e.type,i,n),r={type:e.type,name:e.name,value:t,listener:i,options:n},o?o.push(r):this.__on=[r]}}function Dm(e,t,n){var o=Rm(e+""),r,i=o.length,s;if(arguments.length<2){var a=this.node().__on;if(a){for(var c=0,l=a.length,d;c<l;++c)for(r=0,d=a[c];r<i;++r)if((s=o[r]).type===d.type&&s.name===d.name)return d.value}return}for(a=t?zm:Am,r=0;r<i;++r)this.each(a(o[r],t,n));return this}function Bs(e,t,n){var o=Ts(e),r=o.CustomEvent;typeof r=="function"?r=new r(t,n):(r=o.document.createEvent("Event"),n?(r.initEvent(t,n.bubbles,n.cancelable),r.detail=n.detail):r.initEvent(t,!1,!1)),e.dispatchEvent(r)}function Tm(e,t){return function(){return Bs(this,e,t)}}function Lm(e,t){return function(){return Bs(this,e,t.apply(this,arguments))}}function $m(e,t){return this.each((typeof t=="function"?Lm:Tm)(e,t))}function*Hm(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var o=e[t],r=0,i=o.length,s;r<i;++r)(s=o[r])&&(yield s)}var Fs=[null];function Me(e,t){this._groups=e,this._parents=t}function It(){return new Me([[document.documentElement]],Fs)}function Vm(){return this}Me.prototype=It.prototype={constructor:Me,select:fp,selectAll:gp,selectChild:wp,selectChildren:Ep,filter:Np,data:Op,enter:Sp,exit:Ap,join:zp,merge:Dp,selection:Vm,order:Tp,sort:Lp,call:Hp,nodes:Vp,node:Bp,size:Fp,empty:jp,each:Wp,attr:Up,style:tm,property:im,classed:lm,text:hm,html:ym,raise:xm,lower:vm,append:km,insert:Em,remove:Sm,clone:Im,datum:Pm,on:Dm,dispatch:$m,[Symbol.iterator]:Hm};function we(e){return typeof e=="string"?new Me([[document.querySelector(e)]],[document.documentElement]):new Me([[e]],Fs)}var Bm=0;function Fm(){return new ur}function ur(){this._="@"+(++Bm).toString(36)}ur.prototype=Fm.prototype={constructor:ur,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function jm(e){let t;for(;t=e.sourceEvent;)e=t;return e}function ke(e,t){if(e=jm(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var o=n.createSVGPoint();return o.x=e.clientX,o.y=e.clientY,o=o.matrixTransform(t.getScreenCTM().inverse()),[o.x,o.y]}if(t.getBoundingClientRect){var r=t.getBoundingClientRect();return[e.clientX-r.left-t.clientLeft,e.clientY-r.top-t.clientTop]}}return[e.pageX,e.pageY]}var Wm={passive:!1},xn={capture:!0,passive:!1};function mr(e){e.stopImmediatePropagation()}function Wt(e){e.preventDefault(),e.stopImmediatePropagation()}function yr(e){var t=e.document.documentElement,n=we(e).on("dragstart.drag",Wt,xn);"onselectstart"in t?n.on("selectstart.drag",Wt,xn):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function br(e,t){var n=e.document.documentElement,o=we(e).on("dragstart.drag",null);t&&(o.on("click.drag",Wt,xn),setTimeout(function(){o.on("click.drag",null)},0)),"onselectstart"in n?o.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Un=e=>()=>e;function gr(e,{sourceEvent:t,subject:n,target:o,identifier:r,active:i,x:s,y:a,dx:c,dy:l,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:o,enumerable:!0,configurable:!0},identifier:{value:r,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:s,enumerable:!0,configurable:!0},y:{value:a,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:l,enumerable:!0,configurable:!0},_:{value:d}})}gr.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function qm(e){return!e.ctrlKey&&!e.button}function Ym(){return this.parentNode}function Gm(e,t){return t??{x:e.x,y:e.y}}function Xm(){return navigator.maxTouchPoints||"ontouchstart"in this}function xr(){var e=qm,t=Ym,n=Gm,o=Xm,r={},i=Ct("start","drag","end"),s=0,a,c,l,d,f=0;function u(m){m.on("mousedown.drag",h).filter(o).on("touchstart.drag",x).on("touchmove.drag",b,Wm).on("touchend.drag touchcancel.drag",v).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(m,k){if(!(d||!e.call(this,m,k))){var _=g(this,t.call(this,m,k),m,k,"mouse");_&&(we(m.view).on("mousemove.drag",p,xn).on("mouseup.drag",y,xn),yr(m.view),mr(m),l=!1,a=m.clientX,c=m.clientY,_("start",m))}}function p(m){if(Wt(m),!l){var k=m.clientX-a,_=m.clientY-c;l=k*k+_*_>f}r.mouse("drag",m)}function y(m){we(m.view).on("mousemove.drag mouseup.drag",null),br(m.view,l),Wt(m),r.mouse("end",m)}function x(m,k){if(e.call(this,m,k)){var _=m.changedTouches,N=t.call(this,m,k),P=_.length,I,E;for(I=0;I<P;++I)(E=g(this,N,m,k,_[I].identifier,_[I]))&&(mr(m),E("start",m,_[I]))}}function b(m){var k=m.changedTouches,_=k.length,N,P;for(N=0;N<_;++N)(P=r[k[N].identifier])&&(Wt(m),P("drag",m,k[N]))}function v(m){var k=m.changedTouches,_=k.length,N,P;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),N=0;N<_;++N)(P=r[k[N].identifier])&&(mr(m),P("end",m,k[N]))}function g(m,k,_,N,P,I){var E=i.copy(),O=ke(I||_,k),L,$,w;if((w=n.call(m,new gr("beforestart",{sourceEvent:_,target:u,identifier:P,active:s,x:O[0],y:O[1],dx:0,dy:0,dispatch:E}),N))!=null)return L=w.x-O[0]||0,$=w.y-O[1]||0,function S(C,M,D){var T=O,F;switch(C){case"start":r[P]=S,F=s++;break;case"end":delete r[P],--s;case"drag":O=ke(D||M,k),F=s;break}E.call(C,m,new gr(C,{sourceEvent:M,subject:w,target:u,identifier:P,active:F,x:O[0]+L,y:O[1]+$,dx:O[0]-T[0],dy:O[1]-T[1],dispatch:E}),N)}}return u.filter=function(m){return arguments.length?(e=typeof m=="function"?m:Un(!!m),u):e},u.container=function(m){return arguments.length?(t=typeof m=="function"?m:Un(m),u):t},u.subject=function(m){return arguments.length?(n=typeof m=="function"?m:Un(m),u):n},u.touchable=function(m){return arguments.length?(o=typeof m=="function"?m:Un(!!m),u):o},u.on=function(){var m=i.on.apply(i,arguments);return m===i?u:m},u.clickDistance=function(m){return arguments.length?(f=(m=+m)*m,u):Math.sqrt(f)},u}function Xt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function kn(e,t){var n=Object.create(e.prototype);for(var o in t)n[o]=t[o];return n}function ht(){}var At=.7,Gt=1/At,qt="\\s*([+-]?\\d+)\\s*",wn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ge="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Zm=/^#([0-9a-f]{3,8})$/,Km=new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`),Um=new RegExp(`^rgb\\(${Ge},${Ge},${Ge}\\)$`),Qm=new RegExp(`^rgba\\(${qt},${qt},${qt},${wn}\\)$`),Jm=new RegExp(`^rgba\\(${Ge},${Ge},${Ge},${wn}\\)$`),eg=new RegExp(`^hsl\\(${wn},${Ge},${Ge}\\)$`),tg=new RegExp(`^hsla\\(${wn},${Ge},${Ge},${wn}\\)$`),js={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xt(ht,it,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ws,formatHex:Ws,formatHex8:ng,formatHsl:og,formatRgb:qs,toString:qs});function Ws(){return this.rgb().formatHex()}function ng(){return this.rgb().formatHex8()}function og(){return ea(this).formatHsl()}function qs(){return this.rgb().formatRgb()}function it(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Zm.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Ys(t):n===3?new be(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Qn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Qn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Km.exec(e))?new be(t[1],t[2],t[3],1):(t=Um.exec(e))?new be(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Qm.exec(e))?Qn(t[1],t[2],t[3],t[4]):(t=Jm.exec(e))?Qn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=eg.exec(e))?Zs(t[1],t[2]/100,t[3]/100,1):(t=tg.exec(e))?Zs(t[1],t[2]/100,t[3]/100,t[4]):js.hasOwnProperty(e)?Ys(js[e]):e==="transparent"?new be(NaN,NaN,NaN,0):null}function Ys(e){return new be(e>>16&255,e>>8&255,e&255,1)}function Qn(e,t,n,o){return o<=0&&(e=t=n=NaN),new be(e,t,n,o)}function Nr(e){return e instanceof ht||(e=it(e)),e?(e=e.rgb(),new be(e.r,e.g,e.b,e.opacity)):new be}function _n(e,t,n,o){return arguments.length===1?Nr(e):new be(e,t,n,o??1)}function be(e,t,n,o){this.r=+e,this.g=+t,this.b=+n,this.opacity=+o}Xt(be,_n,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new be(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new be(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new be(Ot(this.r),Ot(this.g),Ot(this.b),eo(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Gs,formatHex:Gs,formatHex8:rg,formatRgb:Xs,toString:Xs}));function Gs(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}`}function rg(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}${Pt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Xs(){let e=eo(this.opacity);return`${e===1?"rgb(":"rgba("}${Ot(this.r)}, ${Ot(this.g)}, ${Ot(this.b)}${e===1?")":`, ${e})`}`}function eo(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Ot(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Pt(e){return e=Ot(e),(e<16?"0":"")+e.toString(16)}function Zs(e,t,n,o){return o<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ve(e,t,n,o)}function ea(e){if(e instanceof Ve)return new Ve(e.h,e.s,e.l,e.opacity);if(e instanceof ht||(e=it(e)),!e)return new Ve;if(e instanceof Ve)return e;e=e.rgb();var t=e.r/255,n=e.g/255,o=e.b/255,r=Math.min(t,n,o),i=Math.max(t,n,o),s=NaN,a=i-r,c=(i+r)/2;return a?(t===i?s=(n-o)/a+(n<o)*6:n===i?s=(o-t)/a+2:s=(t-n)/a+4,a/=c<.5?i+r:2-i-r,s*=60):a=c>0&&c<1?0:s,new Ve(s,a,c,e.opacity)}function no(e,t,n,o){return arguments.length===1?ea(e):new Ve(e,t,n,o??1)}function Ve(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Xt(Ve,no,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new Ve(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,o=n+(n<.5?n:1-n)*t,r=2*n-o;return new be(wr(e>=240?e-240:e+120,r,o),wr(e,r,o),wr(e<120?e+240:e-120,r,o),this.opacity)},clamp(){return new Ve(Ks(this.h),Jn(this.s),Jn(this.l),eo(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=eo(this.opacity);return`${e===1?"hsl(":"hsla("}${Ks(this.h)}, ${Jn(this.s)*100}%, ${Jn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ks(e){return e=(e||0)%360,e<0?e+360:e}function Jn(e){return Math.max(0,Math.min(1,e||0))}function wr(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ta=Math.PI/180,na=180/Math.PI,to=18,oa=.96422,ra=1,ia=.82521,sa=4/29,Yt=6/29,aa=3*Yt*Yt,ig=Yt*Yt*Yt;function ca(e){if(e instanceof Xe)return new Xe(e.l,e.a,e.b,e.opacity);if(e instanceof rt)return da(e);e instanceof be||(e=Nr(e));var t=Er(e.r),n=Er(e.g),o=Er(e.b),r=vr((.2225045*t+.7168786*n+.0606169*o)/ra),i,s;return t===n&&n===o?i=s=r:(i=vr((.4360747*t+.3850649*n+.1430804*o)/oa),s=vr((.0139322*t+.0971045*n+.7141733*o)/ia)),new Xe(116*r-16,500*(i-r),200*(r-s),e.opacity)}function la(e,t,n,o){return arguments.length===1?ca(e):new Xe(e,t,n,o??1)}function Xe(e,t,n,o){this.l=+e,this.a=+t,this.b=+n,this.opacity=+o}Xt(Xe,la,kn(ht,{brighter(e){return new Xe(this.l+to*(e??1),this.a,this.b,this.opacity)},darker(e){return new Xe(this.l-to*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=oa*kr(t),e=ra*kr(e),n=ia*kr(n),new be(_r(3.1338561*t-1.6168667*e-.4906146*n),_r(-.9787684*t+1.9161415*e+.033454*n),_r(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function vr(e){return e>ig?Math.pow(e,1/3):e/aa+sa}function kr(e){return e>Yt?e*e*e:aa*(e-sa)}function _r(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Er(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function sg(e){if(e instanceof rt)return new rt(e.h,e.c,e.l,e.opacity);if(e instanceof Xe||(e=ca(e)),e.a===0&&e.b===0)return new rt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*na;return new rt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function oo(e,t,n,o){return arguments.length===1?sg(e):new rt(e,t,n,o??1)}function rt(e,t,n,o){this.h=+e,this.c=+t,this.l=+n,this.opacity=+o}function da(e){if(isNaN(e.h))return new Xe(e.l,0,0,e.opacity);var t=e.h*ta;return new Xe(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Xt(rt,oo,kn(ht,{brighter(e){return new rt(this.h,this.c,this.l+to*(e??1),this.opacity)},darker(e){return new rt(this.h,this.c,this.l-to*(e??1),this.opacity)},rgb(){return da(this).rgb()}}));var ua=-.14861,Sr=1.78277,Cr=-.29227,ro=-.90649,vn=1.97294,Us=vn*ro,Qs=vn*Sr,Js=Sr*Cr-ro*ua;function ag(e){if(e instanceof Rt)return new Rt(e.h,e.s,e.l,e.opacity);e instanceof be||(e=Nr(e));var t=e.r/255,n=e.g/255,o=e.b/255,r=(Js*o+Us*t-Qs*n)/(Js+Us-Qs),i=o-r,s=(vn*(n-r)-Cr*i)/ro,a=Math.sqrt(s*s+i*i)/(vn*r*(1-r)),c=a?Math.atan2(s,i)*na-120:NaN;return new Rt(c<0?c+360:c,a,r,e.opacity)}function io(e,t,n,o){return arguments.length===1?ag(e):new Rt(e,t,n,o??1)}function Rt(e,t,n,o){this.h=+e,this.s=+t,this.l=+n,this.opacity=+o}Xt(Rt,io,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Rt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?At:Math.pow(At,e),new Rt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ta,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),o=Math.cos(e),r=Math.sin(e);return new be(255*(t+n*(ua*o+Sr*r)),255*(t+n*(Cr*o+ro*r)),255*(t+n*(vn*o)),this.opacity)}}));function pa(e,t,n,o,r){var i=e*e,s=i*e;return((1-3*e+3*i-s)*t+(4-6*i+3*s)*n+(1+3*e+3*i-3*s)*o+s*r)/6}function cg(e){var t=e.length-1;return function(n){var o=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),r=e[o],i=e[o+1],s=o>0?e[o-1]:2*r-i,a=o<t-1?e[o+2]:2*i-r;return pa((n-o/t)*t,s,r,i,a)}}function lg(e){var t=e.length;return function(n){var o=Math.floor(((n%=1)<0?++n:n)*t),r=e[(o+t-1)%t],i=e[o%t],s=e[(o+1)%t],a=e[(o+2)%t];return pa((n-o/t)*t,r,i,s,a)}}var ao=e=>()=>e;function ma(e,t){return function(n){return e+n*t}}function dg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(o){return Math.pow(e+o*t,n)}}function Or(e,t){var n=t-e;return n?ma(e,n>180||n<-180?n-360*Math.round(n/360):n):ao(isNaN(e)?t:e)}function ug(e){return(e=+e)==1?_e:function(t,n){return n-t?dg(t,n,e):ao(isNaN(t)?n:t)}}function _e(e,t){var n=t-e;return n?ma(e,n):ao(isNaN(e)?t:e)}var En=(function e(t){var n=ug(t);function o(r,i){var s=n((r=_n(r)).r,(i=_n(i)).r),a=n(r.g,i.g),c=n(r.b,i.b),l=_e(r.opacity,i.opacity);return function(d){return r.r=s(d),r.g=a(d),r.b=c(d),r.opacity=l(d),r+""}}return o.gamma=e,o})(1);function ga(e){return function(t){var n=t.length,o=new Array(n),r=new Array(n),i=new Array(n),s,a;for(s=0;s<n;++s)a=_n(t[s]),o[s]=a.r||0,r[s]=a.g||0,i[s]=a.b||0;return o=e(o),r=e(r),i=e(i),a.opacity=1,function(c){return a.r=o(c),a.g=r(c),a.b=i(c),a+""}}}var p_=ga(cg),m_=ga(lg);function fg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,o=t.slice(),r;return function(i){for(r=0;r<n;++r)o[r]=e[r]*(1-i)+t[r]*i;return o}}function hg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function pg(e,t){var n=t?t.length:0,o=e?Math.min(n,e.length):0,r=new Array(o),i=new Array(n),s;for(s=0;s<o;++s)r[s]=Zt(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(a){for(s=0;s<o;++s)i[s]=r[s](a);return i}}function mg(e,t){var n=new Date;return e=+e,t=+t,function(o){return n.setTime(e*(1-o)+t*o),n}}function Be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function gg(e,t){var n={},o={},r;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(r in t)r in e?n[r]=Zt(e[r],t[r]):o[r]=t[r];return function(i){for(r in n)o[r]=n[r](i);return o}}var Ir=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Mr=new RegExp(Ir.source,"g");function yg(e){return function(){return e}}function bg(e){return function(t){return e(t)+""}}function Rr(e,t){var n=Ir.lastIndex=Mr.lastIndex=0,o,r,i,s=-1,a=[],c=[];for(e=e+"",t=t+"";(o=Ir.exec(e))&&(r=Mr.exec(t));)(i=r.index)>n&&(i=t.slice(n,i),a[s]?a[s]+=i:a[++s]=i),(o=o[0])===(r=r[0])?a[s]?a[s]+=r:a[++s]=r:(a[++s]=null,c.push({i:s,x:Be(o,r)})),n=Mr.lastIndex;return n<t.length&&(i=t.slice(n),a[s]?a[s]+=i:a[++s]=i),a.length<2?c[0]?bg(c[0].x):yg(t):(t=c.length,function(l){for(var d=0,f;d<t;++d)a[(f=c[d]).i]=f.x(l);return a.join("")})}function Zt(e,t){var n=typeof t,o;return t==null||n==="boolean"?ao(t):(n==="number"?Be:n==="string"?(o=it(t))?(t=o,En):Rr:t instanceof it?En:t instanceof Date?mg:hg(t)?fg:Array.isArray(t)?pg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?gg:Be)(e,t)}var fa=180/Math.PI,Pr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ya(e,t,n,o,r,i){var s,a,c;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(c=e*n+t*o)&&(n-=e*c,o-=t*c),(a=Math.sqrt(n*n+o*o))&&(n/=a,o/=a,c/=a),e*o<t*n&&(e=-e,t=-t,c=-c,s=-s),{translateX:r,translateY:i,rotate:Math.atan2(t,e)*fa,skewX:Math.atan(c)*fa,scaleX:s,scaleY:a}}var so;function xg(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Pr:ya(t.a,t.b,t.c,t.d,t.e,t.f)}function wg(e){return e==null||(so||(so=document.createElementNS("http://www.w3.org/2000/svg","g")),so.setAttribute("transform",e),!(e=so.transform.baseVal.consolidate()))?Pr:(e=e.matrix,ya(e.a,e.b,e.c,e.d,e.e,e.f))}function ba(e,t,n,o){function r(l){return l.length?l.pop()+" ":""}function i(l,d,f,u,h,p){if(l!==f||d!==u){var y=h.push("translate(",null,t,null,n);p.push({i:y-4,x:Be(l,f)},{i:y-2,x:Be(d,u)})}else(f||u)&&h.push("translate("+f+t+u+n)}function s(l,d,f,u){l!==d?(l-d>180?d+=360:d-l>180&&(l+=360),u.push({i:f.push(r(f)+"rotate(",null,o)-2,x:Be(l,d)})):d&&f.push(r(f)+"rotate("+d+o)}function a(l,d,f,u){l!==d?u.push({i:f.push(r(f)+"skewX(",null,o)-2,x:Be(l,d)}):d&&f.push(r(f)+"skewX("+d+o)}function c(l,d,f,u,h,p){if(l!==f||d!==u){var y=h.push(r(h)+"scale(",null,",",null,")");p.push({i:y-4,x:Be(l,f)},{i:y-2,x:Be(d,u)})}else(f!==1||u!==1)&&h.push(r(h)+"scale("+f+","+u+")")}return function(l,d){var f=[],u=[];return l=e(l),d=e(d),i(l.translateX,l.translateY,d.translateX,d.translateY,f,u),s(l.rotate,d.rotate,f,u),a(l.skewX,d.skewX,f,u),c(l.scaleX,l.scaleY,d.scaleX,d.scaleY,f,u),l=d=null,function(h){for(var p=-1,y=u.length,x;++p<y;)f[(x=u[p]).i]=x.x(h);return f.join("")}}}var xa=ba(xg,"px, ","px)","deg)"),wa=ba(wg,", ",")",")"),vg=1e-12;function ha(e){return((e=Math.exp(e))+1/e)/2}function kg(e){return((e=Math.exp(e))-1/e)/2}function _g(e){return((e=Math.exp(2*e))-1)/(e+1)}var Kt=(function e(t,n,o){function r(i,s){var a=i[0],c=i[1],l=i[2],d=s[0],f=s[1],u=s[2],h=d-a,p=f-c,y=h*h+p*p,x,b;if(y<vg)b=Math.log(u/l)/t,x=function(N){return[a+N*h,c+N*p,l*Math.exp(t*N*b)]};else{var v=Math.sqrt(y),g=(u*u-l*l+o*y)/(2*l*n*v),m=(u*u-l*l-o*y)/(2*u*n*v),k=Math.log(Math.sqrt(g*g+1)-g),_=Math.log(Math.sqrt(m*m+1)-m);b=(_-k)/t,x=function(N){var P=N*b,I=ha(k),E=l/(n*v)*(I*_g(t*P+k)-kg(k));return[a+E*h,c+E*p,l*I/ha(t*P+k)]}}return x.duration=Math.abs(b)*1e3*t/Math.SQRT2,x}return r.rho=function(i){var s=Math.max(.001,+i),a=s*s,c=a*a;return e(s,a,c)},r})(Math.SQRT2,2,4);function va(e){return function(t,n){var o=e((t=no(t)).h,(n=no(n)).h),r=_e(t.s,n.s),i=_e(t.l,n.l),s=_e(t.opacity,n.opacity);return function(a){return t.h=o(a),t.s=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var g_=va(Or),y_=va(_e);function ka(e){return function(t,n){var o=e((t=oo(t)).h,(n=oo(n)).h),r=_e(t.c,n.c),i=_e(t.l,n.l),s=_e(t.opacity,n.opacity);return function(a){return t.h=o(a),t.c=r(a),t.l=i(a),t.opacity=s(a),t+""}}}var b_=ka(Or),x_=ka(_e);function _a(e){return(function t(n){n=+n;function o(r,i){var s=e((r=io(r)).h,(i=io(i)).h),a=_e(r.s,i.s),c=_e(r.l,i.l),l=_e(r.opacity,i.opacity);return function(d){return r.h=s(d),r.s=a(d),r.l=c(Math.pow(d,n)),r.opacity=l(d),r+""}}return o.gamma=t,o})(1)}var w_=_a(Or),v_=_a(_e);var Ut=0,Sn=0,Nn=0,Na=1e3,co,Cn,lo=0,zt=0,fo=0,Mn=typeof performance=="object"&&performance.now?performance:Date,Sa=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ho(){return zt||(Sa(Eg),zt=Mn.now()+fo)}function Eg(){zt=0}function uo(){this._call=this._time=this._next=null}uo.prototype=zr.prototype={constructor:uo,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?ho():+n)+(t==null?0:+t),!this._next&&Cn!==this&&(Cn?Cn._next=this:co=this,Cn=this),this._call=e,this._time=n,Ar()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ar())}};function zr(e,t,n){var o=new uo;return o.restart(e,t,n),o}function Ng(){ho(),++Ut;for(var e=co,t;e;)(t=zt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Ut}function Ea(){zt=(lo=Mn.now())+fo,Ut=Sn=0;try{Ng()}finally{Ut=0,Cg(),zt=0}}function Sg(){var e=Mn.now(),t=e-lo;t>Na&&(fo-=t,lo=e)}function Cg(){for(var e,t=co,n,o=1/0;t;)t._call?(o>t._time&&(o=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:co=n);Cn=e,Ar(o)}function Ar(e){if(!Ut){Sn&&(Sn=clearTimeout(Sn));var t=e-zt;t>24?(e<1/0&&(Sn=setTimeout(Ea,Math.ceil(e-Mn.now()-fo)+1)),Nn&&(Nn=clearInterval(Nn))):(Nn||(lo=Mn.now(),Nn=setInterval(Sg,Na)),Ut=1,Sa(Ea))}}function Dr(e,t,n){var o=new uo;return t=t==null?0:+t,o.restart(r=>{o.stop(),e(r+t)},t,n),o}function Ma(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Tr=3,E_=(function e(t){t=+t;function n(o){return Math.pow(o,t)}return n.exponent=e,n})(Tr),N_=(function e(t){t=+t;function n(o){return 1-Math.pow(1-o,t)}return n.exponent=e,n})(Tr),S_=(function e(t){t=+t;function n(o){return((o*=2)<=1?Math.pow(o,t):2-Math.pow(2-o,t))/2}return n.exponent=e,n})(Tr),Mg=Math.PI,C_=Mg/2;function po(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ca=4/11,M_=6/11,I_=8/11,P_=3/4,O_=9/11,R_=10/11,A_=15/16,z_=21/22,D_=63/64,T_=1/Ca/Ca;var Lr=1.70158,L_=(function e(t){t=+t;function n(o){return(o=+o)*o*(t*(o-1)+o)}return n.overshoot=e,n})(Lr),$_=(function e(t){t=+t;function n(o){return--o*o*((o+1)*t+o)+1}return n.overshoot=e,n})(Lr),H_=(function e(t){t=+t;function n(o){return((o*=2)<1?o*o*((t+1)*o-t):(o-=2)*o*((t+1)*o+t)+2)/2}return n.overshoot=e,n})(Lr),Qt=2*Math.PI,$r=1,Hr=.3,V_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function r(i){return t*po(- --i)*Math.sin((o-i)/n)}return r.amplitude=function(i){return e(i,n*Qt)},r.period=function(i){return e(t,i)},r})($r,Hr),B_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function r(i){return 1-t*po(i=+i)*Math.sin((i+o)/n)}return r.amplitude=function(i){return e(i,n*Qt)},r.period=function(i){return e(t,i)},r})($r,Hr),F_=(function e(t,n){var o=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function r(i){return((i=i*2-1)<0?t*po(-i)*Math.sin((o-i)/n):2-t*po(i)*Math.sin((o+i)/n))/2}return r.amplitude=function(i){return e(i,n*Qt)},r.period=function(i){return e(t,i)},r})($r,Hr);var Ig=Ct("start","end","cancel","interrupt"),Pg=[],Oa=0,Ia=1,Vr=2,mo=3,Pa=4,Br=5,go=6;function yo(e,t,n,o,r,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Og(e,n,{name:t,index:o,group:r,on:Ig,tween:Pg,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Oa})}function Fr(e,t){var n=Fe(e,t);if(n.state>Oa)throw new Error("too late; already scheduled");return n}function Ze(e,t){var n=Fe(e,t);if(n.state>mo)throw new Error("too late; already running");return n}function Fe(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Og(e,t,n){var o=e.__transition,r;o[t]=n,n.timer=zr(i,0,n.time);function i(l){n.state=Ia,n.timer.restart(s,n.delay,n.time),n.delay<=l&&s(l-n.delay)}function s(l){var d,f,u,h;if(n.state!==Ia)return c();for(d in o)if(h=o[d],h.name===n.name){if(h.state===mo)return Dr(s);h.state===Pa?(h.state=go,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete o[d]):+d<t&&(h.state=go,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete o[d])}if(Dr(function(){n.state===mo&&(n.state=Pa,n.timer.restart(a,n.delay,n.time),a(l))}),n.state=Vr,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Vr){for(n.state=mo,r=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(h=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(r[++f]=h);r.length=f+1}}function a(l){for(var d=l<n.duration?n.ease.call(null,l/n.duration):(n.timer.restart(c),n.state=Br,1),f=-1,u=r.length;++f<u;)r[f].call(e,d);n.state===Br&&(n.on.call("end",e,e.__data__,n.index,n.group),c())}function c(){n.state=go,n.timer.stop(),delete o[t];for(var l in o)return;delete e.__transition}}function In(e,t){var n=e.__transition,o,r,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((o=n[s]).name!==t){i=!1;continue}r=o.state>Vr&&o.state<Br,o.state=go,o.timer.stop(),o.on.call(r?"interrupt":"cancel",e,e.__data__,o.index,o.group),delete n[s]}i&&delete e.__transition}}function Rg(e){return this.each(function(){In(this,e)})}function Ag(e,t){var n,o;return function(){var r=Ze(this,e),i=r.tween;if(i!==n){o=n=i;for(var s=0,a=o.length;s<a;++s)if(o[s].name===t){o=o.slice(),o.splice(s,1);break}}r.tween=o}}function zg(e,t,n){var o,r;if(typeof n!="function")throw new Error;return function(){var i=Ze(this,e),s=i.tween;if(s!==o){r=(o=s).slice();for(var a={name:t,value:n},c=0,l=r.length;c<l;++c)if(r[c].name===t){r[c]=a;break}c===l&&r.push(a)}i.tween=r}}function Dg(e,t){var n=this._id;if(e+="",arguments.length<2){for(var o=Fe(this.node(),n).tween,r=0,i=o.length,s;r<i;++r)if((s=o[r]).name===e)return s.value;return null}return this.each((t==null?Ag:zg)(n,e,t))}function jr(e,t,n){var o=e._id;return e.each(function(){var r=Ze(this,o);(r.value||(r.value={}))[t]=n.apply(this,arguments)}),function(r){return Fe(r,o).value[t]}}function Ra(e,t){var n;return(typeof t=="number"?Be:t instanceof it?En:(n=it(t))?(t=n,En):Rr)(e,t)}function Tg(e){return function(){this.removeAttribute(e)}}function Lg(e){return function(){this.removeAttributeNS(e.space,e.local)}}function $g(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttribute(e);return s===r?null:s===o?i:i=t(o=s,n)}}function Hg(e,t,n){var o,r=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===r?null:s===o?i:i=t(o=s,n)}}function Vg(e,t,n){var o,r,i;return function(){var s,a=n(this),c;return a==null?void this.removeAttribute(e):(s=this.getAttribute(e),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=t(o=s,a)))}}function Bg(e,t,n){var o,r,i;return function(){var s,a=n(this),c;return a==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),c=a+"",s===c?null:s===o&&c===r?i:(r=c,i=t(o=s,a)))}}function Fg(e,t){var n=bn(e),o=n==="transform"?wa:Ra;return this.attrTween(e,typeof t=="function"?(n.local?Bg:Vg)(n,o,jr(this,"attr."+e,t)):t==null?(n.local?Lg:Tg)(n):(n.local?Hg:$g)(n,o,t))}function jg(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Wg(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function qg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&Wg(e,i)),n}return r._value=t,r}function Yg(e,t){var n,o;function r(){var i=t.apply(this,arguments);return i!==o&&(n=(o=i)&&jg(e,i)),n}return r._value=t,r}function Gg(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var o=bn(e);return this.tween(n,(o.local?qg:Yg)(o,t))}function Xg(e,t){return function(){Fr(this,e).delay=+t.apply(this,arguments)}}function Zg(e,t){return t=+t,function(){Fr(this,e).delay=t}}function Kg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Xg:Zg)(t,e)):Fe(this.node(),t).delay}function Ug(e,t){return function(){Ze(this,e).duration=+t.apply(this,arguments)}}function Qg(e,t){return t=+t,function(){Ze(this,e).duration=t}}function Jg(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ug:Qg)(t,e)):Fe(this.node(),t).duration}function ey(e,t){if(typeof t!="function")throw new Error;return function(){Ze(this,e).ease=t}}function ty(e){var t=this._id;return arguments.length?this.each(ey(t,e)):Fe(this.node(),t).ease}function ny(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ze(this,e).ease=n}}function oy(e){if(typeof e!="function")throw new Error;return this.each(ny(this._id,e))}function ry(e){typeof e!="function"&&(e=hr(e));for(var t=this._groups,n=t.length,o=new Array(n),r=0;r<n;++r)for(var i=t[r],s=i.length,a=o[r]=[],c,l=0;l<s;++l)(c=i[l])&&e.call(c,c.__data__,l,i)&&a.push(c);return new at(o,this._parents,this._name,this._id)}function iy(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,o=t.length,r=n.length,i=Math.min(o,r),s=new Array(o),a=0;a<i;++a)for(var c=t[a],l=n[a],d=c.length,f=s[a]=new Array(d),u,h=0;h<d;++h)(u=c[h]||l[h])&&(f[h]=u);for(;a<o;++a)s[a]=t[a];return new at(s,this._parents,this._name,this._id)}function sy(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function ay(e,t,n){var o,r,i=sy(t)?Fr:Ze;return function(){var s=i(this,e),a=s.on;a!==o&&(r=(o=a).copy()).on(t,n),s.on=r}}function cy(e,t){var n=this._id;return arguments.length<2?Fe(this.node(),n).on.on(e):this.each(ay(n,e,t))}function ly(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function dy(){return this.on("end.remove",ly(this._id))}function uy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Kn(e));for(var o=this._groups,r=o.length,i=new Array(r),s=0;s<r;++s)for(var a=o[s],c=a.length,l=i[s]=new Array(c),d,f,u=0;u<c;++u)(d=a[u])&&(f=e.call(d,d.__data__,u,a))&&("__data__"in d&&(f.__data__=d.__data__),l[u]=f,yo(l[u],t,n,u,l,Fe(d,n)));return new at(i,this._parents,t,n)}function fy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=fr(e));for(var o=this._groups,r=o.length,i=[],s=[],a=0;a<r;++a)for(var c=o[a],l=c.length,d,f=0;f<l;++f)if(d=c[f]){for(var u=e.call(d,d.__data__,f,c),h,p=Fe(d,n),y=0,x=u.length;y<x;++y)(h=u[y])&&yo(h,t,n,y,u,p);i.push(u),s.push(d)}return new at(i,s,t,n)}var hy=It.prototype.constructor;function py(){return new hy(this._groups,this._parents)}function my(e,t){var n,o,r;return function(){var i=Mt(this,e),s=(this.style.removeProperty(e),Mt(this,e));return i===s?null:i===n&&s===o?r:r=t(n=i,o=s)}}function Aa(e){return function(){this.style.removeProperty(e)}}function gy(e,t,n){var o,r=n+"",i;return function(){var s=Mt(this,e);return s===r?null:s===o?i:i=t(o=s,n)}}function yy(e,t,n){var o,r,i;return function(){var s=Mt(this,e),a=n(this),c=a+"";return a==null&&(c=a=(this.style.removeProperty(e),Mt(this,e))),s===c?null:s===o&&c===r?i:(r=c,i=t(o=s,a))}}function by(e,t){var n,o,r,i="style."+t,s="end."+i,a;return function(){var c=Ze(this,e),l=c.on,d=c.value[i]==null?a||(a=Aa(t)):void 0;(l!==n||r!==d)&&(o=(n=l).copy()).on(s,r=d),c.on=o}}function xy(e,t,n){var o=(e+="")=="transform"?xa:Ra;return t==null?this.styleTween(e,my(e,o)).on("end.style."+e,Aa(e)):typeof t=="function"?this.styleTween(e,yy(e,o,jr(this,"style."+e,t))).each(by(this._id,e)):this.styleTween(e,gy(e,o,t),n).on("end.style."+e,null)}function wy(e,t,n){return function(o){this.style.setProperty(e,t.call(this,o),n)}}function vy(e,t,n){var o,r;function i(){var s=t.apply(this,arguments);return s!==r&&(o=(r=s)&&wy(e,s,n)),o}return i._value=t,i}function ky(e,t,n){var o="style."+(e+="");if(arguments.length<2)return(o=this.tween(o))&&o._value;if(t==null)return this.tween(o,null);if(typeof t!="function")throw new Error;return this.tween(o,vy(e,t,n??""))}function _y(e){return function(){this.textContent=e}}function Ey(e){return function(){var t=e(this);this.textContent=t??""}}function Ny(e){return this.tween("text",typeof e=="function"?Ey(jr(this,"text",e)):_y(e==null?"":e+""))}function Sy(e){return function(t){this.textContent=e.call(this,t)}}function Cy(e){var t,n;function o(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&Sy(r)),t}return o._value=e,o}function My(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Cy(e))}function Iy(){for(var e=this._name,t=this._id,n=za(),o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,l=0;l<a;++l)if(c=s[l]){var d=Fe(c,t);yo(c,e,n,l,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new at(o,this._parents,e,n)}function Py(){var e,t,n=this,o=n._id,r=n.size();return new Promise(function(i,s){var a={value:s},c={value:function(){--r===0&&i()}};n.each(function(){var l=Ze(this,o),d=l.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(a),t._.interrupt.push(a),t._.end.push(c)),l.on=t}),r===0&&i()})}var Oy=0;function at(e,t,n,o){this._groups=e,this._parents=t,this._name=n,this._id=o}function Ry(e){return It().transition(e)}function za(){return++Oy}var st=It.prototype;at.prototype=Ry.prototype={constructor:at,select:uy,selectAll:fy,selectChild:st.selectChild,selectChildren:st.selectChildren,filter:ry,merge:iy,selection:py,transition:Iy,call:st.call,nodes:st.nodes,node:st.node,size:st.size,empty:st.empty,each:st.each,on:cy,attr:Fg,attrTween:Gg,style:xy,styleTween:ky,text:Ny,textTween:My,remove:dy,tween:Dg,delay:Kg,duration:Jg,ease:ty,easeVarying:oy,end:Py,[Symbol.iterator]:st[Symbol.iterator]};var Ay={time:null,delay:0,duration:250,ease:Ma};function zy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Dy(e){var t,n;e instanceof at?(t=e._id,e=e._name):(t=za(),(n=Ay).time=ho(),e=e==null?null:e+"");for(var o=this._groups,r=o.length,i=0;i<r;++i)for(var s=o[i],a=s.length,c,l=0;l<a;++l)(c=s[l])&&yo(c,e,t,l,s,n||zy(c,t));return new at(o,this._parents,e,t)}It.prototype.interrupt=Rg;It.prototype.transition=Dy;var bo=e=>()=>e;function Ty(e,{sourceEvent:t,target:n,transform:o,dispatch:r}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:o,enumerable:!0,configurable:!0},_:{value:r}})}function ct(e,t,n){this.k=e,this.x=t,this.y=n}ct.prototype={constructor:ct,scale:function(e){return e===1?this:new ct(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new ct(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var On=new ct(1,0,0);qr.prototype=ct.prototype;function qr(e){for(;!e.__zoom;)if(!(e=e.parentNode))return On;return e.__zoom}function Wr(e){e.stopImmediatePropagation()}function Pn(e){e.preventDefault(),e.stopImmediatePropagation()}function Ly(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function $y(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Da(){return this.__zoom||On}function Hy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Vy(){return navigator.maxTouchPoints||"ontouchstart"in this}function By(e,t,n){var o=e.invertX(t[0][0])-n[0][0],r=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],s=e.invertY(t[1][1])-n[1][1];return e.translate(r>o?(o+r)/2:Math.min(0,o)||Math.max(0,r),s>i?(i+s)/2:Math.min(0,i)||Math.max(0,s))}function Yr(){var e=Ly,t=$y,n=By,o=Hy,r=Vy,i=[0,1/0],s=[[-1/0,-1/0],[1/0,1/0]],a=250,c=Kt,l=Ct("start","zoom","end"),d,f,u,h=500,p=150,y=0,x=10;function b(w){w.property("__zoom",Da).on("wheel.zoom",P,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",E).filter(r).on("touchstart.zoom",O).on("touchmove.zoom",L).on("touchend.zoom touchcancel.zoom",$).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(w,S,C,M){var D=w.selection?w.selection():w;D.property("__zoom",Da),w!==D?k(w,S,C,M):D.interrupt().each(function(){_(this,arguments).event(M).start().zoom(null,typeof S=="function"?S.apply(this,arguments):S).end()})},b.scaleBy=function(w,S,C,M){b.scaleTo(w,function(){var D=this.__zoom.k,T=typeof S=="function"?S.apply(this,arguments):S;return D*T},C,M)},b.scaleTo=function(w,S,C,M){b.transform(w,function(){var D=t.apply(this,arguments),T=this.__zoom,F=C==null?m(D):typeof C=="function"?C.apply(this,arguments):C,B=T.invert(F),q=typeof S=="function"?S.apply(this,arguments):S;return n(g(v(T,q),F,B),D,s)},C,M)},b.translateBy=function(w,S,C,M){b.transform(w,function(){return n(this.__zoom.translate(typeof S=="function"?S.apply(this,arguments):S,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),s)},null,M)},b.translateTo=function(w,S,C,M,D){b.transform(w,function(){var T=t.apply(this,arguments),F=this.__zoom,B=M==null?m(T):typeof M=="function"?M.apply(this,arguments):M;return n(On.translate(B[0],B[1]).scale(F.k).translate(typeof S=="function"?-S.apply(this,arguments):-S,typeof C=="function"?-C.apply(this,arguments):-C),T,s)},M,D)};function v(w,S){return S=Math.max(i[0],Math.min(i[1],S)),S===w.k?w:new ct(S,w.x,w.y)}function g(w,S,C){var M=S[0]-C[0]*w.k,D=S[1]-C[1]*w.k;return M===w.x&&D===w.y?w:new ct(w.k,M,D)}function m(w){return[(+w[0][0]+ +w[1][0])/2,(+w[0][1]+ +w[1][1])/2]}function k(w,S,C,M){w.on("start.zoom",function(){_(this,arguments).event(M).start()}).on("interrupt.zoom end.zoom",function(){_(this,arguments).event(M).end()}).tween("zoom",function(){var D=this,T=arguments,F=_(D,T).event(M),B=t.apply(D,T),q=C==null?m(B):typeof C=="function"?C.apply(D,T):C,J=Math.max(B[1][0]-B[0][0],B[1][1]-B[0][1]),G=D.__zoom,ee=typeof S=="function"?S.apply(D,T):S,oe=c(G.invert(q).concat(J/G.k),ee.invert(q).concat(J/ee.k));return function(U){if(U===1)U=ee;else{var V=oe(U),Y=J/V[2];U=new ct(Y,q[0]-V[0]*Y,q[1]-V[1]*Y)}F.zoom(null,U)}})}function _(w,S,C){return!C&&w.__zooming||new N(w,S)}function N(w,S){this.that=w,this.args=S,this.active=0,this.sourceEvent=null,this.extent=t.apply(w,S),this.taps=0}N.prototype={event:function(w){return w&&(this.sourceEvent=w),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(w,S){return this.mouse&&w!=="mouse"&&(this.mouse[1]=S.invert(this.mouse[0])),this.touch0&&w!=="touch"&&(this.touch0[1]=S.invert(this.touch0[0])),this.touch1&&w!=="touch"&&(this.touch1[1]=S.invert(this.touch1[0])),this.that.__zoom=S,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(w){var S=we(this.that).datum();l.call(w,this.that,new Ty(w,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:l}),S)}};function P(w,...S){if(!e.apply(this,arguments))return;var C=_(this,S).event(w),M=this.__zoom,D=Math.max(i[0],Math.min(i[1],M.k*Math.pow(2,o.apply(this,arguments)))),T=ke(w);if(C.wheel)(C.mouse[0][0]!==T[0]||C.mouse[0][1]!==T[1])&&(C.mouse[1]=M.invert(C.mouse[0]=T)),clearTimeout(C.wheel);else{if(M.k===D)return;C.mouse=[T,M.invert(T)],In(this),C.start()}Pn(w),C.wheel=setTimeout(F,p),C.zoom("mouse",n(g(v(M,D),C.mouse[0],C.mouse[1]),C.extent,s));function F(){C.wheel=null,C.end()}}function I(w,...S){if(u||!e.apply(this,arguments))return;var C=w.currentTarget,M=_(this,S,!0).event(w),D=we(w.view).on("mousemove.zoom",q,!0).on("mouseup.zoom",J,!0),T=ke(w,C),F=w.clientX,B=w.clientY;yr(w.view),Wr(w),M.mouse=[T,this.__zoom.invert(T)],In(this),M.start();function q(G){if(Pn(G),!M.moved){var ee=G.clientX-F,oe=G.clientY-B;M.moved=ee*ee+oe*oe>y}M.event(G).zoom("mouse",n(g(M.that.__zoom,M.mouse[0]=ke(G,C),M.mouse[1]),M.extent,s))}function J(G){D.on("mousemove.zoom mouseup.zoom",null),br(G.view,M.moved),Pn(G),M.event(G).end()}}function E(w,...S){if(e.apply(this,arguments)){var C=this.__zoom,M=ke(w.changedTouches?w.changedTouches[0]:w,this),D=C.invert(M),T=C.k*(w.shiftKey?.5:2),F=n(g(v(C,T),M,D),t.apply(this,S),s);Pn(w),a>0?we(this).transition().duration(a).call(k,F,M,w):we(this).call(b.transform,F,M,w)}}function O(w,...S){if(e.apply(this,arguments)){var C=w.touches,M=C.length,D=_(this,S,w.changedTouches.length===M).event(w),T,F,B,q;for(Wr(w),F=0;F<M;++F)B=C[F],q=ke(B,this),q=[q,this.__zoom.invert(q),B.identifier],D.touch0?!D.touch1&&D.touch0[2]!==q[2]&&(D.touch1=q,D.taps=0):(D.touch0=q,T=!0,D.taps=1+!!d);d&&(d=clearTimeout(d)),T&&(D.taps<2&&(f=q[0],d=setTimeout(function(){d=null},h)),In(this),D.start())}}function L(w,...S){if(this.__zooming){var C=_(this,S).event(w),M=w.changedTouches,D=M.length,T,F,B,q;for(Pn(w),T=0;T<D;++T)F=M[T],B=ke(F,this),C.touch0&&C.touch0[2]===F.identifier?C.touch0[0]=B:C.touch1&&C.touch1[2]===F.identifier&&(C.touch1[0]=B);if(F=C.that.__zoom,C.touch1){var J=C.touch0[0],G=C.touch0[1],ee=C.touch1[0],oe=C.touch1[1],U=(U=ee[0]-J[0])*U+(U=ee[1]-J[1])*U,V=(V=oe[0]-G[0])*V+(V=oe[1]-G[1])*V;F=v(F,Math.sqrt(U/V)),B=[(J[0]+ee[0])/2,(J[1]+ee[1])/2],q=[(G[0]+oe[0])/2,(G[1]+oe[1])/2]}else if(C.touch0)B=C.touch0[0],q=C.touch0[1];else return;C.zoom("touch",n(g(F,B,q),C.extent,s))}}function $(w,...S){if(this.__zooming){var C=_(this,S).event(w),M=w.changedTouches,D=M.length,T,F;for(Wr(w),u&&clearTimeout(u),u=setTimeout(function(){u=null},h),T=0;T<D;++T)F=M[T],C.touch0&&C.touch0[2]===F.identifier?delete C.touch0:C.touch1&&C.touch1[2]===F.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(F=ke(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<x)){var B=we(this).on("dblclick.zoom");B&&B.apply(this,arguments)}}}return b.wheelDelta=function(w){return arguments.length?(o=typeof w=="function"?w:bo(+w),b):o},b.filter=function(w){return arguments.length?(e=typeof w=="function"?w:bo(!!w),b):e},b.touchable=function(w){return arguments.length?(r=typeof w=="function"?w:bo(!!w),b):r},b.extent=function(w){return arguments.length?(t=typeof w=="function"?w:bo([[+w[0][0],+w[0][1]],[+w[1][0],+w[1][1]]]),b):t},b.scaleExtent=function(w){return arguments.length?(i[0]=+w[0],i[1]=+w[1],b):[i[0],i[1]]},b.translateExtent=function(w){return arguments.length?(s[0][0]=+w[0][0],s[1][0]=+w[1][0],s[0][1]=+w[0][1],s[1][1]=+w[1][1],b):[[s[0][0],s[0][1]],[s[1][0],s[1][1]]]},b.constrain=function(w){return arguments.length?(n=w,b):n},b.duration=function(w){return arguments.length?(a=+w,b):a},b.interpolate=function(w){return arguments.length?(c=w,b):c},b.on=function(){var w=l.on.apply(l,arguments);return w===l?b:w},b.clickDistance=function(w){return arguments.length?(y=(w=+w)*w,b):Math.sqrt(y)},b.tapDistance=function(w){return arguments.length?(x=+w,b):x},b}var Ie={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:o})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:o}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},nn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Ur=["Enter"," ","Escape"],Qr={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},yt;(function(e){e.Strict="strict",e.Loose="loose"})(yt||(yt={}));var lt;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(lt||(lt={}));var Dt;(function(e){e.Partial="partial",e.Full="full"})(Dt||(Dt={}));var Jr={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ke;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ke||(Ke={}));var en;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(en||(en={}));var X;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(X||(X={}));var Ta={[X.Left]:X.Right,[X.Right]:X.Left,[X.Top]:X.Bottom,[X.Bottom]:X.Top},ei=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Za=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),ti=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var An=(e,t=[0,0])=>{let{width:n,height:o}=Ae(e),r=e.origin??t,i=n*r[0],s=o*r[1];return{x:e.position.x-i,y:e.position.y-s}},ni=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,o=e.reduce((r,i)=>{let s=typeof i=="string",a=!t.nodeLookup&&!s?i:void 0;return t.nodeLookup&&(a=s?t.nodeLookup.get(i):ti(i)?i:t.nodeLookup.get(i.id)),a?(n=!0,Eo(r,vo(a,t.nodeOrigin))):r},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?No(o):{x:0,y:0,width:0,height:0}},on=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},o=!1;return e.forEach(r=>{(t.filter===void 0||t.filter(r))&&(n=Eo(n,vo(r)),o=!0)}),o?No(n):{x:0,y:0,width:0,height:0}},ko=(e,t,[n,o,r]=[0,0,1],i=!1,s=!1)=>{let a=(t.x-n)/r,c=(t.y-o)/r,l=t.width/r,d=t.height/r,f=[];for(let u of e.values()){let{measured:h,selectable:p=!0,hidden:y=!1}=u;if(s&&!p||y)continue;let x=h.width??u.width??u.initialWidth??0,b=h.height??u.height??u.initialHeight??0,{x:v,y:g}=u.internals.positionAbsolute,m=ec(a,c,l,d,v,g,x,b),k=x*b,_=i&&m>0;(!u.internals.handleBounds||_||m>=k||u.dragging)&&f.push(u)}return f},Ka=(e,t)=>{let n=new Set;return e.forEach(o=>{n.add(o.id)}),t.filter(o=>n.has(o.source)||n.has(o.target))};function Fy(e,t){let n=new Map,o=t?.nodes?new Set(t.nodes.map(r=>r.id)):null;return e.forEach(r=>{let i;if(t?.includeHiddenNodes){let{width:s,height:a}=Ae(r);i=s>0&&a>0}else i=!!(r.measured.width&&r.measured.height&&!r.hidden);i&&(!o||o.has(r.id))&&n.set(r.id,r)}),n}async function Ua({nodes:e,width:t,height:n,panZoom:o,minZoom:r,maxZoom:i},s){if(e.size===0)return!0;let a=Fy(e,s),c=on(a),l=Dn(c,t,n,s?.minZoom??r,s?.maxZoom??i,s?.padding??.1);return await o.setViewport(l,{duration:s?.duration,ease:s?.ease,interpolate:s?.interpolate}),!0}function oi({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:o=[0,0],nodeExtent:r,onError:i}){let s=n.get(e),a=s.parentId?n.get(s.parentId):void 0,{x:c,y:l}=a?a.internals.positionAbsolute:{x:0,y:0},d=s.origin??o,f=s.extent||r;if(s.extent==="parent"&&!s.expandParent)if(!a)i?.("005",Ie.error005());else{let{width:h,height:p}=Ae(a);h&&p&&(f=[[c,l],[c+h,l+p]])}else a&&$t(s.extent)&&(f=[[s.extent[0][0]+c,s.extent[0][1]+l],[s.extent[1][0]+c,s.extent[1][1]+l]]);let u=$t(f)?Tt(t,f,s.measured):t;return(s.measured.width===void 0||s.measured.height===void 0)&&i?.("015",Ie.error015()),{position:{x:u.x-c+(s.measured.width??0)*d[0],y:u.y-l+(s.measured.height??0)*d[1]},positionAbsolute:u}}async function Qa({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:o,onBeforeDelete:r}){let i=new Set(e.map(u=>u.id)),s=[];for(let u of n){if(u.deletable===!1)continue;let h=i.has(u.id),p=!h&&u.parentId&&s.find(y=>y.id===u.parentId);(h||p)&&s.push(u)}let a=new Set(t.map(u=>u.id)),c=o.filter(u=>u.deletable!==!1),d=Ka(s,c);for(let u of c)a.has(u.id)&&!d.find(p=>p.id===u.id)&&d.push(u);if(!r)return{edges:d,nodes:s};let f=await r({nodes:s,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:s}:{edges:[],nodes:[]}:f}var tn=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Tt=(e={x:0,y:0},t,n)=>({x:tn(e.x,t[0][0],t[1][0]-(n?.width??0)),y:tn(e.y,t[0][1],t[1][1]-(n?.height??0))});function Ja(e,t,n){let{width:o,height:r}=Ae(n),{x:i,y:s}=n.internals.positionAbsolute;return Tt(e,[[i,s],[i+o,s+r]],t)}var La=(e,t,n)=>e<t?tn(Math.abs(e-t),1,t)/t:e>n?-tn(Math.abs(e-n),1,t)/t:0,_o=(e,t,n=15,o=40)=>{let r=La(e.x,o,t.width-o)*n,i=La(e.y,o,t.height-o)*n;return[r,i]},Eo=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Kr=({x:e,y:t,width:n,height:o})=>({x:e,y:t,x2:e+n,y2:t+o}),No=({x:e,y:t,x2:n,y2:o})=>({x:e,y:t,width:n-e,height:o-t}),rn=(e,t=[0,0])=>{let{x:n,y:o}=ti(e)?e.internals.positionAbsolute:An(e,t);return{x:n,y:o,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},vo=(e,t=[0,0])=>{let{x:n,y:o}=ti(e)?e.internals.positionAbsolute:An(e,t);return{x:n,y:o,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:o+(e.measured?.height??e.height??e.initialHeight??0)}},ri=(e,t)=>No(Eo(Kr(e),Kr(t))),ec=(e,t,n,o,r,i,s,a)=>{let c=Math.max(0,Math.min(e+n,r+s)-Math.max(e,r)),l=Math.max(0,Math.min(t+o,i+a)-Math.max(t,i));return Math.ceil(c*l)},zn=(e,t)=>ec(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),ii=e=>Oe(e.width)&&Oe(e.height)&&Oe(e.x)&&Oe(e.y),Oe=e=>!isNaN(e)&&isFinite(e),si=(e,t)=>(n,o)=>{},sn=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),an=({x:e,y:t},[n,o,r],i=!1,s=[1,1])=>{let a={x:(e-n)/r,y:(t-o)/r};return i?sn(a,s):a},Lt=({x:e,y:t},[n,o,r])=>({x:e*r+n,y:t*r+o});function Jt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function jy(e,t,n){if(typeof e=="string"||typeof e=="number"){let o=Jt(e,n),r=Jt(e,t);return{top:o,right:r,bottom:o,left:r,x:r*2,y:o*2}}if(typeof e=="object"){let o=Jt(e.top??e.y??0,n),r=Jt(e.bottom??e.y??0,n),i=Jt(e.left??e.x??0,t),s=Jt(e.right??e.x??0,t);return{top:o,right:s,bottom:r,left:i,x:i+s,y:o+r}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Wy(e,t,n,o,r,i){let{x:s,y:a}=Lt(e,[t,n,o]),{x:c,y:l}=Lt({x:e.x+e.width,y:e.y+e.height},[t,n,o]),d=r-c,f=i-l;return{left:Math.floor(s),top:Math.floor(a),right:Math.floor(d),bottom:Math.floor(f)}}var Dn=(e,t,n,o,r,i)=>{let s=jy(i,t,n),a=(t-s.x)/e.width,c=(n-s.y)/e.height,l=Math.min(a,c),d=tn(l,o,r),f=e.x+e.width/2,u=e.y+e.height/2,h=t/2-f*d,p=n/2-u*d,y=Wy(e,h,p,d,t,n),x={left:Math.min(y.left-s.left,0),top:Math.min(y.top-s.top,0),right:Math.min(y.right-s.right,0),bottom:Math.min(y.bottom-s.bottom,0)};return{x:h-x.left+x.right,y:p-x.top+x.bottom,zoom:d}},cn=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function $t(e){return e!=null&&e!=="parent"}function Ae(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function ai(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function ci(e,t={width:0,height:0},n,o,r){let i={...e},s=o.get(n);if(s){let a=s.origin||r;i.x+=s.internals.positionAbsolute.x-(t.width??0)*a[0],i.y+=s.internals.positionAbsolute.y-(t.height??0)*a[1]}return i}function li(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function tc(){let e,t;return{promise:new Promise((o,r)=>{e=o,t=r}),resolve:e,reject:t}}function nc(e){return{...Qr,...e||{}}}function di(e){return e===null?null:e?"valid":"invalid"}function Rn(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:o,containerBounds:r}){let{x:i,y:s}=Re(e),a=an({x:i-(r?.left??0),y:s-(r?.top??0)},o),{x:c,y:l}=n?sn(a,t):a;return{xSnapped:c,ySnapped:l,...a}}var So=e=>({width:e.offsetWidth,height:e.offsetHeight}),ui=e=>e?.getRootNode?.()||window?.document,qy=["INPUT","SELECT","TEXTAREA"];function fi(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:qy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var hi=e=>"clientX"in e,Re=(e,t)=>{let n=hi(e),o=n?e.clientX:e.touches?.[0].clientX,r=n?e.clientY:e.touches?.[0].clientY;return{x:o-(t?.left??0),y:r-(t?.top??0)}},$a=(e,t,n,o,r)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(s=>{let a=s.getBoundingClientRect();return{id:s.getAttribute("data-handleid"),type:e,nodeId:r,position:s.getAttribute("data-handlepos"),x:(a.left-n.left)/o,y:(a.top-n.top)/o,...So(s)}})};function Co({sourceX:e,sourceY:t,targetX:n,targetY:o,sourceControlX:r,sourceControlY:i,targetControlX:s,targetControlY:a}){let c=e*.125+r*.375+s*.375+n*.125,l=t*.125+i*.375+a*.375+o*.125,d=Math.abs(c-e),f=Math.abs(l-t);return[c,l,d,f]}function xo(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Ha({pos:e,x1:t,y1:n,x2:o,y2:r,c:i}){switch(e){case X.Left:return[t-xo(t-o,i),n];case X.Right:return[t+xo(o-t,i),n];case X.Top:return[t,n-xo(n-r,i)];case X.Bottom:return[t,n+xo(r-n,i)]}}function Mo({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:o,targetY:r,targetPosition:i=X.Top,curvature:s=.25}){let[a,c]=Ha({pos:n,x1:e,y1:t,x2:o,y2:r,c:s}),[l,d]=Ha({pos:i,x1:o,y1:r,x2:e,y2:t,c:s}),[f,u,h,p]=Co({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:a,sourceControlY:c,targetControlX:l,targetControlY:d});return[`M${e},${t} C${a},${c} ${l},${d} ${o},${r}`,f,u,h,p]}function pi({sourceX:e,sourceY:t,targetX:n,targetY:o}){let r=Math.abs(n-e)/2,i=n<e?n+r:n-r,s=Math.abs(o-t)/2,a=o<t?o+s:o-s;return[i,a,r,s]}function oc({sourceNode:e,targetNode:t,selected:n=!1,zIndex:o=0,elevateOnSelect:r=!1,zIndexMode:i="basic"}){if(i==="manual")return o;let s=r&&n?o+1e3:o,a=Math.max(e.parentId||r&&e.selected?e.internals.z:0,t.parentId||r&&t.selected?t.internals.z:0);return s+a}function rc({sourceNode:e,targetNode:t,width:n,height:o,transform:r}){let i=Eo(vo(e),vo(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let s={x:-r[0]/r[2],y:-r[1]/r[2],width:n/r[2],height:o/r[2]};return zn(s,No(i))>0}var Yy=({source:e,sourceHandle:t,target:n,targetHandle:o})=>`xy-edge__${e}${t||""}-${n}${o||""}`,Gy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),ic=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ie.error006()),t;let o=n.getEdgeId||Yy,r;return ei(e)?r={...e}:r={...e,id:o(e)},Gy(r,t)?t:(r.sourceHandle===null&&delete r.sourceHandle,r.targetHandle===null&&delete r.targetHandle,t.concat(r))};function Io({sourceX:e,sourceY:t,targetX:n,targetY:o}){let[r,i,s,a]=pi({sourceX:e,sourceY:t,targetX:n,targetY:o});return[`M ${e},${t}L ${n},${o}`,r,i,s,a]}var Va={[X.Left]:{x:-1,y:0},[X.Right]:{x:1,y:0},[X.Top]:{x:0,y:-1},[X.Bottom]:{x:0,y:1}},Xy=({source:e,sourcePosition:t=X.Bottom,target:n})=>t===X.Left||t===X.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Ba=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Zy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Ky({source:e,sourcePosition:t=X.Bottom,target:n,targetPosition:o=X.Top,center:r,offset:i,stepPosition:s}){let a=Va[t],c=Va[o],l={x:e.x+a.x*i,y:e.y+a.y*i},d={x:n.x+c.x*i,y:n.y+c.y*i},f=Xy({source:l,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",h=f[u],p=[],y,x,b={x:0,y:0},v={x:0,y:0},[,,g,m]=pi({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(a[u]*c[u]===-1){u==="x"?(y=r.x??l.x+(d.x-l.x)*s,x=r.y??(l.y+d.y)/2):(y=r.x??(l.x+d.x)/2,x=r.y??l.y+(d.y-l.y)*s);let P=[{x:y,y:l.y},{x:y,y:d.y}],I=[{x:l.x,y:x},{x:d.x,y:x}];a[u]===h?p=u==="x"?P:I:p=u==="x"?I:P}else{let P=[{x:l.x,y:d.y}],I=[{x:d.x,y:l.y}];if(u==="x"?p=a.x===h?I:P:p=a.y===h?P:I,t===o){let w=Math.abs(e[u]-n[u]);if(w<=i){let S=Math.min(i-1,i-w);a[u]===h?b[u]=(l[u]>e[u]?-1:1)*S:v[u]=(d[u]>n[u]?-1:1)*S}}if(t!==o){let w=u==="x"?"y":"x",S=a[u]===c[w],C=l[w]>d[w],M=l[w]<d[w];(a[u]===1&&(!S&&C||S&&M)||a[u]!==1&&(!S&&M||S&&C))&&(p=u==="x"?P:I)}let E={x:l.x+b.x,y:l.y+b.y},O={x:d.x+v.x,y:d.y+v.y},L=Math.max(Math.abs(E.x-p[0].x),Math.abs(O.x-p[0].x)),$=Math.max(Math.abs(E.y-p[0].y),Math.abs(O.y-p[0].y));L>=$?(y=(E.x+O.x)/2,x=p[0].y):(y=p[0].x,x=(E.y+O.y)/2)}let k={x:l.x+b.x,y:l.y+b.y},_={x:d.x+v.x,y:d.y+v.y},N=[];for(let P of[e,k,...p,_,n]){let[I,E]=N.slice(-2);E&&Zy(I,E,P)&&N.pop(),N.push(P)}return[N,y,x,g,m]}function Uy(e,t,n,o){let r=Math.min(Ba(e,t)/2,Ba(t,n)/2,o),{x:i,y:s}=t;if(e.x===i&&i===n.x||e.y===s&&s===n.y)return`L${i} ${s}`;if(e.y===s){let l=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+r*l},${s}Q ${i},${s} ${i},${s+r*d}`}let a=e.x<n.x?1:-1,c=e.y<n.y?-1:1;return`L ${i},${s+r*c}Q ${i},${s} ${i+r*a},${s}`}function Tn({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:o,targetY:r,targetPosition:i=X.Top,borderRadius:s=5,centerX:a,centerY:c,offset:l=20,stepPosition:d=.5}){let[f,u,h,p,y]=Ky({source:{x:e,y:t},sourcePosition:n,target:{x:o,y:r},targetPosition:i,center:{x:a,y:c},offset:l,stepPosition:d}),x=`M${f[0].x} ${f[0].y}`;for(let b=1;b<f.length-1;b++)x+=Uy(f[b-1],f[b],f[b+1],s);return x+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[x,u,h,p,y]}function Fa(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function sc(e){let{sourceNode:t,targetNode:n}=e;if(!Fa(t)||!Fa(n))return null;let o=t.internals.handleBounds||ja(t.handles),r=n.internals.handleBounds||ja(n.handles),i=Wa(o?.source??[],e.sourceHandle),s=Wa(e.connectionMode===yt.Strict?r?.target??[]:(r?.target??[]).concat(r?.source??[]),e.targetHandle);if(!i||!s)return e.onError?.("008",Ie.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let a=i?.position||X.Bottom,c=s?.position||X.Top,l=bt(t,i,a),d=bt(n,s,c);return{sourceX:l.x,sourceY:l.y,targetX:d.x,targetY:d.y,sourcePosition:a,targetPosition:c}}function ja(e){if(!e)return null;let t=[],n=[];for(let o of e)o.width=o.width??1,o.height=o.height??1,o.type==="source"?t.push(o):o.type==="target"&&n.push(o);return{source:t,target:n}}function bt(e,t,n=X.Left,o=!1){let r=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:s,height:a}=t??Ae(e);if(o)return{x:r+s/2,y:i+a/2};switch(t?.position??n){case X.Top:return{x:r+s/2,y:i};case X.Right:return{x:r+s,y:i+a/2};case X.Bottom:return{x:r+s/2,y:i+a};case X.Left:return{x:r,y:i+a/2}}}function Wa(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Po(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(o=>`${o}=${e[o]}`).join("&")}`:""}function ac(e,{id:t,defaultColor:n,defaultMarkerStart:o,defaultMarkerEnd:r}){let i=new Set;return e.reduce((s,a)=>([a.markerStart||o,a.markerEnd||r].forEach(c=>{if(c&&typeof c=="object"){let l=Po(c,t);i.has(l)||(s.push({id:l,color:c.color||n,...c}),i.add(l))}}),s),[]).sort((s,a)=>s.id.localeCompare(a.id))}var cc=1e3,Qy=10,mi={nodeOrigin:[0,0],nodeExtent:nn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Jy={...mi,checkEquality:!0};function gi(e,t){let n={...e};for(let o in t)t[o]!==void 0&&(n[o]=t[o]);return n}function lc(e,t,n){let o=gi(mi,n);for(let r of e.values())if(r.parentId)bi(r,e,t,o);else{let i=An(r,o.nodeOrigin),s=$t(r.extent)?r.extent:o.nodeExtent,a=Tt(i,s,Ae(r));r.internals.positionAbsolute=a}}function e0(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],o=[];for(let r of e.handles){let i={id:r.id,width:r.width??1,height:r.height??1,nodeId:e.id,x:r.x,y:r.y,position:r.position,type:r.type};r.type==="source"?n.push(i):r.type==="target"&&o.push(i)}return{source:n,target:o}}function yi(e){return e==="manual"}function Oo(e,t,n,o={}){let r=gi(Jy,o),i={i:0},s=new Map(t),a=r?.elevateNodesOnSelect&&!yi(r.zIndexMode)?cc:0,c=e.length>0,l=!1;t.clear(),n.clear();for(let d of e){let f=s.get(d.id);if(r.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=An(d,r.nodeOrigin),h=$t(d.extent)?d.extent:r.nodeExtent,p=Tt(u,h,Ae(d));f={...r.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:p,handleBounds:e0(d,f),z:dc(d,a,r.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(c=!1),d.parentId&&bi(f,t,n,o,i),l||=d.selected??!1}return{nodesInitialized:c,hasSelectedNodes:l}}function t0(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function bi(e,t,n,o,r){let{elevateNodesOnSelect:i,nodeOrigin:s,nodeExtent:a,zIndexMode:c}=gi(mi,o),l=e.parentId,d=t.get(l);if(!d){console.warn(`Parent node ${l} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}t0(e,n),r&&!d.parentId&&d.internals.rootParentIndex===void 0&&c==="auto"&&(d.internals.rootParentIndex=++r.i,d.internals.z=d.internals.z+r.i*Qy),r&&d.internals.rootParentIndex!==void 0&&(r.i=d.internals.rootParentIndex);let f=i&&!yi(c)?cc:0,{x:u,y:h,z:p}=n0(e,d,s,a,f,c),{positionAbsolute:y}=e.internals,x=u!==y.x||h!==y.y;(x||p!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:x?{x:u,y:h}:y,z:p}})}function dc(e,t,n){let o=Oe(e.zIndex)?e.zIndex:0;return yi(n)?o:o+(e.selected?t:0)}function n0(e,t,n,o,r,i){let{x:s,y:a}=t.internals.positionAbsolute,c=Ae(e),l=An(e,n),d=$t(e.extent)?Tt(l,e.extent,c):l,f=Tt({x:s+d.x,y:a+d.y},o,c);e.extent==="parent"&&(f=Ja(f,c,t));let u=dc(e,r,i),h=t.internals.z??0;return{x:f.x,y:f.y,z:h>=u?h+1:u}}function Ro(e,t,n,o=[0,0]){let r=[],i=new Map;for(let s of e){let a=t.get(s.parentId);if(!a)continue;let c=i.get(s.parentId)?.expandedRect??rn(a),l=ri(c,s.rect);i.set(s.parentId,{expandedRect:l,parent:a})}return i.size>0&&i.forEach(({expandedRect:s,parent:a},c)=>{let l=a.internals.positionAbsolute,d=Ae(a),f=a.origin??o,u=s.x<l.x?Math.round(Math.abs(l.x-s.x)):0,h=s.y<l.y?Math.round(Math.abs(l.y-s.y)):0,p=Math.max(d.width,Math.round(s.width)),y=Math.max(d.height,Math.round(s.height)),x=(p-d.width)*f[0],b=(y-d.height)*f[1];(u>0||h>0||x||b)&&(r.push({id:c,type:"position",position:{x:a.position.x-u+x,y:a.position.y-h+b}}),n.get(c)?.forEach(v=>{e.some(g=>g.id===v.id)||r.push({id:v.id,type:"position",position:{x:v.position.x+u,y:v.position.y+h}})})),(d.width<s.width||d.height<s.height||u||h)&&r.push({id:c,type:"dimensions",setAttributes:!0,dimensions:{width:p+(u?f[0]*u-x:0),height:y+(h?f[1]*h-b:0)}})}),r}function uc(e,t,n,o,r,i,s){let a=o?.querySelector(".xyflow__viewport"),c=!1;if(!a)return{changes:[],updatedInternals:c};let l=[],d=window.getComputedStyle(a),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let h of e.values()){let p=t.get(h.id);if(!p)continue;if(p.hidden){t.set(p.id,{...p,internals:{...p.internals,handleBounds:void 0}}),c=!0;continue}let y=So(h.nodeElement),x=p.measured.width!==y.width||p.measured.height!==y.height;if(!!(y.width&&y.height&&(x||!p.internals.handleBounds||h.force))){let v=h.nodeElement.getBoundingClientRect(),g=$t(p.extent)?p.extent:i,{positionAbsolute:m}=p.internals;if(p.parentId&&p.extent==="parent"){let _=t.get(p.parentId);_&&(m=Ja(m,y,_))}else g&&(m=Tt(m,g,y));let k={...p,measured:y,internals:{...p.internals,positionAbsolute:m,handleBounds:{source:$a("source",h.nodeElement,v,f,p.id),target:$a("target",h.nodeElement,v,f,p.id)}}};t.set(p.id,k),p.parentId&&bi(k,t,n,{nodeOrigin:r,zIndexMode:s}),c=!0,x&&(l.push({id:p.id,type:"dimensions",dimensions:y}),p.expandParent&&p.parentId&&u.push({id:p.id,parentId:p.parentId,rect:rn(k,r)}))}}if(u.length>0){let h=Ro(u,t,n,r);l.push(...h)}return{changes:l,updatedInternals:c}}async function fc({delta:e,panZoom:t,transform:n,translateExtent:o,width:r,height:i}){if(!t||!e.x&&!e.y)return!1;let s=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[r,i]],o);return!!s&&(s.x!==n[0]||s.y!==n[1]||s.k!==n[2])}function qa(e,t,n,o,r,i){let s=r,a=o.get(s)||new Map;o.set(s,a.set(n,t)),s=`${r}-${e}`;let c=o.get(s)||new Map;if(o.set(s,c.set(n,t)),i){s=`${r}-${e}-${i}`;let l=o.get(s)||new Map;o.set(s,l.set(n,t))}}function xi(e,t,n){e.clear(),t.clear();for(let o of n){let{source:r,target:i,sourceHandle:s=null,targetHandle:a=null}=o,c={edgeId:o.id,source:r,target:i,sourceHandle:s,targetHandle:a},l=`${r}-${s}--${i}-${a}`,d=`${i}-${a}--${r}-${s}`;qa("source",c,d,e,r,s),qa("target",c,l,e,i,a),t.set(o.id,o)}}function hc(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:hc(n,t):!1}function Ya(e,t,n){let o=e;do{if(o?.matches?.(t))return!0;if(o===n)return!1;o=o?.parentElement}while(o);return!1}function o0(e,t,n,o,r){let i=new Map;for(let[s,a]of e)if((r?a.id===o:a.selected||a.id===o)&&(r||!a.parentId||!hc(a,e))&&(a.draggable||t&&typeof a.draggable>"u")){let l=e.get(s);l&&i.set(s,{id:s,position:l.position||{x:0,y:0},distance:{x:n.x-l.internals.positionAbsolute.x,y:n.y-l.internals.positionAbsolute.y},extent:l.extent,parentId:l.parentId,origin:l.origin,expandParent:l.expandParent,internals:{positionAbsolute:l.internals.positionAbsolute||{x:0,y:0}},measured:{width:l.measured.width??0,height:l.measured.height??0}})}return i}function Gr({nodeId:e,dragItems:t,nodeLookup:n,dragging:o=!0}){let r=[];for(let[s,a]of t){let c=n.get(s)?.internals.userNode;c&&r.push({...c,position:a.position,dragging:o})}if(!e)return[r[0],r];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:o}:r[0],r]}function r0({dragItems:e,snapGrid:t,x:n,y:o}){let r=e.values().next().value;if(!r)return null;let i={x:n-r.distance.x,y:o-r.distance.y},s=sn(i,t);return{x:s.x-i.x,y:s.y-i.y}}function pc({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:o,onDragStop:r}){let i={x:null,y:null},s=0,a=new Map,c=!1,l={x:0,y:0},d=null,f=!1,u=null,h=!1,p=!1,y=null;function x({noDragClassName:v,handleSelector:g,domNode:m,isSelectable:k,nodeId:_,nodeClickDistance:N=0}){u=we(m);function P({x:L,y:$}){let{nodeLookup:w,nodeExtent:S,snapGrid:C,snapToGrid:M,nodeOrigin:D,onNodeDrag:T,onSelectionDrag:F,onError:B,updateNodePositions:q}=t();i={x:L,y:$};let J=!1,G=a.size>1,ee=G&&S?Kr(on(a)):null,oe=G&&M?r0({dragItems:a,snapGrid:C,x:L,y:$}):null;for(let[U,V]of a){if(!w.has(U))continue;let Y={x:L-V.distance.x,y:$-V.distance.y};M&&(Y=oe?{x:Math.round(Y.x+oe.x),y:Math.round(Y.y+oe.y)}:sn(Y,C));let ne=null;if(G&&S&&!V.extent&&ee){let{positionAbsolute:K}=V.internals,ie=K.x-ee.x+S[0][0],se=K.x+V.measured.width-ee.x2+S[1][0],de=K.y-ee.y+S[0][1],xe=K.y+V.measured.height-ee.y2+S[1][1];ne=[[ie,de],[se,xe]]}let{position:te,positionAbsolute:Z}=oi({nodeId:U,nextPosition:Y,nodeLookup:w,nodeExtent:ne||S,nodeOrigin:D,onError:B});J=J||V.position.x!==te.x||V.position.y!==te.y,V.position=te,V.internals.positionAbsolute=Z}if(p=p||J,!!J&&(q(a,!0),y&&(o||T||!_&&F))){let[U,V]=Gr({nodeId:_,dragItems:a,nodeLookup:w});o?.(y,a,U,V),T?.(y,U,V),_||F?.(y,V)}}async function I(){if(!d)return;let{transform:L,panBy:$,autoPanSpeed:w,autoPanOnNodeDrag:S}=t();if(!S){c=!1,cancelAnimationFrame(s);return}let[C,M]=_o(l,d,w);(C!==0||M!==0)&&(i.x=(i.x??0)-C/L[2],i.y=(i.y??0)-M/L[2],await $({x:C,y:M})&&P(i)),s=requestAnimationFrame(I)}function E(L){let{nodeLookup:$,multiSelectionActive:w,nodesDraggable:S,transform:C,snapGrid:M,snapToGrid:D,selectNodesOnDrag:T,onNodeDragStart:F,onSelectionDragStart:B,unselectNodesAndEdges:q}=t();f=!0;let J=!!_&&!w&&!$.get(_)?.selected;(!T||!k)&&!w&&_&&($.get(_)?.selected||q()),k&&T&&_&&e?.(_);let G=Rn(L.sourceEvent,{transform:C,snapGrid:M,snapToGrid:D,containerBounds:d});if(i=G,a=o0($,S,G,_,J),a.size>0&&(n||F||!_&&B)){let[ee,oe]=Gr({nodeId:_,dragItems:a,nodeLookup:$});n?.(L.sourceEvent,a,ee,oe),F?.(L.sourceEvent,ee,oe),_||B?.(L.sourceEvent,oe)}}let O=xr().clickDistance(N).on("start",L=>{let{domNode:$,nodeDragThreshold:w,transform:S,snapGrid:C,snapToGrid:M}=t();d=$?.getBoundingClientRect()||null,h=!1,p=!1,y=L.sourceEvent,w===0&&E(L),i=Rn(L.sourceEvent,{transform:S,snapGrid:C,snapToGrid:M,containerBounds:d}),l=Re(L.sourceEvent,d)}).on("drag",L=>{let{autoPanOnNodeDrag:$,transform:w,snapGrid:S,snapToGrid:C,nodeDragThreshold:M,nodeLookup:D}=t(),T=Rn(L.sourceEvent,{transform:w,snapGrid:S,snapToGrid:C,containerBounds:d});if(y=L.sourceEvent,(L.sourceEvent.type==="touchmove"&&L.sourceEvent.touches.length>1||_&&!D.has(_))&&(h=!0),!h){if(!c&&$&&f&&(c=!0,I()),!f){let F=Re(L.sourceEvent,d),B=F.x-l.x,q=F.y-l.y;Math.sqrt(B*B+q*q)>M&&E(L)}(i.x!==T.xSnapped||i.y!==T.ySnapped)&&a&&f&&(l=Re(L.sourceEvent,d),P(T))}}).on("end",L=>{if(!f||h){h&&a.size>0&&t().updateNodePositions(a,!1);return}if(c=!1,f=!1,cancelAnimationFrame(s),a.size>0){let{nodeLookup:$,updateNodePositions:w,onNodeDragStop:S,onSelectionDragStop:C}=t();if(p&&(w(a,!1),p=!1),r||S||!_&&C){let[M,D]=Gr({nodeId:_,dragItems:a,nodeLookup:$,dragging:!1});r?.(L.sourceEvent,a,M,D),S?.(L.sourceEvent,M,D),_||C?.(L.sourceEvent,D)}}}).filter(L=>{let $=L.target;return!L.button&&(!v||!Ya($,`.${v}`,m))&&(!g||Ya($,g,m))});u.call(O)}function b(){u?.on(".drag",null)}return{update:x,destroy:b}}function i0(e,t,n){let o=[],r={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())zn(r,rn(i))>0&&o.push(i);return o}var s0=250;function a0(e,t,n,o){let r=[],i=1/0,s=i0(e,n,t+s0);for(let a of s){let c=[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]];for(let l of c){if(o.nodeId===l.nodeId&&o.type===l.type&&o.id===l.id)continue;let{x:d,y:f}=bt(a,l,l.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(r=[{...l,x:d,y:f}],i=u):u===i&&r.push({...l,x:d,y:f}))}}if(!r.length)return null;if(r.length>1){let a=o.type==="source"?"target":"source";return r.find(c=>c.type===a)??r[0]}return r[0]}function mc(e,t,n,o,r,i=!1){let s=o.get(e);if(!s)return null;let a=r==="strict"?s.internals.handleBounds?.[t]:[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]],c=(n?a?.find(l=>l.id===n):a?.[0])??null;return c&&i?{...c,...bt(s,c,c.position,!0)}:c}function gc(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function c0(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var yc=()=>!0;function l0(e,{connectionMode:t,connectionRadius:n,handleId:o,nodeId:r,edgeUpdaterType:i,isTarget:s,domNode:a,nodeLookup:c,lib:l,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:h,onConnectStart:p,onConnect:y,onConnectEnd:x,isValidConnection:b=yc,onReconnectEnd:v,updateConnection:g,getTransform:m,getFromHandle:k,autoPanSpeed:_,dragThreshold:N=1,handleDomNode:P}){let I=ui(e.target),E=0,O,{x:L,y:$}=Re(e),w=gc(i,P),S=a?.getBoundingClientRect(),C=!1;if(!S||!w)return;let M=mc(r,w,o,c,t);if(!M)return;let D=Re(e,S),T=!1,F=null,B=!1,q=null;function J(){if(!d||!S)return;let[te,Z]=_o(D,S,_);u({x:te,y:Z}),E=requestAnimationFrame(J)}let G={...M,nodeId:r,type:w,position:M.position},ee=c.get(r),U={inProgress:!0,isValid:null,from:bt(ee,G,X.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ee,to:D,toHandle:null,toPosition:Ta[G.position],toNode:null,pointer:D};function V(){C=!0,g(U),p?.(e,{nodeId:r,handleId:o,handleType:w})}N===0&&V();function Y(te){if(!C){let{x:xe,y:Je}=Re(te),je=xe-L,We=Je-$;if(!(je*je+We*We>N*N))return;V()}if(!k()||!G){ne(te);return}let Z=m();D=Re(te,S),O=a0(an(D,Z,!1,[1,1]),n,c,G),T||(J(),T=!0);let K=bc(te,{handle:O,connectionMode:t,fromNodeId:r,fromHandleId:o,fromType:s?"target":"source",isValidConnection:b,doc:I,lib:l,flowId:f,nodeLookup:c});q=K.handleDomNode,F=K.connection,B=c0(!!O,K.isValid);let ie=c.get(r),se=ie?bt(ie,G,X.Left,!0):U.from,de={...U,from:se,isValid:B,to:K.toHandle&&B?Lt({x:K.toHandle.x,y:K.toHandle.y},Z):D,toHandle:K.toHandle,toPosition:B&&K.toHandle?K.toHandle.position:Ta[G.position],toNode:K.toHandle?c.get(K.toHandle.nodeId):null,pointer:D};g(de),U=de}function ne(te){if(!("touches"in te&&te.touches.length>0)){if(C){(O||q)&&F&&B&&y?.(F);let{inProgress:Z,...K}=U,ie={...K,toPosition:U.toHandle?U.toPosition:null};x?.(te,ie),i&&v?.(te,ie)}h(),cancelAnimationFrame(E),T=!1,B=!1,F=null,q=null,I.removeEventListener("mousemove",Y),I.removeEventListener("mouseup",ne),I.removeEventListener("touchmove",Y),I.removeEventListener("touchend",ne)}}I.addEventListener("mousemove",Y),I.addEventListener("mouseup",ne),I.addEventListener("touchmove",Y),I.addEventListener("touchend",ne)}function bc(e,{handle:t,connectionMode:n,fromNodeId:o,fromHandleId:r,fromType:i,doc:s,lib:a,flowId:c,isValidConnection:l=yc,nodeLookup:d}){let f=i==="target",u=t?s.querySelector(`.${a}-flow__handle[data-id="${c}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:h,y:p}=Re(e),y=s.elementFromPoint(h,p),x=y?.classList.contains(`${a}-flow__handle`)?y:u,b={handleDomNode:x,isValid:!1,connection:null,toHandle:null};if(x){let v=gc(void 0,x),g=x.getAttribute("data-nodeid"),m=x.getAttribute("data-handleid"),k=x.classList.contains("connectable"),_=x.classList.contains("connectableend");if(!g||!v)return b;let N={source:f?g:o,sourceHandle:f?m:r,target:f?o:g,targetHandle:f?r:m};b.connection=N;let I=k&&_&&(n===yt.Strict?f&&v==="source"||!f&&v==="target":g!==o||m!==r);b.isValid=I&&l(N),b.toHandle=mc(g,v,m,d,n,!0)}return b}var Ao={onPointerDown:l0,isValid:bc};function xc({domNode:e,panZoom:t,getTransform:n,getViewScale:o}){let r=we(e);function i({translateExtent:a,width:c,height:l,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:h=!1}){let p=g=>{if(g.sourceEvent.type!=="wheel"||!t)return;let m=n(),k=g.sourceEvent.ctrlKey&&cn()?10:1,_=-g.sourceEvent.deltaY*(g.sourceEvent.deltaMode===1?.05:g.sourceEvent.deltaMode?1:.002)*d,N=m[2]*Math.pow(2,_*k);t.scaleTo(N)},y=[0,0],x=g=>{(g.sourceEvent.type==="mousedown"||g.sourceEvent.type==="touchstart")&&(y=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY])},b=g=>{let m=n();if(g.sourceEvent.type!=="mousemove"&&g.sourceEvent.type!=="touchmove"||!t)return;let k=[g.sourceEvent.clientX??g.sourceEvent.touches[0].clientX,g.sourceEvent.clientY??g.sourceEvent.touches[0].clientY],_=[k[0]-y[0],k[1]-y[1]];y=k;let N=o()*Math.max(m[2],Math.log(m[2]))*(h?-1:1),P={x:m[0]-_[0]*N,y:m[1]-_[1]*N},I=[[0,0],[c,l]];t.setViewportConstrained({x:P.x,y:P.y,zoom:m[2]},I,a)},v=Yr().on("start",x).on("zoom",f?b:null).on("zoom.wheel",u?p:null);r.call(v,{})}function s(){r.on("zoom",null)}return{update:i,destroy:s,pointer:ke}}var zo=e=>({x:e.x,y:e.y,zoom:e.k}),Xr=({x:e,y:t,zoom:n})=>On.translate(e,t).scale(n),gt=(e,t)=>e.target.closest(`.${t}`),wc=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),d0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Zr=(e,t=0,n=d0,o=()=>{})=>{let r=typeof t=="number"&&t>0;return r||o(),r?e.transition().duration(t).ease(n).on("end",o):e},vc=e=>{let t=e.ctrlKey&&cn()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function u0({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:o,panOnScrollMode:r,panOnScrollSpeed:i,zoomOnPinch:s,onPanZoomStart:a,onPanZoom:c,onPanZoomEnd:l}){return d=>{if(gt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&s){let x=ke(d),b=vc(d),v=f*Math.pow(2,b);o.scaleTo(n,v,x,d);return}let u=d.deltaMode===1?20:1,h=r===lt.Vertical?0:d.deltaX*u,p=r===lt.Horizontal?0:d.deltaY*u;!cn()&&d.shiftKey&&r!==lt.Vertical&&(h=d.deltaY*u,p=0),o.translateBy(n,-(h/f)*i,-(p/f)*i,{internal:!0});let y=zo(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?c?.(d,y):(e.isPanScrolling=!0,a?.(d,y)),e.panScrollTimeout=setTimeout(()=>{l?.(d,y),e.isPanScrolling=!1},150)}}function f0({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(o,r){let i=o.type==="wheel",s=!t&&i&&!o.ctrlKey,a=gt(o,e);if(o.ctrlKey&&i&&a&&o.preventDefault(),s||a)return null;o.preventDefault(),n.call(this,o,r)}}function h0({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return o=>{if(o.sourceEvent?.internal)return;let r=zo(o.transform);e.mouseButton=o.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=r,o.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(o.sourceEvent,r)}}function p0({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:o,onPanZoom:r}){return i=>{e.usedRightMouseButton=!!(n&&wc(t,e.mouseButton??0)),i.sourceEvent?.sync||o([i.transform.x,i.transform.y,i.transform.k]),r&&!i.sourceEvent?.internal&&r?.(i.sourceEvent,zo(i.transform))}}function m0({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:o,onPanZoomEnd:r,onPaneContextMenu:i}){return s=>{if(!s.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&wc(t,e.mouseButton??0)&&!e.usedRightMouseButton&&s.sourceEvent&&i(s.sourceEvent),e.usedRightMouseButton=!1,o(!1),r)){let a=zo(s.transform);e.prevViewport=a,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{r?.(s.sourceEvent,a)},n?150:0)}}}function g0({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:o,panOnDrag:r,panOnScroll:i,zoomOnDoubleClick:s,userSelectionActive:a,noWheelClassName:c,noPanClassName:l,lib:d,connectionInProgress:f}){return u=>{let h=t||n,p=o&&u.ctrlKey,y=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(gt(u,`${d}-flow__node`)||gt(u,`${d}-flow__edge`)||gt(u,`${d}-flow__selection`)||gt(u,`${d}-flow__nodesselection`)))return!0;if(!r&&!h&&!i&&!s&&!o||a||f&&!y||gt(u,c)&&y||gt(u,l)&&(!y||i&&y&&!t)||!o&&u.ctrlKey&&y)return!1;if(!o&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!h&&!i&&!p&&y||!r&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(r)&&!r.includes(u.button)&&u.type==="mousedown")return!1;let x=Array.isArray(r)&&r.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||y||e)&&x}}function kc({domNode:e,minZoom:t,maxZoom:n,translateExtent:o,viewport:r,onPanZoom:i,onPanZoomStart:s,onPanZoomEnd:a,onDraggingChange:c}){let l={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver($=>{let w=$[0];w?.contentRect&&(f=[[0,0],[w.contentRect.width,w.contentRect.height]])}):null;u?.observe(e);let h=Yr().extent(()=>f).scaleExtent([t,n]).translateExtent(o),p=we(e).call(h);m({x:r.x,y:r.y,zoom:tn(r.zoom,t,n)},[[0,0],[d.width,d.height]],o);let y=p.on("wheel.zoom"),x=p.on("dblclick.zoom");h.wheelDelta(vc);async function b($,w){return p?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).transform(Zr(p,w?.duration,w?.ease,()=>S(!0)),$)}):!1}function v({noWheelClassName:$,noPanClassName:w,onPaneContextMenu:S,userSelectionActive:C,panOnScroll:M,panOnDrag:D,panOnScrollMode:T,panOnScrollSpeed:F,preventScrolling:B,zoomOnPinch:q,zoomOnScroll:J,zoomOnDoubleClick:G,panActivationKeyPressed:ee=!1,zoomActivationKeyPressed:oe,lib:U,onTransformChange:V,connectionInProgress:Y,paneClickDistance:ne,selectionOnDrag:te}){C&&!l.isZoomingOrPanning&&h.on("zoom",null);let Z=M&&!oe&&!C;h.clickDistance(te?1/0:!Oe(ne)||ne<0?0:ne);let K=Z?u0({zoomPanValues:l,noWheelClassName:$,d3Selection:p,d3Zoom:h,panOnScrollMode:T,panOnScrollSpeed:F,zoomOnPinch:q,onPanZoomStart:s,onPanZoom:i,onPanZoomEnd:a}):f0({noWheelClassName:$,preventScrolling:B,d3ZoomHandler:y});p.on("wheel.zoom",K,{passive:!1});let ie=h0({zoomPanValues:l,onDraggingChange:c,onPanZoomStart:s});h.on("start",ie);let se=p0({zoomPanValues:l,panOnDrag:D,onPaneContextMenu:!!S,onPanZoom:i,onTransformChange:V});h.on("zoom",se);let de=m0({zoomPanValues:l,panOnDrag:D,panOnScroll:M,onPaneContextMenu:S,onPanZoomEnd:a,onDraggingChange:c});h.on("end",de);let xe=g0({panActivationKeyPressed:ee,zoomActivationKeyPressed:oe,panOnDrag:D,zoomOnScroll:J,panOnScroll:M,zoomOnDoubleClick:G,zoomOnPinch:q,userSelectionActive:C,noPanClassName:w,noWheelClassName:$,lib:U,connectionInProgress:Y});h.filter(xe),G?p.on("dblclick.zoom",x):p.on("dblclick.zoom",null)}function g(){h.on("zoom",null),u?.disconnect()}async function m($,w,S){let C=Xr($),M=h?.constrain()(C,w,S);return M&&await b(M),M}async function k($,w){let S=Xr($);return await b(S,w),S}function _($){if(p){let w=Xr($),S=p.property("__zoom");(S.k!==$.zoom||S.x!==$.x||S.y!==$.y)&&h?.transform(p,w,null,{sync:!0})}}function N(){let $=p?qr(p.node()):{x:0,y:0,k:1};return{x:$.x,y:$.y,zoom:$.k}}async function P($,w){return p?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).scaleTo(Zr(p,w?.duration,w?.ease,()=>S(!0)),$)}):!1}async function I($,w){return p?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).scaleBy(Zr(p,w?.duration,w?.ease,()=>S(!0)),$)}):!1}function E($){h?.scaleExtent($)}function O($){h?.translateExtent($)}function L($){let w=!Oe($)||$<0?0:$;h?.clickDistance(w)}return{update:v,destroy:g,setViewport:k,setViewportConstrained:m,getViewport:N,scaleTo:P,scaleBy:I,setScaleExtent:E,setTranslateExtent:O,syncViewport:_,setClickDistance:L}}var xt;(function(e){e.Line="line",e.Handle="handle"})(xt||(xt={}));function y0({width:e,prevWidth:t,height:n,prevHeight:o,affectsX:r,affectsY:i}){let s=e-t,a=n-o,c=[s>0?1:s<0?-1:0,a>0?1:a<0?-1:0];return s&&r&&(c[0]=c[0]*-1),a&&i&&(c[1]=c[1]*-1),c}function Ga(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),o=e.includes("left"),r=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:o,affectsY:r}}function pt(e,t){return Math.max(0,t-e)}function mt(e,t){return Math.max(0,e-t)}function wo(e,t,n){return Math.max(0,t-e,e-n)}function Xa(e,t){return e?!t:t}function b0(e,t,n,o,r,i,s,a){let{affectsX:c,affectsY:l}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:h,ySnapped:p}=n,{minWidth:y,maxWidth:x,minHeight:b,maxHeight:v}=o,{x:g,y:m,width:k,height:_,aspectRatio:N}=e,P=Math.floor(d?h-e.pointerX:0),I=Math.floor(f?p-e.pointerY:0),E=k+(c?-P:P),O=_+(l?-I:I),L=-i[0]*k,$=-i[1]*_,w=wo(E,y,x),S=wo(O,b,v);if(s){let D=0,T=0;c&&P<0?D=pt(g+P+L,s[0][0]):!c&&P>0&&(D=mt(g+E+L,s[1][0])),l&&I<0?T=pt(m+I+$,s[0][1]):!l&&I>0&&(T=mt(m+O+$,s[1][1])),w=Math.max(w,D),S=Math.max(S,T)}if(a){let D=0,T=0;c&&P>0?D=mt(g+P,a[0][0]):!c&&P<0&&(D=pt(g+E,a[1][0])),l&&I>0?T=mt(m+I,a[0][1]):!l&&I<0&&(T=pt(m+O,a[1][1])),w=Math.max(w,D),S=Math.max(S,T)}if(r){if(d){let D=wo(E/N,b,v)*N;if(w=Math.max(w,D),s){let T=0;!c&&!l||c&&!l&&u?T=mt(m+$+E/N,s[1][1])*N:T=pt(m+$+(c?P:-P)/N,s[0][1])*N,w=Math.max(w,T)}if(a){let T=0;!c&&!l||c&&!l&&u?T=pt(m+E/N,a[1][1])*N:T=mt(m+(c?P:-P)/N,a[0][1])*N,w=Math.max(w,T)}}if(f){let D=wo(O*N,y,x)/N;if(S=Math.max(S,D),s){let T=0;!c&&!l||l&&!c&&u?T=mt(g+O*N+L,s[1][0])/N:T=pt(g+(l?I:-I)*N+L,s[0][0])/N,S=Math.max(S,T)}if(a){let T=0;!c&&!l||l&&!c&&u?T=pt(g+O*N,a[1][0])/N:T=mt(g+(l?I:-I)*N,a[0][0])/N,S=Math.max(S,T)}}}I=I+(I<0?S:-S),P=P+(P<0?w:-w),r&&(u?E>O*N?I=(Xa(c,l)?-P:P)/N:P=(Xa(c,l)?-I:I)*N:d?(I=P/N,l=c):(P=I*N,c=l));let C=c?g+P:g,M=l?m+I:m;return{width:k+(c?-P:P),height:_+(l?-I:I),x:i[0]*P*(c?-1:1)+C,y:i[1]*I*(l?-1:1)+M}}var _c={width:0,height:0,x:0,y:0},x0={..._c,pointerX:0,pointerY:0,aspectRatio:1};function w0(e,t,n){let o=t.position.x+e.position.x,r=t.position.y+e.position.y,i=e.measured.width??0,s=e.measured.height??0,a=n[0]*i,c=n[1]*s;return[[o-a,r-c],[o+i-a,r+s-c]]}function Ec({domNode:e,nodeId:t,getStoreItems:n,onChange:o,onEnd:r}){let i=we(e),s={controlDirection:Ga("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function a({controlPosition:l,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:p,onResizeEnd:y,shouldResize:x}){let b={..._c},v={...x0};s={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Ga(l)};let g,m=null,k=[],_,N,P,I=xr().on("start",E=>{let{nodeLookup:O,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,paneDomNode:C}=n();if(g=O.get(t),!g)return;m=C?.getBoundingClientRect()??null;let{xSnapped:M,ySnapped:D}=Rn(E.sourceEvent,{transform:L,snapGrid:$,snapToGrid:w,containerBounds:m});b={width:g.measured.width??0,height:g.measured.height??0,x:g.position.x??0,y:g.position.y??0},v={...b,pointerX:M,pointerY:D,aspectRatio:b.width/b.height},_=void 0,N=$t(g.extent)?g.extent:void 0,g.parentId&&(g.extent==="parent"||g.expandParent)&&(_=O.get(g.parentId)),_&&g.extent==="parent"&&(N=[[0,0],[_.measured.width,_.measured.height]]),k=[],P=void 0;for(let[T,F]of O)if(F.parentId===t&&(k.push({id:T,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let B=w0(F,g,F.origin??S);P?P=[[Math.min(B[0][0],P[0][0]),Math.min(B[0][1],P[0][1])],[Math.max(B[1][0],P[1][0]),Math.max(B[1][1],P[1][1])]]:P=B}h?.(E,{...b})}).on("drag",E=>{let{transform:O,snapGrid:L,snapToGrid:$,nodeOrigin:w}=n(),S=Rn(E.sourceEvent,{transform:O,snapGrid:L,snapToGrid:$,containerBounds:m}),C=[];if(!g)return;let{x:M,y:D,width:T,height:F}=b,B={},q=g.origin??w,{width:J,height:G,x:ee,y:oe}=b0(v,s.controlDirection,S,s.boundaries,s.keepAspectRatio,q,N,P),U=J!==T,V=G!==F,Y=ee!==M&&U,ne=oe!==D&&V;if(!Y&&!ne&&!U&&!V)return;let te={prevValues:{...b},startX:v.x,startY:v.y,childNodes:k.map(se=>({...se,position:{...se.position}}))};if((Y||ne||q[0]===1||q[1]===1)&&(B.x=Y?ee:b.x,B.y=ne?oe:b.y,b.x=B.x,b.y=B.y,k.length>0)){let se=ee-M,de=oe-D;for(let xe of k)xe.position={x:xe.position.x-se+q[0]*(J-T),y:xe.position.y-de+q[1]*(G-F)},C.push(xe)}if((U||V)&&(B.width=U&&(!s.resizeDirection||s.resizeDirection==="horizontal")?J:b.width,B.height=V&&(!s.resizeDirection||s.resizeDirection==="vertical")?G:b.height,b.width=B.width,b.height=B.height),_&&g.expandParent){let se=q[0]*(B.width??0);B.x&&B.x<se&&(b.x=se,v.x=v.x-(B.x-se));let de=q[1]*(B.height??0);B.y&&B.y<de&&(b.y=de,v.y=v.y-(B.y-de))}let Z=y0({width:b.width,prevWidth:T,height:b.height,prevHeight:F,affectsX:s.controlDirection.affectsX,affectsY:s.controlDirection.affectsY}),K={...b,direction:Z};if(x?.(E,K)===!1){b=te.prevValues,v.x=te.startX,v.y=te.startY,k.forEach((se,de)=>{se.position=te.childNodes[de].position});return}p?.(E,K),o(B,C)}).on("end",E=>{y?.(E,{...b}),r?.({...b})});i.call(I)}function c(){i.on(".drag",null)}return{update:a,destroy:c}}var Lc=Ee(require("react"),1),$c=Ee(Rc(),1);var zc={},Ac=e=>{let t,n=new Set,o=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let h=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(p=>p(t,h))}},r=()=>t,c={setState:o,getState:r,getInitialState:()=>l,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(zc.env?zc.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},l=t=e(o,r,c);return c},Dc=e=>e?Ac(e):Ac;var{useDebugValue:$0}=Lc.default,{useSyncExternalStoreWithSelector:H0}=$c.default,V0=e=>e;function vi(e,t=V0,n){let o=H0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return $0(o),o}var Tc=(e,t)=>{let n=Dc(e),o=(r,i=t)=>vi(n,r,i);return Object.assign(o,n),o},Hc=(e,t)=>e?Tc(e,t):Tc;function he(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[o,r]of e)if(!Object.is(r,t.get(o)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let o of e)if(!t.has(o))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let o of n)if(!Object.prototype.hasOwnProperty.call(t,o)||!Object.is(e[o],t[o]))return!1;return!0}var fl=require("react-dom"),Ho=(0,z.createContext)(null),B0=Ho.Provider,hl=Ie.error001("react");function ce(e,t){let n=(0,z.useContext)(Ho);if(n===null)throw new Error(hl);return vi(n,e,t)}function fe(){let e=(0,z.useContext)(Ho);if(e===null)throw new Error(hl);return(0,z.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Vc={display:"none"},F0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},pl="react-flow__node-desc",ml="react-flow__edge-desc",j0="react-flow__aria-live",W0=e=>e.ariaLiveMessage,q0=e=>e.ariaLabelConfig;function Y0({rfId:e}){let t=ce(W0);return(0,A.jsx)("div",{id:`${j0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:F0,children:t})}function G0({rfId:e,disableKeyboardA11y:t}){let n=ce(q0);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("div",{id:`${pl}-${e}`,style:Vc,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,A.jsx)("div",{id:`${ml}-${e}`,style:Vc,children:n["edge.a11yDescription.default"]}),!t&&(0,A.jsx)(Y0,{rfId:e})]})}var Vo=(0,z.forwardRef)(({position:e="top-left",children:t,className:n,style:o,...r},i)=>{let s=`${e}`.split("-");return(0,A.jsx)("div",{className:pe(["react-flow__panel",n,...s]),style:o,ref:i,...r,children:t})});Vo.displayName="Panel";var Bc="https://reactflow.dev?utm_source=attribution";function X0({proOptions:e,position:t="bottom-right"}){return(0,z.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,A.jsx)(Vo,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Bc}`,children:(0,A.jsx)("a",{href:Bc,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var Z0=e=>{let t=[],n=[];for(let[,o]of e.nodeLookup)o.selected&&t.push(o.internals.userNode);for(let[,o]of e.edgeLookup)o.selected&&n.push(o);return{selectedNodes:t,selectedEdges:n}},To=e=>e.id;function K0(e,t){return he(e.selectedNodes.map(To),t.selectedNodes.map(To))&&he(e.selectedEdges.map(To),t.selectedEdges.map(To))}function U0({onSelectionChange:e}){let t=fe(),{selectedNodes:n,selectedEdges:o}=ce(Z0,K0);return(0,z.useEffect)(()=>{let r={nodes:n,edges:o};e?.(r),t.getState().onSelectionChangeHandlers.forEach(i=>i(r))},[n,o,e]),null}var Q0=e=>!!e.onSelectionChangeHandlers;function J0({onSelectionChange:e}){let t=ce(Q0);return e||t?(0,A.jsx)(U0,{onSelectionChange:e}):null}var gl=[0,0],eb={x:0,y:0,zoom:1},tb=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Fc=[...tb,"rfId"],nb=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),jc={translateExtent:nn,nodeOrigin:gl,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function ob(e){let{setNodes:t,setEdges:n,setMinZoom:o,setMaxZoom:r,setTranslateExtent:i,setNodeExtent:s,reset:a,setDefaultNodesAndEdges:c}=ce(nb,he),l=fe();(0,z.useEffect)(()=>(c(e.defaultNodes,e.defaultEdges),()=>{d.current=jc,a()}),[]);let d=(0,z.useRef)(jc);return(0,z.useEffect)(()=>{for(let f of Fc){let u=e[f],h=d.current[f];u!==h&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?o(u):f==="maxZoom"?r(u):f==="translateExtent"?i(u):f==="nodeExtent"?s(u):f==="ariaLabelConfig"?l.setState({ariaLabelConfig:nc(u)}):f==="fitView"?l.setState({fitViewQueued:u}):f==="fitViewOptions"?l.setState({fitViewOptions:u}):l.setState({[f]:u})))}d.current=e},Fc.map(f=>e[f])),null}function Wc(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function rb(e){let[t,n]=(0,z.useState)(e==="system"?null:e);return(0,z.useEffect)(()=>{if(e!=="system"){n(e);return}let o=Wc(),r=()=>n(o?.matches?"dark":"light");return r(),o?.addEventListener("change",r),()=>{o?.removeEventListener("change",r)}},[e]),t!==null?t:Wc()?.matches?"dark":"light"}var qc=typeof document<"u"?document:null;function Ln(e=null,t={target:qc,actInsideInputWithModifier:!0}){let[n,o]=(0,z.useState)(!1),r=(0,z.useRef)(!1),i=(0,z.useRef)(new Set([])),[s,a]=(0,z.useMemo)(()=>{if(e!==null){let l=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=l.reduce((f,u)=>f.concat(...u),[]);return[l,d]}return[[],[]]},[e]);return(0,z.useEffect)(()=>{let c=t?.target??qc,l=t?.actInsideInputWithModifier??!0;if(e!==null){let d=h=>{if(r.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!r.current||r.current&&!l)&&fi(h))return!1;let y=Gc(h.code,a);if(i.current.add(h[y]),Yc(s,i.current,!1)){let x=h.composedPath?.()?.[0]||h.target,b=x?.nodeName==="BUTTON"||x?.nodeName==="A";t.preventDefault!==!1&&(r.current||!b)&&h.preventDefault(),o(!0)}},f=h=>{let p=Gc(h.code,a);Yc(s,i.current,!0)?(o(!1),i.current.clear()):i.current.delete(h[p]),h.key==="Meta"&&i.current.clear(),r.current=!1},u=()=>{i.current.clear(),o(!1)};return c?.addEventListener("keydown",d),c?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{c?.removeEventListener("keydown",d),c?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,o]),n}function Yc(e,t,n){return e.filter(o=>n||o.length===t.size).some(o=>o.every(r=>t.has(r)))}function Gc(e,t){return t.includes(e)?"code":"key"}var ib=()=>{let e=fe();return(0,z.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:o}=e.getState();return o?o.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[o,r,i],panZoom:s}=e.getState();return s?(await s.setViewport({x:t.x??o,y:t.y??r,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,o]=e.getState().transform;return{x:t,y:n,zoom:o}},setCenter:async(t,n,o)=>e.getState().setCenter(t,n,o),fitBounds:async(t,n)=>{let{width:o,height:r,minZoom:i,maxZoom:s,panZoom:a}=e.getState(),c=Dn(t,o,r,i,s,n?.padding??.1);return a?(await a.setViewport(c,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:o,snapGrid:r,snapToGrid:i,domNode:s}=e.getState();if(!s)return t;let{x:a,y:c}=s.getBoundingClientRect(),l={x:t.x-a,y:t.y-c},d=n.snapGrid??r,f=n.snapToGrid??i;return an(l,o,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:o}=e.getState();if(!o)return t;let{x:r,y:i}=o.getBoundingClientRect(),s=Lt(t,n);return{x:s.x+r,y:s.y+i}}}),[])};function yl(e,t){let n=[],o=new Map,r=[];for(let i of e)if(i.type==="add"){r.push(i);continue}else if(i.type==="remove"||i.type==="replace")o.set(i.id,[i]);else{let s=o.get(i.id);s?s.push(i):o.set(i.id,[i])}for(let i of t){let s=o.get(i.id);if(!s){n.push(i);continue}if(s[0].type==="remove")continue;if(s[0].type==="replace"){n.push({...s[0].item});continue}let a={...i};for(let c of s)sb(c,a);n.push(a)}return r.length&&r.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function sb(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Ni(e,t){return yl(e,t)}function ab(e,t){return yl(e,t)}function Ht(e,t){return{id:e,type:"select",selected:t}}function dn(e,t=new Set){let n=[];for(let[o,r]of e){let i=t.has(o);!(r.selected===void 0&&!i)&&r.selected!==i&&n.push(Ht(r.id,i))}return n}function Xc({items:e=[],lookup:t}){let n=[],o=new Map(e.map(r=>[r.id,r]));for(let[r,i]of e.entries()){let s=t.get(i.id),a=s?.internals?.userNode??s;a!==void 0&&a!==i&&n.push({id:i.id,item:i,type:"replace"}),a===void 0&&n.push({item:i,type:"add",index:r})}for(let[r]of t)o.get(r)===void 0&&n.push({id:r,type:"remove"});return n}function Zc(e){return{id:e.id,type:"remove"}}var cb=si("React Flow","https://reactflow.dev/");function lb(e,t,n={}){return ic(e,t,{...n,onError:n.onError??cb})}var Kc=e=>Za(e),db=e=>ei(e);function bl(e){return(0,z.forwardRef)(e)}var xl=typeof window<"u"?z.useLayoutEffect:z.useEffect;function Uc(e){let[t,n]=(0,z.useState)(BigInt(0)),[o]=(0,z.useState)(()=>ub(()=>n(r=>r+BigInt(1))));return xl(()=>{let r=o.get();r.length&&(e(r),o.reset())},[t]),o}function ub(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var wl=(0,z.createContext)(null);function fb({children:e}){let t=fe(),n=(0,z.useCallback)(a=>{let{nodes:c=[],setNodes:l,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:h,onNodesChangeMiddlewareMap:p}=t.getState(),y=c;for(let b of a)y=typeof b=="function"?b(y):b;let x=Xc({items:y,lookup:u});for(let b of p.values())x=b(x);d&&l(y),x.length>0?f?.(x):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:v,setNodes:g}=t.getState();b&&g(v)})},[]),o=Uc(n),r=(0,z.useCallback)(a=>{let{edges:c=[],setEdges:l,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),h=c;for(let p of a)h=typeof p=="function"?p(h):p;d?l(h):f&&f(Xc({items:h,lookup:u}))},[]),i=Uc(r),s=(0,z.useMemo)(()=>({nodeQueue:o,edgeQueue:i}),[]);return(0,A.jsx)(wl.Provider,{value:s,children:e})}function hb(){let e=(0,z.useContext)(wl);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var pb=e=>!!e.panZoom;function $n(){let e=ib(),t=fe(),n=hb(),o=ce(pb),r=(0,z.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),s=f=>{n.nodeQueue.push(f)},a=f=>{n.edgeQueue.push(f)},c=f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState(),p=Kc(f)?f:u.get(f.id),y=p.parentId?ci(p.position,p.measured,p.parentId,u,h):p.position,x={...p,position:y,width:p.measured?.width??p.width,height:p.measured?.height??p.height};return rn(x,p.parentId?void 0:h)},l=(f,u,h={replace:!1})=>{s(p=>p.map(y=>{if(y.id===f){let x=typeof u=="function"?u(y):u;return h.replace&&Kc(x)?x:{...y,...x}}return y}))},d=(f,u,h={replace:!1})=>{a(p=>p.map(y=>{if(y.id===f){let x=typeof u=="function"?u(y):u;return h.replace&&db(x)?x:{...y,...x}}return y}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:s,setEdges:a,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(h=>[...h,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(h=>[...h,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:h}=t.getState(),[p,y,x]=h;return{nodes:f.map(b=>({...b})),edges:u.map(b=>({...b})),viewport:{x:p,y,zoom:x}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:h,edges:p,onNodesDelete:y,onEdgesDelete:x,triggerNodeChanges:b,triggerEdgeChanges:v,onDelete:g,onBeforeDelete:m}=t.getState(),{nodes:k,edges:_}=await Qa({nodesToRemove:f,edgesToRemove:u,nodes:h,edges:p,onBeforeDelete:m}),N=_.length>0,P=k.length>0;if(N){let I=_.map(Zc);x?.(_),v(I)}if(P){let I=k.map(Zc);y?.(k),b(I)}return(P||N)&&g?.({nodes:k,edges:_}),{deletedNodes:k,deletedEdges:_}},getIntersectingNodes:(f,u=!0,h)=>{let p=ii(f),y=p?f:c(f),x=h!==void 0;if(!y)return[];let{nodeOrigin:b}=t.getState();return(h||t.getState().nodes).filter(v=>{let g=t.getState().nodeLookup.get(v.id);if(g&&!p&&(v.id===f.id||!g.internals.positionAbsolute))return!1;let m=rn(x?v:g,b),k=zn(m,y);return u&&k>0||k>=m.width*m.height||k>=y.width*y.height})},isNodeIntersecting:(f,u,h=!0)=>{let y=ii(f)?f:c(f);if(!y)return!1;let x=zn(y,u);return h&&x>0||x>=u.width*u.height||x>=y.width*y.height},updateNode:l,updateNodeData:(f,u,h={replace:!1})=>{l(f,p=>{let y=typeof u=="function"?u(p):u;return h.replace?{...p,data:y}:{...p,data:{...p.data,...y}}},h)},updateEdge:d,updateEdgeData:(f,u,h={replace:!1})=>{d(f,p=>{let y=typeof u=="function"?u(p):u;return h.replace?{...p,data:y}:{...p,data:{...p.data,...y}}},h)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState();return ni(f,{nodeLookup:u,nodeOrigin:h})},getHandleConnections:({type:f,id:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??tc();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(h=>[...h]),u.promise}}},[]);return(0,z.useMemo)(()=>({...r,...e,viewportInitialized:o}),[o])}var Qc=e=>e.selected,mb=typeof window<"u"?window:void 0;function gb({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=fe(),{deleteElements:o}=$n(),r=Ln(e,{actInsideInputWithModifier:!1}),i=Ln(t,{target:mb});(0,z.useEffect)(()=>{if(r){let{edges:s,nodes:a}=n.getState();o({nodes:a.filter(Qc),edges:s.filter(Qc)}),n.setState({nodesSelectionActive:!1})}},[r]),(0,z.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function yb(e){let t=fe();(0,z.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let o=So(e.current);(o.height===0||o.width===0)&&t.getState().onError?.("004",Ie.error004()),t.setState({width:o.width||500,height:o.height||500})};if(e.current){n(),window.addEventListener("resize",n);let o=new ResizeObserver(()=>n());return o.observe(e.current),()=>{window.removeEventListener("resize",n),o.disconnect()}}},[])}var Bo={position:"absolute",width:"100%",height:"100%",top:0,left:0},bb=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function xb({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:o=!1,panActivationKeyPressed:r,panOnScrollSpeed:i=.5,panOnScrollMode:s=lt.Free,zoomOnDoubleClick:a=!0,panOnDrag:c=!0,defaultViewport:l,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:h,preventScrolling:p=!0,children:y,noWheelClassName:x,noPanClassName:b,onViewportChange:v,isControlledViewport:g,paneClickDistance:m,selectionOnDrag:k}){let _=fe(),N=(0,z.useRef)(null),{userSelectionActive:P,lib:I,connectionInProgress:E}=ce(bb,he),O=Ln(h),L=(0,z.useRef)();yb(N);let $=(0,z.useCallback)(w=>{v?.({x:w[0],y:w[1],zoom:w[2]}),g||_.setState({transform:w})},[v,g]);return(0,z.useEffect)(()=>{if(N.current){L.current=kc({domNode:N.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:l,onDraggingChange:M=>_.setState(D=>D.paneDragging===M?D:{paneDragging:M}),onPanZoomStart:(M,D)=>{let{onViewportChangeStart:T,onMoveStart:F}=_.getState();F?.(M,D),T?.(D)},onPanZoom:(M,D)=>{let{onViewportChange:T,onMove:F}=_.getState();F?.(M,D),T?.(D)},onPanZoomEnd:(M,D)=>{let{onViewportChangeEnd:T,onMoveEnd:F}=_.getState();F?.(M,D),T?.(D)}});let{x:w,y:S,zoom:C}=L.current.getViewport();return _.setState({panZoom:L.current,transform:[w,S,C],domNode:N.current.closest(".react-flow")}),()=>{L.current?.destroy()}}},[]),(0,z.useEffect)(()=>{L.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:o,panActivationKeyPressed:r,panOnScrollSpeed:i,panOnScrollMode:s,zoomOnDoubleClick:a,panOnDrag:c,zoomActivationKeyPressed:O,preventScrolling:p,noPanClassName:b,userSelectionActive:P,noWheelClassName:x,lib:I,onTransformChange:$,connectionInProgress:E,selectionOnDrag:k,paneClickDistance:m})},[e,t,n,o,r,i,s,a,c,O,p,b,P,x,I,$,E,k,m]),(0,A.jsx)("div",{className:"react-flow__renderer",ref:N,style:Bo,children:y})}var wb=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function vb(){let{userSelectionActive:e,userSelectionRect:t}=ce(wb,he);return e&&t?(0,A.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var ki=(e,t)=>n=>{n.target===t.current&&e?.(n)},kb=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function _b({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Dt.Full,panOnDrag:o,autoPanOnSelection:r,paneClickDistance:i,selectionOnDrag:s,onSelectionStart:a,onSelectionEnd:c,onPaneClick:l,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:h,onPaneMouseLeave:p,children:y}){let x=(0,z.useRef)(0),b=fe(),{userSelectionActive:v,elementsSelectable:g,dragging:m,panBy:k,autoPanSpeed:_}=ce(kb,he),N=g&&(e||v),P=(0,z.useRef)(null),I=(0,z.useRef)(),E=(0,z.useRef)(new Set),O=(0,z.useRef)(new Set),L=(0,z.useRef)(!1),$=(0,z.useRef)(!1),w=(0,z.useRef)({x:0,y:0}),S=(0,z.useRef)(!1),C=V=>{if($.current||L.current||b.getState().connection.inProgress){$.current=!1,L.current=!1;return}let{connectionClickStartHandle:Y,connection:ne,onClickConnectEnd:te,resetSelectedElements:Z}=b.getState();if(Y){let K=structuredClone(ne);delete K.inProgress,K.toPosition=K.toHandle?K.toHandle.position:null,te?.(V.nativeEvent,K),b.setState({connectionClickStartHandle:null})}l?.(V),Z(),b.setState({nodesSelectionActive:!1})},M=V=>{if(Array.isArray(o)&&o?.includes(2)){V.preventDefault();return}d?.(V)},D=f?V=>f(V):void 0,T=V=>{$.current&&(V.stopPropagation(),$.current=!1)},F=V=>{if(V.pointerType==="touch"&&o!==!1&&!t)return;let{domNode:Y,transform:ne}=b.getState();if(I.current=Y?.getBoundingClientRect(),!I.current)return;let te=V.target===P.current;if(!te&&!!V.target.closest(".nokey")||!e||!(s&&te||t)||V.button!==0||!V.isPrimary)return;V.target?.setPointerCapture?.(V.pointerId),$.current=!1;let{x:ie,y:se}=Re(V.nativeEvent,I.current),de=an({x:ie,y:se},ne);b.setState({userSelectionRect:{width:0,height:0,startX:de.x,startY:de.y,x:ie,y:se}}),te||(V.stopPropagation(),V.preventDefault())};function B(V,Y){let{userSelectionRect:ne}=b.getState();if(!ne)return;let{transform:te,nodeLookup:Z,edgeLookup:K,connectionLookup:ie,triggerNodeChanges:se,triggerEdgeChanges:de,defaultEdgeOptions:xe}=b.getState(),Je={x:ne.startX,y:ne.startY},{x:je,y:We}=Lt(Je,te),et={startX:Je.x,startY:Je.y,x:V<je?V:je,y:Y<We?Y:We,width:Math.abs(V-je),height:Math.abs(Y-We)},hn=E.current,kt=O.current;E.current=new Set(ko(Z,et,te,n===Dt.Partial,!0).map(Te=>Te.id)),O.current=new Set;let _t=xe?.selectable??!0;for(let Te of E.current){let tt=ie.get(Te);if(tt)for(let{edgeId:nt}of tt.values()){let Et=K.get(nt);Et&&(Et.selectable??_t)&&O.current.add(nt)}}if(!li(hn,E.current)){let Te=dn(Z,E.current);se(Te)}if(!li(kt,O.current)){let Te=dn(K,O.current);de(Te)}b.setState({userSelectionRect:et,userSelectionActive:!0,nodesSelectionActive:!1})}function q(){if(!r||!I.current)return;let[V,Y]=_o(w.current,I.current,_);k({x:V,y:Y}).then(ne=>{if(!$.current||!ne){x.current=requestAnimationFrame(q);return}let{x:te,y:Z}=w.current;B(te,Z),x.current=requestAnimationFrame(q)})}let J=()=>{cancelAnimationFrame(x.current),x.current=0,S.current=!1};(0,z.useEffect)(()=>()=>J(),[]);let G=V=>{let{userSelectionRect:Y,transform:ne,resetSelectedElements:te}=b.getState();if(!I.current||!Y)return;let{x:Z,y:K}=Re(V.nativeEvent,I.current);w.current={x:Z,y:K};let ie=Lt({x:Y.startX,y:Y.startY},ne);if(!$.current){let se=t?0:i;if(Math.hypot(Z-ie.x,K-ie.y)<=se)return;te(),a?.(V)}$.current=!0,S.current||(q(),S.current=!0),B(Z,K)},ee=V=>{if(!N){V.target===P.current&&b.getState().connection.inProgress&&(L.current=!0);return}V.button===0&&(V.target?.releasePointerCapture?.(V.pointerId),!v&&V.target===P.current&&b.getState().userSelectionRect&&C?.(V),b.setState({userSelectionActive:!1,userSelectionRect:null}),$.current&&(c?.(V),b.setState({nodesSelectionActive:E.current.size>0})),J())},oe=V=>{V.target?.releasePointerCapture?.(V.pointerId),J()},U=o===!0||Array.isArray(o)&&o.includes(0);return(0,A.jsxs)("div",{className:pe(["react-flow__pane",{draggable:U,dragging:m,selection:e}]),onClick:N?void 0:ki(C,P),onContextMenu:ki(M,P),onWheel:ki(D,P),onPointerEnter:N?void 0:u,onPointerMove:N?G:h,onPointerUp:ee,onPointerCancel:N?oe:void 0,onPointerDownCapture:N?F:void 0,onClickCapture:N?T:void 0,onPointerLeave:p,ref:P,style:Bo,children:[y,(0,A.jsx)(vb,{})]})}function Ei({id:e,store:t,unselect:n=!1,nodeRef:o}){let{addSelectedNodes:r,unselectNodesAndEdges:i,multiSelectionActive:s,nodeLookup:a,onError:c}=t.getState(),l=a.get(e);if(!l){c?.("012",Ie.error012(e));return}t.setState({nodesSelectionActive:!1}),l.selected?(n||l.selected&&s)&&(i({nodes:[l],edges:[]}),requestAnimationFrame(()=>o?.current?.blur())):r([e])}function vl({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:o,nodeId:r,isSelectable:i,nodeClickDistance:s}){let a=fe(),[c,l]=(0,z.useState)(!1),d=(0,z.useRef)();return(0,z.useEffect)(()=>{if(!t)return d.current=pc({getStoreItems:()=>a.getState(),onNodeMouseDown:f=>{Ei({id:f,store:a,nodeRef:e})},onDragStart:()=>{l(!0)},onDragStop:()=>{l(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,a,e]),(0,z.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:o,domNode:e.current,isSelectable:i,nodeId:r,nodeClickDistance:s})},[n,o,t,i,e,r,s]),c}var Eb=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function kl(){let e=fe();return(0,z.useCallback)(n=>{let{nodeExtent:o,snapToGrid:r,snapGrid:i,nodesDraggable:s,onError:a,updateNodePositions:c,nodeLookup:l,nodeOrigin:d}=e.getState(),f=new Map,u=Eb(s),h=r?i[0]:5,p=r?i[1]:5,y=n.direction.x*h*n.factor,x=n.direction.y*p*n.factor;for(let[,b]of l){if(!u(b))continue;let v={x:b.internals.positionAbsolute.x+y,y:b.internals.positionAbsolute.y+x};r&&(v=sn(v,i));let{position:g,positionAbsolute:m}=oi({nodeId:b.id,nextPosition:v,nodeLookup:l,nodeExtent:o,nodeOrigin:d,onError:a});b.position=g,b.internals.positionAbsolute=m,f.set(b.id,b)}c(f)},[])}var Si=(0,z.createContext)(null),Nb=Si.Provider;Si.Consumer;var _l=()=>(0,z.useContext)(Si),Sb=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),El=(0,z.createContext)(null);function Cb({children:e}){let t=ce(Sb,he);return(0,A.jsx)(El.Provider,{value:t,children:e})}function Mb(){let e=(0,z.useContext)(El);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Ib={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Pb=(e,t,n)=>o=>{let{connectionClickStartHandle:r,connectionMode:i,connection:s}=o,{fromHandle:a,toHandle:c,isValid:l}=s;if(!a&&!r)return Ib;let d=c?.nodeId===e&&c?.id===t&&c?.type===n;return{connectingFrom:a?.nodeId===e&&a?.id===t&&a?.type===n,connectingTo:d,clickConnecting:r?.nodeId===e&&r?.id===t&&r?.type===n,isPossibleEndHandle:i===yt.Strict?a?.type!==n:e!==a?.nodeId||t!==a?.id,connectionInProcess:!!a,clickConnectionInProcess:!!r,valid:d&&l}};function Ob({type:e="source",position:t=X.Top,isValidConnection:n,isConnectable:o=!0,isConnectableStart:r=!0,isConnectableEnd:i=!0,id:s,onConnect:a,children:c,className:l,onMouseDown:d,onTouchStart:f,...u},h){let p=s||null,y=e==="target",x=fe(),b=_l(),{connectOnClick:v,noPanClassName:g,rfId:m}=Mb(),{connectingFrom:k,connectingTo:_,clickConnecting:N,isPossibleEndHandle:P,connectionInProcess:I,clickConnectionInProcess:E,valid:O}=ce(Pb(b,p,e),he);b||x.getState().onError?.("010",Ie.error010());let L=S=>{let{defaultEdgeOptions:C,onConnect:M,hasDefaultEdges:D}=x.getState(),T={...C,...S};if(D){let{edges:F,setEdges:B,onError:q}=x.getState();B(lb(T,F,{onError:q}))}M?.(T),a?.(T)},$=S=>{if(!b)return;let C=hi(S.nativeEvent);if(r&&(C&&S.button===0||!C)){let M=x.getState();Ao.onPointerDown(S.nativeEvent,{handleDomNode:S.currentTarget,autoPanOnConnect:M.autoPanOnConnect,connectionMode:M.connectionMode,connectionRadius:M.connectionRadius,domNode:M.domNode,nodeLookup:M.nodeLookup,lib:M.lib,isTarget:y,handleId:p,nodeId:b,flowId:M.rfId,panBy:M.panBy,cancelConnection:M.cancelConnection,onConnectStart:M.onConnectStart,onConnectEnd:(...D)=>x.getState().onConnectEnd?.(...D),updateConnection:M.updateConnection,onConnect:L,isValidConnection:n||((...D)=>x.getState().isValidConnection?.(...D)??!0),getTransform:()=>x.getState().transform,getFromHandle:()=>x.getState().connection.fromHandle,autoPanSpeed:M.autoPanSpeed,dragThreshold:M.connectionDragThreshold})}C?d?.(S):f?.(S)},w=S=>{let{onClickConnectStart:C,onClickConnectEnd:M,connectionClickStartHandle:D,connectionMode:T,isValidConnection:F,lib:B,rfId:q,nodeLookup:J,connection:G}=x.getState();if(!b||!D&&!r)return;if(!D){C?.(S.nativeEvent,{nodeId:b,handleId:p,handleType:e}),x.setState({connectionClickStartHandle:{nodeId:b,type:e,id:p}});return}let ee=ui(S.target),oe=n||F,{connection:U,isValid:V}=Ao.isValid(S.nativeEvent,{handle:{nodeId:b,id:p,type:e},connectionMode:T,fromNodeId:D.nodeId,fromHandleId:D.id||null,fromType:D.type,isValidConnection:oe,flowId:q,doc:ee,lib:B,nodeLookup:J});V&&U&&L(U);let Y=structuredClone(G);delete Y.inProgress,Y.toPosition=Y.toHandle?Y.toHandle.position:null,M?.(S,Y),x.setState({connectionClickStartHandle:null})};return(0,A.jsx)("div",{"data-handleid":p,"data-nodeid":b,"data-handlepos":t,"data-id":`${m}-${b}-${p}-${e}`,className:pe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",g,l,{source:!y,target:y,connectable:o,connectablestart:r,connectableend:i,clickconnecting:N,connectingfrom:k,connectingto:_,valid:O,connectionindicator:o&&(!I||P)&&(I||E?i:r)}]),onMouseDown:$,onTouchStart:$,onClick:v?w:void 0,ref:h,...u,children:c})}var dt=(0,z.memo)(bl(Ob));function Rb({data:e,isConnectable:t,sourcePosition:n=X.Bottom}){return(0,A.jsxs)(A.Fragment,{children:[e?.label,(0,A.jsx)(dt,{type:"source",position:n,isConnectable:t})]})}function Ab({data:e,isConnectable:t,targetPosition:n=X.Top,sourcePosition:o=X.Bottom}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label,(0,A.jsx)(dt,{type:"source",position:o,isConnectable:t})]})}function zb(){return null}function Db({data:e,isConnectable:t,targetPosition:n=X.Top}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label]})}var $o={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Jc={input:Rb,default:Ab,output:Db,group:zb};function Tb(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Lb=e=>{let{width:t,height:n,x:o,y:r}=on(e.nodeLookup,{filter:i=>!!i.selected});return{width:Oe(t)?t:null,height:Oe(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${o}px,${r}px)`}};function $b({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let o=fe(),{width:r,height:i,transformString:s,userSelectionActive:a}=ce(Lb,he),c=kl(),l=(0,z.useRef)(null);(0,z.useEffect)(()=>{n||l.current?.focus({preventScroll:!0})},[n]);let d=!a&&r!==null&&i!==null;if(vl({nodeRef:l,disabled:!d}),!d)return null;let f=e?h=>{let p=o.getState().nodes.filter(y=>y.selected);e(h,p)}:void 0,u=h=>{Object.prototype.hasOwnProperty.call($o,h.key)&&(h.preventDefault(),c({direction:$o[h.key],factor:h.shiftKey?4:1}))};return(0,A.jsx)("div",{className:pe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:s},children:(0,A.jsx)("div",{ref:l,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:r,height:i}})})}var el=typeof window<"u"?window:void 0,Hb=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Nl({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,paneClickDistance:a,deleteKeyCode:c,selectionKeyCode:l,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:p,panActivationKeyCode:y,zoomActivationKeyCode:x,elementsSelectable:b,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:m,panOnScrollSpeed:k,panOnScrollMode:_,zoomOnDoubleClick:N,panOnDrag:P,autoPanOnSelection:I,defaultViewport:E,translateExtent:O,minZoom:L,maxZoom:$,preventScrolling:w,onSelectionContextMenu:S,noWheelClassName:C,noPanClassName:M,disableKeyboardA11y:D,onViewportChange:T,isControlledViewport:F}){let{nodesSelectionActive:B,userSelectionActive:q}=ce(Hb,he),J=Ln(l,{target:el}),G=Ln(y,{target:el}),ee=G||P,oe=G||m,U=d&&ee!==!0,V=J||q||U;return gb({deleteKeyCode:c,multiSelectionKeyCode:p}),(0,A.jsx)(xb,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:v,zoomOnPinch:g,panOnScroll:oe,panActivationKeyPressed:G,panOnScrollSpeed:k,panOnScrollMode:_,zoomOnDoubleClick:N,panOnDrag:!J&&ee,defaultViewport:E,translateExtent:O,minZoom:L,maxZoom:$,zoomActivationKeyCode:x,preventScrolling:w,noWheelClassName:C,noPanClassName:M,onViewportChange:T,isControlledViewport:F,paneClickDistance:a,selectionOnDrag:U,children:(0,A.jsxs)(_b,{onSelectionStart:u,onSelectionEnd:h,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:o,onPaneMouseLeave:r,onPaneContextMenu:i,onPaneScroll:s,panOnDrag:ee,autoPanOnSelection:I,isSelecting:!!V,selectionMode:f,selectionKeyPressed:J,paneClickDistance:a,selectionOnDrag:U,children:[e,B&&(0,A.jsx)($b,{onSelectionContextMenu:S,noPanClassName:M,disableKeyboardA11y:D})]})})}Nl.displayName="FlowRenderer";var Vb=(0,z.memo)(Nl),Bb=e=>t=>e?ko(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function Fb(e){return ce((0,z.useCallback)(Bb(e),[e]),he)}var jb=e=>e.updateNodeInternals;function Wb(){let e=ce(jb),[t]=(0,z.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let o=new Map;n.forEach(r=>{let i=r.target.getAttribute("data-id");o.set(i,{id:i,nodeElement:r.target,force:!0})}),e(o)}));return(0,z.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function qb({node:e,nodeType:t,hasDimensions:n,resizeObserver:o}){let r=fe(),i=(0,z.useRef)(null),s=(0,z.useRef)(null),a=(0,z.useRef)(e.sourcePosition),c=(0,z.useRef)(e.targetPosition),l=(0,z.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,z.useEffect)(()=>{i.current&&!e.hidden&&(!d||s.current!==i.current)&&(s.current&&o?.unobserve(s.current),o?.observe(i.current),s.current=i.current)},[d,e.hidden]),(0,z.useEffect)(()=>()=>{s.current&&(o?.unobserve(s.current),s.current=null)},[]),(0,z.useEffect)(()=>{if(i.current){let f=l.current!==t,u=a.current!==e.sourcePosition,h=c.current!==e.targetPosition;(f||u||h)&&(l.current=t,a.current=e.sourcePosition,c.current=e.targetPosition,r.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function Yb({id:e,onClick:t,onMouseEnter:n,onMouseMove:o,onMouseLeave:r,onContextMenu:i,onDoubleClick:s,nodesDraggable:a,elementsSelectable:c,nodesConnectable:l,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:h,disableKeyboardA11y:p,rfId:y,nodeTypes:x,nodeClickDistance:b,onError:v}){let{node:g,internals:m,isParent:k}=ce(V=>{let Y=V.nodeLookup.get(e),ne=V.parentLookup.has(e);return{node:Y,internals:Y.internals,isParent:ne}},he),_=g.type||"default",N=x?.[_]||Jc[_];N===void 0&&(v?.("003",Ie.error003(_)),_="default",N=x?.default||Jc.default);let P=!!(g.draggable||a&&typeof g.draggable>"u"),I=!!(g.selectable||c&&typeof g.selectable>"u"),E=!!(g.connectable||l&&typeof g.connectable>"u"),O=!!(g.focusable||d&&typeof g.focusable>"u"),L=fe(),$=ai(g),w=qb({node:g,nodeType:_,hasDimensions:$,resizeObserver:f}),S=vl({nodeRef:w,disabled:g.hidden||!P,noDragClassName:u,handleSelector:g.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:b}),C=kl();if(g.hidden)return null;let M=Ae(g),D=Tb(g),T=I||P||t||n||o||r,F=n?V=>n(V,{...m.userNode}):void 0,B=o?V=>o(V,{...m.userNode}):void 0,q=r?V=>r(V,{...m.userNode}):void 0,J=i?V=>i(V,{...m.userNode}):void 0,G=s?V=>s(V,{...m.userNode}):void 0,ee=V=>{let{selectNodesOnDrag:Y,nodeDragThreshold:ne}=L.getState();I&&(!Y||!P||ne>0)&&Ei({id:e,store:L,nodeRef:w}),t&&t(V,{...m.userNode})},oe=V=>{if(!(fi(V.nativeEvent)||p)){if(Ur.includes(V.key)&&I){let Y=V.key==="Escape";Ei({id:e,store:L,unselect:Y,nodeRef:w})}else if(P&&g.selected&&Object.prototype.hasOwnProperty.call($o,V.key)){V.preventDefault();let{ariaLabelConfig:Y}=L.getState();L.setState({ariaLiveMessage:Y["node.a11yDescription.ariaLiveMessage"]({direction:V.key.replace("Arrow","").toLowerCase(),x:~~m.positionAbsolute.x,y:~~m.positionAbsolute.y})}),C({direction:$o[V.key],factor:V.shiftKey?4:1})}}},U=()=>{if(p||!w.current?.matches(":focus-visible"))return;let{transform:V,width:Y,height:ne,autoPanOnNodeFocus:te,setCenter:Z}=L.getState();if(!te)return;ko(new Map([[e,g]]),{x:0,y:0,width:Y,height:ne},V,!0).length>0||Z(g.position.x+M.width/2,g.position.y+M.height/2,{zoom:V[2]})};return(0,A.jsx)("div",{className:pe(["react-flow__node",`react-flow__node-${_}`,{[h]:P},g.className,{selected:g.selected,selectable:I,parent:k,draggable:P,dragging:S}]),ref:w,style:{zIndex:m.z,transform:`translate(${m.positionAbsolute.x}px,${m.positionAbsolute.y}px)`,pointerEvents:T?"all":"none",visibility:$?"visible":"hidden",...g.style,...D},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:B,onMouseLeave:q,onContextMenu:J,onClick:ee,onDoubleClick:G,onKeyDown:O?oe:void 0,tabIndex:O?0:void 0,onFocus:O?U:void 0,role:g.ariaRole??(O?"group":void 0),"aria-roledescription":"node","aria-describedby":p?void 0:`${pl}-${y}`,"aria-label":g.ariaLabel,...g.domAttributes,children:(0,A.jsx)(Nb,{value:e,children:(0,A.jsx)(N,{id:e,data:g.data,type:_,positionAbsoluteX:m.positionAbsolute.x,positionAbsoluteY:m.positionAbsolute.y,selected:g.selected??!1,selectable:I,draggable:P,deletable:g.deletable??!0,isConnectable:E,sourcePosition:g.sourcePosition,targetPosition:g.targetPosition,dragging:S,dragHandle:g.dragHandle,zIndex:m.z,parentId:g.parentId,...M})})})}var Gb=(0,z.memo)(Yb),Xb=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Sl(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,onError:r}=ce(Xb,he),i=Fb(e.onlyRenderVisibleElements),s=Wb();return(0,A.jsx)("div",{className:"react-flow__nodes",style:Bo,children:i.map(a=>(0,A.jsx)(Gb,{id:a,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:s,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:o,nodeClickDistance:e.nodeClickDistance,onError:r},a))})}Sl.displayName="NodeRenderer";var Zb=(0,z.memo)(Sl);function Kb(e){return ce((0,z.useCallback)(n=>{if(!e)return n.edges.map(r=>r.id);let o=[];if(n.width&&n.height)for(let r of n.edges){let i=n.nodeLookup.get(r.source),s=n.nodeLookup.get(r.target);i&&s&&rc({sourceNode:i,targetNode:s,width:n.width,height:n.height,transform:n.transform})&&o.push(r.id)}return o},[e]),he)}var Ub=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,A.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Qb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,A.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},tl={[en.Arrow]:Ub,[en.ArrowClosed]:Qb};function Jb(e){let t=fe();return(0,z.useMemo)(()=>Object.prototype.hasOwnProperty.call(tl,e)?tl[e]:(t.getState().onError?.("009",Ie.error009(e)),null),[e])}var ex=({id:e,type:t,color:n,width:o=12.5,height:r=12.5,markerUnits:i="strokeWidth",strokeWidth:s,orient:a="auto-start-reverse"})=>{let c=Jb(t);return c?(0,A.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${o}`,markerHeight:`${r}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:a,refX:"0",refY:"0",children:(0,A.jsx)(c,{color:n,strokeWidth:s})}):null},Cl=({defaultColor:e,rfId:t})=>{let n=ce(i=>i.edges),o=ce(i=>i.defaultEdgeOptions),r=(0,z.useMemo)(()=>ac(n,{id:t,defaultColor:e,defaultMarkerStart:o?.markerStart,defaultMarkerEnd:o?.markerEnd}),[n,o,t,e]);return r.length?(0,A.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,A.jsx)("defs",{children:r.map(i=>(0,A.jsx)(ex,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Cl.displayName="MarkerDefinitions";var tx=(0,z.memo)(Cl);function Ml({x:e,y:t,label:n,labelStyle:o,labelShowBg:r=!0,labelBgStyle:i,labelBgPadding:s=[2,4],labelBgBorderRadius:a=2,children:c,className:l,...d}){let[f,u]=(0,z.useState)({x:1,y:0,width:0,height:0}),h=pe(["react-flow__edge-textwrapper",l]),p=(0,z.useRef)(null);return(0,z.useEffect)(()=>{if(p.current){let y=p.current.getBBox();u({x:y.x,y:y.y,width:y.width,height:y.height})}},[n]),n?(0,A.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:h,visibility:f.width?"visible":"hidden",...d,children:[r&&(0,A.jsx)("rect",{width:f.width+2*s[0],x:-s[0],y:-s[1],height:f.height+2*s[1],className:"react-flow__edge-textbg",style:i,rx:a,ry:a}),(0,A.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:p,style:o,children:n}),c]}):null}Ml.displayName="EdgeText";var nx=(0,z.memo)(Ml);function Vt({path:e,labelX:t,labelY:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c,interactionWidth:l=20,...d}){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("path",{...d,d:e,fill:"none",className:pe(["react-flow__edge-path",d.className])}),l?(0,A.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:l,className:"react-flow__edge-interaction"}):null,o&&Oe(t)&&Oe(n)?(0,A.jsx)(nx,{x:t,y:n,label:o,labelStyle:r,labelShowBg:i,labelBgStyle:s,labelBgPadding:a,labelBgBorderRadius:c}):null]})}function nl({pos:e,x1:t,y1:n,x2:o,y2:r}){return e===X.Left||e===X.Right?[.5*(t+o),n]:[t,.5*(n+r)]}function Il({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:o,targetY:r,targetPosition:i=X.Top}){let[s,a]=nl({pos:n,x1:e,y1:t,x2:o,y2:r}),[c,l]=nl({pos:i,x1:o,y1:r,x2:e,y2:t}),[d,f,u,h]=Co({sourceX:e,sourceY:t,targetX:o,targetY:r,sourceControlX:s,sourceControlY:a,targetControlX:c,targetControlY:l});return[`M${e},${t} C${s},${a} ${c},${l} ${o},${r}`,d,f,u,h]}function Pl(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s,targetPosition:a,label:c,labelStyle:l,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:b})=>{let[v,g,m]=Il({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a}),k=e.isInternal?void 0:t;return(0,A.jsx)(Vt,{id:k,path:v,labelX:g,labelY:m,label:c,labelStyle:l,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:b})})}var ox=Pl({isInternal:!1}),Ol=Pl({isInternal:!0});ox.displayName="SimpleBezierEdge";Ol.displayName="SimpleBezierEdgeInternal";function Rl(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:h=X.Bottom,targetPosition:p=X.Top,markerEnd:y,markerStart:x,pathOptions:b,interactionWidth:v})=>{let[g,m,k]=Tn({sourceX:n,sourceY:o,sourcePosition:h,targetX:r,targetY:i,targetPosition:p,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),_=e.isInternal?void 0:t;return(0,A.jsx)(Vt,{id:_,path:g,labelX:m,labelY:k,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:y,markerStart:x,interactionWidth:v})})}var Al=Rl({isInternal:!1}),zl=Rl({isInternal:!0});Al.displayName="SmoothStepEdge";zl.displayName="SmoothStepEdgeInternal";function Dl(e){return(0,z.memo)(({id:t,...n})=>{let o=e.isInternal?void 0:t;return(0,A.jsx)(Al,{...n,id:o,pathOptions:(0,z.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var rx=Dl({isInternal:!1}),Tl=Dl({isInternal:!0});rx.displayName="StepEdge";Tl.displayName="StepEdgeInternal";function Ll(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:p,interactionWidth:y})=>{let[x,b,v]=Io({sourceX:n,sourceY:o,targetX:r,targetY:i}),g=e.isInternal?void 0:t;return(0,A.jsx)(Vt,{id:g,path:x,labelX:b,labelY:v,label:s,labelStyle:a,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:p,interactionWidth:y})})}var ix=Ll({isInternal:!1}),$l=Ll({isInternal:!0});ix.displayName="StraightEdge";$l.displayName="StraightEdgeInternal";function Hl(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:o,targetX:r,targetY:i,sourcePosition:s=X.Bottom,targetPosition:a=X.Top,label:c,labelStyle:l,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,pathOptions:b,interactionWidth:v})=>{let[g,m,k]=Mo({sourceX:n,sourceY:o,sourcePosition:s,targetX:r,targetY:i,targetPosition:a,curvature:b?.curvature}),_=e.isInternal?void 0:t;return(0,A.jsx)(Vt,{id:_,path:g,labelX:m,labelY:k,label:c,labelStyle:l,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:v})})}var sx=Hl({isInternal:!1}),Vl=Hl({isInternal:!0});sx.displayName="BezierEdge";Vl.displayName="BezierEdgeInternal";var ol={default:Vl,straight:$l,step:Tl,smoothstep:zl,simplebezier:Ol},rl={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ax=(e,t,n)=>n===X.Left?e-t:n===X.Right?e+t:e,cx=(e,t,n)=>n===X.Top?e-t:n===X.Bottom?e+t:e,il="react-flow__edgeupdater";function sl({position:e,centerX:t,centerY:n,radius:o=10,onMouseDown:r,onMouseEnter:i,onMouseOut:s,type:a}){return(0,A.jsx)("circle",{onMouseDown:r,onMouseEnter:i,onMouseOut:s,className:pe([il,`${il}-${a}`]),cx:ax(t,o,e),cy:cx(n,o,e),r:o,stroke:"transparent",fill:"transparent"})}function lx({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:o,sourceY:r,targetX:i,targetY:s,sourcePosition:a,targetPosition:c,onReconnect:l,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:h}){let p=fe(),y=(m,k)=>{if(m.button!==0)return;let{autoPanOnConnect:_,domNode:N,connectionMode:P,connectionRadius:I,lib:E,onConnectStart:O,cancelConnection:L,nodeLookup:$,rfId:w,panBy:S,updateConnection:C}=p.getState(),M=k.type==="target",D=(B,q)=>{u(!1),f?.(B,n,k.type,q)},T=B=>l?.(n,B),F=(B,q)=>{u(!0),d?.(m,n,k.type),O?.(B,q)};Ao.onPointerDown(m.nativeEvent,{autoPanOnConnect:_,connectionMode:P,connectionRadius:I,domNode:N,handleId:k.id,nodeId:k.nodeId,nodeLookup:$,isTarget:M,edgeUpdaterType:k.type,lib:E,flowId:w,cancelConnection:L,panBy:S,isValidConnection:(...B)=>p.getState().isValidConnection?.(...B)??!0,onConnect:T,onConnectStart:F,onConnectEnd:(...B)=>p.getState().onConnectEnd?.(...B),onReconnectEnd:D,updateConnection:C,getTransform:()=>p.getState().transform,getFromHandle:()=>p.getState().connection.fromHandle,dragThreshold:p.getState().connectionDragThreshold,handleDomNode:m.currentTarget})},x=m=>y(m,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),b=m=>y(m,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),v=()=>h(!0),g=()=>h(!1);return(0,A.jsxs)(A.Fragment,{children:[(e===!0||e==="source")&&(0,A.jsx)(sl,{position:a,centerX:o,centerY:r,radius:t,onMouseDown:x,onMouseEnter:v,onMouseOut:g,type:"source"}),(e===!0||e==="target")&&(0,A.jsx)(sl,{position:c,centerX:i,centerY:s,radius:t,onMouseDown:b,onMouseEnter:v,onMouseOut:g,type:"target"})]})}function dx({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:o,onClick:r,onDoubleClick:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:l,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,rfId:p,edgeTypes:y,noPanClassName:x,onError:b,disableKeyboardA11y:v}){let g=ce(Z=>Z.edgeLookup.get(e)),m=ce(Z=>Z.defaultEdgeOptions);g=m?{...m,...g}:g;let k=g.type||"default",_=y?.[k]||ol[k];_===void 0&&(b?.("011",Ie.error011(k)),k="default",_=y?.default||ol.default);let N=!!(g.focusable||t&&typeof g.focusable>"u"),P=typeof f<"u"&&(g.reconnectable||n&&typeof g.reconnectable>"u"),I=!!(g.selectable||o&&typeof g.selectable>"u"),E=(0,z.useRef)(null),[O,L]=(0,z.useState)(!1),[$,w]=(0,z.useState)(!1),S=fe(),{zIndex:C=g.zIndex,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q}=ce((0,z.useCallback)(Z=>{let K=Z.nodeLookup.get(g.source),ie=Z.nodeLookup.get(g.target);if(!K||!ie)return rl;let se=sc({id:e,sourceNode:K,targetNode:ie,sourceHandle:g.sourceHandle||null,targetHandle:g.targetHandle||null,connectionMode:Z.connectionMode,onError:b}),de=oc({selected:g.selected,zIndex:g.zIndex,sourceNode:K,targetNode:ie,elevateOnSelect:Z.elevateEdgesOnSelect,zIndexMode:Z.zIndexMode});return{...se||rl,zIndex:de}},[g.source,g.target,g.sourceHandle,g.targetHandle,g.selected,g.zIndex,b]),he),J=(0,z.useMemo)(()=>g.markerStart?`url('#${Po(g.markerStart,p)}')`:void 0,[g.markerStart,p]),G=(0,z.useMemo)(()=>g.markerEnd?`url('#${Po(g.markerEnd,p)}')`:void 0,[g.markerEnd,p]);if(g.hidden||M===null||D===null||T===null||F===null)return null;let ee=Z=>{let{addSelectedEdges:K,unselectNodesAndEdges:ie,multiSelectionActive:se}=S.getState();I&&(S.setState({nodesSelectionActive:!1}),g.selected&&se?(ie({nodes:[],edges:[g]}),E.current?.blur()):K([e])),r&&r(Z,g)},oe=i?Z=>{i(Z,{...g})}:void 0,U=s?Z=>{s(Z,{...g})}:void 0,V=a?Z=>{a(Z,{...g})}:void 0,Y=c?Z=>{c(Z,{...g})}:void 0,ne=l?Z=>{l(Z,{...g})}:void 0,te=Z=>{if(!v&&Ur.includes(Z.key)&&I){let{unselectNodesAndEdges:K,addSelectedEdges:ie}=S.getState();Z.key==="Escape"?(E.current?.blur(),K({edges:[g]})):ie([e])}};return(0,A.jsx)("svg",{style:{zIndex:C},children:(0,A.jsxs)("g",{className:pe(["react-flow__edge",`react-flow__edge-${k}`,g.className,x,{selected:g.selected,animated:g.animated,inactive:!I&&!r,updating:O,selectable:I}]),onClick:ee,onDoubleClick:oe,onContextMenu:U,onMouseEnter:V,onMouseMove:Y,onMouseLeave:ne,onKeyDown:N?te:void 0,tabIndex:N?0:void 0,role:g.ariaRole??(N?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":g.ariaLabel===null?void 0:g.ariaLabel||`Edge from ${g.source} to ${g.target}`,"aria-describedby":N?`${ml}-${p}`:void 0,ref:E,...g.domAttributes,children:[!$&&(0,A.jsx)(_,{id:e,source:g.source,target:g.target,type:g.type,selected:g.selected,animated:g.animated,selectable:I,deletable:g.deletable??!0,label:g.label,labelStyle:g.labelStyle,labelShowBg:g.labelShowBg,labelBgStyle:g.labelBgStyle,labelBgPadding:g.labelBgPadding,labelBgBorderRadius:g.labelBgBorderRadius,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q,data:g.data,style:g.style,sourceHandleId:g.sourceHandle,targetHandleId:g.targetHandle,markerStart:J,markerEnd:G,pathOptions:"pathOptions"in g?g.pathOptions:void 0,interactionWidth:g.interactionWidth}),P&&(0,A.jsx)(lx,{edge:g,isReconnectable:P,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q,setUpdateHover:L,setReconnecting:w})]})})}var ux=(0,z.memo)(dx),fx=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Bl({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:o,noPanClassName:r,onReconnect:i,onEdgeContextMenu:s,onEdgeMouseEnter:a,onEdgeMouseMove:c,onEdgeMouseLeave:l,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:h,onReconnectEnd:p,disableKeyboardA11y:y}){let{edgesFocusable:x,edgesReconnectable:b,elementsSelectable:v,onError:g}=ce(fx,he),m=Kb(t);return(0,A.jsxs)("div",{className:"react-flow__edges",children:[(0,A.jsx)(tx,{defaultColor:e,rfId:n}),m.map(k=>(0,A.jsx)(ux,{id:k,edgesFocusable:x,edgesReconnectable:b,elementsSelectable:v,noPanClassName:r,onReconnect:i,onContextMenu:s,onMouseEnter:a,onMouseMove:c,onMouseLeave:l,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:h,onReconnectEnd:p,rfId:n,onError:g,edgeTypes:o,disableKeyboardA11y:y},k))]})}Bl.displayName="EdgeRenderer";var hx=(0,z.memo)(Bl),al=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function px({children:e}){let t=fe(),n=(0,z.useRef)(null),[o]=(0,z.useState)(()=>t.getState().transform);return xl(()=>{let r=null,i=()=>{let s=t.getState().transform;r&&s[0]===r[0]&&s[1]===r[1]&&s[2]===r[2]||(r=s,n.current&&(n.current.style.transform=al(s)))};return i(),t.subscribe(i)},[t]),(0,A.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:al(o)},children:e})}function mx(e){let t=$n(),n=(0,z.useRef)(!1);(0,z.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var gx=e=>e.panZoom?.syncViewport;function yx(e){let t=ce(gx),n=fe();return(0,z.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function cl(e){return e.connection.inProgress?{...e.connection,to:an(e.connection.to,e.transform)}:{...e.connection}}function bx(e){return e?n=>{let o=cl(n);return e(o)}:cl}function xx(e){let t=bx(e);return ce(t,he)}var wx=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function vx({containerStyle:e,style:t,type:n,component:o}){let{nodesConnectable:r,width:i,height:s,isValid:a,inProgress:c}=ce(wx,he);return!(i&&r&&c)?null:(0,A.jsx)("svg",{style:e,width:i,height:s,className:"react-flow__connectionline react-flow__container",children:(0,A.jsx)("g",{className:pe(["react-flow__connection",di(a)]),children:(0,A.jsx)(Fl,{style:t,type:n,CustomComponent:o,isValid:a})})})}var Fl=({style:e,type:t=Ke.Bezier,CustomComponent:n,isValid:o})=>{let{inProgress:r,from:i,fromNode:s,fromHandle:a,fromPosition:c,to:l,toNode:d,toHandle:f,toPosition:u,pointer:h}=xx();if(!r)return;if(n)return(0,A.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:s,fromHandle:a,fromX:i.x,fromY:i.y,toX:l.x,toY:l.y,fromPosition:c,toPosition:u,connectionStatus:di(o),toNode:d,toHandle:f,pointer:h});let p="",y={sourceX:i.x,sourceY:i.y,sourcePosition:c,targetX:l.x,targetY:l.y,targetPosition:u};switch(t){case Ke.Bezier:[p]=Mo(y);break;case Ke.SimpleBezier:[p]=Il(y);break;case Ke.Step:[p]=Tn({...y,borderRadius:0});break;case Ke.SmoothStep:[p]=Tn(y);break;default:[p]=Io(y)}return(0,A.jsx)("path",{d:p,fill:"none",className:"react-flow__connection-path",style:e})};Fl.displayName="ConnectionLine";var kx={};function ll(e=kx){let t=(0,z.useRef)(e),n=fe();(0,z.useEffect)(()=>{},[e])}function _x(){let e=fe(),t=(0,z.useRef)(!1);(0,z.useEffect)(()=>{},[])}function jl({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:o,onEdgeClick:r,onNodeDoubleClick:i,onEdgeDoubleClick:s,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:l,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:h,connectionLineType:p,connectionLineStyle:y,connectionLineComponent:x,connectionLineContainerStyle:b,selectionKeyCode:v,selectionOnDrag:g,selectionMode:m,multiSelectionKeyCode:k,panActivationKeyCode:_,zoomActivationKeyCode:N,deleteKeyCode:P,onlyRenderVisibleElements:I,elementsSelectable:E,defaultViewport:O,translateExtent:L,minZoom:$,maxZoom:w,preventScrolling:S,defaultMarkerColor:C,zoomOnScroll:M,zoomOnPinch:D,panOnScroll:T,panOnScrollSpeed:F,panOnScrollMode:B,zoomOnDoubleClick:q,panOnDrag:J,autoPanOnSelection:G,onPaneClick:ee,onPaneMouseEnter:oe,onPaneMouseMove:U,onPaneMouseLeave:V,onPaneScroll:Y,onPaneContextMenu:ne,paneClickDistance:te,nodeClickDistance:Z,onEdgeContextMenu:K,onEdgeMouseEnter:ie,onEdgeMouseMove:se,onEdgeMouseLeave:de,reconnectRadius:xe,onReconnect:Je,onReconnectStart:je,onReconnectEnd:We,noDragClassName:et,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,nodeExtent:Te,rfId:tt,viewport:nt,onViewportChange:Et,nodesDraggable:tr}){return ll(e),ll(t),_x(),mx(n),yx(nt),(0,A.jsx)(Vb,{onPaneClick:ee,onPaneMouseEnter:oe,onPaneMouseMove:U,onPaneMouseLeave:V,onPaneContextMenu:ne,onPaneScroll:Y,paneClickDistance:te,deleteKeyCode:P,selectionKeyCode:v,selectionOnDrag:g,selectionMode:m,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:k,panActivationKeyCode:_,zoomActivationKeyCode:N,elementsSelectable:E,zoomOnScroll:M,zoomOnPinch:D,zoomOnDoubleClick:q,panOnScroll:T,panOnScrollSpeed:F,panOnScrollMode:B,panOnDrag:J,autoPanOnSelection:G,defaultViewport:O,translateExtent:L,minZoom:$,maxZoom:w,onSelectionContextMenu:f,preventScrolling:S,noDragClassName:et,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,onViewportChange:Et,isControlledViewport:!!nt,children:(0,A.jsxs)(px,{children:[(0,A.jsx)(hx,{edgeTypes:t,onEdgeClick:r,onEdgeDoubleClick:s,onReconnect:Je,onReconnectStart:je,onReconnectEnd:We,onlyRenderVisibleElements:I,onEdgeContextMenu:K,onEdgeMouseEnter:ie,onEdgeMouseMove:se,onEdgeMouseLeave:de,reconnectRadius:xe,defaultMarkerColor:C,noPanClassName:kt,disableKeyboardA11y:_t,rfId:tt}),(0,A.jsx)(vx,{style:y,type:p,component:x,containerStyle:b}),(0,A.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,A.jsx)(Zb,{nodeTypes:e,onNodeClick:o,onNodeDoubleClick:i,onNodeMouseEnter:a,onNodeMouseMove:c,onNodeMouseLeave:l,onNodeContextMenu:d,nodeClickDistance:Z,onlyRenderVisibleElements:I,noPanClassName:kt,noDragClassName:et,disableKeyboardA11y:_t,nodeExtent:Te,rfId:tt,nodesDraggable:tr}),(0,A.jsx)("div",{className:"react-flow__viewport-portal"})]})})}jl.displayName="GraphView";var Ex=(0,z.memo)(jl),Nx=si("React Flow","https://reactflow.dev/"),dl=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c=.5,maxZoom:l=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let h=new Map,p=new Map,y=new Map,x=new Map,b=o??t??[],v=n??e??[],g=d??[0,0],m=f??nn;xi(y,x,b);let{nodesInitialized:k}=Oo(v,h,p,{nodeOrigin:g,nodeExtent:m,zIndexMode:u}),_=[0,0,1];if(s&&r&&i){let N=on(h,{filter:O=>!!((O.width||O.initialWidth)&&(O.height||O.initialHeight))}),{x:P,y:I,zoom:E}=Dn(N,r,i,c,l,a?.padding??.1);_=[P,I,E]}return{rfId:"1",width:r??0,height:i??0,transform:_,nodes:v,nodesInitialized:k,nodeLookup:h,parentLookup:p,edges:b,edgeLookup:x,connectionLookup:y,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:o!==void 0,panZoom:null,minZoom:c,maxZoom:l,translateExtent:nn,nodeExtent:m,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:yt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:g,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:s??!1,fitViewOptions:a,fitViewResolver:null,connection:{...Jr},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:Nx,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Qr,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Sx=({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Hc((h,p)=>{async function y(){let{nodeLookup:x,panZoom:b,fitViewOptions:v,fitViewResolver:g,width:m,height:k,minZoom:_,maxZoom:N}=p();b&&(await Ua({nodes:x,width:m,height:k,panZoom:b,minZoom:_,maxZoom:N},v),g?.resolve(!0),h({fitViewResolver:null}))}return{...dl({nodes:e,edges:t,width:r,height:i,fitView:s,fitViewOptions:a,minZoom:c,maxZoom:l,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:o,zIndexMode:u}),setNodes:x=>{let{nodeLookup:b,parentLookup:v,nodeOrigin:g,nodeExtent:m,elevateNodesOnSelect:k,fitViewQueued:_,zIndexMode:N,nodesSelectionActive:P}=p(),{nodesInitialized:I,hasSelectedNodes:E}=Oo(x,b,v,{nodeOrigin:g,nodeExtent:m,elevateNodesOnSelect:k,checkEquality:!0,zIndexMode:N}),O=P&&E;_&&I?(y(),h({nodes:x,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:O})):h({nodes:x,nodesInitialized:I,nodesSelectionActive:O})},setEdges:x=>{let{connectionLookup:b,edgeLookup:v}=p();xi(b,v,x),h({edges:x})},setDefaultNodesAndEdges:(x,b)=>{if(x){let{setNodes:v}=p();v(x),h({hasDefaultNodes:!0})}if(b){let{setEdges:v}=p();v(b),h({hasDefaultEdges:!0})}},updateNodeInternals:x=>{let{triggerNodeChanges:b,nodeLookup:v,parentLookup:g,domNode:m,nodeOrigin:k,nodeExtent:_,debug:N,fitViewQueued:P,zIndexMode:I}=p(),{changes:E,updatedInternals:O}=uc(x,v,g,m,k,_,I);O&&(lc(v,g,{nodeOrigin:k,nodeExtent:_,zIndexMode:I}),P?(y(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),E?.length>0&&(N&&console.log("React Flow: trigger node changes",E),b?.(E)))},updateNodePositions:(x,b=!1)=>{let v=[],g=[],{nodeLookup:m,triggerNodeChanges:k,connection:_,updateConnection:N,onNodesChangeMiddlewareMap:P}=p();for(let[I,E]of x){let O=m.get(I),L=!!(O?.expandParent&&O?.parentId&&E?.position),$={id:I,type:"position",position:L?{x:Math.max(0,E.position.x),y:Math.max(0,E.position.y)}:E.position,dragging:b};if(O&&_.inProgress&&_.fromNode.id===O.id){let w=bt(O,_.fromHandle,X.Left,!0);N({..._,from:w})}L&&O.parentId&&v.push({id:I,parentId:O.parentId,rect:{...E.internals.positionAbsolute,width:E.measured.width??0,height:E.measured.height??0}}),g.push($)}if(v.length>0){let{parentLookup:I,nodeOrigin:E}=p(),O=Ro(v,m,I,E);g.push(...O)}for(let I of P.values())g=I(g);k(g)},triggerNodeChanges:x=>{let{onNodesChange:b,setNodes:v,nodes:g,hasDefaultNodes:m,debug:k}=p();if(x?.length){if(m){let _=Ni(x,g);v(_)}k&&console.log("React Flow: trigger node changes",x),b?.(x)}},triggerEdgeChanges:x=>{let{onEdgesChange:b,setEdges:v,edges:g,hasDefaultEdges:m,debug:k}=p();if(x?.length){if(m){let _=ab(x,g);v(_)}k&&console.log("React Flow: trigger edge changes",x),b?.(x)}},addSelectedNodes:x=>{let{multiSelectionActive:b,edgeLookup:v,nodeLookup:g,triggerNodeChanges:m,triggerEdgeChanges:k}=p();if(b){let _=x.map(N=>Ht(N,!0));m(_);return}m(dn(g,new Set([...x]))),k(dn(v))},addSelectedEdges:x=>{let{multiSelectionActive:b,edgeLookup:v,nodeLookup:g,triggerNodeChanges:m,triggerEdgeChanges:k}=p();if(b){let _=x.map(N=>Ht(N,!0));k(_);return}k(dn(v,new Set([...x]))),m(dn(g,new Set))},unselectNodesAndEdges:({nodes:x,edges:b}={})=>{let{edges:v,nodes:g,nodeLookup:m,triggerNodeChanges:k,triggerEdgeChanges:_}=p(),N=x||g,P=b||v,I=[];for(let O of N)O.selected&&I.push(Ht(O.id,!1));let E=[];for(let O of P)O.selected&&E.push(Ht(O.id,!1));k(I),_(E)},setMinZoom:x=>{let{panZoom:b,maxZoom:v}=p();b?.setScaleExtent([x,v]),h({minZoom:x})},setMaxZoom:x=>{let{panZoom:b,minZoom:v}=p();b?.setScaleExtent([v,x]),h({maxZoom:x})},setTranslateExtent:x=>{p().panZoom?.setTranslateExtent(x),h({translateExtent:x})},resetSelectedElements:()=>{let{edges:x,nodes:b,triggerNodeChanges:v,triggerEdgeChanges:g,elementsSelectable:m}=p();if(!m)return;let k=b.reduce((N,P)=>P.selected?[...N,Ht(P.id,!1)]:N,[]),_=x.reduce((N,P)=>P.selected?[...N,Ht(P.id,!1)]:N,[]);v(k),g(_)},setNodeExtent:x=>{let{nodes:b,nodeLookup:v,parentLookup:g,nodeOrigin:m,elevateNodesOnSelect:k,nodeExtent:_,zIndexMode:N}=p();x[0][0]===_[0][0]&&x[0][1]===_[0][1]&&x[1][0]===_[1][0]&&x[1][1]===_[1][1]||(Oo(b,v,g,{nodeOrigin:m,nodeExtent:x,elevateNodesOnSelect:k,checkEquality:!1,zIndexMode:N}),h({nodeExtent:x}))},panBy:x=>{let{transform:b,width:v,height:g,panZoom:m,translateExtent:k}=p();return fc({delta:x,panZoom:m,transform:b,translateExtent:k,width:v,height:g})},setCenter:async(x,b,v)=>{let{width:g,height:m,maxZoom:k,panZoom:_}=p();if(!_)return!1;let N=typeof v?.zoom<"u"?v.zoom:k;return await _.setViewport({x:g/2-x*N,y:m/2-b*N,zoom:N},{duration:v?.duration,ease:v?.ease,interpolate:v?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Jr}})},updateConnection:x=>{h({connection:x})},reset:()=>h({...dl()})}},Object.is);function Ci({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:o,initialWidth:r,initialHeight:i,initialMinZoom:s,initialMaxZoom:a,initialFitViewOptions:c,fitView:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:h}){let[p]=(0,z.useState)(()=>Sx({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,width:r,height:i,fitView:l,minZoom:s,maxZoom:a,fitViewOptions:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,A.jsx)(B0,{value:p,children:(0,A.jsx)(fb,{children:(0,A.jsx)(Cb,{children:h})})})}function Cx({children:e,nodes:t,edges:n,defaultNodes:o,defaultEdges:r,width:i,height:s,fitView:a,fitViewOptions:c,minZoom:l,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h}){return(0,z.useContext)(Ho)?(0,A.jsx)(A.Fragment,{children:e}):(0,A.jsx)(Ci,{initialNodes:t,initialEdges:n,defaultNodes:o,defaultEdges:r,initialWidth:i,initialHeight:s,fitView:a,initialFitViewOptions:c,initialMinZoom:l,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h,children:e})}var Mx={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Ix({nodes:e,edges:t,defaultNodes:n,defaultEdges:o,className:r,nodeTypes:i,edgeTypes:s,onNodeClick:a,onEdgeClick:c,onInit:l,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:h,onConnectStart:p,onConnectEnd:y,onClickConnectStart:x,onClickConnectEnd:b,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:m,onNodeContextMenu:k,onNodeDoubleClick:_,onNodeDragStart:N,onNodeDrag:P,onNodeDragStop:I,onNodesDelete:E,onEdgesDelete:O,onDelete:L,onSelectionChange:$,onSelectionDragStart:w,onSelectionDrag:S,onSelectionDragStop:C,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:T,onBeforeDelete:F,connectionMode:B,connectionLineType:q=Ke.Bezier,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,deleteKeyCode:oe="Backspace",selectionKeyCode:U="Shift",selectionOnDrag:V=!1,selectionMode:Y=Dt.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:te=cn()?"Meta":"Control",zoomActivationKeyCode:Z=cn()?"Meta":"Control",snapToGrid:K,snapGrid:ie,onlyRenderVisibleElements:se=!1,selectNodesOnDrag:de,nodesDraggable:xe,autoPanOnNodeFocus:Je,nodesConnectable:je,nodesFocusable:We,nodeOrigin:et=gl,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t=!0,defaultViewport:Te=eb,minZoom:tt=.5,maxZoom:nt=2,translateExtent:Et=nn,preventScrolling:tr=!0,nodeExtent:nr,defaultMarkerColor:Lf="#b1b1b7",zoomOnScroll:$f=!0,zoomOnPinch:Hf=!0,panOnScroll:Vf=!1,panOnScrollSpeed:Bf=.5,panOnScrollMode:Ff=lt.Free,zoomOnDoubleClick:jf=!0,panOnDrag:Wf=!0,onPaneClick:qf,onPaneMouseEnter:Yf,onPaneMouseMove:Gf,onPaneMouseLeave:Xf,onPaneScroll:Zf,onPaneContextMenu:Kf,paneClickDistance:Uf=1,nodeClickDistance:Qf=0,children:Jf,onReconnect:eh,onReconnectStart:th,onReconnectEnd:nh,onEdgeContextMenu:oh,onEdgeDoubleClick:rh,onEdgeMouseEnter:ih,onEdgeMouseMove:sh,onEdgeMouseLeave:ah,reconnectRadius:ch=10,onNodesChange:lh,onEdgesChange:dh,noDragClassName:uh="nodrag",noWheelClassName:fh="nowheel",noPanClassName:fs="nopan",fitView:hs,fitViewOptions:ps,connectOnClick:hh,attributionPosition:ph,proOptions:mh,defaultEdgeOptions:gh,elevateNodesOnSelect:yh=!0,elevateEdgesOnSelect:bh=!1,disableKeyboardA11y:ms=!1,autoPanOnConnect:xh,autoPanOnNodeDrag:wh,autoPanOnSelection:vh=!0,autoPanSpeed:kh,connectionRadius:_h,isValidConnection:Eh,onError:Nh,style:Sh,id:gs,nodeDragThreshold:Ch,connectionDragThreshold:Mh,viewport:Ih,onViewportChange:Ph,width:Oh,height:Rh,colorMode:Ah="light",debug:zh,onScroll:ys,ariaLabelConfig:Dh,zIndexMode:bs="basic",...Th},Lh){let or=gs||"1",$h=rb(Ah),Hh=(0,z.useCallback)(xs=>{xs.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ys?.(xs)},[ys]);return(0,A.jsx)("div",{"data-testid":"rf__wrapper",...Th,onScroll:Hh,style:{...Sh,...Mx},ref:Lh,className:pe(["react-flow",r,$h]),id:gs,role:"application",children:(0,A.jsxs)(Cx,{nodes:e,edges:t,width:Oh,height:Rh,fitView:hs,fitViewOptions:ps,minZoom:tt,maxZoom:nt,nodeOrigin:et,nodeExtent:nr,zIndexMode:bs,children:[(0,A.jsx)(ob,{nodes:e,edges:t,defaultNodes:n,defaultEdges:o,onConnect:h,onConnectStart:p,onConnectEnd:y,onClickConnectStart:x,onClickConnectEnd:b,nodesDraggable:xe,autoPanOnNodeFocus:Je,nodesConnectable:je,nodesFocusable:We,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t,elevateNodesOnSelect:yh,elevateEdgesOnSelect:bh,minZoom:tt,maxZoom:nt,nodeExtent:nr,onNodesChange:lh,onEdgesChange:dh,snapToGrid:K,snapGrid:ie,connectionMode:B,translateExtent:Et,connectOnClick:hh,defaultEdgeOptions:gh,fitView:hs,fitViewOptions:ps,onNodesDelete:E,onEdgesDelete:O,onDelete:L,onNodeDragStart:N,onNodeDrag:P,onNodeDragStop:I,onSelectionDrag:S,onSelectionDragStart:w,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:fs,nodeOrigin:et,rfId:or,autoPanOnConnect:xh,autoPanOnNodeDrag:wh,autoPanSpeed:kh,onError:Nh,connectionRadius:_h,isValidConnection:Eh,selectNodesOnDrag:de,nodeDragThreshold:Ch,connectionDragThreshold:Mh,onBeforeDelete:F,debug:zh,ariaLabelConfig:Dh,zIndexMode:bs}),(0,A.jsx)(Ex,{onInit:l,onNodeClick:a,onEdgeClick:c,onNodeMouseEnter:v,onNodeMouseMove:g,onNodeMouseLeave:m,onNodeContextMenu:k,onNodeDoubleClick:_,nodeTypes:i,edgeTypes:s,connectionLineType:q,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,selectionKeyCode:U,selectionOnDrag:V,selectionMode:Y,deleteKeyCode:oe,multiSelectionKeyCode:te,panActivationKeyCode:ne,zoomActivationKeyCode:Z,onlyRenderVisibleElements:se,defaultViewport:Te,translateExtent:Et,minZoom:tt,maxZoom:nt,preventScrolling:tr,zoomOnScroll:$f,zoomOnPinch:Hf,zoomOnDoubleClick:jf,panOnScroll:Vf,panOnScrollSpeed:Bf,panOnScrollMode:Ff,panOnDrag:Wf,autoPanOnSelection:vh,onPaneClick:qf,onPaneMouseEnter:Yf,onPaneMouseMove:Gf,onPaneMouseLeave:Xf,onPaneScroll:Zf,onPaneContextMenu:Kf,paneClickDistance:Uf,nodeClickDistance:Qf,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:T,onReconnect:eh,onReconnectStart:th,onReconnectEnd:nh,onEdgeContextMenu:oh,onEdgeDoubleClick:rh,onEdgeMouseEnter:ih,onEdgeMouseMove:sh,onEdgeMouseLeave:ah,reconnectRadius:ch,defaultMarkerColor:Lf,noDragClassName:uh,noWheelClassName:fh,noPanClassName:fs,rfId:or,disableKeyboardA11y:ms,nodeExtent:nr,viewport:Ih,onViewportChange:Ph,nodesDraggable:xe}),(0,A.jsx)(J0,{onSelectionChange:$}),Jf,(0,A.jsx)(X0,{proOptions:mh,position:ph}),(0,A.jsx)(G0,{rfId:or,disableKeyboardA11y:ms})]})})}var Wl=bl(Ix),Px=e=>e.domNode?.querySelector(".react-flow__edgelabel-renderer");function ql({children:e}){let t=ce(Px);return t?(0,fl.createPortal)(e,t):null}var OE=Ie.error014();function Ox({dimensions:e,lineWidth:t,variant:n,className:o}){return(0,A.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:pe(["react-flow__background-pattern",n,o])})}function Rx({radius:e,className:t}){return(0,A.jsx)("circle",{cx:e,cy:e,r:e,className:pe(["react-flow__background-pattern","dots",t])})}var Ue;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ue||(Ue={}));var Ax={[Ue.Dots]:1,[Ue.Lines]:1,[Ue.Cross]:6},zx=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Yl({id:e,variant:t=Ue.Dots,gap:n=20,size:o,lineWidth:r=1,offset:i=0,color:s,bgColor:a,style:c,className:l,patternClassName:d}){let f=(0,z.useRef)(null),{transform:u,patternId:h}=ce(zx,he),p=o||Ax[t],y=t===Ue.Dots,x=t===Ue.Cross,b=Array.isArray(n)?n:[n,n],v=[b[0]*u[2]||1,b[1]*u[2]||1],g=p*u[2],m=Array.isArray(i)?i:[i,i],k=x?[g,g]:v,_=[m[0]*u[2]+k[0]/2,m[1]*u[2]+k[1]/2],N=`${h}${e||""}`;return(0,A.jsxs)("svg",{className:pe(["react-flow__background",l]),style:{...c,...Bo,"--xy-background-color-props":a,"--xy-background-pattern-color-props":s},ref:f,"data-testid":"rf__background",children:[(0,A.jsx)("pattern",{id:N,x:u[0]%v[0],y:u[1]%v[1],width:v[0],height:v[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${_[0]},-${_[1]})`,children:y?(0,A.jsx)(Rx,{radius:g/2,className:d}):(0,A.jsx)(Ox,{dimensions:k,lineWidth:r,variant:t,className:d})}),(0,A.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${N})`})]})}Yl.displayName="Background";var Gl=(0,z.memo)(Yl);function Dx(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,A.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Tx(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,A.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Lx(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,A.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function $x(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,A.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Hx(){return(0,A.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,A.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Lo({children:e,className:t,...n}){return(0,A.jsx)("button",{type:"button",className:pe(["react-flow__controls-button",t]),...n,children:e})}var Vx=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Xl({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:o=!0,fitViewOptions:r,onZoomIn:i,onZoomOut:s,onFitView:a,onInteractiveChange:c,className:l,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":h}){let p=fe(),{isInteractive:y,minZoomReached:x,maxZoomReached:b,ariaLabelConfig:v}=ce(Vx,he),{zoomIn:g,zoomOut:m,fitView:k}=$n(),_=()=>{g(),i?.()},N=()=>{m(),s?.()},P=()=>{k(r),a?.()},I=()=>{p.setState({nodesDraggable:!y,nodesConnectable:!y,elementsSelectable:!y}),c?.(!y)};return(0,A.jsxs)(Vo,{className:pe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",l]),position:f,style:e,"data-testid":"rf__controls","aria-label":h??v["controls.ariaLabel"],children:[t&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Lo,{onClick:_,className:"react-flow__controls-zoomin",title:v["controls.zoomIn.ariaLabel"],"aria-label":v["controls.zoomIn.ariaLabel"],disabled:b,children:(0,A.jsx)(Dx,{})}),(0,A.jsx)(Lo,{onClick:N,className:"react-flow__controls-zoomout",title:v["controls.zoomOut.ariaLabel"],"aria-label":v["controls.zoomOut.ariaLabel"],disabled:x,children:(0,A.jsx)(Tx,{})})]}),n&&(0,A.jsx)(Lo,{className:"react-flow__controls-fitview",onClick:P,title:v["controls.fitView.ariaLabel"],"aria-label":v["controls.fitView.ariaLabel"],children:(0,A.jsx)(Lx,{})}),o&&(0,A.jsx)(Lo,{className:"react-flow__controls-interactive",onClick:I,title:v["controls.interactive.ariaLabel"],"aria-label":v["controls.interactive.ariaLabel"],children:y?(0,A.jsx)(Hx,{}):(0,A.jsx)($x,{})}),d]})}Xl.displayName="Controls";var Zl=(0,z.memo)(Xl);function Bx({id:e,x:t,y:n,width:o,height:r,style:i,color:s,strokeColor:a,strokeWidth:c,className:l,borderRadius:d,shapeRendering:f,selected:u,onClick:h}){let{background:p,backgroundColor:y}=i||{},x=s||p||y;return(0,A.jsx)("rect",{className:pe(["react-flow__minimap-node",{selected:u},l]),x:t,y:n,rx:d,ry:d,width:o,height:r,style:{fill:x,stroke:a,strokeWidth:c},shapeRendering:f,onClick:h?b=>h(b,e):void 0})}var Fx=(0,z.memo)(Bx),jx=e=>e.nodes.map(t=>t.id),_i=e=>e instanceof Function?e:()=>e;function Wx({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:o=5,nodeStrokeWidth:r,nodeComponent:i=Fx,onClick:s}){let a=ce(jx,he),c=_i(t),l=_i(e),d=_i(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,A.jsx)(A.Fragment,{children:a.map(u=>(0,A.jsx)(Yx,{id:u,nodeColorFunc:c,nodeStrokeColorFunc:l,nodeClassNameFunc:d,nodeBorderRadius:o,nodeStrokeWidth:r,NodeComponent:i,onClick:s,shapeRendering:f},u))})}function qx({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:o,nodeBorderRadius:r,nodeStrokeWidth:i,shapeRendering:s,NodeComponent:a,onClick:c}){let{node:l,x:d,y:f,width:u,height:h}=ce(p=>{let y=p.nodeLookup.get(e);if(!y)return{node:void 0,x:0,y:0,width:0,height:0};let x=y.internals.userNode,{x:b,y:v}=y.internals.positionAbsolute,{width:g,height:m}=Ae(x);return{node:x,x:b,y:v,width:g,height:m}},he);return!l||l.hidden||!ai(l)?null:(0,A.jsx)(a,{x:d,y:f,width:u,height:h,style:l.style,selected:!!l.selected,className:o(l),color:t(l),borderRadius:r,strokeColor:n(l),strokeWidth:i,shapeRendering:s,onClick:c,id:l.id})}var Yx=(0,z.memo)(qx),Gx=(0,z.memo)(Wx),Xx=200,Zx=150,Kx=e=>!e.hidden,Ux=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let o of e.nodeLookup.values())if(!o.hidden){n=!0;break}return{viewBB:t,boundingRect:n?ri(on(e.nodeLookup,{filter:Kx}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},ul=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,Qx=(e,t)=>ul(e.viewBB,t.viewBB)&&ul(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Jx="react-flow__minimap-desc";function Kl({style:e,className:t,nodeStrokeColor:n,nodeColor:o,nodeClassName:r="",nodeBorderRadius:i=5,nodeStrokeWidth:s,nodeComponent:a,bgColor:c,maskColor:l,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:h,onNodeClick:p,pannable:y=!1,zoomable:x=!1,ariaLabel:b,inversePan:v,zoomStep:g=1,offsetScale:m=5}){let k=fe(),_=(0,z.useRef)(null),{boundingRect:N,panZoom:P,viewBB:I,rfId:E,translateExtent:O,flowWidth:L,flowHeight:$,ariaLabelConfig:w}=ce(Ux,Qx),S=e?.width??Xx,C=e?.height??Zx,M=N.width/S,D=N.height/C,T=Math.max(M,D),F=T*S,B=T*C,q=m*T,J=N.x-(F-N.width)/2-q,G=N.y-(B-N.height)/2-q,ee=F+q*2,oe=B+q*2,U=`${Jx}-${E}`,V=(0,z.useRef)(0),Y=(0,z.useRef)();V.current=T,(0,z.useEffect)(()=>{let ie=k.getState().panZoom;if(_.current&&ie)return Y.current=xc({domNode:_.current,panZoom:ie,getTransform:()=>k.getState().transform,getViewScale:()=>V.current}),()=>{Y.current?.destroy()}},[P]),(0,z.useEffect)(()=>{Y.current?.update({translateExtent:O,width:L,height:$,inversePan:v,pannable:y,zoomStep:g,zoomable:x})},[y,x,v,g,O,L,$]);let ne=h?ie=>{let[se,de]=Y.current?.pointer(ie)||[0,0];h(ie,{x:se,y:de})}:void 0,te=(0,z.useCallback)((ie,se)=>{let de=k.getState().nodeLookup.get(se).internals.userNode;p?.(ie,de)},[p]),Z=p?te:void 0,K=b??w["minimap.ariaLabel"];return(0,A.jsx)(Vo,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*T:void 0,"--xy-minimap-node-background-color-props":typeof o=="string"?o:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof s=="number"?s:void 0},className:pe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,A.jsxs)("svg",{width:S,height:C,viewBox:`${J} ${G} ${ee} ${oe}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":U,ref:_,onClick:ne,children:[K&&(0,A.jsx)("title",{id:U,children:K}),(0,A.jsx)(Gx,{onClick:Z,nodeColor:o,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:r,nodeStrokeWidth:s,nodeComponent:a}),(0,A.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-q},${G-q}h${ee+q*2}v${oe+q*2}h${-ee-q*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Kl.displayName="MiniMap";var Ul=(0,z.memo)(Kl),ew=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,tw={[xt.Line]:"right",[xt.Handle]:"bottom-right"};function nw({nodeId:e,position:t,variant:n=xt.Handle,className:o,style:r=void 0,children:i,color:s,minWidth:a=10,minHeight:c=10,maxWidth:l=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:h=!0,shouldResize:p,onResizeStart:y,onResize:x,onResizeEnd:b}){let v=_l(),g=typeof e=="string"?e:v,m=fe(),k=(0,z.useRef)(null),_=n===xt.Handle,N=ce((0,z.useCallback)(ew(_&&h),[_,h]),he),P=(0,z.useRef)(null),I=t??tw[n];(0,z.useEffect)(()=>{if(!(!k.current||!g))return P.current||(P.current=Ec({domNode:k.current,nodeId:g,getStoreItems:()=>{let{nodeLookup:O,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,domNode:C}=m.getState();return{nodeLookup:O,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,paneDomNode:C}},onChange:(O,L)=>{let{triggerNodeChanges:$,nodeLookup:w,parentLookup:S,nodeOrigin:C}=m.getState(),M=[],D={x:O.x,y:O.y},T=w.get(g);if(T&&T.expandParent&&T.parentId){let F=T.origin??C,B=O.width??T.measured.width??0,q=O.height??T.measured.height??0,J={id:T.id,parentId:T.parentId,rect:{width:B,height:q,...ci({x:O.x??T.position.x,y:O.y??T.position.y},{width:B,height:q},T.parentId,w,F)}},G=Ro([J],w,S,C);M.push(...G),D.x=O.x?Math.max(F[0]*B,O.x):void 0,D.y=O.y?Math.max(F[1]*q,O.y):void 0}if(D.x!==void 0&&D.y!==void 0){let F={id:g,type:"position",position:{...D}};M.push(F)}if(O.width!==void 0&&O.height!==void 0){let B={id:g,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:O.width,height:O.height}};M.push(B)}for(let F of L){let B={...F,type:"position"};M.push(B)}$(M)},onEnd:({width:O,height:L})=>{let $={id:g,type:"dimensions",resizing:!1,dimensions:{width:O,height:L}};m.getState().triggerNodeChanges([$])}})),P.current.update({controlPosition:I,boundaries:{minWidth:a,minHeight:c,maxWidth:l,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:y,onResize:x,onResizeEnd:b,shouldResize:p}),()=>{P.current?.destroy()}},[I,a,c,l,d,f,y,x,b,p]);let E=I.split("-");return(0,A.jsx)("div",{className:pe(["react-flow__resize-control","nodrag",...E,n,o]),ref:k,style:{...r,scale:N,...s&&{[_?"backgroundColor":"borderColor"]:s}},children:i})}var RE=(0,z.memo)(nw);var Zi=Ee(vf(),1);function fk(e,t){return Math.abs(e.x-t.x)<.5?`L${Qe(t.x)} ${Qe(t.y)}`:Math.abs(e.y-t.y)<.5?`L${Qe(t.x)} ${Qe(t.y)}`:`L${Qe(t.x)} ${Qe(e.y)} L${Qe(t.x)} ${Qe(t.y)}`}function Qe(e){return Math.round(e*10)/10}function wt(e,t){switch(t){case"l":return{x:e.x,y:e.y+e.h/2};case"r":return{x:e.x+e.w,y:e.y+e.h/2};case"t":return{x:e.x+e.w/2,y:e.y};case"b":return{x:e.x+e.w/2,y:e.y+e.h}}}function vt(e,t){switch(t){case"l":return{x:e.x-16,y:e.y};case"r":return{x:e.x+16,y:e.y};case"t":return{x:e.x,y:e.y-16};case"b":return{x:e.x,y:e.y+16}}}function kf(e,t){let n=e.x+e.w/2,o=e.y+e.h/2,r=t.x+t.w/2,i=t.y+t.h/2,s=r-n,a=i-o;return Math.abs(s)>(e.w+t.w)/2?s>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:Math.abs(a)>(e.h+t.h)/2?a>=0?{source:"b",target:"t"}:{source:"t",target:"b"}:Math.abs(s)>=Math.abs(a)?s>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:a>=0?{source:"b",target:"t"}:{source:"t",target:"b"}}function _f(e,t,n,o,r,i){if(i===o||i===r)return!1;let s=Math.min(e.x,t.x),a=Math.max(e.x,t.x),c=Math.min(e.y,t.y),l=Math.max(e.y,t.y);return!(a<n.x+5||s>n.x+n.w-5||l<n.y+5||c>n.y+n.h-5)}function Xi(e,t,n,o){let r=0;for(let i=0;i<e.length-1;i++){let s=e[i],a=e[i+1];for(let c of t)_f(s,a,c.rect,n,o,c.id)&&r++}return r}function hk(e,t,n,o){for(let r=0;r<e.length-1;r++){let i=e[r],s=e[r+1];for(let a of t)if(_f(i,s,a.rect,n,o,a.id))return{box:a,index:r}}return null}function pk(e,t,n,o,r,i,s,a){let c=wt(n,r),l=wt(o,i),d=vt(c,r),f=vt(l,i),u=r==="r"||r==="l",h=hk(e,t,s,a),p=t.filter(m=>m.id!==s&&m.id!==a),y=[];if(!h)return null;let x=h.box.rect;if(u)for(let m of[x.y-10,x.y+x.h+10])y.push([c,d,{x:d.x,y:m},{x:f.x,y:m},f,l]);else for(let m of[x.x-10,x.x+x.w+10])y.push([c,d,{x:m,y:d.y},{x:m,y:f.y},f,l]);u&&(y.push([c,d,{x:d.x,y:Math.min(...p.map(m=>m.rect.y))-10},{x:f.x,y:Math.min(...p.map(m=>m.rect.y))-10},f,l]),y.push([c,d,{x:d.x,y:Math.max(...p.map(m=>m.rect.y+m.rect.h))+10},{x:f.x,y:Math.max(...p.map(m=>m.rect.y+m.rect.h))+10},f,l]));let b=null,v=Number.POSITIVE_INFINITY,g=Number.POSITIVE_INFINITY;for(let m of y){let k=Xi(m,t,s,a),_=Ef(m);(k<v||k===v&&_<g)&&(b=m,v=k,g=_)}return b?{points:b,hits:v}:null}function mk(e,t,n,o,r,i,s,a){let c=wt(e,o),l=wt(t,r),d=vt(c,o),f=vt(l,r),u=o==="r"||o==="l",h=m=>m==="r"||m==="b"?1:-1,p=n.filter(m=>m.id!==s&&m.id!==a),y=(i-1)*7,x=[];if(u){let m=new Set;for(let k of p)m.add(k.rect.y-10-y),m.add(k.rect.y+k.rect.h+10+y);m.add(Math.min(e.y,t.y)-30-y),m.add(Math.max(e.y+e.h,t.y+t.h)+30+y);for(let k of m)for(let _ of[0,1,2]){let N=k+(k<Math.min(e.y,t.y)?-_:_)*7;x.push([c,d,{x:d.x,y:N},{x:f.x,y:N},f,l])}x.push([c,d,{x:d.x,y:(d.y+f.y)/2},{x:f.x,y:(d.y+f.y)/2},f,l])}else{let m=new Set;for(let k of p)m.add(k.rect.x-10-y),m.add(k.rect.x+k.rect.w+10+y);m.add(Math.min(e.x,t.x)-30-y),m.add(Math.max(e.x+e.w,t.x+t.w)+30+y);for(let k of m)for(let _ of[0,1,2]){let N=k+(k<Math.min(e.x,t.x)?-_:_)*7;x.push([c,d,{x:N,y:d.y},{x:N,y:f.y},f,l])}x.push([c,d,{x:(d.x+f.x)/2,y:d.y},{x:(d.x+f.x)/2,y:f.y},f,l])}let b=x[0],v=Number.POSITIVE_INFINITY,g=Number.POSITIVE_INFINITY;for(let m of x){let k=Xi(m,n,s,a),_=Ef(m);(k<v||k===v&&_<g)&&(b=m,v=k,g=_)}return{points:b,hits:v}}function Ef(e){let t=0;for(let n=0;n<e.length-1;n++)t+=Math.abs(e[n].x-e[n+1].x)+Math.abs(e[n].y-e[n+1].y);return t}function gk(e){let t=[];for(let o of e){let r=t[t.length-1];r&&Math.abs(r.x-o.x)<.6&&Math.abs(r.y-o.y)<.6||t.push(o)}if(t.length<2)return"";let n=`M${Qe(t[0].x)} ${Qe(t[0].y)}`;for(let o=1;o<t.length;o++)n+=fk(t[o-1],t[o]);return n}function Go(e,t){let n=[...t.entries()].map(([s,a])=>({id:s,rect:a})),o=new Map,r=new Map;for(let s of e){let a=t.get(s.source),c=t.get(s.target);if(!a||!c)continue;let l=kf(a,c),d=`${l.source}${l.target}`,f=(o.get(d)||0)+1;o.set(d,f),r.set(s.id,(f-1)%9+1)}let i=new Map;for(let s of e){let a=t.get(s.source),c=t.get(s.target);if(!a||!c)continue;let l=kf(a,c),d=r.get(s.id)||1,f=l.source,u=l.target,h=f==="r"||f==="l",p=a.x+a.w/2<=c.x+c.w/2?a:c,y=p===a?c:a,x=a.y+a.h/2<=c.y+c.h/2?a:c,b=x===a?c:a,v;if(h){let _=f==="r"?p:y,N=_===a?c:a,P=wt(_,f),I=wt(N,u),E=vt(P,f),O=vt(I,u),L=(E.x+O.x)/2;L=f==="r"?Math.max(L,E.x+8,O.x+8):Math.min(L,E.x-8,O.x-8),L+=(d-1)*7*(f==="r"?1:-1),v=[P,E,{x:L,y:E.y},{x:L,y:O.y},O,I]}else{let _=f==="b"?x:b,N=_===a?c:a,P=wt(_,f),I=wt(N,u),E=vt(P,f),O=vt(I,u),L=(E.y+O.y)/2;L=f==="b"?Math.max(L,E.y+8,O.y+8):Math.min(L,E.y-8,O.y-8),L+=(d-1)*7*(f==="b"?1:-1),v=[P,E,{x:E.x,y:L},{x:O.x,y:L},O,I]}let g=!1,m=Xi(v,n,s.source,s.target);if(m>0){let _=pk(v,n,a,c,l.source,l.target,s.source,s.target);if(_&&_.hits<m&&(v=_.points,m=_.hits,g=!0),m>0){let N=mk(a,c,n,l.source,l.target,d,s.source,s.target);N.hits<m&&(v=N.points,m=N.hits,g=!0)}}let k=gk(v);k&&i.set(s.id,{path:k,sourceSide:l.source,targetSide:l.target,detour:g})}return i}var Xo=208,Fn=52,Ki=156,Nf=36;function Ui(e){return e?.meta?.isLayer?{w:Ki,h:Nf}:e?.kind==="layer"?{w:Ki,h:Nf}:{w:Xo,h:Fn}}function jn(e,t,n,o,r){return{id:e.id,type:"ariKind",position:{x:t,y:n},width:o.w,height:o.h,draggable:r.draggable,data:{node:e}}}var yk={import:"var(--cm-border-strong)",render:"var(--cm-k-component)",route:"var(--cm-k-route)",event:"var(--cm-k-route)",call:"var(--cm-k-function)",data:"var(--cm-k-data)",flow:"var(--cm-k-component)",serves:"var(--cm-k-data)",used:"var(--cm-k-db)",feeds:"var(--cm-k-data)"},Sf=["var(--cm-edge-1, #6aa9ff)","var(--cm-edge-2, #d77ae0)","var(--cm-edge-3, #58c9a3)","var(--cm-edge-4, #e0a35c)","var(--cm-edge-5, #8f8ef0)","var(--cm-edge-6, #4fc3d9)","var(--cm-edge-7, #d98a9e)","var(--cm-edge-8, #a9c05c)"];function bk(e){let t=0;for(let n=0;n<e.length;n++)t=t*31+e.charCodeAt(n)|0;return Sf[Math.abs(t)%Sf.length]}function xk(e,t){let n=!!e.ai,o=t.highlight.size>0&&!(t.highlight.has(e.source)&&t.highlight.has(e.target)),r="var(--cm-border-strong)",i=t.kindsVary?yk[String(e.kind||"")]||r:bk(String(e.source||e.id)),s=n?"var(--cm-accent)":t.colorful===!1?r:i,a=Math.min(3,Math.max(.8,t.edgeWidth??1.35));return{id:e.id,source:e.source,target:e.target,type:"cmOrtho",animated:t.animated&&n,markerEnd:{type:"arrowclosed",width:6.5,height:6.5,color:s},style:{stroke:s,strokeWidth:a,opacity:o?.08:.85},data:{label:e.label,kind:e.kind}}}function wk(e){let t=e.match(/[MLA][^MLA]*/g)||[];if(t.length<2)return e;let n=s=>(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),o=s=>(Math.round(s*10)/10).toString(),r=[],i=null;for(let s of t){let a=n(s);if(s[0]==="M"){i={x:a[0],y:a[1]},r.push(`M${o(i.x)} ${o(i.y)}`);continue}if(s[0]==="A"){r.push(s),i={x:a[5]??i?.x??0,y:a[6]??i?.y??0};continue}let c={x:a[0],y:a[1]};i&&Math.abs(i.x-c.x)>.6&&Math.abs(i.y-c.y)>.6&&r.push(`L${o(c.x)} ${o(i.y)}`),r.push(`L${o(c.x)} ${o(c.y)}`),i=c}return r.join("")}function vk(e,t,n,o=9){if(n<=1||t<0)return e;let r=e.match(/[MLA][^MLA]*/g)||[];if(r.length<3)return e;let i=h=>(h.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),s=(t-(n-1)/2)*o;if(!Math.abs(s))return e;let a=h=>(Math.round(h*10)/10).toString(),c={x:i(r[0])[0],y:i(r[0])[1]},l={x:i(r[1])[0],y:i(r[1])[1]},d={x:i(r[2])[0],y:i(r[2])[1]},f=Math.abs(c.y-l.y)<.5,u=[`M${a(c.x)} ${a(c.y)}`,`L${a(l.x)} ${a(l.y)}`];f?(u.push(`L${a(l.x)} ${a(l.y+s)}`),u.push(`L${a(d.x)} ${a(d.y+s)}`)):(u.push(`L${a(l.x+s)} ${a(l.y)}`),u.push(`L${a(d.x+s)} ${a(d.y)}`));for(let h=3;h<r.length;h++){let p=r[h];if(p[0]==="A"){u.push(p);continue}let y=i(p);u.push(`${p[0]}${a(y[0])} ${a(y[1])}`)}return u.join("")}function Zo(e,t,n,o){let r=new Map;for(let[h,p]of n)r.set(h,{x:p.x,y:p.y,w:p.w,h:p.h});let i=o.filter(h=>r.has(h.source)&&r.has(h.target)),a=new Set(i.map(h=>String(h.kind||""))).size>1,c=Go(i,r),l=new Map;for(let h of i){let p=c.get(h.id);if(!p)continue;let y=`${h.source}`;l.has(y)||l.set(y,[]),l.get(y).push({id:h.id,target:h.target,path:p.path})}let d=new Map;for(let[,h]of l){if(h.length<2)continue;let p=b=>{let v=(b.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return v.length>=4?Math.abs(v[1]-v[3])<.5?v[2]:v[3]:0};h.sort((b,v)=>p(b.path)-p(v.path));let y=b=>{let v=(b.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return v.length<4?"?":Math.abs(v[1]-v[3])<.5?v[2]>v[0]?"r":"l":v[3]>v[1]?"b":"t"},x=new Map;for(let b of h){let v=y(b.path);x.has(v)||x.set(v,[]),x.get(v).push(b)}for(let[,b]of x)b.length<2||b.forEach((v,g)=>d.set(v.id,{index:g,count:b.length}))}let f=new Map(e.edges.map(h=>[h.id,h])),u=`${e.view}:${e.generatedAt||0}`;return i.map(h=>{let p=xk(f.get(h.id)||h,{...t,kindsVary:a}),y=c.get(h.id),x=d.get(h.id),b=y?.path||"";if(y&&x){let v=vk(y.path,x.index,x.count);v&&Cf(v,r,h.source,h.target)<=Cf(b,r,h.source,h.target)&&(b=v)}return p.data={...p.data||{},path:b?wk(b):"",layoutKey:u},p})}function Cf(e,t,n,o){let r=e.match(/[MLA][^MLA]*/g)||[],i={x:0,y:0},s=0;for(let a of r){let c=(a.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(a[0]==="M"){i={x:c[0],y:c[1]};continue}if(a[0]==="A"){i={x:c[5]??i.x,y:c[6]??i.y};continue}let l={x:c[0],y:c[1]},d=Math.min(i.x,l.x),f=Math.max(i.x,l.x),u=Math.min(i.y,l.y),h=Math.max(i.y,l.y);for(let[p,y]of t)p===n||p===o||f>y.x+3&&d<y.x+y.w-3&&h>y.y+3&&u<y.y+y.h-3&&s++;i=l}return s}function kk(e,t){let n=["entry","ui","logic","data"],o=new Map,r=new Map;for(let u of e.nodes){if(u.meta?.isLayer||u.kind==="layer"){r.set(String(u.meta?.row||""),u);continue}let h=String(u.meta?.row||"logic");o.has(h)||o.set(h,[]),o.get(h).push(u)}let i=[],s=new Map,a=t.compact?18:26,c=t.compact?96:118,l=8;for(let u of n){let h=o.get(u)||[],p=r.get(u);if(p){let x=Ui(p);i.push(jn(p,0,l+8,x,{draggable:t.draggable})),s.set(p.id,{x:0,y:l+8,w:x.w,h:x.h})}let y=Ki+34;for(let x of h){let b=Ui(x);i.push(jn(x,y,l,b,{draggable:t.draggable})),s.set(x.id,{x:y,y:l,w:b.w,h:b.h}),y+=b.w+a}l+=c}let d=new Set(i.map(u=>u.id)),f=Zo(e,t,s,e.edges.filter(u=>d.has(u.source)&&d.has(u.target)));return{nodes:i,edges:f,height:l}}function _k(e,t){let n=new Zi.default.graphlib.Graph({multigraph:!0,compound:!1}),o=t.density==="compact",r=t.direction==="RIGHT",i=o?74:112,s=o?26:40;n.setGraph({rankdir:t.direction,nodesep:s,ranksep:i,edgesep:20,marginx:24,marginy:24,ranker:"tight-tree",acyclicer:"greedy",align:"UL"}),n.setDefaultEdgeLabel(()=>({}));let a=new Map;for(let m of e.nodes){let k=Ui(m);a.set(m.id,k),n.setNode(m.id,{width:k.w,height:k.h})}for(let m of e.edges)if(!(!a.has(m.source)||!a.has(m.target)))try{n.setEdge(m.source,m.target,{},m.id)}catch{}try{Zi.default.layout(n)}catch{}let c=new Map,l=[];for(let m of e.nodes){let k=n.node(m.id),_=a.get(m.id)||{w:Xo,h:Fn};if(!k||!Number.isFinite(k.x)){l.push({node:m,dim:_});continue}let N=r?k.x:k.y,P=Math.round(N/10);c.has(P)||c.set(P,[]),c.get(P).push({node:m,dim:_,center:r?k.y:k.x})}let d=new Map,f=[],u=[...c.keys()].sort((m,k)=>m-k),h=r?i:s,p=r?s:i,y=u.map(m=>{let k=c.get(m).sort((P,I)=>P.center-I.center),_=k.reduce((P,I)=>P+(r?I.dim.h:I.dim.w),0)+p*(k.length-1),N=Math.max(...k.map(P=>r?P.dim.w:P.dim.h));return{col:m,items:k,extent:_,depth:N}}),x=Math.max(0,...y.map(m=>m.extent)),b=0;for(let m of y){let _=(x-m.extent)/2;for(let N of m.items){let P=r?m.depth:N.dim.w,I=r?N.dim.h:m.depth,E=r?b:_,O=r?_:b,L=r?b:_+(P-N.dim.w)/2,$=r?_+(I-N.dim.h)/2:b;d.set(N.node.id,{x:L,y:$,w:N.dim.w,h:N.dim.h}),f.push(jn(N.node,L,$,N.dim,{draggable:t.draggable})),_+=(r?N.dim.h:N.dim.w)+p}b+=m.depth+h}let v=b;for(let m of l)d.set(m.node.id,{x:r?v:0,y:r?0:v,w:m.dim.w,h:m.dim.h}),f.push(jn(m.node,r?v:0,r?0:v,m.dim,{draggable:t.draggable})),v+=(r?m.dim.w:m.dim.h)+p;let g=Zo(e,t,d,e.edges);return{nodes:f,edges:g,height:0}}function Ek(e,t){let n=new Map;for(let l of e.nodes){let d=String(l.chain||l.meta?.chain||"\u4E3B\u6D41\u7A0B"),f=/@(\d+)$/.exec(String(l.id)),u=f?Number(f[1]):Number.MAX_SAFE_INTEGER;n.has(d)||n.set(d,[]),n.get(d).push({node:l,step:u})}let o=[],r=new Map,i=t.compact?44:62,s=t.compact?26:38,a=8;for(let[,l]of n){l.sort((f,u)=>f.step-u.step);let d=0;for(let f of l){let u={w:Xo,h:Fn};o.push(jn(f.node,d,a,u,{draggable:t.draggable})),r.set(f.node.id,{x:d,y:a,w:u.w,h:u.h}),d+=u.w+i}a+=Fn+s}let c=Zo(e,t,r,e.edges);return{nodes:o,edges:c,height:a}}function Nk(e){let t=[...new Set(e.map(r=>Math.round(r.position.x/140)))].sort((r,i)=>r-i),n=new Map(t.map((r,i)=>[r,t.length-1-i])),o=Math.max(1,t.length-1);for(let r of e){let i=n.get(Math.round(r.position.x/140))??0;r.position={x:r.position.x-i*26,y:r.position.y-i*17};let s=i/o;r.data={...r.data,depth:i,scale:1+s*.06,far:s},r.zIndex=-i}return e}function Sk(e){let t=new Map;for(let n of e)t.set(n.id,{x:n.position.x,y:n.position.y,w:n.width||Xo,h:n.height||Fn});return t}function Mf(e,t){let n=t.highlight??new Set,o={draggable:!0,animated:t.animate,highlight:n,compact:!!t.compact,colorful:t.colorful!==!1,edgeWidth:t.edgeWidth??1.35},i=e.view==="overview"?kk(e,o):e.view==="flow"?Ek(e,o):_k(e,{...o,direction:t.direction,density:t.density});if(!t.mode3d)return i;let s=Nk(i.nodes),a=Sk(s),c=new Set(s.map(d=>d.id)),l=e.edges.filter(d=>c.has(d.source)&&c.has(d.target));return{nodes:s,edges:Zo(e,o,a,l),height:i.height}}var Pe=Ee(require("react"),1);function Qi(e){if(!e.match(/-?\d+(?:\.\d+)?/g))return[];let n=e.match(/[MLA][^MLA]*/g)||[],o=[],r={x:0,y:0};for(let i of n){let s=(i.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a=i[0];if(a==="M"||a==="L"){let c={x:s[0],y:s[1]};a==="L"&&o.push([r,c]),r=c}else a==="A"&&(r={x:s[5]??r.x,y:s[6]??r.y})}return o.filter(([i,s])=>Math.abs(i.x-s.x)<.5||Math.abs(i.y-s.y)<.5)}function Ck(e,t,n){let[o,r]=e,[i,s]=t,a=Math.abs(o.y-r.y)<.5,c=Math.abs(i.y-s.y)<.5;if(a===c)return null;let[l,d]=a?[e,t]:[t,e],f=l[0].y,u=d[0].x,h=(p,y,x)=>p>Math.min(y,x)+n&&p<Math.max(y,x)-n;return!h(u,l[0].x,l[1].x)||!h(f,d[0].y,d[1].y)?null:{x:u,y:f}}function Mk(e,t){if(!t.length||!Qi(e).length)return e;let o=5.5,r=e.match(/[MLA][^MLA]*/g)||[],i=l=>(l.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),s="",a={x:0,y:0},c=l=>(Math.round(l*10)/10).toString();for(let l of r){let d=i(l),f=l[0];if(f==="M"){a={x:d[0],y:d[1]},s+=`M${c(a.x)} ${c(a.y)}`;continue}if(f==="A"){s+=l,a={x:d[5]??a.x,y:d[6]??a.y};continue}let u={x:d[0],y:d[1]},p=Math.abs(a.y-u.y)<.5?t.filter(x=>Math.abs(x.y-a.y)<.5&&x.x>Math.min(a.x,u.x)+o+2&&x.x<Math.max(a.x,u.x)-o-2).sort((x,b)=>(x.x-b.x)*Math.sign(u.x-a.x)):[];if(!p.length){s+=`L${c(u.x)} ${c(u.y)}`,a=u;continue}let y=a;for(let x of p){let b=Math.sign(u.x-a.x)||1,v={x:x.x-o*b,y:x.y},g={x:x.x+o*b,y:x.y};s+=`L${c(v.x)} ${c(v.y)}`,s+=`A${o} ${o} 0 0 1 ${c(g.x)} ${c(g.y)}`,y=g}s+=`L${c(u.x)} ${c(u.y)}`,a=u}return s}function Ik(e){let{id:t,data:n,style:o,markerEnd:r,label:i}=e,s=n?.path||e.path||"",a=n?.layoutKey||"",[c,l]=Pe.useState(""),[d,f]=Pe.useState([]);if(Pe.useEffect(()=>{if(!s)return;let h=globalThis.__cmEdgePaths||=new Map;globalThis.__ariEdgeKey!==a&&(h.clear(),globalThis.__ariEdgeKey=a),h.set(t,s);let p=[...h.keys()].sort(),y=[];for(let m of p){if(m===t)break;let k=h.get(m);k&&y.push(k)}let x=Qi(s),b=[];for(let m of y)for(let k of Qi(m))for(let _ of x){let N=Ck(_,k,7);N&&b.push(N)}let v=[];for(let m of b)v.some(k=>Math.abs(k.x-m.x)<3&&Math.abs(k.y-m.y)<3)||v.push(m);v.length>20&&(v.length=20);let g=`${a}|${v.map(m=>`${Math.round(m.x)},${Math.round(m.y)}`).join("|")}`;g!==c&&(l(g),f(v))},[s,t,a,c]),!s){let h=e.sourceX??0,p=e.sourceY??0,y=e.targetX??h+40,x=e.targetY??p;return Pe.createElement(Vt,{id:t,path:`M${h} ${p} L${y} ${x}`,style:o,markerEnd:r,interactionWidth:14})}let u=Mk(s,d);return Pe.createElement(Pe.Fragment,null,Pe.createElement(Vt,{id:t,path:u,style:o,markerEnd:r,interactionWidth:14}),i?Pe.createElement(ql,null,Pe.createElement("div",{className:"cm-edge-label",style:{transform:`translate(-50%, -50%) translate(${n?.labelX??0}px, ${n?.labelY??0}px)`}},i)):null)}var If={cmOrtho:Ik};var Pk=re.memo(function(t){let{data:n,selected:o}=t,r=n.node||{},i=!!(r.meta&&r.meta.isLayer)||r.kind==="layer",s=ft[r.kind]||"var(--cm-k-function)",a=typeof n.scale=="number"?n.scale:1,c=typeof n.far=="number"?n.far:0;return re.createElement("div",{className:"cm-node","data-selected":o?"1":"0","data-dim":n.dim?"1":void 0,"data-focus":n.focus?"1":void 0,"data-layer":i?"1":void 0,"data-far":c>.05?String(Math.round(c*100)):void 0,style:{"--cm-kind":s,transform:a!==1?`scale(${a})`:void 0,transformOrigin:"left center",filter:c>.05?`brightness(${1-c*.28})`:void 0},title:r.sub?`${r.label}
${r.sub}`:r.label},re.createElement("span",{className:"cm-node-bar"}),re.createElement("div",{className:"cm-node-body"},re.createElement("div",{className:"cm-node-top"},re.createElement("span",{className:"cm-node-label"},r.label),r.ai?re.createElement("span",{className:"cm-node-ai"},"AI"):null),r.sub?re.createElement("span",{className:"cm-node-sub"},r.sub):null),re.createElement(dt,{id:"l",type:"target",position:X.Left,className:"cm-handle",style:Ko,isConnectable:!1}),re.createElement(dt,{id:"r",type:"source",position:X.Right,className:"cm-handle",style:Ko,isConnectable:!1}),re.createElement(dt,{id:"t",type:"target",position:X.Top,className:"cm-handle",style:Ko,isConnectable:!1}),re.createElement(dt,{id:"b",type:"source",position:X.Bottom,className:"cm-handle",style:Ko,isConnectable:!1}))}),Ok={ariKind:Pk},Rk={type:"cmOrtho"},Ko={width:1,height:1,minWidth:1,minHeight:1,opacity:0,border:"none",background:"transparent",pointerEvents:"none"};function Ak(e,t,n){let o=new Set([n]);for(let r of t)r.source===n?o.add(r.target):r.target===n&&o.add(r.source);return o}function zk(e){let{graph:t,direction:n,density:o,animate:r,colorful:i,edgeWidth:s,mode3d:a,selectedId:c,highlight:l,highlightKey:d,onSelect:f}=e,{fitView:u}=$n(),[h,p]=re.useState([]),[y,x]=re.useState([]),b=`${t.view}:${t.generatedAt||0}:${t.nodes.length}:${t.edges.length}:${n}:${o}:${i}:${s}:${a}`;re.useEffect(()=>{let E=typeof performance<"u"?performance.now():Date.now(),O=Mf(t,{direction:n,density:o,animate:r,colorful:i,edgeWidth:s,mode3d:a,highlight:new Set});p(O.nodes),x(O.edges);let L=(typeof performance<"u"?performance.now():Date.now())-E;try{fetch("/codemind/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:"perf:layout",error:`${t.view} nodes=${O.nodes.length} edges=${O.edges.length} layout=${L.toFixed(1)}ms`})}).catch(()=>{})}catch{}let $=setTimeout(()=>{try{u({padding:.12,duration:r?240:0,minZoom:.45,maxZoom:1.05})}catch{}},50);return()=>clearTimeout($)},[b]),re.useEffect(()=>{globalThis.__cmEdgePaths=new Map},[b]);let v=re.useMemo(()=>d?l.size?{ids:l,key:`h:${d}`}:null:c?{ids:Ak(h,y,c),key:`s:${c}`}:null,[c,d,l,h,y]),g=re.useMemo(()=>h.map(E=>{let O=v?v.ids.has(E.id):!0,L=v?!O:!1,$=E.id===c,w=!!E.data?.dim,S=!!E.data?.focus;return w===L&&S===O&&!!E.selected===$?E:{...E,selected:$,data:{...E.data,dim:L,focus:O}}}),[h,c,v]),m=re.useMemo(()=>v?y.map(E=>{let O=v.ids.has(E.source)&&v.ids.has(E.target);return{...E,zIndex:O?2:0,style:O?{...E.style||{},opacity:1,strokeWidth:1.8}:{...E.style||{},opacity:.07}}}):y.some(E=>E.zIndex!==void 0)?y.map(E=>{let O={...E};return delete O.zIndex,O}):y,[y,v]),k=re.useRef([]);re.useEffect(()=>{k.current=h},[h]);let _=re.useCallback((E,O)=>{if(!O.length)return;let L=new Set(O),$=new Map;for(let w of E)$.set(w.id,{x:w.position.x,y:w.position.y,w:w.width||208,h:w.height||52});x(w=>{let S=!1,C=w.map(M=>{if(!L.has(M.source)&&!L.has(M.target))return M;let D=Go([M],$).get(M.id);return!D||!D.path||M.data?.path===D.path?M:(S=!0,{...M,data:{...M.data||{},path:D.path}})});return S?C:w})},[]),N=re.useCallback(E=>{let O=k.current,L=Ni(E,O);k.current=L,p(L);let $=E.filter(w=>w.type==="position"&&w.position).map(w=>w.id);$.length&&_(L,$)},[_]),P=re.useCallback((E,O)=>f(O.data?.node),[f]),I=re.useCallback(()=>f(null),[f]);return re.createElement(Wl,{className:a?"cm-flow-3d":void 0,nodes:g,edges:m,nodeTypes:Ok,edgeTypes:If,onNodesChange:N,onNodeClick:P,onPaneClick:I,nodesDraggable:!0,nodesConnectable:!1,elementsSelectable:!0,onlyRenderVisibleElements:!0,fitView:!0,fitViewOptions:{padding:.12,minZoom:.45,maxZoom:1.05},minZoom:.1,maxZoom:1.8,proOptions:{hideAttribution:!0},defaultEdgeOptions:Rk},re.createElement(Gl,{variant:Ue.Dots,gap:20,size:1,color:"var(--cm-border)"}),re.createElement(Zl,{showInteractive:!1,position:"bottom-right"}),re.createElement(Ul,{pannable:!0,zoomable:!0,position:"bottom-left",maskColor:"color-mix(in srgb, var(--cm-bg) 72%, transparent)",style:{width:132,height:88},nodeColor:E=>{let O=E?.data?.node||{};return ft[O.kind]||"var(--cm-text-3)"}}))}var Dk=re.memo(zk,(e,t)=>e.graph===t.graph&&e.selectedId===t.selectedId&&e.highlightKey===t.highlightKey&&e.highlight===t.highlight&&e.direction===t.direction&&e.density===t.density&&e.animate===t.animate&&e.colorful===t.colorful&&e.edgeWidth===t.edgeWidth&&e.mode3d===t.mode3d&&e.compact===t.compact);function Uo(e){return re.createElement(Ci,null,re.createElement(Dk,{...e}))}var Tk={route:"kindRoute",entry:"kindEntry",component:"kindComponent",function:"kindFunction",handler:"kindHandler",event:"kindEvent",module:"kindModule",data:"kindData",api:"kindApi",db:"kindDb",env:"kindEnv",layer:"kindLayer",placeholder:"kindPlaceholder",note:"kindNote"};function Wn(e,t){let n=Tk[t];return n?e(n):t}function Qo(e){let t=String(e.status?.phase||"idle"),n=!["idle","error","ready"].includes(t),o=t==="error"?"error":n?"busy":t==="ready"?"ok":"idle",r=Number(e.status?.total||0),i=Number(e.status?.done||0),s=String(e.status?.message||""),a=t==="error"?e.tr("statusError"):n?`${e.tr("statusRunning")}${r?` ${i}/${r}`:""}`:t==="ready"?`${e.tr("statusDone")} \xB7 ${e.status?.memoryFiles||r||0} ${e.tr("statusFiles")}`:e.tr("statusIdle");return R.createElement("span",{className:"cm-pill","data-tone":o,title:s||a},R.createElement("span",{className:"cm-dot","data-pulse":n?"1":"0"}),a,n&&r>0?R.createElement(Cs,{value:i/Math.max(1,r)}):null)}function Lk(e){let[t,n]=R.useState("");return R.createElement("div",{style:{display:"flex",gap:8,width:"100%",maxWidth:520}},R.createElement("input",{className:"cm-input",value:t,placeholder:e.tr("pathPlaceholder"),onChange:o=>n(o.target.value),onKeyDown:o=>{o.key==="Enter"&&t.trim()&&e.onPick(t.trim())}}),R.createElement(ue,{variant:"primary",onClick:()=>t.trim()&&e.onPick(t.trim())},e.tr("scanNow")))}function $k({nodes:e,tr:t}){let n=R.useMemo(()=>{let o=new Map;for(let r of e)r.meta?.isLayer||o.set(r.kind,(o.get(r.kind)||0)+1);return[...o.entries()].sort((r,i)=>i[1]-r[1]).slice(0,6)},[e]);return n.length===0?null:R.createElement("div",{className:"cm-legend"},n.map(([o,r])=>R.createElement("span",{className:"cm-legend-item",key:o,style:{color:ft[o]||"var(--cm-text-3)"}},R.createElement("span",{className:"cm-legend-swatch"}),R.createElement("span",{style:{color:"var(--cm-text-3)"}},Wn(t,o)," \xB7 ",r))))}function Ji(e){let{state:t,actions:n,tr:o}=e,r=t.snapshot,i=t.graphs.overview,s=t.aiText["view:overview"]||i?.overviewText||i?.viewSummary||"",a=!!(i?.overviewText||i?.viewSummary),[c,l]=R.useState(!1);if(!r)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("emptyNoProject"),hint:o("emptyNoProjectHint")}));if(!r.active)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("emptyNoProject"),hint:o("emptyNoProjectHint"),action:R.createElement(Lk,{tr:o,onPick:n.activate})}));if(!i)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("statusRunning"),hint:o("emptyNoFactsHint")}));if(i.empty)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("emptyNoFacts"),hint:o("emptyNoFactsHint"),action:R.createElement(ue,{variant:"primary",icon:R.createElement(ot,null),onClick:n.scan},o("scanNow"))}));let d=i.nodes||[],f=r.summary,u=f?.counts||{},h=f?.stack||[],p=i.metrics||{},y=d.filter(m=>m.kind==="route"||m.kind==="entry").slice(0,7),x=d.filter(m=>m.meta&&m.meta.inDegree!==void 0).sort((m,k)=>Number(k.meta.inDegree)-Number(m.meta.inDegree)).slice(0,6),b=d.filter(m=>["api","db","data","env"].includes(m.kind)).slice(0,5),v=R.useMemo(()=>{let m=[];y.length&&m.push(`\u5165\u53E3\uFF1A${y.slice(0,3).map(_=>_.label).join("\u3001")}`);let k=d.filter(_=>_.kind==="component").slice(0,4);return k.length&&m.push(`\u754C\u9762\uFF1A${k.map(_=>_.label).join("\u3001")}`),x.length&&m.push(`\u67A2\u7EBD\uFF1A${x.slice(0,3).map(_=>_.label).join("\u3001")}`),b.length&&m.push(`\u6570\u636E\uFF1A${b.slice(0,3).map(_=>_.label).join("\u3001")}`),m},[d.length]),g=async()=>{l(!0);try{await n.interpret({view:"overview"})}finally{l(!1)}};return R.createElement("div",{className:"cm-scroll"},R.createElement("div",{className:"cm-cards"},R.createElement(St,{span:8,title:o("projectCard"),sub:r.active.name,actions:R.createElement(R.Fragment,null,R.createElement(ue,{icon:R.createElement(ot,null),onClick:n.scan,title:o("refresh")},o("rescan")))},R.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0}},R.createElement("span",{className:"cm-logo",style:{width:34,height:34,borderRadius:10}},R.createElement(Le,{size:20,active:!0})),R.createElement("div",{style:{display:"flex",flexDirection:"column",gap:3,minWidth:0}},R.createElement("div",{style:{fontSize:15,fontWeight:600,letterSpacing:"-0.01em"}},f?.name||r.active.name),R.createElement("div",{className:"cm-mono",style:{color:"var(--cm-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:r.active.root},r.active.root))),R.createElement("div",{className:"cm-chips"},h.length>0?h.map(m=>R.createElement(Se,{key:m.name},m.name)):R.createElement(Se,null,"\u672A\u8BC6\u522B\u6280\u672F\u6808")),R.createElement("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:11.5,color:"var(--cm-text-3)"}},R.createElement("span",null,"\u626B\u63CF\u4E8E ",f?.scannedAt?new Date(f.scannedAt).toLocaleString():"\u2014"),R.createElement("span",null,"\u8017\u65F6 ",f?.durationMs?`${(f.durationMs/1e3).toFixed(1)}s`:"\u2014"),R.createElement("span",null,"\u5F15\u64CE TS \xB7 ",f?.engine?.py||"off"),f?.engine?.truncated?R.createElement("span",{style:{color:"var(--cm-k-db)"}},"\u5DF2\u6309\u89C4\u6A21\u4E0A\u9650\u88C1\u526A"):null)),R.createElement(St,{span:4,title:o("scaleCard"),sub:`${Object.keys(u).length} \u9879\u6307\u6807`},R.createElement("div",{className:"cm-metrics"},R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.files??0),R.createElement("span",{className:"cm-metric-label"},"\u6587\u4EF6")),R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.loc??0),R.createElement("span",{className:"cm-metric-label"},"\u884C\u6570")),R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.components??0),R.createElement("span",{className:"cm-metric-label"},"\u7EC4\u4EF6")),R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.routes??0),R.createElement("span",{className:"cm-metric-label"},"\u8DEF\u7531")),R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.functions??0),R.createElement("span",{className:"cm-metric-label"},"\u51FD\u6570")),R.createElement("div",{className:"cm-metric"},R.createElement("span",{className:"cm-metric-num"},u.requests??0),R.createElement("span",{className:"cm-metric-label"},"\u8BF7\u6C42\u70B9")))),R.createElement(St,{span:7,title:o("entryCard"),sub:o("entryHint")},y.length>0?R.createElement("div",{className:"cm-list"},y.map(m=>R.createElement("div",{className:"cm-list-row",key:m.id,onClick:()=>n.selectNode(m.id)},R.createElement("span",{className:"cm-legend-swatch",style:{color:ft[m.kind]||"var(--cm-text-3)",width:6,height:6,borderRadius:3}}),R.createElement("div",{className:"cm-list-main"},R.createElement("span",{className:"cm-list-title"},m.label),R.createElement("span",{className:"cm-list-sub cm-mono"},m.file,m.line?`:${m.line}`:""))))):R.createElement(Ce,{title:o("emptyView"),hint:o("emptyViewHint")})),R.createElement(St,{span:5,title:o("hubCard"),sub:o("hubHint")},x.length>0?R.createElement("div",{className:"cm-list"},x.map(m=>R.createElement("div",{className:"cm-list-row",key:m.id,onClick:()=>n.selectNode(m.id)},R.createElement("div",{className:"cm-list-main"},R.createElement("span",{className:"cm-list-title"},m.label),R.createElement("span",{className:"cm-list-sub cm-mono"},m.file)),R.createElement("span",{className:"cm-num"},"\u88AB\u5F15 ",String(m.meta?.inDegree??0))))):R.createElement(Ce,{title:o("emptyView"),hint:o("emptyViewHint")})),R.createElement(St,{span:12,title:o("orderCard"),sub:a?o("aiSaved"):s?"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u843D\u76D8":"",actions:R.createElement(ue,{icon:R.createElement(Nt,null),disabled:c,onClick:g},o(c?"interpreting":"interpret"))},s?R.createElement(Ye,{text:s}):v.length>0?R.createElement("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:6,fontSize:12.5,lineHeight:1.6,color:"var(--cm-text-2)"}},v.map((m,k)=>R.createElement("li",{key:k},m))):R.createElement(Ce,{title:o("emptyView"),hint:o("emptyViewHint")})),R.createElement(St,{span:12,title:o("mapCard"),sub:o("mapHint"),flat:!0},R.createElement("div",{style:{height:e.compact?340:460,border:"0.5px solid var(--cm-border)",borderRadius:12,overflow:"hidden",background:"var(--cm-bg)"}},R.createElement(Uo,{graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:t.snapshot?.settings?.layout?.mode==="3d",selectedId:t.node?.id||null,highlight:new Set,highlightKey:"",onSelect:m=>n.selectNode(m?.id||null),compact:e.compact})))))}function es(e){let{state:t,actions:n,tr:o,view:r}=e,i=t.graphs[r],[s,a]=R.useState(""),[c,l]=R.useState(0),[d,f]=R.useState(!1);R.useEffect(()=>{if(!t.snapshot?.active)return;let m=String(t.snapshot.status?.phase||"idle");["idle","ready","error"].includes(m)&&n.loadView(r)},[r,t.snapshot?.active?.root,t.snapshot?.revision,t.snapshot?.status?.phase]);let u=R.useMemo(()=>{let m=s.trim().toLowerCase();if(!m||!i)return[];let k=new Set;for(let _ of i.nodes)(String(_.label).toLowerCase().includes(m)||String(_.id).toLowerCase().includes(m)||String(_.file||"").toLowerCase().includes(m))&&k.add(_.id);for(let _ of i.edges)k.has(_.source)?k.add(_.target):k.has(_.target)&&k.add(_.source);return[...k].sort()},[s,i]),h=u.join("|"),p=R.useMemo(()=>new Set(u),[h]),y=s.trim(),x=y?u.length:0,b=t.snapshot?.settings?.layout?.mode||"2d";if(!i){let m=String(t.snapshot?.status?.phase||"idle"),k=!["idle","ready","error"].includes(m);return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o(k?"statusRunning":"emptyNoFacts"),hint:k?String(t.snapshot?.status?.message||o("emptyNoFactsHint")):o("emptyNoFactsHint"),action:k?void 0:R.createElement(ue,{variant:"primary",icon:R.createElement(ot,null),onClick:n.scan},o("scanNow"))}))}if(i.empty)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("emptyNoFacts"),hint:o("emptyNoFactsHint"),action:R.createElement(ue,{variant:"primary",icon:R.createElement(ot,null),onClick:n.scan},o("scanNow"))}));if((i.nodes||[]).length===0)return R.createElement("div",{className:"cm-scroll"},R.createElement(Ce,{title:o("emptyView"),hint:o("emptyViewHint")}));let v=t.aiText[`view:${r}`]||i.viewSummary||"",g=async()=>{f(!0);try{await n.interpret({view:r})}finally{f(!1)}};return R.createElement("div",{className:"cm-graph"},R.createElement("div",{className:"cm-graph-toolbar"},R.createElement("span",{className:"cm-graph-sub",title:i.subtitle},i.subtitle||""," \xB7 ",(i.nodes||[]).length," ",o("nodesCount")," / ",(i.edges||[]).length," ",o("edgesCount")),R.createElement("div",{className:"cm-spacer"}),i.view==="logic"||i.view==="flow"?R.createElement($k,{nodes:i.nodes,tr:o}):null,R.createElement("label",{className:"cm-search"},R.createElement(Ss,null),R.createElement("input",{value:s,placeholder:o("search"),onChange:m=>a(m.target.value)}),y?R.createElement("span",{style:{fontSize:10.5,color:"var(--cm-text-3)",whiteSpace:"nowrap"}},x>0?`${x} \u547D\u4E2D`:"\u65E0\u5339\u914D"):null),y?R.createElement("button",{type:"button",className:"cm-btn","data-variant":"ghost",onClick:()=>a("")},o("cancel")):null,R.createElement(He,{title:o("fit"),onClick:()=>l(m=>m+1)},R.createElement(_s,null)),R.createElement(ue,{icon:R.createElement(Nt,null),disabled:d||t.snapshot?.settings?.ai?.enabled===!1,onClick:g},o(d?"interpreting":"interpret"))),R.createElement("div",{className:"cm-canvas","data-split":b==="split"?"1":void 0},R.createElement(Uo,{key:`a-${c}`,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:b==="3d",selectedId:t.node?.id||null,highlight:p,highlightKey:h,onSelect:m=>n.selectNode(m?.id||null),compact:e.compact}),b==="split"?R.createElement(R.Fragment,null,R.createElement("div",{className:"cm-split-divider","aria-hidden":!0}),R.createElement(Uo,{key:`b-${c}`,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:!0,selectedId:t.node?.id||null,highlight:p,highlightKey:h,onSelect:m=>n.selectNode(m?.id||null),compact:e.compact})):null),d?R.createElement("div",{className:"cm-ai-panel"},R.createElement("div",{className:"cm-section-title"},o("aiCard")),R.createElement("div",{className:"cm-note-pending"},R.createElement("span",{className:"cm-spinner"}),o("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09")):v?R.createElement("div",{className:"cm-ai-panel"},R.createElement("div",{className:"cm-section-title",style:{display:"flex",alignItems:"center"}},o("aiCard"),R.createElement("span",{style:{flex:1}}),R.createElement("span",{style:{fontSize:10.5,color:"var(--cm-text-3)",fontWeight:400}},i.viewSummary?"\u5DF2\u4FDD\u5B58\u5230 overlay.json":"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u4FDD\u5B58")),R.createElement(Ye,{text:v,compact:!0})):null)}function ts(e){let{state:t,tr:n}=e,o=t.snapshot?.catalog||[],r=t.snapshot?.views||["overview","interaction","logic","flow","data"],i=s=>{let a=o.find(l=>l.id===s),c=`view${s.charAt(0).toUpperCase()}${s.slice(1)}`;return a?.title||n(c)};return R.createElement("div",{className:"cm-tabs",role:"tablist"},r.map(s=>{let a=jt[s]||jt.overview,l=t.graphs[s]?.nodes?.length??o.find(d=>d.id===s)?.count;return R.createElement("button",{key:s,type:"button",role:"tab","aria-selected":t.activeView===s,className:"cm-tab","data-active":t.activeView===s?"1":"0",onClick:()=>e.onPick(s)},R.createElement(a,{size:14}),i(s),l?R.createElement("span",{className:"cm-tab-badge"},l):null)}))}function ns(e){let{detail:t,loading:n,tr:o,actions:r}=e,[i,s]=j.useState(null),[a,c]=j.useState(!1),[l,d]=j.useState(!1),[f,u]=j.useState(!1);if(j.useEffect(()=>{s(null),d(!1),u(!1)},[t?.id]),n)return j.createElement("aside",{className:"cm-detail"},j.createElement("div",{className:"cm-detail-head"},j.createElement("div",{className:"cm-detail-title"},j.createElement("span",{className:"cm-detail-name"},o("statusRunning"))),j.createElement(He,{title:o("close"),onClick:e.onClose},j.createElement(rr,null))));if(!t)return null;let h=t.stats||{},p=t.note?.text||"",y=typeof i=="string"?i:p,x=i!==null&&i!==p,b=()=>{r.saveNote(t.id,y),s(null),d(!1),u(!1)},v=()=>{s(null),d(!1),u(!1)},g=async()=>{c(!0);try{let m=await r.interpret({nodeId:t.id});m&&(s(m),d(!0))}finally{c(!1)}};return j.createElement("aside",{className:"cm-detail"},j.createElement("div",{className:"cm-detail-head"},j.createElement("div",{className:"cm-detail-title"},j.createElement("span",{className:"cm-detail-name"},t.name),j.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},j.createElement(Se,null,Wn(o,t.kind)),t.file?j.createElement("span",{className:"cm-mono",style:{color:"var(--cm-text-3)",fontSize:11}},t.file,":",t.line):null)),j.createElement("div",{style:{display:"flex",gap:2}},t.file?j.createElement(He,{title:o("openFile"),onClick:()=>r.openFile(t.file,t.line)},j.createElement(mn,null)):null,t.file?j.createElement(He,{title:o("copyPath"),onClick:()=>r.copy(`${t.file}${t.line?":"+t.line:""}`)},j.createElement(Ns,null)):null,j.createElement(He,{title:o("close"),onClick:e.onClose},j.createElement(rr,null)))),j.createElement("div",{className:"cm-detail-body"},Object.keys(h).length>0&&j.createElement("section",null,j.createElement("div",{className:"cm-section-title"},o("detailOverview")),j.createElement("dl",{className:"cm-kv"},h.loc?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u884C\u6570"),j.createElement("dd",null,String(h.loc))):null,h.symbols!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u7B26\u53F7"),j.createElement("dd",null,String(h.symbols))):null,h.exports!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,o("detailExports")),j.createElement("dd",null,String(h.exports))):null,h.in!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u88AB\u5F15\u7528"),j.createElement("dd",null,String(h.in))):null,h.out!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u4F9D\u8D56"),j.createElement("dd",null,String(h.out))):null,h.role?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u89D2\u8272"),j.createElement("dd",null,String(h.role))):null)),j.createElement("section",null,j.createElement("div",{className:"cm-section-title",style:{display:"flex",alignItems:"center"}},o("detailNote"),j.createElement("span",{style:{flex:1}}),f?null:j.createElement(ue,{variant:"ghost",icon:j.createElement(Es,{size:13}),onClick:()=>{s(y),u(!0)}},o("edit")),j.createElement(ue,{variant:"ghost",icon:j.createElement(Nt,{size:13}),disabled:a,onClick:g},o(a?"interpreting":"interpret"))),f?j.createElement(j.Fragment,null,j.createElement("textarea",{className:"cm-textarea",value:y,placeholder:o("detailNoteHint"),onChange:m=>s(m.target.value),rows:8,autoFocus:!0}),j.createElement("div",{style:{display:"flex",gap:6,marginTop:6,alignItems:"center"}},j.createElement(ue,{variant:"primary",onClick:b},o("save")),j.createElement(ue,{variant:"ghost",onClick:v},o("cancel")),j.createElement("span",{style:{fontSize:11,color:"var(--cm-text-3)"}},"\u652F\u6301 Markdown"))):a?j.createElement("div",{className:"cm-note-pending"},j.createElement("span",{className:"cm-spinner"}),o("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09"):j.createElement(j.Fragment,null,y.trim()?j.createElement(Ye,{text:y,compact:!0}):j.createElement("div",{className:"cm-note-empty"},o("detailNoteHint")),x?j.createElement("div",{style:{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}},j.createElement(ue,{variant:"primary",onClick:b},o("save")),j.createElement(ue,{variant:"ghost",onClick:v},o("cancel")),l?j.createElement("span",{style:{fontSize:11,color:"var(--cm-text-3)"}},"AI \u5EFA\u8BAE \xB7 \u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165 overlay.json"):null):null)),t.symbols.length>0&&j.createElement("section",null,j.createElement("div",{className:"cm-section-title"},o("detailSymbols")," \xB7 ",t.symbols.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.symbols.slice(0,40).map(m=>j.createElement(Se,{key:`${m.kind}:${m.name}`,title:`${m.kind} \xB7 ${m.line}`},m.name)))),t.imports.length>0&&j.createElement("section",null,j.createElement("div",{className:"cm-section-title"},o("detailDeps")," \xB7 ",t.imports.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.imports.slice(0,24).map(m=>j.createElement(Se,{key:m,onClick:()=>r.copy(m),title:m},m)))),t.importers.length>0&&j.createElement("section",null,j.createElement("div",{className:"cm-section-title"},o("detailImporters")," \xB7 ",t.importers.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.importers.slice(0,24).map(m=>j.createElement(Se,{key:m,onClick:()=>r.copy(m),title:m},m.split("/").pop())))),t.snippet&&j.createElement("section",null,j.createElement("div",{className:"cm-section-title"},o("detailSnippet")),j.createElement("pre",{className:"cm-snippet"},t.snippet))))}var os={nav:"codemind",viewTab:"codemind",settingsSection:"codemind",settingsSectionDesc:"\u9879\u76EE\u7ED3\u6784\u56FE\u4E0E AI \u89E3\u8BFB",viewOverview:"\u603B\u89C8",viewInteraction:"\u4EA4\u4E92\u5C42",viewLogic:"\u4EE3\u7801\u903B\u8F91",viewFlow:"\u6D41\u7A0B",viewData:"\u6570\u636E\u6D41",refresh:"\u91CD\u65B0\u5206\u6790",analyzing:"\u5206\u6790\u4E2D",ready:"\u5DF2\u5206\u6790",idle:"\u672A\u5206\u6790",failed:"\u5206\u6790\u5931\u8D25",scanning:"\u6B63\u5728\u626B\u63CF",loadCached:"\u5DF2\u8F7D\u5165\u4E0A\u6B21\u5206\u6790",fit:"\u9002\u914D\u89C6\u56FE",search:"\u641C\u7D22\u8282\u70B9",openFull:"\u5728\u5B8C\u6574\u9875\u9762\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236",interpret:"AI \u89E3\u8BFB",interpreting:"\u89E3\u8BFB\u4E2D\u2026",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",close:"\u5173\u95ED",edit:"\u7F16\u8F91",scanNow:"\u5F00\u59CB\u5206\u6790",rescan:"\u91CD\u65B0\u626B\u63CF",openNode:"\u67E5\u770B\u8BE6\u60C5",chooseProject:"\u9009\u62E9\u9879\u76EE",projectCard:"\u9879\u76EE",scaleCard:"\u89C4\u6A21",entryCard:"\u5165\u53E3",entryHint:"\u8BF7\u6C42\u4ECE\u8FD9\u4E9B\u5730\u65B9\u8FDB\u5165\u7CFB\u7EDF",hubCard:"\u67A2\u7EBD",hubHint:"\u88AB\u5F15\u7528\u6700\u591A\u3001\u7B26\u53F7\u6700\u591A\u7684\u6A21\u5757",orderCard:"\u9605\u8BFB\u987A\u5E8F",mapCard:"\u7ED3\u6784\u5730\u56FE",mapHint:"\u70B9\u51FB\u8282\u70B9\u67E5\u770B\u8BE6\u60C5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u62D6\u62FD\u5E73\u79FB",aiCard:"AI \u89E3\u8BFB",aiEmpty:"\u8FD8\u6CA1\u6709\u89E3\u8BFB\u3002\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u8BA9\u5F53\u524D\u6A21\u578B\u8BFB\u4E00\u904D\u8FD9\u5F20\u56FE\u3002",aiSaved:"\u89E3\u8BFB\u5DF2\u5199\u5165 overlay.json\uFF0C\u4E0B\u6B21\u6253\u5F00\u8FD8\u5728\u3002",emptyNoProject:"\u8FD8\u6CA1\u6709\u9009\u62E9\u8981\u5206\u6790\u7684\u9879\u76EE",emptyNoProjectHint:"codemind \u4F1A\u81EA\u52A8\u5206\u6790\u5F53\u524D\u4F1A\u8BDD\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u624B\u52A8\u586B\u4E00\u4E2A\u7EDD\u5BF9\u8DEF\u5F84\u3002",emptyNoFacts:"\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",emptyNoFactsHint:"\u70B9\u300C\u5F00\u59CB\u5206\u6790\u300D\u626B\u63CF\u9879\u76EE\u7ED3\u6784\u3002\u5927\u4ED3\u5E93\u4F1A\u5148\u7ED9\u51FA\u4E3B\u5E72\u7684\u5F62\u72B6\uFF0C\u518D\u6309\u9700\u5C55\u5F00\u3002",emptyView:"\u8FD9\u4E2A\u89C6\u56FE\u6CA1\u6709\u5185\u5BB9",emptyViewHint:"\u53EF\u80FD\u662F\u9879\u76EE\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u7ED3\u6784\uFF0C\u6216\u8005\u5F53\u524D\u5206\u6790\u6DF1\u5EA6\u6CA1\u6709\u8986\u76D6\u5230\u3002",pathPlaceholder:"/absolute/path/to/project",kindRoute:"\u8DEF\u7531",kindEntry:"\u5165\u53E3",kindComponent:"\u7EC4\u4EF6",kindFunction:"\u51FD\u6570",kindHandler:"\u5904\u7406",kindEvent:"\u4E8B\u4EF6",kindModule:"\u6A21\u5757",kindData:"\u6570\u636E",kindApi:"\u63A5\u53E3",kindDb:"\u6570\u636E\u5E93",kindEnv:"\u73AF\u5883",kindLayer:"\u5206\u5C42",kindPlaceholder:"\u7A7A",kindNote:"\u6CE8\u89E3",detailOverview:"\u6982\u89C8",detailSymbols:"\u7B26\u53F7",detailDeps:"\u4F9D\u8D56",detailImporters:"\u88AB\u5F15\u7528",detailSnippet:"\u4EE3\u7801\u7247\u6BB5",detailNote:"\u6CE8\u89E3",detailNoteHint:"\u5199\u5728\u8FD9\u91CC\u7684\u6CE8\u89E3\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u91CC\u7684 overlay.json\uFF0C\u548C AI \u7684\u6539\u52A8\u653E\u5728\u4E00\u8D77\u3002",detailNoFile:"\u8FD9\u4E2A\u8282\u70B9\u6CA1\u6709\u5BF9\u5E94\u6587\u4EF6",detailLines:"\u884C",detailExports:"\u5BFC\u51FA",statusRunning:"\u6B63\u5728\u5206\u6790",statusIdle:"\u5F85\u5206\u6790",statusDone:"\u5206\u6790\u5B8C\u6210",statusError:"\u51FA\u9519\u4E86",statusFiles:"\u6587\u4EF6",legend:"\u56FE\u4F8B",nodesCount:"\u8282\u70B9",edgesCount:"\u8FDE\u7EBF",zoomHint:"\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB",rightTitle:"\u7ED3\u6784\u901F\u89C8",rightContext:"\u5F53\u524D\u8282\u70B9",rightNoSelection:"\u5728 codemind \u9875\u9762\u91CC\u70B9\u4E00\u4E2A\u8282\u70B9\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u7684\u7ED3\u6784\u3002",rightSummary:"\u9879\u76EE\u6458\u8981",rightViews:"\u89C6\u56FE",rightAi:"AI \u89E3\u8BFB",rightStatus:"\u5206\u6790\u72B6\u6001",rightOpenPage:"\u6253\u5F00\u5B8C\u6574\u9875\u9762",setView:"\u9ED8\u8BA4\u9875\u9762",setViewHint:"\u6253\u5F00 codemind \u65F6\u5148\u770B\u5230\u54EA\u4E00\u9875\u3002",setAuto:"\u81EA\u52A8\u5206\u6790",setAutoHint:"\u6253\u5F00\u9875\u9762\u65F6\u662F\u5426\u81EA\u52A8\u626B\u63CF\uFF1Bwatch \u4F1A\u5728\u540E\u7EED\u7248\u672C\u652F\u6301\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u3002",setAutoOnOpen:"\u6253\u5F00\u5373\u5206\u6790",setAutoManual:"\u624B\u52A8",setAutoWatch:"\u6587\u4EF6\u53D8\u66F4\u589E\u91CF",setDepth:"\u5206\u6790\u89C4\u6A21",setDepthHint:"\u5355\u6B21\u6700\u591A\u89E3\u6790\u591A\u5C11\u4E2A\u4EE3\u7801\u6587\u4EF6\uFF1B\u8D85\u51FA\u540E\u6309\u201C\u6D45\u5C42\u3001\u6E90\u7801\u76EE\u5F55\u3001\u975E\u6D4B\u8BD5\u201D\u4F18\u5148\u4FDD\u7559\u3002",setMaxFiles:"\u6700\u5927\u6587\u4EF6\u6570",setMaxBytes:"\u5355\u6587\u4EF6\u4E0A\u9650",setInclude:"\u5305\u542B glob",setIncludeHint:"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u7A7A = \u5168\u90E8\u4EE3\u7801\u6587\u4EF6\u3002\u4F8B\u5982 src/**",setExclude:"\u6392\u9664 glob",setExcludeHint:"\u6BCF\u884C\u4E00\u4E2A\u3002\u4F8B\u5982 **/*.test.ts\u3001legacy/**",setPython:"\u89E3\u6790 Python",setPythonHint:"\u7528 CPython \u7684 ast \u6A21\u5757\u89E3\u6790 .py\uFF1B\u627E\u4E0D\u5230\u89E3\u91CA\u5668\u65F6\u9000\u5316\u4E3A\u6B63\u5219\u8FD1\u4F3C\u3002",setAi:"AI \u89E3\u8BFB",setAiHint:"\u5141\u8BB8\u9875\u9762\u4E0A\u7684\u300CAI \u89E3\u8BFB\u300D\u6309\u94AE\u8C03\u7528\u6A21\u578B\u3002",setModel:"\u89E3\u8BFB\u6A21\u578B",setModelHint:"\u9ED8\u8BA4\u8DDF\u968F DSH \u7684\u9ED8\u8BA4\u6A21\u578B\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u6307\u5B9A\u3002\u70B9\u300C\u6D4B\u8BD5\u300D\u4F1A\u771F\u8DD1\u4E00\u6B21\uFF0C\u786E\u8BA4\u8FD9\u4E2A\u6A21\u578B\u80FD\u5410\u51FA\u6B63\u6587\u3002",setTestModel:"\u6D4B\u8BD5\u6A21\u578B",setTesting:"\u6D4B\u8BD5\u4E2D\u2026",setScope:"\u89E3\u8BFB\u7C92\u5EA6",setScopeView:"\u6574\u5F20\u56FE",setScopeModule:"\u5355\u4E2A\u6A21\u5757",setLayout:"\u56FE\u5E03\u5C40",setDirection:"\u65B9\u5411",setDirectionRight:"\u4ECE\u5DE6\u5230\u53F3",setDirectionDown:"\u4ECE\u4E0A\u5230\u4E0B",setDensity:"\u5BC6\u5EA6",setDensityCompact:"\u7D27\u51D1",setDensityComfortable:"\u5BBD\u677E",setAnimate:"\u52A8\u753B",setColorful:"\u5F69\u8272\u8FDE\u7EBF",setColorfulHint:"\u6309\u5173\u7CFB\u7C7B\u578B\u7ED9\u8FDE\u7EBF\u4E0A\u8272\uFF08\u6E32\u67D3 / \u8C03\u7528 / \u6570\u636E / \u63A5\u53E3\uFF09\uFF1B\u5173\u6389\u5C31\u7EDF\u4E00\u4E2D\u6027\u7070\uFF0C\u53EA\u9760\u8D70\u5411\u533A\u5206\u3002",setMode:"\u89C6\u56FE\u6A21\u5F0F",setModeHint:"2D \u5E73\u9762 / 3D \u7ACB\u4F53\uFF08\u7B49\u8F74\u6D4B\u3001\u6309\u6DF1\u5EA6\u7F29\u653E\u8FDB\u6DF1\uFF09/ \u5E76\u6392\uFF08\u5DE6 2D\u3001\u53F3 3D\uFF0C\u5404\u5360\u4E00\u534A\uFF09\u3002",setMode2d:"2D",setMode3d:"3D",setModeSplit:"\u5E76\u6392",setEdgeWidth:"\u8FDE\u7EBF\u7C97\u7EC6",setEdgeWidthHint:"\u7EBF\u592A\u5BC6\u65F6\u8C03\u7EC6\u4E00\u70B9\uFF0C\u7BAD\u5934\u4F1A\u8DDF\u7740\u53D8\u5C0F\u3002",setThin:"\u7EC6",setNormal:"\u6807\u51C6",setThick:"\u7C97",setAnimateHint:"AI \u65B0\u589E\u7684\u8FDE\u7EBF\u4F7F\u7528\u6D41\u52A8\u865A\u7EBF\u3002",setLang:"\u754C\u9762\u8BED\u8A00",setLangAuto:"\u8DDF\u968F\u5BBF\u4E3B",setStorage:"\u5B58\u50A8",setStorageHint:"\u5206\u6790\u4EA7\u7269\u5199\u5728\u9879\u76EE\u91CC\u7684\u8FD9\u4E2A\u76EE\u5F55\uFF0C\u53EF\u63D0\u4EA4\u3001\u53EF\u5206\u4EAB\u3002",setAtlasDir:"\u4EA7\u7269\u76EE\u5F55",setClearCache:"\u6E05\u7A7A\u672C\u673A\u7F13\u5B58",setClearCacheHint:"\u5220\u9664\u4E8B\u5B9E\u5C42\u7F13\u5B58\uFF08\u4E0D\u52A8 overlay.json\uFF09\uFF0C\u4E0B\u6B21\u6253\u5F00\u4F1A\u91CD\u65B0\u626B\u63CF\u3002",setClearOverlay:"\u5220\u9664\u9879\u76EE\u91CC\u7684 overlay.json",setClearOverlayHint:"\u6062\u590D\u4E3A\u7EAF\u81EA\u52A8\u7ED3\u679C\uFF0CAI \u7684\u6539\u52A8\u4E0E\u6CE8\u89E3\u4F1A\u4E00\u8D77\u6D88\u5931\u3002",setCurrentProject:"\u5F53\u524D\u9879\u76EE",setPythonFound:"Python \u89E3\u6790\u5668",setPythonMissing:"\u672A\u627E\u5230 Python \u89E3\u91CA\u5668\uFF08\u4F7F\u7528\u6B63\u5219\u8FD1\u4F3C\uFF09",setSaved:"\u5DF2\u4FDD\u5B58",setDanger:"\u5371\u9669\u64CD\u4F5C",toastScanStarted:"\u5DF2\u5F00\u59CB\u5206\u6790",toastNoteSaved:"\u6CE8\u89E3\u5DF2\u4FDD\u5B58",toastSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",toastCleared:"\u5DF2\u6E05\u7A7A",aiDisabled:"AI \u89E3\u8BFB\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED",noModel:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u91CC\u6307\u5B9A",openInPage:"\u5728 codemind \u4E2D\u6253\u5F00",openFile:"\u6253\u5F00\u6587\u4EF6",selectProject:"\u5207\u6362\u9879\u76EE\u2026"},Hk={nav:"codemind",viewTab:"codemind",settingsSection:"codemind",settingsSectionDesc:"Project structure graphs and AI reading",viewOverview:"Overview",viewInteraction:"Interaction",viewLogic:"Code logic",viewFlow:"Flow",viewData:"Data flow",refresh:"Analyze again",analyzing:"Analyzing",ready:"Analyzed",idle:"Not analyzed",failed:"Failed",scanning:"Scanning",loadCached:"Loaded from cache",fit:"Fit view",search:"Find node",openFull:"Open full page",copyPath:"Copy path",copied:"Copied",interpret:"Explain with AI",interpreting:"Explaining\u2026",save:"Save",cancel:"Cancel",close:"Close",edit:"Edit",scanNow:"Start analysis",rescan:"Analyze again",openNode:"Details",chooseProject:"Choose project",projectCard:"Project",scaleCard:"Size",entryCard:"Entry points",entryHint:"Where requests enter the system",hubCard:"Hubs",hubHint:"Modules with the most references and symbols",orderCard:"Reading order",mapCard:"Structure map",mapHint:"Click a node for details; scroll to zoom, drag to pan",aiCard:"AI reading",aiEmpty:"No reading yet. Ask the current model to read this graph.",aiSaved:"Saved into overlay.json and kept for next time.",emptyNoProject:"No project selected",emptyNoProjectHint:"codemind follows the session working directory. You can also paste an absolute path.",emptyNoFacts:"Nothing analyzed yet",emptyNoFactsHint:"Start an analysis. Large repos first get the backbone shape, then details on demand.",emptyView:"This view is empty",emptyViewHint:"The project may not have that structure, or the current depth missed it.",pathPlaceholder:"/absolute/path/to/project",kindRoute:"route",kindEntry:"entry",kindComponent:"component",kindFunction:"function",kindHandler:"handler",kindEvent:"event",kindModule:"module",kindData:"data",kindApi:"API",kindDb:"database",kindEnv:"env",kindLayer:"layer",kindPlaceholder:"empty",kindNote:"note",detailOverview:"Overview",detailSymbols:"Symbols",detailDeps:"Imports",detailImporters:"Imported by",detailSnippet:"Snippet",detailNote:"Note",detailNoteHint:"Notes are stored in the project overlay.json together with AI edits.",detailNoFile:"This node has no file",detailLines:"lines",detailExports:"Exports",statusRunning:"Analyzing",statusIdle:"Idle",statusDone:"Ready",statusError:"Error",statusFiles:"files",legend:"Legend",nodesCount:"nodes",edgesCount:"edges",zoomHint:"Scroll to zoom \xB7 drag to pan",rightTitle:"Structure",rightContext:"Selected node",rightNoSelection:"Click a node in the codemind page to see its structure here.",rightSummary:"Project summary",rightViews:"Views",rightAi:"AI reading",rightStatus:"Analysis",rightOpenPage:"Open full page",setView:"Default page",setViewHint:"Which page opens first.",setAuto:"Analyze on open",setAutoHint:"Scan when the page opens; watch mode arrives later.",setAutoOnOpen:"On open",setAutoManual:"Manual",setAutoWatch:"On file change",setDepth:"Analysis size",setDepthHint:"Maximum code files parsed per run; the rest are dropped by depth and role.",setMaxFiles:"Max files",setMaxBytes:"Max file size",setInclude:"Include globs",setIncludeHint:"One per line; empty = all code files, e.g. src/**",setExclude:"Exclude globs",setExcludeHint:"One per line, e.g. **/*.test.ts, legacy/**",setPython:"Parse Python",setPythonHint:"Uses CPython ast; falls back to a regex approximation without an interpreter.",setAi:"AI reading",setAiHint:"Allow the on-page Explain button to call a model.",setModel:"Model",setModelHint:"Follows the DSH default model unless set here. Test runs one real call to confirm the model returns text.",setTestModel:"Test model",setTesting:"Testing\u2026",setScope:"Scope",setScopeView:"Whole graph",setScopeModule:"Single module",setLayout:"Layout",setDirection:"Direction",setDirectionRight:"Left to right",setDirectionDown:"Top to bottom",setDensity:"Density",setDensityCompact:"Compact",setDensityComfortable:"Comfortable",setAnimate:"Animation",setColorful:"Colored edges",setColorfulHint:"Tint edges by relation (render / call / data / API). Turn off for neutral gray that relies on routing alone.",setMode:"View mode",setModeHint:"2D flat / 3D isometric (depth-scaled) / side by side (2D left, 3D right, half width each).",setMode2d:"2D",setMode3d:"3D",setModeSplit:"Split",setEdgeWidth:"Edge width",setEdgeWidthHint:"Thinner lines for dense graphs; arrowheads scale with it.",setThin:"Thin",setNormal:"Normal",setThick:"Thick",setAnimateHint:"AI-added edges render as flowing dashes.",setLang:"Interface language",setLangAuto:"Follow host",setStorage:"Storage",setStorageHint:"Analysis artifacts live in this project folder and can be committed.",setAtlasDir:"Artifact folder",setClearCache:"Clear local cache",setClearCacheHint:"Drops the facts cache (keeps overlay.json); next open rescans.",setClearOverlay:"Delete overlay.json",setClearOverlayHint:"Restores pure automatic output; AI edits and notes are removed.",setCurrentProject:"Current project",setPythonFound:"Python parser",setPythonMissing:"No Python interpreter (regex approximation)",setSaved:"Saved",setDanger:"Danger zone",toastScanStarted:"Analysis started",toastNoteSaved:"Note saved",toastSettingsSaved:"Settings saved",toastCleared:"Cleared",aiDisabled:"AI reading is disabled in settings",noModel:"No model available; pick one in settings",openInPage:"Open in codemind",openFile:"Open file",selectProject:"Switch project\u2026"},Vk={zh:os,en:Hk};function qn(e){let t=Vk[e]||os,n=os;return o=>t[o]??n[o]??o}function Yn(e,t){if(e==="zh"||e==="en")return e;let n=String(t||"").toLowerCase();return n.startsWith("zh")?"zh":n.startsWith("en")?"en":"zh"}function is(e,t){let n=(()=>{try{if(typeof t=="function"){let i=t();if(typeof i=="string"&&i.trim())return i}}catch{}try{return document.documentElement.lang||"zh"}catch{return"zh"}})(),o=Yn(e.snapshot?.settings?.locale,n);return[H.useMemo(()=>qn(o),[o]),o]}function rs(e){let t=e.snapshot?.active;return t?{name:t.name,root:t.root}:null}function Bk(e){let{state:t,tr:n,actions:o}=e,r=rs(t),[i,s]=H.useState(!1),[a,c]=H.useState(""),l=()=>{let d=a.trim();d&&o.activate(d),s(!1),c("")};return H.createElement("div",{className:"cm-topbar",style:{flexWrap:"wrap"}},H.createElement("div",{className:"cm-brand"},H.createElement("span",{className:"cm-logo"},H.createElement(Le,{size:16,active:!0})),H.createElement("span",{className:"cm-title"},"codemind")),r?H.createElement("div",{className:"cm-project"},H.createElement("button",{type:"button",className:"cm-project-name cm-link",title:n("selectProject"),onClick:()=>s(d=>!d),style:{border:"none",background:"transparent",padding:0,font:"inherit",cursor:"pointer"}},r.name),e.compact?null:H.createElement("span",{className:"cm-project-path",title:r.root},r.root)):null,H.createElement("div",{className:"cm-spacer"}),H.createElement(Qo,{status:t.snapshot?.status,tr:n}),r?H.createElement(H.Fragment,null,H.createElement(ue,{variant:"ghost",onClick:()=>s(d=>!d),title:n("selectProject")},n("selectProject").replace("\u2026","")),H.createElement(ue,{icon:H.createElement(ot,null),onClick:o.scan},n("rescan"))):null,i?H.createElement("div",{style:{flexBasis:"100%",display:"flex",gap:8,paddingTop:6}},H.createElement("input",{className:"cm-input",style:{fontFamily:"var(--dsh-font-family-code, ui-monospace, monospace)",fontSize:11.5},value:a,placeholder:n("pathPlaceholder"),onChange:d=>c(d.target.value),onKeyDown:d=>{d.key==="Enter"&&l(),d.key==="Escape"&&s(!1)},autoFocus:!0}),H.createElement(ue,{variant:"primary",onClick:l},n("scanNow")),H.createElement(ue,{variant:"ghost",onClick:()=>s(!1)},n("cancel"))):null)}function ss(e){let{state:t,actions:n}=e,[o]=is(t,e.hostLanguage),r=t.activeView||"overview",i=s=>n.setView(s);return H.createElement("div",{className:"cm-root"},H.createElement(Bk,{state:t,tr:o,actions:n}),t.error?H.createElement("div",{className:"cm-error",style:{alignItems:"center"}},H.createElement("span",{style:{flex:1}},t.error),n.retry?H.createElement(ue,{variant:"ghost",onClick:n.retry},"\u91CD\u8BD5"):null,n.dismissError?H.createElement(He,{title:o("close"),onClick:n.dismissError},H.createElement("span",{style:{fontSize:12}},"\u2715")):null):null,H.createElement("div",{className:"cm-body"},H.createElement("div",{className:"cm-main"},t.snapshot?.active?H.createElement(ts,{state:t,tr:o,onPick:i}):null,r==="overview"?H.createElement(Ji,{state:t,actions:n,tr:o,lang:"zh"}):H.createElement(es,{state:t,actions:n,tr:o,view:r})),t.node||t.nodeLoading?H.createElement(ns,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:o,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?H.createElement("div",{className:"cm-toast"},t.toast):null)}function as(e){let{state:t,actions:n}=e,[o]=is(t,e.hostLanguage),r=t.activeView||"overview";return H.createElement("div",{className:"cm-root cm-inline"},H.createElement("div",{className:"cm-topbar",style:{minHeight:44,paddingTop:0}},H.createElement("div",{className:"cm-brand"},H.createElement("span",{className:"cm-logo",style:{width:22,height:22,borderRadius:7}},H.createElement(Le,{size:14,active:!0})),H.createElement("span",{className:"cm-title",style:{fontSize:13}},"codemind")),rs(t)?H.createElement("span",{className:"cm-project-name"},rs(t).name):null,H.createElement("div",{className:"cm-spacer"}),H.createElement(Qo,{status:t.snapshot?.status,tr:o}),H.createElement(ue,{variant:"ghost",icon:H.createElement(mn,{size:13}),onClick:()=>e.onOpenPanel?.()},o("openFull")),H.createElement(ue,{icon:H.createElement(ot,null),onClick:n.scan},o("rescan"))),t.snapshot?.active?H.createElement(ts,{state:t,tr:o,onPick:i=>n.setView(i),compact:!0}):null,t.error?H.createElement("div",{className:"cm-error"},t.error):null,H.createElement("div",{className:"cm-body"},H.createElement("div",{className:"cm-main"},r==="overview"?H.createElement(Ji,{state:t,actions:n,tr:o,lang:"zh",compact:!0}):H.createElement(es,{state:t,actions:n,tr:o,view:r,compact:!0})),t.node||t.nodeLoading?H.createElement(ns,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:o,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?H.createElement("div",{className:"cm-toast"},t.toast):null)}function cs(e){let{state:t,actions:n}=e,[o]=is(t,e.hostLanguage),[r,i]=H.useState(!1),s=t.snapshot,a=s?.summary,c=a?.counts||{},l=t.node,d=t.activeView||"overview",f=t.aiText[`view:${d}`]||d==="overview"&&t.graphs.overview?.overviewText||"",u=s?.settings?.ai?.enabled!==!1,h=async()=>{if(l){i(!0);try{await n.interpret({nodeId:l.id})}finally{i(!1)}}};return H.createElement("div",{className:"cm-root cm-right"},H.createElement("div",{className:"cm-right-head"},H.createElement("span",{className:"cm-logo",style:{width:22,height:22,borderRadius:7}},H.createElement(Le,{size:14,active:!0})),H.createElement("strong",{style:{fontSize:13}},o("rightTitle")),H.createElement("div",{className:"cm-spacer"}),H.createElement(He,{title:o("rightOpenPage"),onClick:()=>e.onOpenPanel?.()},H.createElement(mn,{size:14})),H.createElement(He,{title:o("rescan"),onClick:n.scan},H.createElement(ot,{size:14}))),t.error?H.createElement("div",{className:"cm-error",style:{margin:0}},t.error):null,s?.active?H.createElement(H.Fragment,null,H.createElement("section",{className:"cm-right-section"},H.createElement("div",{className:"cm-right-title"},o("rightStatus")),H.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},H.createElement(Qo,{status:s.status,tr:o}),a?.durationMs?H.createElement("span",{style:{fontSize:11,color:"var(--cm-text-3)"}},`${(a.durationMs/1e3).toFixed(1)}s`):null)),a?H.createElement("section",{className:"cm-right-section"},H.createElement("div",{className:"cm-right-title"},o("rightSummary")),H.createElement("div",{style:{fontSize:13,fontWeight:600}},a.name),H.createElement("div",{className:"cm-mono",style:{fontSize:10.5,color:"var(--cm-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:a.root},a.root),H.createElement("div",{className:"cm-metrics","data-compact":"1",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))",marginTop:4}},H.createElement("div",{className:"cm-metric"},H.createElement("span",{className:"cm-metric-num"},c.files??0),H.createElement("span",{className:"cm-metric-label"},"\u6587\u4EF6")),H.createElement("div",{className:"cm-metric"},H.createElement("span",{className:"cm-metric-num"},c.components??0),H.createElement("span",{className:"cm-metric-label"},"\u7EC4\u4EF6")),H.createElement("div",{className:"cm-metric"},H.createElement("span",{className:"cm-metric-num"},c.routes??0),H.createElement("span",{className:"cm-metric-label"},"\u8DEF\u7531"))),H.createElement("div",{className:"cm-chips",style:{marginTop:2}},(a.stack||[]).slice(0,6).map(p=>H.createElement(Se,{key:p.name},p.name)))):null,H.createElement("section",{className:"cm-right-section"},H.createElement("div",{className:"cm-right-title"},o("rightViews")),H.createElement("div",{className:"cm-chips"},(s?.views||[]).map(p=>{let y=jt[p]||jt.overview,x=(s?.catalog||[]).find(b=>b.id===p);return H.createElement(Se,{key:p,tone:d===p?"accent":void 0,onClick:()=>n.setView(p),title:x?.title},H.createElement(y,{size:12}),x?.title||p,x?.count?H.createElement("span",{style:{opacity:.6}},x.count):null)}))),H.createElement("section",{className:"cm-right-section"},H.createElement("div",{className:"cm-right-title"},o("rightContext")),l?H.createElement("div",{style:{display:"flex",flexDirection:"column",gap:6}},H.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0}},H.createElement("span",{className:"cm-legend-swatch",style:{color:ft[l.kind]||"var(--cm-text-3)",width:7,height:7,borderRadius:4}}),H.createElement("span",{style:{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},l.name),H.createElement(Se,null,Wn(o,l.kind))),l.file?H.createElement("div",{className:"cm-mono",style:{fontSize:10.5,color:"var(--cm-text-3)"}},l.file,":",l.line):null,l.symbols?.length?H.createElement("div",{className:"cm-chips"},l.symbols.slice(0,8).map(p=>H.createElement(Se,{key:p.name,title:p.kind},p.name))):null,l.note?.text?H.createElement(Ye,{text:l.note.text,compact:!0}):null,H.createElement("div",{style:{display:"flex",gap:6}},H.createElement(ue,{variant:"ghost",icon:H.createElement(Nt,{size:13}),disabled:r||!u,title:u?void 0:o("aiDisabled"),onClick:h},o(r?"interpreting":"interpret")),H.createElement(ue,{variant:"ghost",onClick:()=>e.onOpenPanel?.()},o("rightOpenPage")))):H.createElement("div",{style:{fontSize:12,color:"var(--cm-text-3)",lineHeight:1.6}},o("rightNoSelection"))),f?H.createElement("section",{className:"cm-right-section"},H.createElement("div",{className:"cm-right-title"},o("rightAi")),H.createElement(Ye,{text:f,compact:!0})):null):H.createElement(Ce,{title:o("emptyNoProject"),hint:o("emptyNoProjectHint")}))}function ls(e){return H.createElement(Le,{size:e.size||18,active:e.active})}var W=Ee(require("react"),1);var Fk=["overview","interaction","logic","flow","data"];function jk(e,t){return e(`view${t.charAt(0).toUpperCase()}${t.slice(1)}`)}function ds(e){let{state:t,tr:n,api:o}=e,r=t.snapshot?.settings,[i,s]=W.useState(null),[a,c]=W.useState(""),[l,d]=W.useState(""),[f,u]=W.useState(""),[h,p]=W.useState(!1),[y,x]=W.useState(null),[b,v]=W.useState("");if(W.useEffect(()=>{o.models().then(s).catch(()=>s({available:[],resolved:null}))},[]),W.useEffect(()=>{r&&(c((r.analysis.include||[]).join(`
`)),d((r.analysis.exclude||[]).join(`
`)),u(r.atlasDir))},[r?.analysis.include?.join("|"),r?.analysis.exclude?.join("|"),r?.atlasDir]),!r)return W.createElement("div",{className:"cm-settings"},"\u2026");let g=async E=>{if(typeof o.save!="function")return o.toast("\u8BBE\u7F6E\u901A\u9053\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u8F7D\u7A97\u53E3\u540E\u91CD\u8BD5"),null;let O=await o.save(E);return O?o.toast(n("setSaved")):o.toast(String(t.error||n("failed"))),O},m=E=>{try{return typeof window<"u"&&window.confirm(E)}catch{return!1}},k=i?.available||[],_=[{id:"",label:"\u8DDF\u968F DSH \u9ED8\u8BA4"},...k.map(E=>({id:E.id,label:E.name||E.id}))],N=r.ai.provider||"",P=W.useMemo(()=>{let O=k.find(L=>L.id===N)?.models||[];return[{id:"",label:"\u9ED8\u8BA4\u6A21\u578B"},...O.map(L=>({id:L.id,label:L.name||L.id}))]},[k,N]),I=t.snapshot?.status?.python;return W.createElement("div",{className:"cm-settings"},t.error?W.createElement("div",{className:"cm-error",style:{margin:0}},t.error):null,W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title"},n("setView")),W.createElement("div",{className:"cm-group-hint"},n("setViewHint")),W.createElement(me,{label:n("setView")},W.createElement(qe,{value:r.defaultView,options:Fk.map(E=>({id:E,label:jk(n,E)})),onChange:E=>g({defaultView:E})})),W.createElement(me,{label:n("setLang")},W.createElement(qe,{value:r.locale,options:[{id:"auto",label:n("setLangAuto")},{id:"zh",label:"\u4E2D\u6587"},{id:"en",label:"English"}],onChange:E=>g({locale:E})}))),W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title"},n("setLayout")),W.createElement(me,{label:n("setDirection")},W.createElement(qe,{value:r.layout.direction,options:[{id:"RIGHT",label:n("setDirectionRight")},{id:"DOWN",label:n("setDirectionDown")}],onChange:E=>g({layout:{direction:E}})})),W.createElement(me,{label:n("setDensity")},W.createElement(qe,{value:r.layout.density,options:[{id:"compact",label:n("setDensityCompact")},{id:"comfortable",label:n("setDensityComfortable")}],onChange:E=>g({layout:{density:E}})})),W.createElement(me,{label:n("setAnimate"),hint:n("setAnimateHint")},W.createElement(gn,{checked:r.layout.animate!==!1,onChange:E=>g({layout:{animate:E}})})),W.createElement(me,{label:n("setColorful"),hint:n("setColorfulHint")},W.createElement(gn,{checked:r.layout.colorfulEdges!==!1,onChange:E=>g({layout:{colorfulEdges:E}})})),W.createElement(me,{label:n("setMode"),hint:n("setModeHint")},W.createElement(qe,{value:r.layout.mode||"2d",options:[{id:"2d",label:n("setMode2d")},{id:"3d",label:n("setMode3d")},{id:"split",label:n("setModeSplit")}],onChange:E=>g({layout:{mode:E}})})),W.createElement(me,{label:n("setEdgeWidth"),hint:n("setEdgeWidthHint")},W.createElement(qe,{value:String(r.layout.edgeWidth??1.35),options:[{id:"1",label:n("setThin")},{id:"1.35",label:n("setNormal")},{id:"2",label:n("setThick")}],onChange:E=>g({layout:{edgeWidth:Number(E)}})}))),W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title"},n("setAuto")),W.createElement("div",{className:"cm-group-hint"},n("setAutoHint")),W.createElement(me,{label:n("setAuto")},W.createElement(qe,{value:r.autoAnalyze,options:[{id:"onOpen",label:n("setAutoOnOpen")},{id:"manual",label:n("setAutoManual")},{id:"watch",label:`${n("setAutoWatch")} \xB7 \u672A\u652F\u6301`}],onChange:E=>{if(E==="watch"){o.toast("\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u8FD8\u6CA1\u5B9E\u73B0\uFF0C\u5148\u6309\u201C\u624B\u52A8\u201D\u5904\u7406");return}g({autoAnalyze:E})}})),W.createElement(me,{label:n("setDepth"),hint:n("setDepthHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-end"}},W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--cm-text-3)"}},n("setMaxFiles"),W.createElement(sr,{value:r.analysis.maxFiles,min:0,max:5e4,step:200,onCommit:E=>g({analysis:{maxFiles:E}})})),W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--cm-text-3)"}},n("setMaxBytes")," (KB)",W.createElement(sr,{value:Math.round(r.analysis.maxFileBytes/1024),min:8,max:8192,step:64,onCommit:E=>g({analysis:{maxFileBytes:E*1024}})})))),W.createElement(me,{label:n("setInclude"),hint:n("setIncludeHint"),stack:!0},W.createElement("textarea",{className:"cm-textarea",value:a,rows:3,spellCheck:!1,onChange:E=>c(E.target.value),onBlur:()=>g({analysis:{include:a.split(`
`).map(E=>E.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setExclude"),hint:n("setExcludeHint"),stack:!0},W.createElement("textarea",{className:"cm-textarea",value:l,rows:3,spellCheck:!1,onChange:E=>d(E.target.value),onBlur:()=>g({analysis:{exclude:l.split(`
`).map(E=>E.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setPython"),hint:I?.available?`${n("setPythonFound")} \xB7 ${I.version}`:n("setPythonMissing")},W.createElement(gn,{checked:r.analysis.python!==!1,onChange:E=>g({analysis:{python:E}})}))),W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title"},n("setAi")),W.createElement(me,{label:n("setAi"),hint:n("setAiHint")},W.createElement(gn,{checked:r.ai.enabled!==!1,onChange:E=>g({ai:{enabled:E}})})),W.createElement(me,{label:n("setModel"),hint:i?.resolved?`\u5F53\u524D\u751F\u6548\uFF1A${i.resolved.provider} / ${i.resolved.model}`:n("setModelHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},W.createElement(ar,{value:N,width:170,options:_,onChange:E=>g({ai:{provider:E||null,model:null}})}),W.createElement(ar,{value:r.ai.model||"",width:190,options:P,onChange:E=>g({ai:{model:E||null}})}),W.createElement(ue,{disabled:h,onClick:async()=>{p(!0);try{let E=await o.probe(r.ai.provider||null,r.ai.model||null);x(E),E?.ok&&(E.textChars||0)>0?o.toast(`\u6A21\u578B\u53EF\u7528 \xB7 ${E.textChars} \u5B57`):o.toast(E?.error||"\u8FD9\u4E2A\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\uFF0C\u6362\u4E00\u4E2A\u8BD5\u8BD5")}catch(E){x({ok:!1,error:String(E?.message??E)}),o.toast(String(E?.message??E))}finally{p(!1)}}},n(h?"setTesting":"setTestModel"))),W.createElement("div",{style:{display:"flex",gap:8,marginTop:8,alignItems:"center"}},W.createElement(ir,{value:b||r.ai.model||"",placeholder:"\u6216\u76F4\u63A5\u586B\u6A21\u578B id\uFF0C\u4F8B\u5982 deepseek-flash",mono:!0,onCommit:E=>{v(E),g({ai:{model:E||null}})}})),y?W.createElement("div",{className:"cm-probe","data-ok":y.ok&&(y.textChars||0)>0?"1":"0"},y.ok&&(y.textChars||0)>0?W.createElement(W.Fragment,null,W.createElement("strong",null,"\u53EF\u7528")," \xB7 ",y.model?.provider,"/",y.model?.model," \xB7 ",y.textChars," \u5B57\u6B63\u6587",y.reasoningChars?`\uFF08\u53E6\u6709 ${y.reasoningChars} \u5B57\u63A8\u7406\uFF09`:""," \xB7 ",y.ms," ms",y.textHead?W.createElement("div",{className:"cm-probe-head"},y.textHead):null):W.createElement(W.Fragment,null,W.createElement("strong",null,"\u4E0D\u53EF\u7528")," \xB7 ",y.error||`\u53EA\u6536\u5230 ${JSON.stringify(y.counts||{})}\uFF0C\u6CA1\u6709\u6B63\u6587`,W.createElement("div",{className:"cm-probe-head"},"\u8FD9\u7C7B provider \u901A\u5E38\u662F\u5DE5\u5177\u8C03\u7528\u4E13\u7528\u901A\u9053\uFF0C\u6362\u4E00\u4E2A\u518D\u8BD5\u3002"))):null),W.createElement(me,{label:n("setScope"),hint:n("setModelHint")},W.createElement(qe,{value:r.ai.scope,options:[{id:"view",label:n("setScopeView")},{id:"module",label:n("setScopeModule")}],onChange:E=>g({ai:{scope:E}})}))),W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title"},n("setStorage")),W.createElement("div",{className:"cm-group-hint"},n("setStorageHint")),W.createElement(me,{label:n("setAtlasDir"),stack:!0},W.createElement(ir,{value:f,mono:!0,onCommit:E=>g({atlasDir:E})})),W.createElement(me,{label:n("setCurrentProject"),stack:!0},W.createElement("div",{className:"cm-mono",style:{color:"var(--cm-text-2)",wordBreak:"break-all"}},t.snapshot?.active?.root||"\u2014"),t.snapshot?.overlay?W.createElement("div",{className:"cm-mono",style:{color:"var(--cm-text-3)",fontSize:11}},t.snapshot.overlay.file):null)),W.createElement("div",{className:"cm-group"},W.createElement("div",{className:"cm-group-title",style:{color:"var(--cm-k-entry)"}},n("setDanger")),W.createElement(me,{label:n("setClearCache"),hint:n("setClearCacheHint")},W.createElement(ue,{onClick:()=>{m(n("setClearCacheHint"))&&o.resetCache()}},n("setClearCache"))),W.createElement(me,{label:n("setClearOverlay"),hint:n("setClearOverlayHint")},W.createElement(ue,{onClick:()=>{m(n("setClearOverlayHint"))&&o.resetOverlay()}},n("setClearOverlay")))),W.createElement(Ms,{text:t.toast}))}var un="codemind",us="codemind",Wk="codemind",Pf="codemind-structure",Of="dsh-codemind/structure",qk=`${String(vs)}
${String(ks)}`,Yk={zh:{nav:"codemind",viewTab:"codemind",settingsSection:"codemind",settingsDescription:"\u9879\u76EE\u7ED3\u6784\u56FE\uFF1A\u4EA4\u4E92\u5C42\u3001\u4EE3\u7801\u903B\u8F91\u3001\u6D41\u7A0B\u4E0E\u6570\u636E\u6D41",rightTitle:"\u7ED3\u6784\u901F\u89C8"},en:{nav:"codemind",viewTab:"codemind",settingsSection:"codemind",settingsDescription:"Project structure graphs: interaction, logic, flow and data",rightTitle:"Structure"}},Gk=["slots","locale"];function Xk(e){return e.replace(/\\/g,"/").split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t).replace(/%3A/gi,":")).join("/")}function Zk(e){let t=new pn,n={steps:[],errors:[]},o=(u,h,p)=>{try{let y=h();return n.steps.push(u),y}catch(y){return n.errors.push({step:u,message:String(y?.message??y)}),p}},r=()=>{try{n.href=typeof location<"u"?`${location.origin}${location.pathname}`:"",ve("client-report",{report:n,ua:typeof navigator<"u"?navigator.userAgent:""}).catch(()=>{})}catch{}},i=(u,h,p)=>o(u,()=>e.effect(h,p),()=>{});o("locale",()=>e.effect(()=>e.locale.register(un,Yk),"codemind: locale dictionaries"),()=>{});let s=e.locale.bind(un);i("styles",()=>{let u=document.createElement("style");return u.setAttribute("data-codemind-style","1"),u.textContent=qk,document.head.appendChild(u),()=>{try{u.remove()}catch{}}},"codemind: styles"),i("bridge",()=>(t.boot(),()=>t.dispose()),"codemind: host bridge");let a=()=>{try{let u=e.locale,h=[typeof u.get=="function"?u.get():void 0,typeof u.current=="function"?u.current():void 0,u.language,u.locale,u.preference];for(let p of h)if(typeof p=="string"&&p.trim())return p}catch{}return document.documentElement.lang||"zh"},c=()=>{try{e.layout?.selectPanel?.(us)}catch{}},l=()=>{try{e.get?.("sidebarRight")?.openTab?.(Pf)}catch{}},d=u=>{try{navigator.clipboard?.writeText(u),t.toast("\u5DF2\u590D\u5236")}catch{}},f={scan:()=>t.scan(),setView:u=>t.setView(u),activate:u=>t.activate(u),selectNode:u=>t.selectNode(u),interpret:u=>t.interpret(u),saveNote:(u,h)=>t.saveNote(u,h),loadView:u=>t.loadView(u),copy:d,openFile:(u,h)=>{let p=t.state.snapshot?.active?.root;if(!p)return;let y=`${p.replace(/\\/g,"/")}/${u}`;try{let x=`dsh-resource://file/absolute/${Xk(y)}`;if(e.sidebarRight?.openResource?.(x,{params:{line:h}})!==void 0)return}catch{}d(y)},saveSettings:u=>t.saveSettings(u),save:u=>t.saveSettings(u),models:()=>t.models(),resetCache:async()=>{try{await ve("reset",{what:"cache"}),t.toast("\u5DF2\u6E05\u7A7A\u7F13\u5B58"),t.scan()}catch(u){t.toast(String(u?.message??u))}},resetOverlay:async()=>{try{let u=t.state.snapshot?.overlay?.file;await ve("reset",{what:"overlay",file:u}),t.toast("\u5DF2\u5220\u9664 overlay.json"),t.loadView(t.state.activeView)}catch(u){t.toast(String(u?.message??u))}},toast:u=>t.toast(u),probe:(u,h)=>t.probeModel(u,h),retry:()=>t.reload(),dismissError:()=>t.clearError(),openPanel:c,openRightTab:l,hostLanguage:a};i("sidebar-entry",()=>{let u=e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:us,order:32,label:"codemind"},ls));return()=>{try{u?.()}catch{}}},"codemind: sidebar entry"),i("main-panel",()=>{let u=e.slots.inject("main",()=>e.slots.register({name:"main",key:us,locale:un,inject:()=>({codemind:f,hostLanguage:a,onOpenPanel:c,hooks:{codemind:t},codemindStore:t})},Af));return()=>{try{u?.()}catch{}}},"codemind: main panel"),i("settings-section",()=>{let u=[];return u.push(e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"codemind",order:34,label:()=>s("settingsSection"),locale:un,inject:()=>({codemind:f,hostLanguage:a,hooks:{codemind:t},codemindStore:t})},Tf))),u.push(e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"codemind"},h=>le.createElement(Le,{size:h?.size||16,active:h?.active})))),()=>{for(let h of u)try{h?.()}catch{}}},"codemind: settings section"),i("conversation-view",()=>{let u=e.slots.inject("conversation.view",()=>e.slots.register({name:"conversation.view",id:Wk,order:30,locale:un,label:()=>s("viewTab"),inject:()=>({codemind:f,hostLanguage:a,hooks:{codemind:t},codemindStore:t,onOpenPanel:c,onOpenRightTab:l})},zf));return()=>{try{u?.()}catch{}}},"codemind: conversation view"),i("right-tab",()=>{let u=e.get?.("sidebarRightTabs");if(!u?.register)return()=>{};let h=u.register({id:Of,kind:Pf,priority:"extension",title:()=>s("rightTitle"),guide:[{id:"structure",order:30,title:()=>s("rightTitle"),description:()=>s("settingsDescription"),icon:y=>le.createElement(Le,{size:y?.size||20,active:!0})}],keepMounted:!0}),p=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Of,locale:un,inject:()=>({codemind:f,hostLanguage:a,hooks:{codemind:t},codemindStore:t,onOpenPanel:c})},Df));return()=>{try{p?.()}catch{}try{h?.()}catch{}}},"codemind: right sidebar tab"),i("focus-navigation",()=>{let u=!1,h=t.subscribe(()=>{t.pendingOpen&&!u&&(u=!0,t.pendingOpen=!1,c(),setTimeout(()=>{u=!1},400))});return()=>h()},"codemind: focus navigation"),setTimeout(r,400),setTimeout(r,2500)}function Rf(e,t){try{fetch("/codemind/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:e,error:String(t?.stack??t??"").slice(0,4e3)})}).catch(()=>{})}catch{}}var fn=class extends le.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t){Rf(`render:${this.props.label}`,t)}render(){return this.state.error?le.createElement("div",{className:"cm-root",style:{padding:24}},le.createElement("div",{className:"cm-error",style:{margin:0}},"codemind \u6E32\u67D3\u5931\u8D25\uFF1A",String(this.state.error?.message??this.state.error))):this.props.children}};function Jo(e){return e?.codemind||e?.api||{}}function er(e){let t=e?.codemindStore,n=le.useCallback(s=>typeof t?.subscribe=="function"?t.subscribe(s):()=>{},[t]),o=le.useCallback(()=>typeof t?.getSnapshot=="function"?t.getSnapshot():null,[t]),r=le.useSyncExternalStore(n,o,o);if(r)return r;let i=e?.useCodeMind||e?.useCodemind||e?.useCodemap||e?.useAriadne;return typeof i=="function"?i(s=>s):null}function Af(e){let t=er(e);return le.useEffect(()=>{Rf("main-props",new Error("keys="+Object.keys(e).join(",")+" hooks="+typeof e.useCodeMind+" api="+typeof e.api))},[]),t?le.createElement(fn,{label:"main"},le.createElement(ss,{state:t,actions:Jo(e),hostLanguage:e.hostLanguage})):le.createElement("div",{className:"cm-root",style:{padding:24}},le.createElement("div",{className:"cm-error"},"codemind: useCodeMind \u672A\u6CE8\u5165"))}function zf(e){let t=er(e);return t?le.createElement(fn,{label:"inline"},le.createElement(as,{state:t,actions:Jo(e),hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):le.createElement("div",{className:"cm-root cm-inline",style:{padding:24}},le.createElement("div",{className:"cm-error"},"codemind: useCodeMind \u672A\u6CE8\u5165"))}function Df(e){let t=er(e);return t?le.createElement(fn,{label:"right"},le.createElement(cs,{state:t,actions:Jo(e),hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):le.createElement("div",{className:"cm-root cm-right",style:{padding:16}},le.createElement("div",{className:"cm-error"},"codemind: useCodeMind \u672A\u6CE8\u5165"))}function Tf(e){let t=er(e),n=Yn(t?.snapshot?.settings?.locale,typeof e.hostLanguage=="function"?e.hostLanguage():"zh"),o=le.useMemo(()=>qn(n),[n]);return t?le.createElement(fn,{label:"settings"},le.createElement(ds,{state:t,tr:o,api:Jo(e)})):le.createElement("div",{className:"cm-settings"},le.createElement("div",{className:"cm-error"},"codemind: useCodeMind \u672A\u6CE8\u5165"))}var Kk={Markdown:Ye,MainPage:ss,InlinePage:as,RightPane:cs,SettingsSection:ds,SidebarIcon:ls,MainSlot:Af,InlineSlot:zf,RightSlot:Df,SettingsSlot:Tf,CodeMindMark:Le,makeT:qn,detectLang:Yn};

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
