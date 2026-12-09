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
var Hh=Object.create;var Gn=Object.defineProperty;var Vh=Object.getOwnPropertyDescriptor;var Bh=Object.getOwnPropertyNames;var Fh=Object.getPrototypeOf,jh=Object.prototype.hasOwnProperty;var Q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Wh=(e,t)=>{for(var n in t)Gn(e,n,{get:t[n],enumerable:!0})},wa=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Bh(t))!jh.call(e,o)&&o!==n&&Gn(e,o,{get:()=>t[o],enumerable:!(r=Vh(t,o))||r.enumerable});return e};var Ee=(e,t,n)=>(n=e!=null?Hh(Fh(e)):{},wa(t||!e||!e.__esModule?Gn(n,"default",{value:e,enumerable:!0}):n,e)),qh=e=>wa(Gn({},"__esModule",{value:!0}),e);var Sl=Q(Nl=>{"use strict";var cn=require("react");function b0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var w0=typeof Object.is=="function"?Object.is:b0,v0=cn.useState,k0=cn.useEffect,_0=cn.useLayoutEffect,E0=cn.useDebugValue;function N0(e,t){var n=t(),r=v0({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return _0(function(){o.value=n,o.getSnapshot=t,wi(o)&&i({inst:o})},[e,n,t]),k0(function(){return wi(o)&&i({inst:o}),e(function(){wi(o)&&i({inst:o})})},[e]),E0(n),n}function wi(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!w0(e,n)}catch{return!0}}function S0(e,t){return t()}var C0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?S0:N0;Nl.useSyncExternalStore=cn.useSyncExternalStore!==void 0?cn.useSyncExternalStore:C0});var Ml=Q((aE,Cl)=>{"use strict";Cl.exports=Sl()});var Pl=Q(Il=>{"use strict";var zr=require("react"),M0=Ml();function I0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var P0=typeof Object.is=="function"?Object.is:I0,A0=M0.useSyncExternalStore,O0=zr.useRef,R0=zr.useEffect,z0=zr.useMemo,D0=zr.useDebugValue;Il.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=O0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=z0(function(){function l(h){if(!c){if(c=!0,d=h,h=r(h),o!==void 0&&a.hasValue){var g=a.value;if(o(g,h))return f=g}return f=h}if(g=f,P0(d,h))return g;var m=r(h);return o!==void 0&&o(g,m)?(d=h,g):(d=h,f=m)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,r,o]);var s=A0(e,i[0],i[1]);return R0(function(){a.hasValue=!0,a.value=s},[s]),D0(s),s}});var Ol=Q((lE,Al)=>{"use strict";Al.exports=Pl()});var Br=Q((OE,td)=>{"use strict";var tw="\0",Bt="\0",Qc="",Ii=class{_isDirected=!0;_isMultigraph=!1;_isCompound=!1;_label;_defaultNodeLabelFn=()=>{};_defaultEdgeLabelFn=()=>{};_nodes={};_in={};_preds={};_out={};_sucs={};_edgeObjs={};_edgeLabels={};_nodeCount=0;_edgeCount=0;_parent;_children;constructor(t){t&&(this._isDirected=Object.hasOwn(t,"directed")?t.directed:!0,this._isMultigraph=Object.hasOwn(t,"multigraph")?t.multigraph:!1,this._isCompound=Object.hasOwn(t,"compound")?t.compound:!1),this._isCompound&&(this._parent={},this._children={},this._children[Bt]={})}isDirected(){return this._isDirected}isMultigraph(){return this._isMultigraph}isCompound(){return this._isCompound}setGraph(t){return this._label=t,this}graph(){return this._label}setDefaultNodeLabel(t){return this._defaultNodeLabelFn=t,typeof t!="function"&&(this._defaultNodeLabelFn=()=>t),this}nodeCount(){return this._nodeCount}nodes(){return Object.keys(this._nodes)}sources(){var t=this;return this.nodes().filter(n=>Object.keys(t._in[n]).length===0)}sinks(){var t=this;return this.nodes().filter(n=>Object.keys(t._out[n]).length===0)}setNodes(t,n){var r=arguments,o=this;return t.forEach(function(i){r.length>1?o.setNode(i,n):o.setNode(i)}),this}setNode(t,n){return Object.hasOwn(this._nodes,t)?(arguments.length>1&&(this._nodes[t]=n),this):(this._nodes[t]=arguments.length>1?n:this._defaultNodeLabelFn(t),this._isCompound&&(this._parent[t]=Bt,this._children[t]={},this._children[Bt][t]=!0),this._in[t]={},this._preds[t]={},this._out[t]={},this._sucs[t]={},++this._nodeCount,this)}node(t){return this._nodes[t]}hasNode(t){return Object.hasOwn(this._nodes,t)}removeNode(t){var n=this;if(Object.hasOwn(this._nodes,t)){var r=o=>n.removeEdge(n._edgeObjs[o]);delete this._nodes[t],this._isCompound&&(this._removeFromParentsChildList(t),delete this._parent[t],this.children(t).forEach(function(o){n.setParent(o)}),delete this._children[t]),Object.keys(this._in[t]).forEach(r),delete this._in[t],delete this._preds[t],Object.keys(this._out[t]).forEach(r),delete this._out[t],delete this._sucs[t],--this._nodeCount}return this}setParent(t,n){if(!this._isCompound)throw new Error("Cannot set parent in a non-compound graph");if(n===void 0)n=Bt;else{n+="";for(var r=n;r!==void 0;r=this.parent(r))if(r===t)throw new Error("Setting "+n+" as parent of "+t+" would create a cycle");this.setNode(n)}return this.setNode(t),this._removeFromParentsChildList(t),this._parent[t]=n,this._children[n][t]=!0,this}_removeFromParentsChildList(t){delete this._children[this._parent[t]][t]}parent(t){if(this._isCompound){var n=this._parent[t];if(n!==Bt)return n}}children(t=Bt){if(this._isCompound){var n=this._children[t];if(n)return Object.keys(n)}else{if(t===Bt)return this.nodes();if(this.hasNode(t))return[]}}predecessors(t){var n=this._preds[t];if(n)return Object.keys(n)}successors(t){var n=this._sucs[t];if(n)return Object.keys(n)}neighbors(t){var n=this.predecessors(t);if(n){let o=new Set(n);for(var r of this.successors(t))o.add(r);return Array.from(o.values())}}isLeaf(t){var n;return this.isDirected()?n=this.successors(t):n=this.neighbors(t),n.length===0}filterNodes(t){var n=new this.constructor({directed:this._isDirected,multigraph:this._isMultigraph,compound:this._isCompound});n.setGraph(this.graph());var r=this;Object.entries(this._nodes).forEach(function([a,s]){t(a)&&n.setNode(a,s)}),Object.values(this._edgeObjs).forEach(function(a){n.hasNode(a.v)&&n.hasNode(a.w)&&n.setEdge(a,r.edge(a))});var o={};function i(a){var s=r.parent(a);return s===void 0||n.hasNode(s)?(o[a]=s,s):s in o?o[s]:i(s)}return this._isCompound&&n.nodes().forEach(a=>n.setParent(a,i(a))),n}setDefaultEdgeLabel(t){return this._defaultEdgeLabelFn=t,typeof t!="function"&&(this._defaultEdgeLabelFn=()=>t),this}edgeCount(){return this._edgeCount}edges(){return Object.values(this._edgeObjs)}setPath(t,n){var r=this,o=arguments;return t.reduce(function(i,a){return o.length>1?r.setEdge(i,a,n):r.setEdge(i,a),a}),this}setEdge(){var t,n,r,o,i=!1,a=arguments[0];typeof a=="object"&&a!==null&&"v"in a?(t=a.v,n=a.w,r=a.name,arguments.length===2&&(o=arguments[1],i=!0)):(t=a,n=arguments[1],r=arguments[3],arguments.length>2&&(o=arguments[2],i=!0)),t=""+t,n=""+n,r!==void 0&&(r=""+r);var s=Hn(this._isDirected,t,n,r);if(Object.hasOwn(this._edgeLabels,s))return i&&(this._edgeLabels[s]=o),this;if(r!==void 0&&!this._isMultigraph)throw new Error("Cannot set a named edge when isMultigraph = false");this.setNode(t),this.setNode(n),this._edgeLabels[s]=i?o:this._defaultEdgeLabelFn(t,n,r);var l=nw(this._isDirected,t,n,r);return t=l.v,n=l.w,Object.freeze(l),this._edgeObjs[s]=l,Jc(this._preds[n],t),Jc(this._sucs[t],n),this._in[n][s]=l,this._out[t][s]=l,this._edgeCount++,this}edge(t,n,r){var o=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r);return this._edgeLabels[o]}edgeAsObj(){let t=this.edge(...arguments);return typeof t!="object"?{label:t}:t}hasEdge(t,n,r){var o=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r);return Object.hasOwn(this._edgeLabels,o)}removeEdge(t,n,r){var o=arguments.length===1?Mi(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r),i=this._edgeObjs[o];return i&&(t=i.v,n=i.w,delete this._edgeLabels[o],delete this._edgeObjs[o],ed(this._preds[n],t),ed(this._sucs[t],n),delete this._in[n][o],delete this._out[t][o],this._edgeCount--),this}inEdges(t,n){var r=this._in[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.v===n):o}}outEdges(t,n){var r=this._out[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.w===n):o}}nodeEdges(t,n){var r=this.inEdges(t,n);if(r)return r.concat(this.outEdges(t,n))}};function Jc(e,t){e[t]?e[t]++:e[t]=1}function ed(e,t){--e[t]||delete e[t]}function Hn(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}return o+Qc+i+Qc+(r===void 0?tw:r)}function nw(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}var s={v:o,w:i};return r&&(s.name=r),s}function Mi(e,t){return Hn(e,t.v,t.w,t.name)}td.exports=Ii});var rd=Q((RE,nd)=>{nd.exports="2.2.4"});var id=Q((zE,od)=>{od.exports={Graph:Br(),version:rd()}});var sd=Q((DE,ad)=>{var rw=Br();ad.exports={write:ow,read:sw};function ow(e){var t={options:{directed:e.isDirected(),multigraph:e.isMultigraph(),compound:e.isCompound()},nodes:iw(e),edges:aw(e)};return e.graph()!==void 0&&(t.value=structuredClone(e.graph())),t}function iw(e){return e.nodes().map(function(t){var n=e.node(t),r=e.parent(t),o={v:t};return n!==void 0&&(o.value=n),r!==void 0&&(o.parent=r),o})}function aw(e){return e.edges().map(function(t){var n=e.edge(t),r={v:t.v,w:t.w};return t.name!==void 0&&(r.name=t.name),n!==void 0&&(r.value=n),r})}function sw(e){var t=new rw(e.options).setGraph(e.value);return e.nodes.forEach(function(n){t.setNode(n.v,n.value),n.parent&&t.setParent(n.v,n.parent)}),e.edges.forEach(function(n){t.setEdge({v:n.v,w:n.w,name:n.name},n.value)}),t}});var cd=Q((TE,ld)=>{ld.exports=lw;function lw(e){var t={},n=[],r;function o(i){Object.hasOwn(t,i)||(t[i]=!0,r.push(i),e.successors(i).forEach(o),e.predecessors(i).forEach(o))}return e.nodes().forEach(function(i){r=[],o(i),r.length&&n.push(r)}),n}});var Ai=Q((LE,dd)=>{var Pi=class{_arr=[];_keyIndices={};size(){return this._arr.length}keys(){return this._arr.map(function(t){return t.key})}has(t){return Object.hasOwn(this._keyIndices,t)}priority(t){var n=this._keyIndices[t];if(n!==void 0)return this._arr[n].priority}min(){if(this.size()===0)throw new Error("Queue underflow");return this._arr[0].key}add(t,n){var r=this._keyIndices;if(t=String(t),!Object.hasOwn(r,t)){var o=this._arr,i=o.length;return r[t]=i,o.push({key:t,priority:n}),this._decrease(i),!0}return!1}removeMin(){this._swap(0,this._arr.length-1);var t=this._arr.pop();return delete this._keyIndices[t.key],this._heapify(0),t.key}decrease(t,n){var r=this._keyIndices[t];if(n>this._arr[r].priority)throw new Error("New priority is greater than current priority. Key: "+t+" Old: "+this._arr[r].priority+" New: "+n);this._arr[r].priority=n,this._decrease(r)}_heapify(t){var n=this._arr,r=2*t,o=r+1,i=t;r<n.length&&(i=n[r].priority<n[i].priority?r:i,o<n.length&&(i=n[o].priority<n[i].priority?o:i),i!==t&&(this._swap(t,i),this._heapify(i)))}_decrease(t){for(var n=this._arr,r=n[t].priority,o;t!==0&&(o=t>>1,!(n[o].priority<r));)this._swap(t,o),t=o}_swap(t,n){var r=this._arr,o=this._keyIndices,i=r[t],a=r[n];r[t]=a,r[n]=i,o[a.key]=t,o[i.key]=n}};dd.exports=Pi});var Oi=Q(($E,ud)=>{var cw=Ai();ud.exports=uw;var dw=()=>1;function uw(e,t,n,r){return fw(e,String(t),n||dw,r||function(o){return e.outEdges(o)})}function fw(e,t,n,r){var o={},i=new cw,a,s,l=function(c){var d=c.v!==a?c.v:c.w,f=o[d],u=n(c),h=s.distance+u;if(u<0)throw new Error("dijkstra does not allow negative edge weights. Bad edge: "+c+" Weight: "+u);h<f.distance&&(f.distance=h,f.predecessor=a,i.decrease(d,h))};for(e.nodes().forEach(function(c){var d=c===t?0:Number.POSITIVE_INFINITY;o[c]={distance:d},i.add(c,d)});i.size()>0&&(a=i.removeMin(),s=o[a],s.distance!==Number.POSITIVE_INFINITY);)r(a).forEach(l);return o}});var hd=Q((HE,fd)=>{var hw=Oi();fd.exports=pw;function pw(e,t,n){return e.nodes().reduce(function(r,o){return r[o]=hw(e,o,t,n),r},{})}});var Ri=Q((VE,pd)=>{pd.exports=gw;function gw(e){var t=0,n=[],r={},o=[];function i(a){var s=r[a]={onStack:!0,lowlink:t,index:t++};if(n.push(a),e.successors(a).forEach(function(d){Object.hasOwn(r,d)?r[d].onStack&&(s.lowlink=Math.min(s.lowlink,r[d].index)):(i(d),s.lowlink=Math.min(s.lowlink,r[d].lowlink))}),s.lowlink===s.index){var l=[],c;do c=n.pop(),r[c].onStack=!1,l.push(c);while(a!==c);o.push(l)}}return e.nodes().forEach(function(a){Object.hasOwn(r,a)||i(a)}),o}});var md=Q((BE,gd)=>{var mw=Ri();gd.exports=yw;function yw(e){return mw(e).filter(function(t){return t.length>1||t.length===1&&e.hasEdge(t[0],t[0])})}});var xd=Q((FE,yd)=>{yd.exports=bw;var xw=()=>1;function bw(e,t,n){return ww(e,t||xw,n||function(r){return e.outEdges(r)})}function ww(e,t,n){var r={},o=e.nodes();return o.forEach(function(i){r[i]={},r[i][i]={distance:0},o.forEach(function(a){i!==a&&(r[i][a]={distance:Number.POSITIVE_INFINITY})}),n(i).forEach(function(a){var s=a.v===i?a.w:a.v,l=t(a);r[i][s]={distance:l,predecessor:i}})}),o.forEach(function(i){var a=r[i];o.forEach(function(s){var l=r[s];o.forEach(function(c){var d=l[i],f=a[c],u=l[c],h=d.distance+f.distance;h<u.distance&&(u.distance=h,u.predecessor=f.predecessor)})})}),r}});var zi=Q((jE,wd)=>{function bd(e){var t={},n={},r=[];function o(i){if(Object.hasOwn(n,i))throw new Vn;Object.hasOwn(t,i)||(n[i]=!0,t[i]=!0,e.predecessors(i).forEach(o),delete n[i],r.push(i))}if(e.sinks().forEach(o),Object.keys(t).length!==e.nodeCount())throw new Vn;return r}var Vn=class extends Error{constructor(){super(...arguments)}};wd.exports=bd;bd.CycleException=Vn});var _d=Q((WE,kd)=>{var vd=zi();kd.exports=vw;function vw(e){try{vd(e)}catch(t){if(t instanceof vd.CycleException)return!1;throw t}return!0}});var Di=Q((qE,Nd)=>{Nd.exports=kw;function kw(e,t,n){Array.isArray(t)||(t=[t]);var r=e.isDirected()?s=>e.successors(s):s=>e.neighbors(s),o=n==="post"?_w:Ew,i=[],a={};return t.forEach(s=>{if(!e.hasNode(s))throw new Error("Graph does not have node: "+s);o(s,r,a,i)}),i}function _w(e,t,n,r){for(var o=[[e,!1]];o.length>0;){var i=o.pop();i[1]?r.push(i[0]):Object.hasOwn(n,i[0])||(n[i[0]]=!0,o.push([i[0],!0]),Ed(t(i[0]),a=>o.push([a,!1])))}}function Ew(e,t,n,r){for(var o=[e];o.length>0;){var i=o.pop();Object.hasOwn(n,i)||(n[i]=!0,r.push(i),Ed(t(i),a=>o.push(a)))}}function Ed(e,t){for(var n=e.length;n--;)t(e[n],n,e);return e}});var Cd=Q((YE,Sd)=>{var Nw=Di();Sd.exports=Sw;function Sw(e,t){return Nw(e,t,"post")}});var Id=Q((GE,Md)=>{var Cw=Di();Md.exports=Mw;function Mw(e,t){return Cw(e,t,"pre")}});var Ad=Q((XE,Pd)=>{var Iw=Br(),Pw=Ai();Pd.exports=Aw;function Aw(e,t){var n=new Iw,r={},o=new Pw,i;function a(l){var c=l.v===i?l.w:l.v,d=o.priority(c);if(d!==void 0){var f=t(l);f<d&&(r[c]=i,o.decrease(c,f))}}if(e.nodeCount()===0)return n;e.nodes().forEach(function(l){o.add(l,Number.POSITIVE_INFINITY),n.setNode(l)}),o.decrease(e.nodes()[0],0);for(var s=!1;o.size()>0;){if(i=o.removeMin(),Object.hasOwn(r,i))n.setEdge(i,r[i]);else{if(s)throw new Error("Input graph is not connected: "+e);s=!0}e.nodeEdges(i).forEach(a)}return n}});var Rd=Q((ZE,Od)=>{Od.exports={components:cd(),dijkstra:Oi(),dijkstraAll:hd(),findCycles:md(),floydWarshall:xd(),isAcyclic:_d(),postorder:Cd(),preorder:Id(),prim:Ad(),tarjan:Ri(),topsort:zi()}});var ze=Q((KE,Dd)=>{var zd=id();Dd.exports={Graph:zd.Graph,json:sd(),alg:Rd(),version:zd.version}});var $d=Q((UE,Ld)=>{var Ti=class{constructor(){let t={};t._next=t._prev=t,this._sentinel=t}dequeue(){let t=this._sentinel,n=t._prev;if(n!==t)return Td(n),n}enqueue(t){let n=this._sentinel;t._prev&&t._next&&Td(t),t._next=n._next,n._next._prev=t,n._next=t,t._prev=n}toString(){let t=[],n=this._sentinel,r=n._prev;for(;r!==n;)t.push(JSON.stringify(r,Ow)),r=r._prev;return"["+t.join(", ")+"]"}};function Td(e){e._prev._next=e._next,e._next._prev=e._prev,delete e._next,delete e._prev}function Ow(e,t){if(e!=="_next"&&e!=="_prev")return t}Ld.exports=Ti});var Vd=Q((QE,Hd)=>{var Rw=ze().Graph,zw=$d();Hd.exports=Tw;var Dw=()=>1;function Tw(e,t){if(e.nodeCount()<=1)return[];let n=$w(e,t||Dw);return Lw(n.graph,n.buckets,n.zeroIdx).flatMap(o=>e.outEdges(o.v,o.w))}function Lw(e,t,n){let r=[],o=t[t.length-1],i=t[0],a;for(;e.nodeCount();){for(;a=i.dequeue();)Li(e,t,n,a);for(;a=o.dequeue();)Li(e,t,n,a);if(e.nodeCount()){for(let s=t.length-2;s>0;--s)if(a=t[s].dequeue(),a){r=r.concat(Li(e,t,n,a,!0));break}}}return r}function Li(e,t,n,r,o){let i=o?[]:void 0;return e.inEdges(r.v).forEach(a=>{let s=e.edge(a),l=e.node(a.v);o&&i.push({v:a.v,w:a.w}),l.out-=s,$i(t,n,l)}),e.outEdges(r.v).forEach(a=>{let s=e.edge(a),l=a.w,c=e.node(l);c.in-=s,$i(t,n,c)}),e.removeNode(r.v),i}function $w(e,t){let n=new Rw,r=0,o=0;e.nodes().forEach(s=>{n.setNode(s,{v:s,in:0,out:0})}),e.edges().forEach(s=>{let l=n.edge(s.v,s.w)||0,c=t(s),d=l+c;n.setEdge(s.v,s.w,d),o=Math.max(o,n.node(s.v).out+=c),r=Math.max(r,n.node(s.w).in+=c)});let i=Hw(o+r+3).map(()=>new zw),a=r+1;return n.nodes().forEach(s=>{$i(i,a,n.node(s))}),{graph:n,buckets:i,zeroIdx:a}}function $i(e,t,n){n.out?n.in?e[n.out-n.in+t].enqueue(n):e[e.length-1].enqueue(n):e[0].enqueue(n)}function Hw(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}});var me=Q((JE,Gd)=>{"use strict";var Bd=ze().Graph;Gd.exports={addBorderNode:Xw,addDummyNode:Fd,applyWithChunking:Fr,asNonCompoundGraph:Bw,buildLayerMatrix:qw,intersectRect:Ww,mapValues:tv,maxRank:Wd,normalizeRanks:Yw,notime:Qw,partition:Kw,pick:ev,predecessorWeights:jw,range:Yd,removeEmptyRanks:Gw,simplify:Vw,successorWeights:Fw,time:Uw,uniqueId:qd,zipObject:Hi};function Fd(e,t,n,r){for(var o=r;e.hasNode(o);)o=qd(r);return n.dummy=t,e.setNode(o,n),o}function Vw(e){let t=new Bd().setGraph(e.graph());return e.nodes().forEach(n=>t.setNode(n,e.node(n))),e.edges().forEach(n=>{let r=t.edge(n.v,n.w)||{weight:0,minlen:1},o=e.edge(n);t.setEdge(n.v,n.w,{weight:r.weight+o.weight,minlen:Math.max(r.minlen,o.minlen)})}),t}function Bw(e){let t=new Bd({multigraph:e.isMultigraph()}).setGraph(e.graph());return e.nodes().forEach(n=>{e.children(n).length||t.setNode(n,e.node(n))}),e.edges().forEach(n=>{t.setEdge(n,e.edge(n))}),t}function Fw(e){let t=e.nodes().map(n=>{let r={};return e.outEdges(n).forEach(o=>{r[o.w]=(r[o.w]||0)+e.edge(o).weight}),r});return Hi(e.nodes(),t)}function jw(e){let t=e.nodes().map(n=>{let r={};return e.inEdges(n).forEach(o=>{r[o.v]=(r[o.v]||0)+e.edge(o).weight}),r});return Hi(e.nodes(),t)}function Ww(e,t){let n=e.x,r=e.y,o=t.x-n,i=t.y-r,a=e.width/2,s=e.height/2;if(!o&&!i)throw new Error("Not possible to find intersection inside of the rectangle");let l,c;return Math.abs(i)*a>Math.abs(o)*s?(i<0&&(s=-s),l=s*o/i,c=s):(o<0&&(a=-a),l=a,c=a*i/o),{x:n+l,y:r+c}}function qw(e){let t=Yd(Wd(e)+1).map(()=>[]);return e.nodes().forEach(n=>{let r=e.node(n),o=r.rank;o!==void 0&&(t[o][r.order]=n)}),t}function Yw(e){let t=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MAX_VALUE:o}),n=Fr(Math.min,t);e.nodes().forEach(r=>{let o=e.node(r);Object.hasOwn(o,"rank")&&(o.rank-=n)})}function Gw(e){let t=e.nodes().map(a=>e.node(a).rank),n=Fr(Math.min,t),r=[];e.nodes().forEach(a=>{let s=e.node(a).rank-n;r[s]||(r[s]=[]),r[s].push(a)});let o=0,i=e.graph().nodeRankFactor;Array.from(r).forEach((a,s)=>{a===void 0&&s%i!==0?--o:a!==void 0&&o&&a.forEach(l=>e.node(l).rank+=o)})}function Xw(e,t,n,r){let o={width:0,height:0};return arguments.length>=4&&(o.rank=n,o.order=r),Fd(e,"border",o,t)}function Zw(e,t=jd){let n=[];for(let r=0;r<e.length;r+=t){let o=e.slice(r,r+t);n.push(o)}return n}var jd=65535;function Fr(e,t){if(t.length>jd){let n=Zw(t);return e.apply(null,n.map(r=>e.apply(null,r)))}else return e.apply(null,t)}function Wd(e){let n=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MIN_VALUE:o});return Fr(Math.max,n)}function Kw(e,t){let n={lhs:[],rhs:[]};return e.forEach(r=>{t(r)?n.lhs.push(r):n.rhs.push(r)}),n}function Uw(e,t){let n=Date.now();try{return t()}finally{console.log(e+" time: "+(Date.now()-n)+"ms")}}function Qw(e,t){return t()}var Jw=0;function qd(e){var t=++Jw;return e+(""+t)}function Yd(e,t,n=1){t==null&&(t=e,e=0);let r=i=>i<t;n<0&&(r=i=>t<i);let o=[];for(let i=e;r(i);i+=n)o.push(i);return o}function ev(e,t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}function tv(e,t){let n=t;return typeof t=="string"&&(n=r=>r[t]),Object.entries(e).reduce((r,[o,i])=>(r[o]=n(i,o),r),{})}function Hi(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}});var Zd=Q((eN,Xd)=>{"use strict";var nv=Vd(),rv=me().uniqueId;Xd.exports={run:ov,undo:av};function ov(e){(e.graph().acyclicer==="greedy"?nv(e,n(e)):iv(e)).forEach(r=>{let o=e.edge(r);e.removeEdge(r),o.forwardName=r.name,o.reversed=!0,e.setEdge(r.w,r.v,o,rv("rev"))});function n(r){return o=>r.edge(o).weight}}function iv(e){let t=[],n={},r={};function o(i){Object.hasOwn(r,i)||(r[i]=!0,n[i]=!0,e.outEdges(i).forEach(a=>{Object.hasOwn(n,a.w)?t.push(a):o(a.w)}),delete n[i])}return e.nodes().forEach(o),t}function av(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.reversed){e.removeEdge(t);let r=n.forwardName;delete n.reversed,delete n.forwardName,e.setEdge(t.w,t.v,n,r)}})}});var Ud=Q((tN,Kd)=>{"use strict";var sv=me();Kd.exports={run:lv,undo:dv};function lv(e){e.graph().dummyChains=[],e.edges().forEach(t=>cv(e,t))}function cv(e,t){let n=t.v,r=e.node(n).rank,o=t.w,i=e.node(o).rank,a=t.name,s=e.edge(t),l=s.labelRank;if(i===r+1)return;e.removeEdge(t);let c,d,f;for(f=0,++r;r<i;++f,++r)s.points=[],d={width:0,height:0,edgeLabel:s,edgeObj:t,rank:r},c=sv.addDummyNode(e,"edge",d,"_d"),r===l&&(d.width=s.width,d.height=s.height,d.dummy="edge-label",d.labelpos=s.labelpos),e.setEdge(n,c,{weight:s.weight},a),f===0&&e.graph().dummyChains.push(c),n=c;e.setEdge(n,o,{weight:s.weight},a)}function dv(e){e.graph().dummyChains.forEach(t=>{let n=e.node(t),r=n.edgeLabel,o;for(e.setEdge(n.edgeObj,r);n.dummy;)o=e.successors(t)[0],e.removeNode(t),r.points.push({x:n.x,y:n.y}),n.dummy==="edge-label"&&(r.x=n.x,r.y=n.y,r.width=n.width,r.height=n.height),t=o,n=e.node(t)})}});var Bn=Q((nN,Qd)=>{"use strict";var{applyWithChunking:uv}=me();Qd.exports={longestPath:fv,slack:hv};function fv(e){var t={};function n(r){var o=e.node(r);if(Object.hasOwn(t,r))return o.rank;t[r]=!0;let i=e.outEdges(r).map(s=>s==null?Number.POSITIVE_INFINITY:n(s.w)-e.edge(s).minlen);var a=uv(Math.min,i);return a===Number.POSITIVE_INFINITY&&(a=0),o.rank=a}e.sources().forEach(n)}function hv(e,t){return e.node(t.w).rank-e.node(t.v).rank-e.edge(t).minlen}});var Vi=Q((rN,Jd)=>{"use strict";var pv=ze().Graph,jr=Bn().slack;Jd.exports=gv;function gv(e){var t=new pv({directed:!1}),n=e.nodes()[0],r=e.nodeCount();t.setNode(n,{});for(var o,i;mv(t,e)<r;)o=yv(t,e),i=t.hasNode(o.v)?jr(e,o):-jr(e,o),xv(t,e,i);return t}function mv(e,t){function n(r){t.nodeEdges(r).forEach(o=>{var i=o.v,a=r===i?o.w:i;!e.hasNode(a)&&!jr(t,o)&&(e.setNode(a,{}),e.setEdge(r,a,{}),n(a))})}return e.nodes().forEach(n),e.nodeCount()}function yv(e,t){return t.edges().reduce((r,o)=>{let i=Number.POSITIVE_INFINITY;return e.hasNode(o.v)!==e.hasNode(o.w)&&(i=jr(t,o)),i<r[0]?[i,o]:r},[Number.POSITIVE_INFINITY,null])[1]}function xv(e,t,n){e.nodes().forEach(r=>t.node(r).rank+=n)}});var lu=Q((oN,su)=>{"use strict";var bv=Vi(),eu=Bn().slack,wv=Bn().longestPath,vv=ze().alg.preorder,kv=ze().alg.postorder,_v=me().simplify;su.exports=Ft;Ft.initLowLimValues=Fi;Ft.initCutValues=Bi;Ft.calcCutValue=nu;Ft.leaveEdge=ou;Ft.enterEdge=iu;Ft.exchangeEdges=au;function Ft(e){e=_v(e),wv(e);var t=bv(e);Fi(t),Bi(t,e);for(var n,r;n=ou(t);)r=iu(t,e,n),au(t,e,n,r)}function Bi(e,t){var n=kv(e,e.nodes());n=n.slice(0,n.length-1),n.forEach(r=>Ev(e,t,r))}function Ev(e,t,n){var r=e.node(n),o=r.parent;e.edge(n,o).cutvalue=nu(e,t,n)}function nu(e,t,n){var r=e.node(n),o=r.parent,i=!0,a=t.edge(n,o),s=0;return a||(i=!1,a=t.edge(o,n)),s=a.weight,t.nodeEdges(n).forEach(l=>{var c=l.v===n,d=c?l.w:l.v;if(d!==o){var f=c===i,u=t.edge(l).weight;if(s+=f?u:-u,Sv(e,n,d)){var h=e.edge(n,d).cutvalue;s+=f?-h:h}}}),s}function Fi(e,t){arguments.length<2&&(t=e.nodes()[0]),ru(e,{},1,t)}function ru(e,t,n,r,o){var i=n,a=e.node(r);return t[r]=!0,e.neighbors(r).forEach(s=>{Object.hasOwn(t,s)||(n=ru(e,t,n,s,r))}),a.low=i,a.lim=n++,o?a.parent=o:delete a.parent,n}function ou(e){return e.edges().find(t=>e.edge(t).cutvalue<0)}function iu(e,t,n){var r=n.v,o=n.w;t.hasEdge(r,o)||(r=n.w,o=n.v);var i=e.node(r),a=e.node(o),s=i,l=!1;i.lim>a.lim&&(s=a,l=!0);var c=t.edges().filter(d=>l===tu(e,e.node(d.v),s)&&l!==tu(e,e.node(d.w),s));return c.reduce((d,f)=>eu(t,f)<eu(t,d)?f:d)}function au(e,t,n,r){var o=n.v,i=n.w;e.removeEdge(o,i),e.setEdge(r.v,r.w,{}),Fi(e),Bi(e,t),Nv(e,t)}function Nv(e,t){var n=e.nodes().find(o=>!t.node(o).parent),r=vv(e,n);r=r.slice(1),r.forEach(o=>{var i=e.node(o).parent,a=t.edge(o,i),s=!1;a||(a=t.edge(i,o),s=!0),t.node(o).rank=t.node(i).rank+(s?a.minlen:-a.minlen)})}function Sv(e,t,n){return e.hasEdge(t,n)}function tu(e,t,n){return n.low<=t.lim&&t.lim<=n.lim}});var fu=Q((iN,uu)=>{"use strict";var Cv=Bn(),du=Cv.longestPath,Mv=Vi(),Iv=lu();uu.exports=Pv;function Pv(e){var t=e.graph().ranker;if(t instanceof Function)return t(e);switch(e.graph().ranker){case"network-simplex":cu(e);break;case"tight-tree":Ov(e);break;case"longest-path":Av(e);break;case"none":break;default:cu(e)}}var Av=du;function Ov(e){du(e),Mv(e)}function cu(e){Iv(e)}});var pu=Q((aN,hu)=>{hu.exports=Rv;function Rv(e){let t=Dv(e);e.graph().dummyChains.forEach(n=>{let r=e.node(n),o=r.edgeObj,i=zv(e,t,o.v,o.w),a=i.path,s=i.lca,l=0,c=a[l],d=!0;for(;n!==o.w;){if(r=e.node(n),d){for(;(c=a[l])!==s&&e.node(c).maxRank<r.rank;)l++;c===s&&(d=!1)}if(!d){for(;l<a.length-1&&e.node(c=a[l+1]).minRank<=r.rank;)l++;c=a[l]}e.setParent(n,c),n=e.successors(n)[0]}})}function zv(e,t,n,r){let o=[],i=[],a=Math.min(t[n].low,t[r].low),s=Math.max(t[n].lim,t[r].lim),l,c;l=n;do l=e.parent(l),o.push(l);while(l&&(t[l].low>a||s>t[l].lim));for(c=l,l=r;(l=e.parent(l))!==c;)i.push(l);return{path:o.concat(i.reverse()),lca:c}}function Dv(e){let t={},n=0;function r(o){let i=n;e.children(o).forEach(r),t[o]={low:i,lim:n++}}return e.children().forEach(r),t}});var yu=Q((sN,mu)=>{var Wr=me();mu.exports={run:Tv,cleanup:Hv};function Tv(e){let t=Wr.addDummyNode(e,"root",{},"_root"),n=Lv(e),r=Object.values(n),o=Wr.applyWithChunking(Math.max,r)-1,i=2*o+1;e.graph().nestingRoot=t,e.edges().forEach(s=>e.edge(s).minlen*=i);let a=$v(e)+1;e.children().forEach(s=>gu(e,t,i,a,o,n,s)),e.graph().nodeRankFactor=i}function gu(e,t,n,r,o,i,a){let s=e.children(a);if(!s.length){a!==t&&e.setEdge(t,a,{weight:0,minlen:n});return}let l=Wr.addBorderNode(e,"_bt"),c=Wr.addBorderNode(e,"_bb"),d=e.node(a);e.setParent(l,a),d.borderTop=l,e.setParent(c,a),d.borderBottom=c,s.forEach(f=>{gu(e,t,n,r,o,i,f);let u=e.node(f),h=u.borderTop?u.borderTop:f,g=u.borderBottom?u.borderBottom:f,m=u.borderTop?r:2*r,x=h!==g?1:o-i[a]+1;e.setEdge(l,h,{weight:m,minlen:x,nestingEdge:!0}),e.setEdge(g,c,{weight:m,minlen:x,nestingEdge:!0})}),e.parent(a)||e.setEdge(t,l,{weight:0,minlen:o+i[a]})}function Lv(e){var t={};function n(r,o){var i=e.children(r);i&&i.length&&i.forEach(a=>n(a,o+1)),t[r]=o}return e.children().forEach(r=>n(r,1)),t}function $v(e){return e.edges().reduce((t,n)=>t+e.edge(n).weight,0)}function Hv(e){var t=e.graph();e.removeNode(t.nestingRoot),delete t.nestingRoot,e.edges().forEach(n=>{var r=e.edge(n);r.nestingEdge&&e.removeEdge(n)})}});var wu=Q((lN,bu)=>{var Vv=me();bu.exports=Bv;function Bv(e){function t(n){let r=e.children(n),o=e.node(n);if(r.length&&r.forEach(t),Object.hasOwn(o,"minRank")){o.borderLeft=[],o.borderRight=[];for(let i=o.minRank,a=o.maxRank+1;i<a;++i)xu(e,"borderLeft","_bl",n,o,i),xu(e,"borderRight","_br",n,o,i)}}e.children().forEach(t)}function xu(e,t,n,r,o,i){let a={width:0,height:0,rank:i,borderType:t},s=o[t][i-1],l=Vv.addDummyNode(e,"border",a,n);o[t][i]=l,e.setParent(l,r),s&&e.setEdge(s,l,{weight:1})}});var Eu=Q((cN,_u)=>{"use strict";_u.exports={adjust:Fv,undo:jv};function Fv(e){let t=e.graph().rankdir.toLowerCase();(t==="lr"||t==="rl")&&ku(e)}function jv(e){let t=e.graph().rankdir.toLowerCase();(t==="bt"||t==="rl")&&Wv(e),(t==="lr"||t==="rl")&&(qv(e),ku(e))}function ku(e){e.nodes().forEach(t=>vu(e.node(t))),e.edges().forEach(t=>vu(e.edge(t)))}function vu(e){let t=e.width;e.width=e.height,e.height=t}function Wv(e){e.nodes().forEach(t=>ji(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(ji),Object.hasOwn(n,"y")&&ji(n)})}function ji(e){e.y=-e.y}function qv(e){e.nodes().forEach(t=>Wi(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Wi),Object.hasOwn(n,"x")&&Wi(n)})}function Wi(e){let t=e.x;e.x=e.y,e.y=t}});var Cu=Q((dN,Su)=>{"use strict";var Nu=me();Su.exports=Yv;function Yv(e){let t={},n=e.nodes().filter(l=>!e.children(l).length),r=n.map(l=>e.node(l).rank),o=Nu.applyWithChunking(Math.max,r),i=Nu.range(o+1).map(()=>[]);function a(l){if(t[l])return;t[l]=!0;let c=e.node(l);i[c.rank].push(l),e.successors(l).forEach(a)}return n.sort((l,c)=>e.node(l).rank-e.node(c).rank).forEach(a),i}});var Iu=Q((uN,Mu)=>{"use strict";var Gv=me().zipObject;Mu.exports=Xv;function Xv(e,t){let n=0;for(let r=1;r<t.length;++r)n+=Zv(e,t[r-1],t[r]);return n}function Zv(e,t,n){let r=Gv(n,n.map((c,d)=>d)),o=t.flatMap(c=>e.outEdges(c).map(d=>({pos:r[d.w],weight:e.edge(d).weight})).sort((d,f)=>d.pos-f.pos)),i=1;for(;i<n.length;)i<<=1;let a=2*i-1;i-=1;let s=new Array(a).fill(0),l=0;return o.forEach(c=>{let d=c.pos+i;s[d]+=c.weight;let f=0;for(;d>0;)d%2&&(f+=s[d+1]),d=d-1>>1,s[d]+=c.weight;l+=c.weight*f}),l}});var Au=Q((fN,Pu)=>{Pu.exports=Kv;function Kv(e,t=[]){return t.map(n=>{let r=e.inEdges(n);if(r.length){let o=r.reduce((i,a)=>{let s=e.edge(a),l=e.node(a.v);return{sum:i.sum+s.weight*l.order,weight:i.weight+s.weight}},{sum:0,weight:0});return{v:n,barycenter:o.sum/o.weight,weight:o.weight}}else return{v:n}})}});var Ru=Q((hN,Ou)=>{"use strict";var Uv=me();Ou.exports=Qv;function Qv(e,t){let n={};e.forEach((o,i)=>{let a=n[o.v]={indegree:0,in:[],out:[],vs:[o.v],i};o.barycenter!==void 0&&(a.barycenter=o.barycenter,a.weight=o.weight)}),t.edges().forEach(o=>{let i=n[o.v],a=n[o.w];i!==void 0&&a!==void 0&&(a.indegree++,i.out.push(n[o.w]))});let r=Object.values(n).filter(o=>!o.indegree);return Jv(r)}function Jv(e){let t=[];function n(o){return i=>{i.merged||(i.barycenter===void 0||o.barycenter===void 0||i.barycenter>=o.barycenter)&&e1(o,i)}}function r(o){return i=>{i.in.push(o),--i.indegree===0&&e.push(i)}}for(;e.length;){let o=e.pop();t.push(o),o.in.reverse().forEach(n(o)),o.out.forEach(r(o))}return t.filter(o=>!o.merged).map(o=>Uv.pick(o,["vs","i","barycenter","weight"]))}function e1(e,t){let n=0,r=0;e.weight&&(n+=e.barycenter*e.weight,r+=e.weight),t.weight&&(n+=t.barycenter*t.weight,r+=t.weight),e.vs=t.vs.concat(e.vs),e.barycenter=n/r,e.weight=r,e.i=Math.min(t.i,e.i),t.merged=!0}});var Tu=Q((pN,Du)=>{var t1=me();Du.exports=n1;function n1(e,t){let n=t1.partition(e,d=>Object.hasOwn(d,"barycenter")),r=n.lhs,o=n.rhs.sort((d,f)=>f.i-d.i),i=[],a=0,s=0,l=0;r.sort(r1(!!t)),l=zu(i,o,l),r.forEach(d=>{l+=d.vs.length,i.push(d.vs),a+=d.barycenter*d.weight,s+=d.weight,l=zu(i,o,l)});let c={vs:i.flat(!0)};return s&&(c.barycenter=a/s,c.weight=s),c}function zu(e,t,n){let r;for(;t.length&&(r=t[t.length-1]).i<=n;)t.pop(),e.push(r.vs),n++;return n}function r1(e){return(t,n)=>t.barycenter<n.barycenter?-1:t.barycenter>n.barycenter?1:e?n.i-t.i:t.i-n.i}});var Hu=Q((gN,$u)=>{var o1=Au(),i1=Ru(),a1=Tu();$u.exports=Lu;function Lu(e,t,n,r){let o=e.children(t),i=e.node(t),a=i?i.borderLeft:void 0,s=i?i.borderRight:void 0,l={};a&&(o=o.filter(u=>u!==a&&u!==s));let c=o1(e,o);c.forEach(u=>{if(e.children(u.v).length){let h=Lu(e,u.v,n,r);l[u.v]=h,Object.hasOwn(h,"barycenter")&&l1(u,h)}});let d=i1(c,n);s1(d,l);let f=a1(d,r);if(a&&(f.vs=[a,f.vs,s].flat(!0),e.predecessors(a).length)){let u=e.node(e.predecessors(a)[0]),h=e.node(e.predecessors(s)[0]);Object.hasOwn(f,"barycenter")||(f.barycenter=0,f.weight=0),f.barycenter=(f.barycenter*f.weight+u.order+h.order)/(f.weight+2),f.weight+=2}return f}function s1(e,t){e.forEach(n=>{n.vs=n.vs.flatMap(r=>t[r]?t[r].vs:r)})}function l1(e,t){e.barycenter!==void 0?(e.barycenter=(e.barycenter*e.weight+t.barycenter*t.weight)/(e.weight+t.weight),e.weight+=t.weight):(e.barycenter=t.barycenter,e.weight=t.weight)}});var Bu=Q((mN,Vu)=>{var c1=ze().Graph,d1=me();Vu.exports=u1;function u1(e,t,n,r){r||(r=e.nodes());let o=f1(e),i=new c1({compound:!0}).setGraph({root:o}).setDefaultNodeLabel(a=>e.node(a));return r.forEach(a=>{let s=e.node(a),l=e.parent(a);(s.rank===t||s.minRank<=t&&t<=s.maxRank)&&(i.setNode(a),i.setParent(a,l||o),e[n](a).forEach(c=>{let d=c.v===a?c.w:c.v,f=i.edge(d,a),u=f!==void 0?f.weight:0;i.setEdge(d,a,{weight:e.edge(c).weight+u})}),Object.hasOwn(s,"minRank")&&i.setNode(a,{borderLeft:s.borderLeft[t],borderRight:s.borderRight[t]}))}),i}function f1(e){for(var t;e.hasNode(t=d1.uniqueId("_root")););return t}});var ju=Q((yN,Fu)=>{Fu.exports=h1;function h1(e,t,n){let r={},o;n.forEach(i=>{let a=e.parent(i),s,l;for(;a;){if(s=e.parent(a),s?(l=r[s],r[s]=a):(l=o,o=a),l&&l!==a){t.setEdge(l,a);return}a=s}})}});var Xu=Q((xN,Gu)=>{"use strict";var p1=Cu(),g1=Iu(),m1=Hu(),y1=Bu(),x1=ju(),b1=ze().Graph,qr=me();Gu.exports=Yu;function Yu(e,t){if(t&&typeof t.customOrder=="function"){t.customOrder(e,Yu);return}let n=qr.maxRank(e),r=Wu(e,qr.range(1,n+1),"inEdges"),o=Wu(e,qr.range(n-1,-1,-1),"outEdges"),i=p1(e);if(qu(e,i),t&&t.disableOptimalOrderHeuristic)return;let a=Number.POSITIVE_INFINITY,s;for(let l=0,c=0;c<4;++l,++c){w1(l%2?r:o,l%4>=2),i=qr.buildLayerMatrix(e);let d=g1(e,i);d<a&&(c=0,s=Object.assign({},i),a=d)}qu(e,s)}function Wu(e,t,n){let r=new Map,o=(i,a)=>{r.has(i)||r.set(i,[]),r.get(i).push(a)};for(let i of e.nodes()){let a=e.node(i);if(typeof a.rank=="number"&&o(a.rank,i),typeof a.minRank=="number"&&typeof a.maxRank=="number")for(let s=a.minRank;s<=a.maxRank;s++)s!==a.rank&&o(s,i)}return t.map(function(i){return y1(e,i,n,r.get(i)||[])})}function w1(e,t){let n=new b1;e.forEach(function(r){let o=r.graph().root,i=m1(r,o,n,t);i.vs.forEach((a,s)=>r.node(a).order=s),x1(r,n,i.vs)})}function qu(e,t){Object.values(t).forEach(n=>n.forEach((r,o)=>e.node(r).order=o))}});var of=Q((bN,rf)=>{"use strict";var v1=ze().Graph,ut=me();rf.exports={positionX:E1,findType1Conflicts:Zu,findType2Conflicts:Ku,addConflict:qi,hasConflict:Uu,verticalAlignment:Qu,horizontalCompaction:Ju,alignCoordinates:tf,findSmallestWidthAlignment:ef,balance:nf};function Zu(e,t){let n={};function r(o,i){let a=0,s=0,l=o.length,c=i[i.length-1];return i.forEach((d,f)=>{let u=k1(e,d),h=u?e.node(u).order:l;(u||d===c)&&(i.slice(s,f+1).forEach(g=>{e.predecessors(g).forEach(m=>{let x=e.node(m),b=x.order;(b<a||h<b)&&!(x.dummy&&e.node(g).dummy)&&qi(n,m,g)})}),s=f+1,a=h)}),i}return t.length&&t.reduce(r),n}function Ku(e,t){let n={};function r(i,a,s,l,c){let d;ut.range(a,s).forEach(f=>{d=i[f],e.node(d).dummy&&e.predecessors(d).forEach(u=>{let h=e.node(u);h.dummy&&(h.order<l||h.order>c)&&qi(n,u,d)})})}function o(i,a){let s=-1,l,c=0;return a.forEach((d,f)=>{if(e.node(d).dummy==="border"){let u=e.predecessors(d);u.length&&(l=e.node(u[0]).order,r(a,c,f,s,l),c=f,s=l)}r(a,c,a.length,l,i.length)}),a}return t.length&&t.reduce(o),n}function k1(e,t){if(e.node(t).dummy)return e.predecessors(t).find(n=>e.node(n).dummy)}function qi(e,t,n){if(t>n){let o=t;t=n,n=o}let r=e[t];r||(e[t]=r={}),r[n]=!0}function Uu(e,t,n){if(t>n){let r=t;t=n,n=r}return!!e[t]&&Object.hasOwn(e[t],n)}function Qu(e,t,n,r){let o={},i={},a={};return t.forEach(s=>{s.forEach((l,c)=>{o[l]=l,i[l]=l,a[l]=c})}),t.forEach(s=>{let l=-1;s.forEach(c=>{let d=r(c);if(d.length){d=d.sort((u,h)=>a[u]-a[h]);let f=(d.length-1)/2;for(let u=Math.floor(f),h=Math.ceil(f);u<=h;++u){let g=d[u];i[c]===c&&l<a[g]&&!Uu(n,c,g)&&(i[g]=c,i[c]=o[c]=o[g],l=a[g])}}})}),{root:o,align:i}}function Ju(e,t,n,r,o){let i={},a=_1(e,t,n,o),s=o?"borderLeft":"borderRight";function l(f,u){let h=a.nodes(),g=h.pop(),m={};for(;g;)m[g]?f(g):(m[g]=!0,h.push(g),h=h.concat(u(g))),g=h.pop()}function c(f){i[f]=a.inEdges(f).reduce((u,h)=>Math.max(u,i[h.v]+a.edge(h)),0)}function d(f){let u=a.outEdges(f).reduce((g,m)=>Math.min(g,i[m.w]-a.edge(m)),Number.POSITIVE_INFINITY),h=e.node(f);u!==Number.POSITIVE_INFINITY&&h.borderType!==s&&(i[f]=Math.max(i[f],u))}return l(c,a.predecessors.bind(a)),l(d,a.successors.bind(a)),Object.keys(r).forEach(f=>i[f]=i[n[f]]),i}function _1(e,t,n,r){let o=new v1,i=e.graph(),a=N1(i.nodesep,i.edgesep,r);return t.forEach(s=>{let l;s.forEach(c=>{let d=n[c];if(o.setNode(d),l){var f=n[l],u=o.edge(f,d);o.setEdge(f,d,Math.max(a(e,c,l),u||0))}l=c})}),o}function ef(e,t){return Object.values(t).reduce((n,r)=>{let o=Number.NEGATIVE_INFINITY,i=Number.POSITIVE_INFINITY;Object.entries(r).forEach(([s,l])=>{let c=S1(e,s)/2;o=Math.max(l+c,o),i=Math.min(l-c,i)});let a=o-i;return a<n[0]&&(n=[a,r]),n},[Number.POSITIVE_INFINITY,null])[1]}function tf(e,t){let n=Object.values(t),r=ut.applyWithChunking(Math.min,n),o=ut.applyWithChunking(Math.max,n);["u","d"].forEach(i=>{["l","r"].forEach(a=>{let s=i+a,l=e[s];if(l===t)return;let c=Object.values(l),d=r-ut.applyWithChunking(Math.min,c);a!=="l"&&(d=o-ut.applyWithChunking(Math.max,c)),d&&(e[s]=ut.mapValues(l,f=>f+d))})})}function nf(e,t){return ut.mapValues(e.ul,(n,r)=>{if(t)return e[t.toLowerCase()][r];{let o=Object.values(e).map(i=>i[r]).sort((i,a)=>i-a);return(o[1]+o[2])/2}})}function E1(e){let t=ut.buildLayerMatrix(e),n=Object.assign(Zu(e,t),Ku(e,t)),r={},o;["u","d"].forEach(a=>{o=a==="u"?t:Object.values(t).reverse(),["l","r"].forEach(s=>{s==="r"&&(o=o.map(f=>Object.values(f).reverse()));let l=(a==="u"?e.predecessors:e.successors).bind(e),c=Qu(e,o,n,l),d=Ju(e,o,c.root,c.align,s==="r");s==="r"&&(d=ut.mapValues(d,f=>-f)),r[a+s]=d})});let i=ef(e,r);return tf(r,i),nf(r,e.graph().align)}function N1(e,t,n){return(r,o,i)=>{let a=r.node(o),s=r.node(i),l=0,c;if(l+=a.width/2,Object.hasOwn(a,"labelpos"))switch(a.labelpos.toLowerCase()){case"l":c=-a.width/2;break;case"r":c=a.width/2;break}if(c&&(l+=n?c:-c),c=0,l+=(a.dummy?t:e)/2,l+=(s.dummy?t:e)/2,l+=s.width/2,Object.hasOwn(s,"labelpos"))switch(s.labelpos.toLowerCase()){case"l":c=s.width/2;break;case"r":c=-s.width/2;break}return c&&(l+=n?c:-c),c=0,l}}function S1(e,t){return e.node(t).width}});var lf=Q((wN,sf)=>{"use strict";var af=me(),C1=of().positionX;sf.exports=M1;function M1(e){e=af.asNonCompoundGraph(e),I1(e),Object.entries(C1(e)).forEach(([t,n])=>e.node(t).x=n)}function I1(e){let t=af.buildLayerMatrix(e),n=e.graph().ranksep,r=0;t.forEach(o=>{let i=o.reduce((a,s)=>{let l=e.node(s).height;return a>l?a:l},0);o.forEach(a=>e.node(a).y=r+i/2),r+=i+n})}});var gf=Q((vN,pf)=>{"use strict";var cf=Zd(),df=Ud(),P1=fu(),A1=me().normalizeRanks,O1=pu(),R1=me().removeEmptyRanks,uf=yu(),z1=wu(),ff=Eu(),D1=Xu(),T1=lf(),De=me(),L1=ze().Graph;pf.exports=$1;function $1(e,t){let n=t&&t.debugTiming?De.time:De.notime;n("layout",()=>{let r=n("  buildLayoutGraph",()=>X1(e));n("  runLayout",()=>H1(r,n,t)),n("  updateInputGraph",()=>V1(e,r))})}function H1(e,t,n){t("    makeSpaceForEdgeLabels",()=>Z1(e)),t("    removeSelfEdges",()=>ok(e)),t("    acyclic",()=>cf.run(e)),t("    nestingGraph.run",()=>uf.run(e)),t("    rank",()=>P1(De.asNonCompoundGraph(e))),t("    injectEdgeLabelProxies",()=>K1(e)),t("    removeEmptyRanks",()=>R1(e)),t("    nestingGraph.cleanup",()=>uf.cleanup(e)),t("    normalizeRanks",()=>A1(e)),t("    assignRankMinMax",()=>U1(e)),t("    removeEdgeLabelProxies",()=>Q1(e)),t("    normalize.run",()=>df.run(e)),t("    parentDummyChains",()=>O1(e)),t("    addBorderSegments",()=>z1(e)),t("    order",()=>D1(e,n)),t("    insertSelfEdges",()=>ik(e)),t("    adjustCoordinateSystem",()=>ff.adjust(e)),t("    position",()=>T1(e)),t("    positionSelfEdges",()=>ak(e)),t("    removeBorderNodes",()=>rk(e)),t("    normalize.undo",()=>df.undo(e)),t("    fixupEdgeLabelCoords",()=>tk(e)),t("    undoCoordinateSystem",()=>ff.undo(e)),t("    translateGraph",()=>J1(e)),t("    assignNodeIntersects",()=>ek(e)),t("    reversePoints",()=>nk(e)),t("    acyclic.undo",()=>cf.undo(e))}function V1(e,t){e.nodes().forEach(n=>{let r=e.node(n),o=t.node(n);r&&(r.x=o.x,r.y=o.y,r.rank=o.rank,t.children(n).length&&(r.width=o.width,r.height=o.height))}),e.edges().forEach(n=>{let r=e.edge(n),o=t.edge(n);r.points=o.points,Object.hasOwn(o,"x")&&(r.x=o.x,r.y=o.y)}),e.graph().width=t.graph().width,e.graph().height=t.graph().height}var B1=["nodesep","edgesep","ranksep","marginx","marginy"],F1={ranksep:50,edgesep:20,nodesep:50,rankdir:"tb"},j1=["acyclicer","ranker","rankdir","align"],W1=["width","height","rank"],hf={width:0,height:0},q1=["minlen","weight","width","height","labeloffset"],Y1={minlen:1,weight:1,width:0,height:0,labeloffset:10,labelpos:"r"},G1=["labelpos"];function X1(e){let t=new L1({multigraph:!0,compound:!0}),n=Gi(e.graph());return t.setGraph(Object.assign({},F1,Yi(n,B1),De.pick(n,j1))),e.nodes().forEach(r=>{let o=Gi(e.node(r)),i=Yi(o,W1);Object.keys(hf).forEach(a=>{i[a]===void 0&&(i[a]=hf[a])}),t.setNode(r,i),t.setParent(r,e.parent(r))}),e.edges().forEach(r=>{let o=Gi(e.edge(r));t.setEdge(r,Object.assign({},Y1,Yi(o,q1),De.pick(o,G1)))}),t}function Z1(e){let t=e.graph();t.ranksep/=2,e.edges().forEach(n=>{let r=e.edge(n);r.minlen*=2,r.labelpos.toLowerCase()!=="c"&&(t.rankdir==="TB"||t.rankdir==="BT"?r.width+=r.labeloffset:r.height+=r.labeloffset)})}function K1(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.width&&n.height){let r=e.node(t.v),i={rank:(e.node(t.w).rank-r.rank)/2+r.rank,e:t};De.addDummyNode(e,"edge-proxy",i,"_ep")}})}function U1(e){let t=0;e.nodes().forEach(n=>{let r=e.node(n);r.borderTop&&(r.minRank=e.node(r.borderTop).rank,r.maxRank=e.node(r.borderBottom).rank,t=Math.max(t,r.maxRank))}),e.graph().maxRank=t}function Q1(e){e.nodes().forEach(t=>{let n=e.node(t);n.dummy==="edge-proxy"&&(e.edge(n.e).labelRank=n.rank,e.removeNode(t))})}function J1(e){let t=Number.POSITIVE_INFINITY,n=0,r=Number.POSITIVE_INFINITY,o=0,i=e.graph(),a=i.marginx||0,s=i.marginy||0;function l(c){let d=c.x,f=c.y,u=c.width,h=c.height;t=Math.min(t,d-u/2),n=Math.max(n,d+u/2),r=Math.min(r,f-h/2),o=Math.max(o,f+h/2)}e.nodes().forEach(c=>l(e.node(c))),e.edges().forEach(c=>{let d=e.edge(c);Object.hasOwn(d,"x")&&l(d)}),t-=a,r-=s,e.nodes().forEach(c=>{let d=e.node(c);d.x-=t,d.y-=r}),e.edges().forEach(c=>{let d=e.edge(c);d.points.forEach(f=>{f.x-=t,f.y-=r}),Object.hasOwn(d,"x")&&(d.x-=t),Object.hasOwn(d,"y")&&(d.y-=r)}),i.width=n-t+a,i.height=o-r+s}function ek(e){e.edges().forEach(t=>{let n=e.edge(t),r=e.node(t.v),o=e.node(t.w),i,a;n.points?(i=n.points[0],a=n.points[n.points.length-1]):(n.points=[],i=o,a=r),n.points.unshift(De.intersectRect(r,i)),n.points.push(De.intersectRect(o,a))})}function tk(e){e.edges().forEach(t=>{let n=e.edge(t);if(Object.hasOwn(n,"x"))switch((n.labelpos==="l"||n.labelpos==="r")&&(n.width-=n.labeloffset),n.labelpos){case"l":n.x-=n.width/2+n.labeloffset;break;case"r":n.x+=n.width/2+n.labeloffset;break}})}function nk(e){e.edges().forEach(t=>{let n=e.edge(t);n.reversed&&n.points.reverse()})}function rk(e){e.nodes().forEach(t=>{if(e.children(t).length){let n=e.node(t),r=e.node(n.borderTop),o=e.node(n.borderBottom),i=e.node(n.borderLeft[n.borderLeft.length-1]),a=e.node(n.borderRight[n.borderRight.length-1]);n.width=Math.abs(a.x-i.x),n.height=Math.abs(o.y-r.y),n.x=i.x+n.width/2,n.y=r.y+n.height/2}}),e.nodes().forEach(t=>{e.node(t).dummy==="border"&&e.removeNode(t)})}function ok(e){e.edges().forEach(t=>{if(t.v===t.w){var n=e.node(t.v);n.selfEdges||(n.selfEdges=[]),n.selfEdges.push({e:t,label:e.edge(t)}),e.removeEdge(t)}})}function ik(e){var t=De.buildLayerMatrix(e);t.forEach(n=>{var r=0;n.forEach((o,i)=>{var a=e.node(o);a.order=i+r,(a.selfEdges||[]).forEach(s=>{De.addDummyNode(e,"selfedge",{width:s.label.width,height:s.label.height,rank:a.rank,order:i+ ++r,e:s.e,label:s.label},"_se")}),delete a.selfEdges})})}function ak(e){e.nodes().forEach(t=>{var n=e.node(t);if(n.dummy==="selfedge"){var r=e.node(n.e.v),o=r.x+r.width/2,i=r.y,a=n.x-o,s=r.height/2;e.setEdge(n.e,n.label),e.removeNode(t),n.label.points=[{x:o+2*a/3,y:i-s},{x:o+5*a/6,y:i-s},{x:o+a,y:i},{x:o+5*a/6,y:i+s},{x:o+2*a/3,y:i+s}],n.label.x=n.x,n.label.y=n.y}})}function Yi(e,t){return De.mapValues(De.pick(e,t),Number)}function Gi(e){var t={};return e&&Object.entries(e).forEach(([n,r])=>{typeof n=="string"&&(n=n.toLowerCase()),t[n]=r}),t}});var yf=Q((kN,mf)=>{var sk=me(),lk=ze().Graph;mf.exports={debugOrdering:ck};function ck(e){let t=sk.buildLayerMatrix(e),n=new lk({compound:!0,multigraph:!0}).setGraph({});return e.nodes().forEach(r=>{n.setNode(r,{label:r}),n.setParent(r,"layer"+e.node(r).rank)}),e.edges().forEach(r=>n.setEdge(r.v,r.w,{},r.name)),t.forEach((r,o)=>{let i="layer"+o;n.setNode(i,{rank:"same"}),r.reduce((a,s)=>(n.setEdge(a,s,{style:"invis"}),s))}),n}});var bf=Q((_N,xf)=>{xf.exports="1.1.8"});var vf=Q((EN,wf)=>{wf.exports={graphlib:ze(),layout:gf(),debug:yf(),util:{time:me().time,notime:me().notime},version:bf()}});var Xk={};Wh(Xk,{__internals:()=>Gk,apply:()=>Yk,inject:()=>Wk});module.exports=qh(Xk);var ue=Ee(require("react"),1);var va=`/* this gets exported as style.css and can be used for the default theming */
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
`;var ka=`/* Ariadne \u2014\u2014 \u5168\u90E8\u6837\u5F0F\u3002\u7C7B\u540D\u7EDF\u4E00 ari- \u524D\u7F00\uFF0C\u989C\u8272\u53EA\u7528\u5BBF\u4E3B\u4E3B\u9898 token\u3002 */\r
\r
.ari-root {\r
  --ari-bg: var(--dsw-alias-bg-base, #ffffff);\r
  --ari-layer: var(--dsw-alias-bg-layer-1, #ffffff);\r
  --ari-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);\r
  --ari-card: var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2, #f7f7f8));\r
  --ari-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));\r
  --ari-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));\r
  --ari-text: var(--dsw-alias-label-primary, #17181a);\r
  --ari-text-2: var(--dsw-alias-label-secondary, #5b5e66);\r
  --ari-text-3: var(--dsw-alias-label-tertiary, #8b8f98);\r
  --ari-text-4: var(--dsw-alias-label-caption, #a3a7b0);\r
  /* Ariadne \u81EA\u5DF1\u7684\u5F3A\u8C03\u8272\uFF1A\u53EA\u5728\u201C\u9009\u4E2D/AI\u201D\u8FD9\u7C7B\u5730\u65B9\u51FA\u73B0\uFF0C\u5176\u4F59\u4E00\u5F8B\u8D70\u4E3B\u9898 token\u3002 */\r
  --ari-accent: #d6318f;\r
  --ari-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));\r
  --ari-active: var(--dsw-alias-interactive-bg-active, rgba(0, 0, 0, 0.06));\r
  --ari-selected: var(--dsw-alias-border-selected, rgba(0, 0, 0, 0.2));\r
  --ari-link: var(--dsw-alias-link, #2563eb);\r
  --ari-k-route: var(--dsw-alias-brand-primary, #d6318f);\r
  --ari-k-component: var(--dsw-alias-state-business-primary, #5b6cf0);\r
  --ari-k-function: var(--dsw-alias-label-secondary, #5b5e66);\r
  --ari-k-data: var(--dsw-alias-state-success-primary, #1f9d63);\r
  --ari-k-db: var(--dsw-alias-state-warn-primary, #c98a12);\r
  --ari-k-env: var(--dsw-alias-label-caption, #a3a7b0);\r
  --ari-k-entry: var(--dsw-alias-state-error-primary, #d0453b);\r
  --ari-k-ai: var(--dsw-alias-brand-primary, #d6318f);\r
\r
  position: relative;\r
  display: flex;\r
  flex: 1 1 auto;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 100%;\r
  width: 100%;\r
  background: var(--ari-bg);\r
  color: var(--ari-text);\r
  font-size: var(--dsh-content-font-size, 14px);\r
  overflow: hidden;\r
}\r
\r
.ari-root *,\r
.ari-root *::before,\r
.ari-root *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* ------------------------------- \u9876\u680F ------------------------------- */\r
\r
.ari-topbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex: 0 0 auto;\r
  min-height: 52px;\r
  padding: calc(6px + var(--dsh-frame-top-clearance, 0px) * 0.35) 18px 6px;\r
  border-bottom: 0.5px solid var(--ari-border);\r
}\r
\r
.ari-brand {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  min-width: 0;\r
}\r
\r
.ari-logo {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 8px;\r
  color: var(--ari-accent);\r
  background: color-mix(in srgb, var(--ari-accent) 10%, transparent);\r
  flex: 0 0 auto;\r
}\r
\r
.ari-title {\r
  font-size: 14px;\r
  font-weight: 600;\r
  letter-spacing: 0.01em;\r
  white-space: nowrap;\r
}\r
\r
.ari-project {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  min-width: 0;\r
  margin-left: 4px;\r
}\r
\r
.ari-project-name {\r
  font-size: 13px;\r
  color: var(--ari-text-2);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  max-width: 220px;\r
}\r
\r
.ari-project-path {\r
  font-family: var(--dsh-font-family-mono, ui-monospace, monospace);\r
  font-size: 11px;\r
  color: var(--ari-text-4);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  max-width: 380px;\r
  direction: rtl;\r
  text-align: left;\r
}\r
\r
.ari-spacer {\r
  flex: 1 1 auto;\r
  min-width: 8px;\r
}\r
\r
/* \u72B6\u6001\u836F\u4E38 */\r
.ari-pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  height: 24px;\r
  padding: 0 10px;\r
  border-radius: 999px;\r
  border: 0.5px solid var(--ari-border);\r
  background: var(--ari-layer-2);\r
  color: var(--ari-text-2);\r
  font-size: 11.5px;\r
  white-space: nowrap;\r
}\r
\r
.ari-pill[data-tone='busy'] {\r
  color: var(--ari-accent);\r
  border-color: color-mix(in srgb, var(--ari-accent) 35%, transparent);\r
  background: color-mix(in srgb, var(--ari-accent) 7%, transparent);\r
}\r
\r
.ari-pill[data-tone='ok'] {\r
  color: var(--ari-k-data);\r
  border-color: color-mix(in srgb, var(--ari-k-data) 30%, transparent);\r
  background: color-mix(in srgb, var(--ari-k-data) 7%, transparent);\r
}\r
\r
.ari-pill[data-tone='error'] {\r
  color: var(--ari-k-entry);\r
  border-color: color-mix(in srgb, var(--ari-k-entry) 30%, transparent);\r
  background: color-mix(in srgb, var(--ari-k-entry) 7%, transparent);\r
}\r
\r
.ari-dot {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: currentColor;\r
  flex: 0 0 auto;\r
}\r
\r
.ari-dot[data-pulse='1'] {\r
  animation: ari-pulse 1.1s ease-in-out infinite;\r
}\r
\r
@keyframes ari-pulse {\r
  0%, 100% { opacity: 0.35; transform: scale(0.85); }\r
  50% { opacity: 1; transform: scale(1); }\r
}\r
\r
/* ------------------------------ \u89C6\u56FE\u6807\u7B7E ------------------------------ */\r
\r
.ari-tabs {\r
  display: flex;\r
  align-items: center;\r
  gap: 2px;\r
  flex: 0 0 auto;\r
  padding: 6px 14px 0;\r
  border-bottom: 0.5px solid var(--ari-border);\r
  overflow-x: auto;\r
  scrollbar-width: none;\r
}\r
\r
.ari-tabs::-webkit-scrollbar {\r
  display: none;\r
}\r
\r
.ari-tab {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  height: 34px;\r
  padding: 0 11px;\r
  border: none;\r
  border-radius: 8px 8px 0 0;\r
  background: transparent;\r
  color: var(--ari-text-3);\r
  font: inherit;\r
  font-size: 13px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.ari-tab:hover {\r
  color: var(--ari-text);\r
  background: var(--ari-hover);\r
}\r
\r
.ari-tab[data-active='1'] {\r
  color: var(--ari-text);\r
  font-weight: 600;\r
}\r
\r
.ari-tab[data-active='1']::after {\r
  content: '';\r
  position: absolute;\r
  left: 8px;\r
  right: 8px;\r
  bottom: -0.5px;\r
  height: 2px;\r
  border-radius: 2px;\r
  background: var(--ari-accent);\r
}\r
\r
.ari-tab-badge {\r
  min-width: 18px;\r
  height: 16px;\r
  padding: 0 5px;\r
  border-radius: 8px;\r
  background: var(--ari-layer-2);\r
  color: var(--ari-text-3);\r
  font-size: 10.5px;\r
  font-weight: 500;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.ari-tab[data-active='1'] .ari-tab-badge {\r
  color: var(--ari-accent);\r
  background: color-mix(in srgb, var(--ari-accent) 10%, transparent);\r
}\r
\r
/* ------------------------------- \u4E3B\u4F53 ------------------------------- */\r
\r
.ari-body {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  display: flex;\r
}\r
\r
.ari-main {\r
  flex: 1 1 auto;\r
  min-width: 0;\r
  min-height: 0;\r
  display: flex;\r
  flex-direction: column;\r
}\r
\r
.ari-scroll {\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 16px 18px 28px;\r
}\r
\r
.ari-scroll::-webkit-scrollbar {\r
  width: 10px;\r
  height: 10px;\r
}\r
\r
.ari-scroll::-webkit-scrollbar-thumb {\r
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));\r
  border-radius: 999px;\r
  border: 3px solid transparent;\r
  background-clip: padding-box;\r
}\r
\r
.ari-scroll::-webkit-scrollbar-track {\r
  background: transparent;\r
}\r
\r
/* ------------------------------- \u5361\u7247 ------------------------------- */\r
\r
.ari-cards {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 12px;\r
  align-items: start;\r
}\r
\r
.ari-card {\r
  grid-column: span 12;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  padding: 14px 16px;\r
  border: 0.5px solid var(--ari-border);\r
  border-radius: 12px;\r
  background: var(--ari-card);\r
  min-width: 0;\r
}\r
\r
.ari-card[data-span='6'] { grid-column: span 6; }\r
.ari-card[data-span='4'] { grid-column: span 4; }\r
.ari-card[data-span='8'] { grid-column: span 8; }\r
.ari-card[data-span='12'] { grid-column: span 12; }\r
.ari-card[data-flat='1'] { background: transparent; }\r
\r
@media (max-width: 980px) {\r
  .ari-card[data-span='6'],\r
  .ari-card[data-span='4'],\r
  .ari-card[data-span='8'] { grid-column: span 12; }\r
}\r
\r
.ari-card-head {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
\r
.ari-card-title {\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.01em;\r
}\r
\r
.ari-card-sub {\r
  font-size: 11.5px;\r
  color: var(--ari-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.ari-card-actions {\r
  margin-left: auto;\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
\r
/* \u6307\u6807 */\r
.ari-metrics {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(78px, 1fr));\r
  gap: 10px 8px;\r
}\r
\r
.ari-metric {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
\r
.ari-metric-num {\r
  font-size: 20px;\r
  line-height: 1.1;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.01em;\r
}\r
\r
.ari-metric-label {\r
  font-size: 11px;\r
  color: var(--ari-text-3);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.ari-metrics[data-compact='1'] .ari-metric-num {\r
  font-size: 15px;\r
}\r
\r
/* \u5806\u6808 chips */\r
.ari-chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.ari-chip {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  height: 22px;\r
  padding: 0 8px;\r
  border-radius: 6px;\r
  border: 0.5px solid var(--ari-border);\r
  background: color-mix(in srgb, var(--ari-text) 3%, transparent);\r
  color: var(--ari-text-2);\r
  font-size: 11.5px;\r
  white-space: nowrap;\r
}\r
\r
.ari-chip[data-tone='accent'] {\r
  color: var(--ari-accent);\r
  border-color: color-mix(in srgb, var(--ari-accent) 26%, transparent);\r
  background: color-mix(in srgb, var(--ari-accent) 7%, transparent);\r
}\r
\r
.ari-chip[data-tone='ai'] {\r
  color: #fff;\r
  background: var(--ari-accent);\r
  border-color: transparent;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
}\r
\r
.ari-chip[data-clickable='1'] {\r
  cursor: pointer;\r
}\r
\r
.ari-chip[data-clickable='1']:hover {\r
  background: var(--ari-hover);\r
}\r
\r
/* \u5217\u8868 */\r
.ari-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 1px;\r
  margin: 0 -6px;\r
}\r
\r
.ari-list-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  padding: 6px 6px;\r
  border-radius: 7px;\r
  cursor: pointer;\r
  min-width: 0;\r
}\r
\r
.ari-list-row:hover {\r
  background: var(--ari-hover);\r
}\r
\r
.ari-list-main {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 1px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.ari-list-title {\r
  font-size: 12.5px;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.ari-list-sub {\r
  font-size: 11px;\r
  color: var(--ari-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.ari-mono {\r
  font-family: var(--dsh-font-family-mono, ui-monospace, SFMono-Regular, monospace);\r
  font-size: 11.5px;\r
}\r
\r
.ari-num {\r
  margin-left: auto;\r
  font-size: 11.5px;\r
  color: var(--ari-text-3);\r
  font-variant-numeric: tabular-nums;\r
  flex: 0 0 auto;\r
}\r
\r
/* ------------------------------- \u56FE ------------------------------- */\r
\r
.ari-graph {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  display: flex;\r
  flex-direction: column;\r
  background:\r
    radial-gradient(circle at 20% 0%, color-mix(in srgb, var(--ari-accent) 4%, transparent), transparent 55%),\r
    var(--ari-bg);\r
}\r
\r
.ari-graph-toolbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  flex: 0 0 auto;\r
  padding: 9px 14px;\r
  border-bottom: 0.5px solid var(--ari-border);\r
  min-height: 44px;\r
}\r
\r
.ari-graph-sub {\r
  font-size: 11.5px;\r
  color: var(--ari-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.ari-canvas {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
}\r
\r
.ari-canvas .react-flow__attribution {\r
  display: none;\r
}\r
\r
/* \u5E76\u6392\u6A21\u5F0F\uFF1A\u5DE6 2D / \u53F3 3D\uFF0C\u5404\u5360\u4E00\u534A\uFF0C\u4E2D\u95F4\u4E00\u6761\u5206\u9694\u7EBF */\r
.ari-canvas[data-split='1'] {\r
  display: grid;\r
  grid-template-columns: 1fr 1px 1fr;\r
}\r
\r
.ari-canvas[data-split='1'] > .react-flow {\r
  min-width: 0;\r
}\r
\r
.ari-split-divider {\r
  background: var(--ari-border);\r
}\r
\r
/* 3D \u6A21\u5F0F\uFF1A\u8282\u70B9\u505A\u51FA\u539A\u5EA6\u4E0E\u6295\u5F71\uFF0C\u8FDE\u7EBF\u4E5F\u5E26\u4E00\u70B9\u9634\u5F71 */\r
.ari-flow-3d .ari-node {\r
  box-shadow:\r
    0 1px 2px rgba(0, 0, 0, 0.35),\r
    0 7px 16px rgba(0, 0, 0, 0.3),\r
    inset 0 1px 0 rgba(255, 255, 255, 0.05);\r
}\r
\r
.ari-flow-3d .react-flow__edge path {\r
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));\r
}\r
\r
.ari-legend {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
  font-size: 11px;\r
  color: var(--ari-text-3);\r
}\r
\r
.ari-legend-item {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
}\r
\r
.ari-legend-swatch {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 2px;\r
  background: currentColor;\r
}\r
\r
/* \u8282\u70B9 */\r
.ari-node {\r
  position: relative;\r
  display: flex;\r
  align-items: stretch;\r
  width: 208px;\r
  min-height: 50px;\r
  border-radius: 10px;\r
  border: 0.5px solid var(--ari-border-strong);\r
  /* \u5BBF\u4E3B\u7684 layer-1 \u5728\u6DF1\u8272\u4E3B\u9898\u4E0B\u662F\u5E26 alpha \u7684\u53E0\u8272\uFF0C\u76F4\u63A5\u7528\u4F1A\u8BA9\u8FDE\u7EBF\u4ECE\u8282\u70B9\u91CC\u900F\u51FA\u6765\u3002\r
     \u5148\u94FA\u4E0D\u900F\u660E\u5E95\u8272\uFF0C\u518D\u628A layer \u53E0\u4E0A\u53BB\uFF1A\u89C2\u611F\u4E0D\u53D8\uFF0C\u4F46\u76D2\u5B50\u771F\u7684\u4E0D\u900F\u660E\u3002 */\r
  background-color: var(--ari-bg, var(--dsw-alias-bg-base, #fff));\r
  background-image: linear-gradient(\r
    var(--ari-layer, var(--dsw-alias-bg-layer-1, transparent)),\r
    var(--ari-layer, var(--dsw-alias-bg-layer-1, transparent))\r
  );\r
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);\r
  overflow: hidden;\r
  cursor: pointer;\r
  transition: border-color 0.12s ease, box-shadow 0.12s ease, transform 0.12s ease;\r
}\r
\r
.ari-node:hover {\r
  border-color: var(--ari-selected);\r
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.09);\r
}\r
\r
.ari-node[data-selected='1'] {\r
  border-color: var(--ari-accent);\r
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--ari-accent) 22%, transparent);\r
}\r
\r
.ari-node[data-dim='1'] {\r
  opacity: 0.22;\r
  transition: opacity 0.16s ease;\r
}\r
\r
/* \u7126\u70B9\u5185\u7684\u8282\u70B9\uFF1A\u7A0D\u5FAE\u63D0\u4EAE\uFF0C\u548C\u6E10\u9690\u7684\u5176\u4F59\u90E8\u5206\u62C9\u5F00\u5C42\u6B21 */\r
.ari-node[data-focus='1'] {\r
  transition: opacity 0.16s ease;\r
}\r
\r
/* \u6B63\u4EA4\u5E03\u7EBF\u8FB9\uFF1A\u62D0\u89D2\u81EA\u7136\u8FC7\u6E21\uFF0C\u9690\u85CF React Flow \u9ED8\u8BA4\u7684\u4EA4\u4E92\u70ED\u533A\u8FB9\u6846 */\r
.react-flow__edge.ariOrtho path {\r
  transition: opacity 0.16s ease, stroke-width 0.16s ease;\r
}\r
\r
.ari-edge-label {\r
  position: absolute;\r
  padding: 1px 5px;\r
  border-radius: 4px;\r
  background: var(--ari-bg);\r
  color: var(--ari-text-3);\r
  font-size: 10.5px;\r
  pointer-events: none;\r
}\r
\r
/* \u56DB\u5411\u8FDE\u63A5\u70B9\u53EA\u7528\u6765\u7ED9\u8FB9\u5B9A\u951A\u70B9\uFF1A\u4E0D\u53EF\u89C1\u3001\u4E0D\u53EF\u70B9\uFF0C\u4F46\u5FC5\u987B\u4FDD\u7559\u5C3A\u5BF8\uFF08\u5426\u5219\u8FB9\u7AEF\u70B9\u7B97\u4E0D\u51FA\u6765\uFF09 */\r
.ari-handle {\r
  opacity: 0 !important;\r
  pointer-events: none !important;\r
}\r
\r
.ari-node-bar {\r
  width: 3px;\r
  flex: 0 0 auto;\r
  background: var(--ari-kind, var(--ari-text-3));\r
}\r
\r
.ari-node-body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  justify-content: center;\r
  padding: 7px 9px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.ari-node-top {\r
  display: flex;\r
  align-items: center;\r
  gap: 5px;\r
  min-width: 0;\r
}\r
\r
.ari-node-label {\r
  font-size: 12.5px;\r
  font-weight: 550;\r
  line-height: 1.25;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  min-width: 0;\r
}\r
\r
.ari-node-sub {\r
  font-size: 10.5px;\r
  color: var(--ari-text-3);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.ari-node-ai {\r
  flex: 0 0 auto;\r
  font-size: 9px;\r
  font-weight: 700;\r
  letter-spacing: 0.04em;\r
  color: #fff;\r
  background: var(--ari-accent);\r
  border-radius: 4px;\r
  padding: 1px 4px;\r
  line-height: 1.2;\r
}\r
\r
.ari-node[data-layer='1'] {\r
  width: 168px;\r
  min-height: 40px;\r
  background: transparent;\r
  border-style: dashed;\r
  box-shadow: none;\r
}\r
\r
.ari-node[data-layer='1'] .ari-node-label {\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  color: var(--ari-text-2);\r
  letter-spacing: 0.04em;\r
}\r
\r
.react-flow__edge-path {\r
  stroke: var(--ari-border-strong);\r
  stroke-width: 1.2;\r
}\r
\r
.react-flow__edge.ari-edge-ai .react-flow__edge-path {\r
  stroke: var(--ari-accent);\r
  stroke-dasharray: 5 4;\r
}\r
\r
.react-flow__edge.ari-edge-dim .react-flow__edge-path {\r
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
  background: var(--ari-layer);\r
  border-bottom: 0.5px solid var(--ari-border);\r
  fill: var(--ari-text-2);\r
}\r
\r
.react-flow__controls-button:hover {\r
  background: var(--ari-hover);\r
}\r
\r
.react-flow__minimap {\r
  border-radius: 8px;\r
  overflow: hidden;\r
  border: 0.5px solid var(--ari-border);\r
  background: var(--ari-layer);\r
}\r
\r
/* ------------------------------- \u8BE6\u60C5\u62BD\u5C49 ------------------------------- */\r
\r
.ari-detail {\r
  flex: 0 0 372px;\r
  width: 372px;\r
  min-width: 0;\r
  display: flex;\r
  flex-direction: column;\r
  border-left: 0.5px solid var(--ari-border);\r
  background: var(--ari-layer);\r
  min-height: 0;\r
}\r
\r
@media (max-width: 1100px) {\r
  .ari-detail {\r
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
.ari-detail-head {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  padding: 12px 12px 10px 14px;\r
  border-bottom: 0.5px solid var(--ari-border);\r
}\r
\r
.ari-detail-title {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 3px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.ari-detail-name {\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
  word-break: break-word;\r
}\r
\r
.ari-detail-body {\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 12px 14px 20px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
}\r
\r
.ari-section-title {\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ari-text-3);\r
  margin-bottom: 6px;\r
}\r
\r
.ari-kv {\r
  display: grid;\r
  grid-template-columns: auto 1fr;\r
  gap: 4px 10px;\r
  font-size: 12px;\r
}\r
\r
.ari-kv dt {\r
  color: var(--ari-text-3);\r
  white-space: nowrap;\r
}\r
\r
.ari-kv dd {\r
  margin: 0;\r
  min-width: 0;\r
  word-break: break-all;\r
}\r
\r
.ari-snippet {\r
  margin: 0;\r
  padding: 10px 11px;\r
  border-radius: 9px;\r
  border: 0.5px solid var(--ari-border);\r
  background: var(--dsw-alias-markdown-code-block, var(--ari-layer-2));\r
  color: var(--ari-text-2);\r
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
.ari-md {\r
  font-size: 12.5px;\r
  line-height: 1.72;\r
  color: var(--ari-text);\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.ari-md p {\r
  margin: 0;\r
  white-space: pre-wrap;\r
}\r
\r
.ari-md h3,\r
.ari-md h4,\r
.ari-md h5,\r
.ari-md h6 {\r
  margin: 2px 0 0;\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1.5;\r
}\r
\r
.ari-md ul,\r
.ari-md ol {\r
  margin: 0;\r
  padding-left: 18px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
\r
.ari-md li {\r
  white-space: pre-wrap;\r
}\r
\r
.ari-md strong {\r
  font-weight: 600;\r
  color: var(--ari-text);\r
}\r
\r
.ari-md em {\r
  font-style: normal;\r
  color: var(--ari-text-2);\r
}\r
\r
.ari-md code {\r
  font-family: var(--dsh-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  font-size: 0.92em;\r
  padding: 1px 4px;\r
  border-radius: 4px;\r
  background: var(--ari-layer-2);\r
  border: 0.5px solid var(--ari-border);\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
.ari-md pre.ari-md-code {\r
  margin: 0;\r
  padding: 8px 10px;\r
  border-radius: 6px;\r
  background: var(--ari-layer-2);\r
  border: 0.5px solid var(--ari-border);\r
  overflow: auto;\r
  max-height: 260px;\r
}\r
\r
.ari-md pre.ari-md-code code {\r
  padding: 0;\r
  background: none;\r
  border: 0;\r
  font-size: 11.5px;\r
  line-height: 1.6;\r
}\r
\r
.ari-md blockquote {\r
  margin: 0;\r
  padding: 2px 0 2px 10px;\r
  border-left: 2px solid var(--ari-accent);\r
  color: var(--ari-text-2);\r
}\r
\r
.ari-md hr {\r
  width: 100%;\r
  margin: 2px 0;\r
  border: 0;\r
  border-top: 0.5px solid var(--ari-border);\r
}\r
\r
.ari-md a {\r
  color: var(--ari-accent);\r
  text-decoration: none;\r
}\r
\r
.ari-md a:hover {\r
  text-decoration: underline;\r
}\r
\r
.ari-md-compact {\r
  font-size: 12px;\r
  gap: 6px;\r
}\r
\r
.ari-note-empty {\r
  font-size: 12px;\r
  color: var(--ari-text-3);\r
  padding: 8px 0;\r
}\r
\r
/* \u56FE\u4E0B\u65B9\u7684 AI \u89E3\u8BFB\u9762\u677F */\r
.ari-ai-panel {\r
  border-top: 0.5px solid var(--ari-border);\r
  padding: 12px 16px;\r
  max-height: 240px;\r
  overflow: auto;\r
  background: var(--ari-layer);\r
}\r
\r
.ari-inline .ari-ai-panel {\r
  max-height: 150px;\r
}\r
\r
/* \u7B49\u5F85\u6A21\u578B\u65F6\u7684\u5360\u4F4D\uFF1A\u6709\u8F6C\u5708\u3001\u6709\u6587\u5B57\uFF0C\u4E0D\u4F1A\u8BA9\u4EBA\u4EE5\u4E3A\u201C\u70B9\u4E86\u6CA1\u53CD\u5E94\u201D */\r
.ari-note-pending {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 10px 0;\r
  font-size: 12px;\r
  color: var(--ari-text-3);\r
}\r
\r
.ari-spinner {\r
  width: 11px;\r
  height: 11px;\r
  flex: 0 0 auto;\r
  border-radius: 50%;\r
  border: 1.5px solid var(--ari-border-strong);\r
  border-top-color: var(--ari-accent);\r
  animation: ari-spin 0.7s linear infinite;\r
}\r
\r
/* \u6A21\u578B\u81EA\u68C0\u7ED3\u679C */\r
.ari-probe {\r
  margin-top: 8px;\r
  padding: 8px 10px;\r
  border-radius: 6px;\r
  font-size: 11.5px;\r
  line-height: 1.6;\r
  border: 0.5px solid var(--ari-border);\r
  background: var(--ari-layer-2);\r
  color: var(--ari-text-2);\r
}\r
\r
.ari-probe[data-ok='1'] {\r
  border-color: color-mix(in srgb, var(--ari-k-data) 45%, var(--ari-border));\r
}\r
\r
.ari-probe[data-ok='0'] {\r
  border-color: color-mix(in srgb, var(--ari-k-entry) 45%, var(--ari-border));\r
}\r
\r
.ari-probe-head {\r
  margin-top: 4px;\r
  color: var(--ari-text-3);\r
  font-family: var(--dsh-font-family-code, ui-monospace, monospace);\r
  font-size: 11px;\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
@keyframes ari-spin {\r
  to { transform: rotate(360deg); }\r
}\r
\r
.ari-note-text {\r
  font-size: 12.5px;\r
  line-height: 1.65;\r
  color: var(--ari-text-2);\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
/* ------------------------------- \u63A7\u4EF6 ------------------------------- */\r
\r
.ari-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  height: 28px;\r
  padding: 0 10px;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--ari-border-strong);\r
  background: var(--ari-layer);\r
  color: var(--ari-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
  transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;\r
}\r
\r
.ari-btn:hover {\r
  background: var(--ari-hover);\r
}\r
\r
.ari-btn:disabled {\r
  opacity: 0.45;\r
  cursor: default;\r
}\r
\r
.ari-btn[data-variant='primary'] {\r
  background: var(--ari-accent);\r
  border-color: transparent;\r
  color: #fff;\r
}\r
\r
.ari-btn[data-variant='primary']:hover {\r
  background: color-mix(in srgb, var(--ari-accent) 88%, #000);\r
}\r
\r
.ari-btn[data-variant='ghost'] {\r
  border-color: transparent;\r
  background: transparent;\r
  color: var(--ari-text-2);\r
}\r
\r
.ari-btn[data-variant='ghost']:hover {\r
  background: var(--ari-hover);\r
  color: var(--ari-text);\r
}\r
\r
.ari-icon-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 6px;\r
  border: none;\r
  background: transparent;\r
  color: var(--ari-text-3);\r
  cursor: pointer;\r
  flex: 0 0 auto;\r
}\r
\r
.ari-icon-btn:hover {\r
  background: var(--ari-hover);\r
  color: var(--ari-text);\r
}\r
\r
.ari-seg {\r
  display: inline-flex;\r
  padding: 2px;\r
  gap: 2px;\r
  border-radius: 8px;\r
  background: color-mix(in srgb, var(--ari-text) 5%, transparent);\r
}\r
\r
.ari-seg-btn {\r
  height: 24px;\r
  padding: 0 9px;\r
  border: none;\r
  border-radius: 6px;\r
  background: transparent;\r
  color: var(--ari-text-2);\r
  font: inherit;\r
  font-size: 12px;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.ari-seg-btn[data-on='1'] {\r
  background: var(--ari-layer);\r
  color: var(--ari-text);\r
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\r
}\r
\r
.ari-switch {\r
  position: relative;\r
  width: 34px;\r
  height: 20px;\r
  border-radius: 999px;\r
  border: none;\r
  background: color-mix(in srgb, var(--ari-text) 16%, transparent);\r
  cursor: pointer;\r
  flex: 0 0 auto;\r
  transition: background 0.15s ease;\r
  padding: 0;\r
}\r
\r
.ari-switch[data-on='1'] {\r
  background: var(--ari-accent);\r
}\r
\r
.ari-switch::after {\r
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
.ari-switch[data-on='1']::after {\r
  transform: translateX(14px);\r
}\r
\r
.ari-input,\r
.ari-textarea,\r
.ari-select {\r
  width: 100%;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--ari-border-strong);\r
  background: var(--ari-layer);\r
  color: var(--ari-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  padding: 5px 8px;\r
  outline: none;\r
}\r
\r
.ari-input:focus,\r
.ari-textarea:focus,\r
.ari-select:focus {\r
  border-color: var(--ari-accent);\r
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ari-accent) 14%, transparent);\r
}\r
\r
.ari-textarea {\r
  min-height: 62px;\r
  resize: vertical;\r
  line-height: 1.55;\r
}\r
\r
.ari-select {\r
  height: 28px;\r
  padding: 0 8px;\r
}\r
\r
.ari-search {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  height: 28px;\r
  padding: 0 8px;\r
  border-radius: 7px;\r
  border: 0.5px solid var(--ari-border);\r
  background: var(--ari-layer);\r
  color: var(--ari-text-3);\r
  min-width: 150px;\r
  max-width: 240px;\r
}\r
\r
.ari-search input {\r
  border: none;\r
  outline: none;\r
  background: transparent;\r
  color: var(--ari-text);\r
  font: inherit;\r
  font-size: 12.5px;\r
  width: 100%;\r
  min-width: 0;\r
}\r
\r
/* ------------------------------- \u8BBE\u7F6E ------------------------------- */\r
\r
.ari-settings {\r
  --ari-bg: var(--dsw-alias-bg-base, #fff);\r
  --ari-layer: var(--dsw-alias-bg-layer-1, #fff);\r
  --ari-layer-2: var(--dsw-alias-bg-layer-2, #f7f7f8);\r
  --ari-border: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.08));\r
  --ari-border-strong: var(--dsw-alias-border-l3, rgba(0, 0, 0, 0.14));\r
  --ari-text: var(--dsw-alias-label-primary, #17181a);\r
  --ari-text-2: var(--dsw-alias-label-secondary, #5b5e66);\r
  --ari-text-3: var(--dsw-alias-label-tertiary, #8b8f98);\r
  --ari-accent: #d6318f;\r
  --ari-hover: var(--dsw-alias-interactive-bg-hover, rgba(0, 0, 0, 0.04));\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 22px;\r
  max-width: 720px;\r
  padding: 4px 2px 32px;\r
  color: var(--ari-text);\r
  font-size: var(--dsh-content-font-size, 14px);\r
}\r
\r
.ari-group {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
}\r
\r
.ari-group-title {\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
  color: var(--ari-text-2);\r
  padding-bottom: 4px;\r
}\r
\r
.ari-group-hint {\r
  font-size: 11.5px;\r
  color: var(--ari-text-3);\r
  padding-bottom: 6px;\r
  line-height: 1.5;\r
}\r
\r
.ari-row {\r
  display: flex;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 11px 2px;\r
  border-bottom: 0.5px solid var(--ari-border);\r
  min-height: 46px;\r
}\r
\r
.ari-row:last-child {\r
  border-bottom: none;\r
}\r
\r
.ari-row[data-stack='1'] {\r
  align-items: flex-start;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.ari-row-text {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.ari-row-label {\r
  font-size: 13px;\r
  color: var(--ari-text);\r
}\r
\r
.ari-row-hint {\r
  font-size: 11.5px;\r
  color: var(--ari-text-3);\r
  line-height: 1.5;\r
}\r
\r
.ari-row-ctl {\r
  flex: 0 0 auto;\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
\r
.ari-row-ctl[data-wide='1'] {\r
  flex: 1 1 auto;\r
  width: 100%;\r
}\r
\r
/* ------------------------------- \u63D0\u793A / \u7A7A\u6001 ------------------------------- */\r
\r
.ari-empty {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  padding: 56px 20px;\r
  text-align: center;\r
  color: var(--ari-text-3);\r
  flex: 1 1 auto;\r
}\r
\r
.ari-empty-title {\r
  font-size: 14px;\r
  font-weight: 600;\r
  color: var(--ari-text);\r
}\r
\r
.ari-empty-hint {\r
  font-size: 12.5px;\r
  max-width: 420px;\r
  line-height: 1.6;\r
}\r
\r
.ari-toast {\r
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
  animation: ari-toast-in 0.16s ease;\r
}\r
\r
@keyframes ari-toast-in {\r
  from { opacity: 0; transform: translate(-50%, 6px); }\r
  to { opacity: 1; transform: translate(-50%, 0); }\r
}\r
\r
.ari-error {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  margin: 10px 18px 0;\r
  padding: 8px 11px;\r
  border-radius: 8px;\r
  border: 0.5px solid color-mix(in srgb, var(--ari-k-entry) 30%, transparent);\r
  background: color-mix(in srgb, var(--ari-k-entry) 7%, transparent);\r
  color: var(--ari-k-entry);\r
  font-size: 12px;\r
  line-height: 1.5;\r
}\r
\r
.ari-progress {\r
  width: 120px;\r
  height: 3px;\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--ari-text) 8%, transparent);\r
  overflow: hidden;\r
}\r
\r
.ari-progress > i {\r
  display: block;\r
  height: 100%;\r
  background: var(--ari-accent);\r
  border-radius: 999px;\r
  transition: width 0.3s ease;\r
}\r
\r
/* ------------------------- \u53F3\u4FA7\u680F / \u4F1A\u8BDD\u89C6\u56FE ------------------------- */\r
\r
.ari-right {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 0;\r
  overflow: auto;\r
  padding: 12px 13px 20px;\r
  gap: 16px;\r
  color: var(--ari-text);\r
  font-size: 13px;\r
}\r
\r
.ari-right::-webkit-scrollbar {\r
  width: 10px;\r
}\r
\r
.ari-right::-webkit-scrollbar-thumb {\r
  background: var(--dsw-alias-scrollbar-bg-l1, rgba(0, 0, 0, 0.16));\r
  border-radius: 999px;\r
  border: 3px solid transparent;\r
  background-clip: padding-box;\r
}\r
\r
.ari-right-head {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.ari-right-section {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 7px;\r
}\r
\r
.ari-right-title {\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ari-text-3);\r
}\r
\r
.ari-inline {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  min-height: 0;\r
  color: var(--ari-text);\r
  background: var(--ari-bg);\r
}\r
\r
.ari-inline .ari-tabs {\r
  padding-left: 8px;\r
}\r
\r
.ari-inline-note {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 8px 14px;\r
  border-bottom: 0.5px solid var(--ari-border);\r
  color: var(--ari-text-3);\r
  font-size: 11.5px;\r
}\r
\r
.ari-link {\r
  color: var(--ari-link);\r
  cursor: pointer;\r
  text-decoration: none;\r
}\r
\r
.ari-link:hover {\r
  text-decoration: underline;\r
}\r
\r
.ari-scroll-thin {\r
  scrollbar-width: thin;\r
}\r
\r
/* \u6DF1\u8272\u4E3B\u9898\u4E0B\u628A\u5F3A\u8C03\u8272\u63D0\u4EAE\u4E00\u6863\uFF0C\u907F\u514D\u5728\u6DF1\u5E95\u4E0A\u53D1\u95F7 */\r
body[data-ds-dark-theme] .ari-root,\r
body[data-ds-dark-theme] .ari-settings {\r
  --ari-accent: #ef5aa6;\r
}\r
\r
`;var Xh={snapshot:null,activeView:"overview",graphs:{},node:null,nodeLoading:!1,busy:!1,error:null,toast:null,connected:!1,focusNonce:0,aiText:{}};async function ve(e,t={}){let n=null;for(let r=0;r<2;r++)try{let o=await fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:e,...t})}),i=null;try{i=await o.json()}catch{i=null}if(i&&i.ok)return i.data;let a=i?.error||`HTTP ${o.status}`,s=new Error(`${e}: ${a}`);if(o.status===405||o.status===404||o.status>=500){n=s,await new Promise(l=>setTimeout(l,350));continue}throw s}catch(o){if(n=new Error(`${e}: ${String(o?.message??o)}`),r===0){await new Promise(i=>setTimeout(i,350));continue}throw o}throw n instanceof Error?n:new Error(String(n??"rpc failed"))}var pn=class{state=Xh;listeners=new Set;source=null;booted=!1;toastTimer=0;getSnapshot=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});update(t){this.state={...this.state,...t};for(let n of[...this.listeners])try{n()}catch{}}toast(t){this.update({toast:t}),this.toastTimer&&clearTimeout(this.toastTimer),t&&(this.toastTimer=setTimeout(()=>this.update({toast:null}),2600))}async boot(){if(!this.booted){this.booted=!0;try{let t=await ve("hello");this.applySnapshot(t),this.connect();let n=t.active?.root||t.suggestedRoot||t.settings?.lastProject;!t.active&&n?await this.activate(n):t.active&&this.loadView(this.viewFor(t)).catch(()=>{})}catch(t){this.booted=!1,this.update({error:String(t?.message??t)})}}}connect(){if(!this.source)try{let t=new EventSource("/ariadne/events");this.source=t,t.addEventListener("open",()=>this.update({connected:!0})),t.addEventListener("error",()=>this.update({connected:!1})),t.addEventListener("hello",n=>{try{this.applySnapshot(JSON.parse(n.data)),this.update({connected:!0})}catch{}}),t.addEventListener("state",n=>{try{this.applySnapshot(JSON.parse(n.data))}catch{}}),t.addEventListener("progress",n=>{try{let r=JSON.parse(n.data);if(this.state.snapshot){let o={...this.state.snapshot,status:r.status};if(this.signatureOf(o)===this.signatureOf(this.state.snapshot))return;this.update({snapshot:o})}}catch{}}),t.addEventListener("focus",n=>{try{let r=JSON.parse(n.data);this.onFocus(r)}catch{}})}catch{}}dispose(){try{this.source?.close()}catch{}this.source=null,this.listeners.clear()}viewFor(t){let n=this.state.activeView;return n&&t.views?.includes(n)?n:t.settings?.defaultView||"overview"}signatureOf(t){return t?JSON.stringify([t.revision,t.active?.root??null,t.overlay?.updatedAt??null,t.status?.phase??null,t.status?.done??null,t.status?.total??null,t.status?.message??null,t.settings?JSON.stringify(t.settings):null]):""}applySnapshot(t){if(this.signatureOf(this.state.snapshot)===this.signatureOf(t))return;let n=this.state.activeView&&t.views?.includes(this.state.activeView)?this.state.activeView:this.viewFor(t),r=this.state.snapshot?.active?.root===t.active?.root;this.update({snapshot:t,activeView:n,graphs:r?this.state.graphs:{}}),t.active&&!this.state.graphs[n]&&this.loadView(n).catch(()=>{})}onFocus(t){t.nonce!==this.state.focusNonce&&(this.update({focusNonce:t.nonce}),t.view&&this.setView(t.view),t.nodeId&&this.findNode(t.nodeId)&&this.selectNode(t.nodeId),t.open&&(this.pendingOpen=!0))}pendingOpen=!1;viewRequests=new Map;findNode(t){for(let n of Object.values(this.state.graphs)){let r=n.nodes.find(o=>o.id===t);if(r)return r}return null}async reload(){this.booted=!1;try{this.source?.close()}catch{}this.source=null,this.update({error:null}),await this.boot();let t=this.state.activeView;this.update({graphs:{}}),await this.loadView(t)}clearError(){this.update({error:null})}async activate(t){try{let n=await ve("activate",{root:t});this.applySnapshot(n),n.active&&await this.loadView(this.viewFor(n))}catch(n){this.update({error:String(n?.message??n)})}}async loadView(t){let n=this.state.snapshot;if(!n?.active)return;let r=this.state.graphs[t];if(r&&r.revision===n.revision)return;let o=`${t}@${n.revision}`,i=this.viewRequests.get(o);if(i)return i;this.update({busy:!0});let a=(async()=>{try{let s=await ve("view",{view:t});this.update({graphs:{...this.state.graphs,[t]:s},busy:!1})}catch(s){this.update({busy:!1,error:String(s?.message??s)})}finally{this.viewRequests.delete(o)}})();return this.viewRequests.set(o,a),a}setView(t){this.state.activeView===t&&this.state.graphs[t]||(this.update({activeView:t}),this.loadView(t).catch(()=>{}))}async scan(){this.update({busy:!0,error:null});try{await ve("scan",{force:!0}),this.toast("\u5DF2\u5F00\u59CB\u5206\u6790")}catch(t){this.update({error:String(t?.message??t)})}finally{this.update({busy:!1})}}async selectNode(t){if(!t){this.update({node:null});return}this.update({nodeLoading:!0});try{let n=await ve("node",{id:t});this.update({node:n,nodeLoading:!1})}catch(n){this.update({nodeLoading:!1,error:String(n?.message??n)})}}async saveSettings(t){try{let n=await ve("settings",{patch:t});return this.state.snapshot&&this.update({snapshot:{...this.state.snapshot,settings:n}}),t.defaultView&&this.state.snapshot&&this.update({activeView:String(t.defaultView)}),n}catch(n){return this.update({error:String(n?.message??n)}),null}}async probeModel(t,n){return ve("llm-probe",{...t?{provider:t}:{},...n?{model:n}:{}})}async interpret(t){this.update({busy:!0,error:null});try{let n=!t.nodeId,r=await ve("interpret",{...t,save:n}),o=String(r?.text??"").trim();if(!o)throw new Error("\u6A21\u578B\u8FD4\u56DE\u4E86\u7A7A\u5185\u5BB9\uFF0C\u5DF2\u4FDD\u7559\u539F\u6709\u89E3\u8BFB");let i=t.nodeId?`node:${t.nodeId}`:`view:${t.view}`;return this.update({aiText:{...this.state.aiText,[i]:o},busy:!1}),o}catch(n){return this.update({busy:!1,error:String(n?.message??n)}),null}}async saveNote(t,n){try{let r=await ve("note",{id:t,text:n});this.update({node:r}),this.toast("\u6CE8\u89E3\u5DF2\u4FDD\u5B58"),this.loadView(this.state.activeView).catch(()=>{})}catch(r){this.update({error:String(r?.message??r)})}}async models(){return ve("models")}},Qk=new pn;var H=Ee(require("react"),1);var Ne=Ee(require("react"),1);function Le({size:e=18,active:t=!1}){return Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.2a8.8 8.8 0 1 1-8.6 10.6",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round"}),Ne.createElement("path",{d:"M12 7.1a4.9 4.9 0 1 1-4.75 6.1",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round",opacity:.72}),Ne.createElement("circle",{cx:"12",cy:"12",r:"1.55",fill:"currentColor"}))}var $e=(e,t=16,n)=>Ne.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"},...n},Ne.createElement("path",{d:e,stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})),rt=({size:e=15})=>$e("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",e),_a=({size:e=15})=>$e("M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",e),ro=({size:e=15})=>$e("M6 6l12 12M18 6L6 18",e),Ea=({size:e=14})=>$e("M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3",e),Na=({size:e=14})=>$e("M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1",e),Sa=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("circle",{cx:"11",cy:"11",r:"6.4",stroke:"currentColor",strokeWidth:1.7}),Ne.createElement("path",{d:"M16 16l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round"})),Nt=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round"}),Ne.createElement("path",{d:"M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z",fill:"currentColor",opacity:.55}));var Zh=({size:e=14})=>$e("M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2",e),Kh=({size:e=14})=>$e("M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1",e),Uh=({size:e=14})=>$e("M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3",e),Qh=({size:e=14})=>$e("M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6",e);var Jh=({size:e=14})=>$e("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",e),gn=({size:e=14})=>$e("M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",e),jt={overview:Jh,interaction:Kh,logic:Zh,flow:Uh,data:Qh},ft={route:"var(--ari-k-route)",entry:"var(--ari-k-entry)",component:"var(--ari-k-component)",function:"var(--ari-k-function)",handler:"var(--ari-k-function)",event:"var(--ari-k-function)",module:"var(--ari-k-function)",hook:"var(--ari-k-function)",service:"var(--ari-k-function)",state:"var(--ari-k-function)",util:"var(--ari-k-function)",type:"var(--ari-k-env)",test:"var(--ari-k-env)",data:"var(--ari-k-data)",api:"var(--ari-k-data)",endpoint:"var(--ari-k-data)",db:"var(--ari-k-db)",env:"var(--ari-k-env)",storage:"var(--ari-k-env)",layer:"var(--ari-k-env)",placeholder:"var(--ari-k-env)",note:"var(--ari-k-ai)"};var se=Ee(require("react"),1);function de(e){let{children:t,onClick:n,variant:r="default",disabled:o,title:i,icon:a}=e;return se.createElement("button",{type:"button",className:"ari-btn","data-variant":r,onClick:n,disabled:o,title:i},a,t)}function He(e){return se.createElement("button",{type:"button",className:"ari-icon-btn",onClick:e.onClick,title:e.title,"aria-label":e.title},e.children)}function Se(e){let{children:t,tone:n,onClick:r,title:o}=e;return se.createElement("span",{className:"ari-chip","data-tone":n,"data-clickable":r?"1":void 0,onClick:r,title:o,role:r?"button":void 0,tabIndex:r?0:void 0,onKeyDown:r?i=>{(i.key==="Enter"||i.key===" ")&&r()}:void 0},t)}function St(e){return se.createElement("section",{className:"ari-card","data-span":e.span??12,"data-flat":e.flat?"1":void 0},(e.title||e.actions)&&se.createElement("header",{className:"ari-card-head"},e.title&&se.createElement("span",{className:"ari-card-title"},e.title),e.sub&&se.createElement("span",{className:"ari-card-sub"},e.sub),e.actions&&se.createElement("div",{className:"ari-card-actions"},e.actions)),e.children)}function ge(e){return se.createElement("div",{className:"ari-row","data-stack":e.stack?"1":void 0},se.createElement("div",{className:"ari-row-text"},se.createElement("div",{className:"ari-row-label"},e.label),e.hint&&se.createElement("div",{className:"ari-row-hint"},e.hint)),se.createElement("div",{className:"ari-row-ctl","data-wide":e.stack||e.wide?"1":void 0},e.children))}function qe(e){return se.createElement("div",{className:"ari-seg",role:"group"},e.options.map(t=>se.createElement("button",{key:t.id,type:"button",className:"ari-seg-btn","data-on":e.value===t.id?"1":"0",disabled:e.disabled,onClick:()=>e.onChange(t.id)},t.label)))}function mn(e){return se.createElement("button",{type:"button",className:"ari-switch","data-on":e.checked?"1":"0",disabled:e.disabled,title:e.title,role:"switch","aria-checked":e.checked,onClick:()=>e.onChange(!e.checked)})}function oo(e){let[t,n]=se.useState(e.value),[r,o]=se.useState(!1);se.useEffect(()=>{r||n(e.value)},[e.value,r]);let i=()=>{let a=t.trim();a!==e.value&&e.onCommit(a)};return se.createElement("input",{className:"ari-input",style:e.mono?{fontFamily:"var(--dsh-font-family-mono, ui-monospace, monospace)",fontSize:11.5}:void 0,value:t,placeholder:e.placeholder,disabled:e.disabled,onChange:a=>n(a.target.value),onFocus:()=>o(!0),onBlur:()=>{o(!1),i()},onKeyDown:a=>{a.key==="Enter"&&a.currentTarget.blur()}})}function io(e){let[t,n]=se.useState(String(e.value));return se.useEffect(()=>n(String(e.value)),[e.value]),se.createElement("input",{className:"ari-input",type:"number",style:{width:110},value:t,min:e.min,max:e.max,step:e.step??1,onChange:r=>n(r.target.value),onBlur:()=>{let r=Number(t);Number.isFinite(r)?e.onCommit(r):n(String(e.value))},onKeyDown:r=>{r.key==="Enter"&&r.currentTarget.blur()}})}function ao(e){return se.createElement("select",{className:"ari-select",style:e.width?{width:e.width}:{width:190},value:e.value,disabled:e.disabled,onChange:t=>e.onChange(t.target.value)},e.options.map(t=>se.createElement("option",{key:t.id,value:t.id},t.label)))}function Ce(e){return se.createElement("div",{className:"ari-empty"},se.createElement("div",{className:"ari-empty-title"},e.title),e.hint&&se.createElement("div",{className:"ari-empty-hint"},e.hint),e.action)}function Ca(e){let t=Math.max(0,Math.min(100,Math.round(e.value*100)));return se.createElement("div",{className:"ari-progress",role:"progressbar","aria-valuenow":t},se.createElement("i",{style:{width:`${t}%`}}))}function Ma(e){return e.text?se.createElement("div",{className:"ari-toast"},e.text):null}var j=Ee(require("react"),1);var ye=Ee(require("react"),1),ep=/^(#{1,6})\s+(.*)$/,so=/^[-*+]\s+(.*)$/,lo=/^(\d+)[.)]\s+(.*)$/,tp=/^>\s?(.*)$/,np=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,Ia=/^\s*```(\w*)\s*$/;function rp(e){let t=String(e??"").replace(/\r\n?/g,`
`).split(`
`),n=[],r=[],o=()=>{r.length&&(n.push({kind:"p",text:r.join(`
`)}),r=[])};for(let i=0;i<t.length;i++){let a=t[i],s=Ia.exec(a);if(s){o();let d=[];for(i++;i<t.length&&!Ia.test(t[i]);)d.push(t[i++]);n.push({kind:"code",text:d.join(`
`),lang:s[1]||""});continue}if(!a.trim()){o();continue}if(np.test(a)){o(),n.push({kind:"hr"});continue}let l=ep.exec(a);if(l){o(),n.push({kind:"h",level:l[1].length,text:l[2]});continue}let c=tp.exec(a);if(c){o(),n.push({kind:"quote",text:c[1]});continue}if(so.test(a)){o();let d=[],f=i;for(;f<t.length&&so.test(t[f]);)d.push(so.exec(t[f])[1]),f++;i=f-1,n.push({kind:"ul",items:d});continue}if(lo.test(a)){o();let d=[],f=i;for(;f<t.length&&lo.test(t[f]);)d.push(lo.exec(t[f])[2]),f++;i=f-1,n.push({kind:"ol",items:d});continue}r.push(a)}return o(),n}var Pa=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g;function yn(e,t){let n=[],r=0,o;for(Pa.lastIndex=0;(o=Pa.exec(e))!==null;){o.index>r&&n.push(e.slice(r,o.index));let i=o[0],a=`${t}:${o.index}`;if(i.startsWith("`"))n.push(ye.createElement("code",{key:a},i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(ye.createElement("strong",{key:a},i.slice(2,-2)));else if(i.startsWith("*")||i.startsWith("_"))n.push(ye.createElement("em",{key:a},i.slice(1,-1)));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(i);s?n.push(ye.createElement("a",{key:a,href:s[2],target:"_blank",rel:"noreferrer noopener"},s[1])):n.push(i)}r=o.index+i.length}return r<e.length&&n.push(e.slice(r)),n}function Ye(e){let t=String(e.text??""),n=ye.useMemo(()=>rp(t),[t]);return t.trim()?ye.createElement("div",{className:`ari-md${e.compact?" ari-md-compact":""}${e.className?` ${e.className}`:""}`},n.map((r,o)=>{let i=`b${o}`;if(r.kind==="h"){let a=`h${Math.min(6,Math.max(3,r.level+1))}`;return ye.createElement(a,{key:i},yn(r.text,i))}return r.kind==="hr"?ye.createElement("hr",{key:i}):r.kind==="code"?ye.createElement("pre",{key:i,className:"ari-md-code"},ye.createElement("code",null,r.text)):r.kind==="quote"?ye.createElement("blockquote",{key:i},yn(r.text,i)):r.kind==="ul"?ye.createElement("ul",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},yn(a,`${i}:${s}`)))):r.kind==="ol"?ye.createElement("ol",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},yn(a,`${i}:${s}`)))):ye.createElement("p",{key:i},yn(r.text,i))})):null}var O=Ee(require("react"),1);var oe=Ee(require("react"),1);var R=require("react/jsx-runtime"),z=require("react");function pe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,r;n<e.length;n++)(r=pe(e[n]))!==""&&(t+=(t&&" ")+r);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var op={value:()=>{}};function Ct(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Xn(n)}function Xn(e){this._=e}function ip(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",o=n.indexOf(".");if(o>=0&&(r=n.slice(o+1),n=n.slice(0,o)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Xn.prototype=Ct.prototype={constructor:Xn,on:function(e,t){var n=this._,r=ip(e+"",n),o,i=-1,a=r.length;if(arguments.length<2){for(;++i<a;)if((o=(e=r[i]).type)&&(o=ap(n[o],e.name)))return o;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<a;)if(o=(e=r[i]).type)n[o]=Aa(n[o],e.name,t);else if(t==null)for(o in n)n[o]=Aa(n[o],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Xn(e)},call:function(e,t){if((o=arguments.length-2)>0)for(var n=new Array(o),r=0,o,i;r<o;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(t,n)}};function ap(e,t){for(var n=0,r=e.length,o;n<r;++n)if((o=e[n]).name===t)return o.value}function Aa(e,t,n){for(var r=0,o=e.length;r<o;++r)if(e[r].name===t){e[r]=op,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var co="http://www.w3.org/1999/xhtml",Oa={svg:"http://www.w3.org/2000/svg",xhtml:co,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function xn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Oa.hasOwnProperty(t)?{space:Oa[t],local:e}:e}function sp(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===co&&t.documentElement.namespaceURI===co?t.createElement(e):t.createElementNS(n,e)}}function lp(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Ra(e){var t=xn(e);return(t.local?lp:sp)(t)}function cp(){}function Kn(e){return e==null?cp:function(){return this.querySelector(e)}}function dp(e){typeof e!="function"&&(e=Kn(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=new Array(a),l,c,d=0;d<a;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),s[d]=c);return new Me(r,this._parents)}function up(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function fp(){return[]}function fo(e){return e==null?fp:function(){return this.querySelectorAll(e)}}function hp(e){return function(){return up(e.apply(this,arguments))}}function pp(e){typeof e=="function"?e=hp(e):e=fo(e);for(var t=this._groups,n=t.length,r=[],o=[],i=0;i<n;++i)for(var a=t[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&(r.push(e.call(l,l.__data__,c,a)),o.push(l));return new Me(r,o)}function ho(e){return function(){return this.matches(e)}}function za(e){return function(t){return t.matches(e)}}var gp=Array.prototype.find;function mp(e){return function(){return gp.call(this.children,e)}}function yp(){return this.firstElementChild}function xp(e){return this.select(e==null?yp:mp(typeof e=="function"?e:za(e)))}var bp=Array.prototype.filter;function wp(){return Array.from(this.children)}function vp(e){return function(){return bp.call(this.children,e)}}function kp(e){return this.selectAll(e==null?wp:vp(typeof e=="function"?e:za(e)))}function _p(e){typeof e!="function"&&(e=ho(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new Me(r,this._parents)}function Da(e){return new Array(e.length)}function Ep(){return new Me(this._enter||this._groups.map(Da),this._parents)}function Zn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Zn.prototype={constructor:Zn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Np(e){return function(){return e}}function Sp(e,t,n,r,o,i){for(var a=0,s,l=t.length,c=i.length;a<c;++a)(s=t[a])?(s.__data__=i[a],r[a]=s):n[a]=new Zn(e,i[a]);for(;a<l;++a)(s=t[a])&&(o[a]=s)}function Cp(e,t,n,r,o,i,a){var s,l,c=new Map,d=t.length,f=i.length,u=new Array(d),h;for(s=0;s<d;++s)(l=t[s])&&(u[s]=h=a.call(l,l.__data__,s,t)+"",c.has(h)?o[s]=l:c.set(h,l));for(s=0;s<f;++s)h=a.call(e,i[s],s,i)+"",(l=c.get(h))?(r[s]=l,l.__data__=i[s],c.delete(h)):n[s]=new Zn(e,i[s]);for(s=0;s<d;++s)(l=t[s])&&c.get(u[s])===l&&(o[s]=l)}function Mp(e){return e.__data__}function Ip(e,t){if(!arguments.length)return Array.from(this,Mp);var n=t?Cp:Sp,r=this._parents,o=this._groups;typeof e!="function"&&(e=Np(e));for(var i=o.length,a=new Array(i),s=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],f=o[c],u=f.length,h=Pp(e.call(d,d&&d.__data__,c,r)),g=h.length,m=s[c]=new Array(g),x=a[c]=new Array(g),b=l[c]=new Array(u);n(d,f,m,x,b,h,t);for(var k=0,y=0,p,v;k<g;++k)if(p=m[k]){for(k>=y&&(y=k+1);!(v=x[y])&&++y<g;);p._next=v||null}}return a=new Me(a,r),a._enter=s,a._exit=l,a}function Pp(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Ap(){return new Me(this._exit||this._groups.map(Da),this._parents)}function Op(e,t,n){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(o=t(o),o&&(o=o.selection())),n==null?i.remove():n(i),r&&o?r.merge(o).order():o}function Rp(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,o=n.length,i=r.length,a=Math.min(o,i),s=new Array(o),l=0;l<a;++l)for(var c=n[l],d=r[l],f=c.length,u=s[l]=new Array(f),h,g=0;g<f;++g)(h=c[g]||d[g])&&(u[g]=h);for(;l<o;++l)s[l]=n[l];return new Me(s,this._parents)}function zp(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],o=r.length-1,i=r[o],a;--o>=0;)(a=r[o])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function Dp(e){e||(e=Tp);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,r=n.length,o=new Array(r),i=0;i<r;++i){for(var a=n[i],s=a.length,l=o[i]=new Array(s),c,d=0;d<s;++d)(c=a[d])&&(l[d]=c);l.sort(t)}return new Me(o,this._parents).order()}function Tp(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Lp(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function $p(){return Array.from(this)}function Hp(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length;o<i;++o){var a=r[o];if(a)return a}return null}function Vp(){let e=0;for(let t of this)++e;return e}function Bp(){return!this.node()}function Fp(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var o=t[n],i=0,a=o.length,s;i<a;++i)(s=o[i])&&e.call(s,s.__data__,i,o);return this}function jp(e){return function(){this.removeAttribute(e)}}function Wp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function qp(e,t){return function(){this.setAttribute(e,t)}}function Yp(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Gp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Xp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Zp(e,t){var n=xn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Wp:jp:typeof t=="function"?n.local?Xp:Gp:n.local?Yp:qp)(n,t))}function Ta(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Kp(e){return function(){this.style.removeProperty(e)}}function Up(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Qp(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Jp(e,t,n){return arguments.length>1?this.each((t==null?Kp:typeof t=="function"?Qp:Up)(e,t,n??"")):Mt(this.node(),e)}function Mt(e,t){return e.style.getPropertyValue(t)||Ta(e).getComputedStyle(e,null).getPropertyValue(t)}function eg(e){return function(){delete this[e]}}function tg(e,t){return function(){this[e]=t}}function ng(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function rg(e,t){return arguments.length>1?this.each((t==null?eg:typeof t=="function"?ng:tg)(e,t)):this.node()[e]}function La(e){return e.trim().split(/^|\s+/)}function po(e){return e.classList||new $a(e)}function $a(e){this._node=e,this._names=La(e.getAttribute("class")||"")}$a.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Ha(e,t){for(var n=po(e),r=-1,o=t.length;++r<o;)n.add(t[r])}function Va(e,t){for(var n=po(e),r=-1,o=t.length;++r<o;)n.remove(t[r])}function og(e){return function(){Ha(this,e)}}function ig(e){return function(){Va(this,e)}}function ag(e,t){return function(){(t.apply(this,arguments)?Ha:Va)(this,e)}}function sg(e,t){var n=La(e+"");if(arguments.length<2){for(var r=po(this.node()),o=-1,i=n.length;++o<i;)if(!r.contains(n[o]))return!1;return!0}return this.each((typeof t=="function"?ag:t?og:ig)(n,t))}function lg(){this.textContent=""}function cg(e){return function(){this.textContent=e}}function dg(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function ug(e){return arguments.length?this.each(e==null?lg:(typeof e=="function"?dg:cg)(e)):this.node().textContent}function fg(){this.innerHTML=""}function hg(e){return function(){this.innerHTML=e}}function pg(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function gg(e){return arguments.length?this.each(e==null?fg:(typeof e=="function"?pg:hg)(e)):this.node().innerHTML}function mg(){this.nextSibling&&this.parentNode.appendChild(this)}function yg(){return this.each(mg)}function xg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function bg(){return this.each(xg)}function wg(e){var t=typeof e=="function"?e:Ra(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function vg(){return null}function kg(e,t){var n=typeof e=="function"?e:Ra(e),r=t==null?vg:typeof t=="function"?t:Kn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function _g(){var e=this.parentNode;e&&e.removeChild(this)}function Eg(){return this.each(_g)}function Ng(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Sg(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Cg(e){return this.select(e?Sg:Ng)}function Mg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Ig(e){return function(t){e.call(this,t,this.__data__)}}function Pg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function Ag(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,o=t.length,i;n<o;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function Og(e,t,n){return function(){var r=this.__on,o,i=Ig(t);if(r){for(var a=0,s=r.length;a<s;++a)if((o=r[a]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=n),o.value=t;return}}this.addEventListener(e.type,i,n),o={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(o):this.__on=[o]}}function Rg(e,t,n){var r=Pg(e+""),o,i=r.length,a;if(arguments.length<2){var s=this.node().__on;if(s){for(var l=0,c=s.length,d;l<c;++l)for(o=0,d=s[l];o<i;++o)if((a=r[o]).type===d.type&&a.name===d.name)return d.value}return}for(s=t?Og:Ag,o=0;o<i;++o)this.each(s(r[o],t,n));return this}function Ba(e,t,n){var r=Ta(e),o=r.CustomEvent;typeof o=="function"?o=new o(t,n):(o=r.document.createEvent("Event"),n?(o.initEvent(t,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(t,!1,!1)),e.dispatchEvent(o)}function zg(e,t){return function(){return Ba(this,e,t)}}function Dg(e,t){return function(){return Ba(this,e,t.apply(this,arguments))}}function Tg(e,t){return this.each((typeof t=="function"?Dg:zg)(e,t))}function*Lg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length,a;o<i;++o)(a=r[o])&&(yield a)}var Fa=[null];function Me(e,t){this._groups=e,this._parents=t}function It(){return new Me([[document.documentElement]],Fa)}function $g(){return this}Me.prototype=It.prototype={constructor:Me,select:dp,selectAll:pp,selectChild:xp,selectChildren:kp,filter:_p,data:Ip,enter:Ep,exit:Ap,join:Op,merge:Rp,selection:$g,order:zp,sort:Dp,call:Lp,nodes:$p,node:Hp,size:Vp,empty:Bp,each:Fp,attr:Zp,style:Jp,property:rg,classed:sg,text:ug,html:gg,raise:yg,lower:bg,append:wg,insert:kg,remove:Eg,clone:Cg,datum:Mg,on:Rg,dispatch:Tg,[Symbol.iterator]:Lg};function we(e){return typeof e=="string"?new Me([[document.querySelector(e)]],[document.documentElement]):new Me([[e]],Fa)}var Hg=0;function Vg(){return new uo}function uo(){this._="@"+(++Hg).toString(36)}uo.prototype=Vg.prototype={constructor:uo,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Bg(e){let t;for(;t=e.sourceEvent;)e=t;return e}function ke(e,t){if(e=Bg(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var o=t.getBoundingClientRect();return[e.clientX-o.left-t.clientLeft,e.clientY-o.top-t.clientTop]}}return[e.pageX,e.pageY]}var Fg={passive:!1},bn={capture:!0,passive:!1};function go(e){e.stopImmediatePropagation()}function Wt(e){e.preventDefault(),e.stopImmediatePropagation()}function yo(e){var t=e.document.documentElement,n=we(e).on("dragstart.drag",Wt,bn);"onselectstart"in t?n.on("selectstart.drag",Wt,bn):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function xo(e,t){var n=e.document.documentElement,r=we(e).on("dragstart.drag",null);t&&(r.on("click.drag",Wt,bn),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in n?r.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Un=e=>()=>e;function mo(e,{sourceEvent:t,subject:n,target:r,identifier:o,active:i,x:a,y:s,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}mo.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function jg(e){return!e.ctrlKey&&!e.button}function Wg(){return this.parentNode}function qg(e,t){return t??{x:e.x,y:e.y}}function Yg(){return navigator.maxTouchPoints||"ontouchstart"in this}function bo(){var e=jg,t=Wg,n=qg,r=Yg,o={},i=Ct("start","drag","end"),a=0,s,l,c,d,f=0;function u(p){p.on("mousedown.drag",h).filter(r).on("touchstart.drag",x).on("touchmove.drag",b,Fg).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(p,v){if(!(d||!e.call(this,p,v))){var _=y(this,t.call(this,p,v),p,v,"mouse");_&&(we(p.view).on("mousemove.drag",g,bn).on("mouseup.drag",m,bn),yo(p.view),go(p),c=!1,s=p.clientX,l=p.clientY,_("start",p))}}function g(p){if(Wt(p),!c){var v=p.clientX-s,_=p.clientY-l;c=v*v+_*_>f}o.mouse("drag",p)}function m(p){we(p.view).on("mousemove.drag mouseup.drag",null),xo(p.view,c),Wt(p),o.mouse("end",p)}function x(p,v){if(e.call(this,p,v)){var _=p.changedTouches,N=t.call(this,p,v),P=_.length,I,E;for(I=0;I<P;++I)(E=y(this,N,p,v,_[I].identifier,_[I]))&&(go(p),E("start",p,_[I]))}}function b(p){var v=p.changedTouches,_=v.length,N,P;for(N=0;N<_;++N)(P=o[v[N].identifier])&&(Wt(p),P("drag",p,v[N]))}function k(p){var v=p.changedTouches,_=v.length,N,P;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),N=0;N<_;++N)(P=o[v[N].identifier])&&(go(p),P("end",p,v[N]))}function y(p,v,_,N,P,I){var E=i.copy(),A=ke(I||_,v),L,$,w;if((w=n.call(p,new mo("beforestart",{sourceEvent:_,target:u,identifier:P,active:a,x:A[0],y:A[1],dx:0,dy:0,dispatch:E}),N))!=null)return L=w.x-A[0]||0,$=w.y-A[1]||0,function S(C,M,D){var T=A,F;switch(C){case"start":o[P]=S,F=a++;break;case"end":delete o[P],--a;case"drag":A=ke(D||M,v),F=a;break}E.call(C,p,new mo(C,{sourceEvent:M,subject:w,target:u,identifier:P,active:F,x:A[0]+L,y:A[1]+$,dx:A[0]-T[0],dy:A[1]-T[1],dispatch:E}),N)}}return u.filter=function(p){return arguments.length?(e=typeof p=="function"?p:Un(!!p),u):e},u.container=function(p){return arguments.length?(t=typeof p=="function"?p:Un(p),u):t},u.subject=function(p){return arguments.length?(n=typeof p=="function"?p:Un(p),u):n},u.touchable=function(p){return arguments.length?(r=typeof p=="function"?p:Un(!!p),u):r},u.on=function(){var p=i.on.apply(i,arguments);return p===i?u:p},u.clickDistance=function(p){return arguments.length?(f=(p=+p)*p,u):Math.sqrt(f)},u}function Xt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function kn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ht(){}var Rt=.7,Gt=1/Rt,qt="\\s*([+-]?\\d+)\\s*",wn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ge="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Gg=/^#([0-9a-f]{3,8})$/,Xg=new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`),Zg=new RegExp(`^rgb\\(${Ge},${Ge},${Ge}\\)$`),Kg=new RegExp(`^rgba\\(${qt},${qt},${qt},${wn}\\)$`),Ug=new RegExp(`^rgba\\(${Ge},${Ge},${Ge},${wn}\\)$`),Qg=new RegExp(`^hsl\\(${wn},${Ge},${Ge}\\)$`),Jg=new RegExp(`^hsla\\(${wn},${Ge},${Ge},${wn}\\)$`),ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xt(ht,it,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Wa,formatHex:Wa,formatHex8:em,formatHsl:tm,formatRgb:qa,toString:qa});function Wa(){return this.rgb().formatHex()}function em(){return this.rgb().formatHex8()}function tm(){return es(this).formatHsl()}function qa(){return this.rgb().formatRgb()}function it(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Gg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Ya(t):n===3?new xe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Qn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Qn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Xg.exec(e))?new xe(t[1],t[2],t[3],1):(t=Zg.exec(e))?new xe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Kg.exec(e))?Qn(t[1],t[2],t[3],t[4]):(t=Ug.exec(e))?Qn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Qg.exec(e))?Za(t[1],t[2]/100,t[3]/100,1):(t=Jg.exec(e))?Za(t[1],t[2]/100,t[3]/100,t[4]):ja.hasOwnProperty(e)?Ya(ja[e]):e==="transparent"?new xe(NaN,NaN,NaN,0):null}function Ya(e){return new xe(e>>16&255,e>>8&255,e&255,1)}function Qn(e,t,n,r){return r<=0&&(e=t=n=NaN),new xe(e,t,n,r)}function No(e){return e instanceof ht||(e=it(e)),e?(e=e.rgb(),new xe(e.r,e.g,e.b,e.opacity)):new xe}function _n(e,t,n,r){return arguments.length===1?No(e):new xe(e,t,n,r??1)}function xe(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Xt(xe,_n,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new xe(At(this.r),At(this.g),At(this.b),er(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ga,formatHex:Ga,formatHex8:nm,formatRgb:Xa,toString:Xa}));function Ga(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}`}function nm(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}${Pt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Xa(){let e=er(this.opacity);return`${e===1?"rgb(":"rgba("}${At(this.r)}, ${At(this.g)}, ${At(this.b)}${e===1?")":`, ${e})`}`}function er(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function At(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Pt(e){return e=At(e),(e<16?"0":"")+e.toString(16)}function Za(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ve(e,t,n,r)}function es(e){if(e instanceof Ve)return new Ve(e.h,e.s,e.l,e.opacity);if(e instanceof ht||(e=it(e)),!e)return new Ve;if(e instanceof Ve)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),i=Math.max(t,n,r),a=NaN,s=i-o,l=(i+o)/2;return s?(t===i?a=(n-r)/s+(n<r)*6:n===i?a=(r-t)/s+2:a=(t-n)/s+4,s/=l<.5?i+o:2-i-o,a*=60):s=l>0&&l<1?0:a,new Ve(a,s,l,e.opacity)}function nr(e,t,n,r){return arguments.length===1?es(e):new Ve(e,t,n,r??1)}function Ve(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Ve,nr,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new xe(wo(e>=240?e-240:e+120,o,r),wo(e,o,r),wo(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new Ve(Ka(this.h),Jn(this.s),Jn(this.l),er(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=er(this.opacity);return`${e===1?"hsl(":"hsla("}${Ka(this.h)}, ${Jn(this.s)*100}%, ${Jn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ka(e){return e=(e||0)%360,e<0?e+360:e}function Jn(e){return Math.max(0,Math.min(1,e||0))}function wo(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ts=Math.PI/180,ns=180/Math.PI,tr=18,rs=.96422,os=1,is=.82521,as=4/29,Yt=6/29,ss=3*Yt*Yt,rm=Yt*Yt*Yt;function ls(e){if(e instanceof Xe)return new Xe(e.l,e.a,e.b,e.opacity);if(e instanceof ot)return ds(e);e instanceof xe||(e=No(e));var t=Eo(e.r),n=Eo(e.g),r=Eo(e.b),o=vo((.2225045*t+.7168786*n+.0606169*r)/os),i,a;return t===n&&n===r?i=a=o:(i=vo((.4360747*t+.3850649*n+.1430804*r)/rs),a=vo((.0139322*t+.0971045*n+.7141733*r)/is)),new Xe(116*o-16,500*(i-o),200*(o-a),e.opacity)}function cs(e,t,n,r){return arguments.length===1?ls(e):new Xe(e,t,n,r??1)}function Xe(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Xt(Xe,cs,kn(ht,{brighter(e){return new Xe(this.l+tr*(e??1),this.a,this.b,this.opacity)},darker(e){return new Xe(this.l-tr*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=rs*ko(t),e=os*ko(e),n=is*ko(n),new xe(_o(3.1338561*t-1.6168667*e-.4906146*n),_o(-.9787684*t+1.9161415*e+.033454*n),_o(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function vo(e){return e>rm?Math.pow(e,1/3):e/ss+as}function ko(e){return e>Yt?e*e*e:ss*(e-as)}function _o(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Eo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function om(e){if(e instanceof ot)return new ot(e.h,e.c,e.l,e.opacity);if(e instanceof Xe||(e=ls(e)),e.a===0&&e.b===0)return new ot(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ns;return new ot(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function rr(e,t,n,r){return arguments.length===1?om(e):new ot(e,t,n,r??1)}function ot(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function ds(e){if(isNaN(e.h))return new Xe(e.l,0,0,e.opacity);var t=e.h*ts;return new Xe(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Xt(ot,rr,kn(ht,{brighter(e){return new ot(this.h,this.c,this.l+tr*(e??1),this.opacity)},darker(e){return new ot(this.h,this.c,this.l-tr*(e??1),this.opacity)},rgb(){return ds(this).rgb()}}));var us=-.14861,So=1.78277,Co=-.29227,or=-.90649,vn=1.97294,Ua=vn*or,Qa=vn*So,Ja=So*Co-or*us;function im(e){if(e instanceof Ot)return new Ot(e.h,e.s,e.l,e.opacity);e instanceof xe||(e=No(e));var t=e.r/255,n=e.g/255,r=e.b/255,o=(Ja*r+Ua*t-Qa*n)/(Ja+Ua-Qa),i=r-o,a=(vn*(n-o)-Co*i)/or,s=Math.sqrt(a*a+i*i)/(vn*o*(1-o)),l=s?Math.atan2(a,i)*ns-120:NaN;return new Ot(l<0?l+360:l,s,o,e.opacity)}function ir(e,t,n,r){return arguments.length===1?im(e):new Ot(e,t,n,r??1)}function Ot(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Ot,ir,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ts,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),o=Math.sin(e);return new xe(255*(t+n*(us*r+So*o)),255*(t+n*(Co*r+or*o)),255*(t+n*(vn*r)),this.opacity)}}));function ps(e,t,n,r,o){var i=e*e,a=i*e;return((1-3*e+3*i-a)*t+(4-6*i+3*a)*n+(1+3*e+3*i-3*a)*r+a*o)/6}function am(e){var t=e.length-1;return function(n){var r=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),o=e[r],i=e[r+1],a=r>0?e[r-1]:2*o-i,s=r<t-1?e[r+2]:2*i-o;return ps((n-r/t)*t,a,o,i,s)}}function sm(e){var t=e.length;return function(n){var r=Math.floor(((n%=1)<0?++n:n)*t),o=e[(r+t-1)%t],i=e[r%t],a=e[(r+1)%t],s=e[(r+2)%t];return ps((n-r/t)*t,o,i,a,s)}}var sr=e=>()=>e;function gs(e,t){return function(n){return e+n*t}}function lm(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Ao(e,t){var n=t-e;return n?gs(e,n>180||n<-180?n-360*Math.round(n/360):n):sr(isNaN(e)?t:e)}function cm(e){return(e=+e)==1?_e:function(t,n){return n-t?lm(t,n,e):sr(isNaN(t)?n:t)}}function _e(e,t){var n=t-e;return n?gs(e,n):sr(isNaN(e)?t:e)}var En=(function e(t){var n=cm(t);function r(o,i){var a=n((o=_n(o)).r,(i=_n(i)).r),s=n(o.g,i.g),l=n(o.b,i.b),c=_e(o.opacity,i.opacity);return function(d){return o.r=a(d),o.g=s(d),o.b=l(d),o.opacity=c(d),o+""}}return r.gamma=e,r})(1);function ms(e){return function(t){var n=t.length,r=new Array(n),o=new Array(n),i=new Array(n),a,s;for(a=0;a<n;++a)s=_n(t[a]),r[a]=s.r||0,o[a]=s.g||0,i[a]=s.b||0;return r=e(r),o=e(o),i=e(i),s.opacity=1,function(l){return s.r=r(l),s.g=o(l),s.b=i(l),s+""}}}var u_=ms(am),f_=ms(sm);function dm(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(i){for(o=0;o<n;++o)r[o]=e[o]*(1-i)+t[o]*i;return r}}function um(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fm(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),i=new Array(n),a;for(a=0;a<r;++a)o[a]=Zt(e[a],t[a]);for(;a<n;++a)i[a]=t[a];return function(s){for(a=0;a<r;++a)i[a]=o[a](s);return i}}function hm(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function pm(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Zt(e[o],t[o]):r[o]=t[o];return function(i){for(o in n)r[o]=n[o](i);return r}}var Io=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Mo=new RegExp(Io.source,"g");function gm(e){return function(){return e}}function mm(e){return function(t){return e(t)+""}}function Oo(e,t){var n=Io.lastIndex=Mo.lastIndex=0,r,o,i,a=-1,s=[],l=[];for(e=e+"",t=t+"";(r=Io.exec(e))&&(o=Mo.exec(t));)(i=o.index)>n&&(i=t.slice(n,i),s[a]?s[a]+=i:s[++a]=i),(r=r[0])===(o=o[0])?s[a]?s[a]+=o:s[++a]=o:(s[++a]=null,l.push({i:a,x:Be(r,o)})),n=Mo.lastIndex;return n<t.length&&(i=t.slice(n),s[a]?s[a]+=i:s[++a]=i),s.length<2?l[0]?mm(l[0].x):gm(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)s[(f=l[d]).i]=f.x(c);return s.join("")})}function Zt(e,t){var n=typeof t,r;return t==null||n==="boolean"?sr(t):(n==="number"?Be:n==="string"?(r=it(t))?(t=r,En):Oo:t instanceof it?En:t instanceof Date?hm:um(t)?dm:Array.isArray(t)?fm:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?pm:Be)(e,t)}var fs=180/Math.PI,Po={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ys(e,t,n,r,o,i){var a,s,l;return(a=Math.sqrt(e*e+t*t))&&(e/=a,t/=a),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,l/=s),e*r<t*n&&(e=-e,t=-t,l=-l,a=-a),{translateX:o,translateY:i,rotate:Math.atan2(t,e)*fs,skewX:Math.atan(l)*fs,scaleX:a,scaleY:s}}var ar;function ym(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Po:ys(t.a,t.b,t.c,t.d,t.e,t.f)}function xm(e){return e==null||(ar||(ar=document.createElementNS("http://www.w3.org/2000/svg","g")),ar.setAttribute("transform",e),!(e=ar.transform.baseVal.consolidate()))?Po:(e=e.matrix,ys(e.a,e.b,e.c,e.d,e.e,e.f))}function xs(e,t,n,r){function o(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,h,g){if(c!==f||d!==u){var m=h.push("translate(",null,t,null,n);g.push({i:m-4,x:Be(c,f)},{i:m-2,x:Be(d,u)})}else(f||u)&&h.push("translate("+f+t+u+n)}function a(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(o(f)+"rotate(",null,r)-2,x:Be(c,d)})):d&&f.push(o(f)+"rotate("+d+r)}function s(c,d,f,u){c!==d?u.push({i:f.push(o(f)+"skewX(",null,r)-2,x:Be(c,d)}):d&&f.push(o(f)+"skewX("+d+r)}function l(c,d,f,u,h,g){if(c!==f||d!==u){var m=h.push(o(h)+"scale(",null,",",null,")");g.push({i:m-4,x:Be(c,f)},{i:m-2,x:Be(d,u)})}else(f!==1||u!==1)&&h.push(o(h)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),a(c.rotate,d.rotate,f,u),s(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(h){for(var g=-1,m=u.length,x;++g<m;)f[(x=u[g]).i]=x.x(h);return f.join("")}}}var bs=xs(ym,"px, ","px)","deg)"),ws=xs(xm,", ",")",")"),bm=1e-12;function hs(e){return((e=Math.exp(e))+1/e)/2}function wm(e){return((e=Math.exp(e))-1/e)/2}function vm(e){return((e=Math.exp(2*e))-1)/(e+1)}var Kt=(function e(t,n,r){function o(i,a){var s=i[0],l=i[1],c=i[2],d=a[0],f=a[1],u=a[2],h=d-s,g=f-l,m=h*h+g*g,x,b;if(m<bm)b=Math.log(u/c)/t,x=function(N){return[s+N*h,l+N*g,c*Math.exp(t*N*b)]};else{var k=Math.sqrt(m),y=(u*u-c*c+r*m)/(2*c*n*k),p=(u*u-c*c-r*m)/(2*u*n*k),v=Math.log(Math.sqrt(y*y+1)-y),_=Math.log(Math.sqrt(p*p+1)-p);b=(_-v)/t,x=function(N){var P=N*b,I=hs(v),E=c/(n*k)*(I*vm(t*P+v)-wm(v));return[s+E*h,l+E*g,c*I/hs(t*P+v)]}}return x.duration=Math.abs(b)*1e3*t/Math.SQRT2,x}return o.rho=function(i){var a=Math.max(.001,+i),s=a*a,l=s*s;return e(a,s,l)},o})(Math.SQRT2,2,4);function vs(e){return function(t,n){var r=e((t=nr(t)).h,(n=nr(n)).h),o=_e(t.s,n.s),i=_e(t.l,n.l),a=_e(t.opacity,n.opacity);return function(s){return t.h=r(s),t.s=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var h_=vs(Ao),p_=vs(_e);function ks(e){return function(t,n){var r=e((t=rr(t)).h,(n=rr(n)).h),o=_e(t.c,n.c),i=_e(t.l,n.l),a=_e(t.opacity,n.opacity);return function(s){return t.h=r(s),t.c=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var g_=ks(Ao),m_=ks(_e);function _s(e){return(function t(n){n=+n;function r(o,i){var a=e((o=ir(o)).h,(i=ir(i)).h),s=_e(o.s,i.s),l=_e(o.l,i.l),c=_e(o.opacity,i.opacity);return function(d){return o.h=a(d),o.s=s(d),o.l=l(Math.pow(d,n)),o.opacity=c(d),o+""}}return r.gamma=t,r})(1)}var y_=_s(Ao),x_=_s(_e);var Ut=0,Sn=0,Nn=0,Ns=1e3,lr,Cn,cr=0,zt=0,ur=0,Mn=typeof performance=="object"&&performance.now?performance:Date,Ss=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function fr(){return zt||(Ss(km),zt=Mn.now()+ur)}function km(){zt=0}function dr(){this._call=this._time=this._next=null}dr.prototype=zo.prototype={constructor:dr,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?fr():+n)+(t==null?0:+t),!this._next&&Cn!==this&&(Cn?Cn._next=this:lr=this,Cn=this),this._call=e,this._time=n,Ro()},stop:function(){this._call&&(this._call=null,this._time=1/0,Ro())}};function zo(e,t,n){var r=new dr;return r.restart(e,t,n),r}function _m(){fr(),++Ut;for(var e=lr,t;e;)(t=zt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Ut}function Es(){zt=(cr=Mn.now())+ur,Ut=Sn=0;try{_m()}finally{Ut=0,Nm(),zt=0}}function Em(){var e=Mn.now(),t=e-cr;t>Ns&&(ur-=t,cr=e)}function Nm(){for(var e,t=lr,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:lr=n);Cn=e,Ro(r)}function Ro(e){if(!Ut){Sn&&(Sn=clearTimeout(Sn));var t=e-zt;t>24?(e<1/0&&(Sn=setTimeout(Es,Math.ceil(e-Mn.now()-ur)+1)),Nn&&(Nn=clearInterval(Nn))):(Nn||(cr=Mn.now(),Nn=setInterval(Em,Ns)),Ut=1,Ss(Es))}}function Do(e,t,n){var r=new dr;return t=t==null?0:+t,r.restart(o=>{r.stop(),e(o+t)},t,n),r}function Ms(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var To=3,v_=(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(To),k_=(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(To),__=(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(To),Sm=Math.PI,E_=Sm/2;function hr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Cs=4/11,N_=6/11,S_=8/11,C_=3/4,M_=9/11,I_=10/11,P_=15/16,A_=21/22,O_=63/64,R_=1/Cs/Cs;var Lo=1.70158,z_=(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Lo),D_=(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Lo),T_=(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Lo),Qt=2*Math.PI,$o=1,Ho=.3,L_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return t*hr(- --i)*Math.sin((r-i)/n)}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})($o,Ho),$_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return 1-t*hr(i=+i)*Math.sin((i+r)/n)}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})($o,Ho),H_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return((i=i*2-1)<0?t*hr(-i)*Math.sin((r-i)/n):2-t*hr(i)*Math.sin((r+i)/n))/2}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})($o,Ho);var Cm=Ct("start","end","cancel","interrupt"),Mm=[],As=0,Is=1,Vo=2,pr=3,Ps=4,Bo=5,gr=6;function mr(e,t,n,r,o,i){var a=e.__transition;if(!a)e.__transition={};else if(n in a)return;Im(e,n,{name:t,index:r,group:o,on:Cm,tween:Mm,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:As})}function Fo(e,t){var n=Fe(e,t);if(n.state>As)throw new Error("too late; already scheduled");return n}function Ze(e,t){var n=Fe(e,t);if(n.state>pr)throw new Error("too late; already running");return n}function Fe(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Im(e,t,n){var r=e.__transition,o;r[t]=n,n.timer=zo(i,0,n.time);function i(c){n.state=Is,n.timer.restart(a,n.delay,n.time),n.delay<=c&&a(c-n.delay)}function a(c){var d,f,u,h;if(n.state!==Is)return l();for(d in r)if(h=r[d],h.name===n.name){if(h.state===pr)return Do(a);h.state===Ps?(h.state=gr,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[d]):+d<t&&(h.state=gr,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[d])}if(Do(function(){n.state===pr&&(n.state=Ps,n.timer.restart(s,n.delay,n.time),s(c))}),n.state=Vo,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Vo){for(n.state=pr,o=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(h=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(o[++f]=h);o.length=f+1}}function s(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Bo,1),f=-1,u=o.length;++f<u;)o[f].call(e,d);n.state===Bo&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=gr,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function In(e,t){var n=e.__transition,r,o,i=!0,a;if(n){t=t==null?null:t+"";for(a in n){if((r=n[a]).name!==t){i=!1;continue}o=r.state>Vo&&r.state<Bo,r.state=gr,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[a]}i&&delete e.__transition}}function Pm(e){return this.each(function(){In(this,e)})}function Am(e,t){var n,r;return function(){var o=Ze(this,e),i=o.tween;if(i!==n){r=n=i;for(var a=0,s=r.length;a<s;++a)if(r[a].name===t){r=r.slice(),r.splice(a,1);break}}o.tween=r}}function Om(e,t,n){var r,o;if(typeof n!="function")throw new Error;return function(){var i=Ze(this,e),a=i.tween;if(a!==r){o=(r=a).slice();for(var s={name:t,value:n},l=0,c=o.length;l<c;++l)if(o[l].name===t){o[l]=s;break}l===c&&o.push(s)}i.tween=o}}function Rm(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=Fe(this.node(),n).tween,o=0,i=r.length,a;o<i;++o)if((a=r[o]).name===e)return a.value;return null}return this.each((t==null?Am:Om)(n,e,t))}function jo(e,t,n){var r=e._id;return e.each(function(){var o=Ze(this,r);(o.value||(o.value={}))[t]=n.apply(this,arguments)}),function(o){return Fe(o,r).value[t]}}function Os(e,t){var n;return(typeof t=="number"?Be:t instanceof it?En:(n=it(t))?(t=n,En):Oo)(e,t)}function zm(e){return function(){this.removeAttribute(e)}}function Dm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Tm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttribute(e);return a===o?null:a===r?i:i=t(r=a,n)}}function Lm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===o?null:a===r?i:i=t(r=a,n)}}function $m(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttribute(e):(a=this.getAttribute(e),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Hm(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Vm(e,t){var n=xn(e),r=n==="transform"?ws:Os;return this.attrTween(e,typeof t=="function"?(n.local?Hm:$m)(n,r,jo(this,"attr."+e,t)):t==null?(n.local?Dm:zm)(n):(n.local?Lm:Tm)(n,r,t))}function Bm(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Fm(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function jm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Fm(e,i)),n}return o._value=t,o}function Wm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Bm(e,i)),n}return o._value=t,o}function qm(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=xn(e);return this.tween(n,(r.local?jm:Wm)(r,t))}function Ym(e,t){return function(){Fo(this,e).delay=+t.apply(this,arguments)}}function Gm(e,t){return t=+t,function(){Fo(this,e).delay=t}}function Xm(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Ym:Gm)(t,e)):Fe(this.node(),t).delay}function Zm(e,t){return function(){Ze(this,e).duration=+t.apply(this,arguments)}}function Km(e,t){return t=+t,function(){Ze(this,e).duration=t}}function Um(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Zm:Km)(t,e)):Fe(this.node(),t).duration}function Qm(e,t){if(typeof t!="function")throw new Error;return function(){Ze(this,e).ease=t}}function Jm(e){var t=this._id;return arguments.length?this.each(Qm(t,e)):Fe(this.node(),t).ease}function ey(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ze(this,e).ease=n}}function ty(e){if(typeof e!="function")throw new Error;return this.each(ey(this._id,e))}function ny(e){typeof e!="function"&&(e=ho(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new st(r,this._parents,this._name,this._id)}function ry(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,o=n.length,i=Math.min(r,o),a=new Array(r),s=0;s<i;++s)for(var l=t[s],c=n[s],d=l.length,f=a[s]=new Array(d),u,h=0;h<d;++h)(u=l[h]||c[h])&&(f[h]=u);for(;s<r;++s)a[s]=t[s];return new st(a,this._parents,this._name,this._id)}function oy(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function iy(e,t,n){var r,o,i=oy(t)?Fo:Ze;return function(){var a=i(this,e),s=a.on;s!==r&&(o=(r=s).copy()).on(t,n),a.on=o}}function ay(e,t){var n=this._id;return arguments.length<2?Fe(this.node(),n).on.on(e):this.each(iy(n,e,t))}function sy(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function ly(){return this.on("end.remove",sy(this._id))}function cy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Kn(e));for(var r=this._groups,o=r.length,i=new Array(o),a=0;a<o;++a)for(var s=r[a],l=s.length,c=i[a]=new Array(l),d,f,u=0;u<l;++u)(d=s[u])&&(f=e.call(d,d.__data__,u,s))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,mr(c[u],t,n,u,c,Fe(d,n)));return new st(i,this._parents,t,n)}function dy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=fo(e));for(var r=this._groups,o=r.length,i=[],a=[],s=0;s<o;++s)for(var l=r[s],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),h,g=Fe(d,n),m=0,x=u.length;m<x;++m)(h=u[m])&&mr(h,t,n,m,u,g);i.push(u),a.push(d)}return new st(i,a,t,n)}var uy=It.prototype.constructor;function fy(){return new uy(this._groups,this._parents)}function hy(e,t){var n,r,o;return function(){var i=Mt(this,e),a=(this.style.removeProperty(e),Mt(this,e));return i===a?null:i===n&&a===r?o:o=t(n=i,r=a)}}function Rs(e){return function(){this.style.removeProperty(e)}}function py(e,t,n){var r,o=n+"",i;return function(){var a=Mt(this,e);return a===o?null:a===r?i:i=t(r=a,n)}}function gy(e,t,n){var r,o,i;return function(){var a=Mt(this,e),s=n(this),l=s+"";return s==null&&(l=s=(this.style.removeProperty(e),Mt(this,e))),a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s))}}function my(e,t){var n,r,o,i="style."+t,a="end."+i,s;return function(){var l=Ze(this,e),c=l.on,d=l.value[i]==null?s||(s=Rs(t)):void 0;(c!==n||o!==d)&&(r=(n=c).copy()).on(a,o=d),l.on=r}}function yy(e,t,n){var r=(e+="")=="transform"?bs:Os;return t==null?this.styleTween(e,hy(e,r)).on("end.style."+e,Rs(e)):typeof t=="function"?this.styleTween(e,gy(e,r,jo(this,"style."+e,t))).each(my(this._id,e)):this.styleTween(e,py(e,r,t),n).on("end.style."+e,null)}function xy(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function by(e,t,n){var r,o;function i(){var a=t.apply(this,arguments);return a!==o&&(r=(o=a)&&xy(e,a,n)),r}return i._value=t,i}function wy(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,by(e,t,n??""))}function vy(e){return function(){this.textContent=e}}function ky(e){return function(){var t=e(this);this.textContent=t??""}}function _y(e){return this.tween("text",typeof e=="function"?ky(jo(this,"text",e)):vy(e==null?"":e+""))}function Ey(e){return function(t){this.textContent=e.call(this,t)}}function Ny(e){var t,n;function r(){var o=e.apply(this,arguments);return o!==n&&(t=(n=o)&&Ey(o)),t}return r._value=e,r}function Sy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Ny(e))}function Cy(){for(var e=this._name,t=this._id,n=zs(),r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)if(l=a[c]){var d=Fe(l,t);mr(l,e,n,c,a,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new st(r,this._parents,e,n)}function My(){var e,t,n=this,r=n._id,o=n.size();return new Promise(function(i,a){var s={value:a},l={value:function(){--o===0&&i()}};n.each(function(){var c=Ze(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(l)),c.on=t}),o===0&&i()})}var Iy=0;function st(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Py(e){return It().transition(e)}function zs(){return++Iy}var at=It.prototype;st.prototype=Py.prototype={constructor:st,select:cy,selectAll:dy,selectChild:at.selectChild,selectChildren:at.selectChildren,filter:ny,merge:ry,selection:fy,transition:Cy,call:at.call,nodes:at.nodes,node:at.node,size:at.size,empty:at.empty,each:at.each,on:ay,attr:Vm,attrTween:qm,style:yy,styleTween:wy,text:_y,textTween:Sy,remove:ly,tween:Rm,delay:Xm,duration:Um,ease:Jm,easeVarying:ty,end:My,[Symbol.iterator]:at[Symbol.iterator]};var Ay={time:null,delay:0,duration:250,ease:Ms};function Oy(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Ry(e){var t,n;e instanceof st?(t=e._id,e=e._name):(t=zs(),(n=Ay).time=fr(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&mr(l,e,t,c,a,n||Oy(l,t));return new st(r,this._parents,e,t)}It.prototype.interrupt=Pm;It.prototype.transition=Ry;var yr=e=>()=>e;function zy(e,{sourceEvent:t,target:n,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function lt(e,t,n){this.k=e,this.x=t,this.y=n}lt.prototype={constructor:lt,scale:function(e){return e===1?this:new lt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new lt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var An=new lt(1,0,0);qo.prototype=lt.prototype;function qo(e){for(;!e.__zoom;)if(!(e=e.parentNode))return An;return e.__zoom}function Wo(e){e.stopImmediatePropagation()}function Pn(e){e.preventDefault(),e.stopImmediatePropagation()}function Dy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Ty(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ds(){return this.__zoom||An}function Ly(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function $y(){return navigator.maxTouchPoints||"ontouchstart"in this}function Hy(e,t,n){var r=e.invertX(t[0][0])-n[0][0],o=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],a=e.invertY(t[1][1])-n[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function Yo(){var e=Dy,t=Ty,n=Hy,r=Ly,o=$y,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],s=250,l=Kt,c=Ct("start","zoom","end"),d,f,u,h=500,g=150,m=0,x=10;function b(w){w.property("__zoom",Ds).on("wheel.zoom",P,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",E).filter(o).on("touchstart.zoom",A).on("touchmove.zoom",L).on("touchend.zoom touchcancel.zoom",$).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(w,S,C,M){var D=w.selection?w.selection():w;D.property("__zoom",Ds),w!==D?v(w,S,C,M):D.interrupt().each(function(){_(this,arguments).event(M).start().zoom(null,typeof S=="function"?S.apply(this,arguments):S).end()})},b.scaleBy=function(w,S,C,M){b.scaleTo(w,function(){var D=this.__zoom.k,T=typeof S=="function"?S.apply(this,arguments):S;return D*T},C,M)},b.scaleTo=function(w,S,C,M){b.transform(w,function(){var D=t.apply(this,arguments),T=this.__zoom,F=C==null?p(D):typeof C=="function"?C.apply(this,arguments):C,B=T.invert(F),q=typeof S=="function"?S.apply(this,arguments):S;return n(y(k(T,q),F,B),D,a)},C,M)},b.translateBy=function(w,S,C,M){b.transform(w,function(){return n(this.__zoom.translate(typeof S=="function"?S.apply(this,arguments):S,typeof C=="function"?C.apply(this,arguments):C),t.apply(this,arguments),a)},null,M)},b.translateTo=function(w,S,C,M,D){b.transform(w,function(){var T=t.apply(this,arguments),F=this.__zoom,B=M==null?p(T):typeof M=="function"?M.apply(this,arguments):M;return n(An.translate(B[0],B[1]).scale(F.k).translate(typeof S=="function"?-S.apply(this,arguments):-S,typeof C=="function"?-C.apply(this,arguments):-C),T,a)},M,D)};function k(w,S){return S=Math.max(i[0],Math.min(i[1],S)),S===w.k?w:new lt(S,w.x,w.y)}function y(w,S,C){var M=S[0]-C[0]*w.k,D=S[1]-C[1]*w.k;return M===w.x&&D===w.y?w:new lt(w.k,M,D)}function p(w){return[(+w[0][0]+ +w[1][0])/2,(+w[0][1]+ +w[1][1])/2]}function v(w,S,C,M){w.on("start.zoom",function(){_(this,arguments).event(M).start()}).on("interrupt.zoom end.zoom",function(){_(this,arguments).event(M).end()}).tween("zoom",function(){var D=this,T=arguments,F=_(D,T).event(M),B=t.apply(D,T),q=C==null?p(B):typeof C=="function"?C.apply(D,T):C,J=Math.max(B[1][0]-B[0][0],B[1][1]-B[0][1]),G=D.__zoom,ee=typeof S=="function"?S.apply(D,T):S,re=l(G.invert(q).concat(J/G.k),ee.invert(q).concat(J/ee.k));return function(U){if(U===1)U=ee;else{var V=re(U),Y=J/V[2];U=new lt(Y,q[0]-V[0]*Y,q[1]-V[1]*Y)}F.zoom(null,U)}})}function _(w,S,C){return!C&&w.__zooming||new N(w,S)}function N(w,S){this.that=w,this.args=S,this.active=0,this.sourceEvent=null,this.extent=t.apply(w,S),this.taps=0}N.prototype={event:function(w){return w&&(this.sourceEvent=w),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(w,S){return this.mouse&&w!=="mouse"&&(this.mouse[1]=S.invert(this.mouse[0])),this.touch0&&w!=="touch"&&(this.touch0[1]=S.invert(this.touch0[0])),this.touch1&&w!=="touch"&&(this.touch1[1]=S.invert(this.touch1[0])),this.that.__zoom=S,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(w){var S=we(this.that).datum();c.call(w,this.that,new zy(w,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:c}),S)}};function P(w,...S){if(!e.apply(this,arguments))return;var C=_(this,S).event(w),M=this.__zoom,D=Math.max(i[0],Math.min(i[1],M.k*Math.pow(2,r.apply(this,arguments)))),T=ke(w);if(C.wheel)(C.mouse[0][0]!==T[0]||C.mouse[0][1]!==T[1])&&(C.mouse[1]=M.invert(C.mouse[0]=T)),clearTimeout(C.wheel);else{if(M.k===D)return;C.mouse=[T,M.invert(T)],In(this),C.start()}Pn(w),C.wheel=setTimeout(F,g),C.zoom("mouse",n(y(k(M,D),C.mouse[0],C.mouse[1]),C.extent,a));function F(){C.wheel=null,C.end()}}function I(w,...S){if(u||!e.apply(this,arguments))return;var C=w.currentTarget,M=_(this,S,!0).event(w),D=we(w.view).on("mousemove.zoom",q,!0).on("mouseup.zoom",J,!0),T=ke(w,C),F=w.clientX,B=w.clientY;yo(w.view),Wo(w),M.mouse=[T,this.__zoom.invert(T)],In(this),M.start();function q(G){if(Pn(G),!M.moved){var ee=G.clientX-F,re=G.clientY-B;M.moved=ee*ee+re*re>m}M.event(G).zoom("mouse",n(y(M.that.__zoom,M.mouse[0]=ke(G,C),M.mouse[1]),M.extent,a))}function J(G){D.on("mousemove.zoom mouseup.zoom",null),xo(G.view,M.moved),Pn(G),M.event(G).end()}}function E(w,...S){if(e.apply(this,arguments)){var C=this.__zoom,M=ke(w.changedTouches?w.changedTouches[0]:w,this),D=C.invert(M),T=C.k*(w.shiftKey?.5:2),F=n(y(k(C,T),M,D),t.apply(this,S),a);Pn(w),s>0?we(this).transition().duration(s).call(v,F,M,w):we(this).call(b.transform,F,M,w)}}function A(w,...S){if(e.apply(this,arguments)){var C=w.touches,M=C.length,D=_(this,S,w.changedTouches.length===M).event(w),T,F,B,q;for(Wo(w),F=0;F<M;++F)B=C[F],q=ke(B,this),q=[q,this.__zoom.invert(q),B.identifier],D.touch0?!D.touch1&&D.touch0[2]!==q[2]&&(D.touch1=q,D.taps=0):(D.touch0=q,T=!0,D.taps=1+!!d);d&&(d=clearTimeout(d)),T&&(D.taps<2&&(f=q[0],d=setTimeout(function(){d=null},h)),In(this),D.start())}}function L(w,...S){if(this.__zooming){var C=_(this,S).event(w),M=w.changedTouches,D=M.length,T,F,B,q;for(Pn(w),T=0;T<D;++T)F=M[T],B=ke(F,this),C.touch0&&C.touch0[2]===F.identifier?C.touch0[0]=B:C.touch1&&C.touch1[2]===F.identifier&&(C.touch1[0]=B);if(F=C.that.__zoom,C.touch1){var J=C.touch0[0],G=C.touch0[1],ee=C.touch1[0],re=C.touch1[1],U=(U=ee[0]-J[0])*U+(U=ee[1]-J[1])*U,V=(V=re[0]-G[0])*V+(V=re[1]-G[1])*V;F=k(F,Math.sqrt(U/V)),B=[(J[0]+ee[0])/2,(J[1]+ee[1])/2],q=[(G[0]+re[0])/2,(G[1]+re[1])/2]}else if(C.touch0)B=C.touch0[0],q=C.touch0[1];else return;C.zoom("touch",n(y(F,B,q),C.extent,a))}}function $(w,...S){if(this.__zooming){var C=_(this,S).event(w),M=w.changedTouches,D=M.length,T,F;for(Wo(w),u&&clearTimeout(u),u=setTimeout(function(){u=null},h),T=0;T<D;++T)F=M[T],C.touch0&&C.touch0[2]===F.identifier?delete C.touch0:C.touch1&&C.touch1[2]===F.identifier&&delete C.touch1;if(C.touch1&&!C.touch0&&(C.touch0=C.touch1,delete C.touch1),C.touch0)C.touch0[1]=this.__zoom.invert(C.touch0[0]);else if(C.end(),C.taps===2&&(F=ke(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<x)){var B=we(this).on("dblclick.zoom");B&&B.apply(this,arguments)}}}return b.wheelDelta=function(w){return arguments.length?(r=typeof w=="function"?w:yr(+w),b):r},b.filter=function(w){return arguments.length?(e=typeof w=="function"?w:yr(!!w),b):e},b.touchable=function(w){return arguments.length?(o=typeof w=="function"?w:yr(!!w),b):o},b.extent=function(w){return arguments.length?(t=typeof w=="function"?w:yr([[+w[0][0],+w[0][1]],[+w[1][0],+w[1][1]]]),b):t},b.scaleExtent=function(w){return arguments.length?(i[0]=+w[0],i[1]=+w[1],b):[i[0],i[1]]},b.translateExtent=function(w){return arguments.length?(a[0][0]=+w[0][0],a[1][0]=+w[1][0],a[0][1]=+w[0][1],a[1][1]=+w[1][1],b):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},b.constrain=function(w){return arguments.length?(n=w,b):n},b.duration=function(w){return arguments.length?(s=+w,b):s},b.interpolate=function(w){return arguments.length?(l=w,b):l},b.on=function(){var w=c.on.apply(c,arguments);return w===c?b:w},b.clickDistance=function(w){return arguments.length?(m=(w=+w)*w,b):Math.sqrt(m)},b.tapDistance=function(w){return arguments.length?(x=+w,b):x},b}var Ie={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:r}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},nn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Uo=["Enter"," ","Escape"],Qo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},yt;(function(e){e.Strict="strict",e.Loose="loose"})(yt||(yt={}));var ct;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(ct||(ct={}));var Dt;(function(e){e.Partial="partial",e.Full="full"})(Dt||(Dt={}));var Jo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ke;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ke||(Ke={}));var en;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(en||(en={}));var X;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(X||(X={}));var Ts={[X.Left]:X.Right,[X.Right]:X.Left,[X.Top]:X.Bottom,[X.Bottom]:X.Top},ei=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Zs=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),ti=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Rn=(e,t=[0,0])=>{let{width:n,height:r}=Re(e),o=e.origin??t,i=n*o[0],a=r*o[1];return{x:e.position.x-i,y:e.position.y-a}},ni=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,r=e.reduce((o,i)=>{let a=typeof i=="string",s=!t.nodeLookup&&!a?i:void 0;return t.nodeLookup&&(s=a?t.nodeLookup.get(i):ti(i)?i:t.nodeLookup.get(i.id)),s?(n=!0,_r(o,wr(s,t.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?Er(r):{x:0,y:0,width:0,height:0}},rn=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(t.filter===void 0||t.filter(o))&&(n=_r(n,wr(o)),r=!0)}),r?Er(n):{x:0,y:0,width:0,height:0}},vr=(e,t,[n,r,o]=[0,0,1],i=!1,a=!1)=>{let s=(t.x-n)/o,l=(t.y-r)/o,c=t.width/o,d=t.height/o,f=[];for(let u of e.values()){let{measured:h,selectable:g=!0,hidden:m=!1}=u;if(a&&!g||m)continue;let x=h.width??u.width??u.initialWidth??0,b=h.height??u.height??u.initialHeight??0,{x:k,y}=u.internals.positionAbsolute,p=el(s,l,c,d,k,y,x,b),v=x*b,_=i&&p>0;(!u.internals.handleBounds||_||p>=v||u.dragging)&&f.push(u)}return f},Ks=(e,t)=>{let n=new Set;return e.forEach(r=>{n.add(r.id)}),t.filter(r=>n.has(r.source)||n.has(r.target))};function Vy(e,t){let n=new Map,r=t?.nodes?new Set(t.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(t?.includeHiddenNodes){let{width:a,height:s}=Re(o);i=a>0&&s>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&n.set(o.id,o)}),n}async function Us({nodes:e,width:t,height:n,panZoom:r,minZoom:o,maxZoom:i},a){if(e.size===0)return!0;let s=Vy(e,a),l=rn(s),c=Dn(l,t,n,a?.minZoom??o,a?.maxZoom??i,a?.padding??.1);return await r.setViewport(c,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function ri({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let a=n.get(e),s=a.parentId?n.get(a.parentId):void 0,{x:l,y:c}=s?s.internals.positionAbsolute:{x:0,y:0},d=a.origin??r,f=a.extent||o;if(a.extent==="parent"&&!a.expandParent)if(!s)i?.("005",Ie.error005());else{let{width:h,height:g}=Re(s);h&&g&&(f=[[l,c],[l+h,c+g]])}else s&&$t(a.extent)&&(f=[[a.extent[0][0]+l,a.extent[0][1]+c],[a.extent[1][0]+l,a.extent[1][1]+c]]);let u=$t(f)?Tt(t,f,a.measured):t;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",Ie.error015()),{position:{x:u.x-l+(a.measured.width??0)*d[0],y:u.y-c+(a.measured.height??0)*d[1]},positionAbsolute:u}}async function Qs({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:r,onBeforeDelete:o}){let i=new Set(e.map(u=>u.id)),a=[];for(let u of n){if(u.deletable===!1)continue;let h=i.has(u.id),g=!h&&u.parentId&&a.find(m=>m.id===u.parentId);(h||g)&&a.push(u)}let s=new Set(t.map(u=>u.id)),l=r.filter(u=>u.deletable!==!1),d=Ks(a,l);for(let u of l)s.has(u.id)&&!d.find(g=>g.id===u.id)&&d.push(u);if(!o)return{edges:d,nodes:a};let f=await o({nodes:a,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:a}:{edges:[],nodes:[]}:f}var tn=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Tt=(e={x:0,y:0},t,n)=>({x:tn(e.x,t[0][0],t[1][0]-(n?.width??0)),y:tn(e.y,t[0][1],t[1][1]-(n?.height??0))});function Js(e,t,n){let{width:r,height:o}=Re(n),{x:i,y:a}=n.internals.positionAbsolute;return Tt(e,[[i,a],[i+r,a+o]],t)}var Ls=(e,t,n)=>e<t?tn(Math.abs(e-t),1,t)/t:e>n?-tn(Math.abs(e-n),1,t)/t:0,kr=(e,t,n=15,r=40)=>{let o=Ls(e.x,r,t.width-r)*n,i=Ls(e.y,r,t.height-r)*n;return[o,i]},_r=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Ko=({x:e,y:t,width:n,height:r})=>({x:e,y:t,x2:e+n,y2:t+r}),Er=({x:e,y:t,x2:n,y2:r})=>({x:e,y:t,width:n-e,height:r-t}),on=(e,t=[0,0])=>{let{x:n,y:r}=ti(e)?e.internals.positionAbsolute:Rn(e,t);return{x:n,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},wr=(e,t=[0,0])=>{let{x:n,y:r}=ti(e)?e.internals.positionAbsolute:Rn(e,t);return{x:n,y:r,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},oi=(e,t)=>Er(_r(Ko(e),Ko(t))),el=(e,t,n,r,o,i,a,s)=>{let l=Math.max(0,Math.min(e+n,o+a)-Math.max(e,o)),c=Math.max(0,Math.min(t+r,i+s)-Math.max(t,i));return Math.ceil(l*c)},zn=(e,t)=>el(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),ii=e=>Ae(e.width)&&Ae(e.height)&&Ae(e.x)&&Ae(e.y),Ae=e=>!isNaN(e)&&isFinite(e),ai=(e,t)=>(n,r)=>{},an=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),sn=({x:e,y:t},[n,r,o],i=!1,a=[1,1])=>{let s={x:(e-n)/o,y:(t-r)/o};return i?an(s,a):s},Lt=({x:e,y:t},[n,r,o])=>({x:e*o+n,y:t*o+r});function Jt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function By(e,t,n){if(typeof e=="string"||typeof e=="number"){let r=Jt(e,n),o=Jt(e,t);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=Jt(e.top??e.y??0,n),o=Jt(e.bottom??e.y??0,n),i=Jt(e.left??e.x??0,t),a=Jt(e.right??e.x??0,t);return{top:r,right:a,bottom:o,left:i,x:i+a,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Fy(e,t,n,r,o,i){let{x:a,y:s}=Lt(e,[t,n,r]),{x:l,y:c}=Lt({x:e.x+e.width,y:e.y+e.height},[t,n,r]),d=o-l,f=i-c;return{left:Math.floor(a),top:Math.floor(s),right:Math.floor(d),bottom:Math.floor(f)}}var Dn=(e,t,n,r,o,i)=>{let a=By(i,t,n),s=(t-a.x)/e.width,l=(n-a.y)/e.height,c=Math.min(s,l),d=tn(c,r,o),f=e.x+e.width/2,u=e.y+e.height/2,h=t/2-f*d,g=n/2-u*d,m=Fy(e,h,g,d,t,n),x={left:Math.min(m.left-a.left,0),top:Math.min(m.top-a.top,0),right:Math.min(m.right-a.right,0),bottom:Math.min(m.bottom-a.bottom,0)};return{x:h-x.left+x.right,y:g-x.top+x.bottom,zoom:d}},ln=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function $t(e){return e!=null&&e!=="parent"}function Re(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function si(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function li(e,t={width:0,height:0},n,r,o){let i={...e},a=r.get(n);if(a){let s=a.origin||o;i.x+=a.internals.positionAbsolute.x-(t.width??0)*s[0],i.y+=a.internals.positionAbsolute.y-(t.height??0)*s[1]}return i}function ci(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function tl(){let e,t;return{promise:new Promise((r,o)=>{e=r,t=o}),resolve:e,reject:t}}function nl(e){return{...Qo,...e||{}}}function di(e){return e===null?null:e?"valid":"invalid"}function On(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:r,containerBounds:o}){let{x:i,y:a}=Oe(e),s=sn({x:i-(o?.left??0),y:a-(o?.top??0)},r),{x:l,y:c}=n?an(s,t):s;return{xSnapped:l,ySnapped:c,...s}}var Nr=e=>({width:e.offsetWidth,height:e.offsetHeight}),ui=e=>e?.getRootNode?.()||window?.document,jy=["INPUT","SELECT","TEXTAREA"];function fi(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:jy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var hi=e=>"clientX"in e,Oe=(e,t)=>{let n=hi(e),r=n?e.clientX:e.touches?.[0].clientX,o=n?e.clientY:e.touches?.[0].clientY;return{x:r-(t?.left??0),y:o-(t?.top??0)}},$s=(e,t,n,r,o)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let s=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:o,position:a.getAttribute("data-handlepos"),x:(s.left-n.left)/r,y:(s.top-n.top)/r,...Nr(a)}})};function Sr({sourceX:e,sourceY:t,targetX:n,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:a,targetControlY:s}){let l=e*.125+o*.375+a*.375+n*.125,c=t*.125+i*.375+s*.375+r*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function xr(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Hs({pos:e,x1:t,y1:n,x2:r,y2:o,c:i}){switch(e){case X.Left:return[t-xr(t-r,i),n];case X.Right:return[t+xr(r-t,i),n];case X.Top:return[t,n-xr(n-o,i)];case X.Bottom:return[t,n+xr(o-n,i)]}}function Cr({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,curvature:a=.25}){let[s,l]=Hs({pos:n,x1:e,y1:t,x2:r,y2:o,c:a}),[c,d]=Hs({pos:i,x1:r,y1:o,x2:e,y2:t,c:a}),[f,u,h,g]=Sr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${s},${l} ${c},${d} ${r},${o}`,f,u,h,g]}function pi({sourceX:e,sourceY:t,targetX:n,targetY:r}){let o=Math.abs(n-e)/2,i=n<e?n+o:n-o,a=Math.abs(r-t)/2,s=r<t?r+a:r-a;return[i,s,o,a]}function rl({sourceNode:e,targetNode:t,selected:n=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let a=o&&n?r+1e3:r,s=Math.max(e.parentId||o&&e.selected?e.internals.z:0,t.parentId||o&&t.selected?t.internals.z:0);return a+s}function ol({sourceNode:e,targetNode:t,width:n,height:r,transform:o}){let i=_r(wr(e),wr(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-o[0]/o[2],y:-o[1]/o[2],width:n/o[2],height:r/o[2]};return zn(a,Er(i))>0}var Wy=({source:e,sourceHandle:t,target:n,targetHandle:r})=>`xy-edge__${e}${t||""}-${n}${r||""}`,qy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),il=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ie.error006()),t;let r=n.getEdgeId||Wy,o;return ei(e)?o={...e}:o={...e,id:r(e)},qy(o,t)?t:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,t.concat(o))};function Mr({sourceX:e,sourceY:t,targetX:n,targetY:r}){let[o,i,a,s]=pi({sourceX:e,sourceY:t,targetX:n,targetY:r});return[`M ${e},${t}L ${n},${r}`,o,i,a,s]}var Vs={[X.Left]:{x:-1,y:0},[X.Right]:{x:1,y:0},[X.Top]:{x:0,y:-1},[X.Bottom]:{x:0,y:1}},Yy=({source:e,sourcePosition:t=X.Bottom,target:n})=>t===X.Left||t===X.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Bs=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Gy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Xy({source:e,sourcePosition:t=X.Bottom,target:n,targetPosition:r=X.Top,center:o,offset:i,stepPosition:a}){let s=Vs[t],l=Vs[r],c={x:e.x+s.x*i,y:e.y+s.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=Yy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",h=f[u],g=[],m,x,b={x:0,y:0},k={x:0,y:0},[,,y,p]=pi({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(s[u]*l[u]===-1){u==="x"?(m=o.x??c.x+(d.x-c.x)*a,x=o.y??(c.y+d.y)/2):(m=o.x??(c.x+d.x)/2,x=o.y??c.y+(d.y-c.y)*a);let P=[{x:m,y:c.y},{x:m,y:d.y}],I=[{x:c.x,y:x},{x:d.x,y:x}];s[u]===h?g=u==="x"?P:I:g=u==="x"?I:P}else{let P=[{x:c.x,y:d.y}],I=[{x:d.x,y:c.y}];if(u==="x"?g=s.x===h?I:P:g=s.y===h?P:I,t===r){let w=Math.abs(e[u]-n[u]);if(w<=i){let S=Math.min(i-1,i-w);s[u]===h?b[u]=(c[u]>e[u]?-1:1)*S:k[u]=(d[u]>n[u]?-1:1)*S}}if(t!==r){let w=u==="x"?"y":"x",S=s[u]===l[w],C=c[w]>d[w],M=c[w]<d[w];(s[u]===1&&(!S&&C||S&&M)||s[u]!==1&&(!S&&M||S&&C))&&(g=u==="x"?P:I)}let E={x:c.x+b.x,y:c.y+b.y},A={x:d.x+k.x,y:d.y+k.y},L=Math.max(Math.abs(E.x-g[0].x),Math.abs(A.x-g[0].x)),$=Math.max(Math.abs(E.y-g[0].y),Math.abs(A.y-g[0].y));L>=$?(m=(E.x+A.x)/2,x=g[0].y):(m=g[0].x,x=(E.y+A.y)/2)}let v={x:c.x+b.x,y:c.y+b.y},_={x:d.x+k.x,y:d.y+k.y},N=[];for(let P of[e,v,...g,_,n]){let[I,E]=N.slice(-2);E&&Gy(I,E,P)&&N.pop(),N.push(P)}return[N,m,x,y,p]}function Zy(e,t,n,r){let o=Math.min(Bs(e,t)/2,Bs(t,n)/2,r),{x:i,y:a}=t;if(e.x===i&&i===n.x||e.y===a&&a===n.y)return`L${i} ${a}`;if(e.y===a){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+o*c},${a}Q ${i},${a} ${i},${a+o*d}`}let s=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${a+o*l}Q ${i},${a} ${i+o*s},${a}`}function Tn({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,borderRadius:a=5,centerX:s,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,h,g,m]=Xy({source:{x:e,y:t},sourcePosition:n,target:{x:r,y:o},targetPosition:i,center:{x:s,y:l},offset:c,stepPosition:d}),x=`M${f[0].x} ${f[0].y}`;for(let b=1;b<f.length-1;b++)x+=Zy(f[b-1],f[b],f[b+1],a);return x+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[x,u,h,g,m]}function Fs(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function al(e){let{sourceNode:t,targetNode:n}=e;if(!Fs(t)||!Fs(n))return null;let r=t.internals.handleBounds||js(t.handles),o=n.internals.handleBounds||js(n.handles),i=Ws(r?.source??[],e.sourceHandle),a=Ws(e.connectionMode===yt.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",Ie.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let s=i?.position||X.Bottom,l=a?.position||X.Top,c=xt(t,i,s),d=xt(n,a,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:s,targetPosition:l}}function js(e){if(!e)return null;let t=[],n=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?t.push(r):r.type==="target"&&n.push(r);return{source:t,target:n}}function xt(e,t,n=X.Left,r=!1){let o=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:a,height:s}=t??Re(e);if(r)return{x:o+a/2,y:i+s/2};switch(t?.position??n){case X.Top:return{x:o+a/2,y:i};case X.Right:return{x:o+a,y:i+s/2};case X.Bottom:return{x:o+a/2,y:i+s};case X.Left:return{x:o,y:i+s/2}}}function Ws(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Ir(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function sl(e,{id:t,defaultColor:n,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((a,s)=>([s.markerStart||r,s.markerEnd||o].forEach(l=>{if(l&&typeof l=="object"){let c=Ir(l,t);i.has(c)||(a.push({id:c,color:l.color||n,...l}),i.add(c))}}),a),[]).sort((a,s)=>a.id.localeCompare(s.id))}var ll=1e3,Ky=10,gi={nodeOrigin:[0,0],nodeExtent:nn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Uy={...gi,checkEquality:!0};function mi(e,t){let n={...e};for(let r in t)t[r]!==void 0&&(n[r]=t[r]);return n}function cl(e,t,n){let r=mi(gi,n);for(let o of e.values())if(o.parentId)xi(o,e,t,r);else{let i=Rn(o,r.nodeOrigin),a=$t(o.extent)?o.extent:r.nodeExtent,s=Tt(i,a,Re(o));o.internals.positionAbsolute=s}}function Qy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?n.push(i):o.type==="target"&&r.push(i)}return{source:n,target:r}}function yi(e){return e==="manual"}function Pr(e,t,n,r={}){let o=mi(Uy,r),i={i:0},a=new Map(t),s=o?.elevateNodesOnSelect&&!yi(o.zIndexMode)?ll:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=a.get(d.id);if(o.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Rn(d,o.nodeOrigin),h=$t(d.extent)?d.extent:o.nodeExtent,g=Tt(u,h,Re(d));f={...o.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:g,handleBounds:Qy(d,f),z:dl(d,s,o.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&xi(f,t,n,r,i),c||=d.selected??!1}return{nodesInitialized:l,hasSelectedNodes:c}}function Jy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function xi(e,t,n,r,o){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:s,zIndexMode:l}=mi(gi,r),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Jy(e,n),o&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++o.i,d.internals.z=d.internals.z+o.i*Ky),o&&d.internals.rootParentIndex!==void 0&&(o.i=d.internals.rootParentIndex);let f=i&&!yi(l)?ll:0,{x:u,y:h,z:g}=e0(e,d,a,s,f,l),{positionAbsolute:m}=e.internals,x=u!==m.x||h!==m.y;(x||g!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:x?{x:u,y:h}:m,z:g}})}function dl(e,t,n){let r=Ae(e.zIndex)?e.zIndex:0;return yi(n)?r:r+(e.selected?t:0)}function e0(e,t,n,r,o,i){let{x:a,y:s}=t.internals.positionAbsolute,l=Re(e),c=Rn(e,n),d=$t(e.extent)?Tt(c,e.extent,l):c,f=Tt({x:a+d.x,y:s+d.y},r,l);e.extent==="parent"&&(f=Js(f,l,t));let u=dl(e,o,i),h=t.internals.z??0;return{x:f.x,y:f.y,z:h>=u?h+1:u}}function Ar(e,t,n,r=[0,0]){let o=[],i=new Map;for(let a of e){let s=t.get(a.parentId);if(!s)continue;let l=i.get(a.parentId)?.expandedRect??on(s),c=oi(l,a.rect);i.set(a.parentId,{expandedRect:c,parent:s})}return i.size>0&&i.forEach(({expandedRect:a,parent:s},l)=>{let c=s.internals.positionAbsolute,d=Re(s),f=s.origin??r,u=a.x<c.x?Math.round(Math.abs(c.x-a.x)):0,h=a.y<c.y?Math.round(Math.abs(c.y-a.y)):0,g=Math.max(d.width,Math.round(a.width)),m=Math.max(d.height,Math.round(a.height)),x=(g-d.width)*f[0],b=(m-d.height)*f[1];(u>0||h>0||x||b)&&(o.push({id:l,type:"position",position:{x:s.position.x-u+x,y:s.position.y-h+b}}),n.get(l)?.forEach(k=>{e.some(y=>y.id===k.id)||o.push({id:k.id,type:"position",position:{x:k.position.x+u,y:k.position.y+h}})})),(d.width<a.width||d.height<a.height||u||h)&&o.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:g+(u?f[0]*u-x:0),height:m+(h?f[1]*h-b:0)}})}),o}function ul(e,t,n,r,o,i,a){let s=r?.querySelector(".xyflow__viewport"),l=!1;if(!s)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(s),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let h of e.values()){let g=t.get(h.id);if(!g)continue;if(g.hidden){t.set(g.id,{...g,internals:{...g.internals,handleBounds:void 0}}),l=!0;continue}let m=Nr(h.nodeElement),x=g.measured.width!==m.width||g.measured.height!==m.height;if(!!(m.width&&m.height&&(x||!g.internals.handleBounds||h.force))){let k=h.nodeElement.getBoundingClientRect(),y=$t(g.extent)?g.extent:i,{positionAbsolute:p}=g.internals;if(g.parentId&&g.extent==="parent"){let _=t.get(g.parentId);_&&(p=Js(p,m,_))}else y&&(p=Tt(p,y,m));let v={...g,measured:m,internals:{...g.internals,positionAbsolute:p,handleBounds:{source:$s("source",h.nodeElement,k,f,g.id),target:$s("target",h.nodeElement,k,f,g.id)}}};t.set(g.id,v),g.parentId&&xi(v,t,n,{nodeOrigin:o,zIndexMode:a}),l=!0,x&&(c.push({id:g.id,type:"dimensions",dimensions:m}),g.expandParent&&g.parentId&&u.push({id:g.id,parentId:g.parentId,rect:on(v,o)}))}}if(u.length>0){let h=Ar(u,t,n,o);c.push(...h)}return{changes:c,updatedInternals:l}}async function fl({delta:e,panZoom:t,transform:n,translateExtent:r,width:o,height:i}){if(!t||!e.x&&!e.y)return!1;let a=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[o,i]],r);return!!a&&(a.x!==n[0]||a.y!==n[1]||a.k!==n[2])}function qs(e,t,n,r,o,i){let a=o,s=r.get(a)||new Map;r.set(a,s.set(n,t)),a=`${o}-${e}`;let l=r.get(a)||new Map;if(r.set(a,l.set(n,t)),i){a=`${o}-${e}-${i}`;let c=r.get(a)||new Map;r.set(a,c.set(n,t))}}function bi(e,t,n){e.clear(),t.clear();for(let r of n){let{source:o,target:i,sourceHandle:a=null,targetHandle:s=null}=r,l={edgeId:r.id,source:o,target:i,sourceHandle:a,targetHandle:s},c=`${o}-${a}--${i}-${s}`,d=`${i}-${s}--${o}-${a}`;qs("source",l,d,e,o,a),qs("target",l,c,e,i,s),t.set(r.id,r)}}function hl(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:hl(n,t):!1}function Ys(e,t,n){let r=e;do{if(r?.matches?.(t))return!0;if(r===n)return!1;r=r?.parentElement}while(r);return!1}function t0(e,t,n,r,o){let i=new Map;for(let[a,s]of e)if((o?s.id===r:s.selected||s.id===r)&&(o||!s.parentId||!hl(s,e))&&(s.draggable||t&&typeof s.draggable>"u")){let c=e.get(a);c&&i.set(a,{id:a,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Go({nodeId:e,dragItems:t,nodeLookup:n,dragging:r=!0}){let o=[];for(let[a,s]of t){let l=n.get(a)?.internals.userNode;l&&o.push({...l,position:s.position,dragging:r})}if(!e)return[o[0],o];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:r}:o[0],o]}function n0({dragItems:e,snapGrid:t,x:n,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:n-o.distance.x,y:r-o.distance.y},a=an(i,t);return{x:a.x-i.x,y:a.y-i.y}}function pl({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:r,onDragStop:o}){let i={x:null,y:null},a=0,s=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,h=!1,g=!1,m=null;function x({noDragClassName:k,handleSelector:y,domNode:p,isSelectable:v,nodeId:_,nodeClickDistance:N=0}){u=we(p);function P({x:L,y:$}){let{nodeLookup:w,nodeExtent:S,snapGrid:C,snapToGrid:M,nodeOrigin:D,onNodeDrag:T,onSelectionDrag:F,onError:B,updateNodePositions:q}=t();i={x:L,y:$};let J=!1,G=s.size>1,ee=G&&S?Ko(rn(s)):null,re=G&&M?n0({dragItems:s,snapGrid:C,x:L,y:$}):null;for(let[U,V]of s){if(!w.has(U))continue;let Y={x:L-V.distance.x,y:$-V.distance.y};M&&(Y=re?{x:Math.round(Y.x+re.x),y:Math.round(Y.y+re.y)}:an(Y,C));let ne=null;if(G&&S&&!V.extent&&ee){let{positionAbsolute:K}=V.internals,ie=K.x-ee.x+S[0][0],ae=K.x+V.measured.width-ee.x2+S[1][0],ce=K.y-ee.y+S[0][1],be=K.y+V.measured.height-ee.y2+S[1][1];ne=[[ie,ce],[ae,be]]}let{position:te,positionAbsolute:Z}=ri({nodeId:U,nextPosition:Y,nodeLookup:w,nodeExtent:ne||S,nodeOrigin:D,onError:B});J=J||V.position.x!==te.x||V.position.y!==te.y,V.position=te,V.internals.positionAbsolute=Z}if(g=g||J,!!J&&(q(s,!0),m&&(r||T||!_&&F))){let[U,V]=Go({nodeId:_,dragItems:s,nodeLookup:w});r?.(m,s,U,V),T?.(m,U,V),_||F?.(m,V)}}async function I(){if(!d)return;let{transform:L,panBy:$,autoPanSpeed:w,autoPanOnNodeDrag:S}=t();if(!S){l=!1,cancelAnimationFrame(a);return}let[C,M]=kr(c,d,w);(C!==0||M!==0)&&(i.x=(i.x??0)-C/L[2],i.y=(i.y??0)-M/L[2],await $({x:C,y:M})&&P(i)),a=requestAnimationFrame(I)}function E(L){let{nodeLookup:$,multiSelectionActive:w,nodesDraggable:S,transform:C,snapGrid:M,snapToGrid:D,selectNodesOnDrag:T,onNodeDragStart:F,onSelectionDragStart:B,unselectNodesAndEdges:q}=t();f=!0;let J=!!_&&!w&&!$.get(_)?.selected;(!T||!v)&&!w&&_&&($.get(_)?.selected||q()),v&&T&&_&&e?.(_);let G=On(L.sourceEvent,{transform:C,snapGrid:M,snapToGrid:D,containerBounds:d});if(i=G,s=t0($,S,G,_,J),s.size>0&&(n||F||!_&&B)){let[ee,re]=Go({nodeId:_,dragItems:s,nodeLookup:$});n?.(L.sourceEvent,s,ee,re),F?.(L.sourceEvent,ee,re),_||B?.(L.sourceEvent,re)}}let A=bo().clickDistance(N).on("start",L=>{let{domNode:$,nodeDragThreshold:w,transform:S,snapGrid:C,snapToGrid:M}=t();d=$?.getBoundingClientRect()||null,h=!1,g=!1,m=L.sourceEvent,w===0&&E(L),i=On(L.sourceEvent,{transform:S,snapGrid:C,snapToGrid:M,containerBounds:d}),c=Oe(L.sourceEvent,d)}).on("drag",L=>{let{autoPanOnNodeDrag:$,transform:w,snapGrid:S,snapToGrid:C,nodeDragThreshold:M,nodeLookup:D}=t(),T=On(L.sourceEvent,{transform:w,snapGrid:S,snapToGrid:C,containerBounds:d});if(m=L.sourceEvent,(L.sourceEvent.type==="touchmove"&&L.sourceEvent.touches.length>1||_&&!D.has(_))&&(h=!0),!h){if(!l&&$&&f&&(l=!0,I()),!f){let F=Oe(L.sourceEvent,d),B=F.x-c.x,q=F.y-c.y;Math.sqrt(B*B+q*q)>M&&E(L)}(i.x!==T.xSnapped||i.y!==T.ySnapped)&&s&&f&&(c=Oe(L.sourceEvent,d),P(T))}}).on("end",L=>{if(!f||h){h&&s.size>0&&t().updateNodePositions(s,!1);return}if(l=!1,f=!1,cancelAnimationFrame(a),s.size>0){let{nodeLookup:$,updateNodePositions:w,onNodeDragStop:S,onSelectionDragStop:C}=t();if(g&&(w(s,!1),g=!1),o||S||!_&&C){let[M,D]=Go({nodeId:_,dragItems:s,nodeLookup:$,dragging:!1});o?.(L.sourceEvent,s,M,D),S?.(L.sourceEvent,M,D),_||C?.(L.sourceEvent,D)}}}).filter(L=>{let $=L.target;return!L.button&&(!k||!Ys($,`.${k}`,p))&&(!y||Ys($,y,p))});u.call(A)}function b(){u?.on(".drag",null)}return{update:x,destroy:b}}function r0(e,t,n){let r=[],o={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())zn(o,on(i))>0&&r.push(i);return r}var o0=250;function i0(e,t,n,r){let o=[],i=1/0,a=r0(e,n,t+o0);for(let s of a){let l=[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]];for(let c of l){if(r.nodeId===c.nodeId&&r.type===c.type&&r.id===c.id)continue;let{x:d,y:f}=xt(s,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(o=[{...c,x:d,y:f}],i=u):u===i&&o.push({...c,x:d,y:f}))}}if(!o.length)return null;if(o.length>1){let s=r.type==="source"?"target":"source";return o.find(l=>l.type===s)??o[0]}return o[0]}function gl(e,t,n,r,o,i=!1){let a=r.get(e);if(!a)return null;let s=o==="strict"?a.internals.handleBounds?.[t]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],l=(n?s?.find(c=>c.id===n):s?.[0])??null;return l&&i?{...l,...xt(a,l,l.position,!0)}:l}function ml(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function a0(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var yl=()=>!0;function s0(e,{connectionMode:t,connectionRadius:n,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:a,domNode:s,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:h,onConnectStart:g,onConnect:m,onConnectEnd:x,isValidConnection:b=yl,onReconnectEnd:k,updateConnection:y,getTransform:p,getFromHandle:v,autoPanSpeed:_,dragThreshold:N=1,handleDomNode:P}){let I=ui(e.target),E=0,A,{x:L,y:$}=Oe(e),w=ml(i,P),S=s?.getBoundingClientRect(),C=!1;if(!S||!w)return;let M=gl(o,w,r,l,t);if(!M)return;let D=Oe(e,S),T=!1,F=null,B=!1,q=null;function J(){if(!d||!S)return;let[te,Z]=kr(D,S,_);u({x:te,y:Z}),E=requestAnimationFrame(J)}let G={...M,nodeId:o,type:w,position:M.position},ee=l.get(o),U={inProgress:!0,isValid:null,from:xt(ee,G,X.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ee,to:D,toHandle:null,toPosition:Ts[G.position],toNode:null,pointer:D};function V(){C=!0,y(U),g?.(e,{nodeId:o,handleId:r,handleType:w})}N===0&&V();function Y(te){if(!C){let{x:be,y:Je}=Oe(te),je=be-L,We=Je-$;if(!(je*je+We*We>N*N))return;V()}if(!v()||!G){ne(te);return}let Z=p();D=Oe(te,S),A=i0(sn(D,Z,!1,[1,1]),n,l,G),T||(J(),T=!0);let K=xl(te,{handle:A,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:a?"target":"source",isValidConnection:b,doc:I,lib:c,flowId:f,nodeLookup:l});q=K.handleDomNode,F=K.connection,B=a0(!!A,K.isValid);let ie=l.get(o),ae=ie?xt(ie,G,X.Left,!0):U.from,ce={...U,from:ae,isValid:B,to:K.toHandle&&B?Lt({x:K.toHandle.x,y:K.toHandle.y},Z):D,toHandle:K.toHandle,toPosition:B&&K.toHandle?K.toHandle.position:Ts[G.position],toNode:K.toHandle?l.get(K.toHandle.nodeId):null,pointer:D};y(ce),U=ce}function ne(te){if(!("touches"in te&&te.touches.length>0)){if(C){(A||q)&&F&&B&&m?.(F);let{inProgress:Z,...K}=U,ie={...K,toPosition:U.toHandle?U.toPosition:null};x?.(te,ie),i&&k?.(te,ie)}h(),cancelAnimationFrame(E),T=!1,B=!1,F=null,q=null,I.removeEventListener("mousemove",Y),I.removeEventListener("mouseup",ne),I.removeEventListener("touchmove",Y),I.removeEventListener("touchend",ne)}}I.addEventListener("mousemove",Y),I.addEventListener("mouseup",ne),I.addEventListener("touchmove",Y),I.addEventListener("touchend",ne)}function xl(e,{handle:t,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:i,doc:a,lib:s,flowId:l,isValidConnection:c=yl,nodeLookup:d}){let f=i==="target",u=t?a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:h,y:g}=Oe(e),m=a.elementFromPoint(h,g),x=m?.classList.contains(`${s}-flow__handle`)?m:u,b={handleDomNode:x,isValid:!1,connection:null,toHandle:null};if(x){let k=ml(void 0,x),y=x.getAttribute("data-nodeid"),p=x.getAttribute("data-handleid"),v=x.classList.contains("connectable"),_=x.classList.contains("connectableend");if(!y||!k)return b;let N={source:f?y:r,sourceHandle:f?p:o,target:f?r:y,targetHandle:f?o:p};b.connection=N;let I=v&&_&&(n===yt.Strict?f&&k==="source"||!f&&k==="target":y!==r||p!==o);b.isValid=I&&c(N),b.toHandle=gl(y,k,p,d,n,!0)}return b}var Or={onPointerDown:s0,isValid:xl};function bl({domNode:e,panZoom:t,getTransform:n,getViewScale:r}){let o=we(e);function i({translateExtent:s,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:h=!1}){let g=y=>{if(y.sourceEvent.type!=="wheel"||!t)return;let p=n(),v=y.sourceEvent.ctrlKey&&ln()?10:1,_=-y.sourceEvent.deltaY*(y.sourceEvent.deltaMode===1?.05:y.sourceEvent.deltaMode?1:.002)*d,N=p[2]*Math.pow(2,_*v);t.scaleTo(N)},m=[0,0],x=y=>{(y.sourceEvent.type==="mousedown"||y.sourceEvent.type==="touchstart")&&(m=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY])},b=y=>{let p=n();if(y.sourceEvent.type!=="mousemove"&&y.sourceEvent.type!=="touchmove"||!t)return;let v=[y.sourceEvent.clientX??y.sourceEvent.touches[0].clientX,y.sourceEvent.clientY??y.sourceEvent.touches[0].clientY],_=[v[0]-m[0],v[1]-m[1]];m=v;let N=r()*Math.max(p[2],Math.log(p[2]))*(h?-1:1),P={x:p[0]-_[0]*N,y:p[1]-_[1]*N},I=[[0,0],[l,c]];t.setViewportConstrained({x:P.x,y:P.y,zoom:p[2]},I,s)},k=Yo().on("start",x).on("zoom",f?b:null).on("zoom.wheel",u?g:null);o.call(k,{})}function a(){o.on("zoom",null)}return{update:i,destroy:a,pointer:ke}}var Rr=e=>({x:e.x,y:e.y,zoom:e.k}),Xo=({x:e,y:t,zoom:n})=>An.translate(e,t).scale(n),mt=(e,t)=>e.target.closest(`.${t}`),wl=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),l0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Zo=(e,t=0,n=l0,r=()=>{})=>{let o=typeof t=="number"&&t>0;return o||r(),o?e.transition().duration(t).ease(n).on("end",r):e},vl=e=>{let t=e.ctrlKey&&ln()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function c0({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:s,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(mt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&a){let x=ke(d),b=vl(d),k=f*Math.pow(2,b);r.scaleTo(n,k,x,d);return}let u=d.deltaMode===1?20:1,h=o===ct.Vertical?0:d.deltaX*u,g=o===ct.Horizontal?0:d.deltaY*u;!ln()&&d.shiftKey&&o!==ct.Vertical&&(h=d.deltaY*u,g=0),r.translateBy(n,-(h/f)*i,-(g/f)*i,{internal:!0});let m=Rr(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,m):(e.isPanScrolling=!0,s?.(d,m)),e.panScrollTimeout=setTimeout(()=>{c?.(d,m),e.isPanScrolling=!1},150)}}function d0({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(r,o){let i=r.type==="wheel",a=!t&&i&&!r.ctrlKey,s=mt(r,e);if(r.ctrlKey&&i&&s&&r.preventDefault(),a||s)return null;r.preventDefault(),n.call(this,r,o)}}function u0({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return r=>{if(r.sourceEvent?.internal)return;let o=Rr(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(r.sourceEvent,o)}}function f0({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(n&&wl(t,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,Rr(i.transform))}}function h0({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&wl(t,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let s=Rr(a.transform);e.prevViewport=s,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(a.sourceEvent,s)},n?150:0)}}}function p0({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:s,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let h=t||n,g=r&&u.ctrlKey,m=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(mt(u,`${d}-flow__node`)||mt(u,`${d}-flow__edge`)||mt(u,`${d}-flow__selection`)||mt(u,`${d}-flow__nodesselection`)))return!0;if(!o&&!h&&!i&&!a&&!r||s||f&&!m||mt(u,l)&&m||mt(u,c)&&(!m||i&&m&&!t)||!r&&u.ctrlKey&&m)return!1;if(!r&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!h&&!i&&!g&&m||!o&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(o)&&!o.includes(u.button)&&u.type==="mousedown")return!1;let x=Array.isArray(o)&&o.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||m||e)&&x}}function kl({domNode:e,minZoom:t,maxZoom:n,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:s,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver($=>{let w=$[0];w?.contentRect&&(f=[[0,0],[w.contentRect.width,w.contentRect.height]])}):null;u?.observe(e);let h=Yo().extent(()=>f).scaleExtent([t,n]).translateExtent(r),g=we(e).call(h);p({x:o.x,y:o.y,zoom:tn(o.zoom,t,n)},[[0,0],[d.width,d.height]],r);let m=g.on("wheel.zoom"),x=g.on("dblclick.zoom");h.wheelDelta(vl);async function b($,w){return g?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).transform(Zo(g,w?.duration,w?.ease,()=>S(!0)),$)}):!1}function k({noWheelClassName:$,noPanClassName:w,onPaneContextMenu:S,userSelectionActive:C,panOnScroll:M,panOnDrag:D,panOnScrollMode:T,panOnScrollSpeed:F,preventScrolling:B,zoomOnPinch:q,zoomOnScroll:J,zoomOnDoubleClick:G,panActivationKeyPressed:ee=!1,zoomActivationKeyPressed:re,lib:U,onTransformChange:V,connectionInProgress:Y,paneClickDistance:ne,selectionOnDrag:te}){C&&!c.isZoomingOrPanning&&h.on("zoom",null);let Z=M&&!re&&!C;h.clickDistance(te?1/0:!Ae(ne)||ne<0?0:ne);let K=Z?c0({zoomPanValues:c,noWheelClassName:$,d3Selection:g,d3Zoom:h,panOnScrollMode:T,panOnScrollSpeed:F,zoomOnPinch:q,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:s}):d0({noWheelClassName:$,preventScrolling:B,d3ZoomHandler:m});g.on("wheel.zoom",K,{passive:!1});let ie=u0({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:a});h.on("start",ie);let ae=f0({zoomPanValues:c,panOnDrag:D,onPaneContextMenu:!!S,onPanZoom:i,onTransformChange:V});h.on("zoom",ae);let ce=h0({zoomPanValues:c,panOnDrag:D,panOnScroll:M,onPaneContextMenu:S,onPanZoomEnd:s,onDraggingChange:l});h.on("end",ce);let be=p0({panActivationKeyPressed:ee,zoomActivationKeyPressed:re,panOnDrag:D,zoomOnScroll:J,panOnScroll:M,zoomOnDoubleClick:G,zoomOnPinch:q,userSelectionActive:C,noPanClassName:w,noWheelClassName:$,lib:U,connectionInProgress:Y});h.filter(be),G?g.on("dblclick.zoom",x):g.on("dblclick.zoom",null)}function y(){h.on("zoom",null),u?.disconnect()}async function p($,w,S){let C=Xo($),M=h?.constrain()(C,w,S);return M&&await b(M),M}async function v($,w){let S=Xo($);return await b(S,w),S}function _($){if(g){let w=Xo($),S=g.property("__zoom");(S.k!==$.zoom||S.x!==$.x||S.y!==$.y)&&h?.transform(g,w,null,{sync:!0})}}function N(){let $=g?qo(g.node()):{x:0,y:0,k:1};return{x:$.x,y:$.y,zoom:$.k}}async function P($,w){return g?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).scaleTo(Zo(g,w?.duration,w?.ease,()=>S(!0)),$)}):!1}async function I($,w){return g?new Promise(S=>{h?.interpolate(w?.interpolate==="linear"?Zt:Kt).scaleBy(Zo(g,w?.duration,w?.ease,()=>S(!0)),$)}):!1}function E($){h?.scaleExtent($)}function A($){h?.translateExtent($)}function L($){let w=!Ae($)||$<0?0:$;h?.clickDistance(w)}return{update:k,destroy:y,setViewport:v,setViewportConstrained:p,getViewport:N,scaleTo:P,scaleBy:I,setScaleExtent:E,setTranslateExtent:A,syncViewport:_,setClickDistance:L}}var bt;(function(e){e.Line="line",e.Handle="handle"})(bt||(bt={}));function g0({width:e,prevWidth:t,height:n,prevHeight:r,affectsX:o,affectsY:i}){let a=e-t,s=n-r,l=[a>0?1:a<0?-1:0,s>0?1:s<0?-1:0];return a&&o&&(l[0]=l[0]*-1),s&&i&&(l[1]=l[1]*-1),l}function Gs(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:r,affectsY:o}}function pt(e,t){return Math.max(0,t-e)}function gt(e,t){return Math.max(0,e-t)}function br(e,t,n){return Math.max(0,t-e,e-n)}function Xs(e,t){return e?!t:t}function m0(e,t,n,r,o,i,a,s){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:h,ySnapped:g}=n,{minWidth:m,maxWidth:x,minHeight:b,maxHeight:k}=r,{x:y,y:p,width:v,height:_,aspectRatio:N}=e,P=Math.floor(d?h-e.pointerX:0),I=Math.floor(f?g-e.pointerY:0),E=v+(l?-P:P),A=_+(c?-I:I),L=-i[0]*v,$=-i[1]*_,w=br(E,m,x),S=br(A,b,k);if(a){let D=0,T=0;l&&P<0?D=pt(y+P+L,a[0][0]):!l&&P>0&&(D=gt(y+E+L,a[1][0])),c&&I<0?T=pt(p+I+$,a[0][1]):!c&&I>0&&(T=gt(p+A+$,a[1][1])),w=Math.max(w,D),S=Math.max(S,T)}if(s){let D=0,T=0;l&&P>0?D=gt(y+P,s[0][0]):!l&&P<0&&(D=pt(y+E,s[1][0])),c&&I>0?T=gt(p+I,s[0][1]):!c&&I<0&&(T=pt(p+A,s[1][1])),w=Math.max(w,D),S=Math.max(S,T)}if(o){if(d){let D=br(E/N,b,k)*N;if(w=Math.max(w,D),a){let T=0;!l&&!c||l&&!c&&u?T=gt(p+$+E/N,a[1][1])*N:T=pt(p+$+(l?P:-P)/N,a[0][1])*N,w=Math.max(w,T)}if(s){let T=0;!l&&!c||l&&!c&&u?T=pt(p+E/N,s[1][1])*N:T=gt(p+(l?P:-P)/N,s[0][1])*N,w=Math.max(w,T)}}if(f){let D=br(A*N,m,x)/N;if(S=Math.max(S,D),a){let T=0;!l&&!c||c&&!l&&u?T=gt(y+A*N+L,a[1][0])/N:T=pt(y+(c?I:-I)*N+L,a[0][0])/N,S=Math.max(S,T)}if(s){let T=0;!l&&!c||c&&!l&&u?T=pt(y+A*N,s[1][0])/N:T=gt(y+(c?I:-I)*N,s[0][0])/N,S=Math.max(S,T)}}}I=I+(I<0?S:-S),P=P+(P<0?w:-w),o&&(u?E>A*N?I=(Xs(l,c)?-P:P)/N:P=(Xs(l,c)?-I:I)*N:d?(I=P/N,c=l):(P=I*N,l=c));let C=l?y+P:y,M=c?p+I:p;return{width:v+(l?-P:P),height:_+(c?-I:I),x:i[0]*P*(l?-1:1)+C,y:i[1]*I*(c?-1:1)+M}}var _l={width:0,height:0,x:0,y:0},y0={..._l,pointerX:0,pointerY:0,aspectRatio:1};function x0(e,t,n){let r=t.position.x+e.position.x,o=t.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,s=n[0]*i,l=n[1]*a;return[[r-s,o-l],[r+i-s,o+a-l]]}function El({domNode:e,nodeId:t,getStoreItems:n,onChange:r,onEnd:o}){let i=we(e),a={controlDirection:Gs("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function s({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:g,onResizeEnd:m,shouldResize:x}){let b={..._l},k={...y0};a={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Gs(c)};let y,p=null,v=[],_,N,P,I=bo().on("start",E=>{let{nodeLookup:A,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,paneDomNode:C}=n();if(y=A.get(t),!y)return;p=C?.getBoundingClientRect()??null;let{xSnapped:M,ySnapped:D}=On(E.sourceEvent,{transform:L,snapGrid:$,snapToGrid:w,containerBounds:p});b={width:y.measured.width??0,height:y.measured.height??0,x:y.position.x??0,y:y.position.y??0},k={...b,pointerX:M,pointerY:D,aspectRatio:b.width/b.height},_=void 0,N=$t(y.extent)?y.extent:void 0,y.parentId&&(y.extent==="parent"||y.expandParent)&&(_=A.get(y.parentId)),_&&y.extent==="parent"&&(N=[[0,0],[_.measured.width,_.measured.height]]),v=[],P=void 0;for(let[T,F]of A)if(F.parentId===t&&(v.push({id:T,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let B=x0(F,y,F.origin??S);P?P=[[Math.min(B[0][0],P[0][0]),Math.min(B[0][1],P[0][1])],[Math.max(B[1][0],P[1][0]),Math.max(B[1][1],P[1][1])]]:P=B}h?.(E,{...b})}).on("drag",E=>{let{transform:A,snapGrid:L,snapToGrid:$,nodeOrigin:w}=n(),S=On(E.sourceEvent,{transform:A,snapGrid:L,snapToGrid:$,containerBounds:p}),C=[];if(!y)return;let{x:M,y:D,width:T,height:F}=b,B={},q=y.origin??w,{width:J,height:G,x:ee,y:re}=m0(k,a.controlDirection,S,a.boundaries,a.keepAspectRatio,q,N,P),U=J!==T,V=G!==F,Y=ee!==M&&U,ne=re!==D&&V;if(!Y&&!ne&&!U&&!V)return;let te={prevValues:{...b},startX:k.x,startY:k.y,childNodes:v.map(ae=>({...ae,position:{...ae.position}}))};if((Y||ne||q[0]===1||q[1]===1)&&(B.x=Y?ee:b.x,B.y=ne?re:b.y,b.x=B.x,b.y=B.y,v.length>0)){let ae=ee-M,ce=re-D;for(let be of v)be.position={x:be.position.x-ae+q[0]*(J-T),y:be.position.y-ce+q[1]*(G-F)},C.push(be)}if((U||V)&&(B.width=U&&(!a.resizeDirection||a.resizeDirection==="horizontal")?J:b.width,B.height=V&&(!a.resizeDirection||a.resizeDirection==="vertical")?G:b.height,b.width=B.width,b.height=B.height),_&&y.expandParent){let ae=q[0]*(B.width??0);B.x&&B.x<ae&&(b.x=ae,k.x=k.x-(B.x-ae));let ce=q[1]*(B.height??0);B.y&&B.y<ce&&(b.y=ce,k.y=k.y-(B.y-ce))}let Z=g0({width:b.width,prevWidth:T,height:b.height,prevHeight:F,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),K={...b,direction:Z};if(x?.(E,K)===!1){b=te.prevValues,k.x=te.startX,k.y=te.startY,v.forEach((ae,ce)=>{ae.position=te.childNodes[ce].position});return}g?.(E,K),r(B,C)}).on("end",E=>{m?.(E,{...b}),o?.({...b})});i.call(I)}function l(){i.on(".drag",null)}return{update:s,destroy:l}}var Ll=Ee(require("react"),1),$l=Ee(Ol(),1);var zl={},Rl=e=>{let t,n=new Set,r=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let h=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(g=>g(t,h))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(zl.env?zl.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(r,o,l);return l},Dl=e=>e?Rl(e):Rl;var{useDebugValue:T0}=Ll.default,{useSyncExternalStoreWithSelector:L0}=$l.default,$0=e=>e;function vi(e,t=$0,n){let r=L0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return T0(r),r}var Tl=(e,t)=>{let n=Dl(e),r=(o,i=t)=>vi(n,o,i);return Object.assign(r,n),r},Hl=(e,t)=>e?Tl(e,t):Tl;function he(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[r,o]of e)if(!Object.is(o,t.get(r)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n)if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.is(e[r],t[r]))return!1;return!0}var fc=require("react-dom"),$r=(0,z.createContext)(null),H0=$r.Provider,hc=Ie.error001("react");function le(e,t){let n=(0,z.useContext)($r);if(n===null)throw new Error(hc);return vi(n,e,t)}function fe(){let e=(0,z.useContext)($r);if(e===null)throw new Error(hc);return(0,z.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Vl={display:"none"},V0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},pc="react-flow__node-desc",gc="react-flow__edge-desc",B0="react-flow__aria-live",F0=e=>e.ariaLiveMessage,j0=e=>e.ariaLabelConfig;function W0({rfId:e}){let t=le(F0);return(0,R.jsx)("div",{id:`${B0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:V0,children:t})}function q0({rfId:e,disableKeyboardA11y:t}){let n=le(j0);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("div",{id:`${pc}-${e}`,style:Vl,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,R.jsx)("div",{id:`${gc}-${e}`,style:Vl,children:n["edge.a11yDescription.default"]}),!t&&(0,R.jsx)(W0,{rfId:e})]})}var Hr=(0,z.forwardRef)(({position:e="top-left",children:t,className:n,style:r,...o},i)=>{let a=`${e}`.split("-");return(0,R.jsx)("div",{className:pe(["react-flow__panel",n,...a]),style:r,ref:i,...o,children:t})});Hr.displayName="Panel";var Bl="https://reactflow.dev?utm_source=attribution";function Y0({proOptions:e,position:t="bottom-right"}){return(0,z.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,R.jsx)(Hr,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Bl}`,children:(0,R.jsx)("a",{href:Bl,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var G0=e=>{let t=[],n=[];for(let[,r]of e.nodeLookup)r.selected&&t.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&n.push(r);return{selectedNodes:t,selectedEdges:n}},Dr=e=>e.id;function X0(e,t){return he(e.selectedNodes.map(Dr),t.selectedNodes.map(Dr))&&he(e.selectedEdges.map(Dr),t.selectedEdges.map(Dr))}function Z0({onSelectionChange:e}){let t=fe(),{selectedNodes:n,selectedEdges:r}=le(G0,X0);return(0,z.useEffect)(()=>{let o={nodes:n,edges:r};e?.(o),t.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[n,r,e]),null}var K0=e=>!!e.onSelectionChangeHandlers;function U0({onSelectionChange:e}){let t=le(K0);return e||t?(0,R.jsx)(Z0,{onSelectionChange:e}):null}var mc=[0,0],Q0={x:0,y:0,zoom:1},J0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Fl=[...J0,"rfId"],ex=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),jl={translateExtent:nn,nodeOrigin:mc,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function tx(e){let{setNodes:t,setEdges:n,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:a,reset:s,setDefaultNodesAndEdges:l}=le(ex,he),c=fe();(0,z.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=jl,s()}),[]);let d=(0,z.useRef)(jl);return(0,z.useEffect)(()=>{for(let f of Fl){let u=e[f],h=d.current[f];u!==h&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?r(u):f==="maxZoom"?o(u):f==="translateExtent"?i(u):f==="nodeExtent"?a(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:nl(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Fl.map(f=>e[f])),null}function Wl(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function nx(e){let[t,n]=(0,z.useState)(e==="system"?null:e);return(0,z.useEffect)(()=>{if(e!=="system"){n(e);return}let r=Wl(),o=()=>n(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),t!==null?t:Wl()?.matches?"dark":"light"}var ql=typeof document<"u"?document:null;function Ln(e=null,t={target:ql,actInsideInputWithModifier:!0}){let[n,r]=(0,z.useState)(!1),o=(0,z.useRef)(!1),i=(0,z.useRef)(new Set([])),[a,s]=(0,z.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,z.useEffect)(()=>{let l=t?.target??ql,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=h=>{if(o.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!o.current||o.current&&!c)&&fi(h))return!1;let m=Gl(h.code,s);if(i.current.add(h[m]),Yl(a,i.current,!1)){let x=h.composedPath?.()?.[0]||h.target,b=x?.nodeName==="BUTTON"||x?.nodeName==="A";t.preventDefault!==!1&&(o.current||!b)&&h.preventDefault(),r(!0)}},f=h=>{let g=Gl(h.code,s);Yl(a,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(h[g]),h.key==="Meta"&&i.current.clear(),o.current=!1},u=()=>{i.current.clear(),r(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,r]),n}function Yl(e,t,n){return e.filter(r=>n||r.length===t.size).some(r=>r.every(o=>t.has(o)))}function Gl(e,t){return t.includes(e)?"code":"key"}var rx=()=>{let e=fe();return(0,z.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[r,o,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:t.x??r,y:t.y??o,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,r]=e.getState().transform;return{x:t,y:n,zoom:r}},setCenter:async(t,n,r)=>e.getState().setCenter(t,n,r),fitBounds:async(t,n)=>{let{width:r,height:o,minZoom:i,maxZoom:a,panZoom:s}=e.getState(),l=Dn(t,r,o,i,a,n?.padding??.1);return s?(await s.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:a}=e.getState();if(!a)return t;let{x:s,y:l}=a.getBoundingClientRect(),c={x:t.x-s,y:t.y-l},d=n.snapGrid??o,f=n.snapToGrid??i;return sn(c,r,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:r}=e.getState();if(!r)return t;let{x:o,y:i}=r.getBoundingClientRect(),a=Lt(t,n);return{x:a.x+o,y:a.y+i}}}),[])};function yc(e,t){let n=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let a=r.get(i.id);a?a.push(i):r.set(i.id,[i])}for(let i of t){let a=r.get(i.id);if(!a){n.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){n.push({...a[0].item});continue}let s={...i};for(let l of a)ox(l,s);n.push(s)}return o.length&&o.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function ox(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function Ni(e,t){return yc(e,t)}function ix(e,t){return yc(e,t)}function Ht(e,t){return{id:e,type:"select",selected:t}}function dn(e,t=new Set){let n=[];for(let[r,o]of e){let i=t.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&n.push(Ht(o.id,i))}return n}function Xl({items:e=[],lookup:t}){let n=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let a=t.get(i.id),s=a?.internals?.userNode??a;s!==void 0&&s!==i&&n.push({id:i.id,item:i,type:"replace"}),s===void 0&&n.push({item:i,type:"add",index:o})}for(let[o]of t)r.get(o)===void 0&&n.push({id:o,type:"remove"});return n}function Zl(e){return{id:e.id,type:"remove"}}var ax=ai("React Flow","https://reactflow.dev/");function sx(e,t,n={}){return il(e,t,{...n,onError:n.onError??ax})}var Kl=e=>Zs(e),lx=e=>ei(e);function xc(e){return(0,z.forwardRef)(e)}var bc=typeof window<"u"?z.useLayoutEffect:z.useEffect;function Ul(e){let[t,n]=(0,z.useState)(BigInt(0)),[r]=(0,z.useState)(()=>cx(()=>n(o=>o+BigInt(1))));return bc(()=>{let o=r.get();o.length&&(e(o),r.reset())},[t]),r}function cx(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var wc=(0,z.createContext)(null);function dx({children:e}){let t=fe(),n=(0,z.useCallback)(s=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:h,onNodesChangeMiddlewareMap:g}=t.getState(),m=l;for(let b of s)m=typeof b=="function"?b(m):b;let x=Xl({items:m,lookup:u});for(let b of g.values())x=b(x);d&&c(m),x.length>0?f?.(x):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:k,setNodes:y}=t.getState();b&&y(k)})},[]),r=Ul(n),o=(0,z.useCallback)(s=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),h=l;for(let g of s)h=typeof g=="function"?g(h):g;d?c(h):f&&f(Xl({items:h,lookup:u}))},[]),i=Ul(o),a=(0,z.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,R.jsx)(wc.Provider,{value:a,children:e})}function ux(){let e=(0,z.useContext)(wc);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var fx=e=>!!e.panZoom;function $n(){let e=rx(),t=fe(),n=ux(),r=le(fx),o=(0,z.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),a=f=>{n.nodeQueue.push(f)},s=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState(),g=Kl(f)?f:u.get(f.id),m=g.parentId?li(g.position,g.measured,g.parentId,u,h):g.position,x={...g,position:m,width:g.measured?.width??g.width,height:g.measured?.height??g.height};return on(x,g.parentId?void 0:h)},c=(f,u,h={replace:!1})=>{a(g=>g.map(m=>{if(m.id===f){let x=typeof u=="function"?u(m):u;return h.replace&&Kl(x)?x:{...m,...x}}return m}))},d=(f,u,h={replace:!1})=>{s(g=>g.map(m=>{if(m.id===f){let x=typeof u=="function"?u(m):u;return h.replace&&lx(x)?x:{...m,...x}}return m}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:a,setEdges:s,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(h=>[...h,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(h=>[...h,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:h}=t.getState(),[g,m,x]=h;return{nodes:f.map(b=>({...b})),edges:u.map(b=>({...b})),viewport:{x:g,y:m,zoom:x}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:h,edges:g,onNodesDelete:m,onEdgesDelete:x,triggerNodeChanges:b,triggerEdgeChanges:k,onDelete:y,onBeforeDelete:p}=t.getState(),{nodes:v,edges:_}=await Qs({nodesToRemove:f,edgesToRemove:u,nodes:h,edges:g,onBeforeDelete:p}),N=_.length>0,P=v.length>0;if(N){let I=_.map(Zl);x?.(_),k(I)}if(P){let I=v.map(Zl);m?.(v),b(I)}return(P||N)&&y?.({nodes:v,edges:_}),{deletedNodes:v,deletedEdges:_}},getIntersectingNodes:(f,u=!0,h)=>{let g=ii(f),m=g?f:l(f),x=h!==void 0;if(!m)return[];let{nodeOrigin:b}=t.getState();return(h||t.getState().nodes).filter(k=>{let y=t.getState().nodeLookup.get(k.id);if(y&&!g&&(k.id===f.id||!y.internals.positionAbsolute))return!1;let p=on(x?k:y,b),v=zn(p,m);return u&&v>0||v>=p.width*p.height||v>=m.width*m.height})},isNodeIntersecting:(f,u,h=!0)=>{let m=ii(f)?f:l(f);if(!m)return!1;let x=zn(m,u);return h&&x>0||x>=u.width*u.height||x>=m.width*m.height},updateNode:c,updateNodeData:(f,u,h={replace:!1})=>{c(f,g=>{let m=typeof u=="function"?u(g):u;return h.replace?{...g,data:m}:{...g,data:{...g.data,...m}}},h)},updateEdge:d,updateEdgeData:(f,u,h={replace:!1})=>{d(f,g=>{let m=typeof u=="function"?u(g):u;return h.replace?{...g,data:m}:{...g,data:{...g.data,...m}}},h)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState();return ni(f,{nodeLookup:u,nodeOrigin:h})},getHandleConnections:({type:f,id:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??tl();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(h=>[...h]),u.promise}}},[]);return(0,z.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var Ql=e=>e.selected,hx=typeof window<"u"?window:void 0;function px({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=fe(),{deleteElements:r}=$n(),o=Ln(e,{actInsideInputWithModifier:!1}),i=Ln(t,{target:hx});(0,z.useEffect)(()=>{if(o){let{edges:a,nodes:s}=n.getState();r({nodes:s.filter(Ql),edges:a.filter(Ql)}),n.setState({nodesSelectionActive:!1})}},[o]),(0,z.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function gx(e){let t=fe();(0,z.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=Nr(e.current);(r.height===0||r.width===0)&&t.getState().onError?.("004",Ie.error004()),t.setState({width:r.width||500,height:r.height||500})};if(e.current){n(),window.addEventListener("resize",n);let r=new ResizeObserver(()=>n());return r.observe(e.current),()=>{window.removeEventListener("resize",n),r.disconnect()}}},[])}var Vr={position:"absolute",width:"100%",height:"100%",top:0,left:0},mx=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function yx({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:a=ct.Free,zoomOnDoubleClick:s=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:h,preventScrolling:g=!0,children:m,noWheelClassName:x,noPanClassName:b,onViewportChange:k,isControlledViewport:y,paneClickDistance:p,selectionOnDrag:v}){let _=fe(),N=(0,z.useRef)(null),{userSelectionActive:P,lib:I,connectionInProgress:E}=le(mx,he),A=Ln(h),L=(0,z.useRef)();gx(N);let $=(0,z.useCallback)(w=>{k?.({x:w[0],y:w[1],zoom:w[2]}),y||_.setState({transform:w})},[k,y]);return(0,z.useEffect)(()=>{if(N.current){L.current=kl({domNode:N.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:M=>_.setState(D=>D.paneDragging===M?D:{paneDragging:M}),onPanZoomStart:(M,D)=>{let{onViewportChangeStart:T,onMoveStart:F}=_.getState();F?.(M,D),T?.(D)},onPanZoom:(M,D)=>{let{onViewportChange:T,onMove:F}=_.getState();F?.(M,D),T?.(D)},onPanZoomEnd:(M,D)=>{let{onViewportChangeEnd:T,onMoveEnd:F}=_.getState();F?.(M,D),T?.(D)}});let{x:w,y:S,zoom:C}=L.current.getViewport();return _.setState({panZoom:L.current,transform:[w,S,C],domNode:N.current.closest(".react-flow")}),()=>{L.current?.destroy()}}},[]),(0,z.useEffect)(()=>{L.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:s,panOnDrag:l,zoomActivationKeyPressed:A,preventScrolling:g,noPanClassName:b,userSelectionActive:P,noWheelClassName:x,lib:I,onTransformChange:$,connectionInProgress:E,selectionOnDrag:v,paneClickDistance:p})},[e,t,n,r,o,i,a,s,l,A,g,b,P,x,I,$,E,v,p]),(0,R.jsx)("div",{className:"react-flow__renderer",ref:N,style:Vr,children:m})}var xx=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function bx(){let{userSelectionActive:e,userSelectionRect:t}=le(xx,he);return e&&t?(0,R.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var ki=(e,t)=>n=>{n.target===t.current&&e?.(n)},wx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function vx({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Dt.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:s,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:h,onPaneMouseLeave:g,children:m}){let x=(0,z.useRef)(0),b=fe(),{userSelectionActive:k,elementsSelectable:y,dragging:p,panBy:v,autoPanSpeed:_}=le(wx,he),N=y&&(e||k),P=(0,z.useRef)(null),I=(0,z.useRef)(),E=(0,z.useRef)(new Set),A=(0,z.useRef)(new Set),L=(0,z.useRef)(!1),$=(0,z.useRef)(!1),w=(0,z.useRef)({x:0,y:0}),S=(0,z.useRef)(!1),C=V=>{if($.current||L.current||b.getState().connection.inProgress){$.current=!1,L.current=!1;return}let{connectionClickStartHandle:Y,connection:ne,onClickConnectEnd:te,resetSelectedElements:Z}=b.getState();if(Y){let K=structuredClone(ne);delete K.inProgress,K.toPosition=K.toHandle?K.toHandle.position:null,te?.(V.nativeEvent,K),b.setState({connectionClickStartHandle:null})}c?.(V),Z(),b.setState({nodesSelectionActive:!1})},M=V=>{if(Array.isArray(r)&&r?.includes(2)){V.preventDefault();return}d?.(V)},D=f?V=>f(V):void 0,T=V=>{$.current&&(V.stopPropagation(),$.current=!1)},F=V=>{if(V.pointerType==="touch"&&r!==!1&&!t)return;let{domNode:Y,transform:ne}=b.getState();if(I.current=Y?.getBoundingClientRect(),!I.current)return;let te=V.target===P.current;if(!te&&!!V.target.closest(".nokey")||!e||!(a&&te||t)||V.button!==0||!V.isPrimary)return;V.target?.setPointerCapture?.(V.pointerId),$.current=!1;let{x:ie,y:ae}=Oe(V.nativeEvent,I.current),ce=sn({x:ie,y:ae},ne);b.setState({userSelectionRect:{width:0,height:0,startX:ce.x,startY:ce.y,x:ie,y:ae}}),te||(V.stopPropagation(),V.preventDefault())};function B(V,Y){let{userSelectionRect:ne}=b.getState();if(!ne)return;let{transform:te,nodeLookup:Z,edgeLookup:K,connectionLookup:ie,triggerNodeChanges:ae,triggerEdgeChanges:ce,defaultEdgeOptions:be}=b.getState(),Je={x:ne.startX,y:ne.startY},{x:je,y:We}=Lt(Je,te),et={startX:Je.x,startY:Je.y,x:V<je?V:je,y:Y<We?Y:We,width:Math.abs(V-je),height:Math.abs(Y-We)},hn=E.current,kt=A.current;E.current=new Set(vr(Z,et,te,n===Dt.Partial,!0).map(Te=>Te.id)),A.current=new Set;let _t=be?.selectable??!0;for(let Te of E.current){let tt=ie.get(Te);if(tt)for(let{edgeId:nt}of tt.values()){let Et=K.get(nt);Et&&(Et.selectable??_t)&&A.current.add(nt)}}if(!ci(hn,E.current)){let Te=dn(Z,E.current);ae(Te)}if(!ci(kt,A.current)){let Te=dn(K,A.current);ce(Te)}b.setState({userSelectionRect:et,userSelectionActive:!0,nodesSelectionActive:!1})}function q(){if(!o||!I.current)return;let[V,Y]=kr(w.current,I.current,_);v({x:V,y:Y}).then(ne=>{if(!$.current||!ne){x.current=requestAnimationFrame(q);return}let{x:te,y:Z}=w.current;B(te,Z),x.current=requestAnimationFrame(q)})}let J=()=>{cancelAnimationFrame(x.current),x.current=0,S.current=!1};(0,z.useEffect)(()=>()=>J(),[]);let G=V=>{let{userSelectionRect:Y,transform:ne,resetSelectedElements:te}=b.getState();if(!I.current||!Y)return;let{x:Z,y:K}=Oe(V.nativeEvent,I.current);w.current={x:Z,y:K};let ie=Lt({x:Y.startX,y:Y.startY},ne);if(!$.current){let ae=t?0:i;if(Math.hypot(Z-ie.x,K-ie.y)<=ae)return;te(),s?.(V)}$.current=!0,S.current||(q(),S.current=!0),B(Z,K)},ee=V=>{if(!N){V.target===P.current&&b.getState().connection.inProgress&&(L.current=!0);return}V.button===0&&(V.target?.releasePointerCapture?.(V.pointerId),!k&&V.target===P.current&&b.getState().userSelectionRect&&C?.(V),b.setState({userSelectionActive:!1,userSelectionRect:null}),$.current&&(l?.(V),b.setState({nodesSelectionActive:E.current.size>0})),J())},re=V=>{V.target?.releasePointerCapture?.(V.pointerId),J()},U=r===!0||Array.isArray(r)&&r.includes(0);return(0,R.jsxs)("div",{className:pe(["react-flow__pane",{draggable:U,dragging:p,selection:e}]),onClick:N?void 0:ki(C,P),onContextMenu:ki(M,P),onWheel:ki(D,P),onPointerEnter:N?void 0:u,onPointerMove:N?G:h,onPointerUp:ee,onPointerCancel:N?re:void 0,onPointerDownCapture:N?F:void 0,onClickCapture:N?T:void 0,onPointerLeave:g,ref:P,style:Vr,children:[m,(0,R.jsx)(bx,{})]})}function Ei({id:e,store:t,unselect:n=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:s,onError:l}=t.getState(),c=s.get(e);if(!c){l?.("012",Ie.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&a)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function vc({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:a}){let s=fe(),[l,c]=(0,z.useState)(!1),d=(0,z.useRef)();return(0,z.useEffect)(()=>{if(!t)return d.current=pl({getStoreItems:()=>s.getState(),onNodeMouseDown:f=>{Ei({id:f,store:s,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,s,e]),(0,z.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:a})},[n,r,t,i,e,o,a]),l}var kx=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function kc(){let e=fe();return(0,z.useCallback)(n=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:a,onError:s,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=kx(a),h=o?i[0]:5,g=o?i[1]:5,m=n.direction.x*h*n.factor,x=n.direction.y*g*n.factor;for(let[,b]of c){if(!u(b))continue;let k={x:b.internals.positionAbsolute.x+m,y:b.internals.positionAbsolute.y+x};o&&(k=an(k,i));let{position:y,positionAbsolute:p}=ri({nodeId:b.id,nextPosition:k,nodeLookup:c,nodeExtent:r,nodeOrigin:d,onError:s});b.position=y,b.internals.positionAbsolute=p,f.set(b.id,b)}l(f)},[])}var Si=(0,z.createContext)(null),_x=Si.Provider;Si.Consumer;var _c=()=>(0,z.useContext)(Si),Ex=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),Ec=(0,z.createContext)(null);function Nx({children:e}){let t=le(Ex,he);return(0,R.jsx)(Ec.Provider,{value:t,children:e})}function Sx(){let e=(0,z.useContext)(Ec);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Cx={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Mx=(e,t,n)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:a}=r,{fromHandle:s,toHandle:l,isValid:c}=a;if(!s&&!o)return Cx;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:s?.nodeId===e&&s?.id===t&&s?.type===n,connectingTo:d,clickConnecting:o?.nodeId===e&&o?.id===t&&o?.type===n,isPossibleEndHandle:i===yt.Strict?s?.type!==n:e!==s?.nodeId||t!==s?.id,connectionInProcess:!!s,clickConnectionInProcess:!!o,valid:d&&c}};function Ix({type:e="source",position:t=X.Top,isValidConnection:n,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:a,onConnect:s,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},h){let g=a||null,m=e==="target",x=fe(),b=_c(),{connectOnClick:k,noPanClassName:y,rfId:p}=Sx(),{connectingFrom:v,connectingTo:_,clickConnecting:N,isPossibleEndHandle:P,connectionInProcess:I,clickConnectionInProcess:E,valid:A}=le(Mx(b,g,e),he);b||x.getState().onError?.("010",Ie.error010());let L=S=>{let{defaultEdgeOptions:C,onConnect:M,hasDefaultEdges:D}=x.getState(),T={...C,...S};if(D){let{edges:F,setEdges:B,onError:q}=x.getState();B(sx(T,F,{onError:q}))}M?.(T),s?.(T)},$=S=>{if(!b)return;let C=hi(S.nativeEvent);if(o&&(C&&S.button===0||!C)){let M=x.getState();Or.onPointerDown(S.nativeEvent,{handleDomNode:S.currentTarget,autoPanOnConnect:M.autoPanOnConnect,connectionMode:M.connectionMode,connectionRadius:M.connectionRadius,domNode:M.domNode,nodeLookup:M.nodeLookup,lib:M.lib,isTarget:m,handleId:g,nodeId:b,flowId:M.rfId,panBy:M.panBy,cancelConnection:M.cancelConnection,onConnectStart:M.onConnectStart,onConnectEnd:(...D)=>x.getState().onConnectEnd?.(...D),updateConnection:M.updateConnection,onConnect:L,isValidConnection:n||((...D)=>x.getState().isValidConnection?.(...D)??!0),getTransform:()=>x.getState().transform,getFromHandle:()=>x.getState().connection.fromHandle,autoPanSpeed:M.autoPanSpeed,dragThreshold:M.connectionDragThreshold})}C?d?.(S):f?.(S)},w=S=>{let{onClickConnectStart:C,onClickConnectEnd:M,connectionClickStartHandle:D,connectionMode:T,isValidConnection:F,lib:B,rfId:q,nodeLookup:J,connection:G}=x.getState();if(!b||!D&&!o)return;if(!D){C?.(S.nativeEvent,{nodeId:b,handleId:g,handleType:e}),x.setState({connectionClickStartHandle:{nodeId:b,type:e,id:g}});return}let ee=ui(S.target),re=n||F,{connection:U,isValid:V}=Or.isValid(S.nativeEvent,{handle:{nodeId:b,id:g,type:e},connectionMode:T,fromNodeId:D.nodeId,fromHandleId:D.id||null,fromType:D.type,isValidConnection:re,flowId:q,doc:ee,lib:B,nodeLookup:J});V&&U&&L(U);let Y=structuredClone(G);delete Y.inProgress,Y.toPosition=Y.toHandle?Y.toHandle.position:null,M?.(S,Y),x.setState({connectionClickStartHandle:null})};return(0,R.jsx)("div",{"data-handleid":g,"data-nodeid":b,"data-handlepos":t,"data-id":`${p}-${b}-${g}-${e}`,className:pe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",y,c,{source:!m,target:m,connectable:r,connectablestart:o,connectableend:i,clickconnecting:N,connectingfrom:v,connectingto:_,valid:A,connectionindicator:r&&(!I||P)&&(I||E?i:o)}]),onMouseDown:$,onTouchStart:$,onClick:k?w:void 0,ref:h,...u,children:l})}var dt=(0,z.memo)(xc(Ix));function Px({data:e,isConnectable:t,sourcePosition:n=X.Bottom}){return(0,R.jsxs)(R.Fragment,{children:[e?.label,(0,R.jsx)(dt,{type:"source",position:n,isConnectable:t})]})}function Ax({data:e,isConnectable:t,targetPosition:n=X.Top,sourcePosition:r=X.Bottom}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label,(0,R.jsx)(dt,{type:"source",position:r,isConnectable:t})]})}function Ox(){return null}function Rx({data:e,isConnectable:t,targetPosition:n=X.Top}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label]})}var Lr={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Jl={input:Px,default:Ax,output:Rx,group:Ox};function zx(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var Dx=e=>{let{width:t,height:n,x:r,y:o}=rn(e.nodeLookup,{filter:i=>!!i.selected});return{width:Ae(t)?t:null,height:Ae(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function Tx({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let r=fe(),{width:o,height:i,transformString:a,userSelectionActive:s}=le(Dx,he),l=kc(),c=(0,z.useRef)(null);(0,z.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!s&&o!==null&&i!==null;if(vc({nodeRef:c,disabled:!d}),!d)return null;let f=e?h=>{let g=r.getState().nodes.filter(m=>m.selected);e(h,g)}:void 0,u=h=>{Object.prototype.hasOwnProperty.call(Lr,h.key)&&(h.preventDefault(),l({direction:Lr[h.key],factor:h.shiftKey?4:1}))};return(0,R.jsx)("div",{className:pe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:a},children:(0,R.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:o,height:i}})})}var ec=typeof window<"u"?window:void 0,Lx=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function Nc({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:s,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:g,panActivationKeyCode:m,zoomActivationKeyCode:x,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:y,panOnScroll:p,panOnScrollSpeed:v,panOnScrollMode:_,zoomOnDoubleClick:N,panOnDrag:P,autoPanOnSelection:I,defaultViewport:E,translateExtent:A,minZoom:L,maxZoom:$,preventScrolling:w,onSelectionContextMenu:S,noWheelClassName:C,noPanClassName:M,disableKeyboardA11y:D,onViewportChange:T,isControlledViewport:F}){let{nodesSelectionActive:B,userSelectionActive:q}=le(Lx,he),J=Ln(c,{target:ec}),G=Ln(m,{target:ec}),ee=G||P,re=G||p,U=d&&ee!==!0,V=J||q||U;return px({deleteKeyCode:l,multiSelectionKeyCode:g}),(0,R.jsx)(yx,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:y,panOnScroll:re,panActivationKeyPressed:G,panOnScrollSpeed:v,panOnScrollMode:_,zoomOnDoubleClick:N,panOnDrag:!J&&ee,defaultViewport:E,translateExtent:A,minZoom:L,maxZoom:$,zoomActivationKeyCode:x,preventScrolling:w,noWheelClassName:C,noPanClassName:M,onViewportChange:T,isControlledViewport:F,paneClickDistance:s,selectionOnDrag:U,children:(0,R.jsxs)(vx,{onSelectionStart:u,onSelectionEnd:h,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ee,autoPanOnSelection:I,isSelecting:!!V,selectionMode:f,selectionKeyPressed:J,paneClickDistance:s,selectionOnDrag:U,children:[e,B&&(0,R.jsx)(Tx,{onSelectionContextMenu:S,noPanClassName:M,disableKeyboardA11y:D})]})})}Nc.displayName="FlowRenderer";var $x=(0,z.memo)(Nc),Hx=e=>t=>e?vr(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function Vx(e){return le((0,z.useCallback)(Hx(e),[e]),he)}var Bx=e=>e.updateNodeInternals;function Fx(){let e=le(Bx),[t]=(0,z.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let r=new Map;n.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,z.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function jx({node:e,nodeType:t,hasDimensions:n,resizeObserver:r}){let o=fe(),i=(0,z.useRef)(null),a=(0,z.useRef)(null),s=(0,z.useRef)(e.sourcePosition),l=(0,z.useRef)(e.targetPosition),c=(0,z.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,z.useEffect)(()=>{i.current&&!e.hidden&&(!d||a.current!==i.current)&&(a.current&&r?.unobserve(a.current),r?.observe(i.current),a.current=i.current)},[d,e.hidden]),(0,z.useEffect)(()=>()=>{a.current&&(r?.unobserve(a.current),a.current=null)},[]),(0,z.useEffect)(()=>{if(i.current){let f=c.current!==t,u=s.current!==e.sourcePosition,h=l.current!==e.targetPosition;(f||u||h)&&(c.current=t,s.current=e.sourcePosition,l.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function Wx({id:e,onClick:t,onMouseEnter:n,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:a,nodesDraggable:s,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:h,disableKeyboardA11y:g,rfId:m,nodeTypes:x,nodeClickDistance:b,onError:k}){let{node:y,internals:p,isParent:v}=le(V=>{let Y=V.nodeLookup.get(e),ne=V.parentLookup.has(e);return{node:Y,internals:Y.internals,isParent:ne}},he),_=y.type||"default",N=x?.[_]||Jl[_];N===void 0&&(k?.("003",Ie.error003(_)),_="default",N=x?.default||Jl.default);let P=!!(y.draggable||s&&typeof y.draggable>"u"),I=!!(y.selectable||l&&typeof y.selectable>"u"),E=!!(y.connectable||c&&typeof y.connectable>"u"),A=!!(y.focusable||d&&typeof y.focusable>"u"),L=fe(),$=si(y),w=jx({node:y,nodeType:_,hasDimensions:$,resizeObserver:f}),S=vc({nodeRef:w,disabled:y.hidden||!P,noDragClassName:u,handleSelector:y.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:b}),C=kc();if(y.hidden)return null;let M=Re(y),D=zx(y),T=I||P||t||n||r||o,F=n?V=>n(V,{...p.userNode}):void 0,B=r?V=>r(V,{...p.userNode}):void 0,q=o?V=>o(V,{...p.userNode}):void 0,J=i?V=>i(V,{...p.userNode}):void 0,G=a?V=>a(V,{...p.userNode}):void 0,ee=V=>{let{selectNodesOnDrag:Y,nodeDragThreshold:ne}=L.getState();I&&(!Y||!P||ne>0)&&Ei({id:e,store:L,nodeRef:w}),t&&t(V,{...p.userNode})},re=V=>{if(!(fi(V.nativeEvent)||g)){if(Uo.includes(V.key)&&I){let Y=V.key==="Escape";Ei({id:e,store:L,unselect:Y,nodeRef:w})}else if(P&&y.selected&&Object.prototype.hasOwnProperty.call(Lr,V.key)){V.preventDefault();let{ariaLabelConfig:Y}=L.getState();L.setState({ariaLiveMessage:Y["node.a11yDescription.ariaLiveMessage"]({direction:V.key.replace("Arrow","").toLowerCase(),x:~~p.positionAbsolute.x,y:~~p.positionAbsolute.y})}),C({direction:Lr[V.key],factor:V.shiftKey?4:1})}}},U=()=>{if(g||!w.current?.matches(":focus-visible"))return;let{transform:V,width:Y,height:ne,autoPanOnNodeFocus:te,setCenter:Z}=L.getState();if(!te)return;vr(new Map([[e,y]]),{x:0,y:0,width:Y,height:ne},V,!0).length>0||Z(y.position.x+M.width/2,y.position.y+M.height/2,{zoom:V[2]})};return(0,R.jsx)("div",{className:pe(["react-flow__node",`react-flow__node-${_}`,{[h]:P},y.className,{selected:y.selected,selectable:I,parent:v,draggable:P,dragging:S}]),ref:w,style:{zIndex:p.z,transform:`translate(${p.positionAbsolute.x}px,${p.positionAbsolute.y}px)`,pointerEvents:T?"all":"none",visibility:$?"visible":"hidden",...y.style,...D},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:B,onMouseLeave:q,onContextMenu:J,onClick:ee,onDoubleClick:G,onKeyDown:A?re:void 0,tabIndex:A?0:void 0,onFocus:A?U:void 0,role:y.ariaRole??(A?"group":void 0),"aria-roledescription":"node","aria-describedby":g?void 0:`${pc}-${m}`,"aria-label":y.ariaLabel,...y.domAttributes,children:(0,R.jsx)(_x,{value:e,children:(0,R.jsx)(N,{id:e,data:y.data,type:_,positionAbsoluteX:p.positionAbsolute.x,positionAbsoluteY:p.positionAbsolute.y,selected:y.selected??!1,selectable:I,draggable:P,deletable:y.deletable??!0,isConnectable:E,sourcePosition:y.sourcePosition,targetPosition:y.targetPosition,dragging:S,dragHandle:y.dragHandle,zIndex:p.z,parentId:y.parentId,...M})})})}var qx=(0,z.memo)(Wx),Yx=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Sc(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,onError:o}=le(Yx,he),i=Vx(e.onlyRenderVisibleElements),a=Fx();return(0,R.jsx)("div",{className:"react-flow__nodes",style:Vr,children:i.map(s=>(0,R.jsx)(qx,{id:s,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},s))})}Sc.displayName="NodeRenderer";var Gx=(0,z.memo)(Sc);function Xx(e){return le((0,z.useCallback)(n=>{if(!e)return n.edges.map(o=>o.id);let r=[];if(n.width&&n.height)for(let o of n.edges){let i=n.nodeLookup.get(o.source),a=n.nodeLookup.get(o.target);i&&a&&ol({sourceNode:i,targetNode:a,width:n.width,height:n.height,transform:n.transform})&&r.push(o.id)}return r},[e]),he)}var Zx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,R.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Kx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,R.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},tc={[en.Arrow]:Zx,[en.ArrowClosed]:Kx};function Ux(e){let t=fe();return(0,z.useMemo)(()=>Object.prototype.hasOwnProperty.call(tc,e)?tc[e]:(t.getState().onError?.("009",Ie.error009(e)),null),[e])}var Qx=({id:e,type:t,color:n,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:s="auto-start-reverse"})=>{let l=Ux(t);return l?(0,R.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:s,refX:"0",refY:"0",children:(0,R.jsx)(l,{color:n,strokeWidth:a})}):null},Cc=({defaultColor:e,rfId:t})=>{let n=le(i=>i.edges),r=le(i=>i.defaultEdgeOptions),o=(0,z.useMemo)(()=>sl(n,{id:t,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[n,r,t,e]);return o.length?(0,R.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,R.jsx)("defs",{children:o.map(i=>(0,R.jsx)(Qx,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Cc.displayName="MarkerDefinitions";var Jx=(0,z.memo)(Cc);function Mc({x:e,y:t,label:n,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:s=2,children:l,className:c,...d}){let[f,u]=(0,z.useState)({x:1,y:0,width:0,height:0}),h=pe(["react-flow__edge-textwrapper",c]),g=(0,z.useRef)(null);return(0,z.useEffect)(()=>{if(g.current){let m=g.current.getBBox();u({x:m.x,y:m.y,width:m.width,height:m.height})}},[n]),n?(0,R.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:h,visibility:f.width?"visible":"hidden",...d,children:[o&&(0,R.jsx)("rect",{width:f.width+2*a[0],x:-a[0],y:-a[1],height:f.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:s,ry:s}),(0,R.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:g,style:r,children:n}),l]}):null}Mc.displayName="EdgeText";var eb=(0,z.memo)(Mc);function Vt({path:e,labelX:t,labelY:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("path",{...d,d:e,fill:"none",className:pe(["react-flow__edge-path",d.className])}),c?(0,R.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,r&&Ae(t)&&Ae(n)?(0,R.jsx)(eb,{x:t,y:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l}):null]})}function nc({pos:e,x1:t,y1:n,x2:r,y2:o}){return e===X.Left||e===X.Right?[.5*(t+r),n]:[t,.5*(n+o)]}function Ic({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top}){let[a,s]=nc({pos:n,x1:e,y1:t,x2:r,y2:o}),[l,c]=nc({pos:i,x1:r,y1:o,x2:e,y2:t}),[d,f,u,h]=Sr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:a,sourceControlY:s,targetControlX:l,targetControlY:c});return[`M${e},${t} C${a},${s} ${l},${c} ${r},${o}`,d,f,u,h]}function Pc(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a,targetPosition:s,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:m,markerStart:x,interactionWidth:b})=>{let[k,y,p]=Ic({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s}),v=e.isInternal?void 0:t;return(0,R.jsx)(Vt,{id:v,path:k,labelX:y,labelY:p,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:m,markerStart:x,interactionWidth:b})})}var tb=Pc({isInternal:!1}),Ac=Pc({isInternal:!0});tb.displayName="SimpleBezierEdge";Ac.displayName="SimpleBezierEdgeInternal";function Oc(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:h=X.Bottom,targetPosition:g=X.Top,markerEnd:m,markerStart:x,pathOptions:b,interactionWidth:k})=>{let[y,p,v]=Tn({sourceX:n,sourceY:r,sourcePosition:h,targetX:o,targetY:i,targetPosition:g,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),_=e.isInternal?void 0:t;return(0,R.jsx)(Vt,{id:_,path:y,labelX:p,labelY:v,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:m,markerStart:x,interactionWidth:k})})}var Rc=Oc({isInternal:!1}),zc=Oc({isInternal:!0});Rc.displayName="SmoothStepEdge";zc.displayName="SmoothStepEdgeInternal";function Dc(e){return(0,z.memo)(({id:t,...n})=>{let r=e.isInternal?void 0:t;return(0,R.jsx)(Rc,{...n,id:r,pathOptions:(0,z.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var nb=Dc({isInternal:!1}),Tc=Dc({isInternal:!0});nb.displayName="StepEdge";Tc.displayName="StepEdgeInternal";function Lc(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:g,interactionWidth:m})=>{let[x,b,k]=Mr({sourceX:n,sourceY:r,targetX:o,targetY:i}),y=e.isInternal?void 0:t;return(0,R.jsx)(Vt,{id:y,path:x,labelX:b,labelY:k,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:g,interactionWidth:m})})}var rb=Lc({isInternal:!1}),$c=Lc({isInternal:!0});rb.displayName="StraightEdge";$c.displayName="StraightEdgeInternal";function Hc(e){return(0,z.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a=X.Bottom,targetPosition:s=X.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:m,markerStart:x,pathOptions:b,interactionWidth:k})=>{let[y,p,v]=Cr({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s,curvature:b?.curvature}),_=e.isInternal?void 0:t;return(0,R.jsx)(Vt,{id:_,path:y,labelX:p,labelY:v,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:m,markerStart:x,interactionWidth:k})})}var ob=Hc({isInternal:!1}),Vc=Hc({isInternal:!0});ob.displayName="BezierEdge";Vc.displayName="BezierEdgeInternal";var rc={default:Vc,straight:$c,step:Tc,smoothstep:zc,simplebezier:Ac},oc={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ib=(e,t,n)=>n===X.Left?e-t:n===X.Right?e+t:e,ab=(e,t,n)=>n===X.Top?e-t:n===X.Bottom?e+t:e,ic="react-flow__edgeupdater";function ac({position:e,centerX:t,centerY:n,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:a,type:s}){return(0,R.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:a,className:pe([ic,`${ic}-${s}`]),cx:ib(t,r,e),cy:ab(n,r,e),r,stroke:"transparent",fill:"transparent"})}function sb({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:r,sourceY:o,targetX:i,targetY:a,sourcePosition:s,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:h}){let g=fe(),m=(p,v)=>{if(p.button!==0)return;let{autoPanOnConnect:_,domNode:N,connectionMode:P,connectionRadius:I,lib:E,onConnectStart:A,cancelConnection:L,nodeLookup:$,rfId:w,panBy:S,updateConnection:C}=g.getState(),M=v.type==="target",D=(B,q)=>{u(!1),f?.(B,n,v.type,q)},T=B=>c?.(n,B),F=(B,q)=>{u(!0),d?.(p,n,v.type),A?.(B,q)};Or.onPointerDown(p.nativeEvent,{autoPanOnConnect:_,connectionMode:P,connectionRadius:I,domNode:N,handleId:v.id,nodeId:v.nodeId,nodeLookup:$,isTarget:M,edgeUpdaterType:v.type,lib:E,flowId:w,cancelConnection:L,panBy:S,isValidConnection:(...B)=>g.getState().isValidConnection?.(...B)??!0,onConnect:T,onConnectStart:F,onConnectEnd:(...B)=>g.getState().onConnectEnd?.(...B),onReconnectEnd:D,updateConnection:C,getTransform:()=>g.getState().transform,getFromHandle:()=>g.getState().connection.fromHandle,dragThreshold:g.getState().connectionDragThreshold,handleDomNode:p.currentTarget})},x=p=>m(p,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),b=p=>m(p,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>h(!0),y=()=>h(!1);return(0,R.jsxs)(R.Fragment,{children:[(e===!0||e==="source")&&(0,R.jsx)(ac,{position:s,centerX:r,centerY:o,radius:t,onMouseDown:x,onMouseEnter:k,onMouseOut:y,type:"source"}),(e===!0||e==="target")&&(0,R.jsx)(ac,{position:l,centerX:i,centerY:a,radius:t,onMouseDown:b,onMouseEnter:k,onMouseOut:y,type:"target"})]})}function lb({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,rfId:g,edgeTypes:m,noPanClassName:x,onError:b,disableKeyboardA11y:k}){let y=le(Z=>Z.edgeLookup.get(e)),p=le(Z=>Z.defaultEdgeOptions);y=p?{...p,...y}:y;let v=y.type||"default",_=m?.[v]||rc[v];_===void 0&&(b?.("011",Ie.error011(v)),v="default",_=m?.default||rc.default);let N=!!(y.focusable||t&&typeof y.focusable>"u"),P=typeof f<"u"&&(y.reconnectable||n&&typeof y.reconnectable>"u"),I=!!(y.selectable||r&&typeof y.selectable>"u"),E=(0,z.useRef)(null),[A,L]=(0,z.useState)(!1),[$,w]=(0,z.useState)(!1),S=fe(),{zIndex:C=y.zIndex,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q}=le((0,z.useCallback)(Z=>{let K=Z.nodeLookup.get(y.source),ie=Z.nodeLookup.get(y.target);if(!K||!ie)return oc;let ae=al({id:e,sourceNode:K,targetNode:ie,sourceHandle:y.sourceHandle||null,targetHandle:y.targetHandle||null,connectionMode:Z.connectionMode,onError:b}),ce=rl({selected:y.selected,zIndex:y.zIndex,sourceNode:K,targetNode:ie,elevateOnSelect:Z.elevateEdgesOnSelect,zIndexMode:Z.zIndexMode});return{...ae||oc,zIndex:ce}},[y.source,y.target,y.sourceHandle,y.targetHandle,y.selected,y.zIndex,b]),he),J=(0,z.useMemo)(()=>y.markerStart?`url('#${Ir(y.markerStart,g)}')`:void 0,[y.markerStart,g]),G=(0,z.useMemo)(()=>y.markerEnd?`url('#${Ir(y.markerEnd,g)}')`:void 0,[y.markerEnd,g]);if(y.hidden||M===null||D===null||T===null||F===null)return null;let ee=Z=>{let{addSelectedEdges:K,unselectNodesAndEdges:ie,multiSelectionActive:ae}=S.getState();I&&(S.setState({nodesSelectionActive:!1}),y.selected&&ae?(ie({nodes:[],edges:[y]}),E.current?.blur()):K([e])),o&&o(Z,y)},re=i?Z=>{i(Z,{...y})}:void 0,U=a?Z=>{a(Z,{...y})}:void 0,V=s?Z=>{s(Z,{...y})}:void 0,Y=l?Z=>{l(Z,{...y})}:void 0,ne=c?Z=>{c(Z,{...y})}:void 0,te=Z=>{if(!k&&Uo.includes(Z.key)&&I){let{unselectNodesAndEdges:K,addSelectedEdges:ie}=S.getState();Z.key==="Escape"?(E.current?.blur(),K({edges:[y]})):ie([e])}};return(0,R.jsx)("svg",{style:{zIndex:C},children:(0,R.jsxs)("g",{className:pe(["react-flow__edge",`react-flow__edge-${v}`,y.className,x,{selected:y.selected,animated:y.animated,inactive:!I&&!o,updating:A,selectable:I}]),onClick:ee,onDoubleClick:re,onContextMenu:U,onMouseEnter:V,onMouseMove:Y,onMouseLeave:ne,onKeyDown:N?te:void 0,tabIndex:N?0:void 0,role:y.ariaRole??(N?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":y.ariaLabel===null?void 0:y.ariaLabel||`Edge from ${y.source} to ${y.target}`,"aria-describedby":N?`${gc}-${g}`:void 0,ref:E,...y.domAttributes,children:[!$&&(0,R.jsx)(_,{id:e,source:y.source,target:y.target,type:y.type,selected:y.selected,animated:y.animated,selectable:I,deletable:y.deletable??!0,label:y.label,labelStyle:y.labelStyle,labelShowBg:y.labelShowBg,labelBgStyle:y.labelBgStyle,labelBgPadding:y.labelBgPadding,labelBgBorderRadius:y.labelBgBorderRadius,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q,data:y.data,style:y.style,sourceHandleId:y.sourceHandle,targetHandleId:y.targetHandle,markerStart:J,markerEnd:G,pathOptions:"pathOptions"in y?y.pathOptions:void 0,interactionWidth:y.interactionWidth}),P&&(0,R.jsx)(sb,{edge:y,isReconnectable:P,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,sourceX:M,sourceY:D,targetX:T,targetY:F,sourcePosition:B,targetPosition:q,setUpdateHover:L,setReconnecting:w})]})})}var cb=(0,z.memo)(lb),db=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Bc({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:s,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:h,onReconnectEnd:g,disableKeyboardA11y:m}){let{edgesFocusable:x,edgesReconnectable:b,elementsSelectable:k,onError:y}=le(db,he),p=Xx(t);return(0,R.jsxs)("div",{className:"react-flow__edges",children:[(0,R.jsx)(Jx,{defaultColor:e,rfId:n}),p.map(v=>(0,R.jsx)(cb,{id:v,edgesFocusable:x,edgesReconnectable:b,elementsSelectable:k,noPanClassName:o,onReconnect:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:h,onReconnectEnd:g,rfId:n,onError:y,edgeTypes:r,disableKeyboardA11y:m},v))]})}Bc.displayName="EdgeRenderer";var ub=(0,z.memo)(Bc),sc=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function fb({children:e}){let t=fe(),n=(0,z.useRef)(null),[r]=(0,z.useState)(()=>t.getState().transform);return bc(()=>{let o=null,i=()=>{let a=t.getState().transform;o&&a[0]===o[0]&&a[1]===o[1]&&a[2]===o[2]||(o=a,n.current&&(n.current.style.transform=sc(a)))};return i(),t.subscribe(i)},[t]),(0,R.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:sc(r)},children:e})}function hb(e){let t=$n(),n=(0,z.useRef)(!1);(0,z.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var pb=e=>e.panZoom?.syncViewport;function gb(e){let t=le(pb),n=fe();return(0,z.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function lc(e){return e.connection.inProgress?{...e.connection,to:sn(e.connection.to,e.transform)}:{...e.connection}}function mb(e){return e?n=>{let r=lc(n);return e(r)}:lc}function yb(e){let t=mb(e);return le(t,he)}var xb=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function bb({containerStyle:e,style:t,type:n,component:r}){let{nodesConnectable:o,width:i,height:a,isValid:s,inProgress:l}=le(xb,he);return!(i&&o&&l)?null:(0,R.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,R.jsx)("g",{className:pe(["react-flow__connection",di(s)]),children:(0,R.jsx)(Fc,{style:t,type:n,CustomComponent:r,isValid:s})})})}var Fc=({style:e,type:t=Ke.Bezier,CustomComponent:n,isValid:r})=>{let{inProgress:o,from:i,fromNode:a,fromHandle:s,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:h}=yb();if(!o)return;if(n)return(0,R.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:a,fromHandle:s,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:di(r),toNode:d,toHandle:f,pointer:h});let g="",m={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ke.Bezier:[g]=Cr(m);break;case Ke.SimpleBezier:[g]=Ic(m);break;case Ke.Step:[g]=Tn({...m,borderRadius:0});break;case Ke.SmoothStep:[g]=Tn(m);break;default:[g]=Mr(m)}return(0,R.jsx)("path",{d:g,fill:"none",className:"react-flow__connection-path",style:e})};Fc.displayName="ConnectionLine";var wb={};function cc(e=wb){let t=(0,z.useRef)(e),n=fe();(0,z.useEffect)(()=>{},[e])}function vb(){let e=fe(),t=(0,z.useRef)(!1);(0,z.useEffect)(()=>{},[])}function jc({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:h,connectionLineType:g,connectionLineStyle:m,connectionLineComponent:x,connectionLineContainerStyle:b,selectionKeyCode:k,selectionOnDrag:y,selectionMode:p,multiSelectionKeyCode:v,panActivationKeyCode:_,zoomActivationKeyCode:N,deleteKeyCode:P,onlyRenderVisibleElements:I,elementsSelectable:E,defaultViewport:A,translateExtent:L,minZoom:$,maxZoom:w,preventScrolling:S,defaultMarkerColor:C,zoomOnScroll:M,zoomOnPinch:D,panOnScroll:T,panOnScrollSpeed:F,panOnScrollMode:B,zoomOnDoubleClick:q,panOnDrag:J,autoPanOnSelection:G,onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:V,onPaneScroll:Y,onPaneContextMenu:ne,paneClickDistance:te,nodeClickDistance:Z,onEdgeContextMenu:K,onEdgeMouseEnter:ie,onEdgeMouseMove:ae,onEdgeMouseLeave:ce,reconnectRadius:be,onReconnect:Je,onReconnectStart:je,onReconnectEnd:We,noDragClassName:et,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,nodeExtent:Te,rfId:tt,viewport:nt,onViewportChange:Et,nodesDraggable:eo}){return cc(e),cc(t),vb(),hb(n),gb(nt),(0,R.jsx)($x,{onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:V,onPaneContextMenu:ne,onPaneScroll:Y,paneClickDistance:te,deleteKeyCode:P,selectionKeyCode:k,selectionOnDrag:y,selectionMode:p,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:v,panActivationKeyCode:_,zoomActivationKeyCode:N,elementsSelectable:E,zoomOnScroll:M,zoomOnPinch:D,zoomOnDoubleClick:q,panOnScroll:T,panOnScrollSpeed:F,panOnScrollMode:B,panOnDrag:J,autoPanOnSelection:G,defaultViewport:A,translateExtent:L,minZoom:$,maxZoom:w,onSelectionContextMenu:f,preventScrolling:S,noDragClassName:et,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,onViewportChange:Et,isControlledViewport:!!nt,children:(0,R.jsxs)(fb,{children:[(0,R.jsx)(ub,{edgeTypes:t,onEdgeClick:o,onEdgeDoubleClick:a,onReconnect:Je,onReconnectStart:je,onReconnectEnd:We,onlyRenderVisibleElements:I,onEdgeContextMenu:K,onEdgeMouseEnter:ie,onEdgeMouseMove:ae,onEdgeMouseLeave:ce,reconnectRadius:be,defaultMarkerColor:C,noPanClassName:kt,disableKeyboardA11y:_t,rfId:tt}),(0,R.jsx)(bb,{style:m,type:g,component:x,containerStyle:b}),(0,R.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,R.jsx)(Gx,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Z,onlyRenderVisibleElements:I,noPanClassName:kt,noDragClassName:et,disableKeyboardA11y:_t,nodeExtent:Te,rfId:tt,nodesDraggable:eo}),(0,R.jsx)("div",{className:"react-flow__viewport-portal"})]})})}jc.displayName="GraphView";var kb=(0,z.memo)(jc),_b=ai("React Flow","https://reactflow.dev/"),dc=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let h=new Map,g=new Map,m=new Map,x=new Map,b=r??t??[],k=n??e??[],y=d??[0,0],p=f??nn;bi(m,x,b);let{nodesInitialized:v}=Pr(k,h,g,{nodeOrigin:y,nodeExtent:p,zIndexMode:u}),_=[0,0,1];if(a&&o&&i){let N=rn(h,{filter:A=>!!((A.width||A.initialWidth)&&(A.height||A.initialHeight))}),{x:P,y:I,zoom:E}=Dn(N,o,i,l,c,s?.padding??.1);_=[P,I,E]}return{rfId:"1",width:o??0,height:i??0,transform:_,nodes:k,nodesInitialized:v,nodeLookup:h,parentLookup:g,edges:b,edgeLookup:x,connectionLookup:m,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:nn,nodeExtent:p,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:yt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:y,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:s,fitViewResolver:null,connection:{...Jo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:_b,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Qo,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},Eb=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Hl((h,g)=>{async function m(){let{nodeLookup:x,panZoom:b,fitViewOptions:k,fitViewResolver:y,width:p,height:v,minZoom:_,maxZoom:N}=g();b&&(await Us({nodes:x,width:p,height:v,panZoom:b,minZoom:_,maxZoom:N},k),y?.resolve(!0),h({fitViewResolver:null}))}return{...dc({nodes:e,edges:t,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:r,zIndexMode:u}),setNodes:x=>{let{nodeLookup:b,parentLookup:k,nodeOrigin:y,nodeExtent:p,elevateNodesOnSelect:v,fitViewQueued:_,zIndexMode:N,nodesSelectionActive:P}=g(),{nodesInitialized:I,hasSelectedNodes:E}=Pr(x,b,k,{nodeOrigin:y,nodeExtent:p,elevateNodesOnSelect:v,checkEquality:!0,zIndexMode:N}),A=P&&E;_&&I?(m(),h({nodes:x,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:A})):h({nodes:x,nodesInitialized:I,nodesSelectionActive:A})},setEdges:x=>{let{connectionLookup:b,edgeLookup:k}=g();bi(b,k,x),h({edges:x})},setDefaultNodesAndEdges:(x,b)=>{if(x){let{setNodes:k}=g();k(x),h({hasDefaultNodes:!0})}if(b){let{setEdges:k}=g();k(b),h({hasDefaultEdges:!0})}},updateNodeInternals:x=>{let{triggerNodeChanges:b,nodeLookup:k,parentLookup:y,domNode:p,nodeOrigin:v,nodeExtent:_,debug:N,fitViewQueued:P,zIndexMode:I}=g(),{changes:E,updatedInternals:A}=ul(x,k,y,p,v,_,I);A&&(cl(k,y,{nodeOrigin:v,nodeExtent:_,zIndexMode:I}),P?(m(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),E?.length>0&&(N&&console.log("React Flow: trigger node changes",E),b?.(E)))},updateNodePositions:(x,b=!1)=>{let k=[],y=[],{nodeLookup:p,triggerNodeChanges:v,connection:_,updateConnection:N,onNodesChangeMiddlewareMap:P}=g();for(let[I,E]of x){let A=p.get(I),L=!!(A?.expandParent&&A?.parentId&&E?.position),$={id:I,type:"position",position:L?{x:Math.max(0,E.position.x),y:Math.max(0,E.position.y)}:E.position,dragging:b};if(A&&_.inProgress&&_.fromNode.id===A.id){let w=xt(A,_.fromHandle,X.Left,!0);N({..._,from:w})}L&&A.parentId&&k.push({id:I,parentId:A.parentId,rect:{...E.internals.positionAbsolute,width:E.measured.width??0,height:E.measured.height??0}}),y.push($)}if(k.length>0){let{parentLookup:I,nodeOrigin:E}=g(),A=Ar(k,p,I,E);y.push(...A)}for(let I of P.values())y=I(y);v(y)},triggerNodeChanges:x=>{let{onNodesChange:b,setNodes:k,nodes:y,hasDefaultNodes:p,debug:v}=g();if(x?.length){if(p){let _=Ni(x,y);k(_)}v&&console.log("React Flow: trigger node changes",x),b?.(x)}},triggerEdgeChanges:x=>{let{onEdgesChange:b,setEdges:k,edges:y,hasDefaultEdges:p,debug:v}=g();if(x?.length){if(p){let _=ix(x,y);k(_)}v&&console.log("React Flow: trigger edge changes",x),b?.(x)}},addSelectedNodes:x=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:y,triggerNodeChanges:p,triggerEdgeChanges:v}=g();if(b){let _=x.map(N=>Ht(N,!0));p(_);return}p(dn(y,new Set([...x]))),v(dn(k))},addSelectedEdges:x=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:y,triggerNodeChanges:p,triggerEdgeChanges:v}=g();if(b){let _=x.map(N=>Ht(N,!0));v(_);return}v(dn(k,new Set([...x]))),p(dn(y,new Set))},unselectNodesAndEdges:({nodes:x,edges:b}={})=>{let{edges:k,nodes:y,nodeLookup:p,triggerNodeChanges:v,triggerEdgeChanges:_}=g(),N=x||y,P=b||k,I=[];for(let A of N)A.selected&&I.push(Ht(A.id,!1));let E=[];for(let A of P)A.selected&&E.push(Ht(A.id,!1));v(I),_(E)},setMinZoom:x=>{let{panZoom:b,maxZoom:k}=g();b?.setScaleExtent([x,k]),h({minZoom:x})},setMaxZoom:x=>{let{panZoom:b,minZoom:k}=g();b?.setScaleExtent([k,x]),h({maxZoom:x})},setTranslateExtent:x=>{g().panZoom?.setTranslateExtent(x),h({translateExtent:x})},resetSelectedElements:()=>{let{edges:x,nodes:b,triggerNodeChanges:k,triggerEdgeChanges:y,elementsSelectable:p}=g();if(!p)return;let v=b.reduce((N,P)=>P.selected?[...N,Ht(P.id,!1)]:N,[]),_=x.reduce((N,P)=>P.selected?[...N,Ht(P.id,!1)]:N,[]);k(v),y(_)},setNodeExtent:x=>{let{nodes:b,nodeLookup:k,parentLookup:y,nodeOrigin:p,elevateNodesOnSelect:v,nodeExtent:_,zIndexMode:N}=g();x[0][0]===_[0][0]&&x[0][1]===_[0][1]&&x[1][0]===_[1][0]&&x[1][1]===_[1][1]||(Pr(b,k,y,{nodeOrigin:p,nodeExtent:x,elevateNodesOnSelect:v,checkEquality:!1,zIndexMode:N}),h({nodeExtent:x}))},panBy:x=>{let{transform:b,width:k,height:y,panZoom:p,translateExtent:v}=g();return fl({delta:x,panZoom:p,transform:b,translateExtent:v,width:k,height:y})},setCenter:async(x,b,k)=>{let{width:y,height:p,maxZoom:v,panZoom:_}=g();if(!_)return!1;let N=typeof k?.zoom<"u"?k.zoom:v;return await _.setViewport({x:y/2-x*N,y:p/2-b*N,zoom:N},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Jo}})},updateConnection:x=>{h({connection:x})},reset:()=>h({...dc()})}},Object.is);function Ci({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:a,initialMaxZoom:s,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:h}){let[g]=(0,z.useState)(()=>Eb({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:c,minZoom:a,maxZoom:s,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,R.jsx)(H0,{value:g,children:(0,R.jsx)(dx,{children:(0,R.jsx)(Nx,{children:h})})})}function Nb({children:e,nodes:t,edges:n,defaultNodes:r,defaultEdges:o,width:i,height:a,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h}){return(0,z.useContext)($r)?(0,R.jsx)(R.Fragment,{children:e}):(0,R.jsx)(Ci,{initialNodes:t,initialEdges:n,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:a,fitView:s,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h,children:e})}var Sb={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Cb({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:a,onNodeClick:s,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:h,onConnectStart:g,onConnectEnd:m,onClickConnectStart:x,onClickConnectEnd:b,onNodeMouseEnter:k,onNodeMouseMove:y,onNodeMouseLeave:p,onNodeContextMenu:v,onNodeDoubleClick:_,onNodeDragStart:N,onNodeDrag:P,onNodeDragStop:I,onNodesDelete:E,onEdgesDelete:A,onDelete:L,onSelectionChange:$,onSelectionDragStart:w,onSelectionDrag:S,onSelectionDragStop:C,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:T,onBeforeDelete:F,connectionMode:B,connectionLineType:q=Ke.Bezier,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,deleteKeyCode:re="Backspace",selectionKeyCode:U="Shift",selectionOnDrag:V=!1,selectionMode:Y=Dt.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:te=ln()?"Meta":"Control",zoomActivationKeyCode:Z=ln()?"Meta":"Control",snapToGrid:K,snapGrid:ie,onlyRenderVisibleElements:ae=!1,selectNodesOnDrag:ce,nodesDraggable:be,autoPanOnNodeFocus:Je,nodesConnectable:je,nodesFocusable:We,nodeOrigin:et=mc,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t=!0,defaultViewport:Te=Q0,minZoom:tt=.5,maxZoom:nt=2,translateExtent:Et=nn,preventScrolling:eo=!0,nodeExtent:to,defaultMarkerColor:Tf="#b1b1b7",zoomOnScroll:Lf=!0,zoomOnPinch:$f=!0,panOnScroll:Hf=!1,panOnScrollSpeed:Vf=.5,panOnScrollMode:Bf=ct.Free,zoomOnDoubleClick:Ff=!0,panOnDrag:jf=!0,onPaneClick:Wf,onPaneMouseEnter:qf,onPaneMouseMove:Yf,onPaneMouseLeave:Gf,onPaneScroll:Xf,onPaneContextMenu:Zf,paneClickDistance:Kf=1,nodeClickDistance:Uf=0,children:Qf,onReconnect:Jf,onReconnectStart:eh,onReconnectEnd:th,onEdgeContextMenu:nh,onEdgeDoubleClick:rh,onEdgeMouseEnter:oh,onEdgeMouseMove:ih,onEdgeMouseLeave:ah,reconnectRadius:sh=10,onNodesChange:lh,onEdgesChange:ch,noDragClassName:dh="nodrag",noWheelClassName:uh="nowheel",noPanClassName:fa="nopan",fitView:ha,fitViewOptions:pa,connectOnClick:fh,attributionPosition:hh,proOptions:ph,defaultEdgeOptions:gh,elevateNodesOnSelect:mh=!0,elevateEdgesOnSelect:yh=!1,disableKeyboardA11y:ga=!1,autoPanOnConnect:xh,autoPanOnNodeDrag:bh,autoPanOnSelection:wh=!0,autoPanSpeed:vh,connectionRadius:kh,isValidConnection:_h,onError:Eh,style:Nh,id:ma,nodeDragThreshold:Sh,connectionDragThreshold:Ch,viewport:Mh,onViewportChange:Ih,width:Ph,height:Ah,colorMode:Oh="light",debug:Rh,onScroll:ya,ariaLabelConfig:zh,zIndexMode:xa="basic",...Dh},Th){let no=ma||"1",Lh=nx(Oh),$h=(0,z.useCallback)(ba=>{ba.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ya?.(ba)},[ya]);return(0,R.jsx)("div",{"data-testid":"rf__wrapper",...Dh,onScroll:$h,style:{...Nh,...Sb},ref:Th,className:pe(["react-flow",o,Lh]),id:ma,role:"application",children:(0,R.jsxs)(Nb,{nodes:e,edges:t,width:Ph,height:Ah,fitView:ha,fitViewOptions:pa,minZoom:tt,maxZoom:nt,nodeOrigin:et,nodeExtent:to,zIndexMode:xa,children:[(0,R.jsx)(tx,{nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:h,onConnectStart:g,onConnectEnd:m,onClickConnectStart:x,onClickConnectEnd:b,nodesDraggable:be,autoPanOnNodeFocus:Je,nodesConnectable:je,nodesFocusable:We,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t,elevateNodesOnSelect:mh,elevateEdgesOnSelect:yh,minZoom:tt,maxZoom:nt,nodeExtent:to,onNodesChange:lh,onEdgesChange:ch,snapToGrid:K,snapGrid:ie,connectionMode:B,translateExtent:Et,connectOnClick:fh,defaultEdgeOptions:gh,fitView:ha,fitViewOptions:pa,onNodesDelete:E,onEdgesDelete:A,onDelete:L,onNodeDragStart:N,onNodeDrag:P,onNodeDragStop:I,onSelectionDrag:S,onSelectionDragStart:w,onSelectionDragStop:C,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:fa,nodeOrigin:et,rfId:no,autoPanOnConnect:xh,autoPanOnNodeDrag:bh,autoPanSpeed:vh,onError:Eh,connectionRadius:kh,isValidConnection:_h,selectNodesOnDrag:ce,nodeDragThreshold:Sh,connectionDragThreshold:Ch,onBeforeDelete:F,debug:Rh,ariaLabelConfig:zh,zIndexMode:xa}),(0,R.jsx)(kb,{onInit:c,onNodeClick:s,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:y,onNodeMouseLeave:p,onNodeContextMenu:v,onNodeDoubleClick:_,nodeTypes:i,edgeTypes:a,connectionLineType:q,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,selectionKeyCode:U,selectionOnDrag:V,selectionMode:Y,deleteKeyCode:re,multiSelectionKeyCode:te,panActivationKeyCode:ne,zoomActivationKeyCode:Z,onlyRenderVisibleElements:ae,defaultViewport:Te,translateExtent:Et,minZoom:tt,maxZoom:nt,preventScrolling:eo,zoomOnScroll:Lf,zoomOnPinch:$f,zoomOnDoubleClick:Ff,panOnScroll:Hf,panOnScrollSpeed:Vf,panOnScrollMode:Bf,panOnDrag:jf,autoPanOnSelection:wh,onPaneClick:Wf,onPaneMouseEnter:qf,onPaneMouseMove:Yf,onPaneMouseLeave:Gf,onPaneScroll:Xf,onPaneContextMenu:Zf,paneClickDistance:Kf,nodeClickDistance:Uf,onSelectionContextMenu:M,onSelectionStart:D,onSelectionEnd:T,onReconnect:Jf,onReconnectStart:eh,onReconnectEnd:th,onEdgeContextMenu:nh,onEdgeDoubleClick:rh,onEdgeMouseEnter:oh,onEdgeMouseMove:ih,onEdgeMouseLeave:ah,reconnectRadius:sh,defaultMarkerColor:Tf,noDragClassName:dh,noWheelClassName:uh,noPanClassName:fa,rfId:no,disableKeyboardA11y:ga,nodeExtent:to,viewport:Mh,onViewportChange:Ih,nodesDraggable:be}),(0,R.jsx)(U0,{onSelectionChange:$}),Qf,(0,R.jsx)(Y0,{proOptions:ph,position:hh}),(0,R.jsx)(q0,{rfId:no,disableKeyboardA11y:ga})]})})}var Wc=xc(Cb),Mb=e=>e.domNode?.querySelector(".react-flow__edgelabel-renderer");function qc({children:e}){let t=le(Mb);return t?(0,fc.createPortal)(e,t):null}var ME=Ie.error014();function Ib({dimensions:e,lineWidth:t,variant:n,className:r}){return(0,R.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:pe(["react-flow__background-pattern",n,r])})}function Pb({radius:e,className:t}){return(0,R.jsx)("circle",{cx:e,cy:e,r:e,className:pe(["react-flow__background-pattern","dots",t])})}var Ue;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ue||(Ue={}));var Ab={[Ue.Dots]:1,[Ue.Lines]:1,[Ue.Cross]:6},Ob=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Yc({id:e,variant:t=Ue.Dots,gap:n=20,size:r,lineWidth:o=1,offset:i=0,color:a,bgColor:s,style:l,className:c,patternClassName:d}){let f=(0,z.useRef)(null),{transform:u,patternId:h}=le(Ob,he),g=r||Ab[t],m=t===Ue.Dots,x=t===Ue.Cross,b=Array.isArray(n)?n:[n,n],k=[b[0]*u[2]||1,b[1]*u[2]||1],y=g*u[2],p=Array.isArray(i)?i:[i,i],v=x?[y,y]:k,_=[p[0]*u[2]+v[0]/2,p[1]*u[2]+v[1]/2],N=`${h}${e||""}`;return(0,R.jsxs)("svg",{className:pe(["react-flow__background",c]),style:{...l,...Vr,"--xy-background-color-props":s,"--xy-background-pattern-color-props":a},ref:f,"data-testid":"rf__background",children:[(0,R.jsx)("pattern",{id:N,x:u[0]%k[0],y:u[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${_[0]},-${_[1]})`,children:m?(0,R.jsx)(Pb,{radius:y/2,className:d}):(0,R.jsx)(Ib,{dimensions:v,lineWidth:o,variant:t,className:d})}),(0,R.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${N})`})]})}Yc.displayName="Background";var Gc=(0,z.memo)(Yc);function Rb(){return(0,R.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,R.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function zb(){return(0,R.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,R.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function Db(){return(0,R.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,R.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Tb(){return(0,R.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,R.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Lb(){return(0,R.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,R.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Tr({children:e,className:t,...n}){return(0,R.jsx)("button",{type:"button",className:pe(["react-flow__controls-button",t]),...n,children:e})}var $b=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Xc({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:a,onFitView:s,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":h}){let g=fe(),{isInteractive:m,minZoomReached:x,maxZoomReached:b,ariaLabelConfig:k}=le($b,he),{zoomIn:y,zoomOut:p,fitView:v}=$n(),_=()=>{y(),i?.()},N=()=>{p(),a?.()},P=()=>{v(o),s?.()},I=()=>{g.setState({nodesDraggable:!m,nodesConnectable:!m,elementsSelectable:!m}),l?.(!m)};return(0,R.jsxs)(Hr,{className:pe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":h??k["controls.ariaLabel"],children:[t&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Tr,{onClick:_,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:b,children:(0,R.jsx)(Rb,{})}),(0,R.jsx)(Tr,{onClick:N,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:x,children:(0,R.jsx)(zb,{})})]}),n&&(0,R.jsx)(Tr,{className:"react-flow__controls-fitview",onClick:P,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,R.jsx)(Db,{})}),r&&(0,R.jsx)(Tr,{className:"react-flow__controls-interactive",onClick:I,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:m?(0,R.jsx)(Lb,{}):(0,R.jsx)(Tb,{})}),d]})}Xc.displayName="Controls";var Zc=(0,z.memo)(Xc);function Hb({id:e,x:t,y:n,width:r,height:o,style:i,color:a,strokeColor:s,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:h}){let{background:g,backgroundColor:m}=i||{},x=a||g||m;return(0,R.jsx)("rect",{className:pe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:r,height:o,style:{fill:x,stroke:s,strokeWidth:l},shapeRendering:f,onClick:h?b=>h(b,e):void 0})}var Vb=(0,z.memo)(Hb),Bb=e=>e.nodes.map(t=>t.id),_i=e=>e instanceof Function?e:()=>e;function Fb({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Vb,onClick:a}){let s=le(Bb,he),l=_i(t),c=_i(e),d=_i(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,R.jsx)(R.Fragment,{children:s.map(u=>(0,R.jsx)(Wb,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:a,shapeRendering:f},u))})}function jb({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:s,onClick:l}){let{node:c,x:d,y:f,width:u,height:h}=le(g=>{let m=g.nodeLookup.get(e);if(!m)return{node:void 0,x:0,y:0,width:0,height:0};let x=m.internals.userNode,{x:b,y:k}=m.internals.positionAbsolute,{width:y,height:p}=Re(x);return{node:x,x:b,y:k,width:y,height:p}},he);return!c||c.hidden||!si(c)?null:(0,R.jsx)(s,{x:d,y:f,width:u,height:h,style:c.style,selected:!!c.selected,className:r(c),color:t(c),borderRadius:o,strokeColor:n(c),strokeWidth:i,shapeRendering:a,onClick:l,id:c.id})}var Wb=(0,z.memo)(jb),qb=(0,z.memo)(Fb),Yb=200,Gb=150,Xb=e=>!e.hidden,Zb=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let r of e.nodeLookup.values())if(!r.hidden){n=!0;break}return{viewBB:t,boundingRect:n?oi(rn(e.nodeLookup,{filter:Xb}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},uc=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,Kb=(e,t)=>uc(e.viewBB,t.viewBB)&&uc(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Ub="react-flow__minimap-desc";function Kc({style:e,className:t,nodeStrokeColor:n,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:s,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:h,onNodeClick:g,pannable:m=!1,zoomable:x=!1,ariaLabel:b,inversePan:k,zoomStep:y=1,offsetScale:p=5}){let v=fe(),_=(0,z.useRef)(null),{boundingRect:N,panZoom:P,viewBB:I,rfId:E,translateExtent:A,flowWidth:L,flowHeight:$,ariaLabelConfig:w}=le(Zb,Kb),S=e?.width??Yb,C=e?.height??Gb,M=N.width/S,D=N.height/C,T=Math.max(M,D),F=T*S,B=T*C,q=p*T,J=N.x-(F-N.width)/2-q,G=N.y-(B-N.height)/2-q,ee=F+q*2,re=B+q*2,U=`${Ub}-${E}`,V=(0,z.useRef)(0),Y=(0,z.useRef)();V.current=T,(0,z.useEffect)(()=>{let ie=v.getState().panZoom;if(_.current&&ie)return Y.current=bl({domNode:_.current,panZoom:ie,getTransform:()=>v.getState().transform,getViewScale:()=>V.current}),()=>{Y.current?.destroy()}},[P]),(0,z.useEffect)(()=>{Y.current?.update({translateExtent:A,width:L,height:$,inversePan:k,pannable:m,zoomStep:y,zoomable:x})},[m,x,k,y,A,L,$]);let ne=h?ie=>{let[ae,ce]=Y.current?.pointer(ie)||[0,0];h(ie,{x:ae,y:ce})}:void 0,te=(0,z.useCallback)((ie,ae)=>{let ce=v.getState().nodeLookup.get(ae).internals.userNode;g?.(ie,ce)},[g]),Z=g?te:void 0,K=b??w["minimap.ariaLabel"];return(0,R.jsx)(Hr,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*T:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:pe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,R.jsxs)("svg",{width:S,height:C,viewBox:`${J} ${G} ${ee} ${re}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":U,ref:_,onClick:ne,children:[K&&(0,R.jsx)("title",{id:U,children:K}),(0,R.jsx)(qb,{onClick:Z,nodeColor:r,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:a,nodeComponent:s}),(0,R.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-q},${G-q}h${ee+q*2}v${re+q*2}h${-ee-q*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Kc.displayName="MiniMap";var Uc=(0,z.memo)(Kc),Qb=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Jb={[bt.Line]:"right",[bt.Handle]:"bottom-right"};function ew({nodeId:e,position:t,variant:n=bt.Handle,className:r,style:o=void 0,children:i,color:a,minWidth:s=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:h=!0,shouldResize:g,onResizeStart:m,onResize:x,onResizeEnd:b}){let k=_c(),y=typeof e=="string"?e:k,p=fe(),v=(0,z.useRef)(null),_=n===bt.Handle,N=le((0,z.useCallback)(Qb(_&&h),[_,h]),he),P=(0,z.useRef)(null),I=t??Jb[n];(0,z.useEffect)(()=>{if(!(!v.current||!y))return P.current||(P.current=El({domNode:v.current,nodeId:y,getStoreItems:()=>{let{nodeLookup:A,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,domNode:C}=p.getState();return{nodeLookup:A,transform:L,snapGrid:$,snapToGrid:w,nodeOrigin:S,paneDomNode:C}},onChange:(A,L)=>{let{triggerNodeChanges:$,nodeLookup:w,parentLookup:S,nodeOrigin:C}=p.getState(),M=[],D={x:A.x,y:A.y},T=w.get(y);if(T&&T.expandParent&&T.parentId){let F=T.origin??C,B=A.width??T.measured.width??0,q=A.height??T.measured.height??0,J={id:T.id,parentId:T.parentId,rect:{width:B,height:q,...li({x:A.x??T.position.x,y:A.y??T.position.y},{width:B,height:q},T.parentId,w,F)}},G=Ar([J],w,S,C);M.push(...G),D.x=A.x?Math.max(F[0]*B,A.x):void 0,D.y=A.y?Math.max(F[1]*q,A.y):void 0}if(D.x!==void 0&&D.y!==void 0){let F={id:y,type:"position",position:{...D}};M.push(F)}if(A.width!==void 0&&A.height!==void 0){let B={id:y,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:A.width,height:A.height}};M.push(B)}for(let F of L){let B={...F,type:"position"};M.push(B)}$(M)},onEnd:({width:A,height:L})=>{let $={id:y,type:"dimensions",resizing:!1,dimensions:{width:A,height:L}};p.getState().triggerNodeChanges([$])}})),P.current.update({controlPosition:I,boundaries:{minWidth:s,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:m,onResize:x,onResizeEnd:b,shouldResize:g}),()=>{P.current?.destroy()}},[I,s,l,c,d,f,m,x,b,g]);let E=I.split("-");return(0,R.jsx)("div",{className:pe(["react-flow__resize-control","nodrag",...E,n,r]),ref:v,style:{...o,scale:N,...a&&{[_?"backgroundColor":"borderColor"]:a}},children:i})}var IE=(0,z.memo)(ew);var Zi=Ee(vf(),1);function dk(e,t){return Math.abs(e.x-t.x)<.5?`L${Qe(t.x)} ${Qe(t.y)}`:Math.abs(e.y-t.y)<.5?`L${Qe(t.x)} ${Qe(t.y)}`:`L${Qe(t.x)} ${Qe(e.y)} L${Qe(t.x)} ${Qe(t.y)}`}function Qe(e){return Math.round(e*10)/10}function wt(e,t){switch(t){case"l":return{x:e.x,y:e.y+e.h/2};case"r":return{x:e.x+e.w,y:e.y+e.h/2};case"t":return{x:e.x+e.w/2,y:e.y};case"b":return{x:e.x+e.w/2,y:e.y+e.h}}}function vt(e,t){switch(t){case"l":return{x:e.x-16,y:e.y};case"r":return{x:e.x+16,y:e.y};case"t":return{x:e.x,y:e.y-16};case"b":return{x:e.x,y:e.y+16}}}function kf(e,t){let n=e.x+e.w/2,r=e.y+e.h/2,o=t.x+t.w/2,i=t.y+t.h/2,a=o-n,s=i-r;return Math.abs(a)>(e.w+t.w)/2?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:Math.abs(s)>(e.h+t.h)/2?s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}:Math.abs(a)>=Math.abs(s)?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}}function _f(e,t,n,r,o,i){if(i===r||i===o)return!1;let a=Math.min(e.x,t.x),s=Math.max(e.x,t.x),l=Math.min(e.y,t.y),c=Math.max(e.y,t.y);return!(s<n.x+5||a>n.x+n.w-5||c<n.y+5||l>n.y+n.h-5)}function Xi(e,t,n,r){let o=0;for(let i=0;i<e.length-1;i++){let a=e[i],s=e[i+1];for(let l of t)_f(a,s,l.rect,n,r,l.id)&&o++}return o}function uk(e,t,n,r){for(let o=0;o<e.length-1;o++){let i=e[o],a=e[o+1];for(let s of t)if(_f(i,a,s.rect,n,r,s.id))return{box:s,index:o}}return null}function fk(e,t,n,r,o,i,a,s){let l=wt(n,o),c=wt(r,i),d=vt(l,o),f=vt(c,i),u=o==="r"||o==="l",h=uk(e,t,a,s),g=t.filter(p=>p.id!==a&&p.id!==s),m=[];if(!h)return null;let x=h.box.rect;if(u)for(let p of[x.y-10,x.y+x.h+10])m.push([l,d,{x:d.x,y:p},{x:f.x,y:p},f,c]);else for(let p of[x.x-10,x.x+x.w+10])m.push([l,d,{x:p,y:d.y},{x:p,y:f.y},f,c]);u&&(m.push([l,d,{x:d.x,y:Math.min(...g.map(p=>p.rect.y))-10},{x:f.x,y:Math.min(...g.map(p=>p.rect.y))-10},f,c]),m.push([l,d,{x:d.x,y:Math.max(...g.map(p=>p.rect.y+p.rect.h))+10},{x:f.x,y:Math.max(...g.map(p=>p.rect.y+p.rect.h))+10},f,c]));let b=null,k=Number.POSITIVE_INFINITY,y=Number.POSITIVE_INFINITY;for(let p of m){let v=Xi(p,t,a,s),_=Ef(p);(v<k||v===k&&_<y)&&(b=p,k=v,y=_)}return b?{points:b,hits:k}:null}function hk(e,t,n,r,o,i,a,s){let l=wt(e,r),c=wt(t,o),d=vt(l,r),f=vt(c,o),u=r==="r"||r==="l",h=p=>p==="r"||p==="b"?1:-1,g=n.filter(p=>p.id!==a&&p.id!==s),m=(i-1)*7,x=[];if(u){let p=new Set;for(let v of g)p.add(v.rect.y-10-m),p.add(v.rect.y+v.rect.h+10+m);p.add(Math.min(e.y,t.y)-30-m),p.add(Math.max(e.y+e.h,t.y+t.h)+30+m);for(let v of p)for(let _ of[0,1,2]){let N=v+(v<Math.min(e.y,t.y)?-_:_)*7;x.push([l,d,{x:d.x,y:N},{x:f.x,y:N},f,c])}x.push([l,d,{x:d.x,y:(d.y+f.y)/2},{x:f.x,y:(d.y+f.y)/2},f,c])}else{let p=new Set;for(let v of g)p.add(v.rect.x-10-m),p.add(v.rect.x+v.rect.w+10+m);p.add(Math.min(e.x,t.x)-30-m),p.add(Math.max(e.x+e.w,t.x+t.w)+30+m);for(let v of p)for(let _ of[0,1,2]){let N=v+(v<Math.min(e.x,t.x)?-_:_)*7;x.push([l,d,{x:N,y:d.y},{x:N,y:f.y},f,c])}x.push([l,d,{x:(d.x+f.x)/2,y:d.y},{x:(d.x+f.x)/2,y:f.y},f,c])}let b=x[0],k=Number.POSITIVE_INFINITY,y=Number.POSITIVE_INFINITY;for(let p of x){let v=Xi(p,n,a,s),_=Ef(p);(v<k||v===k&&_<y)&&(b=p,k=v,y=_)}return{points:b,hits:k}}function Ef(e){let t=0;for(let n=0;n<e.length-1;n++)t+=Math.abs(e[n].x-e[n+1].x)+Math.abs(e[n].y-e[n+1].y);return t}function pk(e){let t=[];for(let r of e){let o=t[t.length-1];o&&Math.abs(o.x-r.x)<.6&&Math.abs(o.y-r.y)<.6||t.push(r)}if(t.length<2)return"";let n=`M${Qe(t[0].x)} ${Qe(t[0].y)}`;for(let r=1;r<t.length;r++)n+=dk(t[r-1],t[r]);return n}function Yr(e,t){let n=[...t.entries()].map(([a,s])=>({id:a,rect:s})),r=new Map,o=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=kf(s,l),d=`${c.source}${c.target}`,f=(r.get(d)||0)+1;r.set(d,f),o.set(a.id,(f-1)%9+1)}let i=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=kf(s,l),d=o.get(a.id)||1,f=c.source,u=c.target,h=f==="r"||f==="l",g=s.x+s.w/2<=l.x+l.w/2?s:l,m=g===s?l:s,x=s.y+s.h/2<=l.y+l.h/2?s:l,b=x===s?l:s,k;if(h){let _=f==="r"?g:m,N=_===s?l:s,P=wt(_,f),I=wt(N,u),E=vt(P,f),A=vt(I,u),L=(E.x+A.x)/2;L=f==="r"?Math.max(L,E.x+8,A.x+8):Math.min(L,E.x-8,A.x-8),L+=(d-1)*7*(f==="r"?1:-1),k=[P,E,{x:L,y:E.y},{x:L,y:A.y},A,I]}else{let _=f==="b"?x:b,N=_===s?l:s,P=wt(_,f),I=wt(N,u),E=vt(P,f),A=vt(I,u),L=(E.y+A.y)/2;L=f==="b"?Math.max(L,E.y+8,A.y+8):Math.min(L,E.y-8,A.y-8),L+=(d-1)*7*(f==="b"?1:-1),k=[P,E,{x:E.x,y:L},{x:A.x,y:L},A,I]}let y=!1,p=Xi(k,n,a.source,a.target);if(p>0){let _=fk(k,n,s,l,c.source,c.target,a.source,a.target);if(_&&_.hits<p&&(k=_.points,p=_.hits,y=!0),p>0){let N=hk(s,l,n,c.source,c.target,d,a.source,a.target);N.hits<p&&(k=N.points,p=N.hits,y=!0)}}let v=pk(k);v&&i.set(a.id,{path:v,sourceSide:c.source,targetSide:c.target,detour:y})}return i}var Gr=208,Fn=52,Ki=156,Nf=36;function Ui(e){return e?.meta?.isLayer?{w:Ki,h:Nf}:e?.kind==="layer"?{w:Ki,h:Nf}:{w:Gr,h:Fn}}function jn(e,t,n,r,o){return{id:e.id,type:"ariKind",position:{x:t,y:n},width:r.w,height:r.h,draggable:o.draggable,data:{node:e}}}var gk={import:"var(--ari-border-strong)",render:"var(--ari-k-component)",route:"var(--ari-k-route)",event:"var(--ari-k-route)",call:"var(--ari-k-function)",data:"var(--ari-k-data)",flow:"var(--ari-k-component)",serves:"var(--ari-k-data)",used:"var(--ari-k-db)",feeds:"var(--ari-k-data)"};function mk(e,t){let n=!!e.ai,r=t.highlight.size>0&&!(t.highlight.has(e.source)&&t.highlight.has(e.target)),o="var(--ari-border-strong)",i=gk[String(e.kind||"")]||o,a=n?"var(--ari-accent)":t.colorful===!1?o:i,s=Math.min(3,Math.max(.8,t.edgeWidth??1.35));return{id:e.id,source:e.source,target:e.target,type:"ariOrtho",animated:t.animated&&n,markerEnd:{type:"arrowclosed",width:6.5,height:6.5,color:a},style:{stroke:a,strokeWidth:s,opacity:r?.08:.85},data:{label:e.label,kind:e.kind}}}function yk(e){let t=e.match(/[MLA][^MLA]*/g)||[];if(t.length<2)return e;let n=a=>(a.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),r=a=>(Math.round(a*10)/10).toString(),o=[],i=null;for(let a of t){let s=n(a);if(a[0]==="M"){i={x:s[0],y:s[1]},o.push(`M${r(i.x)} ${r(i.y)}`);continue}if(a[0]==="A"){o.push(a),i={x:s[5]??i?.x??0,y:s[6]??i?.y??0};continue}let l={x:s[0],y:s[1]};i&&Math.abs(i.x-l.x)>.6&&Math.abs(i.y-l.y)>.6&&o.push(`L${r(l.x)} ${r(i.y)}`),o.push(`L${r(l.x)} ${r(l.y)}`),i=l}return o.join("")}function xk(e,t,n,r=9){if(n<=1||t<0)return e;let o=e.match(/[MLA][^MLA]*/g)||[];if(o.length<3)return e;let i=h=>(h.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a=(t-(n-1)/2)*r;if(!Math.abs(a))return e;let s=h=>(Math.round(h*10)/10).toString(),l={x:i(o[0])[0],y:i(o[0])[1]},c={x:i(o[1])[0],y:i(o[1])[1]},d={x:i(o[2])[0],y:i(o[2])[1]},f=Math.abs(l.y-c.y)<.5,u=[`M${s(l.x)} ${s(l.y)}`,`L${s(c.x)} ${s(c.y)}`];f?(u.push(`L${s(c.x)} ${s(c.y+a)}`),u.push(`L${s(d.x)} ${s(d.y+a)}`)):(u.push(`L${s(c.x+a)} ${s(c.y)}`),u.push(`L${s(d.x+a)} ${s(d.y)}`));for(let h=3;h<o.length;h++){let g=o[h];if(g[0]==="A"){u.push(g);continue}let m=i(g);u.push(`${g[0]}${s(m[0])} ${s(m[1])}`)}return u.join("")}function Xr(e,t,n,r){let o=new Map;for(let[f,u]of n)o.set(f,{x:u.x,y:u.y,w:u.w,h:u.h});let i=r.filter(f=>o.has(f.source)&&o.has(f.target)),a=Yr(i,o),s=new Map;for(let f of i){let u=a.get(f.id);if(!u)continue;let h=`${f.source}`;s.has(h)||s.set(h,[]),s.get(h).push({id:f.id,target:f.target,path:u.path})}let l=new Map;for(let[,f]of s){if(f.length<2)continue;let u=m=>{let x=(m.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return x.length>=4?Math.abs(x[1]-x[3])<.5?x[2]:x[3]:0};f.sort((m,x)=>u(m.path)-u(x.path));let h=m=>{let x=(m.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return x.length<4?"?":Math.abs(x[1]-x[3])<.5?x[2]>x[0]?"r":"l":x[3]>x[1]?"b":"t"},g=new Map;for(let m of f){let x=h(m.path);g.has(x)||g.set(x,[]),g.get(x).push(m)}for(let[,m]of g)m.length<2||m.forEach((x,b)=>l.set(x.id,{index:b,count:m.length}))}let c=new Map(e.edges.map(f=>[f.id,f])),d=`${e.view}:${e.generatedAt||0}`;return i.map(f=>{let u=mk(c.get(f.id)||f,t),h=a.get(f.id),g=l.get(f.id),m=h?.path||"";if(h&&g){let x=xk(h.path,g.index,g.count);x&&Sf(x,o,f.source,f.target)<=Sf(m,o,f.source,f.target)&&(m=x)}return u.data={...u.data||{},path:m?yk(m):"",layoutKey:d},u})}function Sf(e,t,n,r){let o=e.match(/[MLA][^MLA]*/g)||[],i={x:0,y:0},a=0;for(let s of o){let l=(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(s[0]==="M"){i={x:l[0],y:l[1]};continue}if(s[0]==="A"){i={x:l[5]??i.x,y:l[6]??i.y};continue}let c={x:l[0],y:l[1]},d=Math.min(i.x,c.x),f=Math.max(i.x,c.x),u=Math.min(i.y,c.y),h=Math.max(i.y,c.y);for(let[g,m]of t)g===n||g===r||f>m.x+3&&d<m.x+m.w-3&&h>m.y+3&&u<m.y+m.h-3&&a++;i=c}return a}function bk(e,t){let n=["entry","ui","logic","data"],r=new Map,o=new Map;for(let u of e.nodes){if(u.meta?.isLayer||u.kind==="layer"){o.set(String(u.meta?.row||""),u);continue}let h=String(u.meta?.row||"logic");r.has(h)||r.set(h,[]),r.get(h).push(u)}let i=[],a=new Map,s=t.compact?18:26,l=t.compact?96:118,c=8;for(let u of n){let h=r.get(u)||[],g=o.get(u);if(g){let x=Ui(g);i.push(jn(g,0,c+8,x,{draggable:t.draggable})),a.set(g.id,{x:0,y:c+8,w:x.w,h:x.h})}let m=Ki+34;for(let x of h){let b=Ui(x);i.push(jn(x,m,c,b,{draggable:t.draggable})),a.set(x.id,{x:m,y:c,w:b.w,h:b.h}),m+=b.w+s}c+=l}let d=new Set(i.map(u=>u.id)),f=Xr(e,t,a,e.edges.filter(u=>d.has(u.source)&&d.has(u.target)));return{nodes:i,edges:f,height:c}}function wk(e,t){let n=new Zi.default.graphlib.Graph({multigraph:!0,compound:!1}),r=t.density==="compact",o=t.direction==="RIGHT",i=r?74:112,a=r?26:40;n.setGraph({rankdir:t.direction,nodesep:a,ranksep:i,edgesep:20,marginx:24,marginy:24,ranker:"tight-tree",acyclicer:"greedy",align:"UL"}),n.setDefaultEdgeLabel(()=>({}));let s=new Map;for(let p of e.nodes){let v=Ui(p);s.set(p.id,v),n.setNode(p.id,{width:v.w,height:v.h})}for(let p of e.edges)if(!(!s.has(p.source)||!s.has(p.target)))try{n.setEdge(p.source,p.target,{},p.id)}catch{}try{Zi.default.layout(n)}catch{}let l=new Map,c=[];for(let p of e.nodes){let v=n.node(p.id),_=s.get(p.id)||{w:Gr,h:Fn};if(!v||!Number.isFinite(v.x)){c.push({node:p,dim:_});continue}let N=o?v.x:v.y,P=Math.round(N/10);l.has(P)||l.set(P,[]),l.get(P).push({node:p,dim:_,center:o?v.y:v.x})}let d=new Map,f=[],u=[...l.keys()].sort((p,v)=>p-v),h=o?i:a,g=o?a:i,m=u.map(p=>{let v=l.get(p).sort((P,I)=>P.center-I.center),_=v.reduce((P,I)=>P+(o?I.dim.h:I.dim.w),0)+g*(v.length-1),N=Math.max(...v.map(P=>o?P.dim.w:P.dim.h));return{col:p,items:v,extent:_,depth:N}}),x=Math.max(0,...m.map(p=>p.extent)),b=0;for(let p of m){let _=(x-p.extent)/2;for(let N of p.items){let P=o?p.depth:N.dim.w,I=o?N.dim.h:p.depth,E=o?b:_,A=o?_:b,L=o?b:_+(P-N.dim.w)/2,$=o?_+(I-N.dim.h)/2:b;d.set(N.node.id,{x:L,y:$,w:N.dim.w,h:N.dim.h}),f.push(jn(N.node,L,$,N.dim,{draggable:t.draggable})),_+=(o?N.dim.h:N.dim.w)+g}b+=p.depth+h}let k=b;for(let p of c)d.set(p.node.id,{x:o?k:0,y:o?0:k,w:p.dim.w,h:p.dim.h}),f.push(jn(p.node,o?k:0,o?0:k,p.dim,{draggable:t.draggable})),k+=(o?p.dim.w:p.dim.h)+g;let y=Xr(e,t,d,e.edges);return{nodes:f,edges:y,height:0}}function vk(e,t){let n=new Map;for(let c of e.nodes){let d=String(c.chain||c.meta?.chain||"\u4E3B\u6D41\u7A0B"),f=/@(\d+)$/.exec(String(c.id)),u=f?Number(f[1]):Number.MAX_SAFE_INTEGER;n.has(d)||n.set(d,[]),n.get(d).push({node:c,step:u})}let r=[],o=new Map,i=t.compact?44:62,a=t.compact?26:38,s=8;for(let[,c]of n){c.sort((f,u)=>f.step-u.step);let d=0;for(let f of c){let u={w:Gr,h:Fn};r.push(jn(f.node,d,s,u,{draggable:t.draggable})),o.set(f.node.id,{x:d,y:s,w:u.w,h:u.h}),d+=u.w+i}s+=Fn+a}let l=Xr(e,t,o,e.edges);return{nodes:r,edges:l,height:s}}function kk(e){let t=[...new Set(e.map(o=>Math.round(o.position.x/140)))].sort((o,i)=>o-i),n=new Map(t.map((o,i)=>[o,t.length-1-i])),r=Math.max(1,t.length-1);for(let o of e){let i=n.get(Math.round(o.position.x/140))??0;o.position={x:o.position.x-i*26,y:o.position.y-i*17};let a=i/r;o.data={...o.data,depth:i,scale:1+a*.06,far:a},o.zIndex=-i}return e}function _k(e){let t=new Map;for(let n of e)t.set(n.id,{x:n.position.x,y:n.position.y,w:n.width||Gr,h:n.height||Fn});return t}function Cf(e,t){let n=t.highlight??new Set,r={draggable:!0,animated:t.animate,highlight:n,compact:!!t.compact,colorful:t.colorful!==!1,edgeWidth:t.edgeWidth??1.35},i=e.view==="overview"?bk(e,r):e.view==="flow"?vk(e,r):wk(e,{...r,direction:t.direction,density:t.density});if(!t.mode3d)return i;let a=kk(i.nodes),s=_k(a),l=new Set(a.map(d=>d.id)),c=e.edges.filter(d=>l.has(d.source)&&l.has(d.target));return{nodes:a,edges:Xr(e,r,s,c),height:i.height}}var Pe=Ee(require("react"),1);function Qi(e){if(!e.match(/-?\d+(?:\.\d+)?/g))return[];let n=e.match(/[MLA][^MLA]*/g)||[],r=[],o={x:0,y:0};for(let i of n){let a=(i.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),s=i[0];if(s==="M"||s==="L"){let l={x:a[0],y:a[1]};s==="L"&&r.push([o,l]),o=l}else s==="A"&&(o={x:a[5]??o.x,y:a[6]??o.y})}return r.filter(([i,a])=>Math.abs(i.x-a.x)<.5||Math.abs(i.y-a.y)<.5)}function Ek(e,t,n){let[r,o]=e,[i,a]=t,s=Math.abs(r.y-o.y)<.5,l=Math.abs(i.y-a.y)<.5;if(s===l)return null;let[c,d]=s?[e,t]:[t,e],f=c[0].y,u=d[0].x,h=(g,m,x)=>g>Math.min(m,x)+n&&g<Math.max(m,x)-n;return!h(u,c[0].x,c[1].x)||!h(f,d[0].y,d[1].y)?null:{x:u,y:f}}function Nk(e,t){if(!t.length||!Qi(e).length)return e;let r=5.5,o=e.match(/[MLA][^MLA]*/g)||[],i=c=>(c.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a="",s={x:0,y:0},l=c=>(Math.round(c*10)/10).toString();for(let c of o){let d=i(c),f=c[0];if(f==="M"){s={x:d[0],y:d[1]},a+=`M${l(s.x)} ${l(s.y)}`;continue}if(f==="A"){a+=c,s={x:d[5]??s.x,y:d[6]??s.y};continue}let u={x:d[0],y:d[1]},g=Math.abs(s.y-u.y)<.5?t.filter(x=>Math.abs(x.y-s.y)<.5&&x.x>Math.min(s.x,u.x)+r+2&&x.x<Math.max(s.x,u.x)-r-2).sort((x,b)=>(x.x-b.x)*Math.sign(u.x-s.x)):[];if(!g.length){a+=`L${l(u.x)} ${l(u.y)}`,s=u;continue}let m=s;for(let x of g){let b=Math.sign(u.x-s.x)||1,k={x:x.x-r*b,y:x.y},y={x:x.x+r*b,y:x.y};a+=`L${l(k.x)} ${l(k.y)}`,a+=`A${r} ${r} 0 0 1 ${l(y.x)} ${l(y.y)}`,m=y}a+=`L${l(u.x)} ${l(u.y)}`,s=u}return a}function Sk(e){let{id:t,data:n,style:r,markerEnd:o,label:i}=e,a=n?.path||e.path||"",s=n?.layoutKey||"",[l,c]=Pe.useState(""),[d,f]=Pe.useState([]);if(Pe.useEffect(()=>{if(!a)return;let h=globalThis.__ariEdgePaths||=new Map;globalThis.__ariEdgeKey!==s&&(h.clear(),globalThis.__ariEdgeKey=s),h.set(t,a);let g=[...h.keys()].sort(),m=[];for(let p of g){if(p===t)break;let v=h.get(p);v&&m.push(v)}let x=Qi(a),b=[];for(let p of m)for(let v of Qi(p))for(let _ of x){let N=Ek(_,v,7);N&&b.push(N)}let k=[];for(let p of b)k.some(v=>Math.abs(v.x-p.x)<3&&Math.abs(v.y-p.y)<3)||k.push(p);k.length>20&&(k.length=20);let y=`${s}|${k.map(p=>`${Math.round(p.x)},${Math.round(p.y)}`).join("|")}`;y!==l&&(c(y),f(k))},[a,t,s,l]),!a){let h=e.sourceX??0,g=e.sourceY??0,m=e.targetX??h+40,x=e.targetY??g;return Pe.createElement(Vt,{id:t,path:`M${h} ${g} L${m} ${x}`,style:r,markerEnd:o,interactionWidth:14})}let u=Nk(a,d);return Pe.createElement(Pe.Fragment,null,Pe.createElement(Vt,{id:t,path:u,style:r,markerEnd:o,interactionWidth:14}),i?Pe.createElement(qc,null,Pe.createElement("div",{className:"ari-edge-label",style:{transform:`translate(-50%, -50%) translate(${n?.labelX??0}px, ${n?.labelY??0}px)`}},i)):null)}var Mf={ariOrtho:Sk};var Ck=oe.memo(function(t){let{data:n,selected:r}=t,o=n.node||{},i=!!(o.meta&&o.meta.isLayer)||o.kind==="layer",a=ft[o.kind]||"var(--ari-k-function)",s=typeof n.scale=="number"?n.scale:1,l=typeof n.far=="number"?n.far:0;return oe.createElement("div",{className:"ari-node","data-selected":r?"1":"0","data-dim":n.dim?"1":void 0,"data-focus":n.focus?"1":void 0,"data-layer":i?"1":void 0,"data-far":l>.05?String(Math.round(l*100)):void 0,style:{"--ari-kind":a,transform:s!==1?`scale(${s})`:void 0,transformOrigin:"left center",filter:l>.05?`brightness(${1-l*.28})`:void 0},title:o.sub?`${o.label}
${o.sub}`:o.label},oe.createElement("span",{className:"ari-node-bar"}),oe.createElement("div",{className:"ari-node-body"},oe.createElement("div",{className:"ari-node-top"},oe.createElement("span",{className:"ari-node-label"},o.label),o.ai?oe.createElement("span",{className:"ari-node-ai"},"AI"):null),o.sub?oe.createElement("span",{className:"ari-node-sub"},o.sub):null),oe.createElement(dt,{id:"l",type:"target",position:X.Left,className:"ari-handle",style:Zr,isConnectable:!1}),oe.createElement(dt,{id:"r",type:"source",position:X.Right,className:"ari-handle",style:Zr,isConnectable:!1}),oe.createElement(dt,{id:"t",type:"target",position:X.Top,className:"ari-handle",style:Zr,isConnectable:!1}),oe.createElement(dt,{id:"b",type:"source",position:X.Bottom,className:"ari-handle",style:Zr,isConnectable:!1}))}),Mk={ariKind:Ck},Ik={type:"ariOrtho"},Zr={width:1,height:1,minWidth:1,minHeight:1,opacity:0,border:"none",background:"transparent",pointerEvents:"none"};function Pk(e,t,n){let r=new Set([n]);for(let o of t)o.source===n?r.add(o.target):o.target===n&&r.add(o.source);return r}function Ak(e){let{graph:t,direction:n,density:r,animate:o,colorful:i,edgeWidth:a,mode3d:s,selectedId:l,highlight:c,highlightKey:d,onSelect:f}=e,{fitView:u}=$n(),[h,g]=oe.useState([]),[m,x]=oe.useState([]),b=`${t.view}:${t.generatedAt||0}:${t.nodes.length}:${t.edges.length}:${n}:${r}:${i}:${a}:${s}`;oe.useEffect(()=>{let E=typeof performance<"u"?performance.now():Date.now(),A=Cf(t,{direction:n,density:r,animate:o,colorful:i,edgeWidth:a,mode3d:s,highlight:new Set});g(A.nodes),x(A.edges);let L=(typeof performance<"u"?performance.now():Date.now())-E;try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:"perf:layout",error:`${t.view} nodes=${A.nodes.length} edges=${A.edges.length} layout=${L.toFixed(1)}ms`})}).catch(()=>{})}catch{}let $=setTimeout(()=>{try{u({padding:.12,duration:o?240:0,minZoom:.45,maxZoom:1.05})}catch{}},50);return()=>clearTimeout($)},[b]),oe.useEffect(()=>{globalThis.__ariEdgePaths=new Map},[b]);let k=oe.useMemo(()=>d?c.size?{ids:c,key:`h:${d}`}:null:l?{ids:Pk(h,m,l),key:`s:${l}`}:null,[l,d,c,h,m]),y=oe.useMemo(()=>h.map(E=>{let A=k?k.ids.has(E.id):!0,L=k?!A:!1,$=E.id===l,w=!!E.data?.dim,S=!!E.data?.focus;return w===L&&S===A&&!!E.selected===$?E:{...E,selected:$,data:{...E.data,dim:L,focus:A}}}),[h,l,k]),p=oe.useMemo(()=>k?m.map(E=>{let A=k.ids.has(E.source)&&k.ids.has(E.target);return{...E,zIndex:A?2:0,style:A?{...E.style||{},opacity:1,strokeWidth:1.8}:{...E.style||{},opacity:.07}}}):m.some(E=>E.zIndex!==void 0)?m.map(E=>{let A={...E};return delete A.zIndex,A}):m,[m,k]),v=oe.useRef([]);oe.useEffect(()=>{v.current=h},[h]);let _=oe.useCallback((E,A)=>{if(!A.length)return;let L=new Set(A),$=new Map;for(let w of E)$.set(w.id,{x:w.position.x,y:w.position.y,w:w.width||208,h:w.height||52});x(w=>{let S=!1,C=w.map(M=>{if(!L.has(M.source)&&!L.has(M.target))return M;let D=Yr([M],$).get(M.id);return!D||!D.path||M.data?.path===D.path?M:(S=!0,{...M,data:{...M.data||{},path:D.path}})});return S?C:w})},[]),N=oe.useCallback(E=>{let A=v.current,L=Ni(E,A);v.current=L,g(L);let $=E.filter(w=>w.type==="position"&&w.position).map(w=>w.id);$.length&&_(L,$)},[_]),P=oe.useCallback((E,A)=>f(A.data?.node),[f]),I=oe.useCallback(()=>f(null),[f]);return oe.createElement(Wc,{className:s?"ari-flow-3d":void 0,nodes:y,edges:p,nodeTypes:Mk,edgeTypes:Mf,onNodesChange:N,onNodeClick:P,onPaneClick:I,nodesDraggable:!0,nodesConnectable:!1,elementsSelectable:!0,onlyRenderVisibleElements:!0,fitView:!0,fitViewOptions:{padding:.12,minZoom:.45,maxZoom:1.05},minZoom:.1,maxZoom:1.8,proOptions:{hideAttribution:!0},defaultEdgeOptions:Ik},oe.createElement(Gc,{variant:Ue.Dots,gap:20,size:1,color:"var(--ari-border)"}),oe.createElement(Zc,{showInteractive:!1,position:"bottom-right"}),oe.createElement(Uc,{pannable:!0,zoomable:!0,position:"bottom-left",maskColor:"color-mix(in srgb, var(--ari-bg) 72%, transparent)",style:{width:132,height:88},nodeColor:E=>{let A=E?.data?.node||{};return ft[A.kind]||"var(--ari-text-3)"}}))}var Ok=oe.memo(Ak,(e,t)=>e.graph===t.graph&&e.selectedId===t.selectedId&&e.highlightKey===t.highlightKey&&e.highlight===t.highlight&&e.direction===t.direction&&e.density===t.density&&e.animate===t.animate&&e.colorful===t.colorful&&e.edgeWidth===t.edgeWidth&&e.mode3d===t.mode3d&&e.compact===t.compact);function Kr(e){return oe.createElement(Ci,null,oe.createElement(Ok,{...e}))}var Rk={route:"kindRoute",entry:"kindEntry",component:"kindComponent",function:"kindFunction",handler:"kindHandler",event:"kindEvent",module:"kindModule",data:"kindData",api:"kindApi",db:"kindDb",env:"kindEnv",layer:"kindLayer",placeholder:"kindPlaceholder",note:"kindNote"};function Wn(e,t){let n=Rk[t];return n?e(n):t}function Ur(e){let t=String(e.status?.phase||"idle"),n=!["idle","error","ready"].includes(t),r=t==="error"?"error":n?"busy":t==="ready"?"ok":"idle",o=Number(e.status?.total||0),i=Number(e.status?.done||0),a=String(e.status?.message||""),s=t==="error"?e.tr("statusError"):n?`${e.tr("statusRunning")}${o?` ${i}/${o}`:""}`:t==="ready"?`${e.tr("statusDone")} \xB7 ${e.status?.memoryFiles||o||0} ${e.tr("statusFiles")}`:e.tr("statusIdle");return O.createElement("span",{className:"ari-pill","data-tone":r,title:a||s},O.createElement("span",{className:"ari-dot","data-pulse":n?"1":"0"}),s,n&&o>0?O.createElement(Ca,{value:i/Math.max(1,o)}):null)}function zk(e){let[t,n]=O.useState("");return O.createElement("div",{style:{display:"flex",gap:8,width:"100%",maxWidth:520}},O.createElement("input",{className:"ari-input",value:t,placeholder:e.tr("pathPlaceholder"),onChange:r=>n(r.target.value),onKeyDown:r=>{r.key==="Enter"&&t.trim()&&e.onPick(t.trim())}}),O.createElement(de,{variant:"primary",onClick:()=>t.trim()&&e.onPick(t.trim())},e.tr("scanNow")))}function Dk({nodes:e,tr:t}){let n=O.useMemo(()=>{let r=new Map;for(let o of e)o.meta?.isLayer||r.set(o.kind,(r.get(o.kind)||0)+1);return[...r.entries()].sort((o,i)=>i[1]-o[1]).slice(0,6)},[e]);return n.length===0?null:O.createElement("div",{className:"ari-legend"},n.map(([r,o])=>O.createElement("span",{className:"ari-legend-item",key:r,style:{color:ft[r]||"var(--ari-text-3)"}},O.createElement("span",{className:"ari-legend-swatch"}),O.createElement("span",{style:{color:"var(--ari-text-3)"}},Wn(t,r)," \xB7 ",o))))}function Ji(e){let{state:t,actions:n,tr:r}=e,o=t.snapshot,i=t.graphs.overview,a=t.aiText["view:overview"]||i?.overviewText||i?.viewSummary||"",s=!!(i?.overviewText||i?.viewSummary),[l,c]=O.useState(!1);if(!o)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}));if(!o.active)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint"),action:O.createElement(zk,{tr:r,onPick:n.activate})}));if(!i)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("statusRunning"),hint:r("emptyNoFactsHint")}));if(i.empty)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:O.createElement(de,{variant:"primary",icon:O.createElement(rt,null),onClick:n.scan},r("scanNow"))}));let d=i.nodes||[],f=o.summary,u=f?.counts||{},h=f?.stack||[],g=i.metrics||{},m=d.filter(p=>p.kind==="route"||p.kind==="entry").slice(0,7),x=d.filter(p=>p.meta&&p.meta.inDegree!==void 0).sort((p,v)=>Number(v.meta.inDegree)-Number(p.meta.inDegree)).slice(0,6),b=d.filter(p=>["api","db","data","env"].includes(p.kind)).slice(0,5),k=O.useMemo(()=>{let p=[];m.length&&p.push(`\u5165\u53E3\uFF1A${m.slice(0,3).map(_=>_.label).join("\u3001")}`);let v=d.filter(_=>_.kind==="component").slice(0,4);return v.length&&p.push(`\u754C\u9762\uFF1A${v.map(_=>_.label).join("\u3001")}`),x.length&&p.push(`\u67A2\u7EBD\uFF1A${x.slice(0,3).map(_=>_.label).join("\u3001")}`),b.length&&p.push(`\u6570\u636E\uFF1A${b.slice(0,3).map(_=>_.label).join("\u3001")}`),p},[d.length]),y=async()=>{c(!0);try{await n.interpret({view:"overview"})}finally{c(!1)}};return O.createElement("div",{className:"ari-scroll"},O.createElement("div",{className:"ari-cards"},O.createElement(St,{span:8,title:r("projectCard"),sub:o.active.name,actions:O.createElement(O.Fragment,null,O.createElement(de,{icon:O.createElement(rt,null),onClick:n.scan,title:r("refresh")},r("rescan")))},O.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0}},O.createElement("span",{className:"ari-logo",style:{width:34,height:34,borderRadius:10}},O.createElement(Le,{size:20,active:!0})),O.createElement("div",{style:{display:"flex",flexDirection:"column",gap:3,minWidth:0}},O.createElement("div",{style:{fontSize:15,fontWeight:600,letterSpacing:"-0.01em"}},f?.name||o.active.name),O.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:o.active.root},o.active.root))),O.createElement("div",{className:"ari-chips"},h.length>0?h.map(p=>O.createElement(Se,{key:p.name},p.name)):O.createElement(Se,null,"\u672A\u8BC6\u522B\u6280\u672F\u6808")),O.createElement("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:11.5,color:"var(--ari-text-3)"}},O.createElement("span",null,"\u626B\u63CF\u4E8E ",f?.scannedAt?new Date(f.scannedAt).toLocaleString():"\u2014"),O.createElement("span",null,"\u8017\u65F6 ",f?.durationMs?`${(f.durationMs/1e3).toFixed(1)}s`:"\u2014"),O.createElement("span",null,"\u5F15\u64CE TS \xB7 ",f?.engine?.py||"off"),f?.engine?.truncated?O.createElement("span",{style:{color:"var(--ari-k-db)"}},"\u5DF2\u6309\u89C4\u6A21\u4E0A\u9650\u88C1\u526A"):null)),O.createElement(St,{span:4,title:r("scaleCard"),sub:`${Object.keys(u).length} \u9879\u6307\u6807`},O.createElement("div",{className:"ari-metrics"},O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.files??0),O.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.loc??0),O.createElement("span",{className:"ari-metric-label"},"\u884C\u6570")),O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.components??0),O.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.routes??0),O.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531")),O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.functions??0),O.createElement("span",{className:"ari-metric-label"},"\u51FD\u6570")),O.createElement("div",{className:"ari-metric"},O.createElement("span",{className:"ari-metric-num"},u.requests??0),O.createElement("span",{className:"ari-metric-label"},"\u8BF7\u6C42\u70B9")))),O.createElement(St,{span:7,title:r("entryCard"),sub:r("entryHint")},m.length>0?O.createElement("div",{className:"ari-list"},m.map(p=>O.createElement("div",{className:"ari-list-row",key:p.id,onClick:()=>n.selectNode(p.id)},O.createElement("span",{className:"ari-legend-swatch",style:{color:ft[p.kind]||"var(--ari-text-3)",width:6,height:6,borderRadius:3}}),O.createElement("div",{className:"ari-list-main"},O.createElement("span",{className:"ari-list-title"},p.label),O.createElement("span",{className:"ari-list-sub ari-mono"},p.file,p.line?`:${p.line}`:""))))):O.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),O.createElement(St,{span:5,title:r("hubCard"),sub:r("hubHint")},x.length>0?O.createElement("div",{className:"ari-list"},x.map(p=>O.createElement("div",{className:"ari-list-row",key:p.id,onClick:()=>n.selectNode(p.id)},O.createElement("div",{className:"ari-list-main"},O.createElement("span",{className:"ari-list-title"},p.label),O.createElement("span",{className:"ari-list-sub ari-mono"},p.file)),O.createElement("span",{className:"ari-num"},"\u88AB\u5F15 ",String(p.meta?.inDegree??0))))):O.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),O.createElement(St,{span:12,title:r("orderCard"),sub:s?r("aiSaved"):a?"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u843D\u76D8":"",actions:O.createElement(de,{icon:O.createElement(Nt,null),disabled:l,onClick:y},r(l?"interpreting":"interpret"))},a?O.createElement(Ye,{text:a}):k.length>0?O.createElement("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:6,fontSize:12.5,lineHeight:1.6,color:"var(--ari-text-2)"}},k.map((p,v)=>O.createElement("li",{key:v},p))):O.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),O.createElement(St,{span:12,title:r("mapCard"),sub:r("mapHint"),flat:!0},O.createElement("div",{style:{height:e.compact?340:460,border:"0.5px solid var(--ari-border)",borderRadius:12,overflow:"hidden",background:"var(--ari-bg)"}},O.createElement(Kr,{graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:t.snapshot?.settings?.layout?.mode==="3d",selectedId:t.node?.id||null,highlight:new Set,highlightKey:"",onSelect:p=>n.selectNode(p?.id||null),compact:e.compact})))))}function ea(e){let{state:t,actions:n,tr:r,view:o}=e,i=t.graphs[o],[a,s]=O.useState(""),[l,c]=O.useState(0),[d,f]=O.useState(!1);O.useEffect(()=>{if(!t.snapshot?.active)return;let p=String(t.snapshot.status?.phase||"idle");["idle","ready","error"].includes(p)&&n.loadView(o)},[o,t.snapshot?.active?.root,t.snapshot?.revision,t.snapshot?.status?.phase]);let u=O.useMemo(()=>{let p=a.trim().toLowerCase();if(!p||!i)return[];let v=new Set;for(let _ of i.nodes)(String(_.label).toLowerCase().includes(p)||String(_.id).toLowerCase().includes(p)||String(_.file||"").toLowerCase().includes(p))&&v.add(_.id);for(let _ of i.edges)v.has(_.source)?v.add(_.target):v.has(_.target)&&v.add(_.source);return[...v].sort()},[a,i]),h=u.join("|"),g=O.useMemo(()=>new Set(u),[h]),m=a.trim(),x=m?u.length:0,b=t.snapshot?.settings?.layout?.mode||"2d";if(!i){let p=String(t.snapshot?.status?.phase||"idle"),v=!["idle","ready","error"].includes(p);return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r(v?"statusRunning":"emptyNoFacts"),hint:v?String(t.snapshot?.status?.message||r("emptyNoFactsHint")):r("emptyNoFactsHint"),action:v?void 0:O.createElement(de,{variant:"primary",icon:O.createElement(rt,null),onClick:n.scan},r("scanNow"))}))}if(i.empty)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:O.createElement(de,{variant:"primary",icon:O.createElement(rt,null),onClick:n.scan},r("scanNow"))}));if((i.nodes||[]).length===0)return O.createElement("div",{className:"ari-scroll"},O.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")}));let k=t.aiText[`view:${o}`]||i.viewSummary||"",y=async()=>{f(!0);try{await n.interpret({view:o})}finally{f(!1)}};return O.createElement("div",{className:"ari-graph"},O.createElement("div",{className:"ari-graph-toolbar"},O.createElement("span",{className:"ari-graph-sub",title:i.subtitle},i.subtitle||""," \xB7 ",(i.nodes||[]).length," ",r("nodesCount")," / ",(i.edges||[]).length," ",r("edgesCount")),O.createElement("div",{className:"ari-spacer"}),i.view==="logic"||i.view==="flow"?O.createElement(Dk,{nodes:i.nodes,tr:r}):null,O.createElement("label",{className:"ari-search"},O.createElement(Sa,null),O.createElement("input",{value:a,placeholder:r("search"),onChange:p=>s(p.target.value)}),m?O.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",whiteSpace:"nowrap"}},x>0?`${x} \u547D\u4E2D`:"\u65E0\u5339\u914D"):null),m?O.createElement("button",{type:"button",className:"ari-btn","data-variant":"ghost",onClick:()=>s("")},r("cancel")):null,O.createElement(He,{title:r("fit"),onClick:()=>c(p=>p+1)},O.createElement(_a,null)),O.createElement(de,{icon:O.createElement(Nt,null),disabled:d||t.snapshot?.settings?.ai?.enabled===!1,onClick:y},r(d?"interpreting":"interpret"))),O.createElement("div",{className:"ari-canvas","data-split":b==="split"?"1":void 0},O.createElement(Kr,{key:`a-${l}`,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:b==="3d",selectedId:t.node?.id||null,highlight:g,highlightKey:h,onSelect:p=>n.selectNode(p?.id||null),compact:e.compact}),b==="split"?O.createElement(O.Fragment,null,O.createElement("div",{className:"ari-split-divider","aria-hidden":!0}),O.createElement(Kr,{key:`b-${l}`,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,mode3d:!0,selectedId:t.node?.id||null,highlight:g,highlightKey:h,onSelect:p=>n.selectNode(p?.id||null),compact:e.compact})):null),d?O.createElement("div",{className:"ari-ai-panel"},O.createElement("div",{className:"ari-section-title"},r("aiCard")),O.createElement("div",{className:"ari-note-pending"},O.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09")):k?O.createElement("div",{className:"ari-ai-panel"},O.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("aiCard"),O.createElement("span",{style:{flex:1}}),O.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",fontWeight:400}},i.viewSummary?"\u5DF2\u4FDD\u5B58\u5230 overlay.json":"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u4FDD\u5B58")),O.createElement(Ye,{text:k,compact:!0})):null)}function ta(e){let{state:t,tr:n}=e,r=t.snapshot?.catalog||[],o=t.snapshot?.views||["overview","interaction","logic","flow","data"],i=a=>{let s=r.find(c=>c.id===a),l=`view${a.charAt(0).toUpperCase()}${a.slice(1)}`;return s?.title||n(l)};return O.createElement("div",{className:"ari-tabs",role:"tablist"},o.map(a=>{let s=jt[a]||jt.overview,c=t.graphs[a]?.nodes?.length??r.find(d=>d.id===a)?.count;return O.createElement("button",{key:a,type:"button",role:"tab","aria-selected":t.activeView===a,className:"ari-tab","data-active":t.activeView===a?"1":"0",onClick:()=>e.onPick(a)},O.createElement(s,{size:14}),i(a),c?O.createElement("span",{className:"ari-tab-badge"},c):null)}))}function na(e){let{detail:t,loading:n,tr:r,actions:o}=e,[i,a]=j.useState(null),[s,l]=j.useState(!1),[c,d]=j.useState(!1),[f,u]=j.useState(!1);if(j.useEffect(()=>{a(null),d(!1),u(!1)},[t?.id]),n)return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},r("statusRunning"))),j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(ro,null))));if(!t)return null;let h=t.stats||{},g=t.note?.text||"",m=typeof i=="string"?i:g,x=i!==null&&i!==g,b=()=>{o.saveNote(t.id,m),a(null),d(!1),u(!1)},k=()=>{a(null),d(!1),u(!1)},y=async()=>{l(!0);try{let p=await o.interpret({nodeId:t.id});p&&(a(p),d(!0))}finally{l(!1)}};return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},t.name),j.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},j.createElement(Se,null,Wn(r,t.kind)),t.file?j.createElement("span",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.file,":",t.line):null)),j.createElement("div",{style:{display:"flex",gap:2}},t.file?j.createElement(He,{title:r("openFile"),onClick:()=>o.openFile(t.file,t.line)},j.createElement(gn,null)):null,t.file?j.createElement(He,{title:r("copyPath"),onClick:()=>o.copy(`${t.file}${t.line?":"+t.line:""}`)},j.createElement(Na,null)):null,j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(ro,null)))),j.createElement("div",{className:"ari-detail-body"},Object.keys(h).length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailOverview")),j.createElement("dl",{className:"ari-kv"},h.loc?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u884C\u6570"),j.createElement("dd",null,String(h.loc))):null,h.symbols!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u7B26\u53F7"),j.createElement("dd",null,String(h.symbols))):null,h.exports!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,r("detailExports")),j.createElement("dd",null,String(h.exports))):null,h.in!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u88AB\u5F15\u7528"),j.createElement("dd",null,String(h.in))):null,h.out!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u4F9D\u8D56"),j.createElement("dd",null,String(h.out))):null,h.role?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u89D2\u8272"),j.createElement("dd",null,String(h.role))):null)),j.createElement("section",null,j.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("detailNote"),j.createElement("span",{style:{flex:1}}),f?null:j.createElement(de,{variant:"ghost",icon:j.createElement(Ea,{size:13}),onClick:()=>{a(m),u(!0)}},r("edit")),j.createElement(de,{variant:"ghost",icon:j.createElement(Nt,{size:13}),disabled:s,onClick:y},r(s?"interpreting":"interpret"))),f?j.createElement(j.Fragment,null,j.createElement("textarea",{className:"ari-textarea",value:m,placeholder:r("detailNoteHint"),onChange:p=>a(p.target.value),rows:8,autoFocus:!0}),j.createElement("div",{style:{display:"flex",gap:6,marginTop:6,alignItems:"center"}},j.createElement(de,{variant:"primary",onClick:b},r("save")),j.createElement(de,{variant:"ghost",onClick:k},r("cancel")),j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"\u652F\u6301 Markdown"))):s?j.createElement("div",{className:"ari-note-pending"},j.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09"):j.createElement(j.Fragment,null,m.trim()?j.createElement(Ye,{text:m,compact:!0}):j.createElement("div",{className:"ari-note-empty"},r("detailNoteHint")),x?j.createElement("div",{style:{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}},j.createElement(de,{variant:"primary",onClick:b},r("save")),j.createElement(de,{variant:"ghost",onClick:k},r("cancel")),c?j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"AI \u5EFA\u8BAE \xB7 \u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165 overlay.json"):null):null)),t.symbols.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSymbols")," \xB7 ",t.symbols.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.symbols.slice(0,40).map(p=>j.createElement(Se,{key:`${p.kind}:${p.name}`,title:`${p.kind} \xB7 ${p.line}`},p.name)))),t.imports.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailDeps")," \xB7 ",t.imports.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.imports.slice(0,24).map(p=>j.createElement(Se,{key:p,onClick:()=>o.copy(p),title:p},p)))),t.importers.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailImporters")," \xB7 ",t.importers.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.importers.slice(0,24).map(p=>j.createElement(Se,{key:p,onClick:()=>o.copy(p),title:p},p.split("/").pop())))),t.snippet&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSnippet")),j.createElement("pre",{className:"ari-snippet"},t.snippet))))}var ra={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"\u9879\u76EE\u7ED3\u6784\u56FE\u4E0E AI \u89E3\u8BFB",viewOverview:"\u603B\u89C8",viewInteraction:"\u4EA4\u4E92\u5C42",viewLogic:"\u4EE3\u7801\u903B\u8F91",viewFlow:"\u6D41\u7A0B",viewData:"\u6570\u636E\u6D41",refresh:"\u91CD\u65B0\u5206\u6790",analyzing:"\u5206\u6790\u4E2D",ready:"\u5DF2\u5206\u6790",idle:"\u672A\u5206\u6790",failed:"\u5206\u6790\u5931\u8D25",scanning:"\u6B63\u5728\u626B\u63CF",loadCached:"\u5DF2\u8F7D\u5165\u4E0A\u6B21\u5206\u6790",fit:"\u9002\u914D\u89C6\u56FE",search:"\u641C\u7D22\u8282\u70B9",openFull:"\u5728\u5B8C\u6574\u9875\u9762\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236",interpret:"AI \u89E3\u8BFB",interpreting:"\u89E3\u8BFB\u4E2D\u2026",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",close:"\u5173\u95ED",edit:"\u7F16\u8F91",scanNow:"\u5F00\u59CB\u5206\u6790",rescan:"\u91CD\u65B0\u626B\u63CF",openNode:"\u67E5\u770B\u8BE6\u60C5",chooseProject:"\u9009\u62E9\u9879\u76EE",projectCard:"\u9879\u76EE",scaleCard:"\u89C4\u6A21",entryCard:"\u5165\u53E3",entryHint:"\u8BF7\u6C42\u4ECE\u8FD9\u4E9B\u5730\u65B9\u8FDB\u5165\u7CFB\u7EDF",hubCard:"\u67A2\u7EBD",hubHint:"\u88AB\u5F15\u7528\u6700\u591A\u3001\u7B26\u53F7\u6700\u591A\u7684\u6A21\u5757",orderCard:"\u9605\u8BFB\u987A\u5E8F",mapCard:"\u7ED3\u6784\u5730\u56FE",mapHint:"\u70B9\u51FB\u8282\u70B9\u67E5\u770B\u8BE6\u60C5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u62D6\u62FD\u5E73\u79FB",aiCard:"AI \u89E3\u8BFB",aiEmpty:"\u8FD8\u6CA1\u6709\u89E3\u8BFB\u3002\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u8BA9\u5F53\u524D\u6A21\u578B\u8BFB\u4E00\u904D\u8FD9\u5F20\u56FE\u3002",aiSaved:"\u89E3\u8BFB\u5DF2\u5199\u5165 overlay.json\uFF0C\u4E0B\u6B21\u6253\u5F00\u8FD8\u5728\u3002",emptyNoProject:"\u8FD8\u6CA1\u6709\u9009\u62E9\u8981\u5206\u6790\u7684\u9879\u76EE",emptyNoProjectHint:"Ariadne \u4F1A\u81EA\u52A8\u5206\u6790\u5F53\u524D\u4F1A\u8BDD\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u624B\u52A8\u586B\u4E00\u4E2A\u7EDD\u5BF9\u8DEF\u5F84\u3002",emptyNoFacts:"\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",emptyNoFactsHint:"\u70B9\u300C\u5F00\u59CB\u5206\u6790\u300D\u626B\u63CF\u9879\u76EE\u7ED3\u6784\u3002\u5927\u4ED3\u5E93\u4F1A\u5148\u7ED9\u51FA\u4E3B\u5E72\u7684\u5F62\u72B6\uFF0C\u518D\u6309\u9700\u5C55\u5F00\u3002",emptyView:"\u8FD9\u4E2A\u89C6\u56FE\u6CA1\u6709\u5185\u5BB9",emptyViewHint:"\u53EF\u80FD\u662F\u9879\u76EE\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u7ED3\u6784\uFF0C\u6216\u8005\u5F53\u524D\u5206\u6790\u6DF1\u5EA6\u6CA1\u6709\u8986\u76D6\u5230\u3002",pathPlaceholder:"/absolute/path/to/project",kindRoute:"\u8DEF\u7531",kindEntry:"\u5165\u53E3",kindComponent:"\u7EC4\u4EF6",kindFunction:"\u51FD\u6570",kindHandler:"\u5904\u7406",kindEvent:"\u4E8B\u4EF6",kindModule:"\u6A21\u5757",kindData:"\u6570\u636E",kindApi:"\u63A5\u53E3",kindDb:"\u6570\u636E\u5E93",kindEnv:"\u73AF\u5883",kindLayer:"\u5206\u5C42",kindPlaceholder:"\u7A7A",kindNote:"\u6CE8\u89E3",detailOverview:"\u6982\u89C8",detailSymbols:"\u7B26\u53F7",detailDeps:"\u4F9D\u8D56",detailImporters:"\u88AB\u5F15\u7528",detailSnippet:"\u4EE3\u7801\u7247\u6BB5",detailNote:"\u6CE8\u89E3",detailNoteHint:"\u5199\u5728\u8FD9\u91CC\u7684\u6CE8\u89E3\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u91CC\u7684 overlay.json\uFF0C\u548C AI \u7684\u6539\u52A8\u653E\u5728\u4E00\u8D77\u3002",detailNoFile:"\u8FD9\u4E2A\u8282\u70B9\u6CA1\u6709\u5BF9\u5E94\u6587\u4EF6",detailLines:"\u884C",detailExports:"\u5BFC\u51FA",statusRunning:"\u6B63\u5728\u5206\u6790",statusIdle:"\u5F85\u5206\u6790",statusDone:"\u5206\u6790\u5B8C\u6210",statusError:"\u51FA\u9519\u4E86",statusFiles:"\u6587\u4EF6",legend:"\u56FE\u4F8B",nodesCount:"\u8282\u70B9",edgesCount:"\u8FDE\u7EBF",zoomHint:"\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB",rightTitle:"\u7ED3\u6784\u901F\u89C8",rightContext:"\u5F53\u524D\u8282\u70B9",rightNoSelection:"\u5728 Ariadne \u9875\u9762\u91CC\u70B9\u4E00\u4E2A\u8282\u70B9\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u7684\u7ED3\u6784\u3002",rightSummary:"\u9879\u76EE\u6458\u8981",rightViews:"\u89C6\u56FE",rightAi:"AI \u89E3\u8BFB",rightStatus:"\u5206\u6790\u72B6\u6001",rightOpenPage:"\u6253\u5F00\u5B8C\u6574\u9875\u9762",setView:"\u9ED8\u8BA4\u9875\u9762",setViewHint:"\u6253\u5F00 Ariadne \u65F6\u5148\u770B\u5230\u54EA\u4E00\u9875\u3002",setAuto:"\u81EA\u52A8\u5206\u6790",setAutoHint:"\u6253\u5F00\u9875\u9762\u65F6\u662F\u5426\u81EA\u52A8\u626B\u63CF\uFF1Bwatch \u4F1A\u5728\u540E\u7EED\u7248\u672C\u652F\u6301\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u3002",setAutoOnOpen:"\u6253\u5F00\u5373\u5206\u6790",setAutoManual:"\u624B\u52A8",setAutoWatch:"\u6587\u4EF6\u53D8\u66F4\u589E\u91CF",setDepth:"\u5206\u6790\u89C4\u6A21",setDepthHint:"\u5355\u6B21\u6700\u591A\u89E3\u6790\u591A\u5C11\u4E2A\u4EE3\u7801\u6587\u4EF6\uFF1B\u8D85\u51FA\u540E\u6309\u201C\u6D45\u5C42\u3001\u6E90\u7801\u76EE\u5F55\u3001\u975E\u6D4B\u8BD5\u201D\u4F18\u5148\u4FDD\u7559\u3002",setMaxFiles:"\u6700\u5927\u6587\u4EF6\u6570",setMaxBytes:"\u5355\u6587\u4EF6\u4E0A\u9650",setInclude:"\u5305\u542B glob",setIncludeHint:"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u7A7A = \u5168\u90E8\u4EE3\u7801\u6587\u4EF6\u3002\u4F8B\u5982 src/**",setExclude:"\u6392\u9664 glob",setExcludeHint:"\u6BCF\u884C\u4E00\u4E2A\u3002\u4F8B\u5982 **/*.test.ts\u3001legacy/**",setPython:"\u89E3\u6790 Python",setPythonHint:"\u7528 CPython \u7684 ast \u6A21\u5757\u89E3\u6790 .py\uFF1B\u627E\u4E0D\u5230\u89E3\u91CA\u5668\u65F6\u9000\u5316\u4E3A\u6B63\u5219\u8FD1\u4F3C\u3002",setAi:"AI \u89E3\u8BFB",setAiHint:"\u5141\u8BB8\u9875\u9762\u4E0A\u7684\u300CAI \u89E3\u8BFB\u300D\u6309\u94AE\u8C03\u7528\u6A21\u578B\u3002",setModel:"\u89E3\u8BFB\u6A21\u578B",setModelHint:"\u9ED8\u8BA4\u8DDF\u968F DSH \u7684\u9ED8\u8BA4\u6A21\u578B\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u6307\u5B9A\u3002\u70B9\u300C\u6D4B\u8BD5\u300D\u4F1A\u771F\u8DD1\u4E00\u6B21\uFF0C\u786E\u8BA4\u8FD9\u4E2A\u6A21\u578B\u80FD\u5410\u51FA\u6B63\u6587\u3002",setTestModel:"\u6D4B\u8BD5\u6A21\u578B",setTesting:"\u6D4B\u8BD5\u4E2D\u2026",setScope:"\u89E3\u8BFB\u7C92\u5EA6",setScopeView:"\u6574\u5F20\u56FE",setScopeModule:"\u5355\u4E2A\u6A21\u5757",setLayout:"\u56FE\u5E03\u5C40",setDirection:"\u65B9\u5411",setDirectionRight:"\u4ECE\u5DE6\u5230\u53F3",setDirectionDown:"\u4ECE\u4E0A\u5230\u4E0B",setDensity:"\u5BC6\u5EA6",setDensityCompact:"\u7D27\u51D1",setDensityComfortable:"\u5BBD\u677E",setAnimate:"\u52A8\u753B",setColorful:"\u5F69\u8272\u8FDE\u7EBF",setColorfulHint:"\u6309\u5173\u7CFB\u7C7B\u578B\u7ED9\u8FDE\u7EBF\u4E0A\u8272\uFF08\u6E32\u67D3 / \u8C03\u7528 / \u6570\u636E / \u63A5\u53E3\uFF09\uFF1B\u5173\u6389\u5C31\u7EDF\u4E00\u4E2D\u6027\u7070\uFF0C\u53EA\u9760\u8D70\u5411\u533A\u5206\u3002",setMode:"\u89C6\u56FE\u6A21\u5F0F",setModeHint:"2D \u5E73\u9762 / 3D \u7ACB\u4F53\uFF08\u7B49\u8F74\u6D4B\u3001\u6309\u6DF1\u5EA6\u7F29\u653E\u8FDB\u6DF1\uFF09/ \u5E76\u6392\uFF08\u5DE6 2D\u3001\u53F3 3D\uFF0C\u5404\u5360\u4E00\u534A\uFF09\u3002",setMode2d:"2D",setMode3d:"3D",setModeSplit:"\u5E76\u6392",setEdgeWidth:"\u8FDE\u7EBF\u7C97\u7EC6",setEdgeWidthHint:"\u7EBF\u592A\u5BC6\u65F6\u8C03\u7EC6\u4E00\u70B9\uFF0C\u7BAD\u5934\u4F1A\u8DDF\u7740\u53D8\u5C0F\u3002",setThin:"\u7EC6",setNormal:"\u6807\u51C6",setThick:"\u7C97",setAnimateHint:"AI \u65B0\u589E\u7684\u8FDE\u7EBF\u4F7F\u7528\u6D41\u52A8\u865A\u7EBF\u3002",setLang:"\u754C\u9762\u8BED\u8A00",setLangAuto:"\u8DDF\u968F\u5BBF\u4E3B",setStorage:"\u5B58\u50A8",setStorageHint:"\u5206\u6790\u4EA7\u7269\u5199\u5728\u9879\u76EE\u91CC\u7684\u8FD9\u4E2A\u76EE\u5F55\uFF0C\u53EF\u63D0\u4EA4\u3001\u53EF\u5206\u4EAB\u3002",setAtlasDir:"\u4EA7\u7269\u76EE\u5F55",setClearCache:"\u6E05\u7A7A\u672C\u673A\u7F13\u5B58",setClearCacheHint:"\u5220\u9664\u4E8B\u5B9E\u5C42\u7F13\u5B58\uFF08\u4E0D\u52A8 overlay.json\uFF09\uFF0C\u4E0B\u6B21\u6253\u5F00\u4F1A\u91CD\u65B0\u626B\u63CF\u3002",setClearOverlay:"\u5220\u9664\u9879\u76EE\u91CC\u7684 overlay.json",setClearOverlayHint:"\u6062\u590D\u4E3A\u7EAF\u81EA\u52A8\u7ED3\u679C\uFF0CAI \u7684\u6539\u52A8\u4E0E\u6CE8\u89E3\u4F1A\u4E00\u8D77\u6D88\u5931\u3002",setCurrentProject:"\u5F53\u524D\u9879\u76EE",setPythonFound:"Python \u89E3\u6790\u5668",setPythonMissing:"\u672A\u627E\u5230 Python \u89E3\u91CA\u5668\uFF08\u4F7F\u7528\u6B63\u5219\u8FD1\u4F3C\uFF09",setSaved:"\u5DF2\u4FDD\u5B58",setDanger:"\u5371\u9669\u64CD\u4F5C",toastScanStarted:"\u5DF2\u5F00\u59CB\u5206\u6790",toastNoteSaved:"\u6CE8\u89E3\u5DF2\u4FDD\u5B58",toastSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",toastCleared:"\u5DF2\u6E05\u7A7A",aiDisabled:"AI \u89E3\u8BFB\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED",noModel:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u91CC\u6307\u5B9A",openInPage:"\u5728 Ariadne \u4E2D\u6253\u5F00",openFile:"\u6253\u5F00\u6587\u4EF6",selectProject:"\u5207\u6362\u9879\u76EE\u2026"},Tk={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"Project structure graphs and AI reading",viewOverview:"Overview",viewInteraction:"Interaction",viewLogic:"Code logic",viewFlow:"Flow",viewData:"Data flow",refresh:"Analyze again",analyzing:"Analyzing",ready:"Analyzed",idle:"Not analyzed",failed:"Failed",scanning:"Scanning",loadCached:"Loaded from cache",fit:"Fit view",search:"Find node",openFull:"Open full page",copyPath:"Copy path",copied:"Copied",interpret:"Explain with AI",interpreting:"Explaining\u2026",save:"Save",cancel:"Cancel",close:"Close",edit:"Edit",scanNow:"Start analysis",rescan:"Analyze again",openNode:"Details",chooseProject:"Choose project",projectCard:"Project",scaleCard:"Size",entryCard:"Entry points",entryHint:"Where requests enter the system",hubCard:"Hubs",hubHint:"Modules with the most references and symbols",orderCard:"Reading order",mapCard:"Structure map",mapHint:"Click a node for details; scroll to zoom, drag to pan",aiCard:"AI reading",aiEmpty:"No reading yet. Ask the current model to read this graph.",aiSaved:"Saved into overlay.json and kept for next time.",emptyNoProject:"No project selected",emptyNoProjectHint:"Ariadne follows the session working directory. You can also paste an absolute path.",emptyNoFacts:"Nothing analyzed yet",emptyNoFactsHint:"Start an analysis. Large repos first get the backbone shape, then details on demand.",emptyView:"This view is empty",emptyViewHint:"The project may not have that structure, or the current depth missed it.",pathPlaceholder:"/absolute/path/to/project",kindRoute:"route",kindEntry:"entry",kindComponent:"component",kindFunction:"function",kindHandler:"handler",kindEvent:"event",kindModule:"module",kindData:"data",kindApi:"API",kindDb:"database",kindEnv:"env",kindLayer:"layer",kindPlaceholder:"empty",kindNote:"note",detailOverview:"Overview",detailSymbols:"Symbols",detailDeps:"Imports",detailImporters:"Imported by",detailSnippet:"Snippet",detailNote:"Note",detailNoteHint:"Notes are stored in the project overlay.json together with AI edits.",detailNoFile:"This node has no file",detailLines:"lines",detailExports:"Exports",statusRunning:"Analyzing",statusIdle:"Idle",statusDone:"Ready",statusError:"Error",statusFiles:"files",legend:"Legend",nodesCount:"nodes",edgesCount:"edges",zoomHint:"Scroll to zoom \xB7 drag to pan",rightTitle:"Structure",rightContext:"Selected node",rightNoSelection:"Click a node in the Ariadne page to see its structure here.",rightSummary:"Project summary",rightViews:"Views",rightAi:"AI reading",rightStatus:"Analysis",rightOpenPage:"Open full page",setView:"Default page",setViewHint:"Which page opens first.",setAuto:"Analyze on open",setAutoHint:"Scan when the page opens; watch mode arrives later.",setAutoOnOpen:"On open",setAutoManual:"Manual",setAutoWatch:"On file change",setDepth:"Analysis size",setDepthHint:"Maximum code files parsed per run; the rest are dropped by depth and role.",setMaxFiles:"Max files",setMaxBytes:"Max file size",setInclude:"Include globs",setIncludeHint:"One per line; empty = all code files, e.g. src/**",setExclude:"Exclude globs",setExcludeHint:"One per line, e.g. **/*.test.ts, legacy/**",setPython:"Parse Python",setPythonHint:"Uses CPython ast; falls back to a regex approximation without an interpreter.",setAi:"AI reading",setAiHint:"Allow the on-page Explain button to call a model.",setModel:"Model",setModelHint:"Follows the DSH default model unless set here. Test runs one real call to confirm the model returns text.",setTestModel:"Test model",setTesting:"Testing\u2026",setScope:"Scope",setScopeView:"Whole graph",setScopeModule:"Single module",setLayout:"Layout",setDirection:"Direction",setDirectionRight:"Left to right",setDirectionDown:"Top to bottom",setDensity:"Density",setDensityCompact:"Compact",setDensityComfortable:"Comfortable",setAnimate:"Animation",setColorful:"Colored edges",setColorfulHint:"Tint edges by relation (render / call / data / API). Turn off for neutral gray that relies on routing alone.",setMode:"View mode",setModeHint:"2D flat / 3D isometric (depth-scaled) / side by side (2D left, 3D right, half width each).",setMode2d:"2D",setMode3d:"3D",setModeSplit:"Split",setEdgeWidth:"Edge width",setEdgeWidthHint:"Thinner lines for dense graphs; arrowheads scale with it.",setThin:"Thin",setNormal:"Normal",setThick:"Thick",setAnimateHint:"AI-added edges render as flowing dashes.",setLang:"Interface language",setLangAuto:"Follow host",setStorage:"Storage",setStorageHint:"Analysis artifacts live in this project folder and can be committed.",setAtlasDir:"Artifact folder",setClearCache:"Clear local cache",setClearCacheHint:"Drops the facts cache (keeps overlay.json); next open rescans.",setClearOverlay:"Delete overlay.json",setClearOverlayHint:"Restores pure automatic output; AI edits and notes are removed.",setCurrentProject:"Current project",setPythonFound:"Python parser",setPythonMissing:"No Python interpreter (regex approximation)",setSaved:"Saved",setDanger:"Danger zone",toastScanStarted:"Analysis started",toastNoteSaved:"Note saved",toastSettingsSaved:"Settings saved",toastCleared:"Cleared",aiDisabled:"AI reading is disabled in settings",noModel:"No model available; pick one in settings",openInPage:"Open in Ariadne",openFile:"Open file",selectProject:"Switch project\u2026"},Lk={zh:ra,en:Tk};function qn(e){let t=Lk[e]||ra,n=ra;return r=>t[r]??n[r]??r}function Yn(e,t){if(e==="zh"||e==="en")return e;let n=String(t||"").toLowerCase();return n.startsWith("zh")?"zh":n.startsWith("en")?"en":"zh"}function ia(e,t){let n=(()=>{try{if(typeof t=="function"){let i=t();if(typeof i=="string"&&i.trim())return i}}catch{}try{return document.documentElement.lang||"zh"}catch{return"zh"}})(),r=Yn(e.snapshot?.settings?.locale,n);return[H.useMemo(()=>qn(r),[r]),r]}function oa(e){let t=e.snapshot?.active;return t?{name:t.name,root:t.root}:null}function $k(e){let{state:t,tr:n,actions:r}=e,o=oa(t),[i,a]=H.useState(!1),[s,l]=H.useState(""),c=()=>{let d=s.trim();d&&r.activate(d),a(!1),l("")};return H.createElement("div",{className:"ari-topbar",style:{flexWrap:"wrap"}},H.createElement("div",{className:"ari-brand"},H.createElement("span",{className:"ari-logo"},H.createElement(Le,{size:16,active:!0})),H.createElement("span",{className:"ari-title"},"Ariadne")),o?H.createElement("div",{className:"ari-project"},H.createElement("button",{type:"button",className:"ari-project-name ari-link",title:n("selectProject"),onClick:()=>a(d=>!d),style:{border:"none",background:"transparent",padding:0,font:"inherit",cursor:"pointer"}},o.name),e.compact?null:H.createElement("span",{className:"ari-project-path",title:o.root},o.root)):null,H.createElement("div",{className:"ari-spacer"}),H.createElement(Ur,{status:t.snapshot?.status,tr:n}),o?H.createElement(H.Fragment,null,H.createElement(de,{variant:"ghost",onClick:()=>a(d=>!d),title:n("selectProject")},n("selectProject").replace("\u2026","")),H.createElement(de,{icon:H.createElement(rt,null),onClick:r.scan},n("rescan"))):null,i?H.createElement("div",{style:{flexBasis:"100%",display:"flex",gap:8,paddingTop:6}},H.createElement("input",{className:"ari-input",style:{fontFamily:"var(--dsh-font-family-code, ui-monospace, monospace)",fontSize:11.5},value:s,placeholder:n("pathPlaceholder"),onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Enter"&&c(),d.key==="Escape"&&a(!1)},autoFocus:!0}),H.createElement(de,{variant:"primary",onClick:c},n("scanNow")),H.createElement(de,{variant:"ghost",onClick:()=>a(!1)},n("cancel"))):null)}function aa(e){let{state:t,actions:n}=e,[r]=ia(t,e.hostLanguage),o=t.activeView||"overview",i=a=>n.setView(a);return H.createElement("div",{className:"ari-root"},H.createElement($k,{state:t,tr:r,actions:n}),t.error?H.createElement("div",{className:"ari-error",style:{alignItems:"center"}},H.createElement("span",{style:{flex:1}},t.error),n.retry?H.createElement(de,{variant:"ghost",onClick:n.retry},"\u91CD\u8BD5"):null,n.dismissError?H.createElement(He,{title:r("close"),onClick:n.dismissError},H.createElement("span",{style:{fontSize:12}},"\u2715")):null):null,H.createElement("div",{className:"ari-body"},H.createElement("div",{className:"ari-main"},t.snapshot?.active?H.createElement(ta,{state:t,tr:r,onPick:i}):null,o==="overview"?H.createElement(Ji,{state:t,actions:n,tr:r,lang:"zh"}):H.createElement(ea,{state:t,actions:n,tr:r,view:o})),t.node||t.nodeLoading?H.createElement(na,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?H.createElement("div",{className:"ari-toast"},t.toast):null)}function sa(e){let{state:t,actions:n}=e,[r]=ia(t,e.hostLanguage),o=t.activeView||"overview";return H.createElement("div",{className:"ari-root ari-inline"},H.createElement("div",{className:"ari-topbar",style:{minHeight:44,paddingTop:0}},H.createElement("div",{className:"ari-brand"},H.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},H.createElement(Le,{size:14,active:!0})),H.createElement("span",{className:"ari-title",style:{fontSize:13}},"Ariadne")),oa(t)?H.createElement("span",{className:"ari-project-name"},oa(t).name):null,H.createElement("div",{className:"ari-spacer"}),H.createElement(Ur,{status:t.snapshot?.status,tr:r}),H.createElement(de,{variant:"ghost",icon:H.createElement(gn,{size:13}),onClick:()=>e.onOpenPanel?.()},r("openFull")),H.createElement(de,{icon:H.createElement(rt,null),onClick:n.scan},r("rescan"))),t.snapshot?.active?H.createElement(ta,{state:t,tr:r,onPick:i=>n.setView(i),compact:!0}):null,t.error?H.createElement("div",{className:"ari-error"},t.error):null,H.createElement("div",{className:"ari-body"},H.createElement("div",{className:"ari-main"},o==="overview"?H.createElement(Ji,{state:t,actions:n,tr:r,lang:"zh",compact:!0}):H.createElement(ea,{state:t,actions:n,tr:r,view:o,compact:!0})),t.node||t.nodeLoading?H.createElement(na,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?H.createElement("div",{className:"ari-toast"},t.toast):null)}function la(e){let{state:t,actions:n}=e,[r]=ia(t,e.hostLanguage),[o,i]=H.useState(!1),a=t.snapshot,s=a?.summary,l=s?.counts||{},c=t.node,d=t.activeView||"overview",f=t.aiText[`view:${d}`]||d==="overview"&&t.graphs.overview?.overviewText||"",u=a?.settings?.ai?.enabled!==!1,h=async()=>{if(c){i(!0);try{await n.interpret({nodeId:c.id})}finally{i(!1)}}};return H.createElement("div",{className:"ari-root ari-right"},H.createElement("div",{className:"ari-right-head"},H.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},H.createElement(Le,{size:14,active:!0})),H.createElement("strong",{style:{fontSize:13}},r("rightTitle")),H.createElement("div",{className:"ari-spacer"}),H.createElement(He,{title:r("rightOpenPage"),onClick:()=>e.onOpenPanel?.()},H.createElement(gn,{size:14})),H.createElement(He,{title:r("rescan"),onClick:n.scan},H.createElement(rt,{size:14}))),t.error?H.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,a?.active?H.createElement(H.Fragment,null,H.createElement("section",{className:"ari-right-section"},H.createElement("div",{className:"ari-right-title"},r("rightStatus")),H.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},H.createElement(Ur,{status:a.status,tr:r}),s?.durationMs?H.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},`${(s.durationMs/1e3).toFixed(1)}s`):null)),s?H.createElement("section",{className:"ari-right-section"},H.createElement("div",{className:"ari-right-title"},r("rightSummary")),H.createElement("div",{style:{fontSize:13,fontWeight:600}},s.name),H.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:s.root},s.root),H.createElement("div",{className:"ari-metrics","data-compact":"1",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))",marginTop:4}},H.createElement("div",{className:"ari-metric"},H.createElement("span",{className:"ari-metric-num"},l.files??0),H.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),H.createElement("div",{className:"ari-metric"},H.createElement("span",{className:"ari-metric-num"},l.components??0),H.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),H.createElement("div",{className:"ari-metric"},H.createElement("span",{className:"ari-metric-num"},l.routes??0),H.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531"))),H.createElement("div",{className:"ari-chips",style:{marginTop:2}},(s.stack||[]).slice(0,6).map(g=>H.createElement(Se,{key:g.name},g.name)))):null,H.createElement("section",{className:"ari-right-section"},H.createElement("div",{className:"ari-right-title"},r("rightViews")),H.createElement("div",{className:"ari-chips"},(a?.views||[]).map(g=>{let m=jt[g]||jt.overview,x=(a?.catalog||[]).find(b=>b.id===g);return H.createElement(Se,{key:g,tone:d===g?"accent":void 0,onClick:()=>n.setView(g),title:x?.title},H.createElement(m,{size:12}),x?.title||g,x?.count?H.createElement("span",{style:{opacity:.6}},x.count):null)}))),H.createElement("section",{className:"ari-right-section"},H.createElement("div",{className:"ari-right-title"},r("rightContext")),c?H.createElement("div",{style:{display:"flex",flexDirection:"column",gap:6}},H.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0}},H.createElement("span",{className:"ari-legend-swatch",style:{color:ft[c.kind]||"var(--ari-text-3)",width:7,height:7,borderRadius:4}}),H.createElement("span",{style:{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},c.name),H.createElement(Se,null,Wn(r,c.kind))),c.file?H.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)"}},c.file,":",c.line):null,c.symbols?.length?H.createElement("div",{className:"ari-chips"},c.symbols.slice(0,8).map(g=>H.createElement(Se,{key:g.name,title:g.kind},g.name))):null,c.note?.text?H.createElement(Ye,{text:c.note.text,compact:!0}):null,H.createElement("div",{style:{display:"flex",gap:6}},H.createElement(de,{variant:"ghost",icon:H.createElement(Nt,{size:13}),disabled:o||!u,title:u?void 0:r("aiDisabled"),onClick:h},r(o?"interpreting":"interpret")),H.createElement(de,{variant:"ghost",onClick:()=>e.onOpenPanel?.()},r("rightOpenPage")))):H.createElement("div",{style:{fontSize:12,color:"var(--ari-text-3)",lineHeight:1.6}},r("rightNoSelection"))),f?H.createElement("section",{className:"ari-right-section"},H.createElement("div",{className:"ari-right-title"},r("rightAi")),H.createElement(Ye,{text:f,compact:!0})):null):H.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}))}function ca(e){return H.createElement(Le,{size:e.size||18,active:e.active})}var W=Ee(require("react"),1);var Hk=["overview","interaction","logic","flow","data"];function Vk(e,t){return e(`view${t.charAt(0).toUpperCase()}${t.slice(1)}`)}function da(e){let{state:t,tr:n,api:r}=e,o=t.snapshot?.settings,[i,a]=W.useState(null),[s,l]=W.useState(""),[c,d]=W.useState(""),[f,u]=W.useState(""),[h,g]=W.useState(!1),[m,x]=W.useState(null),[b,k]=W.useState("");if(W.useEffect(()=>{r.models().then(a).catch(()=>a({available:[],resolved:null}))},[]),W.useEffect(()=>{o&&(l((o.analysis.include||[]).join(`
`)),d((o.analysis.exclude||[]).join(`
`)),u(o.atlasDir))},[o?.analysis.include?.join("|"),o?.analysis.exclude?.join("|"),o?.atlasDir]),!o)return W.createElement("div",{className:"ari-settings"},"\u2026");let y=async E=>{if(typeof r.save!="function")return r.toast("\u8BBE\u7F6E\u901A\u9053\u672A\u5C31\u7EEA\uFF0C\u8BF7\u91CD\u8F7D\u7A97\u53E3\u540E\u91CD\u8BD5"),null;let A=await r.save(E);return A?r.toast(n("setSaved")):r.toast(String(t.error||n("failed"))),A},p=E=>{try{return typeof window<"u"&&window.confirm(E)}catch{return!1}},v=i?.available||[],_=[{id:"",label:"\u8DDF\u968F DSH \u9ED8\u8BA4"},...v.map(E=>({id:E.id,label:E.name||E.id}))],N=o.ai.provider||"",P=W.useMemo(()=>{let A=v.find(L=>L.id===N)?.models||[];return[{id:"",label:"\u9ED8\u8BA4\u6A21\u578B"},...A.map(L=>({id:L.id,label:L.name||L.id}))]},[v,N]),I=t.snapshot?.status?.python;return W.createElement("div",{className:"ari-settings"},t.error?W.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setView")),W.createElement("div",{className:"ari-group-hint"},n("setViewHint")),W.createElement(ge,{label:n("setView")},W.createElement(qe,{value:o.defaultView,options:Hk.map(E=>({id:E,label:Vk(n,E)})),onChange:E=>y({defaultView:E})})),W.createElement(ge,{label:n("setLang")},W.createElement(qe,{value:o.locale,options:[{id:"auto",label:n("setLangAuto")},{id:"zh",label:"\u4E2D\u6587"},{id:"en",label:"English"}],onChange:E=>y({locale:E})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setLayout")),W.createElement(ge,{label:n("setDirection")},W.createElement(qe,{value:o.layout.direction,options:[{id:"RIGHT",label:n("setDirectionRight")},{id:"DOWN",label:n("setDirectionDown")}],onChange:E=>y({layout:{direction:E}})})),W.createElement(ge,{label:n("setDensity")},W.createElement(qe,{value:o.layout.density,options:[{id:"compact",label:n("setDensityCompact")},{id:"comfortable",label:n("setDensityComfortable")}],onChange:E=>y({layout:{density:E}})})),W.createElement(ge,{label:n("setAnimate"),hint:n("setAnimateHint")},W.createElement(mn,{checked:o.layout.animate!==!1,onChange:E=>y({layout:{animate:E}})})),W.createElement(ge,{label:n("setColorful"),hint:n("setColorfulHint")},W.createElement(mn,{checked:o.layout.colorfulEdges!==!1,onChange:E=>y({layout:{colorfulEdges:E}})})),W.createElement(ge,{label:n("setMode"),hint:n("setModeHint")},W.createElement(qe,{value:o.layout.mode||"2d",options:[{id:"2d",label:n("setMode2d")},{id:"3d",label:n("setMode3d")},{id:"split",label:n("setModeSplit")}],onChange:E=>y({layout:{mode:E}})})),W.createElement(ge,{label:n("setEdgeWidth"),hint:n("setEdgeWidthHint")},W.createElement(qe,{value:String(o.layout.edgeWidth??1.35),options:[{id:"1",label:n("setThin")},{id:"1.35",label:n("setNormal")},{id:"2",label:n("setThick")}],onChange:E=>y({layout:{edgeWidth:Number(E)}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAuto")),W.createElement("div",{className:"ari-group-hint"},n("setAutoHint")),W.createElement(ge,{label:n("setAuto")},W.createElement(qe,{value:o.autoAnalyze,options:[{id:"onOpen",label:n("setAutoOnOpen")},{id:"manual",label:n("setAutoManual")},{id:"watch",label:`${n("setAutoWatch")} \xB7 \u672A\u652F\u6301`}],onChange:E=>{if(E==="watch"){r.toast("\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u8FD8\u6CA1\u5B9E\u73B0\uFF0C\u5148\u6309\u201C\u624B\u52A8\u201D\u5904\u7406");return}y({autoAnalyze:E})}})),W.createElement(ge,{label:n("setDepth"),hint:n("setDepthHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-end"}},W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxFiles"),W.createElement(io,{value:o.analysis.maxFiles,min:0,max:5e4,step:200,onCommit:E=>y({analysis:{maxFiles:E}})})),W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxBytes")," (KB)",W.createElement(io,{value:Math.round(o.analysis.maxFileBytes/1024),min:8,max:8192,step:64,onCommit:E=>y({analysis:{maxFileBytes:E*1024}})})))),W.createElement(ge,{label:n("setInclude"),hint:n("setIncludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:s,rows:3,spellCheck:!1,onChange:E=>l(E.target.value),onBlur:()=>y({analysis:{include:s.split(`
`).map(E=>E.trim()).filter(Boolean)}})})),W.createElement(ge,{label:n("setExclude"),hint:n("setExcludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:c,rows:3,spellCheck:!1,onChange:E=>d(E.target.value),onBlur:()=>y({analysis:{exclude:c.split(`
`).map(E=>E.trim()).filter(Boolean)}})})),W.createElement(ge,{label:n("setPython"),hint:I?.available?`${n("setPythonFound")} \xB7 ${I.version}`:n("setPythonMissing")},W.createElement(mn,{checked:o.analysis.python!==!1,onChange:E=>y({analysis:{python:E}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAi")),W.createElement(ge,{label:n("setAi"),hint:n("setAiHint")},W.createElement(mn,{checked:o.ai.enabled!==!1,onChange:E=>y({ai:{enabled:E}})})),W.createElement(ge,{label:n("setModel"),hint:i?.resolved?`\u5F53\u524D\u751F\u6548\uFF1A${i.resolved.provider} / ${i.resolved.model}`:n("setModelHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},W.createElement(ao,{value:N,width:170,options:_,onChange:E=>y({ai:{provider:E||null,model:null}})}),W.createElement(ao,{value:o.ai.model||"",width:190,options:P,onChange:E=>y({ai:{model:E||null}})}),W.createElement(de,{disabled:h,onClick:async()=>{g(!0);try{let E=await r.probe(o.ai.provider||null,o.ai.model||null);x(E),E?.ok&&(E.textChars||0)>0?r.toast(`\u6A21\u578B\u53EF\u7528 \xB7 ${E.textChars} \u5B57`):r.toast(E?.error||"\u8FD9\u4E2A\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\uFF0C\u6362\u4E00\u4E2A\u8BD5\u8BD5")}catch(E){x({ok:!1,error:String(E?.message??E)}),r.toast(String(E?.message??E))}finally{g(!1)}}},n(h?"setTesting":"setTestModel"))),W.createElement("div",{style:{display:"flex",gap:8,marginTop:8,alignItems:"center"}},W.createElement(oo,{value:b||o.ai.model||"",placeholder:"\u6216\u76F4\u63A5\u586B\u6A21\u578B id\uFF0C\u4F8B\u5982 deepseek-flash",mono:!0,onCommit:E=>{k(E),y({ai:{model:E||null}})}})),m?W.createElement("div",{className:"ari-probe","data-ok":m.ok&&(m.textChars||0)>0?"1":"0"},m.ok&&(m.textChars||0)>0?W.createElement(W.Fragment,null,W.createElement("strong",null,"\u53EF\u7528")," \xB7 ",m.model?.provider,"/",m.model?.model," \xB7 ",m.textChars," \u5B57\u6B63\u6587",m.reasoningChars?`\uFF08\u53E6\u6709 ${m.reasoningChars} \u5B57\u63A8\u7406\uFF09`:""," \xB7 ",m.ms," ms",m.textHead?W.createElement("div",{className:"ari-probe-head"},m.textHead):null):W.createElement(W.Fragment,null,W.createElement("strong",null,"\u4E0D\u53EF\u7528")," \xB7 ",m.error||`\u53EA\u6536\u5230 ${JSON.stringify(m.counts||{})}\uFF0C\u6CA1\u6709\u6B63\u6587`,W.createElement("div",{className:"ari-probe-head"},"\u8FD9\u7C7B provider \u901A\u5E38\u662F\u5DE5\u5177\u8C03\u7528\u4E13\u7528\u901A\u9053\uFF0C\u6362\u4E00\u4E2A\u518D\u8BD5\u3002"))):null),W.createElement(ge,{label:n("setScope"),hint:n("setModelHint")},W.createElement(qe,{value:o.ai.scope,options:[{id:"view",label:n("setScopeView")},{id:"module",label:n("setScopeModule")}],onChange:E=>y({ai:{scope:E}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setStorage")),W.createElement("div",{className:"ari-group-hint"},n("setStorageHint")),W.createElement(ge,{label:n("setAtlasDir"),stack:!0},W.createElement(oo,{value:f,mono:!0,onCommit:E=>y({atlasDir:E})})),W.createElement(ge,{label:n("setCurrentProject"),stack:!0},W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-2)",wordBreak:"break-all"}},t.snapshot?.active?.root||"\u2014"),t.snapshot?.overlay?W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.snapshot.overlay.file):null)),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title",style:{color:"var(--ari-k-entry)"}},n("setDanger")),W.createElement(ge,{label:n("setClearCache"),hint:n("setClearCacheHint")},W.createElement(de,{onClick:()=>{p(n("setClearCacheHint"))&&r.resetCache()}},n("setClearCache"))),W.createElement(ge,{label:n("setClearOverlay"),hint:n("setClearOverlayHint")},W.createElement(de,{onClick:()=>{p(n("setClearOverlayHint"))&&r.resetOverlay()}},n("setClearOverlay")))),W.createElement(Ma,{text:t.toast}))}var un="ariadne",ua="ariadne",Bk="ariadne",If="ariadne-structure",Pf="dsh-ariadne/structure",Fk=`${String(va)}
${String(ka)}`,jk={zh:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"\u9879\u76EE\u7ED3\u6784\u56FE\uFF1A\u4EA4\u4E92\u5C42\u3001\u4EE3\u7801\u903B\u8F91\u3001\u6D41\u7A0B\u4E0E\u6570\u636E\u6D41",rightTitle:"\u7ED3\u6784\u901F\u89C8"},en:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"Project structure graphs: interaction, logic, flow and data",rightTitle:"Structure"}},Wk=["slots","locale"];function qk(e){return e.replace(/\\/g,"/").split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t).replace(/%3A/gi,":")).join("/")}function Yk(e){let t=new pn,n={steps:[],errors:[]},r=(u,h,g)=>{try{let m=h();return n.steps.push(u),m}catch(m){return n.errors.push({step:u,message:String(m?.message??m)}),g}},o=()=>{try{n.href=typeof location<"u"?`${location.origin}${location.pathname}`:"",ve("client-report",{report:n,ua:typeof navigator<"u"?navigator.userAgent:""}).catch(()=>{})}catch{}},i=(u,h,g)=>r(u,()=>e.effect(h,g),()=>{});r("locale",()=>e.effect(()=>e.locale.register(un,jk),"ariadne: locale dictionaries"),()=>{});let a=e.locale.bind(un);i("styles",()=>{let u=document.createElement("style");return u.setAttribute("data-ariadne-style","1"),u.textContent=Fk,document.head.appendChild(u),()=>{try{u.remove()}catch{}}},"ariadne: styles"),i("bridge",()=>(t.boot(),()=>t.dispose()),"ariadne: host bridge");let s=()=>{try{let u=e.locale,h=[typeof u.get=="function"?u.get():void 0,typeof u.current=="function"?u.current():void 0,u.language,u.locale,u.preference];for(let g of h)if(typeof g=="string"&&g.trim())return g}catch{}return document.documentElement.lang||"zh"},l=()=>{try{e.layout?.selectPanel?.(ua)}catch{}},c=()=>{try{e.get?.("sidebarRight")?.openTab?.(If)}catch{}},d=u=>{try{navigator.clipboard?.writeText(u),t.toast("\u5DF2\u590D\u5236")}catch{}},f={scan:()=>t.scan(),setView:u=>t.setView(u),activate:u=>t.activate(u),selectNode:u=>t.selectNode(u),interpret:u=>t.interpret(u),saveNote:(u,h)=>t.saveNote(u,h),loadView:u=>t.loadView(u),copy:d,openFile:(u,h)=>{let g=t.state.snapshot?.active?.root;if(!g)return;let m=`${g.replace(/\\/g,"/")}/${u}`;try{let x=`dsh-resource://file/absolute/${qk(m)}`;if(e.sidebarRight?.openResource?.(x,{params:{line:h}})!==void 0)return}catch{}d(m)},saveSettings:u=>t.saveSettings(u),save:u=>t.saveSettings(u),models:()=>t.models(),resetCache:async()=>{try{await ve("reset",{what:"cache"}),t.toast("\u5DF2\u6E05\u7A7A\u7F13\u5B58"),t.scan()}catch(u){t.toast(String(u?.message??u))}},resetOverlay:async()=>{try{let u=t.state.snapshot?.overlay?.file;await ve("reset",{what:"overlay",file:u}),t.toast("\u5DF2\u5220\u9664 overlay.json"),t.loadView(t.state.activeView)}catch(u){t.toast(String(u?.message??u))}},toast:u=>t.toast(u),probe:(u,h)=>t.probeModel(u,h),retry:()=>t.reload(),dismissError:()=>t.clearError(),openPanel:l,openRightTab:c,hostLanguage:s};i("sidebar-entry",()=>{let u=e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ua,order:32,label:"Ariadne"},ca));return()=>{try{u?.()}catch{}}},"ariadne: sidebar entry"),i("main-panel",()=>{let u=e.slots.inject("main",()=>e.slots.register({name:"main",key:ua,locale:un,inject:()=>({ariadne:f,hostLanguage:s,onOpenPanel:l,hooks:{ariadne:t}})},Of));return()=>{try{u?.()}catch{}}},"ariadne: main panel"),i("settings-section",()=>{let u=[];return u.push(e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"ariadne",order:34,label:()=>a("settingsSection"),locale:un,inject:()=>({ariadne:f,hostLanguage:s,hooks:{ariadne:t}})},Df))),u.push(e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"ariadne"},h=>ue.createElement(Le,{size:h?.size||16,active:h?.active})))),()=>{for(let h of u)try{h?.()}catch{}}},"ariadne: settings section"),i("conversation-view",()=>{let u=e.slots.inject("conversation.view",()=>e.slots.register({name:"conversation.view",id:Bk,order:30,locale:un,label:()=>a("viewTab"),inject:()=>({ariadne:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l,onOpenRightTab:c})},Rf));return()=>{try{u?.()}catch{}}},"ariadne: conversation view"),i("right-tab",()=>{let u=e.get?.("sidebarRightTabs");if(!u?.register)return()=>{};let h=u.register({id:Pf,kind:If,priority:"extension",title:()=>a("rightTitle"),guide:[{id:"structure",order:30,title:()=>a("rightTitle"),description:()=>a("settingsDescription"),icon:m=>ue.createElement(Le,{size:m?.size||20,active:!0})}],keepMounted:!0}),g=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:Pf,locale:un,inject:()=>({ariadne:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l})},zf));return()=>{try{g?.()}catch{}try{h?.()}catch{}}},"ariadne: right sidebar tab"),i("focus-navigation",()=>{let u=!1,h=t.subscribe(()=>{t.pendingOpen&&!u&&(u=!0,t.pendingOpen=!1,l(),setTimeout(()=>{u=!1},400))});return()=>h()},"ariadne: focus navigation"),setTimeout(o,400),setTimeout(o,2500)}function Af(e,t){try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:e,error:String(t?.stack??t??"").slice(0,4e3)})}).catch(()=>{})}catch{}}var fn=class extends ue.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t){Af(`render:${this.props.label}`,t)}render(){return this.state.error?ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error",style:{margin:0}},"Ariadne \u6E32\u67D3\u5931\u8D25\uFF1A",String(this.state.error?.message??this.state.error))):this.props.children}};function Qr(e){return e?.ariadne||e?.api||{}}function Jr(e){return(typeof e?.useAriadne=="function"?e.useAriadne:()=>null)(n=>n)}function Of(e){let t=Jr(e);return ue.useEffect(()=>{Af("main-props",new Error("keys="+Object.keys(e).join(",")+" hooks="+typeof e.useAriadne+" api="+typeof e.api))},[]),t?ue.createElement(fn,{label:"main"},ue.createElement(aa,{state:t,actions:Qr(e),hostLanguage:e.hostLanguage})):ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Rf(e){let t=Jr(e);return t?ue.createElement(fn,{label:"inline"},ue.createElement(sa,{state:t,actions:Qr(e),hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-inline",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function zf(e){let t=Jr(e);return t?ue.createElement(fn,{label:"right"},ue.createElement(la,{state:t,actions:Qr(e),hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-right",style:{padding:16}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Df(e){let t=Jr(e),n=Yn(t?.snapshot?.settings?.locale,typeof e.hostLanguage=="function"?e.hostLanguage():"zh"),r=ue.useMemo(()=>qn(n),[n]);return t?ue.createElement(fn,{label:"settings"},ue.createElement(da,{state:t,tr:r,api:Qr(e)})):ue.createElement("div",{className:"ari-settings"},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}var Gk={Markdown:Ye,MainPage:aa,InlinePage:sa,RightPane:la,SettingsSection:da,SidebarIcon:ca,MainSlot:Of,InlineSlot:Rf,RightSlot:zf,SettingsSlot:Df,AriadneMark:Le,makeT:qn,detectLang:Yn};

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
