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
var _h=Object.create;var Vn=Object.defineProperty;var Eh=Object.getOwnPropertyDescriptor;var Nh=Object.getOwnPropertyNames;var Sh=Object.getPrototypeOf,Ch=Object.prototype.hasOwnProperty;var Q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Mh=(e,t)=>{for(var n in t)Vn(e,n,{get:t[n],enumerable:!0})},da=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Nh(t))!Ch.call(e,o)&&o!==n&&Vn(e,o,{get:()=>t[o],enumerable:!(r=Eh(t,o))||r.enumerable});return e};var Ie=(e,t,n)=>(n=e!=null?_h(Sh(e)):{},da(t||!e||!e.__esModule?Vn(n,"default",{value:e,enumerable:!0}):n,e)),Ih=e=>da(Vn({},"__esModule",{value:!0}),e);var yl=Q(ml=>{"use strict";var rn=require("react");function r0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var o0=typeof Object.is=="function"?Object.is:r0,i0=rn.useState,a0=rn.useEffect,s0=rn.useLayoutEffect,l0=rn.useDebugValue;function c0(e,t){var n=t(),r=i0({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return s0(function(){o.value=n,o.getSnapshot=t,di(o)&&i({inst:o})},[e,n,t]),a0(function(){return di(o)&&i({inst:o}),e(function(){di(o)&&i({inst:o})})},[e]),l0(n),n}function di(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!o0(e,n)}catch{return!0}}function d0(e,t){return t()}var u0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?d0:c0;ml.useSyncExternalStore=rn.useSyncExternalStore!==void 0?rn.useSyncExternalStore:u0});var vl=Q((A_,bl)=>{"use strict";bl.exports=yl()});var xl=Q(wl=>{"use strict";var Mr=require("react"),f0=vl();function h0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var p0=typeof Object.is=="function"?Object.is:h0,g0=f0.useSyncExternalStore,m0=Mr.useRef,y0=Mr.useEffect,b0=Mr.useMemo,v0=Mr.useDebugValue;wl.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=m0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=b0(function(){function l(h){if(!c){if(c=!0,d=h,h=r(h),o!==void 0&&a.hasValue){var g=a.value;if(o(g,h))return f=g}return f=h}if(g=f,p0(d,h))return g;var b=r(h);return o!==void 0&&o(g,b)?(d=h,g):(d=h,f=b)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,r,o]);var s=g0(e,i[0],i[1]);return y0(function(){a.hasValue=!0,a.value=s},[s]),v0(s),s}});var _l=Q((z_,kl)=>{"use strict";kl.exports=xl()});var Tr=Q((oE,jc)=>{"use strict";var $v="\0",Tt="\0",Bc="",vi=class{_isDirected=!0;_isMultigraph=!1;_isCompound=!1;_label;_defaultNodeLabelFn=()=>{};_defaultEdgeLabelFn=()=>{};_nodes={};_in={};_preds={};_out={};_sucs={};_edgeObjs={};_edgeLabels={};_nodeCount=0;_edgeCount=0;_parent;_children;constructor(t){t&&(this._isDirected=Object.hasOwn(t,"directed")?t.directed:!0,this._isMultigraph=Object.hasOwn(t,"multigraph")?t.multigraph:!1,this._isCompound=Object.hasOwn(t,"compound")?t.compound:!1),this._isCompound&&(this._parent={},this._children={},this._children[Tt]={})}isDirected(){return this._isDirected}isMultigraph(){return this._isMultigraph}isCompound(){return this._isCompound}setGraph(t){return this._label=t,this}graph(){return this._label}setDefaultNodeLabel(t){return this._defaultNodeLabelFn=t,typeof t!="function"&&(this._defaultNodeLabelFn=()=>t),this}nodeCount(){return this._nodeCount}nodes(){return Object.keys(this._nodes)}sources(){var t=this;return this.nodes().filter(n=>Object.keys(t._in[n]).length===0)}sinks(){var t=this;return this.nodes().filter(n=>Object.keys(t._out[n]).length===0)}setNodes(t,n){var r=arguments,o=this;return t.forEach(function(i){r.length>1?o.setNode(i,n):o.setNode(i)}),this}setNode(t,n){return Object.hasOwn(this._nodes,t)?(arguments.length>1&&(this._nodes[t]=n),this):(this._nodes[t]=arguments.length>1?n:this._defaultNodeLabelFn(t),this._isCompound&&(this._parent[t]=Tt,this._children[t]={},this._children[Tt][t]=!0),this._in[t]={},this._preds[t]={},this._out[t]={},this._sucs[t]={},++this._nodeCount,this)}node(t){return this._nodes[t]}hasNode(t){return Object.hasOwn(this._nodes,t)}removeNode(t){var n=this;if(Object.hasOwn(this._nodes,t)){var r=o=>n.removeEdge(n._edgeObjs[o]);delete this._nodes[t],this._isCompound&&(this._removeFromParentsChildList(t),delete this._parent[t],this.children(t).forEach(function(o){n.setParent(o)}),delete this._children[t]),Object.keys(this._in[t]).forEach(r),delete this._in[t],delete this._preds[t],Object.keys(this._out[t]).forEach(r),delete this._out[t],delete this._sucs[t],--this._nodeCount}return this}setParent(t,n){if(!this._isCompound)throw new Error("Cannot set parent in a non-compound graph");if(n===void 0)n=Tt;else{n+="";for(var r=n;r!==void 0;r=this.parent(r))if(r===t)throw new Error("Setting "+n+" as parent of "+t+" would create a cycle");this.setNode(n)}return this.setNode(t),this._removeFromParentsChildList(t),this._parent[t]=n,this._children[n][t]=!0,this}_removeFromParentsChildList(t){delete this._children[this._parent[t]][t]}parent(t){if(this._isCompound){var n=this._parent[t];if(n!==Tt)return n}}children(t=Tt){if(this._isCompound){var n=this._children[t];if(n)return Object.keys(n)}else{if(t===Tt)return this.nodes();if(this.hasNode(t))return[]}}predecessors(t){var n=this._preds[t];if(n)return Object.keys(n)}successors(t){var n=this._sucs[t];if(n)return Object.keys(n)}neighbors(t){var n=this.predecessors(t);if(n){let o=new Set(n);for(var r of this.successors(t))o.add(r);return Array.from(o.values())}}isLeaf(t){var n;return this.isDirected()?n=this.successors(t):n=this.neighbors(t),n.length===0}filterNodes(t){var n=new this.constructor({directed:this._isDirected,multigraph:this._isMultigraph,compound:this._isCompound});n.setGraph(this.graph());var r=this;Object.entries(this._nodes).forEach(function([a,s]){t(a)&&n.setNode(a,s)}),Object.values(this._edgeObjs).forEach(function(a){n.hasNode(a.v)&&n.hasNode(a.w)&&n.setEdge(a,r.edge(a))});var o={};function i(a){var s=r.parent(a);return s===void 0||n.hasNode(s)?(o[a]=s,s):s in o?o[s]:i(s)}return this._isCompound&&n.nodes().forEach(a=>n.setParent(a,i(a))),n}setDefaultEdgeLabel(t){return this._defaultEdgeLabelFn=t,typeof t!="function"&&(this._defaultEdgeLabelFn=()=>t),this}edgeCount(){return this._edgeCount}edges(){return Object.values(this._edgeObjs)}setPath(t,n){var r=this,o=arguments;return t.reduce(function(i,a){return o.length>1?r.setEdge(i,a,n):r.setEdge(i,a),a}),this}setEdge(){var t,n,r,o,i=!1,a=arguments[0];typeof a=="object"&&a!==null&&"v"in a?(t=a.v,n=a.w,r=a.name,arguments.length===2&&(o=arguments[1],i=!0)):(t=a,n=arguments[1],r=arguments[3],arguments.length>2&&(o=arguments[2],i=!0)),t=""+t,n=""+n,r!==void 0&&(r=""+r);var s=Rn(this._isDirected,t,n,r);if(Object.hasOwn(this._edgeLabels,s))return i&&(this._edgeLabels[s]=o),this;if(r!==void 0&&!this._isMultigraph)throw new Error("Cannot set a named edge when isMultigraph = false");this.setNode(t),this.setNode(n),this._edgeLabels[s]=i?o:this._defaultEdgeLabelFn(t,n,r);var l=Vv(this._isDirected,t,n,r);return t=l.v,n=l.w,Object.freeze(l),this._edgeObjs[s]=l,Fc(this._preds[n],t),Fc(this._sucs[t],n),this._in[n][s]=l,this._out[t][s]=l,this._edgeCount++,this}edge(t,n,r){var o=arguments.length===1?bi(this._isDirected,arguments[0]):Rn(this._isDirected,t,n,r);return this._edgeLabels[o]}edgeAsObj(){let t=this.edge(...arguments);return typeof t!="object"?{label:t}:t}hasEdge(t,n,r){var o=arguments.length===1?bi(this._isDirected,arguments[0]):Rn(this._isDirected,t,n,r);return Object.hasOwn(this._edgeLabels,o)}removeEdge(t,n,r){var o=arguments.length===1?bi(this._isDirected,arguments[0]):Rn(this._isDirected,t,n,r),i=this._edgeObjs[o];return i&&(t=i.v,n=i.w,delete this._edgeLabels[o],delete this._edgeObjs[o],qc(this._preds[n],t),qc(this._sucs[t],n),delete this._in[n][o],delete this._out[t][o],this._edgeCount--),this}inEdges(t,n){var r=this._in[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.v===n):o}}outEdges(t,n){var r=this._out[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.w===n):o}}nodeEdges(t,n){var r=this.inEdges(t,n);if(r)return r.concat(this.outEdges(t,n))}};function Fc(e,t){e[t]?e[t]++:e[t]=1}function qc(e,t){--e[t]||delete e[t]}function Rn(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}return o+Bc+i+Bc+(r===void 0?$v:r)}function Vv(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}var s={v:o,w:i};return r&&(s.name=r),s}function bi(e,t){return Rn(e,t.v,t.w,t.name)}jc.exports=vi});var Yc=Q((iE,Wc)=>{Wc.exports="2.2.4"});var Xc=Q((aE,Gc)=>{Gc.exports={Graph:Tr(),version:Yc()}});var Kc=Q((sE,Zc)=>{var Bv=Tr();Zc.exports={write:Fv,read:Wv};function Fv(e){var t={options:{directed:e.isDirected(),multigraph:e.isMultigraph(),compound:e.isCompound()},nodes:qv(e),edges:jv(e)};return e.graph()!==void 0&&(t.value=structuredClone(e.graph())),t}function qv(e){return e.nodes().map(function(t){var n=e.node(t),r=e.parent(t),o={v:t};return n!==void 0&&(o.value=n),r!==void 0&&(o.parent=r),o})}function jv(e){return e.edges().map(function(t){var n=e.edge(t),r={v:t.v,w:t.w};return t.name!==void 0&&(r.name=t.name),n!==void 0&&(r.value=n),r})}function Wv(e){var t=new Bv(e.options).setGraph(e.value);return e.nodes.forEach(function(n){t.setNode(n.v,n.value),n.parent&&t.setParent(n.v,n.parent)}),e.edges.forEach(function(n){t.setEdge({v:n.v,w:n.w,name:n.name},n.value)}),t}});var Qc=Q((lE,Uc)=>{Uc.exports=Yv;function Yv(e){var t={},n=[],r;function o(i){Object.hasOwn(t,i)||(t[i]=!0,r.push(i),e.successors(i).forEach(o),e.predecessors(i).forEach(o))}return e.nodes().forEach(function(i){r=[],o(i),r.length&&n.push(r)}),n}});var xi=Q((cE,Jc)=>{var wi=class{_arr=[];_keyIndices={};size(){return this._arr.length}keys(){return this._arr.map(function(t){return t.key})}has(t){return Object.hasOwn(this._keyIndices,t)}priority(t){var n=this._keyIndices[t];if(n!==void 0)return this._arr[n].priority}min(){if(this.size()===0)throw new Error("Queue underflow");return this._arr[0].key}add(t,n){var r=this._keyIndices;if(t=String(t),!Object.hasOwn(r,t)){var o=this._arr,i=o.length;return r[t]=i,o.push({key:t,priority:n}),this._decrease(i),!0}return!1}removeMin(){this._swap(0,this._arr.length-1);var t=this._arr.pop();return delete this._keyIndices[t.key],this._heapify(0),t.key}decrease(t,n){var r=this._keyIndices[t];if(n>this._arr[r].priority)throw new Error("New priority is greater than current priority. Key: "+t+" Old: "+this._arr[r].priority+" New: "+n);this._arr[r].priority=n,this._decrease(r)}_heapify(t){var n=this._arr,r=2*t,o=r+1,i=t;r<n.length&&(i=n[r].priority<n[i].priority?r:i,o<n.length&&(i=n[o].priority<n[i].priority?o:i),i!==t&&(this._swap(t,i),this._heapify(i)))}_decrease(t){for(var n=this._arr,r=n[t].priority,o;t!==0&&(o=t>>1,!(n[o].priority<r));)this._swap(t,o),t=o}_swap(t,n){var r=this._arr,o=this._keyIndices,i=r[t],a=r[n];r[t]=a,r[n]=i,o[a.key]=t,o[i.key]=n}};Jc.exports=wi});var ki=Q((dE,ed)=>{var Gv=xi();ed.exports=Zv;var Xv=()=>1;function Zv(e,t,n,r){return Kv(e,String(t),n||Xv,r||function(o){return e.outEdges(o)})}function Kv(e,t,n,r){var o={},i=new Gv,a,s,l=function(c){var d=c.v!==a?c.v:c.w,f=o[d],u=n(c),h=s.distance+u;if(u<0)throw new Error("dijkstra does not allow negative edge weights. Bad edge: "+c+" Weight: "+u);h<f.distance&&(f.distance=h,f.predecessor=a,i.decrease(d,h))};for(e.nodes().forEach(function(c){var d=c===t?0:Number.POSITIVE_INFINITY;o[c]={distance:d},i.add(c,d)});i.size()>0&&(a=i.removeMin(),s=o[a],s.distance!==Number.POSITIVE_INFINITY);)r(a).forEach(l);return o}});var nd=Q((uE,td)=>{var Uv=ki();td.exports=Qv;function Qv(e,t,n){return e.nodes().reduce(function(r,o){return r[o]=Uv(e,o,t,n),r},{})}});var _i=Q((fE,rd)=>{rd.exports=Jv;function Jv(e){var t=0,n=[],r={},o=[];function i(a){var s=r[a]={onStack:!0,lowlink:t,index:t++};if(n.push(a),e.successors(a).forEach(function(d){Object.hasOwn(r,d)?r[d].onStack&&(s.lowlink=Math.min(s.lowlink,r[d].index)):(i(d),s.lowlink=Math.min(s.lowlink,r[d].lowlink))}),s.lowlink===s.index){var l=[],c;do c=n.pop(),r[c].onStack=!1,l.push(c);while(a!==c);o.push(l)}}return e.nodes().forEach(function(a){Object.hasOwn(r,a)||i(a)}),o}});var id=Q((hE,od)=>{var ew=_i();od.exports=tw;function tw(e){return ew(e).filter(function(t){return t.length>1||t.length===1&&e.hasEdge(t[0],t[0])})}});var sd=Q((pE,ad)=>{ad.exports=rw;var nw=()=>1;function rw(e,t,n){return ow(e,t||nw,n||function(r){return e.outEdges(r)})}function ow(e,t,n){var r={},o=e.nodes();return o.forEach(function(i){r[i]={},r[i][i]={distance:0},o.forEach(function(a){i!==a&&(r[i][a]={distance:Number.POSITIVE_INFINITY})}),n(i).forEach(function(a){var s=a.v===i?a.w:a.v,l=t(a);r[i][s]={distance:l,predecessor:i}})}),o.forEach(function(i){var a=r[i];o.forEach(function(s){var l=r[s];o.forEach(function(c){var d=l[i],f=a[c],u=l[c],h=d.distance+f.distance;h<u.distance&&(u.distance=h,u.predecessor=f.predecessor)})})}),r}});var Ei=Q((gE,cd)=>{function ld(e){var t={},n={},r=[];function o(i){if(Object.hasOwn(n,i))throw new zn;Object.hasOwn(t,i)||(n[i]=!0,t[i]=!0,e.predecessors(i).forEach(o),delete n[i],r.push(i))}if(e.sinks().forEach(o),Object.keys(t).length!==e.nodeCount())throw new zn;return r}var zn=class extends Error{constructor(){super(...arguments)}};cd.exports=ld;ld.CycleException=zn});var fd=Q((mE,ud)=>{var dd=Ei();ud.exports=iw;function iw(e){try{dd(e)}catch(t){if(t instanceof dd.CycleException)return!1;throw t}return!0}});var Ni=Q((yE,pd)=>{pd.exports=aw;function aw(e,t,n){Array.isArray(t)||(t=[t]);var r=e.isDirected()?s=>e.successors(s):s=>e.neighbors(s),o=n==="post"?sw:lw,i=[],a={};return t.forEach(s=>{if(!e.hasNode(s))throw new Error("Graph does not have node: "+s);o(s,r,a,i)}),i}function sw(e,t,n,r){for(var o=[[e,!1]];o.length>0;){var i=o.pop();i[1]?r.push(i[0]):Object.hasOwn(n,i[0])||(n[i[0]]=!0,o.push([i[0],!0]),hd(t(i[0]),a=>o.push([a,!1])))}}function lw(e,t,n,r){for(var o=[e];o.length>0;){var i=o.pop();Object.hasOwn(n,i)||(n[i]=!0,r.push(i),hd(t(i),a=>o.push(a)))}}function hd(e,t){for(var n=e.length;n--;)t(e[n],n,e);return e}});var md=Q((bE,gd)=>{var cw=Ni();gd.exports=dw;function dw(e,t){return cw(e,t,"post")}});var bd=Q((vE,yd)=>{var uw=Ni();yd.exports=fw;function fw(e,t){return uw(e,t,"pre")}});var wd=Q((wE,vd)=>{var hw=Tr(),pw=xi();vd.exports=gw;function gw(e,t){var n=new hw,r={},o=new pw,i;function a(l){var c=l.v===i?l.w:l.v,d=o.priority(c);if(d!==void 0){var f=t(l);f<d&&(r[c]=i,o.decrease(c,f))}}if(e.nodeCount()===0)return n;e.nodes().forEach(function(l){o.add(l,Number.POSITIVE_INFINITY),n.setNode(l)}),o.decrease(e.nodes()[0],0);for(var s=!1;o.size()>0;){if(i=o.removeMin(),Object.hasOwn(r,i))n.setEdge(i,r[i]);else{if(s)throw new Error("Input graph is not connected: "+e);s=!0}e.nodeEdges(i).forEach(a)}return n}});var kd=Q((xE,xd)=>{xd.exports={components:Qc(),dijkstra:ki(),dijkstraAll:nd(),findCycles:id(),floydWarshall:sd(),isAcyclic:fd(),postorder:md(),preorder:bd(),prim:wd(),tarjan:_i(),topsort:Ei()}});var Re=Q((kE,Ed)=>{var _d=Xc();Ed.exports={Graph:_d.Graph,json:Kc(),alg:kd(),version:_d.version}});var Cd=Q((_E,Sd)=>{var Si=class{constructor(){let t={};t._next=t._prev=t,this._sentinel=t}dequeue(){let t=this._sentinel,n=t._prev;if(n!==t)return Nd(n),n}enqueue(t){let n=this._sentinel;t._prev&&t._next&&Nd(t),t._next=n._next,n._next._prev=t,n._next=t,t._prev=n}toString(){let t=[],n=this._sentinel,r=n._prev;for(;r!==n;)t.push(JSON.stringify(r,mw)),r=r._prev;return"["+t.join(", ")+"]"}};function Nd(e){e._prev._next=e._next,e._next._prev=e._prev,delete e._next,delete e._prev}function mw(e,t){if(e!=="_next"&&e!=="_prev")return t}Sd.exports=Si});var Id=Q((EE,Md)=>{var yw=Re().Graph,bw=Cd();Md.exports=ww;var vw=()=>1;function ww(e,t){if(e.nodeCount()<=1)return[];let n=kw(e,t||vw);return xw(n.graph,n.buckets,n.zeroIdx).flatMap(o=>e.outEdges(o.v,o.w))}function xw(e,t,n){let r=[],o=t[t.length-1],i=t[0],a;for(;e.nodeCount();){for(;a=i.dequeue();)Ci(e,t,n,a);for(;a=o.dequeue();)Ci(e,t,n,a);if(e.nodeCount()){for(let s=t.length-2;s>0;--s)if(a=t[s].dequeue(),a){r=r.concat(Ci(e,t,n,a,!0));break}}}return r}function Ci(e,t,n,r,o){let i=o?[]:void 0;return e.inEdges(r.v).forEach(a=>{let s=e.edge(a),l=e.node(a.v);o&&i.push({v:a.v,w:a.w}),l.out-=s,Mi(t,n,l)}),e.outEdges(r.v).forEach(a=>{let s=e.edge(a),l=a.w,c=e.node(l);c.in-=s,Mi(t,n,c)}),e.removeNode(r.v),i}function kw(e,t){let n=new yw,r=0,o=0;e.nodes().forEach(s=>{n.setNode(s,{v:s,in:0,out:0})}),e.edges().forEach(s=>{let l=n.edge(s.v,s.w)||0,c=t(s),d=l+c;n.setEdge(s.v,s.w,d),o=Math.max(o,n.node(s.v).out+=c),r=Math.max(r,n.node(s.w).in+=c)});let i=_w(o+r+3).map(()=>new bw),a=r+1;return n.nodes().forEach(s=>{Mi(i,a,n.node(s))}),{graph:n,buckets:i,zeroIdx:a}}function Mi(e,t,n){n.out?n.in?e[n.out-n.in+t].enqueue(n):e[e.length-1].enqueue(n):e[0].enqueue(n)}function _w(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}});var ge=Q((NE,Td)=>{"use strict";var Od=Re().Graph;Td.exports={addBorderNode:Aw,addDummyNode:Pd,applyWithChunking:Lr,asNonCompoundGraph:Nw,buildLayerMatrix:Iw,intersectRect:Mw,mapValues:$w,maxRank:Rd,normalizeRanks:Ow,notime:Tw,partition:zw,pick:Hw,predecessorWeights:Cw,range:Dd,removeEmptyRanks:Pw,simplify:Ew,successorWeights:Sw,time:Dw,uniqueId:zd,zipObject:Ii};function Pd(e,t,n,r){for(var o=r;e.hasNode(o);)o=zd(r);return n.dummy=t,e.setNode(o,n),o}function Ew(e){let t=new Od().setGraph(e.graph());return e.nodes().forEach(n=>t.setNode(n,e.node(n))),e.edges().forEach(n=>{let r=t.edge(n.v,n.w)||{weight:0,minlen:1},o=e.edge(n);t.setEdge(n.v,n.w,{weight:r.weight+o.weight,minlen:Math.max(r.minlen,o.minlen)})}),t}function Nw(e){let t=new Od({multigraph:e.isMultigraph()}).setGraph(e.graph());return e.nodes().forEach(n=>{e.children(n).length||t.setNode(n,e.node(n))}),e.edges().forEach(n=>{t.setEdge(n,e.edge(n))}),t}function Sw(e){let t=e.nodes().map(n=>{let r={};return e.outEdges(n).forEach(o=>{r[o.w]=(r[o.w]||0)+e.edge(o).weight}),r});return Ii(e.nodes(),t)}function Cw(e){let t=e.nodes().map(n=>{let r={};return e.inEdges(n).forEach(o=>{r[o.v]=(r[o.v]||0)+e.edge(o).weight}),r});return Ii(e.nodes(),t)}function Mw(e,t){let n=e.x,r=e.y,o=t.x-n,i=t.y-r,a=e.width/2,s=e.height/2;if(!o&&!i)throw new Error("Not possible to find intersection inside of the rectangle");let l,c;return Math.abs(i)*a>Math.abs(o)*s?(i<0&&(s=-s),l=s*o/i,c=s):(o<0&&(a=-a),l=a,c=a*i/o),{x:n+l,y:r+c}}function Iw(e){let t=Dd(Rd(e)+1).map(()=>[]);return e.nodes().forEach(n=>{let r=e.node(n),o=r.rank;o!==void 0&&(t[o][r.order]=n)}),t}function Ow(e){let t=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MAX_VALUE:o}),n=Lr(Math.min,t);e.nodes().forEach(r=>{let o=e.node(r);Object.hasOwn(o,"rank")&&(o.rank-=n)})}function Pw(e){let t=e.nodes().map(a=>e.node(a).rank),n=Lr(Math.min,t),r=[];e.nodes().forEach(a=>{let s=e.node(a).rank-n;r[s]||(r[s]=[]),r[s].push(a)});let o=0,i=e.graph().nodeRankFactor;Array.from(r).forEach((a,s)=>{a===void 0&&s%i!==0?--o:a!==void 0&&o&&a.forEach(l=>e.node(l).rank+=o)})}function Aw(e,t,n,r){let o={width:0,height:0};return arguments.length>=4&&(o.rank=n,o.order=r),Pd(e,"border",o,t)}function Rw(e,t=Ad){let n=[];for(let r=0;r<e.length;r+=t){let o=e.slice(r,r+t);n.push(o)}return n}var Ad=65535;function Lr(e,t){if(t.length>Ad){let n=Rw(t);return e.apply(null,n.map(r=>e.apply(null,r)))}else return e.apply(null,t)}function Rd(e){let n=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MIN_VALUE:o});return Lr(Math.max,n)}function zw(e,t){let n={lhs:[],rhs:[]};return e.forEach(r=>{t(r)?n.lhs.push(r):n.rhs.push(r)}),n}function Dw(e,t){let n=Date.now();try{return t()}finally{console.log(e+" time: "+(Date.now()-n)+"ms")}}function Tw(e,t){return t()}var Lw=0;function zd(e){var t=++Lw;return e+(""+t)}function Dd(e,t,n=1){t==null&&(t=e,e=0);let r=i=>i<t;n<0&&(r=i=>t<i);let o=[];for(let i=e;r(i);i+=n)o.push(i);return o}function Hw(e,t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}function $w(e,t){let n=t;return typeof t=="string"&&(n=r=>r[t]),Object.entries(e).reduce((r,[o,i])=>(r[o]=n(i,o),r),{})}function Ii(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}});var Hd=Q((SE,Ld)=>{"use strict";var Vw=Id(),Bw=ge().uniqueId;Ld.exports={run:Fw,undo:jw};function Fw(e){(e.graph().acyclicer==="greedy"?Vw(e,n(e)):qw(e)).forEach(r=>{let o=e.edge(r);e.removeEdge(r),o.forwardName=r.name,o.reversed=!0,e.setEdge(r.w,r.v,o,Bw("rev"))});function n(r){return o=>r.edge(o).weight}}function qw(e){let t=[],n={},r={};function o(i){Object.hasOwn(r,i)||(r[i]=!0,n[i]=!0,e.outEdges(i).forEach(a=>{Object.hasOwn(n,a.w)?t.push(a):o(a.w)}),delete n[i])}return e.nodes().forEach(o),t}function jw(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.reversed){e.removeEdge(t);let r=n.forwardName;delete n.reversed,delete n.forwardName,e.setEdge(t.w,t.v,n,r)}})}});var Vd=Q((CE,$d)=>{"use strict";var Ww=ge();$d.exports={run:Yw,undo:Xw};function Yw(e){e.graph().dummyChains=[],e.edges().forEach(t=>Gw(e,t))}function Gw(e,t){let n=t.v,r=e.node(n).rank,o=t.w,i=e.node(o).rank,a=t.name,s=e.edge(t),l=s.labelRank;if(i===r+1)return;e.removeEdge(t);let c,d,f;for(f=0,++r;r<i;++f,++r)s.points=[],d={width:0,height:0,edgeLabel:s,edgeObj:t,rank:r},c=Ww.addDummyNode(e,"edge",d,"_d"),r===l&&(d.width=s.width,d.height=s.height,d.dummy="edge-label",d.labelpos=s.labelpos),e.setEdge(n,c,{weight:s.weight},a),f===0&&e.graph().dummyChains.push(c),n=c;e.setEdge(n,o,{weight:s.weight},a)}function Xw(e){e.graph().dummyChains.forEach(t=>{let n=e.node(t),r=n.edgeLabel,o;for(e.setEdge(n.edgeObj,r);n.dummy;)o=e.successors(t)[0],e.removeNode(t),r.points.push({x:n.x,y:n.y}),n.dummy==="edge-label"&&(r.x=n.x,r.y=n.y,r.width=n.width,r.height=n.height),t=o,n=e.node(t)})}});var Dn=Q((ME,Bd)=>{"use strict";var{applyWithChunking:Zw}=ge();Bd.exports={longestPath:Kw,slack:Uw};function Kw(e){var t={};function n(r){var o=e.node(r);if(Object.hasOwn(t,r))return o.rank;t[r]=!0;let i=e.outEdges(r).map(s=>s==null?Number.POSITIVE_INFINITY:n(s.w)-e.edge(s).minlen);var a=Zw(Math.min,i);return a===Number.POSITIVE_INFINITY&&(a=0),o.rank=a}e.sources().forEach(n)}function Uw(e,t){return e.node(t.w).rank-e.node(t.v).rank-e.edge(t).minlen}});var Oi=Q((IE,Fd)=>{"use strict";var Qw=Re().Graph,Hr=Dn().slack;Fd.exports=Jw;function Jw(e){var t=new Qw({directed:!1}),n=e.nodes()[0],r=e.nodeCount();t.setNode(n,{});for(var o,i;ex(t,e)<r;)o=tx(t,e),i=t.hasNode(o.v)?Hr(e,o):-Hr(e,o),nx(t,e,i);return t}function ex(e,t){function n(r){t.nodeEdges(r).forEach(o=>{var i=o.v,a=r===i?o.w:i;!e.hasNode(a)&&!Hr(t,o)&&(e.setNode(a,{}),e.setEdge(r,a,{}),n(a))})}return e.nodes().forEach(n),e.nodeCount()}function tx(e,t){return t.edges().reduce((r,o)=>{let i=Number.POSITIVE_INFINITY;return e.hasNode(o.v)!==e.hasNode(o.w)&&(i=Hr(t,o)),i<r[0]?[i,o]:r},[Number.POSITIVE_INFINITY,null])[1]}function nx(e,t,n){e.nodes().forEach(r=>t.node(r).rank+=n)}});var Ud=Q((OE,Kd)=>{"use strict";var rx=Oi(),qd=Dn().slack,ox=Dn().longestPath,ix=Re().alg.preorder,ax=Re().alg.postorder,sx=ge().simplify;Kd.exports=Lt;Lt.initLowLimValues=Ai;Lt.initCutValues=Pi;Lt.calcCutValue=Wd;Lt.leaveEdge=Gd;Lt.enterEdge=Xd;Lt.exchangeEdges=Zd;function Lt(e){e=sx(e),ox(e);var t=rx(e);Ai(t),Pi(t,e);for(var n,r;n=Gd(t);)r=Xd(t,e,n),Zd(t,e,n,r)}function Pi(e,t){var n=ax(e,e.nodes());n=n.slice(0,n.length-1),n.forEach(r=>lx(e,t,r))}function lx(e,t,n){var r=e.node(n),o=r.parent;e.edge(n,o).cutvalue=Wd(e,t,n)}function Wd(e,t,n){var r=e.node(n),o=r.parent,i=!0,a=t.edge(n,o),s=0;return a||(i=!1,a=t.edge(o,n)),s=a.weight,t.nodeEdges(n).forEach(l=>{var c=l.v===n,d=c?l.w:l.v;if(d!==o){var f=c===i,u=t.edge(l).weight;if(s+=f?u:-u,dx(e,n,d)){var h=e.edge(n,d).cutvalue;s+=f?-h:h}}}),s}function Ai(e,t){arguments.length<2&&(t=e.nodes()[0]),Yd(e,{},1,t)}function Yd(e,t,n,r,o){var i=n,a=e.node(r);return t[r]=!0,e.neighbors(r).forEach(s=>{Object.hasOwn(t,s)||(n=Yd(e,t,n,s,r))}),a.low=i,a.lim=n++,o?a.parent=o:delete a.parent,n}function Gd(e){return e.edges().find(t=>e.edge(t).cutvalue<0)}function Xd(e,t,n){var r=n.v,o=n.w;t.hasEdge(r,o)||(r=n.w,o=n.v);var i=e.node(r),a=e.node(o),s=i,l=!1;i.lim>a.lim&&(s=a,l=!0);var c=t.edges().filter(d=>l===jd(e,e.node(d.v),s)&&l!==jd(e,e.node(d.w),s));return c.reduce((d,f)=>qd(t,f)<qd(t,d)?f:d)}function Zd(e,t,n,r){var o=n.v,i=n.w;e.removeEdge(o,i),e.setEdge(r.v,r.w,{}),Ai(e),Pi(e,t),cx(e,t)}function cx(e,t){var n=e.nodes().find(o=>!t.node(o).parent),r=ix(e,n);r=r.slice(1),r.forEach(o=>{var i=e.node(o).parent,a=t.edge(o,i),s=!1;a||(a=t.edge(i,o),s=!0),t.node(o).rank=t.node(i).rank+(s?a.minlen:-a.minlen)})}function dx(e,t,n){return e.hasEdge(t,n)}function jd(e,t,n){return n.low<=t.lim&&t.lim<=n.lim}});var tu=Q((PE,eu)=>{"use strict";var ux=Dn(),Jd=ux.longestPath,fx=Oi(),hx=Ud();eu.exports=px;function px(e){var t=e.graph().ranker;if(t instanceof Function)return t(e);switch(e.graph().ranker){case"network-simplex":Qd(e);break;case"tight-tree":mx(e);break;case"longest-path":gx(e);break;case"none":break;default:Qd(e)}}var gx=Jd;function mx(e){Jd(e),fx(e)}function Qd(e){hx(e)}});var ru=Q((AE,nu)=>{nu.exports=yx;function yx(e){let t=vx(e);e.graph().dummyChains.forEach(n=>{let r=e.node(n),o=r.edgeObj,i=bx(e,t,o.v,o.w),a=i.path,s=i.lca,l=0,c=a[l],d=!0;for(;n!==o.w;){if(r=e.node(n),d){for(;(c=a[l])!==s&&e.node(c).maxRank<r.rank;)l++;c===s&&(d=!1)}if(!d){for(;l<a.length-1&&e.node(c=a[l+1]).minRank<=r.rank;)l++;c=a[l]}e.setParent(n,c),n=e.successors(n)[0]}})}function bx(e,t,n,r){let o=[],i=[],a=Math.min(t[n].low,t[r].low),s=Math.max(t[n].lim,t[r].lim),l,c;l=n;do l=e.parent(l),o.push(l);while(l&&(t[l].low>a||s>t[l].lim));for(c=l,l=r;(l=e.parent(l))!==c;)i.push(l);return{path:o.concat(i.reverse()),lca:c}}function vx(e){let t={},n=0;function r(o){let i=n;e.children(o).forEach(r),t[o]={low:i,lim:n++}}return e.children().forEach(r),t}});var au=Q((RE,iu)=>{var $r=ge();iu.exports={run:wx,cleanup:_x};function wx(e){let t=$r.addDummyNode(e,"root",{},"_root"),n=xx(e),r=Object.values(n),o=$r.applyWithChunking(Math.max,r)-1,i=2*o+1;e.graph().nestingRoot=t,e.edges().forEach(s=>e.edge(s).minlen*=i);let a=kx(e)+1;e.children().forEach(s=>ou(e,t,i,a,o,n,s)),e.graph().nodeRankFactor=i}function ou(e,t,n,r,o,i,a){let s=e.children(a);if(!s.length){a!==t&&e.setEdge(t,a,{weight:0,minlen:n});return}let l=$r.addBorderNode(e,"_bt"),c=$r.addBorderNode(e,"_bb"),d=e.node(a);e.setParent(l,a),d.borderTop=l,e.setParent(c,a),d.borderBottom=c,s.forEach(f=>{ou(e,t,n,r,o,i,f);let u=e.node(f),h=u.borderTop?u.borderTop:f,g=u.borderBottom?u.borderBottom:f,b=u.borderTop?r:2*r,v=h!==g?1:o-i[a]+1;e.setEdge(l,h,{weight:b,minlen:v,nestingEdge:!0}),e.setEdge(g,c,{weight:b,minlen:v,nestingEdge:!0})}),e.parent(a)||e.setEdge(t,l,{weight:0,minlen:o+i[a]})}function xx(e){var t={};function n(r,o){var i=e.children(r);i&&i.length&&i.forEach(a=>n(a,o+1)),t[r]=o}return e.children().forEach(r=>n(r,1)),t}function kx(e){return e.edges().reduce((t,n)=>t+e.edge(n).weight,0)}function _x(e){var t=e.graph();e.removeNode(t.nestingRoot),delete t.nestingRoot,e.edges().forEach(n=>{var r=e.edge(n);r.nestingEdge&&e.removeEdge(n)})}});var cu=Q((zE,lu)=>{var Ex=ge();lu.exports=Nx;function Nx(e){function t(n){let r=e.children(n),o=e.node(n);if(r.length&&r.forEach(t),Object.hasOwn(o,"minRank")){o.borderLeft=[],o.borderRight=[];for(let i=o.minRank,a=o.maxRank+1;i<a;++i)su(e,"borderLeft","_bl",n,o,i),su(e,"borderRight","_br",n,o,i)}}e.children().forEach(t)}function su(e,t,n,r,o,i){let a={width:0,height:0,rank:i,borderType:t},s=o[t][i-1],l=Ex.addDummyNode(e,"border",a,n);o[t][i]=l,e.setParent(l,r),s&&e.setEdge(s,l,{weight:1})}});var hu=Q((DE,fu)=>{"use strict";fu.exports={adjust:Sx,undo:Cx};function Sx(e){let t=e.graph().rankdir.toLowerCase();(t==="lr"||t==="rl")&&uu(e)}function Cx(e){let t=e.graph().rankdir.toLowerCase();(t==="bt"||t==="rl")&&Mx(e),(t==="lr"||t==="rl")&&(Ix(e),uu(e))}function uu(e){e.nodes().forEach(t=>du(e.node(t))),e.edges().forEach(t=>du(e.edge(t)))}function du(e){let t=e.width;e.width=e.height,e.height=t}function Mx(e){e.nodes().forEach(t=>Ri(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Ri),Object.hasOwn(n,"y")&&Ri(n)})}function Ri(e){e.y=-e.y}function Ix(e){e.nodes().forEach(t=>zi(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(zi),Object.hasOwn(n,"x")&&zi(n)})}function zi(e){let t=e.x;e.x=e.y,e.y=t}});var mu=Q((TE,gu)=>{"use strict";var pu=ge();gu.exports=Ox;function Ox(e){let t={},n=e.nodes().filter(l=>!e.children(l).length),r=n.map(l=>e.node(l).rank),o=pu.applyWithChunking(Math.max,r),i=pu.range(o+1).map(()=>[]);function a(l){if(t[l])return;t[l]=!0;let c=e.node(l);i[c.rank].push(l),e.successors(l).forEach(a)}return n.sort((l,c)=>e.node(l).rank-e.node(c).rank).forEach(a),i}});var bu=Q((LE,yu)=>{"use strict";var Px=ge().zipObject;yu.exports=Ax;function Ax(e,t){let n=0;for(let r=1;r<t.length;++r)n+=Rx(e,t[r-1],t[r]);return n}function Rx(e,t,n){let r=Px(n,n.map((c,d)=>d)),o=t.flatMap(c=>e.outEdges(c).map(d=>({pos:r[d.w],weight:e.edge(d).weight})).sort((d,f)=>d.pos-f.pos)),i=1;for(;i<n.length;)i<<=1;let a=2*i-1;i-=1;let s=new Array(a).fill(0),l=0;return o.forEach(c=>{let d=c.pos+i;s[d]+=c.weight;let f=0;for(;d>0;)d%2&&(f+=s[d+1]),d=d-1>>1,s[d]+=c.weight;l+=c.weight*f}),l}});var wu=Q((HE,vu)=>{vu.exports=zx;function zx(e,t=[]){return t.map(n=>{let r=e.inEdges(n);if(r.length){let o=r.reduce((i,a)=>{let s=e.edge(a),l=e.node(a.v);return{sum:i.sum+s.weight*l.order,weight:i.weight+s.weight}},{sum:0,weight:0});return{v:n,barycenter:o.sum/o.weight,weight:o.weight}}else return{v:n}})}});var ku=Q(($E,xu)=>{"use strict";var Dx=ge();xu.exports=Tx;function Tx(e,t){let n={};e.forEach((o,i)=>{let a=n[o.v]={indegree:0,in:[],out:[],vs:[o.v],i};o.barycenter!==void 0&&(a.barycenter=o.barycenter,a.weight=o.weight)}),t.edges().forEach(o=>{let i=n[o.v],a=n[o.w];i!==void 0&&a!==void 0&&(a.indegree++,i.out.push(n[o.w]))});let r=Object.values(n).filter(o=>!o.indegree);return Lx(r)}function Lx(e){let t=[];function n(o){return i=>{i.merged||(i.barycenter===void 0||o.barycenter===void 0||i.barycenter>=o.barycenter)&&Hx(o,i)}}function r(o){return i=>{i.in.push(o),--i.indegree===0&&e.push(i)}}for(;e.length;){let o=e.pop();t.push(o),o.in.reverse().forEach(n(o)),o.out.forEach(r(o))}return t.filter(o=>!o.merged).map(o=>Dx.pick(o,["vs","i","barycenter","weight"]))}function Hx(e,t){let n=0,r=0;e.weight&&(n+=e.barycenter*e.weight,r+=e.weight),t.weight&&(n+=t.barycenter*t.weight,r+=t.weight),e.vs=t.vs.concat(e.vs),e.barycenter=n/r,e.weight=r,e.i=Math.min(t.i,e.i),t.merged=!0}});var Nu=Q((VE,Eu)=>{var $x=ge();Eu.exports=Vx;function Vx(e,t){let n=$x.partition(e,d=>Object.hasOwn(d,"barycenter")),r=n.lhs,o=n.rhs.sort((d,f)=>f.i-d.i),i=[],a=0,s=0,l=0;r.sort(Bx(!!t)),l=_u(i,o,l),r.forEach(d=>{l+=d.vs.length,i.push(d.vs),a+=d.barycenter*d.weight,s+=d.weight,l=_u(i,o,l)});let c={vs:i.flat(!0)};return s&&(c.barycenter=a/s,c.weight=s),c}function _u(e,t,n){let r;for(;t.length&&(r=t[t.length-1]).i<=n;)t.pop(),e.push(r.vs),n++;return n}function Bx(e){return(t,n)=>t.barycenter<n.barycenter?-1:t.barycenter>n.barycenter?1:e?n.i-t.i:t.i-n.i}});var Mu=Q((BE,Cu)=>{var Fx=wu(),qx=ku(),jx=Nu();Cu.exports=Su;function Su(e,t,n,r){let o=e.children(t),i=e.node(t),a=i?i.borderLeft:void 0,s=i?i.borderRight:void 0,l={};a&&(o=o.filter(u=>u!==a&&u!==s));let c=Fx(e,o);c.forEach(u=>{if(e.children(u.v).length){let h=Su(e,u.v,n,r);l[u.v]=h,Object.hasOwn(h,"barycenter")&&Yx(u,h)}});let d=qx(c,n);Wx(d,l);let f=jx(d,r);if(a&&(f.vs=[a,f.vs,s].flat(!0),e.predecessors(a).length)){let u=e.node(e.predecessors(a)[0]),h=e.node(e.predecessors(s)[0]);Object.hasOwn(f,"barycenter")||(f.barycenter=0,f.weight=0),f.barycenter=(f.barycenter*f.weight+u.order+h.order)/(f.weight+2),f.weight+=2}return f}function Wx(e,t){e.forEach(n=>{n.vs=n.vs.flatMap(r=>t[r]?t[r].vs:r)})}function Yx(e,t){e.barycenter!==void 0?(e.barycenter=(e.barycenter*e.weight+t.barycenter*t.weight)/(e.weight+t.weight),e.weight+=t.weight):(e.barycenter=t.barycenter,e.weight=t.weight)}});var Ou=Q((FE,Iu)=>{var Gx=Re().Graph,Xx=ge();Iu.exports=Zx;function Zx(e,t,n,r){r||(r=e.nodes());let o=Kx(e),i=new Gx({compound:!0}).setGraph({root:o}).setDefaultNodeLabel(a=>e.node(a));return r.forEach(a=>{let s=e.node(a),l=e.parent(a);(s.rank===t||s.minRank<=t&&t<=s.maxRank)&&(i.setNode(a),i.setParent(a,l||o),e[n](a).forEach(c=>{let d=c.v===a?c.w:c.v,f=i.edge(d,a),u=f!==void 0?f.weight:0;i.setEdge(d,a,{weight:e.edge(c).weight+u})}),Object.hasOwn(s,"minRank")&&i.setNode(a,{borderLeft:s.borderLeft[t],borderRight:s.borderRight[t]}))}),i}function Kx(e){for(var t;e.hasNode(t=Xx.uniqueId("_root")););return t}});var Au=Q((qE,Pu)=>{Pu.exports=Ux;function Ux(e,t,n){let r={},o;n.forEach(i=>{let a=e.parent(i),s,l;for(;a;){if(s=e.parent(a),s?(l=r[s],r[s]=a):(l=o,o=a),l&&l!==a){t.setEdge(l,a);return}a=s}})}});var Lu=Q((jE,Tu)=>{"use strict";var Qx=mu(),Jx=bu(),e1=Mu(),t1=Ou(),n1=Au(),r1=Re().Graph,Vr=ge();Tu.exports=Du;function Du(e,t){if(t&&typeof t.customOrder=="function"){t.customOrder(e,Du);return}let n=Vr.maxRank(e),r=Ru(e,Vr.range(1,n+1),"inEdges"),o=Ru(e,Vr.range(n-1,-1,-1),"outEdges"),i=Qx(e);if(zu(e,i),t&&t.disableOptimalOrderHeuristic)return;let a=Number.POSITIVE_INFINITY,s;for(let l=0,c=0;c<4;++l,++c){o1(l%2?r:o,l%4>=2),i=Vr.buildLayerMatrix(e);let d=Jx(e,i);d<a&&(c=0,s=Object.assign({},i),a=d)}zu(e,s)}function Ru(e,t,n){let r=new Map,o=(i,a)=>{r.has(i)||r.set(i,[]),r.get(i).push(a)};for(let i of e.nodes()){let a=e.node(i);if(typeof a.rank=="number"&&o(a.rank,i),typeof a.minRank=="number"&&typeof a.maxRank=="number")for(let s=a.minRank;s<=a.maxRank;s++)s!==a.rank&&o(s,i)}return t.map(function(i){return t1(e,i,n,r.get(i)||[])})}function o1(e,t){let n=new r1;e.forEach(function(r){let o=r.graph().root,i=e1(r,o,n,t);i.vs.forEach((a,s)=>r.node(a).order=s),n1(r,n,i.vs)})}function zu(e,t){Object.values(t).forEach(n=>n.forEach((r,o)=>e.node(r).order=o))}});var Gu=Q((WE,Yu)=>{"use strict";var i1=Re().Graph,lt=ge();Yu.exports={positionX:l1,findType1Conflicts:Hu,findType2Conflicts:$u,addConflict:Di,hasConflict:Vu,verticalAlignment:Bu,horizontalCompaction:Fu,alignCoordinates:ju,findSmallestWidthAlignment:qu,balance:Wu};function Hu(e,t){let n={};function r(o,i){let a=0,s=0,l=o.length,c=i[i.length-1];return i.forEach((d,f)=>{let u=a1(e,d),h=u?e.node(u).order:l;(u||d===c)&&(i.slice(s,f+1).forEach(g=>{e.predecessors(g).forEach(b=>{let v=e.node(b),y=v.order;(y<a||h<y)&&!(v.dummy&&e.node(g).dummy)&&Di(n,b,g)})}),s=f+1,a=h)}),i}return t.length&&t.reduce(r),n}function $u(e,t){let n={};function r(i,a,s,l,c){let d;lt.range(a,s).forEach(f=>{d=i[f],e.node(d).dummy&&e.predecessors(d).forEach(u=>{let h=e.node(u);h.dummy&&(h.order<l||h.order>c)&&Di(n,u,d)})})}function o(i,a){let s=-1,l,c=0;return a.forEach((d,f)=>{if(e.node(d).dummy==="border"){let u=e.predecessors(d);u.length&&(l=e.node(u[0]).order,r(a,c,f,s,l),c=f,s=l)}r(a,c,a.length,l,i.length)}),a}return t.length&&t.reduce(o),n}function a1(e,t){if(e.node(t).dummy)return e.predecessors(t).find(n=>e.node(n).dummy)}function Di(e,t,n){if(t>n){let o=t;t=n,n=o}let r=e[t];r||(e[t]=r={}),r[n]=!0}function Vu(e,t,n){if(t>n){let r=t;t=n,n=r}return!!e[t]&&Object.hasOwn(e[t],n)}function Bu(e,t,n,r){let o={},i={},a={};return t.forEach(s=>{s.forEach((l,c)=>{o[l]=l,i[l]=l,a[l]=c})}),t.forEach(s=>{let l=-1;s.forEach(c=>{let d=r(c);if(d.length){d=d.sort((u,h)=>a[u]-a[h]);let f=(d.length-1)/2;for(let u=Math.floor(f),h=Math.ceil(f);u<=h;++u){let g=d[u];i[c]===c&&l<a[g]&&!Vu(n,c,g)&&(i[g]=c,i[c]=o[c]=o[g],l=a[g])}}})}),{root:o,align:i}}function Fu(e,t,n,r,o){let i={},a=s1(e,t,n,o),s=o?"borderLeft":"borderRight";function l(f,u){let h=a.nodes(),g=h.pop(),b={};for(;g;)b[g]?f(g):(b[g]=!0,h.push(g),h=h.concat(u(g))),g=h.pop()}function c(f){i[f]=a.inEdges(f).reduce((u,h)=>Math.max(u,i[h.v]+a.edge(h)),0)}function d(f){let u=a.outEdges(f).reduce((g,b)=>Math.min(g,i[b.w]-a.edge(b)),Number.POSITIVE_INFINITY),h=e.node(f);u!==Number.POSITIVE_INFINITY&&h.borderType!==s&&(i[f]=Math.max(i[f],u))}return l(c,a.predecessors.bind(a)),l(d,a.successors.bind(a)),Object.keys(r).forEach(f=>i[f]=i[n[f]]),i}function s1(e,t,n,r){let o=new i1,i=e.graph(),a=c1(i.nodesep,i.edgesep,r);return t.forEach(s=>{let l;s.forEach(c=>{let d=n[c];if(o.setNode(d),l){var f=n[l],u=o.edge(f,d);o.setEdge(f,d,Math.max(a(e,c,l),u||0))}l=c})}),o}function qu(e,t){return Object.values(t).reduce((n,r)=>{let o=Number.NEGATIVE_INFINITY,i=Number.POSITIVE_INFINITY;Object.entries(r).forEach(([s,l])=>{let c=d1(e,s)/2;o=Math.max(l+c,o),i=Math.min(l-c,i)});let a=o-i;return a<n[0]&&(n=[a,r]),n},[Number.POSITIVE_INFINITY,null])[1]}function ju(e,t){let n=Object.values(t),r=lt.applyWithChunking(Math.min,n),o=lt.applyWithChunking(Math.max,n);["u","d"].forEach(i=>{["l","r"].forEach(a=>{let s=i+a,l=e[s];if(l===t)return;let c=Object.values(l),d=r-lt.applyWithChunking(Math.min,c);a!=="l"&&(d=o-lt.applyWithChunking(Math.max,c)),d&&(e[s]=lt.mapValues(l,f=>f+d))})})}function Wu(e,t){return lt.mapValues(e.ul,(n,r)=>{if(t)return e[t.toLowerCase()][r];{let o=Object.values(e).map(i=>i[r]).sort((i,a)=>i-a);return(o[1]+o[2])/2}})}function l1(e){let t=lt.buildLayerMatrix(e),n=Object.assign(Hu(e,t),$u(e,t)),r={},o;["u","d"].forEach(a=>{o=a==="u"?t:Object.values(t).reverse(),["l","r"].forEach(s=>{s==="r"&&(o=o.map(f=>Object.values(f).reverse()));let l=(a==="u"?e.predecessors:e.successors).bind(e),c=Bu(e,o,n,l),d=Fu(e,o,c.root,c.align,s==="r");s==="r"&&(d=lt.mapValues(d,f=>-f)),r[a+s]=d})});let i=qu(e,r);return ju(r,i),Wu(r,e.graph().align)}function c1(e,t,n){return(r,o,i)=>{let a=r.node(o),s=r.node(i),l=0,c;if(l+=a.width/2,Object.hasOwn(a,"labelpos"))switch(a.labelpos.toLowerCase()){case"l":c=-a.width/2;break;case"r":c=a.width/2;break}if(c&&(l+=n?c:-c),c=0,l+=(a.dummy?t:e)/2,l+=(s.dummy?t:e)/2,l+=s.width/2,Object.hasOwn(s,"labelpos"))switch(s.labelpos.toLowerCase()){case"l":c=s.width/2;break;case"r":c=-s.width/2;break}return c&&(l+=n?c:-c),c=0,l}}function d1(e,t){return e.node(t).width}});var Ku=Q((YE,Zu)=>{"use strict";var Xu=ge(),u1=Gu().positionX;Zu.exports=f1;function f1(e){e=Xu.asNonCompoundGraph(e),h1(e),Object.entries(u1(e)).forEach(([t,n])=>e.node(t).x=n)}function h1(e){let t=Xu.buildLayerMatrix(e),n=e.graph().ranksep,r=0;t.forEach(o=>{let i=o.reduce((a,s)=>{let l=e.node(s).height;return a>l?a:l},0);o.forEach(a=>e.node(a).y=r+i/2),r+=i+n})}});var rf=Q((GE,nf)=>{"use strict";var Uu=Hd(),Qu=Vd(),p1=tu(),g1=ge().normalizeRanks,m1=ru(),y1=ge().removeEmptyRanks,Ju=au(),b1=cu(),ef=hu(),v1=Lu(),w1=Ku(),ze=ge(),x1=Re().Graph;nf.exports=k1;function k1(e,t){let n=t&&t.debugTiming?ze.time:ze.notime;n("layout",()=>{let r=n("  buildLayoutGraph",()=>A1(e));n("  runLayout",()=>_1(r,n,t)),n("  updateInputGraph",()=>E1(e,r))})}function _1(e,t,n){t("    makeSpaceForEdgeLabels",()=>R1(e)),t("    removeSelfEdges",()=>F1(e)),t("    acyclic",()=>Uu.run(e)),t("    nestingGraph.run",()=>Ju.run(e)),t("    rank",()=>p1(ze.asNonCompoundGraph(e))),t("    injectEdgeLabelProxies",()=>z1(e)),t("    removeEmptyRanks",()=>y1(e)),t("    nestingGraph.cleanup",()=>Ju.cleanup(e)),t("    normalizeRanks",()=>g1(e)),t("    assignRankMinMax",()=>D1(e)),t("    removeEdgeLabelProxies",()=>T1(e)),t("    normalize.run",()=>Qu.run(e)),t("    parentDummyChains",()=>m1(e)),t("    addBorderSegments",()=>b1(e)),t("    order",()=>v1(e,n)),t("    insertSelfEdges",()=>q1(e)),t("    adjustCoordinateSystem",()=>ef.adjust(e)),t("    position",()=>w1(e)),t("    positionSelfEdges",()=>j1(e)),t("    removeBorderNodes",()=>B1(e)),t("    normalize.undo",()=>Qu.undo(e)),t("    fixupEdgeLabelCoords",()=>$1(e)),t("    undoCoordinateSystem",()=>ef.undo(e)),t("    translateGraph",()=>L1(e)),t("    assignNodeIntersects",()=>H1(e)),t("    reversePoints",()=>V1(e)),t("    acyclic.undo",()=>Uu.undo(e))}function E1(e,t){e.nodes().forEach(n=>{let r=e.node(n),o=t.node(n);r&&(r.x=o.x,r.y=o.y,r.rank=o.rank,t.children(n).length&&(r.width=o.width,r.height=o.height))}),e.edges().forEach(n=>{let r=e.edge(n),o=t.edge(n);r.points=o.points,Object.hasOwn(o,"x")&&(r.x=o.x,r.y=o.y)}),e.graph().width=t.graph().width,e.graph().height=t.graph().height}var N1=["nodesep","edgesep","ranksep","marginx","marginy"],S1={ranksep:50,edgesep:20,nodesep:50,rankdir:"tb"},C1=["acyclicer","ranker","rankdir","align"],M1=["width","height","rank"],tf={width:0,height:0},I1=["minlen","weight","width","height","labeloffset"],O1={minlen:1,weight:1,width:0,height:0,labeloffset:10,labelpos:"r"},P1=["labelpos"];function A1(e){let t=new x1({multigraph:!0,compound:!0}),n=Li(e.graph());return t.setGraph(Object.assign({},S1,Ti(n,N1),ze.pick(n,C1))),e.nodes().forEach(r=>{let o=Li(e.node(r)),i=Ti(o,M1);Object.keys(tf).forEach(a=>{i[a]===void 0&&(i[a]=tf[a])}),t.setNode(r,i),t.setParent(r,e.parent(r))}),e.edges().forEach(r=>{let o=Li(e.edge(r));t.setEdge(r,Object.assign({},O1,Ti(o,I1),ze.pick(o,P1)))}),t}function R1(e){let t=e.graph();t.ranksep/=2,e.edges().forEach(n=>{let r=e.edge(n);r.minlen*=2,r.labelpos.toLowerCase()!=="c"&&(t.rankdir==="TB"||t.rankdir==="BT"?r.width+=r.labeloffset:r.height+=r.labeloffset)})}function z1(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.width&&n.height){let r=e.node(t.v),i={rank:(e.node(t.w).rank-r.rank)/2+r.rank,e:t};ze.addDummyNode(e,"edge-proxy",i,"_ep")}})}function D1(e){let t=0;e.nodes().forEach(n=>{let r=e.node(n);r.borderTop&&(r.minRank=e.node(r.borderTop).rank,r.maxRank=e.node(r.borderBottom).rank,t=Math.max(t,r.maxRank))}),e.graph().maxRank=t}function T1(e){e.nodes().forEach(t=>{let n=e.node(t);n.dummy==="edge-proxy"&&(e.edge(n.e).labelRank=n.rank,e.removeNode(t))})}function L1(e){let t=Number.POSITIVE_INFINITY,n=0,r=Number.POSITIVE_INFINITY,o=0,i=e.graph(),a=i.marginx||0,s=i.marginy||0;function l(c){let d=c.x,f=c.y,u=c.width,h=c.height;t=Math.min(t,d-u/2),n=Math.max(n,d+u/2),r=Math.min(r,f-h/2),o=Math.max(o,f+h/2)}e.nodes().forEach(c=>l(e.node(c))),e.edges().forEach(c=>{let d=e.edge(c);Object.hasOwn(d,"x")&&l(d)}),t-=a,r-=s,e.nodes().forEach(c=>{let d=e.node(c);d.x-=t,d.y-=r}),e.edges().forEach(c=>{let d=e.edge(c);d.points.forEach(f=>{f.x-=t,f.y-=r}),Object.hasOwn(d,"x")&&(d.x-=t),Object.hasOwn(d,"y")&&(d.y-=r)}),i.width=n-t+a,i.height=o-r+s}function H1(e){e.edges().forEach(t=>{let n=e.edge(t),r=e.node(t.v),o=e.node(t.w),i,a;n.points?(i=n.points[0],a=n.points[n.points.length-1]):(n.points=[],i=o,a=r),n.points.unshift(ze.intersectRect(r,i)),n.points.push(ze.intersectRect(o,a))})}function $1(e){e.edges().forEach(t=>{let n=e.edge(t);if(Object.hasOwn(n,"x"))switch((n.labelpos==="l"||n.labelpos==="r")&&(n.width-=n.labeloffset),n.labelpos){case"l":n.x-=n.width/2+n.labeloffset;break;case"r":n.x+=n.width/2+n.labeloffset;break}})}function V1(e){e.edges().forEach(t=>{let n=e.edge(t);n.reversed&&n.points.reverse()})}function B1(e){e.nodes().forEach(t=>{if(e.children(t).length){let n=e.node(t),r=e.node(n.borderTop),o=e.node(n.borderBottom),i=e.node(n.borderLeft[n.borderLeft.length-1]),a=e.node(n.borderRight[n.borderRight.length-1]);n.width=Math.abs(a.x-i.x),n.height=Math.abs(o.y-r.y),n.x=i.x+n.width/2,n.y=r.y+n.height/2}}),e.nodes().forEach(t=>{e.node(t).dummy==="border"&&e.removeNode(t)})}function F1(e){e.edges().forEach(t=>{if(t.v===t.w){var n=e.node(t.v);n.selfEdges||(n.selfEdges=[]),n.selfEdges.push({e:t,label:e.edge(t)}),e.removeEdge(t)}})}function q1(e){var t=ze.buildLayerMatrix(e);t.forEach(n=>{var r=0;n.forEach((o,i)=>{var a=e.node(o);a.order=i+r,(a.selfEdges||[]).forEach(s=>{ze.addDummyNode(e,"selfedge",{width:s.label.width,height:s.label.height,rank:a.rank,order:i+ ++r,e:s.e,label:s.label},"_se")}),delete a.selfEdges})})}function j1(e){e.nodes().forEach(t=>{var n=e.node(t);if(n.dummy==="selfedge"){var r=e.node(n.e.v),o=r.x+r.width/2,i=r.y,a=n.x-o,s=r.height/2;e.setEdge(n.e,n.label),e.removeNode(t),n.label.points=[{x:o+2*a/3,y:i-s},{x:o+5*a/6,y:i-s},{x:o+a,y:i},{x:o+5*a/6,y:i+s},{x:o+2*a/3,y:i+s}],n.label.x=n.x,n.label.y=n.y}})}function Ti(e,t){return ze.mapValues(ze.pick(e,t),Number)}function Li(e){var t={};return e&&Object.entries(e).forEach(([n,r])=>{typeof n=="string"&&(n=n.toLowerCase()),t[n]=r}),t}});var af=Q((XE,of)=>{var W1=ge(),Y1=Re().Graph;of.exports={debugOrdering:G1};function G1(e){let t=W1.buildLayerMatrix(e),n=new Y1({compound:!0,multigraph:!0}).setGraph({});return e.nodes().forEach(r=>{n.setNode(r,{label:r}),n.setParent(r,"layer"+e.node(r).rank)}),e.edges().forEach(r=>n.setEdge(r.v,r.w,{},r.name)),t.forEach((r,o)=>{let i="layer"+o;n.setNode(i,{rank:"same"}),r.reduce((a,s)=>(n.setEdge(a,s,{style:"invis"}),s))}),n}});var lf=Q((ZE,sf)=>{sf.exports="1.1.8"});var df=Q((KE,cf)=>{cf.exports={graphlib:Re(),layout:rf(),debug:af(),util:{time:ge().time,notime:ge().notime},version:lf()}});var wk={};Mh(wk,{__internals:()=>vk,apply:()=>bk,inject:()=>mk});module.exports=Ih(wk);var ue=Ie(require("react"),1);var ua=`/* this gets exported as style.css and can be used for the default theming */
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
`;var fa=`/* Ariadne \u2014\u2014 \u5168\u90E8\u6837\u5F0F\u3002\u7C7B\u540D\u7EDF\u4E00 ari- \u524D\u7F00\uFF0C\u989C\u8272\u53EA\u7528\u5BBF\u4E3B\u4E3B\u9898 token\u3002 */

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
  opacity: 0.24;
}

/* \u56DB\u5411\u8FDE\u63A5\u70B9\u53EA\u7528\u6765\u5B9A\u51FA\u7EBF\u4F4D\u7F6E\uFF0C\u4E0D\u663E\u793A\u4E5F\u4E0D\u80FD\u62D6\u51FA\u8FDE\u7EBF */
.ari-handle {
  opacity: 0;
  pointer-events: none;
  width: 1px;
  height: 1px;
  min-width: 0;
  min-height: 0;
  border: 0;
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

`;var Ah={snapshot:null,activeView:"overview",graphs:{},node:null,nodeLoading:!1,busy:!1,error:null,toast:null,connected:!1,focusNonce:0,aiText:{}};async function _e(e,t={}){let n=null;for(let r=0;r<2;r++)try{let o=await fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:e,...t})}),i=null;try{i=await o.json()}catch{i=null}if(i&&i.ok)return i.data;let a=i?.error||`HTTP ${o.status}`,s=new Error(`${e}: ${a}`);if(o.status===405||o.status===404||o.status>=500){n=s,await new Promise(l=>setTimeout(l,350));continue}throw s}catch(o){if(n=new Error(`${e}: ${String(o?.message??o)}`),r===0){await new Promise(i=>setTimeout(i,350));continue}throw o}throw n instanceof Error?n:new Error(String(n??"rpc failed"))}var cn=class{state=Ah;listeners=new Set;source=null;booted=!1;toastTimer=0;getSnapshot=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});update(t){this.state={...this.state,...t};for(let n of[...this.listeners])try{n()}catch{}}toast(t){this.update({toast:t}),this.toastTimer&&clearTimeout(this.toastTimer),t&&(this.toastTimer=setTimeout(()=>this.update({toast:null}),2600))}async boot(){if(!this.booted){this.booted=!0;try{let t=await _e("hello");this.applySnapshot(t),this.connect();let n=t.active?.root||t.suggestedRoot||t.settings?.lastProject;!t.active&&n?await this.activate(n):t.active&&this.loadView(this.viewFor(t)).catch(()=>{})}catch(t){this.booted=!1,this.update({error:String(t?.message??t)})}}}connect(){if(!this.source)try{let t=new EventSource("/ariadne/events");this.source=t,t.addEventListener("open",()=>this.update({connected:!0})),t.addEventListener("error",()=>this.update({connected:!1})),t.addEventListener("hello",n=>{try{this.applySnapshot(JSON.parse(n.data)),this.update({connected:!0})}catch{}}),t.addEventListener("state",n=>{try{this.applySnapshot(JSON.parse(n.data))}catch{}}),t.addEventListener("progress",n=>{try{let r=JSON.parse(n.data);if(this.state.snapshot){let o={...this.state.snapshot,status:r.status};if(this.signatureOf(o)===this.signatureOf(this.state.snapshot))return;this.update({snapshot:o})}}catch{}}),t.addEventListener("focus",n=>{try{let r=JSON.parse(n.data);this.onFocus(r)}catch{}})}catch{}}dispose(){try{this.source?.close()}catch{}this.source=null,this.listeners.clear()}viewFor(t){let n=this.state.activeView;return n&&t.views?.includes(n)?n:t.settings?.defaultView||"overview"}signatureOf(t){return t?JSON.stringify([t.revision,t.active?.root??null,t.overlay?.updatedAt??null,t.status?.phase??null,t.status?.done??null,t.status?.total??null,t.status?.message??null,t.settings?JSON.stringify(t.settings):null]):""}applySnapshot(t){if(this.signatureOf(this.state.snapshot)===this.signatureOf(t))return;let n=this.state.activeView&&t.views?.includes(this.state.activeView)?this.state.activeView:this.viewFor(t),r=this.state.snapshot?.active?.root===t.active?.root;this.update({snapshot:t,activeView:n,graphs:r?this.state.graphs:{}}),t.active&&!this.state.graphs[n]&&this.loadView(n).catch(()=>{})}onFocus(t){t.nonce!==this.state.focusNonce&&(this.update({focusNonce:t.nonce}),t.view&&this.setView(t.view),t.nodeId&&this.findNode(t.nodeId)&&this.selectNode(t.nodeId),t.open&&(this.pendingOpen=!0))}pendingOpen=!1;viewRequests=new Map;findNode(t){for(let n of Object.values(this.state.graphs)){let r=n.nodes.find(o=>o.id===t);if(r)return r}return null}async reload(){this.booted=!1;try{this.source?.close()}catch{}this.source=null,this.update({error:null}),await this.boot();let t=this.state.activeView;this.update({graphs:{}}),await this.loadView(t)}clearError(){this.update({error:null})}async activate(t){try{let n=await _e("activate",{root:t});this.applySnapshot(n),n.active&&await this.loadView(this.viewFor(n))}catch(n){this.update({error:String(n?.message??n)})}}async loadView(t){let n=this.state.snapshot;if(!n?.active)return;let r=this.state.graphs[t];if(r&&r.revision===n.revision)return;let o=`${t}@${n.revision}`,i=this.viewRequests.get(o);if(i)return i;this.update({busy:!0});let a=(async()=>{try{let s=await _e("view",{view:t});this.update({graphs:{...this.state.graphs,[t]:s},busy:!1})}catch(s){this.update({busy:!1,error:String(s?.message??s)})}finally{this.viewRequests.delete(o)}})();return this.viewRequests.set(o,a),a}setView(t){this.state.activeView===t&&this.state.graphs[t]||(this.update({activeView:t}),this.loadView(t).catch(()=>{}))}async scan(){this.update({busy:!0,error:null});try{await _e("scan",{force:!0}),this.toast("\u5DF2\u5F00\u59CB\u5206\u6790")}catch(t){this.update({error:String(t?.message??t)})}finally{this.update({busy:!1})}}async selectNode(t){if(!t){this.update({node:null});return}this.update({nodeLoading:!0});try{let n=await _e("node",{id:t});this.update({node:n,nodeLoading:!1})}catch(n){this.update({nodeLoading:!1,error:String(n?.message??n)})}}async saveSettings(t){try{let n=await _e("settings",{patch:t});return this.state.snapshot&&this.update({snapshot:{...this.state.snapshot,settings:n}}),t.defaultView&&this.state.snapshot&&this.update({activeView:String(t.defaultView)}),n}catch(n){return this.update({error:String(n?.message??n)}),null}}async interpret(t){this.update({busy:!0,error:null});try{let n=!t.nodeId,r=await _e("interpret",{...t,save:n}),o=t.nodeId?`node:${t.nodeId}`:`view:${t.view}`;return this.update({aiText:{...this.state.aiText,[o]:r.text},busy:!1}),r.text}catch(n){return this.update({busy:!1,error:String(n?.message??n)}),null}}async saveNote(t,n){try{let r=await _e("note",{id:t,text:n});this.update({node:r}),this.toast("\u6CE8\u89E3\u5DF2\u4FDD\u5B58"),this.loadView(this.state.activeView).catch(()=>{})}catch(r){this.update({error:String(r?.message??r)})}}async models(){return _e("models")}},Ek=new cn;var D=Ie(require("react"),1);var Ee=Ie(require("react"),1);function Te({size:e=18,active:t=!1}){return Ee.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ee.createElement("path",{d:"M12 3.2a8.8 8.8 0 1 1-8.6 10.6",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round"}),Ee.createElement("path",{d:"M12 7.1a4.9 4.9 0 1 1-4.75 6.1",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round",opacity:.72}),Ee.createElement("circle",{cx:"12",cy:"12",r:"1.55",fill:"currentColor"}))}var Le=(e,t=16,n)=>Ee.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"},...n},Ee.createElement("path",{d:e,stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})),et=({size:e=15})=>Le("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",e),ha=({size:e=15})=>Le("M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",e),Xr=({size:e=15})=>Le("M6 6l12 12M18 6L6 18",e),pa=({size:e=14})=>Le("M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3",e),ga=({size:e=14})=>Le("M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1",e),ma=({size:e=14})=>Ee.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ee.createElement("circle",{cx:"11",cy:"11",r:"6.4",stroke:"currentColor",strokeWidth:1.7}),Ee.createElement("path",{d:"M16 16l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round"})),xt=({size:e=14})=>Ee.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ee.createElement("path",{d:"M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round"}),Ee.createElement("path",{d:"M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z",fill:"currentColor",opacity:.55}));var Rh=({size:e=14})=>Le("M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2",e),zh=({size:e=14})=>Le("M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1",e),Dh=({size:e=14})=>Le("M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3",e),Th=({size:e=14})=>Le("M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6",e);var Lh=({size:e=14})=>Le("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",e),dn=({size:e=14})=>Le("M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",e),Ht={overview:Lh,interaction:zh,logic:Rh,flow:Dh,data:Th},ct={route:"var(--ari-k-route)",entry:"var(--ari-k-entry)",component:"var(--ari-k-component)",function:"var(--ari-k-function)",handler:"var(--ari-k-function)",event:"var(--ari-k-function)",module:"var(--ari-k-function)",hook:"var(--ari-k-function)",service:"var(--ari-k-function)",state:"var(--ari-k-function)",util:"var(--ari-k-function)",type:"var(--ari-k-env)",test:"var(--ari-k-env)",data:"var(--ari-k-data)",api:"var(--ari-k-data)",endpoint:"var(--ari-k-data)",db:"var(--ari-k-db)",env:"var(--ari-k-env)",storage:"var(--ari-k-env)",layer:"var(--ari-k-env)",placeholder:"var(--ari-k-env)",note:"var(--ari-k-ai)"};var ae=Ie(require("react"),1);function de(e){let{children:t,onClick:n,variant:r="default",disabled:o,title:i,icon:a}=e;return ae.createElement("button",{type:"button",className:"ari-btn","data-variant":r,onClick:n,disabled:o,title:i},a,t)}function He(e){return ae.createElement("button",{type:"button",className:"ari-icon-btn",onClick:e.onClick,title:e.title,"aria-label":e.title},e.children)}function Ne(e){let{children:t,tone:n,onClick:r,title:o}=e;return ae.createElement("span",{className:"ari-chip","data-tone":n,"data-clickable":r?"1":void 0,onClick:r,title:o,role:r?"button":void 0,tabIndex:r?0:void 0,onKeyDown:r?i=>{(i.key==="Enter"||i.key===" ")&&r()}:void 0},t)}function kt(e){return ae.createElement("section",{className:"ari-card","data-span":e.span??12,"data-flat":e.flat?"1":void 0},(e.title||e.actions)&&ae.createElement("header",{className:"ari-card-head"},e.title&&ae.createElement("span",{className:"ari-card-title"},e.title),e.sub&&ae.createElement("span",{className:"ari-card-sub"},e.sub),e.actions&&ae.createElement("div",{className:"ari-card-actions"},e.actions)),e.children)}function me(e){return ae.createElement("div",{className:"ari-row","data-stack":e.stack?"1":void 0},ae.createElement("div",{className:"ari-row-text"},ae.createElement("div",{className:"ari-row-label"},e.label),e.hint&&ae.createElement("div",{className:"ari-row-hint"},e.hint)),ae.createElement("div",{className:"ari-row-ctl","data-wide":e.stack||e.wide?"1":void 0},e.children))}function dt(e){return ae.createElement("div",{className:"ari-seg",role:"group"},e.options.map(t=>ae.createElement("button",{key:t.id,type:"button",className:"ari-seg-btn","data-on":e.value===t.id?"1":"0",disabled:e.disabled,onClick:()=>e.onChange(t.id)},t.label)))}function Bn(e){return ae.createElement("button",{type:"button",className:"ari-switch","data-on":e.checked?"1":"0",disabled:e.disabled,title:e.title,role:"switch","aria-checked":e.checked,onClick:()=>e.onChange(!e.checked)})}function ya(e){let[t,n]=ae.useState(e.value),[r,o]=ae.useState(!1);ae.useEffect(()=>{r||n(e.value)},[e.value,r]);let i=()=>{let a=t.trim();a!==e.value&&e.onCommit(a)};return ae.createElement("input",{className:"ari-input",style:e.mono?{fontFamily:"var(--dsh-font-family-mono, ui-monospace, monospace)",fontSize:11.5}:void 0,value:t,placeholder:e.placeholder,disabled:e.disabled,onChange:a=>n(a.target.value),onFocus:()=>o(!0),onBlur:()=>{o(!1),i()},onKeyDown:a=>{a.key==="Enter"&&a.currentTarget.blur()}})}function Zr(e){let[t,n]=ae.useState(String(e.value));return ae.useEffect(()=>n(String(e.value)),[e.value]),ae.createElement("input",{className:"ari-input",type:"number",style:{width:110},value:t,min:e.min,max:e.max,step:e.step??1,onChange:r=>n(r.target.value),onBlur:()=>{let r=Number(t);Number.isFinite(r)?e.onCommit(r):n(String(e.value))},onKeyDown:r=>{r.key==="Enter"&&r.currentTarget.blur()}})}function Kr(e){return ae.createElement("select",{className:"ari-select",style:e.width?{width:e.width}:{width:190},value:e.value,disabled:e.disabled,onChange:t=>e.onChange(t.target.value)},e.options.map(t=>ae.createElement("option",{key:t.id,value:t.id},t.label)))}function Se(e){return ae.createElement("div",{className:"ari-empty"},ae.createElement("div",{className:"ari-empty-title"},e.title),e.hint&&ae.createElement("div",{className:"ari-empty-hint"},e.hint),e.action)}function ba(e){let t=Math.max(0,Math.min(100,Math.round(e.value*100)));return ae.createElement("div",{className:"ari-progress",role:"progressbar","aria-valuenow":t},ae.createElement("i",{style:{width:`${t}%`}}))}function va(e){return e.text?ae.createElement("div",{className:"ari-toast"},e.text):null}var F=Ie(require("react"),1);var ye=Ie(require("react"),1),Hh=/^(#{1,6})\s+(.*)$/,Ur=/^[-*+]\s+(.*)$/,Qr=/^(\d+)[.)]\s+(.*)$/,$h=/^>\s?(.*)$/,Vh=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,wa=/^\s*```(\w*)\s*$/;function Bh(e){let t=String(e??"").replace(/\r\n?/g,`
`).split(`
`),n=[],r=[],o=()=>{r.length&&(n.push({kind:"p",text:r.join(`
`)}),r=[])};for(let i=0;i<t.length;i++){let a=t[i],s=wa.exec(a);if(s){o();let d=[];for(i++;i<t.length&&!wa.test(t[i]);)d.push(t[i++]);n.push({kind:"code",text:d.join(`
`),lang:s[1]||""});continue}if(!a.trim()){o();continue}if(Vh.test(a)){o(),n.push({kind:"hr"});continue}let l=Hh.exec(a);if(l){o(),n.push({kind:"h",level:l[1].length,text:l[2]});continue}let c=$h.exec(a);if(c){o(),n.push({kind:"quote",text:c[1]});continue}if(Ur.test(a)){o();let d=[],f=i;for(;f<t.length&&Ur.test(t[f]);)d.push(Ur.exec(t[f])[1]),f++;i=f-1,n.push({kind:"ul",items:d});continue}if(Qr.test(a)){o();let d=[],f=i;for(;f<t.length&&Qr.test(t[f]);)d.push(Qr.exec(t[f])[2]),f++;i=f-1,n.push({kind:"ol",items:d});continue}r.push(a)}return o(),n}var xa=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g;function un(e,t){let n=[],r=0,o;for(xa.lastIndex=0;(o=xa.exec(e))!==null;){o.index>r&&n.push(e.slice(r,o.index));let i=o[0],a=`${t}:${o.index}`;if(i.startsWith("`"))n.push(ye.createElement("code",{key:a},i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(ye.createElement("strong",{key:a},i.slice(2,-2)));else if(i.startsWith("*")||i.startsWith("_"))n.push(ye.createElement("em",{key:a},i.slice(1,-1)));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(i);s?n.push(ye.createElement("a",{key:a,href:s[2],target:"_blank",rel:"noreferrer noopener"},s[1])):n.push(i)}r=o.index+i.length}return r<e.length&&n.push(e.slice(r)),n}function je(e){let t=String(e.text??""),n=ye.useMemo(()=>Bh(t),[t]);return t.trim()?ye.createElement("div",{className:`ari-md${e.compact?" ari-md-compact":""}${e.className?` ${e.className}`:""}`},n.map((r,o)=>{let i=`b${o}`;if(r.kind==="h"){let a=`h${Math.min(6,Math.max(3,r.level+1))}`;return ye.createElement(a,{key:i},un(r.text,i))}return r.kind==="hr"?ye.createElement("hr",{key:i}):r.kind==="code"?ye.createElement("pre",{key:i,className:"ari-md-code"},ye.createElement("code",null,r.text)):r.kind==="quote"?ye.createElement("blockquote",{key:i},un(r.text,i)):r.kind==="ul"?ye.createElement("ul",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},un(a,`${i}:${s}`)))):r.kind==="ol"?ye.createElement("ol",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},un(a,`${i}:${s}`)))):ye.createElement("p",{key:i},un(r.text,i))})):null}var P=Ie(require("react"),1);var se=Ie(require("react"),1);var I=require("react/jsx-runtime"),O=require("react");function pe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,r;n<e.length;n++)(r=pe(e[n]))!==""&&(t+=(t&&" ")+r);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var Fh={value:()=>{}};function _t(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Fn(n)}function Fn(e){this._=e}function qh(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",o=n.indexOf(".");if(o>=0&&(r=n.slice(o+1),n=n.slice(0,o)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Fn.prototype=_t.prototype={constructor:Fn,on:function(e,t){var n=this._,r=qh(e+"",n),o,i=-1,a=r.length;if(arguments.length<2){for(;++i<a;)if((o=(e=r[i]).type)&&(o=jh(n[o],e.name)))return o;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<a;)if(o=(e=r[i]).type)n[o]=ka(n[o],e.name,t);else if(t==null)for(o in n)n[o]=ka(n[o],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Fn(e)},call:function(e,t){if((o=arguments.length-2)>0)for(var n=new Array(o),r=0,o,i;r<o;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(t,n)}};function jh(e,t){for(var n=0,r=e.length,o;n<r;++n)if((o=e[n]).name===t)return o.value}function ka(e,t,n){for(var r=0,o=e.length;r<o;++r)if(e[r].name===t){e[r]=Fh,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var Jr="http://www.w3.org/1999/xhtml",_a={svg:"http://www.w3.org/2000/svg",xhtml:Jr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function fn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),_a.hasOwnProperty(t)?{space:_a[t],local:e}:e}function Wh(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Jr&&t.documentElement.namespaceURI===Jr?t.createElement(e):t.createElementNS(n,e)}}function Yh(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Ea(e){var t=fn(e);return(t.local?Yh:Wh)(t)}function Gh(){}function jn(e){return e==null?Gh:function(){return this.querySelector(e)}}function Xh(e){typeof e!="function"&&(e=jn(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=new Array(a),l,c,d=0;d<a;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),s[d]=c);return new Ce(r,this._parents)}function Zh(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Kh(){return[]}function to(e){return e==null?Kh:function(){return this.querySelectorAll(e)}}function Uh(e){return function(){return Zh(e.apply(this,arguments))}}function Qh(e){typeof e=="function"?e=Uh(e):e=to(e);for(var t=this._groups,n=t.length,r=[],o=[],i=0;i<n;++i)for(var a=t[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&(r.push(e.call(l,l.__data__,c,a)),o.push(l));return new Ce(r,o)}function no(e){return function(){return this.matches(e)}}function Na(e){return function(t){return t.matches(e)}}var Jh=Array.prototype.find;function ep(e){return function(){return Jh.call(this.children,e)}}function tp(){return this.firstElementChild}function np(e){return this.select(e==null?tp:ep(typeof e=="function"?e:Na(e)))}var rp=Array.prototype.filter;function op(){return Array.from(this.children)}function ip(e){return function(){return rp.call(this.children,e)}}function ap(e){return this.selectAll(e==null?op:ip(typeof e=="function"?e:Na(e)))}function sp(e){typeof e!="function"&&(e=no(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new Ce(r,this._parents)}function Sa(e){return new Array(e.length)}function lp(){return new Ce(this._enter||this._groups.map(Sa),this._parents)}function qn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}qn.prototype={constructor:qn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function cp(e){return function(){return e}}function dp(e,t,n,r,o,i){for(var a=0,s,l=t.length,c=i.length;a<c;++a)(s=t[a])?(s.__data__=i[a],r[a]=s):n[a]=new qn(e,i[a]);for(;a<l;++a)(s=t[a])&&(o[a]=s)}function up(e,t,n,r,o,i,a){var s,l,c=new Map,d=t.length,f=i.length,u=new Array(d),h;for(s=0;s<d;++s)(l=t[s])&&(u[s]=h=a.call(l,l.__data__,s,t)+"",c.has(h)?o[s]=l:c.set(h,l));for(s=0;s<f;++s)h=a.call(e,i[s],s,i)+"",(l=c.get(h))?(r[s]=l,l.__data__=i[s],c.delete(h)):n[s]=new qn(e,i[s]);for(s=0;s<d;++s)(l=t[s])&&c.get(u[s])===l&&(o[s]=l)}function fp(e){return e.__data__}function hp(e,t){if(!arguments.length)return Array.from(this,fp);var n=t?up:dp,r=this._parents,o=this._groups;typeof e!="function"&&(e=cp(e));for(var i=o.length,a=new Array(i),s=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],f=o[c],u=f.length,h=pp(e.call(d,d&&d.__data__,c,r)),g=h.length,b=s[c]=new Array(g),v=a[c]=new Array(g),y=l[c]=new Array(u);n(d,f,b,v,y,h,t);for(var _=0,m=0,p,x;_<g;++_)if(p=b[_]){for(_>=m&&(m=_+1);!(x=v[m])&&++m<g;);p._next=x||null}}return a=new Ce(a,r),a._enter=s,a._exit=l,a}function pp(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function gp(){return new Ce(this._exit||this._groups.map(Sa),this._parents)}function mp(e,t,n){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(o=t(o),o&&(o=o.selection())),n==null?i.remove():n(i),r&&o?r.merge(o).order():o}function yp(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,o=n.length,i=r.length,a=Math.min(o,i),s=new Array(o),l=0;l<a;++l)for(var c=n[l],d=r[l],f=c.length,u=s[l]=new Array(f),h,g=0;g<f;++g)(h=c[g]||d[g])&&(u[g]=h);for(;l<o;++l)s[l]=n[l];return new Ce(s,this._parents)}function bp(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],o=r.length-1,i=r[o],a;--o>=0;)(a=r[o])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function vp(e){e||(e=wp);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,r=n.length,o=new Array(r),i=0;i<r;++i){for(var a=n[i],s=a.length,l=o[i]=new Array(s),c,d=0;d<s;++d)(c=a[d])&&(l[d]=c);l.sort(t)}return new Ce(o,this._parents).order()}function wp(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function xp(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function kp(){return Array.from(this)}function _p(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length;o<i;++o){var a=r[o];if(a)return a}return null}function Ep(){let e=0;for(let t of this)++e;return e}function Np(){return!this.node()}function Sp(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var o=t[n],i=0,a=o.length,s;i<a;++i)(s=o[i])&&e.call(s,s.__data__,i,o);return this}function Cp(e){return function(){this.removeAttribute(e)}}function Mp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Ip(e,t){return function(){this.setAttribute(e,t)}}function Op(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Pp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Ap(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Rp(e,t){var n=fn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Mp:Cp:typeof t=="function"?n.local?Ap:Pp:n.local?Op:Ip)(n,t))}function Ca(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function zp(e){return function(){this.style.removeProperty(e)}}function Dp(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Tp(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Lp(e,t,n){return arguments.length>1?this.each((t==null?zp:typeof t=="function"?Tp:Dp)(e,t,n??"")):Et(this.node(),e)}function Et(e,t){return e.style.getPropertyValue(t)||Ca(e).getComputedStyle(e,null).getPropertyValue(t)}function Hp(e){return function(){delete this[e]}}function $p(e,t){return function(){this[e]=t}}function Vp(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Bp(e,t){return arguments.length>1?this.each((t==null?Hp:typeof t=="function"?Vp:$p)(e,t)):this.node()[e]}function Ma(e){return e.trim().split(/^|\s+/)}function ro(e){return e.classList||new Ia(e)}function Ia(e){this._node=e,this._names=Ma(e.getAttribute("class")||"")}Ia.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Oa(e,t){for(var n=ro(e),r=-1,o=t.length;++r<o;)n.add(t[r])}function Pa(e,t){for(var n=ro(e),r=-1,o=t.length;++r<o;)n.remove(t[r])}function Fp(e){return function(){Oa(this,e)}}function qp(e){return function(){Pa(this,e)}}function jp(e,t){return function(){(t.apply(this,arguments)?Oa:Pa)(this,e)}}function Wp(e,t){var n=Ma(e+"");if(arguments.length<2){for(var r=ro(this.node()),o=-1,i=n.length;++o<i;)if(!r.contains(n[o]))return!1;return!0}return this.each((typeof t=="function"?jp:t?Fp:qp)(n,t))}function Yp(){this.textContent=""}function Gp(e){return function(){this.textContent=e}}function Xp(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Zp(e){return arguments.length?this.each(e==null?Yp:(typeof e=="function"?Xp:Gp)(e)):this.node().textContent}function Kp(){this.innerHTML=""}function Up(e){return function(){this.innerHTML=e}}function Qp(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Jp(e){return arguments.length?this.each(e==null?Kp:(typeof e=="function"?Qp:Up)(e)):this.node().innerHTML}function eg(){this.nextSibling&&this.parentNode.appendChild(this)}function tg(){return this.each(eg)}function ng(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function rg(){return this.each(ng)}function og(e){var t=typeof e=="function"?e:Ea(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function ig(){return null}function ag(e,t){var n=typeof e=="function"?e:Ea(e),r=t==null?ig:typeof t=="function"?t:jn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function sg(){var e=this.parentNode;e&&e.removeChild(this)}function lg(){return this.each(sg)}function cg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function dg(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function ug(e){return this.select(e?dg:cg)}function fg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function hg(e){return function(t){e.call(this,t,this.__data__)}}function pg(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function gg(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,o=t.length,i;n<o;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function mg(e,t,n){return function(){var r=this.__on,o,i=hg(t);if(r){for(var a=0,s=r.length;a<s;++a)if((o=r[a]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=n),o.value=t;return}}this.addEventListener(e.type,i,n),o={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(o):this.__on=[o]}}function yg(e,t,n){var r=pg(e+""),o,i=r.length,a;if(arguments.length<2){var s=this.node().__on;if(s){for(var l=0,c=s.length,d;l<c;++l)for(o=0,d=s[l];o<i;++o)if((a=r[o]).type===d.type&&a.name===d.name)return d.value}return}for(s=t?mg:gg,o=0;o<i;++o)this.each(s(r[o],t,n));return this}function Aa(e,t,n){var r=Ca(e),o=r.CustomEvent;typeof o=="function"?o=new o(t,n):(o=r.document.createEvent("Event"),n?(o.initEvent(t,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(t,!1,!1)),e.dispatchEvent(o)}function bg(e,t){return function(){return Aa(this,e,t)}}function vg(e,t){return function(){return Aa(this,e,t.apply(this,arguments))}}function wg(e,t){return this.each((typeof t=="function"?vg:bg)(e,t))}function*xg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length,a;o<i;++o)(a=r[o])&&(yield a)}var Ra=[null];function Ce(e,t){this._groups=e,this._parents=t}function Nt(){return new Ce([[document.documentElement]],Ra)}function kg(){return this}Ce.prototype=Nt.prototype={constructor:Ce,select:Xh,selectAll:Qh,selectChild:np,selectChildren:ap,filter:sp,data:hp,enter:lp,exit:gp,join:mp,merge:yp,selection:kg,order:bp,sort:vp,call:xp,nodes:kp,node:_p,size:Ep,empty:Np,each:Sp,attr:Rp,style:Lp,property:Bp,classed:Wp,text:Zp,html:Jp,raise:tg,lower:rg,append:og,insert:ag,remove:lg,clone:ug,datum:fg,on:yg,dispatch:wg,[Symbol.iterator]:xg};function we(e){return typeof e=="string"?new Ce([[document.querySelector(e)]],[document.documentElement]):new Ce([[e]],Ra)}var _g=0;function Eg(){return new eo}function eo(){this._="@"+(++_g).toString(36)}eo.prototype=Eg.prototype={constructor:eo,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Ng(e){let t;for(;t=e.sourceEvent;)e=t;return e}function xe(e,t){if(e=Ng(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var o=t.getBoundingClientRect();return[e.clientX-o.left-t.clientLeft,e.clientY-o.top-t.clientTop]}}return[e.pageX,e.pageY]}var Sg={passive:!1},hn={capture:!0,passive:!1};function oo(e){e.stopImmediatePropagation()}function $t(e){e.preventDefault(),e.stopImmediatePropagation()}function ao(e){var t=e.document.documentElement,n=we(e).on("dragstart.drag",$t,hn);"onselectstart"in t?n.on("selectstart.drag",$t,hn):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function so(e,t){var n=e.document.documentElement,r=we(e).on("dragstart.drag",null);t&&(r.on("click.drag",$t,hn),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in n?r.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Wn=e=>()=>e;function io(e,{sourceEvent:t,subject:n,target:r,identifier:o,active:i,x:a,y:s,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}io.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Cg(e){return!e.ctrlKey&&!e.button}function Mg(){return this.parentNode}function Ig(e,t){return t??{x:e.x,y:e.y}}function Og(){return navigator.maxTouchPoints||"ontouchstart"in this}function lo(){var e=Cg,t=Mg,n=Ig,r=Og,o={},i=_t("start","drag","end"),a=0,s,l,c,d,f=0;function u(p){p.on("mousedown.drag",h).filter(r).on("touchstart.drag",v).on("touchmove.drag",y,Sg).on("touchend.drag touchcancel.drag",_).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(p,x){if(!(d||!e.call(this,p,x))){var k=m(this,t.call(this,p,x),p,x,"mouse");k&&(we(p.view).on("mousemove.drag",g,hn).on("mouseup.drag",b,hn),ao(p.view),oo(p),c=!1,s=p.clientX,l=p.clientY,k("start",p))}}function g(p){if($t(p),!c){var x=p.clientX-s,k=p.clientY-l;c=x*x+k*k>f}o.mouse("drag",p)}function b(p){we(p.view).on("mousemove.drag mouseup.drag",null),so(p.view,c),$t(p),o.mouse("end",p)}function v(p,x){if(e.call(this,p,x)){var k=p.changedTouches,S=t.call(this,p,x),A=k.length,M,B;for(M=0;M<A;++M)(B=m(this,S,p,x,k[M].identifier,k[M]))&&(oo(p),B("start",p,k[M]))}}function y(p){var x=p.changedTouches,k=x.length,S,A;for(S=0;S<k;++S)(A=o[x[S].identifier])&&($t(p),A("drag",p,x[S]))}function _(p){var x=p.changedTouches,k=x.length,S,A;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),S=0;S<k;++S)(A=o[x[S].identifier])&&(oo(p),A("end",p,x[S]))}function m(p,x,k,S,A,M){var B=i.copy(),L=xe(M||k,x),q,H,w;if((w=n.call(p,new io("beforestart",{sourceEvent:k,target:u,identifier:A,active:a,x:L[0],y:L[1],dx:0,dy:0,dispatch:B}),S))!=null)return q=w.x-L[0]||0,H=w.y-L[1]||0,function E(N,C,R){var z=L,V;switch(N){case"start":o[A]=E,V=a++;break;case"end":delete o[A],--a;case"drag":L=xe(R||C,x),V=a;break}B.call(N,p,new io(N,{sourceEvent:C,subject:w,target:u,identifier:A,active:V,x:L[0]+q,y:L[1]+H,dx:L[0]-z[0],dy:L[1]-z[1],dispatch:B}),S)}}return u.filter=function(p){return arguments.length?(e=typeof p=="function"?p:Wn(!!p),u):e},u.container=function(p){return arguments.length?(t=typeof p=="function"?p:Wn(p),u):t},u.subject=function(p){return arguments.length?(n=typeof p=="function"?p:Wn(p),u):n},u.touchable=function(p){return arguments.length?(r=typeof p=="function"?p:Wn(!!p),u):r},u.on=function(){var p=i.on.apply(i,arguments);return p===i?u:p},u.clickDistance=function(p){return arguments.length?(f=(p=+p)*p,u):Math.sqrt(f)},u}function qt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function mn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ut(){}var It=.7,Ft=1/It,Vt="\\s*([+-]?\\d+)\\s*",pn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",We="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Pg=/^#([0-9a-f]{3,8})$/,Ag=new RegExp(`^rgb\\(${Vt},${Vt},${Vt}\\)$`),Rg=new RegExp(`^rgb\\(${We},${We},${We}\\)$`),zg=new RegExp(`^rgba\\(${Vt},${Vt},${Vt},${pn}\\)$`),Dg=new RegExp(`^rgba\\(${We},${We},${We},${pn}\\)$`),Tg=new RegExp(`^hsl\\(${pn},${We},${We}\\)$`),Lg=new RegExp(`^hsla\\(${pn},${We},${We},${pn}\\)$`),za={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};qt(ut,nt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Da,formatHex:Da,formatHex8:Hg,formatHsl:$g,formatRgb:Ta,toString:Ta});function Da(){return this.rgb().formatHex()}function Hg(){return this.rgb().formatHex8()}function $g(){return Wa(this).formatHsl()}function Ta(){return this.rgb().formatRgb()}function nt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Pg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?La(t):n===3?new be(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Yn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Yn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Ag.exec(e))?new be(t[1],t[2],t[3],1):(t=Rg.exec(e))?new be(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=zg.exec(e))?Yn(t[1],t[2],t[3],t[4]):(t=Dg.exec(e))?Yn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Tg.exec(e))?Va(t[1],t[2]/100,t[3]/100,1):(t=Lg.exec(e))?Va(t[1],t[2]/100,t[3]/100,t[4]):za.hasOwnProperty(e)?La(za[e]):e==="transparent"?new be(NaN,NaN,NaN,0):null}function La(e){return new be(e>>16&255,e>>8&255,e&255,1)}function Yn(e,t,n,r){return r<=0&&(e=t=n=NaN),new be(e,t,n,r)}function go(e){return e instanceof ut||(e=nt(e)),e?(e=e.rgb(),new be(e.r,e.g,e.b,e.opacity)):new be}function yn(e,t,n,r){return arguments.length===1?go(e):new be(e,t,n,r??1)}function be(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}qt(be,yn,mn(ut,{brighter(e){return e=e==null?Ft:Math.pow(Ft,e),new be(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?It:Math.pow(It,e),new be(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new be(Ct(this.r),Ct(this.g),Ct(this.b),Xn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ha,formatHex:Ha,formatHex8:Vg,formatRgb:$a,toString:$a}));function Ha(){return`#${St(this.r)}${St(this.g)}${St(this.b)}`}function Vg(){return`#${St(this.r)}${St(this.g)}${St(this.b)}${St((isNaN(this.opacity)?1:this.opacity)*255)}`}function $a(){let e=Xn(this.opacity);return`${e===1?"rgb(":"rgba("}${Ct(this.r)}, ${Ct(this.g)}, ${Ct(this.b)}${e===1?")":`, ${e})`}`}function Xn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Ct(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function St(e){return e=Ct(e),(e<16?"0":"")+e.toString(16)}function Va(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new $e(e,t,n,r)}function Wa(e){if(e instanceof $e)return new $e(e.h,e.s,e.l,e.opacity);if(e instanceof ut||(e=nt(e)),!e)return new $e;if(e instanceof $e)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),i=Math.max(t,n,r),a=NaN,s=i-o,l=(i+o)/2;return s?(t===i?a=(n-r)/s+(n<r)*6:n===i?a=(r-t)/s+2:a=(t-n)/s+4,s/=l<.5?i+o:2-i-o,a*=60):s=l>0&&l<1?0:a,new $e(a,s,l,e.opacity)}function Kn(e,t,n,r){return arguments.length===1?Wa(e):new $e(e,t,n,r??1)}function $e(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}qt($e,Kn,mn(ut,{brighter(e){return e=e==null?Ft:Math.pow(Ft,e),new $e(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?It:Math.pow(It,e),new $e(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new be(co(e>=240?e-240:e+120,o,r),co(e,o,r),co(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new $e(Ba(this.h),Gn(this.s),Gn(this.l),Xn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Xn(this.opacity);return`${e===1?"hsl(":"hsla("}${Ba(this.h)}, ${Gn(this.s)*100}%, ${Gn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ba(e){return e=(e||0)%360,e<0?e+360:e}function Gn(e){return Math.max(0,Math.min(1,e||0))}function co(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Ya=Math.PI/180,Ga=180/Math.PI,Zn=18,Xa=.96422,Za=1,Ka=.82521,Ua=4/29,Bt=6/29,Qa=3*Bt*Bt,Bg=Bt*Bt*Bt;function Ja(e){if(e instanceof Ye)return new Ye(e.l,e.a,e.b,e.opacity);if(e instanceof tt)return ts(e);e instanceof be||(e=go(e));var t=po(e.r),n=po(e.g),r=po(e.b),o=uo((.2225045*t+.7168786*n+.0606169*r)/Za),i,a;return t===n&&n===r?i=a=o:(i=uo((.4360747*t+.3850649*n+.1430804*r)/Xa),a=uo((.0139322*t+.0971045*n+.7141733*r)/Ka)),new Ye(116*o-16,500*(i-o),200*(o-a),e.opacity)}function es(e,t,n,r){return arguments.length===1?Ja(e):new Ye(e,t,n,r??1)}function Ye(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}qt(Ye,es,mn(ut,{brighter(e){return new Ye(this.l+Zn*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ye(this.l-Zn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Xa*fo(t),e=Za*fo(e),n=Ka*fo(n),new be(ho(3.1338561*t-1.6168667*e-.4906146*n),ho(-.9787684*t+1.9161415*e+.033454*n),ho(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function uo(e){return e>Bg?Math.pow(e,1/3):e/Qa+Ua}function fo(e){return e>Bt?e*e*e:Qa*(e-Ua)}function ho(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function po(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Fg(e){if(e instanceof tt)return new tt(e.h,e.c,e.l,e.opacity);if(e instanceof Ye||(e=Ja(e)),e.a===0&&e.b===0)return new tt(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Ga;return new tt(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Un(e,t,n,r){return arguments.length===1?Fg(e):new tt(e,t,n,r??1)}function tt(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function ts(e){if(isNaN(e.h))return new Ye(e.l,0,0,e.opacity);var t=e.h*Ya;return new Ye(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}qt(tt,Un,mn(ut,{brighter(e){return new tt(this.h,this.c,this.l+Zn*(e??1),this.opacity)},darker(e){return new tt(this.h,this.c,this.l-Zn*(e??1),this.opacity)},rgb(){return ts(this).rgb()}}));var ns=-.14861,mo=1.78277,yo=-.29227,Qn=-.90649,gn=1.97294,Fa=gn*Qn,qa=gn*mo,ja=mo*yo-Qn*ns;function qg(e){if(e instanceof Mt)return new Mt(e.h,e.s,e.l,e.opacity);e instanceof be||(e=go(e));var t=e.r/255,n=e.g/255,r=e.b/255,o=(ja*r+Fa*t-qa*n)/(ja+Fa-qa),i=r-o,a=(gn*(n-o)-yo*i)/Qn,s=Math.sqrt(a*a+i*i)/(gn*o*(1-o)),l=s?Math.atan2(a,i)*Ga-120:NaN;return new Mt(l<0?l+360:l,s,o,e.opacity)}function Jn(e,t,n,r){return arguments.length===1?qg(e):new Mt(e,t,n,r??1)}function Mt(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}qt(Mt,Jn,mn(ut,{brighter(e){return e=e==null?Ft:Math.pow(Ft,e),new Mt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?It:Math.pow(It,e),new Mt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Ya,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),o=Math.sin(e);return new be(255*(t+n*(ns*r+mo*o)),255*(t+n*(yo*r+Qn*o)),255*(t+n*(gn*r)),this.opacity)}}));function is(e,t,n,r,o){var i=e*e,a=i*e;return((1-3*e+3*i-a)*t+(4-6*i+3*a)*n+(1+3*e+3*i-3*a)*r+a*o)/6}function jg(e){var t=e.length-1;return function(n){var r=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),o=e[r],i=e[r+1],a=r>0?e[r-1]:2*o-i,s=r<t-1?e[r+2]:2*i-o;return is((n-r/t)*t,a,o,i,s)}}function Wg(e){var t=e.length;return function(n){var r=Math.floor(((n%=1)<0?++n:n)*t),o=e[(r+t-1)%t],i=e[r%t],a=e[(r+1)%t],s=e[(r+2)%t];return is((n-r/t)*t,o,i,a,s)}}var tr=e=>()=>e;function as(e,t){return function(n){return e+n*t}}function Yg(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function xo(e,t){var n=t-e;return n?as(e,n>180||n<-180?n-360*Math.round(n/360):n):tr(isNaN(e)?t:e)}function Gg(e){return(e=+e)==1?ke:function(t,n){return n-t?Yg(t,n,e):tr(isNaN(t)?n:t)}}function ke(e,t){var n=t-e;return n?as(e,n):tr(isNaN(e)?t:e)}var bn=(function e(t){var n=Gg(t);function r(o,i){var a=n((o=yn(o)).r,(i=yn(i)).r),s=n(o.g,i.g),l=n(o.b,i.b),c=ke(o.opacity,i.opacity);return function(d){return o.r=a(d),o.g=s(d),o.b=l(d),o.opacity=c(d),o+""}}return r.gamma=e,r})(1);function ss(e){return function(t){var n=t.length,r=new Array(n),o=new Array(n),i=new Array(n),a,s;for(a=0;a<n;++a)s=yn(t[a]),r[a]=s.r||0,o[a]=s.g||0,i[a]=s.b||0;return r=e(r),o=e(o),i=e(i),s.opacity=1,function(l){return s.r=r(l),s.g=o(l),s.b=i(l),s+""}}}var Lk=ss(jg),Hk=ss(Wg);function Xg(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(i){for(o=0;o<n;++o)r[o]=e[o]*(1-i)+t[o]*i;return r}}function Zg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Kg(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),i=new Array(n),a;for(a=0;a<r;++a)o[a]=jt(e[a],t[a]);for(;a<n;++a)i[a]=t[a];return function(s){for(a=0;a<r;++a)i[a]=o[a](s);return i}}function Ug(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Ve(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Qg(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=jt(e[o],t[o]):r[o]=t[o];return function(i){for(o in n)r[o]=n[o](i);return r}}var vo=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,bo=new RegExp(vo.source,"g");function Jg(e){return function(){return e}}function em(e){return function(t){return e(t)+""}}function ko(e,t){var n=vo.lastIndex=bo.lastIndex=0,r,o,i,a=-1,s=[],l=[];for(e=e+"",t=t+"";(r=vo.exec(e))&&(o=bo.exec(t));)(i=o.index)>n&&(i=t.slice(n,i),s[a]?s[a]+=i:s[++a]=i),(r=r[0])===(o=o[0])?s[a]?s[a]+=o:s[++a]=o:(s[++a]=null,l.push({i:a,x:Ve(r,o)})),n=bo.lastIndex;return n<t.length&&(i=t.slice(n),s[a]?s[a]+=i:s[++a]=i),s.length<2?l[0]?em(l[0].x):Jg(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)s[(f=l[d]).i]=f.x(c);return s.join("")})}function jt(e,t){var n=typeof t,r;return t==null||n==="boolean"?tr(t):(n==="number"?Ve:n==="string"?(r=nt(t))?(t=r,bn):ko:t instanceof nt?bn:t instanceof Date?Ug:Zg(t)?Xg:Array.isArray(t)?Kg:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Qg:Ve)(e,t)}var rs=180/Math.PI,wo={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ls(e,t,n,r,o,i){var a,s,l;return(a=Math.sqrt(e*e+t*t))&&(e/=a,t/=a),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,l/=s),e*r<t*n&&(e=-e,t=-t,l=-l,a=-a),{translateX:o,translateY:i,rotate:Math.atan2(t,e)*rs,skewX:Math.atan(l)*rs,scaleX:a,scaleY:s}}var er;function tm(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?wo:ls(t.a,t.b,t.c,t.d,t.e,t.f)}function nm(e){return e==null||(er||(er=document.createElementNS("http://www.w3.org/2000/svg","g")),er.setAttribute("transform",e),!(e=er.transform.baseVal.consolidate()))?wo:(e=e.matrix,ls(e.a,e.b,e.c,e.d,e.e,e.f))}function cs(e,t,n,r){function o(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,h,g){if(c!==f||d!==u){var b=h.push("translate(",null,t,null,n);g.push({i:b-4,x:Ve(c,f)},{i:b-2,x:Ve(d,u)})}else(f||u)&&h.push("translate("+f+t+u+n)}function a(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(o(f)+"rotate(",null,r)-2,x:Ve(c,d)})):d&&f.push(o(f)+"rotate("+d+r)}function s(c,d,f,u){c!==d?u.push({i:f.push(o(f)+"skewX(",null,r)-2,x:Ve(c,d)}):d&&f.push(o(f)+"skewX("+d+r)}function l(c,d,f,u,h,g){if(c!==f||d!==u){var b=h.push(o(h)+"scale(",null,",",null,")");g.push({i:b-4,x:Ve(c,f)},{i:b-2,x:Ve(d,u)})}else(f!==1||u!==1)&&h.push(o(h)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),a(c.rotate,d.rotate,f,u),s(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(h){for(var g=-1,b=u.length,v;++g<b;)f[(v=u[g]).i]=v.x(h);return f.join("")}}}var ds=cs(tm,"px, ","px)","deg)"),us=cs(nm,", ",")",")"),rm=1e-12;function os(e){return((e=Math.exp(e))+1/e)/2}function om(e){return((e=Math.exp(e))-1/e)/2}function im(e){return((e=Math.exp(2*e))-1)/(e+1)}var Wt=(function e(t,n,r){function o(i,a){var s=i[0],l=i[1],c=i[2],d=a[0],f=a[1],u=a[2],h=d-s,g=f-l,b=h*h+g*g,v,y;if(b<rm)y=Math.log(u/c)/t,v=function(S){return[s+S*h,l+S*g,c*Math.exp(t*S*y)]};else{var _=Math.sqrt(b),m=(u*u-c*c+r*b)/(2*c*n*_),p=(u*u-c*c-r*b)/(2*u*n*_),x=Math.log(Math.sqrt(m*m+1)-m),k=Math.log(Math.sqrt(p*p+1)-p);y=(k-x)/t,v=function(S){var A=S*y,M=os(x),B=c/(n*_)*(M*im(t*A+x)-om(x));return[s+B*h,l+B*g,c*M/os(t*A+x)]}}return v.duration=Math.abs(y)*1e3*t/Math.SQRT2,v}return o.rho=function(i){var a=Math.max(.001,+i),s=a*a,l=s*s;return e(a,s,l)},o})(Math.SQRT2,2,4);function fs(e){return function(t,n){var r=e((t=Kn(t)).h,(n=Kn(n)).h),o=ke(t.s,n.s),i=ke(t.l,n.l),a=ke(t.opacity,n.opacity);return function(s){return t.h=r(s),t.s=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var $k=fs(xo),Vk=fs(ke);function hs(e){return function(t,n){var r=e((t=Un(t)).h,(n=Un(n)).h),o=ke(t.c,n.c),i=ke(t.l,n.l),a=ke(t.opacity,n.opacity);return function(s){return t.h=r(s),t.c=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var Bk=hs(xo),Fk=hs(ke);function ps(e){return(function t(n){n=+n;function r(o,i){var a=e((o=Jn(o)).h,(i=Jn(i)).h),s=ke(o.s,i.s),l=ke(o.l,i.l),c=ke(o.opacity,i.opacity);return function(d){return o.h=a(d),o.s=s(d),o.l=l(Math.pow(d,n)),o.opacity=c(d),o+""}}return r.gamma=t,r})(1)}var qk=ps(xo),jk=ps(ke);var Yt=0,wn=0,vn=0,ms=1e3,nr,xn,rr=0,Ot=0,ir=0,kn=typeof performance=="object"&&performance.now?performance:Date,ys=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ar(){return Ot||(ys(am),Ot=kn.now()+ir)}function am(){Ot=0}function or(){this._call=this._time=this._next=null}or.prototype=Eo.prototype={constructor:or,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?ar():+n)+(t==null?0:+t),!this._next&&xn!==this&&(xn?xn._next=this:nr=this,xn=this),this._call=e,this._time=n,_o()},stop:function(){this._call&&(this._call=null,this._time=1/0,_o())}};function Eo(e,t,n){var r=new or;return r.restart(e,t,n),r}function sm(){ar(),++Yt;for(var e=nr,t;e;)(t=Ot-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Yt}function gs(){Ot=(rr=kn.now())+ir,Yt=wn=0;try{sm()}finally{Yt=0,cm(),Ot=0}}function lm(){var e=kn.now(),t=e-rr;t>ms&&(ir-=t,rr=e)}function cm(){for(var e,t=nr,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:nr=n);xn=e,_o(r)}function _o(e){if(!Yt){wn&&(wn=clearTimeout(wn));var t=e-Ot;t>24?(e<1/0&&(wn=setTimeout(gs,Math.ceil(e-kn.now()-ir)+1)),vn&&(vn=clearInterval(vn))):(vn||(rr=kn.now(),vn=setInterval(lm,ms)),Yt=1,ys(gs))}}function No(e,t,n){var r=new or;return t=t==null?0:+t,r.restart(o=>{r.stop(),e(o+t)},t,n),r}function vs(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var So=3,Gk=(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(So),Xk=(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(So),Zk=(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(So),dm=Math.PI,Kk=dm/2;function sr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var bs=4/11,Uk=6/11,Qk=8/11,Jk=3/4,e_=9/11,t_=10/11,n_=15/16,r_=21/22,o_=63/64,i_=1/bs/bs;var Co=1.70158,a_=(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Co),s_=(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Co),l_=(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Co),Gt=2*Math.PI,Mo=1,Io=.3,c_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function o(i){return t*sr(- --i)*Math.sin((r-i)/n)}return o.amplitude=function(i){return e(i,n*Gt)},o.period=function(i){return e(t,i)},o})(Mo,Io),d_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function o(i){return 1-t*sr(i=+i)*Math.sin((i+r)/n)}return o.amplitude=function(i){return e(i,n*Gt)},o.period=function(i){return e(t,i)},o})(Mo,Io),u_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Gt);function o(i){return((i=i*2-1)<0?t*sr(-i)*Math.sin((r-i)/n):2-t*sr(i)*Math.sin((r+i)/n))/2}return o.amplitude=function(i){return e(i,n*Gt)},o.period=function(i){return e(t,i)},o})(Mo,Io);var um=_t("start","end","cancel","interrupt"),fm=[],ks=0,ws=1,Oo=2,lr=3,xs=4,Po=5,cr=6;function dr(e,t,n,r,o,i){var a=e.__transition;if(!a)e.__transition={};else if(n in a)return;hm(e,n,{name:t,index:r,group:o,on:um,tween:fm,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:ks})}function Ao(e,t){var n=Be(e,t);if(n.state>ks)throw new Error("too late; already scheduled");return n}function Ge(e,t){var n=Be(e,t);if(n.state>lr)throw new Error("too late; already running");return n}function Be(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function hm(e,t,n){var r=e.__transition,o;r[t]=n,n.timer=Eo(i,0,n.time);function i(c){n.state=ws,n.timer.restart(a,n.delay,n.time),n.delay<=c&&a(c-n.delay)}function a(c){var d,f,u,h;if(n.state!==ws)return l();for(d in r)if(h=r[d],h.name===n.name){if(h.state===lr)return No(a);h.state===xs?(h.state=cr,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[d]):+d<t&&(h.state=cr,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[d])}if(No(function(){n.state===lr&&(n.state=xs,n.timer.restart(s,n.delay,n.time),s(c))}),n.state=Oo,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Oo){for(n.state=lr,o=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(h=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(o[++f]=h);o.length=f+1}}function s(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Po,1),f=-1,u=o.length;++f<u;)o[f].call(e,d);n.state===Po&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=cr,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function _n(e,t){var n=e.__transition,r,o,i=!0,a;if(n){t=t==null?null:t+"";for(a in n){if((r=n[a]).name!==t){i=!1;continue}o=r.state>Oo&&r.state<Po,r.state=cr,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[a]}i&&delete e.__transition}}function pm(e){return this.each(function(){_n(this,e)})}function gm(e,t){var n,r;return function(){var o=Ge(this,e),i=o.tween;if(i!==n){r=n=i;for(var a=0,s=r.length;a<s;++a)if(r[a].name===t){r=r.slice(),r.splice(a,1);break}}o.tween=r}}function mm(e,t,n){var r,o;if(typeof n!="function")throw new Error;return function(){var i=Ge(this,e),a=i.tween;if(a!==r){o=(r=a).slice();for(var s={name:t,value:n},l=0,c=o.length;l<c;++l)if(o[l].name===t){o[l]=s;break}l===c&&o.push(s)}i.tween=o}}function ym(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=Be(this.node(),n).tween,o=0,i=r.length,a;o<i;++o)if((a=r[o]).name===e)return a.value;return null}return this.each((t==null?gm:mm)(n,e,t))}function Ro(e,t,n){var r=e._id;return e.each(function(){var o=Ge(this,r);(o.value||(o.value={}))[t]=n.apply(this,arguments)}),function(o){return Be(o,r).value[t]}}function _s(e,t){var n;return(typeof t=="number"?Ve:t instanceof nt?bn:(n=nt(t))?(t=n,bn):ko)(e,t)}function bm(e){return function(){this.removeAttribute(e)}}function vm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function wm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttribute(e);return a===o?null:a===r?i:i=t(r=a,n)}}function xm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===o?null:a===r?i:i=t(r=a,n)}}function km(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttribute(e):(a=this.getAttribute(e),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function _m(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Em(e,t){var n=fn(e),r=n==="transform"?us:_s;return this.attrTween(e,typeof t=="function"?(n.local?_m:km)(n,r,Ro(this,"attr."+e,t)):t==null?(n.local?vm:bm)(n):(n.local?xm:wm)(n,r,t))}function Nm(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Sm(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Cm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Sm(e,i)),n}return o._value=t,o}function Mm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Nm(e,i)),n}return o._value=t,o}function Im(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=fn(e);return this.tween(n,(r.local?Cm:Mm)(r,t))}function Om(e,t){return function(){Ao(this,e).delay=+t.apply(this,arguments)}}function Pm(e,t){return t=+t,function(){Ao(this,e).delay=t}}function Am(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Om:Pm)(t,e)):Be(this.node(),t).delay}function Rm(e,t){return function(){Ge(this,e).duration=+t.apply(this,arguments)}}function zm(e,t){return t=+t,function(){Ge(this,e).duration=t}}function Dm(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Rm:zm)(t,e)):Be(this.node(),t).duration}function Tm(e,t){if(typeof t!="function")throw new Error;return function(){Ge(this,e).ease=t}}function Lm(e){var t=this._id;return arguments.length?this.each(Tm(t,e)):Be(this.node(),t).ease}function Hm(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ge(this,e).ease=n}}function $m(e){if(typeof e!="function")throw new Error;return this.each(Hm(this._id,e))}function Vm(e){typeof e!="function"&&(e=no(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new ot(r,this._parents,this._name,this._id)}function Bm(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,o=n.length,i=Math.min(r,o),a=new Array(r),s=0;s<i;++s)for(var l=t[s],c=n[s],d=l.length,f=a[s]=new Array(d),u,h=0;h<d;++h)(u=l[h]||c[h])&&(f[h]=u);for(;s<r;++s)a[s]=t[s];return new ot(a,this._parents,this._name,this._id)}function Fm(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function qm(e,t,n){var r,o,i=Fm(t)?Ao:Ge;return function(){var a=i(this,e),s=a.on;s!==r&&(o=(r=s).copy()).on(t,n),a.on=o}}function jm(e,t){var n=this._id;return arguments.length<2?Be(this.node(),n).on.on(e):this.each(qm(n,e,t))}function Wm(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Ym(){return this.on("end.remove",Wm(this._id))}function Gm(e){var t=this._name,n=this._id;typeof e!="function"&&(e=jn(e));for(var r=this._groups,o=r.length,i=new Array(o),a=0;a<o;++a)for(var s=r[a],l=s.length,c=i[a]=new Array(l),d,f,u=0;u<l;++u)(d=s[u])&&(f=e.call(d,d.__data__,u,s))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,dr(c[u],t,n,u,c,Be(d,n)));return new ot(i,this._parents,t,n)}function Xm(e){var t=this._name,n=this._id;typeof e!="function"&&(e=to(e));for(var r=this._groups,o=r.length,i=[],a=[],s=0;s<o;++s)for(var l=r[s],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),h,g=Be(d,n),b=0,v=u.length;b<v;++b)(h=u[b])&&dr(h,t,n,b,u,g);i.push(u),a.push(d)}return new ot(i,a,t,n)}var Zm=Nt.prototype.constructor;function Km(){return new Zm(this._groups,this._parents)}function Um(e,t){var n,r,o;return function(){var i=Et(this,e),a=(this.style.removeProperty(e),Et(this,e));return i===a?null:i===n&&a===r?o:o=t(n=i,r=a)}}function Es(e){return function(){this.style.removeProperty(e)}}function Qm(e,t,n){var r,o=n+"",i;return function(){var a=Et(this,e);return a===o?null:a===r?i:i=t(r=a,n)}}function Jm(e,t,n){var r,o,i;return function(){var a=Et(this,e),s=n(this),l=s+"";return s==null&&(l=s=(this.style.removeProperty(e),Et(this,e))),a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s))}}function ey(e,t){var n,r,o,i="style."+t,a="end."+i,s;return function(){var l=Ge(this,e),c=l.on,d=l.value[i]==null?s||(s=Es(t)):void 0;(c!==n||o!==d)&&(r=(n=c).copy()).on(a,o=d),l.on=r}}function ty(e,t,n){var r=(e+="")=="transform"?ds:_s;return t==null?this.styleTween(e,Um(e,r)).on("end.style."+e,Es(e)):typeof t=="function"?this.styleTween(e,Jm(e,r,Ro(this,"style."+e,t))).each(ey(this._id,e)):this.styleTween(e,Qm(e,r,t),n).on("end.style."+e,null)}function ny(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function ry(e,t,n){var r,o;function i(){var a=t.apply(this,arguments);return a!==o&&(r=(o=a)&&ny(e,a,n)),r}return i._value=t,i}function oy(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,ry(e,t,n??""))}function iy(e){return function(){this.textContent=e}}function ay(e){return function(){var t=e(this);this.textContent=t??""}}function sy(e){return this.tween("text",typeof e=="function"?ay(Ro(this,"text",e)):iy(e==null?"":e+""))}function ly(e){return function(t){this.textContent=e.call(this,t)}}function cy(e){var t,n;function r(){var o=e.apply(this,arguments);return o!==n&&(t=(n=o)&&ly(o)),t}return r._value=e,r}function dy(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,cy(e))}function uy(){for(var e=this._name,t=this._id,n=Ns(),r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)if(l=a[c]){var d=Be(l,t);dr(l,e,n,c,a,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new ot(r,this._parents,e,n)}function fy(){var e,t,n=this,r=n._id,o=n.size();return new Promise(function(i,a){var s={value:a},l={value:function(){--o===0&&i()}};n.each(function(){var c=Ge(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(l)),c.on=t}),o===0&&i()})}var hy=0;function ot(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function py(e){return Nt().transition(e)}function Ns(){return++hy}var rt=Nt.prototype;ot.prototype=py.prototype={constructor:ot,select:Gm,selectAll:Xm,selectChild:rt.selectChild,selectChildren:rt.selectChildren,filter:Vm,merge:Bm,selection:Km,transition:uy,call:rt.call,nodes:rt.nodes,node:rt.node,size:rt.size,empty:rt.empty,each:rt.each,on:jm,attr:Em,attrTween:Im,style:ty,styleTween:oy,text:sy,textTween:dy,remove:Ym,tween:ym,delay:Am,duration:Dm,ease:Lm,easeVarying:$m,end:fy,[Symbol.iterator]:rt[Symbol.iterator]};var gy={time:null,delay:0,duration:250,ease:vs};function my(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function yy(e){var t,n;e instanceof ot?(t=e._id,e=e._name):(t=Ns(),(n=gy).time=ar(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&dr(l,e,t,c,a,n||my(l,t));return new ot(r,this._parents,e,t)}Nt.prototype.interrupt=pm;Nt.prototype.transition=yy;var ur=e=>()=>e;function by(e,{sourceEvent:t,target:n,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function it(e,t,n){this.k=e,this.x=t,this.y=n}it.prototype={constructor:it,scale:function(e){return e===1?this:new it(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new it(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var Nn=new it(1,0,0);Do.prototype=it.prototype;function Do(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Nn;return e.__zoom}function zo(e){e.stopImmediatePropagation()}function En(e){e.preventDefault(),e.stopImmediatePropagation()}function vy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function wy(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ss(){return this.__zoom||Nn}function xy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function ky(){return navigator.maxTouchPoints||"ontouchstart"in this}function _y(e,t,n){var r=e.invertX(t[0][0])-n[0][0],o=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],a=e.invertY(t[1][1])-n[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function To(){var e=vy,t=wy,n=_y,r=xy,o=ky,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],s=250,l=Wt,c=_t("start","zoom","end"),d,f,u,h=500,g=150,b=0,v=10;function y(w){w.property("__zoom",Ss).on("wheel.zoom",A,{passive:!1}).on("mousedown.zoom",M).on("dblclick.zoom",B).filter(o).on("touchstart.zoom",L).on("touchmove.zoom",q).on("touchend.zoom touchcancel.zoom",H).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}y.transform=function(w,E,N,C){var R=w.selection?w.selection():w;R.property("__zoom",Ss),w!==R?x(w,E,N,C):R.interrupt().each(function(){k(this,arguments).event(C).start().zoom(null,typeof E=="function"?E.apply(this,arguments):E).end()})},y.scaleBy=function(w,E,N,C){y.scaleTo(w,function(){var R=this.__zoom.k,z=typeof E=="function"?E.apply(this,arguments):E;return R*z},N,C)},y.scaleTo=function(w,E,N,C){y.transform(w,function(){var R=t.apply(this,arguments),z=this.__zoom,V=N==null?p(R):typeof N=="function"?N.apply(this,arguments):N,$=z.invert(V),j=typeof E=="function"?E.apply(this,arguments):E;return n(m(_(z,j),V,$),R,a)},N,C)},y.translateBy=function(w,E,N,C){y.transform(w,function(){return n(this.__zoom.translate(typeof E=="function"?E.apply(this,arguments):E,typeof N=="function"?N.apply(this,arguments):N),t.apply(this,arguments),a)},null,C)},y.translateTo=function(w,E,N,C,R){y.transform(w,function(){var z=t.apply(this,arguments),V=this.__zoom,$=C==null?p(z):typeof C=="function"?C.apply(this,arguments):C;return n(Nn.translate($[0],$[1]).scale(V.k).translate(typeof E=="function"?-E.apply(this,arguments):-E,typeof N=="function"?-N.apply(this,arguments):-N),z,a)},C,R)};function _(w,E){return E=Math.max(i[0],Math.min(i[1],E)),E===w.k?w:new it(E,w.x,w.y)}function m(w,E,N){var C=E[0]-N[0]*w.k,R=E[1]-N[1]*w.k;return C===w.x&&R===w.y?w:new it(w.k,C,R)}function p(w){return[(+w[0][0]+ +w[1][0])/2,(+w[0][1]+ +w[1][1])/2]}function x(w,E,N,C){w.on("start.zoom",function(){k(this,arguments).event(C).start()}).on("interrupt.zoom end.zoom",function(){k(this,arguments).event(C).end()}).tween("zoom",function(){var R=this,z=arguments,V=k(R,z).event(C),$=t.apply(R,z),j=N==null?p($):typeof N=="function"?N.apply(R,z):N,J=Math.max($[1][0]-$[0][0],$[1][1]-$[0][1]),G=R.__zoom,ee=typeof E=="function"?E.apply(R,z):E,re=l(G.invert(j).concat(J/G.k),ee.invert(j).concat(J/ee.k));return function(U){if(U===1)U=ee;else{var T=re(U),Y=J/T[2];U=new it(Y,j[0]-T[0]*Y,j[1]-T[1]*Y)}V.zoom(null,U)}})}function k(w,E,N){return!N&&w.__zooming||new S(w,E)}function S(w,E){this.that=w,this.args=E,this.active=0,this.sourceEvent=null,this.extent=t.apply(w,E),this.taps=0}S.prototype={event:function(w){return w&&(this.sourceEvent=w),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(w,E){return this.mouse&&w!=="mouse"&&(this.mouse[1]=E.invert(this.mouse[0])),this.touch0&&w!=="touch"&&(this.touch0[1]=E.invert(this.touch0[0])),this.touch1&&w!=="touch"&&(this.touch1[1]=E.invert(this.touch1[0])),this.that.__zoom=E,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(w){var E=we(this.that).datum();c.call(w,this.that,new by(w,{sourceEvent:this.sourceEvent,target:y,transform:this.that.__zoom,dispatch:c}),E)}};function A(w,...E){if(!e.apply(this,arguments))return;var N=k(this,E).event(w),C=this.__zoom,R=Math.max(i[0],Math.min(i[1],C.k*Math.pow(2,r.apply(this,arguments)))),z=xe(w);if(N.wheel)(N.mouse[0][0]!==z[0]||N.mouse[0][1]!==z[1])&&(N.mouse[1]=C.invert(N.mouse[0]=z)),clearTimeout(N.wheel);else{if(C.k===R)return;N.mouse=[z,C.invert(z)],_n(this),N.start()}En(w),N.wheel=setTimeout(V,g),N.zoom("mouse",n(m(_(C,R),N.mouse[0],N.mouse[1]),N.extent,a));function V(){N.wheel=null,N.end()}}function M(w,...E){if(u||!e.apply(this,arguments))return;var N=w.currentTarget,C=k(this,E,!0).event(w),R=we(w.view).on("mousemove.zoom",j,!0).on("mouseup.zoom",J,!0),z=xe(w,N),V=w.clientX,$=w.clientY;ao(w.view),zo(w),C.mouse=[z,this.__zoom.invert(z)],_n(this),C.start();function j(G){if(En(G),!C.moved){var ee=G.clientX-V,re=G.clientY-$;C.moved=ee*ee+re*re>b}C.event(G).zoom("mouse",n(m(C.that.__zoom,C.mouse[0]=xe(G,N),C.mouse[1]),C.extent,a))}function J(G){R.on("mousemove.zoom mouseup.zoom",null),so(G.view,C.moved),En(G),C.event(G).end()}}function B(w,...E){if(e.apply(this,arguments)){var N=this.__zoom,C=xe(w.changedTouches?w.changedTouches[0]:w,this),R=N.invert(C),z=N.k*(w.shiftKey?.5:2),V=n(m(_(N,z),C,R),t.apply(this,E),a);En(w),s>0?we(this).transition().duration(s).call(x,V,C,w):we(this).call(y.transform,V,C,w)}}function L(w,...E){if(e.apply(this,arguments)){var N=w.touches,C=N.length,R=k(this,E,w.changedTouches.length===C).event(w),z,V,$,j;for(zo(w),V=0;V<C;++V)$=N[V],j=xe($,this),j=[j,this.__zoom.invert(j),$.identifier],R.touch0?!R.touch1&&R.touch0[2]!==j[2]&&(R.touch1=j,R.taps=0):(R.touch0=j,z=!0,R.taps=1+!!d);d&&(d=clearTimeout(d)),z&&(R.taps<2&&(f=j[0],d=setTimeout(function(){d=null},h)),_n(this),R.start())}}function q(w,...E){if(this.__zooming){var N=k(this,E).event(w),C=w.changedTouches,R=C.length,z,V,$,j;for(En(w),z=0;z<R;++z)V=C[z],$=xe(V,this),N.touch0&&N.touch0[2]===V.identifier?N.touch0[0]=$:N.touch1&&N.touch1[2]===V.identifier&&(N.touch1[0]=$);if(V=N.that.__zoom,N.touch1){var J=N.touch0[0],G=N.touch0[1],ee=N.touch1[0],re=N.touch1[1],U=(U=ee[0]-J[0])*U+(U=ee[1]-J[1])*U,T=(T=re[0]-G[0])*T+(T=re[1]-G[1])*T;V=_(V,Math.sqrt(U/T)),$=[(J[0]+ee[0])/2,(J[1]+ee[1])/2],j=[(G[0]+re[0])/2,(G[1]+re[1])/2]}else if(N.touch0)$=N.touch0[0],j=N.touch0[1];else return;N.zoom("touch",n(m(V,$,j),N.extent,a))}}function H(w,...E){if(this.__zooming){var N=k(this,E).event(w),C=w.changedTouches,R=C.length,z,V;for(zo(w),u&&clearTimeout(u),u=setTimeout(function(){u=null},h),z=0;z<R;++z)V=C[z],N.touch0&&N.touch0[2]===V.identifier?delete N.touch0:N.touch1&&N.touch1[2]===V.identifier&&delete N.touch1;if(N.touch1&&!N.touch0&&(N.touch0=N.touch1,delete N.touch1),N.touch0)N.touch0[1]=this.__zoom.invert(N.touch0[0]);else if(N.end(),N.taps===2&&(V=xe(V,this),Math.hypot(f[0]-V[0],f[1]-V[1])<v)){var $=we(this).on("dblclick.zoom");$&&$.apply(this,arguments)}}}return y.wheelDelta=function(w){return arguments.length?(r=typeof w=="function"?w:ur(+w),y):r},y.filter=function(w){return arguments.length?(e=typeof w=="function"?w:ur(!!w),y):e},y.touchable=function(w){return arguments.length?(o=typeof w=="function"?w:ur(!!w),y):o},y.extent=function(w){return arguments.length?(t=typeof w=="function"?w:ur([[+w[0][0],+w[0][1]],[+w[1][0],+w[1][1]]]),y):t},y.scaleExtent=function(w){return arguments.length?(i[0]=+w[0],i[1]=+w[1],y):[i[0],i[1]]},y.translateExtent=function(w){return arguments.length?(a[0][0]=+w[0][0],a[1][0]=+w[1][0],a[0][1]=+w[0][1],a[1][1]=+w[1][1],y):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},y.constrain=function(w){return arguments.length?(n=w,y):n},y.duration=function(w){return arguments.length?(s=+w,y):s},y.interpolate=function(w){return arguments.length?(l=w,y):l},y.on=function(){var w=c.on.apply(c,arguments);return w===c?y:w},y.clickDistance=function(w){return arguments.length?(b=(w=+w)*w,y):Math.sqrt(b)},y.tapDistance=function(w){return arguments.length?(v=+w,y):v},y}var Me={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:r}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},Ut=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Bo=["Enter"," ","Escape"],Fo={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},gt;(function(e){e.Strict="strict",e.Loose="loose"})(gt||(gt={}));var at;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(at||(at={}));var Pt;(function(e){e.Partial="partial",e.Full="full"})(Pt||(Pt={}));var qo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Xe;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Xe||(Xe={}));var Zt;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(Zt||(Zt={}));var X;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(X||(X={}));var Cs={[X.Left]:X.Right,[X.Right]:X.Left,[X.Top]:X.Bottom,[X.Bottom]:X.Top},jo=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Vs=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Wo=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Cn=(e,t=[0,0])=>{let{width:n,height:r}=Ae(e),o=e.origin??t,i=n*o[0],a=r*o[1];return{x:e.position.x-i,y:e.position.y-a}},Yo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,r=e.reduce((o,i)=>{let a=typeof i=="string",s=!t.nodeLookup&&!a?i:void 0;return t.nodeLookup&&(s=a?t.nodeLookup.get(i):Wo(i)?i:t.nodeLookup.get(i.id)),s?(n=!0,yr(o,pr(s,t.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?br(r):{x:0,y:0,width:0,height:0}},Qt=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(t.filter===void 0||t.filter(o))&&(n=yr(n,pr(o)),r=!0)}),r?br(n):{x:0,y:0,width:0,height:0}},gr=(e,t,[n,r,o]=[0,0,1],i=!1,a=!1)=>{let s=(t.x-n)/o,l=(t.y-r)/o,c=t.width/o,d=t.height/o,f=[];for(let u of e.values()){let{measured:h,selectable:g=!0,hidden:b=!1}=u;if(a&&!g||b)continue;let v=h.width??u.width??u.initialWidth??0,y=h.height??u.height??u.initialHeight??0,{x:_,y:m}=u.internals.positionAbsolute,p=Ws(s,l,c,d,_,m,v,y),x=v*y,k=i&&p>0;(!u.internals.handleBounds||k||p>=x||u.dragging)&&f.push(u)}return f},Bs=(e,t)=>{let n=new Set;return e.forEach(r=>{n.add(r.id)}),t.filter(r=>n.has(r.source)||n.has(r.target))};function Ey(e,t){let n=new Map,r=t?.nodes?new Set(t.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(t?.includeHiddenNodes){let{width:a,height:s}=Ae(o);i=a>0&&s>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&n.set(o.id,o)}),n}async function Fs({nodes:e,width:t,height:n,panZoom:r,minZoom:o,maxZoom:i},a){if(e.size===0)return!0;let s=Ey(e,a),l=Qt(s),c=In(l,t,n,a?.minZoom??o,a?.maxZoom??i,a?.padding??.1);return await r.setViewport(c,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function Go({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let a=n.get(e),s=a.parentId?n.get(a.parentId):void 0,{x:l,y:c}=s?s.internals.positionAbsolute:{x:0,y:0},d=a.origin??r,f=a.extent||o;if(a.extent==="parent"&&!a.expandParent)if(!s)i?.("005",Me.error005());else{let{width:h,height:g}=Ae(s);h&&g&&(f=[[l,c],[l+h,c+g]])}else s&&zt(a.extent)&&(f=[[a.extent[0][0]+l,a.extent[0][1]+c],[a.extent[1][0]+l,a.extent[1][1]+c]]);let u=zt(f)?At(t,f,a.measured):t;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",Me.error015()),{position:{x:u.x-l+(a.measured.width??0)*d[0],y:u.y-c+(a.measured.height??0)*d[1]},positionAbsolute:u}}async function qs({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:r,onBeforeDelete:o}){let i=new Set(e.map(u=>u.id)),a=[];for(let u of n){if(u.deletable===!1)continue;let h=i.has(u.id),g=!h&&u.parentId&&a.find(b=>b.id===u.parentId);(h||g)&&a.push(u)}let s=new Set(t.map(u=>u.id)),l=r.filter(u=>u.deletable!==!1),d=Bs(a,l);for(let u of l)s.has(u.id)&&!d.find(g=>g.id===u.id)&&d.push(u);if(!o)return{edges:d,nodes:a};let f=await o({nodes:a,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:a}:{edges:[],nodes:[]}:f}var Kt=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),At=(e={x:0,y:0},t,n)=>({x:Kt(e.x,t[0][0],t[1][0]-(n?.width??0)),y:Kt(e.y,t[0][1],t[1][1]-(n?.height??0))});function js(e,t,n){let{width:r,height:o}=Ae(n),{x:i,y:a}=n.internals.positionAbsolute;return At(e,[[i,a],[i+r,a+o]],t)}var Ms=(e,t,n)=>e<t?Kt(Math.abs(e-t),1,t)/t:e>n?-Kt(Math.abs(e-n),1,t)/t:0,mr=(e,t,n=15,r=40)=>{let o=Ms(e.x,r,t.width-r)*n,i=Ms(e.y,r,t.height-r)*n;return[o,i]},yr=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),Vo=({x:e,y:t,width:n,height:r})=>({x:e,y:t,x2:e+n,y2:t+r}),br=({x:e,y:t,x2:n,y2:r})=>({x:e,y:t,width:n-e,height:r-t}),Jt=(e,t=[0,0])=>{let{x:n,y:r}=Wo(e)?e.internals.positionAbsolute:Cn(e,t);return{x:n,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},pr=(e,t=[0,0])=>{let{x:n,y:r}=Wo(e)?e.internals.positionAbsolute:Cn(e,t);return{x:n,y:r,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},Xo=(e,t)=>br(yr(Vo(e),Vo(t))),Ws=(e,t,n,r,o,i,a,s)=>{let l=Math.max(0,Math.min(e+n,o+a)-Math.max(e,o)),c=Math.max(0,Math.min(t+r,i+s)-Math.max(t,i));return Math.ceil(l*c)},Mn=(e,t)=>Ws(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),Zo=e=>Oe(e.width)&&Oe(e.height)&&Oe(e.x)&&Oe(e.y),Oe=e=>!isNaN(e)&&isFinite(e),Ko=(e,t)=>(n,r)=>{},en=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),tn=({x:e,y:t},[n,r,o],i=!1,a=[1,1])=>{let s={x:(e-n)/o,y:(t-r)/o};return i?en(s,a):s},Rt=({x:e,y:t},[n,r,o])=>({x:e*o+n,y:t*o+r});function Xt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Ny(e,t,n){if(typeof e=="string"||typeof e=="number"){let r=Xt(e,n),o=Xt(e,t);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=Xt(e.top??e.y??0,n),o=Xt(e.bottom??e.y??0,n),i=Xt(e.left??e.x??0,t),a=Xt(e.right??e.x??0,t);return{top:r,right:a,bottom:o,left:i,x:i+a,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function Sy(e,t,n,r,o,i){let{x:a,y:s}=Rt(e,[t,n,r]),{x:l,y:c}=Rt({x:e.x+e.width,y:e.y+e.height},[t,n,r]),d=o-l,f=i-c;return{left:Math.floor(a),top:Math.floor(s),right:Math.floor(d),bottom:Math.floor(f)}}var In=(e,t,n,r,o,i)=>{let a=Ny(i,t,n),s=(t-a.x)/e.width,l=(n-a.y)/e.height,c=Math.min(s,l),d=Kt(c,r,o),f=e.x+e.width/2,u=e.y+e.height/2,h=t/2-f*d,g=n/2-u*d,b=Sy(e,h,g,d,t,n),v={left:Math.min(b.left-a.left,0),top:Math.min(b.top-a.top,0),right:Math.min(b.right-a.right,0),bottom:Math.min(b.bottom-a.bottom,0)};return{x:h-v.left+v.right,y:g-v.top+v.bottom,zoom:d}},nn=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function zt(e){return e!=null&&e!=="parent"}function Ae(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function Uo(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function Qo(e,t={width:0,height:0},n,r,o){let i={...e},a=r.get(n);if(a){let s=a.origin||o;i.x+=a.internals.positionAbsolute.x-(t.width??0)*s[0],i.y+=a.internals.positionAbsolute.y-(t.height??0)*s[1]}return i}function Jo(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function Ys(){let e,t;return{promise:new Promise((r,o)=>{e=r,t=o}),resolve:e,reject:t}}function Gs(e){return{...Fo,...e||{}}}function ei(e){return e===null?null:e?"valid":"invalid"}function Sn(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:r,containerBounds:o}){let{x:i,y:a}=Pe(e),s=tn({x:i-(o?.left??0),y:a-(o?.top??0)},r),{x:l,y:c}=n?en(s,t):s;return{xSnapped:l,ySnapped:c,...s}}var vr=e=>({width:e.offsetWidth,height:e.offsetHeight}),ti=e=>e?.getRootNode?.()||window?.document,Cy=["INPUT","SELECT","TEXTAREA"];function ni(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:Cy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var ri=e=>"clientX"in e,Pe=(e,t)=>{let n=ri(e),r=n?e.clientX:e.touches?.[0].clientX,o=n?e.clientY:e.touches?.[0].clientY;return{x:r-(t?.left??0),y:o-(t?.top??0)}},Is=(e,t,n,r,o)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let s=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:o,position:a.getAttribute("data-handlepos"),x:(s.left-n.left)/r,y:(s.top-n.top)/r,...vr(a)}})};function wr({sourceX:e,sourceY:t,targetX:n,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:a,targetControlY:s}){let l=e*.125+o*.375+a*.375+n*.125,c=t*.125+i*.375+s*.375+r*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function fr(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Os({pos:e,x1:t,y1:n,x2:r,y2:o,c:i}){switch(e){case X.Left:return[t-fr(t-r,i),n];case X.Right:return[t+fr(r-t,i),n];case X.Top:return[t,n-fr(n-o,i)];case X.Bottom:return[t,n+fr(o-n,i)]}}function xr({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,curvature:a=.25}){let[s,l]=Os({pos:n,x1:e,y1:t,x2:r,y2:o,c:a}),[c,d]=Os({pos:i,x1:r,y1:o,x2:e,y2:t,c:a}),[f,u,h,g]=wr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${s},${l} ${c},${d} ${r},${o}`,f,u,h,g]}function oi({sourceX:e,sourceY:t,targetX:n,targetY:r}){let o=Math.abs(n-e)/2,i=n<e?n+o:n-o,a=Math.abs(r-t)/2,s=r<t?r+a:r-a;return[i,s,o,a]}function Xs({sourceNode:e,targetNode:t,selected:n=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let a=o&&n?r+1e3:r,s=Math.max(e.parentId||o&&e.selected?e.internals.z:0,t.parentId||o&&t.selected?t.internals.z:0);return a+s}function Zs({sourceNode:e,targetNode:t,width:n,height:r,transform:o}){let i=yr(pr(e),pr(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-o[0]/o[2],y:-o[1]/o[2],width:n/o[2],height:r/o[2]};return Mn(a,br(i))>0}var My=({source:e,sourceHandle:t,target:n,targetHandle:r})=>`xy-edge__${e}${t||""}-${n}${r||""}`,Iy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),Ks=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Me.error006()),t;let r=n.getEdgeId||My,o;return jo(e)?o={...e}:o={...e,id:r(e)},Iy(o,t)?t:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,t.concat(o))};function kr({sourceX:e,sourceY:t,targetX:n,targetY:r}){let[o,i,a,s]=oi({sourceX:e,sourceY:t,targetX:n,targetY:r});return[`M ${e},${t}L ${n},${r}`,o,i,a,s]}var Ps={[X.Left]:{x:-1,y:0},[X.Right]:{x:1,y:0},[X.Top]:{x:0,y:-1},[X.Bottom]:{x:0,y:1}},Oy=({source:e,sourcePosition:t=X.Bottom,target:n})=>t===X.Left||t===X.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},As=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Py=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Ay({source:e,sourcePosition:t=X.Bottom,target:n,targetPosition:r=X.Top,center:o,offset:i,stepPosition:a}){let s=Ps[t],l=Ps[r],c={x:e.x+s.x*i,y:e.y+s.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=Oy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",h=f[u],g=[],b,v,y={x:0,y:0},_={x:0,y:0},[,,m,p]=oi({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(s[u]*l[u]===-1){u==="x"?(b=o.x??c.x+(d.x-c.x)*a,v=o.y??(c.y+d.y)/2):(b=o.x??(c.x+d.x)/2,v=o.y??c.y+(d.y-c.y)*a);let A=[{x:b,y:c.y},{x:b,y:d.y}],M=[{x:c.x,y:v},{x:d.x,y:v}];s[u]===h?g=u==="x"?A:M:g=u==="x"?M:A}else{let A=[{x:c.x,y:d.y}],M=[{x:d.x,y:c.y}];if(u==="x"?g=s.x===h?M:A:g=s.y===h?A:M,t===r){let w=Math.abs(e[u]-n[u]);if(w<=i){let E=Math.min(i-1,i-w);s[u]===h?y[u]=(c[u]>e[u]?-1:1)*E:_[u]=(d[u]>n[u]?-1:1)*E}}if(t!==r){let w=u==="x"?"y":"x",E=s[u]===l[w],N=c[w]>d[w],C=c[w]<d[w];(s[u]===1&&(!E&&N||E&&C)||s[u]!==1&&(!E&&C||E&&N))&&(g=u==="x"?A:M)}let B={x:c.x+y.x,y:c.y+y.y},L={x:d.x+_.x,y:d.y+_.y},q=Math.max(Math.abs(B.x-g[0].x),Math.abs(L.x-g[0].x)),H=Math.max(Math.abs(B.y-g[0].y),Math.abs(L.y-g[0].y));q>=H?(b=(B.x+L.x)/2,v=g[0].y):(b=g[0].x,v=(B.y+L.y)/2)}let x={x:c.x+y.x,y:c.y+y.y},k={x:d.x+_.x,y:d.y+_.y},S=[];for(let A of[e,x,...g,k,n]){let[M,B]=S.slice(-2);B&&Py(M,B,A)&&S.pop(),S.push(A)}return[S,b,v,m,p]}function Ry(e,t,n,r){let o=Math.min(As(e,t)/2,As(t,n)/2,r),{x:i,y:a}=t;if(e.x===i&&i===n.x||e.y===a&&a===n.y)return`L${i} ${a}`;if(e.y===a){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+o*c},${a}Q ${i},${a} ${i},${a+o*d}`}let s=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${a+o*l}Q ${i},${a} ${i+o*s},${a}`}function On({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,borderRadius:a=5,centerX:s,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,h,g,b]=Ay({source:{x:e,y:t},sourcePosition:n,target:{x:r,y:o},targetPosition:i,center:{x:s,y:l},offset:c,stepPosition:d}),v=`M${f[0].x} ${f[0].y}`;for(let y=1;y<f.length-1;y++)v+=Ry(f[y-1],f[y],f[y+1],a);return v+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[v,u,h,g,b]}function Rs(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function Us(e){let{sourceNode:t,targetNode:n}=e;if(!Rs(t)||!Rs(n))return null;let r=t.internals.handleBounds||zs(t.handles),o=n.internals.handleBounds||zs(n.handles),i=Ds(r?.source??[],e.sourceHandle),a=Ds(e.connectionMode===gt.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",Me.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let s=i?.position||X.Bottom,l=a?.position||X.Top,c=mt(t,i,s),d=mt(n,a,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:s,targetPosition:l}}function zs(e){if(!e)return null;let t=[],n=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?t.push(r):r.type==="target"&&n.push(r);return{source:t,target:n}}function mt(e,t,n=X.Left,r=!1){let o=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:a,height:s}=t??Ae(e);if(r)return{x:o+a/2,y:i+s/2};switch(t?.position??n){case X.Top:return{x:o+a/2,y:i};case X.Right:return{x:o+a,y:i+s/2};case X.Bottom:return{x:o+a/2,y:i+s};case X.Left:return{x:o,y:i+s/2}}}function Ds(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function _r(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function Qs(e,{id:t,defaultColor:n,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((a,s)=>([s.markerStart||r,s.markerEnd||o].forEach(l=>{if(l&&typeof l=="object"){let c=_r(l,t);i.has(c)||(a.push({id:c,color:l.color||n,...l}),i.add(c))}}),a),[]).sort((a,s)=>a.id.localeCompare(s.id))}var Js=1e3,zy=10,ii={nodeOrigin:[0,0],nodeExtent:Ut,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Dy={...ii,checkEquality:!0};function ai(e,t){let n={...e};for(let r in t)t[r]!==void 0&&(n[r]=t[r]);return n}function el(e,t,n){let r=ai(ii,n);for(let o of e.values())if(o.parentId)li(o,e,t,r);else{let i=Cn(o,r.nodeOrigin),a=zt(o.extent)?o.extent:r.nodeExtent,s=At(i,a,Ae(o));o.internals.positionAbsolute=s}}function Ty(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?n.push(i):o.type==="target"&&r.push(i)}return{source:n,target:r}}function si(e){return e==="manual"}function Er(e,t,n,r={}){let o=ai(Dy,r),i={i:0},a=new Map(t),s=o?.elevateNodesOnSelect&&!si(o.zIndexMode)?Js:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=a.get(d.id);if(o.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Cn(d,o.nodeOrigin),h=zt(d.extent)?d.extent:o.nodeExtent,g=At(u,h,Ae(d));f={...o.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:g,handleBounds:Ty(d,f),z:tl(d,s,o.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&li(f,t,n,r,i),c||=d.selected??!1}return{nodesInitialized:l,hasSelectedNodes:c}}function Ly(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function li(e,t,n,r,o){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:s,zIndexMode:l}=ai(ii,r),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Ly(e,n),o&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++o.i,d.internals.z=d.internals.z+o.i*zy),o&&d.internals.rootParentIndex!==void 0&&(o.i=d.internals.rootParentIndex);let f=i&&!si(l)?Js:0,{x:u,y:h,z:g}=Hy(e,d,a,s,f,l),{positionAbsolute:b}=e.internals,v=u!==b.x||h!==b.y;(v||g!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:v?{x:u,y:h}:b,z:g}})}function tl(e,t,n){let r=Oe(e.zIndex)?e.zIndex:0;return si(n)?r:r+(e.selected?t:0)}function Hy(e,t,n,r,o,i){let{x:a,y:s}=t.internals.positionAbsolute,l=Ae(e),c=Cn(e,n),d=zt(e.extent)?At(c,e.extent,l):c,f=At({x:a+d.x,y:s+d.y},r,l);e.extent==="parent"&&(f=js(f,l,t));let u=tl(e,o,i),h=t.internals.z??0;return{x:f.x,y:f.y,z:h>=u?h+1:u}}function Nr(e,t,n,r=[0,0]){let o=[],i=new Map;for(let a of e){let s=t.get(a.parentId);if(!s)continue;let l=i.get(a.parentId)?.expandedRect??Jt(s),c=Xo(l,a.rect);i.set(a.parentId,{expandedRect:c,parent:s})}return i.size>0&&i.forEach(({expandedRect:a,parent:s},l)=>{let c=s.internals.positionAbsolute,d=Ae(s),f=s.origin??r,u=a.x<c.x?Math.round(Math.abs(c.x-a.x)):0,h=a.y<c.y?Math.round(Math.abs(c.y-a.y)):0,g=Math.max(d.width,Math.round(a.width)),b=Math.max(d.height,Math.round(a.height)),v=(g-d.width)*f[0],y=(b-d.height)*f[1];(u>0||h>0||v||y)&&(o.push({id:l,type:"position",position:{x:s.position.x-u+v,y:s.position.y-h+y}}),n.get(l)?.forEach(_=>{e.some(m=>m.id===_.id)||o.push({id:_.id,type:"position",position:{x:_.position.x+u,y:_.position.y+h}})})),(d.width<a.width||d.height<a.height||u||h)&&o.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:g+(u?f[0]*u-v:0),height:b+(h?f[1]*h-y:0)}})}),o}function nl(e,t,n,r,o,i,a){let s=r?.querySelector(".xyflow__viewport"),l=!1;if(!s)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(s),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let h of e.values()){let g=t.get(h.id);if(!g)continue;if(g.hidden){t.set(g.id,{...g,internals:{...g.internals,handleBounds:void 0}}),l=!0;continue}let b=vr(h.nodeElement),v=g.measured.width!==b.width||g.measured.height!==b.height;if(!!(b.width&&b.height&&(v||!g.internals.handleBounds||h.force))){let _=h.nodeElement.getBoundingClientRect(),m=zt(g.extent)?g.extent:i,{positionAbsolute:p}=g.internals;if(g.parentId&&g.extent==="parent"){let k=t.get(g.parentId);k&&(p=js(p,b,k))}else m&&(p=At(p,m,b));let x={...g,measured:b,internals:{...g.internals,positionAbsolute:p,handleBounds:{source:Is("source",h.nodeElement,_,f,g.id),target:Is("target",h.nodeElement,_,f,g.id)}}};t.set(g.id,x),g.parentId&&li(x,t,n,{nodeOrigin:o,zIndexMode:a}),l=!0,v&&(c.push({id:g.id,type:"dimensions",dimensions:b}),g.expandParent&&g.parentId&&u.push({id:g.id,parentId:g.parentId,rect:Jt(x,o)}))}}if(u.length>0){let h=Nr(u,t,n,o);c.push(...h)}return{changes:c,updatedInternals:l}}async function rl({delta:e,panZoom:t,transform:n,translateExtent:r,width:o,height:i}){if(!t||!e.x&&!e.y)return!1;let a=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[o,i]],r);return!!a&&(a.x!==n[0]||a.y!==n[1]||a.k!==n[2])}function Ts(e,t,n,r,o,i){let a=o,s=r.get(a)||new Map;r.set(a,s.set(n,t)),a=`${o}-${e}`;let l=r.get(a)||new Map;if(r.set(a,l.set(n,t)),i){a=`${o}-${e}-${i}`;let c=r.get(a)||new Map;r.set(a,c.set(n,t))}}function ci(e,t,n){e.clear(),t.clear();for(let r of n){let{source:o,target:i,sourceHandle:a=null,targetHandle:s=null}=r,l={edgeId:r.id,source:o,target:i,sourceHandle:a,targetHandle:s},c=`${o}-${a}--${i}-${s}`,d=`${i}-${s}--${o}-${a}`;Ts("source",l,d,e,o,a),Ts("target",l,c,e,i,s),t.set(r.id,r)}}function ol(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:ol(n,t):!1}function Ls(e,t,n){let r=e;do{if(r?.matches?.(t))return!0;if(r===n)return!1;r=r?.parentElement}while(r);return!1}function $y(e,t,n,r,o){let i=new Map;for(let[a,s]of e)if((o?s.id===r:s.selected||s.id===r)&&(o||!s.parentId||!ol(s,e))&&(s.draggable||t&&typeof s.draggable>"u")){let c=e.get(a);c&&i.set(a,{id:a,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Lo({nodeId:e,dragItems:t,nodeLookup:n,dragging:r=!0}){let o=[];for(let[a,s]of t){let l=n.get(a)?.internals.userNode;l&&o.push({...l,position:s.position,dragging:r})}if(!e)return[o[0],o];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:r}:o[0],o]}function Vy({dragItems:e,snapGrid:t,x:n,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:n-o.distance.x,y:r-o.distance.y},a=en(i,t);return{x:a.x-i.x,y:a.y-i.y}}function il({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:r,onDragStop:o}){let i={x:null,y:null},a=0,s=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,h=!1,g=!1,b=null;function v({noDragClassName:_,handleSelector:m,domNode:p,isSelectable:x,nodeId:k,nodeClickDistance:S=0}){u=we(p);function A({x:q,y:H}){let{nodeLookup:w,nodeExtent:E,snapGrid:N,snapToGrid:C,nodeOrigin:R,onNodeDrag:z,onSelectionDrag:V,onError:$,updateNodePositions:j}=t();i={x:q,y:H};let J=!1,G=s.size>1,ee=G&&E?Vo(Qt(s)):null,re=G&&C?Vy({dragItems:s,snapGrid:N,x:q,y:H}):null;for(let[U,T]of s){if(!w.has(U))continue;let Y={x:q-T.distance.x,y:H-T.distance.y};C&&(Y=re?{x:Math.round(Y.x+re.x),y:Math.round(Y.y+re.y)}:en(Y,N));let ne=null;if(G&&E&&!T.extent&&ee){let{positionAbsolute:K}=T.internals,oe=K.x-ee.x+E[0][0],ie=K.x+T.measured.width-ee.x2+E[1][0],ce=K.y-ee.y+E[0][1],ve=K.y+T.measured.height-ee.y2+E[1][1];ne=[[oe,ce],[ie,ve]]}let{position:te,positionAbsolute:Z}=Go({nodeId:U,nextPosition:Y,nodeLookup:w,nodeExtent:ne||E,nodeOrigin:R,onError:$});J=J||T.position.x!==te.x||T.position.y!==te.y,T.position=te,T.internals.positionAbsolute=Z}if(g=g||J,!!J&&(j(s,!0),b&&(r||z||!k&&V))){let[U,T]=Lo({nodeId:k,dragItems:s,nodeLookup:w});r?.(b,s,U,T),z?.(b,U,T),k||V?.(b,T)}}async function M(){if(!d)return;let{transform:q,panBy:H,autoPanSpeed:w,autoPanOnNodeDrag:E}=t();if(!E){l=!1,cancelAnimationFrame(a);return}let[N,C]=mr(c,d,w);(N!==0||C!==0)&&(i.x=(i.x??0)-N/q[2],i.y=(i.y??0)-C/q[2],await H({x:N,y:C})&&A(i)),a=requestAnimationFrame(M)}function B(q){let{nodeLookup:H,multiSelectionActive:w,nodesDraggable:E,transform:N,snapGrid:C,snapToGrid:R,selectNodesOnDrag:z,onNodeDragStart:V,onSelectionDragStart:$,unselectNodesAndEdges:j}=t();f=!0;let J=!!k&&!w&&!H.get(k)?.selected;(!z||!x)&&!w&&k&&(H.get(k)?.selected||j()),x&&z&&k&&e?.(k);let G=Sn(q.sourceEvent,{transform:N,snapGrid:C,snapToGrid:R,containerBounds:d});if(i=G,s=$y(H,E,G,k,J),s.size>0&&(n||V||!k&&$)){let[ee,re]=Lo({nodeId:k,dragItems:s,nodeLookup:H});n?.(q.sourceEvent,s,ee,re),V?.(q.sourceEvent,ee,re),k||$?.(q.sourceEvent,re)}}let L=lo().clickDistance(S).on("start",q=>{let{domNode:H,nodeDragThreshold:w,transform:E,snapGrid:N,snapToGrid:C}=t();d=H?.getBoundingClientRect()||null,h=!1,g=!1,b=q.sourceEvent,w===0&&B(q),i=Sn(q.sourceEvent,{transform:E,snapGrid:N,snapToGrid:C,containerBounds:d}),c=Pe(q.sourceEvent,d)}).on("drag",q=>{let{autoPanOnNodeDrag:H,transform:w,snapGrid:E,snapToGrid:N,nodeDragThreshold:C,nodeLookup:R}=t(),z=Sn(q.sourceEvent,{transform:w,snapGrid:E,snapToGrid:N,containerBounds:d});if(b=q.sourceEvent,(q.sourceEvent.type==="touchmove"&&q.sourceEvent.touches.length>1||k&&!R.has(k))&&(h=!0),!h){if(!l&&H&&f&&(l=!0,M()),!f){let V=Pe(q.sourceEvent,d),$=V.x-c.x,j=V.y-c.y;Math.sqrt($*$+j*j)>C&&B(q)}(i.x!==z.xSnapped||i.y!==z.ySnapped)&&s&&f&&(c=Pe(q.sourceEvent,d),A(z))}}).on("end",q=>{if(!f||h){h&&s.size>0&&t().updateNodePositions(s,!1);return}if(l=!1,f=!1,cancelAnimationFrame(a),s.size>0){let{nodeLookup:H,updateNodePositions:w,onNodeDragStop:E,onSelectionDragStop:N}=t();if(g&&(w(s,!1),g=!1),o||E||!k&&N){let[C,R]=Lo({nodeId:k,dragItems:s,nodeLookup:H,dragging:!1});o?.(q.sourceEvent,s,C,R),E?.(q.sourceEvent,C,R),k||N?.(q.sourceEvent,R)}}}).filter(q=>{let H=q.target;return!q.button&&(!_||!Ls(H,`.${_}`,p))&&(!m||Ls(H,m,p))});u.call(L)}function y(){u?.on(".drag",null)}return{update:v,destroy:y}}function By(e,t,n){let r=[],o={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())Mn(o,Jt(i))>0&&r.push(i);return r}var Fy=250;function qy(e,t,n,r){let o=[],i=1/0,a=By(e,n,t+Fy);for(let s of a){let l=[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]];for(let c of l){if(r.nodeId===c.nodeId&&r.type===c.type&&r.id===c.id)continue;let{x:d,y:f}=mt(s,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(o=[{...c,x:d,y:f}],i=u):u===i&&o.push({...c,x:d,y:f}))}}if(!o.length)return null;if(o.length>1){let s=r.type==="source"?"target":"source";return o.find(l=>l.type===s)??o[0]}return o[0]}function al(e,t,n,r,o,i=!1){let a=r.get(e);if(!a)return null;let s=o==="strict"?a.internals.handleBounds?.[t]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],l=(n?s?.find(c=>c.id===n):s?.[0])??null;return l&&i?{...l,...mt(a,l,l.position,!0)}:l}function sl(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function jy(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var ll=()=>!0;function Wy(e,{connectionMode:t,connectionRadius:n,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:a,domNode:s,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:h,onConnectStart:g,onConnect:b,onConnectEnd:v,isValidConnection:y=ll,onReconnectEnd:_,updateConnection:m,getTransform:p,getFromHandle:x,autoPanSpeed:k,dragThreshold:S=1,handleDomNode:A}){let M=ti(e.target),B=0,L,{x:q,y:H}=Pe(e),w=sl(i,A),E=s?.getBoundingClientRect(),N=!1;if(!E||!w)return;let C=al(o,w,r,l,t);if(!C)return;let R=Pe(e,E),z=!1,V=null,$=!1,j=null;function J(){if(!d||!E)return;let[te,Z]=mr(R,E,k);u({x:te,y:Z}),B=requestAnimationFrame(J)}let G={...C,nodeId:o,type:w,position:C.position},ee=l.get(o),U={inProgress:!0,isValid:null,from:mt(ee,G,X.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ee,to:R,toHandle:null,toPosition:Cs[G.position],toNode:null,pointer:R};function T(){N=!0,m(U),g?.(e,{nodeId:o,handleId:r,handleType:w})}S===0&&T();function Y(te){if(!N){let{x:ve,y:Ke}=Pe(te),Fe=ve-q,qe=Ke-H;if(!(Fe*Fe+qe*qe>S*S))return;T()}if(!x()||!G){ne(te);return}let Z=p();R=Pe(te,E),L=qy(tn(R,Z,!1,[1,1]),n,l,G),z||(J(),z=!0);let K=cl(te,{handle:L,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:a?"target":"source",isValidConnection:y,doc:M,lib:c,flowId:f,nodeLookup:l});j=K.handleDomNode,V=K.connection,$=jy(!!L,K.isValid);let oe=l.get(o),ie=oe?mt(oe,G,X.Left,!0):U.from,ce={...U,from:ie,isValid:$,to:K.toHandle&&$?Rt({x:K.toHandle.x,y:K.toHandle.y},Z):R,toHandle:K.toHandle,toPosition:$&&K.toHandle?K.toHandle.position:Cs[G.position],toNode:K.toHandle?l.get(K.toHandle.nodeId):null,pointer:R};m(ce),U=ce}function ne(te){if(!("touches"in te&&te.touches.length>0)){if(N){(L||j)&&V&&$&&b?.(V);let{inProgress:Z,...K}=U,oe={...K,toPosition:U.toHandle?U.toPosition:null};v?.(te,oe),i&&_?.(te,oe)}h(),cancelAnimationFrame(B),z=!1,$=!1,V=null,j=null,M.removeEventListener("mousemove",Y),M.removeEventListener("mouseup",ne),M.removeEventListener("touchmove",Y),M.removeEventListener("touchend",ne)}}M.addEventListener("mousemove",Y),M.addEventListener("mouseup",ne),M.addEventListener("touchmove",Y),M.addEventListener("touchend",ne)}function cl(e,{handle:t,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:i,doc:a,lib:s,flowId:l,isValidConnection:c=ll,nodeLookup:d}){let f=i==="target",u=t?a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:h,y:g}=Pe(e),b=a.elementFromPoint(h,g),v=b?.classList.contains(`${s}-flow__handle`)?b:u,y={handleDomNode:v,isValid:!1,connection:null,toHandle:null};if(v){let _=sl(void 0,v),m=v.getAttribute("data-nodeid"),p=v.getAttribute("data-handleid"),x=v.classList.contains("connectable"),k=v.classList.contains("connectableend");if(!m||!_)return y;let S={source:f?m:r,sourceHandle:f?p:o,target:f?r:m,targetHandle:f?o:p};y.connection=S;let M=x&&k&&(n===gt.Strict?f&&_==="source"||!f&&_==="target":m!==r||p!==o);y.isValid=M&&c(S),y.toHandle=al(m,_,p,d,n,!0)}return y}var Sr={onPointerDown:Wy,isValid:cl};function dl({domNode:e,panZoom:t,getTransform:n,getViewScale:r}){let o=we(e);function i({translateExtent:s,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:h=!1}){let g=m=>{if(m.sourceEvent.type!=="wheel"||!t)return;let p=n(),x=m.sourceEvent.ctrlKey&&nn()?10:1,k=-m.sourceEvent.deltaY*(m.sourceEvent.deltaMode===1?.05:m.sourceEvent.deltaMode?1:.002)*d,S=p[2]*Math.pow(2,k*x);t.scaleTo(S)},b=[0,0],v=m=>{(m.sourceEvent.type==="mousedown"||m.sourceEvent.type==="touchstart")&&(b=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY])},y=m=>{let p=n();if(m.sourceEvent.type!=="mousemove"&&m.sourceEvent.type!=="touchmove"||!t)return;let x=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY],k=[x[0]-b[0],x[1]-b[1]];b=x;let S=r()*Math.max(p[2],Math.log(p[2]))*(h?-1:1),A={x:p[0]-k[0]*S,y:p[1]-k[1]*S},M=[[0,0],[l,c]];t.setViewportConstrained({x:A.x,y:A.y,zoom:p[2]},M,s)},_=To().on("start",v).on("zoom",f?y:null).on("zoom.wheel",u?g:null);o.call(_,{})}function a(){o.on("zoom",null)}return{update:i,destroy:a,pointer:xe}}var Cr=e=>({x:e.x,y:e.y,zoom:e.k}),Ho=({x:e,y:t,zoom:n})=>Nn.translate(e,t).scale(n),pt=(e,t)=>e.target.closest(`.${t}`),ul=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),Yy=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,$o=(e,t=0,n=Yy,r=()=>{})=>{let o=typeof t=="number"&&t>0;return o||r(),o?e.transition().duration(t).ease(n).on("end",r):e},fl=e=>{let t=e.ctrlKey&&nn()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function Gy({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:s,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(pt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&a){let v=xe(d),y=fl(d),_=f*Math.pow(2,y);r.scaleTo(n,_,v,d);return}let u=d.deltaMode===1?20:1,h=o===at.Vertical?0:d.deltaX*u,g=o===at.Horizontal?0:d.deltaY*u;!nn()&&d.shiftKey&&o!==at.Vertical&&(h=d.deltaY*u,g=0),r.translateBy(n,-(h/f)*i,-(g/f)*i,{internal:!0});let b=Cr(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,b):(e.isPanScrolling=!0,s?.(d,b)),e.panScrollTimeout=setTimeout(()=>{c?.(d,b),e.isPanScrolling=!1},150)}}function Xy({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(r,o){let i=r.type==="wheel",a=!t&&i&&!r.ctrlKey,s=pt(r,e);if(r.ctrlKey&&i&&s&&r.preventDefault(),a||s)return null;r.preventDefault(),n.call(this,r,o)}}function Zy({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return r=>{if(r.sourceEvent?.internal)return;let o=Cr(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(r.sourceEvent,o)}}function Ky({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(n&&ul(t,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,Cr(i.transform))}}function Uy({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&ul(t,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let s=Cr(a.transform);e.prevViewport=s,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(a.sourceEvent,s)},n?150:0)}}}function Qy({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:s,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let h=t||n,g=r&&u.ctrlKey,b=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(pt(u,`${d}-flow__node`)||pt(u,`${d}-flow__edge`)||pt(u,`${d}-flow__selection`)||pt(u,`${d}-flow__nodesselection`)))return!0;if(!o&&!h&&!i&&!a&&!r||s||f&&!b||pt(u,l)&&b||pt(u,c)&&(!b||i&&b&&!t)||!r&&u.ctrlKey&&b)return!1;if(!r&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!h&&!i&&!g&&b||!o&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(o)&&!o.includes(u.button)&&u.type==="mousedown")return!1;let v=Array.isArray(o)&&o.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||b||e)&&v}}function hl({domNode:e,minZoom:t,maxZoom:n,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:s,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(H=>{let w=H[0];w?.contentRect&&(f=[[0,0],[w.contentRect.width,w.contentRect.height]])}):null;u?.observe(e);let h=To().extent(()=>f).scaleExtent([t,n]).translateExtent(r),g=we(e).call(h);p({x:o.x,y:o.y,zoom:Kt(o.zoom,t,n)},[[0,0],[d.width,d.height]],r);let b=g.on("wheel.zoom"),v=g.on("dblclick.zoom");h.wheelDelta(fl);async function y(H,w){return g?new Promise(E=>{h?.interpolate(w?.interpolate==="linear"?jt:Wt).transform($o(g,w?.duration,w?.ease,()=>E(!0)),H)}):!1}function _({noWheelClassName:H,noPanClassName:w,onPaneContextMenu:E,userSelectionActive:N,panOnScroll:C,panOnDrag:R,panOnScrollMode:z,panOnScrollSpeed:V,preventScrolling:$,zoomOnPinch:j,zoomOnScroll:J,zoomOnDoubleClick:G,panActivationKeyPressed:ee=!1,zoomActivationKeyPressed:re,lib:U,onTransformChange:T,connectionInProgress:Y,paneClickDistance:ne,selectionOnDrag:te}){N&&!c.isZoomingOrPanning&&h.on("zoom",null);let Z=C&&!re&&!N;h.clickDistance(te?1/0:!Oe(ne)||ne<0?0:ne);let K=Z?Gy({zoomPanValues:c,noWheelClassName:H,d3Selection:g,d3Zoom:h,panOnScrollMode:z,panOnScrollSpeed:V,zoomOnPinch:j,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:s}):Xy({noWheelClassName:H,preventScrolling:$,d3ZoomHandler:b});g.on("wheel.zoom",K,{passive:!1});let oe=Zy({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:a});h.on("start",oe);let ie=Ky({zoomPanValues:c,panOnDrag:R,onPaneContextMenu:!!E,onPanZoom:i,onTransformChange:T});h.on("zoom",ie);let ce=Uy({zoomPanValues:c,panOnDrag:R,panOnScroll:C,onPaneContextMenu:E,onPanZoomEnd:s,onDraggingChange:l});h.on("end",ce);let ve=Qy({panActivationKeyPressed:ee,zoomActivationKeyPressed:re,panOnDrag:R,zoomOnScroll:J,panOnScroll:C,zoomOnDoubleClick:G,zoomOnPinch:j,userSelectionActive:N,noPanClassName:w,noWheelClassName:H,lib:U,connectionInProgress:Y});h.filter(ve),G?g.on("dblclick.zoom",v):g.on("dblclick.zoom",null)}function m(){h.on("zoom",null),u?.disconnect()}async function p(H,w,E){let N=Ho(H),C=h?.constrain()(N,w,E);return C&&await y(C),C}async function x(H,w){let E=Ho(H);return await y(E,w),E}function k(H){if(g){let w=Ho(H),E=g.property("__zoom");(E.k!==H.zoom||E.x!==H.x||E.y!==H.y)&&h?.transform(g,w,null,{sync:!0})}}function S(){let H=g?Do(g.node()):{x:0,y:0,k:1};return{x:H.x,y:H.y,zoom:H.k}}async function A(H,w){return g?new Promise(E=>{h?.interpolate(w?.interpolate==="linear"?jt:Wt).scaleTo($o(g,w?.duration,w?.ease,()=>E(!0)),H)}):!1}async function M(H,w){return g?new Promise(E=>{h?.interpolate(w?.interpolate==="linear"?jt:Wt).scaleBy($o(g,w?.duration,w?.ease,()=>E(!0)),H)}):!1}function B(H){h?.scaleExtent(H)}function L(H){h?.translateExtent(H)}function q(H){let w=!Oe(H)||H<0?0:H;h?.clickDistance(w)}return{update:_,destroy:m,setViewport:x,setViewportConstrained:p,getViewport:S,scaleTo:A,scaleBy:M,setScaleExtent:B,setTranslateExtent:L,syncViewport:k,setClickDistance:q}}var yt;(function(e){e.Line="line",e.Handle="handle"})(yt||(yt={}));function Jy({width:e,prevWidth:t,height:n,prevHeight:r,affectsX:o,affectsY:i}){let a=e-t,s=n-r,l=[a>0?1:a<0?-1:0,s>0?1:s<0?-1:0];return a&&o&&(l[0]=l[0]*-1),s&&i&&(l[1]=l[1]*-1),l}function Hs(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:r,affectsY:o}}function ft(e,t){return Math.max(0,t-e)}function ht(e,t){return Math.max(0,e-t)}function hr(e,t,n){return Math.max(0,t-e,e-n)}function $s(e,t){return e?!t:t}function e0(e,t,n,r,o,i,a,s){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:h,ySnapped:g}=n,{minWidth:b,maxWidth:v,minHeight:y,maxHeight:_}=r,{x:m,y:p,width:x,height:k,aspectRatio:S}=e,A=Math.floor(d?h-e.pointerX:0),M=Math.floor(f?g-e.pointerY:0),B=x+(l?-A:A),L=k+(c?-M:M),q=-i[0]*x,H=-i[1]*k,w=hr(B,b,v),E=hr(L,y,_);if(a){let R=0,z=0;l&&A<0?R=ft(m+A+q,a[0][0]):!l&&A>0&&(R=ht(m+B+q,a[1][0])),c&&M<0?z=ft(p+M+H,a[0][1]):!c&&M>0&&(z=ht(p+L+H,a[1][1])),w=Math.max(w,R),E=Math.max(E,z)}if(s){let R=0,z=0;l&&A>0?R=ht(m+A,s[0][0]):!l&&A<0&&(R=ft(m+B,s[1][0])),c&&M>0?z=ht(p+M,s[0][1]):!c&&M<0&&(z=ft(p+L,s[1][1])),w=Math.max(w,R),E=Math.max(E,z)}if(o){if(d){let R=hr(B/S,y,_)*S;if(w=Math.max(w,R),a){let z=0;!l&&!c||l&&!c&&u?z=ht(p+H+B/S,a[1][1])*S:z=ft(p+H+(l?A:-A)/S,a[0][1])*S,w=Math.max(w,z)}if(s){let z=0;!l&&!c||l&&!c&&u?z=ft(p+B/S,s[1][1])*S:z=ht(p+(l?A:-A)/S,s[0][1])*S,w=Math.max(w,z)}}if(f){let R=hr(L*S,b,v)/S;if(E=Math.max(E,R),a){let z=0;!l&&!c||c&&!l&&u?z=ht(m+L*S+q,a[1][0])/S:z=ft(m+(c?M:-M)*S+q,a[0][0])/S,E=Math.max(E,z)}if(s){let z=0;!l&&!c||c&&!l&&u?z=ft(m+L*S,s[1][0])/S:z=ht(m+(c?M:-M)*S,s[0][0])/S,E=Math.max(E,z)}}}M=M+(M<0?E:-E),A=A+(A<0?w:-w),o&&(u?B>L*S?M=($s(l,c)?-A:A)/S:A=($s(l,c)?-M:M)*S:d?(M=A/S,c=l):(A=M*S,l=c));let N=l?m+A:m,C=c?p+M:p;return{width:x+(l?-A:A),height:k+(c?-M:M),x:i[0]*A*(l?-1:1)+N,y:i[1]*M*(c?-1:1)+C}}var pl={width:0,height:0,x:0,y:0},t0={...pl,pointerX:0,pointerY:0,aspectRatio:1};function n0(e,t,n){let r=t.position.x+e.position.x,o=t.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,s=n[0]*i,l=n[1]*a;return[[r-s,o-l],[r+i-s,o+a-l]]}function gl({domNode:e,nodeId:t,getStoreItems:n,onChange:r,onEnd:o}){let i=we(e),a={controlDirection:Hs("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function s({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:g,onResizeEnd:b,shouldResize:v}){let y={...pl},_={...t0};a={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:Hs(c)};let m,p=null,x=[],k,S,A,M=lo().on("start",B=>{let{nodeLookup:L,transform:q,snapGrid:H,snapToGrid:w,nodeOrigin:E,paneDomNode:N}=n();if(m=L.get(t),!m)return;p=N?.getBoundingClientRect()??null;let{xSnapped:C,ySnapped:R}=Sn(B.sourceEvent,{transform:q,snapGrid:H,snapToGrid:w,containerBounds:p});y={width:m.measured.width??0,height:m.measured.height??0,x:m.position.x??0,y:m.position.y??0},_={...y,pointerX:C,pointerY:R,aspectRatio:y.width/y.height},k=void 0,S=zt(m.extent)?m.extent:void 0,m.parentId&&(m.extent==="parent"||m.expandParent)&&(k=L.get(m.parentId)),k&&m.extent==="parent"&&(S=[[0,0],[k.measured.width,k.measured.height]]),x=[],A=void 0;for(let[z,V]of L)if(V.parentId===t&&(x.push({id:z,position:{...V.position},extent:V.extent}),V.extent==="parent"||V.expandParent)){let $=n0(V,m,V.origin??E);A?A=[[Math.min($[0][0],A[0][0]),Math.min($[0][1],A[0][1])],[Math.max($[1][0],A[1][0]),Math.max($[1][1],A[1][1])]]:A=$}h?.(B,{...y})}).on("drag",B=>{let{transform:L,snapGrid:q,snapToGrid:H,nodeOrigin:w}=n(),E=Sn(B.sourceEvent,{transform:L,snapGrid:q,snapToGrid:H,containerBounds:p}),N=[];if(!m)return;let{x:C,y:R,width:z,height:V}=y,$={},j=m.origin??w,{width:J,height:G,x:ee,y:re}=e0(_,a.controlDirection,E,a.boundaries,a.keepAspectRatio,j,S,A),U=J!==z,T=G!==V,Y=ee!==C&&U,ne=re!==R&&T;if(!Y&&!ne&&!U&&!T)return;let te={prevValues:{...y},startX:_.x,startY:_.y,childNodes:x.map(ie=>({...ie,position:{...ie.position}}))};if((Y||ne||j[0]===1||j[1]===1)&&($.x=Y?ee:y.x,$.y=ne?re:y.y,y.x=$.x,y.y=$.y,x.length>0)){let ie=ee-C,ce=re-R;for(let ve of x)ve.position={x:ve.position.x-ie+j[0]*(J-z),y:ve.position.y-ce+j[1]*(G-V)},N.push(ve)}if((U||T)&&($.width=U&&(!a.resizeDirection||a.resizeDirection==="horizontal")?J:y.width,$.height=T&&(!a.resizeDirection||a.resizeDirection==="vertical")?G:y.height,y.width=$.width,y.height=$.height),k&&m.expandParent){let ie=j[0]*($.width??0);$.x&&$.x<ie&&(y.x=ie,_.x=_.x-($.x-ie));let ce=j[1]*($.height??0);$.y&&$.y<ce&&(y.y=ce,_.y=_.y-($.y-ce))}let Z=Jy({width:y.width,prevWidth:z,height:y.height,prevHeight:V,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),K={...y,direction:Z};if(v?.(B,K)===!1){y=te.prevValues,_.x=te.startX,_.y=te.startY,x.forEach((ie,ce)=>{ie.position=te.childNodes[ce].position});return}g?.(B,K),r($,N)}).on("end",B=>{b?.(B,{...y}),o?.({...y})});i.call(M)}function l(){i.on(".drag",null)}return{update:s,destroy:l}}var Ml=Ie(require("react"),1),Il=Ie(_l(),1);var Nl={},El=e=>{let t,n=new Set,r=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let h=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(g=>g(t,h))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Nl.env?Nl.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(r,o,l);return l},Sl=e=>e?El(e):El;var{useDebugValue:w0}=Ml.default,{useSyncExternalStoreWithSelector:x0}=Il.default,k0=e=>e;function ui(e,t=k0,n){let r=x0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return w0(r),r}var Cl=(e,t)=>{let n=Sl(e),r=(o,i=t)=>ui(n,o,i);return Object.assign(r,n),r},Ol=(e,t)=>e?Cl(e,t):Cl;function he(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[r,o]of e)if(!Object.is(o,t.get(r)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n)if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.is(e[r],t[r]))return!1;return!0}var _0=require("react-dom"),Ar=(0,O.createContext)(null),E0=Ar.Provider,rc=Me.error001("react");function le(e,t){let n=(0,O.useContext)(Ar);if(n===null)throw new Error(rc);return ui(n,e,t)}function fe(){let e=(0,O.useContext)(Ar);if(e===null)throw new Error(rc);return(0,O.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var Pl={display:"none"},N0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},oc="react-flow__node-desc",ic="react-flow__edge-desc",S0="react-flow__aria-live",C0=e=>e.ariaLiveMessage,M0=e=>e.ariaLabelConfig;function I0({rfId:e}){let t=le(C0);return(0,I.jsx)("div",{id:`${S0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:N0,children:t})}function O0({rfId:e,disableKeyboardA11y:t}){let n=le(M0);return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("div",{id:`${oc}-${e}`,style:Pl,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,I.jsx)("div",{id:`${ic}-${e}`,style:Pl,children:n["edge.a11yDescription.default"]}),!t&&(0,I.jsx)(I0,{rfId:e})]})}var Rr=(0,O.forwardRef)(({position:e="top-left",children:t,className:n,style:r,...o},i)=>{let a=`${e}`.split("-");return(0,I.jsx)("div",{className:pe(["react-flow__panel",n,...a]),style:r,ref:i,...o,children:t})});Rr.displayName="Panel";var Al="https://reactflow.dev?utm_source=attribution";function P0({proOptions:e,position:t="bottom-right"}){return(0,O.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,I.jsx)(Rr,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Al}`,children:(0,I.jsx)("a",{href:Al,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var A0=e=>{let t=[],n=[];for(let[,r]of e.nodeLookup)r.selected&&t.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&n.push(r);return{selectedNodes:t,selectedEdges:n}},Ir=e=>e.id;function R0(e,t){return he(e.selectedNodes.map(Ir),t.selectedNodes.map(Ir))&&he(e.selectedEdges.map(Ir),t.selectedEdges.map(Ir))}function z0({onSelectionChange:e}){let t=fe(),{selectedNodes:n,selectedEdges:r}=le(A0,R0);return(0,O.useEffect)(()=>{let o={nodes:n,edges:r};e?.(o),t.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[n,r,e]),null}var D0=e=>!!e.onSelectionChangeHandlers;function T0({onSelectionChange:e}){let t=le(D0);return e||t?(0,I.jsx)(z0,{onSelectionChange:e}):null}var ac=[0,0],L0={x:0,y:0,zoom:1},H0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Rl=[...H0,"rfId"],$0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),zl={translateExtent:Ut,nodeOrigin:ac,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function V0(e){let{setNodes:t,setEdges:n,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:a,reset:s,setDefaultNodesAndEdges:l}=le($0,he),c=fe();(0,O.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=zl,s()}),[]);let d=(0,O.useRef)(zl);return(0,O.useEffect)(()=>{for(let f of Rl){let u=e[f],h=d.current[f];u!==h&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?r(u):f==="maxZoom"?o(u):f==="translateExtent"?i(u):f==="nodeExtent"?a(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:Gs(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Rl.map(f=>e[f])),null}function Dl(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function B0(e){let[t,n]=(0,O.useState)(e==="system"?null:e);return(0,O.useEffect)(()=>{if(e!=="system"){n(e);return}let r=Dl(),o=()=>n(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),t!==null?t:Dl()?.matches?"dark":"light"}var Tl=typeof document<"u"?document:null;function Pn(e=null,t={target:Tl,actInsideInputWithModifier:!0}){let[n,r]=(0,O.useState)(!1),o=(0,O.useRef)(!1),i=(0,O.useRef)(new Set([])),[a,s]=(0,O.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,O.useEffect)(()=>{let l=t?.target??Tl,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=h=>{if(o.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!o.current||o.current&&!c)&&ni(h))return!1;let b=Hl(h.code,s);if(i.current.add(h[b]),Ll(a,i.current,!1)){let v=h.composedPath?.()?.[0]||h.target,y=v?.nodeName==="BUTTON"||v?.nodeName==="A";t.preventDefault!==!1&&(o.current||!y)&&h.preventDefault(),r(!0)}},f=h=>{let g=Hl(h.code,s);Ll(a,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(h[g]),h.key==="Meta"&&i.current.clear(),o.current=!1},u=()=>{i.current.clear(),r(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,r]),n}function Ll(e,t,n){return e.filter(r=>n||r.length===t.size).some(r=>r.every(o=>t.has(o)))}function Hl(e,t){return t.includes(e)?"code":"key"}var F0=()=>{let e=fe();return(0,O.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[r,o,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:t.x??r,y:t.y??o,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,r]=e.getState().transform;return{x:t,y:n,zoom:r}},setCenter:async(t,n,r)=>e.getState().setCenter(t,n,r),fitBounds:async(t,n)=>{let{width:r,height:o,minZoom:i,maxZoom:a,panZoom:s}=e.getState(),l=In(t,r,o,i,a,n?.padding??.1);return s?(await s.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:a}=e.getState();if(!a)return t;let{x:s,y:l}=a.getBoundingClientRect(),c={x:t.x-s,y:t.y-l},d=n.snapGrid??o,f=n.snapToGrid??i;return tn(c,r,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:r}=e.getState();if(!r)return t;let{x:o,y:i}=r.getBoundingClientRect(),a=Rt(t,n);return{x:a.x+o,y:a.y+i}}}),[])};function sc(e,t){let n=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let a=r.get(i.id);a?a.push(i):r.set(i.id,[i])}for(let i of t){let a=r.get(i.id);if(!a){n.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){n.push({...a[0].item});continue}let s={...i};for(let l of a)q0(l,s);n.push(s)}return o.length&&o.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function q0(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function gi(e,t){return sc(e,t)}function j0(e,t){return sc(e,t)}function Dt(e,t){return{id:e,type:"select",selected:t}}function on(e,t=new Set){let n=[];for(let[r,o]of e){let i=t.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&n.push(Dt(o.id,i))}return n}function $l({items:e=[],lookup:t}){let n=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let a=t.get(i.id),s=a?.internals?.userNode??a;s!==void 0&&s!==i&&n.push({id:i.id,item:i,type:"replace"}),s===void 0&&n.push({item:i,type:"add",index:o})}for(let[o]of t)r.get(o)===void 0&&n.push({id:o,type:"remove"});return n}function Vl(e){return{id:e.id,type:"remove"}}var W0=Ko("React Flow","https://reactflow.dev/");function Y0(e,t,n={}){return Ks(e,t,{...n,onError:n.onError??W0})}var Bl=e=>Vs(e),G0=e=>jo(e);function lc(e){return(0,O.forwardRef)(e)}var cc=typeof window<"u"?O.useLayoutEffect:O.useEffect;function Fl(e){let[t,n]=(0,O.useState)(BigInt(0)),[r]=(0,O.useState)(()=>X0(()=>n(o=>o+BigInt(1))));return cc(()=>{let o=r.get();o.length&&(e(o),r.reset())},[t]),r}function X0(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var dc=(0,O.createContext)(null);function Z0({children:e}){let t=fe(),n=(0,O.useCallback)(s=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:h,onNodesChangeMiddlewareMap:g}=t.getState(),b=l;for(let y of s)b=typeof y=="function"?y(b):y;let v=$l({items:b,lookup:u});for(let y of g.values())v=y(v);d&&c(b),v.length>0?f?.(v):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:y,nodes:_,setNodes:m}=t.getState();y&&m(_)})},[]),r=Fl(n),o=(0,O.useCallback)(s=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),h=l;for(let g of s)h=typeof g=="function"?g(h):g;d?c(h):f&&f($l({items:h,lookup:u}))},[]),i=Fl(o),a=(0,O.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,I.jsx)(dc.Provider,{value:a,children:e})}function K0(){let e=(0,O.useContext)(dc);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var U0=e=>!!e.panZoom;function An(){let e=F0(),t=fe(),n=K0(),r=le(U0),o=(0,O.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),a=f=>{n.nodeQueue.push(f)},s=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState(),g=Bl(f)?f:u.get(f.id),b=g.parentId?Qo(g.position,g.measured,g.parentId,u,h):g.position,v={...g,position:b,width:g.measured?.width??g.width,height:g.measured?.height??g.height};return Jt(v,g.parentId?void 0:h)},c=(f,u,h={replace:!1})=>{a(g=>g.map(b=>{if(b.id===f){let v=typeof u=="function"?u(b):u;return h.replace&&Bl(v)?v:{...b,...v}}return b}))},d=(f,u,h={replace:!1})=>{s(g=>g.map(b=>{if(b.id===f){let v=typeof u=="function"?u(b):u;return h.replace&&G0(v)?v:{...b,...v}}return b}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:a,setEdges:s,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(h=>[...h,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(h=>[...h,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:h}=t.getState(),[g,b,v]=h;return{nodes:f.map(y=>({...y})),edges:u.map(y=>({...y})),viewport:{x:g,y:b,zoom:v}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:h,edges:g,onNodesDelete:b,onEdgesDelete:v,triggerNodeChanges:y,triggerEdgeChanges:_,onDelete:m,onBeforeDelete:p}=t.getState(),{nodes:x,edges:k}=await qs({nodesToRemove:f,edgesToRemove:u,nodes:h,edges:g,onBeforeDelete:p}),S=k.length>0,A=x.length>0;if(S){let M=k.map(Vl);v?.(k),_(M)}if(A){let M=x.map(Vl);b?.(x),y(M)}return(A||S)&&m?.({nodes:x,edges:k}),{deletedNodes:x,deletedEdges:k}},getIntersectingNodes:(f,u=!0,h)=>{let g=Zo(f),b=g?f:l(f),v=h!==void 0;if(!b)return[];let{nodeOrigin:y}=t.getState();return(h||t.getState().nodes).filter(_=>{let m=t.getState().nodeLookup.get(_.id);if(m&&!g&&(_.id===f.id||!m.internals.positionAbsolute))return!1;let p=Jt(v?_:m,y),x=Mn(p,b);return u&&x>0||x>=p.width*p.height||x>=b.width*b.height})},isNodeIntersecting:(f,u,h=!0)=>{let b=Zo(f)?f:l(f);if(!b)return!1;let v=Mn(b,u);return h&&v>0||v>=u.width*u.height||v>=b.width*b.height},updateNode:c,updateNodeData:(f,u,h={replace:!1})=>{c(f,g=>{let b=typeof u=="function"?u(g):u;return h.replace?{...g,data:b}:{...g,data:{...g.data,...b}}},h)},updateEdge:d,updateEdgeData:(f,u,h={replace:!1})=>{d(f,g=>{let b=typeof u=="function"?u(g):u;return h.replace?{...g,data:b}:{...g,data:{...g.data,...b}}},h)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState();return Yo(f,{nodeLookup:u,nodeOrigin:h})},getHandleConnections:({type:f,id:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??Ys();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(h=>[...h]),u.promise}}},[]);return(0,O.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var ql=e=>e.selected,Q0=typeof window<"u"?window:void 0;function J0({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=fe(),{deleteElements:r}=An(),o=Pn(e,{actInsideInputWithModifier:!1}),i=Pn(t,{target:Q0});(0,O.useEffect)(()=>{if(o){let{edges:a,nodes:s}=n.getState();r({nodes:s.filter(ql),edges:a.filter(ql)}),n.setState({nodesSelectionActive:!1})}},[o]),(0,O.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function eb(e){let t=fe();(0,O.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=vr(e.current);(r.height===0||r.width===0)&&t.getState().onError?.("004",Me.error004()),t.setState({width:r.width||500,height:r.height||500})};if(e.current){n(),window.addEventListener("resize",n);let r=new ResizeObserver(()=>n());return r.observe(e.current),()=>{window.removeEventListener("resize",n),r.disconnect()}}},[])}var zr={position:"absolute",width:"100%",height:"100%",top:0,left:0},tb=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function nb({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:a=at.Free,zoomOnDoubleClick:s=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:h,preventScrolling:g=!0,children:b,noWheelClassName:v,noPanClassName:y,onViewportChange:_,isControlledViewport:m,paneClickDistance:p,selectionOnDrag:x}){let k=fe(),S=(0,O.useRef)(null),{userSelectionActive:A,lib:M,connectionInProgress:B}=le(tb,he),L=Pn(h),q=(0,O.useRef)();eb(S);let H=(0,O.useCallback)(w=>{_?.({x:w[0],y:w[1],zoom:w[2]}),m||k.setState({transform:w})},[_,m]);return(0,O.useEffect)(()=>{if(S.current){q.current=hl({domNode:S.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:C=>k.setState(R=>R.paneDragging===C?R:{paneDragging:C}),onPanZoomStart:(C,R)=>{let{onViewportChangeStart:z,onMoveStart:V}=k.getState();V?.(C,R),z?.(R)},onPanZoom:(C,R)=>{let{onViewportChange:z,onMove:V}=k.getState();V?.(C,R),z?.(R)},onPanZoomEnd:(C,R)=>{let{onViewportChangeEnd:z,onMoveEnd:V}=k.getState();V?.(C,R),z?.(R)}});let{x:w,y:E,zoom:N}=q.current.getViewport();return k.setState({panZoom:q.current,transform:[w,E,N],domNode:S.current.closest(".react-flow")}),()=>{q.current?.destroy()}}},[]),(0,O.useEffect)(()=>{q.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:s,panOnDrag:l,zoomActivationKeyPressed:L,preventScrolling:g,noPanClassName:y,userSelectionActive:A,noWheelClassName:v,lib:M,onTransformChange:H,connectionInProgress:B,selectionOnDrag:x,paneClickDistance:p})},[e,t,n,r,o,i,a,s,l,L,g,y,A,v,M,H,B,x,p]),(0,I.jsx)("div",{className:"react-flow__renderer",ref:S,style:zr,children:b})}var rb=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function ob(){let{userSelectionActive:e,userSelectionRect:t}=le(rb,he);return e&&t?(0,I.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var fi=(e,t)=>n=>{n.target===t.current&&e?.(n)},ib=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function ab({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Pt.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:s,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:h,onPaneMouseLeave:g,children:b}){let v=(0,O.useRef)(0),y=fe(),{userSelectionActive:_,elementsSelectable:m,dragging:p,panBy:x,autoPanSpeed:k}=le(ib,he),S=m&&(e||_),A=(0,O.useRef)(null),M=(0,O.useRef)(),B=(0,O.useRef)(new Set),L=(0,O.useRef)(new Set),q=(0,O.useRef)(!1),H=(0,O.useRef)(!1),w=(0,O.useRef)({x:0,y:0}),E=(0,O.useRef)(!1),N=T=>{if(H.current||q.current||y.getState().connection.inProgress){H.current=!1,q.current=!1;return}let{connectionClickStartHandle:Y,connection:ne,onClickConnectEnd:te,resetSelectedElements:Z}=y.getState();if(Y){let K=structuredClone(ne);delete K.inProgress,K.toPosition=K.toHandle?K.toHandle.position:null,te?.(T.nativeEvent,K),y.setState({connectionClickStartHandle:null})}c?.(T),Z(),y.setState({nodesSelectionActive:!1})},C=T=>{if(Array.isArray(r)&&r?.includes(2)){T.preventDefault();return}d?.(T)},R=f?T=>f(T):void 0,z=T=>{H.current&&(T.stopPropagation(),H.current=!1)},V=T=>{if(T.pointerType==="touch"&&r!==!1&&!t)return;let{domNode:Y,transform:ne}=y.getState();if(M.current=Y?.getBoundingClientRect(),!M.current)return;let te=T.target===A.current;if(!te&&!!T.target.closest(".nokey")||!e||!(a&&te||t)||T.button!==0||!T.isPrimary)return;T.target?.setPointerCapture?.(T.pointerId),H.current=!1;let{x:oe,y:ie}=Pe(T.nativeEvent,M.current),ce=tn({x:oe,y:ie},ne);y.setState({userSelectionRect:{width:0,height:0,startX:ce.x,startY:ce.y,x:oe,y:ie}}),te||(T.stopPropagation(),T.preventDefault())};function $(T,Y){let{userSelectionRect:ne}=y.getState();if(!ne)return;let{transform:te,nodeLookup:Z,edgeLookup:K,connectionLookup:oe,triggerNodeChanges:ie,triggerEdgeChanges:ce,defaultEdgeOptions:ve}=y.getState(),Ke={x:ne.startX,y:ne.startY},{x:Fe,y:qe}=Rt(Ke,te),Ue={startX:Ke.x,startY:Ke.y,x:T<Fe?T:Fe,y:Y<qe?Y:qe,width:Math.abs(T-Fe),height:Math.abs(Y-qe)},ln=B.current,bt=L.current;B.current=new Set(gr(Z,Ue,te,n===Pt.Partial,!0).map(De=>De.id)),L.current=new Set;let vt=ve?.selectable??!0;for(let De of B.current){let Qe=oe.get(De);if(Qe)for(let{edgeId:Je}of Qe.values()){let wt=K.get(Je);wt&&(wt.selectable??vt)&&L.current.add(Je)}}if(!Jo(ln,B.current)){let De=on(Z,B.current);ie(De)}if(!Jo(bt,L.current)){let De=on(K,L.current);ce(De)}y.setState({userSelectionRect:Ue,userSelectionActive:!0,nodesSelectionActive:!1})}function j(){if(!o||!M.current)return;let[T,Y]=mr(w.current,M.current,k);x({x:T,y:Y}).then(ne=>{if(!H.current||!ne){v.current=requestAnimationFrame(j);return}let{x:te,y:Z}=w.current;$(te,Z),v.current=requestAnimationFrame(j)})}let J=()=>{cancelAnimationFrame(v.current),v.current=0,E.current=!1};(0,O.useEffect)(()=>()=>J(),[]);let G=T=>{let{userSelectionRect:Y,transform:ne,resetSelectedElements:te}=y.getState();if(!M.current||!Y)return;let{x:Z,y:K}=Pe(T.nativeEvent,M.current);w.current={x:Z,y:K};let oe=Rt({x:Y.startX,y:Y.startY},ne);if(!H.current){let ie=t?0:i;if(Math.hypot(Z-oe.x,K-oe.y)<=ie)return;te(),s?.(T)}H.current=!0,E.current||(j(),E.current=!0),$(Z,K)},ee=T=>{if(!S){T.target===A.current&&y.getState().connection.inProgress&&(q.current=!0);return}T.button===0&&(T.target?.releasePointerCapture?.(T.pointerId),!_&&T.target===A.current&&y.getState().userSelectionRect&&N?.(T),y.setState({userSelectionActive:!1,userSelectionRect:null}),H.current&&(l?.(T),y.setState({nodesSelectionActive:B.current.size>0})),J())},re=T=>{T.target?.releasePointerCapture?.(T.pointerId),J()},U=r===!0||Array.isArray(r)&&r.includes(0);return(0,I.jsxs)("div",{className:pe(["react-flow__pane",{draggable:U,dragging:p,selection:e}]),onClick:S?void 0:fi(N,A),onContextMenu:fi(C,A),onWheel:fi(R,A),onPointerEnter:S?void 0:u,onPointerMove:S?G:h,onPointerUp:ee,onPointerCancel:S?re:void 0,onPointerDownCapture:S?V:void 0,onClickCapture:S?z:void 0,onPointerLeave:g,ref:A,style:zr,children:[b,(0,I.jsx)(ob,{})]})}function pi({id:e,store:t,unselect:n=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:s,onError:l}=t.getState(),c=s.get(e);if(!c){l?.("012",Me.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&a)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function uc({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:a}){let s=fe(),[l,c]=(0,O.useState)(!1),d=(0,O.useRef)();return(0,O.useEffect)(()=>{if(!t)return d.current=il({getStoreItems:()=>s.getState(),onNodeMouseDown:f=>{pi({id:f,store:s,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,s,e]),(0,O.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:a})},[n,r,t,i,e,o,a]),l}var sb=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function fc(){let e=fe();return(0,O.useCallback)(n=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:a,onError:s,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=sb(a),h=o?i[0]:5,g=o?i[1]:5,b=n.direction.x*h*n.factor,v=n.direction.y*g*n.factor;for(let[,y]of c){if(!u(y))continue;let _={x:y.internals.positionAbsolute.x+b,y:y.internals.positionAbsolute.y+v};o&&(_=en(_,i));let{position:m,positionAbsolute:p}=Go({nodeId:y.id,nextPosition:_,nodeLookup:c,nodeExtent:r,nodeOrigin:d,onError:s});y.position=m,y.internals.positionAbsolute=p,f.set(y.id,y)}l(f)},[])}var mi=(0,O.createContext)(null),lb=mi.Provider;mi.Consumer;var hc=()=>(0,O.useContext)(mi),cb=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),pc=(0,O.createContext)(null);function db({children:e}){let t=le(cb,he);return(0,I.jsx)(pc.Provider,{value:t,children:e})}function ub(){let e=(0,O.useContext)(pc);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var fb={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},hb=(e,t,n)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:a}=r,{fromHandle:s,toHandle:l,isValid:c}=a;if(!s&&!o)return fb;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:s?.nodeId===e&&s?.id===t&&s?.type===n,connectingTo:d,clickConnecting:o?.nodeId===e&&o?.id===t&&o?.type===n,isPossibleEndHandle:i===gt.Strict?s?.type!==n:e!==s?.nodeId||t!==s?.id,connectionInProcess:!!s,clickConnectionInProcess:!!o,valid:d&&c}};function pb({type:e="source",position:t=X.Top,isValidConnection:n,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:a,onConnect:s,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},h){let g=a||null,b=e==="target",v=fe(),y=hc(),{connectOnClick:_,noPanClassName:m,rfId:p}=ub(),{connectingFrom:x,connectingTo:k,clickConnecting:S,isPossibleEndHandle:A,connectionInProcess:M,clickConnectionInProcess:B,valid:L}=le(hb(y,g,e),he);y||v.getState().onError?.("010",Me.error010());let q=E=>{let{defaultEdgeOptions:N,onConnect:C,hasDefaultEdges:R}=v.getState(),z={...N,...E};if(R){let{edges:V,setEdges:$,onError:j}=v.getState();$(Y0(z,V,{onError:j}))}C?.(z),s?.(z)},H=E=>{if(!y)return;let N=ri(E.nativeEvent);if(o&&(N&&E.button===0||!N)){let C=v.getState();Sr.onPointerDown(E.nativeEvent,{handleDomNode:E.currentTarget,autoPanOnConnect:C.autoPanOnConnect,connectionMode:C.connectionMode,connectionRadius:C.connectionRadius,domNode:C.domNode,nodeLookup:C.nodeLookup,lib:C.lib,isTarget:b,handleId:g,nodeId:y,flowId:C.rfId,panBy:C.panBy,cancelConnection:C.cancelConnection,onConnectStart:C.onConnectStart,onConnectEnd:(...R)=>v.getState().onConnectEnd?.(...R),updateConnection:C.updateConnection,onConnect:q,isValidConnection:n||((...R)=>v.getState().isValidConnection?.(...R)??!0),getTransform:()=>v.getState().transform,getFromHandle:()=>v.getState().connection.fromHandle,autoPanSpeed:C.autoPanSpeed,dragThreshold:C.connectionDragThreshold})}N?d?.(E):f?.(E)},w=E=>{let{onClickConnectStart:N,onClickConnectEnd:C,connectionClickStartHandle:R,connectionMode:z,isValidConnection:V,lib:$,rfId:j,nodeLookup:J,connection:G}=v.getState();if(!y||!R&&!o)return;if(!R){N?.(E.nativeEvent,{nodeId:y,handleId:g,handleType:e}),v.setState({connectionClickStartHandle:{nodeId:y,type:e,id:g}});return}let ee=ti(E.target),re=n||V,{connection:U,isValid:T}=Sr.isValid(E.nativeEvent,{handle:{nodeId:y,id:g,type:e},connectionMode:z,fromNodeId:R.nodeId,fromHandleId:R.id||null,fromType:R.type,isValidConnection:re,flowId:j,doc:ee,lib:$,nodeLookup:J});T&&U&&q(U);let Y=structuredClone(G);delete Y.inProgress,Y.toPosition=Y.toHandle?Y.toHandle.position:null,C?.(E,Y),v.setState({connectionClickStartHandle:null})};return(0,I.jsx)("div",{"data-handleid":g,"data-nodeid":y,"data-handlepos":t,"data-id":`${p}-${y}-${g}-${e}`,className:pe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",m,c,{source:!b,target:b,connectable:r,connectablestart:o,connectableend:i,clickconnecting:S,connectingfrom:x,connectingto:k,valid:L,connectionindicator:r&&(!M||A)&&(M||B?i:o)}]),onMouseDown:H,onTouchStart:H,onClick:_?w:void 0,ref:h,...u,children:l})}var st=(0,O.memo)(lc(pb));function gb({data:e,isConnectable:t,sourcePosition:n=X.Bottom}){return(0,I.jsxs)(I.Fragment,{children:[e?.label,(0,I.jsx)(st,{type:"source",position:n,isConnectable:t})]})}function mb({data:e,isConnectable:t,targetPosition:n=X.Top,sourcePosition:r=X.Bottom}){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(st,{type:"target",position:n,isConnectable:t}),e?.label,(0,I.jsx)(st,{type:"source",position:r,isConnectable:t})]})}function yb(){return null}function bb({data:e,isConnectable:t,targetPosition:n=X.Top}){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(st,{type:"target",position:n,isConnectable:t}),e?.label]})}var Pr={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},jl={input:gb,default:mb,output:bb,group:yb};function vb(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var wb=e=>{let{width:t,height:n,x:r,y:o}=Qt(e.nodeLookup,{filter:i=>!!i.selected});return{width:Oe(t)?t:null,height:Oe(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function xb({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let r=fe(),{width:o,height:i,transformString:a,userSelectionActive:s}=le(wb,he),l=fc(),c=(0,O.useRef)(null);(0,O.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!s&&o!==null&&i!==null;if(uc({nodeRef:c,disabled:!d}),!d)return null;let f=e?h=>{let g=r.getState().nodes.filter(b=>b.selected);e(h,g)}:void 0,u=h=>{Object.prototype.hasOwnProperty.call(Pr,h.key)&&(h.preventDefault(),l({direction:Pr[h.key],factor:h.shiftKey?4:1}))};return(0,I.jsx)("div",{className:pe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:a},children:(0,I.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:o,height:i}})})}var Wl=typeof window<"u"?window:void 0,kb=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function gc({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:s,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:g,panActivationKeyCode:b,zoomActivationKeyCode:v,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:m,panOnScroll:p,panOnScrollSpeed:x,panOnScrollMode:k,zoomOnDoubleClick:S,panOnDrag:A,autoPanOnSelection:M,defaultViewport:B,translateExtent:L,minZoom:q,maxZoom:H,preventScrolling:w,onSelectionContextMenu:E,noWheelClassName:N,noPanClassName:C,disableKeyboardA11y:R,onViewportChange:z,isControlledViewport:V}){let{nodesSelectionActive:$,userSelectionActive:j}=le(kb,he),J=Pn(c,{target:Wl}),G=Pn(b,{target:Wl}),ee=G||A,re=G||p,U=d&&ee!==!0,T=J||j||U;return J0({deleteKeyCode:l,multiSelectionKeyCode:g}),(0,I.jsx)(nb,{onPaneContextMenu:i,elementsSelectable:y,zoomOnScroll:_,zoomOnPinch:m,panOnScroll:re,panActivationKeyPressed:G,panOnScrollSpeed:x,panOnScrollMode:k,zoomOnDoubleClick:S,panOnDrag:!J&&ee,defaultViewport:B,translateExtent:L,minZoom:q,maxZoom:H,zoomActivationKeyCode:v,preventScrolling:w,noWheelClassName:N,noPanClassName:C,onViewportChange:z,isControlledViewport:V,paneClickDistance:s,selectionOnDrag:U,children:(0,I.jsxs)(ab,{onSelectionStart:u,onSelectionEnd:h,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ee,autoPanOnSelection:M,isSelecting:!!T,selectionMode:f,selectionKeyPressed:J,paneClickDistance:s,selectionOnDrag:U,children:[e,$&&(0,I.jsx)(xb,{onSelectionContextMenu:E,noPanClassName:C,disableKeyboardA11y:R})]})})}gc.displayName="FlowRenderer";var _b=(0,O.memo)(gc),Eb=e=>t=>e?gr(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function Nb(e){return le((0,O.useCallback)(Eb(e),[e]),he)}var Sb=e=>e.updateNodeInternals;function Cb(){let e=le(Sb),[t]=(0,O.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let r=new Map;n.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,O.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function Mb({node:e,nodeType:t,hasDimensions:n,resizeObserver:r}){let o=fe(),i=(0,O.useRef)(null),a=(0,O.useRef)(null),s=(0,O.useRef)(e.sourcePosition),l=(0,O.useRef)(e.targetPosition),c=(0,O.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,O.useEffect)(()=>{i.current&&!e.hidden&&(!d||a.current!==i.current)&&(a.current&&r?.unobserve(a.current),r?.observe(i.current),a.current=i.current)},[d,e.hidden]),(0,O.useEffect)(()=>()=>{a.current&&(r?.unobserve(a.current),a.current=null)},[]),(0,O.useEffect)(()=>{if(i.current){let f=c.current!==t,u=s.current!==e.sourcePosition,h=l.current!==e.targetPosition;(f||u||h)&&(c.current=t,s.current=e.sourcePosition,l.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function Ib({id:e,onClick:t,onMouseEnter:n,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:a,nodesDraggable:s,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:h,disableKeyboardA11y:g,rfId:b,nodeTypes:v,nodeClickDistance:y,onError:_}){let{node:m,internals:p,isParent:x}=le(T=>{let Y=T.nodeLookup.get(e),ne=T.parentLookup.has(e);return{node:Y,internals:Y.internals,isParent:ne}},he),k=m.type||"default",S=v?.[k]||jl[k];S===void 0&&(_?.("003",Me.error003(k)),k="default",S=v?.default||jl.default);let A=!!(m.draggable||s&&typeof m.draggable>"u"),M=!!(m.selectable||l&&typeof m.selectable>"u"),B=!!(m.connectable||c&&typeof m.connectable>"u"),L=!!(m.focusable||d&&typeof m.focusable>"u"),q=fe(),H=Uo(m),w=Mb({node:m,nodeType:k,hasDimensions:H,resizeObserver:f}),E=uc({nodeRef:w,disabled:m.hidden||!A,noDragClassName:u,handleSelector:m.dragHandle,nodeId:e,isSelectable:M,nodeClickDistance:y}),N=fc();if(m.hidden)return null;let C=Ae(m),R=vb(m),z=M||A||t||n||r||o,V=n?T=>n(T,{...p.userNode}):void 0,$=r?T=>r(T,{...p.userNode}):void 0,j=o?T=>o(T,{...p.userNode}):void 0,J=i?T=>i(T,{...p.userNode}):void 0,G=a?T=>a(T,{...p.userNode}):void 0,ee=T=>{let{selectNodesOnDrag:Y,nodeDragThreshold:ne}=q.getState();M&&(!Y||!A||ne>0)&&pi({id:e,store:q,nodeRef:w}),t&&t(T,{...p.userNode})},re=T=>{if(!(ni(T.nativeEvent)||g)){if(Bo.includes(T.key)&&M){let Y=T.key==="Escape";pi({id:e,store:q,unselect:Y,nodeRef:w})}else if(A&&m.selected&&Object.prototype.hasOwnProperty.call(Pr,T.key)){T.preventDefault();let{ariaLabelConfig:Y}=q.getState();q.setState({ariaLiveMessage:Y["node.a11yDescription.ariaLiveMessage"]({direction:T.key.replace("Arrow","").toLowerCase(),x:~~p.positionAbsolute.x,y:~~p.positionAbsolute.y})}),N({direction:Pr[T.key],factor:T.shiftKey?4:1})}}},U=()=>{if(g||!w.current?.matches(":focus-visible"))return;let{transform:T,width:Y,height:ne,autoPanOnNodeFocus:te,setCenter:Z}=q.getState();if(!te)return;gr(new Map([[e,m]]),{x:0,y:0,width:Y,height:ne},T,!0).length>0||Z(m.position.x+C.width/2,m.position.y+C.height/2,{zoom:T[2]})};return(0,I.jsx)("div",{className:pe(["react-flow__node",`react-flow__node-${k}`,{[h]:A},m.className,{selected:m.selected,selectable:M,parent:x,draggable:A,dragging:E}]),ref:w,style:{zIndex:p.z,transform:`translate(${p.positionAbsolute.x}px,${p.positionAbsolute.y}px)`,pointerEvents:z?"all":"none",visibility:H?"visible":"hidden",...m.style,...R},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:V,onMouseMove:$,onMouseLeave:j,onContextMenu:J,onClick:ee,onDoubleClick:G,onKeyDown:L?re:void 0,tabIndex:L?0:void 0,onFocus:L?U:void 0,role:m.ariaRole??(L?"group":void 0),"aria-roledescription":"node","aria-describedby":g?void 0:`${oc}-${b}`,"aria-label":m.ariaLabel,...m.domAttributes,children:(0,I.jsx)(lb,{value:e,children:(0,I.jsx)(S,{id:e,data:m.data,type:k,positionAbsoluteX:p.positionAbsolute.x,positionAbsoluteY:p.positionAbsolute.y,selected:m.selected??!1,selectable:M,draggable:A,deletable:m.deletable??!0,isConnectable:B,sourcePosition:m.sourcePosition,targetPosition:m.targetPosition,dragging:E,dragHandle:m.dragHandle,zIndex:p.z,parentId:m.parentId,...C})})})}var Ob=(0,O.memo)(Ib),Pb=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function mc(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,onError:o}=le(Pb,he),i=Nb(e.onlyRenderVisibleElements),a=Cb();return(0,I.jsx)("div",{className:"react-flow__nodes",style:zr,children:i.map(s=>(0,I.jsx)(Ob,{id:s,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},s))})}mc.displayName="NodeRenderer";var Ab=(0,O.memo)(mc);function Rb(e){return le((0,O.useCallback)(n=>{if(!e)return n.edges.map(o=>o.id);let r=[];if(n.width&&n.height)for(let o of n.edges){let i=n.nodeLookup.get(o.source),a=n.nodeLookup.get(o.target);i&&a&&Zs({sourceNode:i,targetNode:a,width:n.width,height:n.height,transform:n.transform})&&r.push(o.id)}return r},[e]),he)}var zb=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,I.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Db=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,I.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Yl={[Zt.Arrow]:zb,[Zt.ArrowClosed]:Db};function Tb(e){let t=fe();return(0,O.useMemo)(()=>Object.prototype.hasOwnProperty.call(Yl,e)?Yl[e]:(t.getState().onError?.("009",Me.error009(e)),null),[e])}var Lb=({id:e,type:t,color:n,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:s="auto-start-reverse"})=>{let l=Tb(t);return l?(0,I.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:s,refX:"0",refY:"0",children:(0,I.jsx)(l,{color:n,strokeWidth:a})}):null},yc=({defaultColor:e,rfId:t})=>{let n=le(i=>i.edges),r=le(i=>i.defaultEdgeOptions),o=(0,O.useMemo)(()=>Qs(n,{id:t,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[n,r,t,e]);return o.length?(0,I.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,I.jsx)("defs",{children:o.map(i=>(0,I.jsx)(Lb,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};yc.displayName="MarkerDefinitions";var Hb=(0,O.memo)(yc);function bc({x:e,y:t,label:n,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:s=2,children:l,className:c,...d}){let[f,u]=(0,O.useState)({x:1,y:0,width:0,height:0}),h=pe(["react-flow__edge-textwrapper",c]),g=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(g.current){let b=g.current.getBBox();u({x:b.x,y:b.y,width:b.width,height:b.height})}},[n]),n?(0,I.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:h,visibility:f.width?"visible":"hidden",...d,children:[o&&(0,I.jsx)("rect",{width:f.width+2*a[0],x:-a[0],y:-a[1],height:f.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:s,ry:s}),(0,I.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:g,style:r,children:n}),l]}):null}bc.displayName="EdgeText";var $b=(0,O.memo)(bc);function Dr({path:e,labelX:t,labelY:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)("path",{...d,d:e,fill:"none",className:pe(["react-flow__edge-path",d.className])}),c?(0,I.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,r&&Oe(t)&&Oe(n)?(0,I.jsx)($b,{x:t,y:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l}):null]})}function Gl({pos:e,x1:t,y1:n,x2:r,y2:o}){return e===X.Left||e===X.Right?[.5*(t+r),n]:[t,.5*(n+o)]}function vc({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top}){let[a,s]=Gl({pos:n,x1:e,y1:t,x2:r,y2:o}),[l,c]=Gl({pos:i,x1:r,y1:o,x2:e,y2:t}),[d,f,u,h]=wr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:a,sourceControlY:s,targetControlX:l,targetControlY:c});return[`M${e},${t} C${a},${s} ${l},${c} ${r},${o}`,d,f,u,h]}function wc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a,targetPosition:s,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:b,markerStart:v,interactionWidth:y})=>{let[_,m,p]=vc({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s}),x=e.isInternal?void 0:t;return(0,I.jsx)(Dr,{id:x,path:_,labelX:m,labelY:p,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:b,markerStart:v,interactionWidth:y})})}var Vb=wc({isInternal:!1}),xc=wc({isInternal:!0});Vb.displayName="SimpleBezierEdge";xc.displayName="SimpleBezierEdgeInternal";function kc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:h=X.Bottom,targetPosition:g=X.Top,markerEnd:b,markerStart:v,pathOptions:y,interactionWidth:_})=>{let[m,p,x]=On({sourceX:n,sourceY:r,sourcePosition:h,targetX:o,targetY:i,targetPosition:g,borderRadius:y?.borderRadius,offset:y?.offset,stepPosition:y?.stepPosition}),k=e.isInternal?void 0:t;return(0,I.jsx)(Dr,{id:k,path:m,labelX:p,labelY:x,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:b,markerStart:v,interactionWidth:_})})}var _c=kc({isInternal:!1}),Ec=kc({isInternal:!0});_c.displayName="SmoothStepEdge";Ec.displayName="SmoothStepEdgeInternal";function Nc(e){return(0,O.memo)(({id:t,...n})=>{let r=e.isInternal?void 0:t;return(0,I.jsx)(_c,{...n,id:r,pathOptions:(0,O.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var Bb=Nc({isInternal:!1}),Sc=Nc({isInternal:!0});Bb.displayName="StepEdge";Sc.displayName="StepEdgeInternal";function Cc(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:g,interactionWidth:b})=>{let[v,y,_]=kr({sourceX:n,sourceY:r,targetX:o,targetY:i}),m=e.isInternal?void 0:t;return(0,I.jsx)(Dr,{id:m,path:v,labelX:y,labelY:_,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:g,interactionWidth:b})})}var Fb=Cc({isInternal:!1}),Mc=Cc({isInternal:!0});Fb.displayName="StraightEdge";Mc.displayName="StraightEdgeInternal";function Ic(e){return(0,O.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a=X.Bottom,targetPosition:s=X.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:b,markerStart:v,pathOptions:y,interactionWidth:_})=>{let[m,p,x]=xr({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s,curvature:y?.curvature}),k=e.isInternal?void 0:t;return(0,I.jsx)(Dr,{id:k,path:m,labelX:p,labelY:x,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:g,markerEnd:b,markerStart:v,interactionWidth:_})})}var qb=Ic({isInternal:!1}),Oc=Ic({isInternal:!0});qb.displayName="BezierEdge";Oc.displayName="BezierEdgeInternal";var Xl={default:Oc,straight:Mc,step:Sc,smoothstep:Ec,simplebezier:xc},Zl={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},jb=(e,t,n)=>n===X.Left?e-t:n===X.Right?e+t:e,Wb=(e,t,n)=>n===X.Top?e-t:n===X.Bottom?e+t:e,Kl="react-flow__edgeupdater";function Ul({position:e,centerX:t,centerY:n,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:a,type:s}){return(0,I.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:a,className:pe([Kl,`${Kl}-${s}`]),cx:jb(t,r,e),cy:Wb(n,r,e),r,stroke:"transparent",fill:"transparent"})}function Yb({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:r,sourceY:o,targetX:i,targetY:a,sourcePosition:s,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:h}){let g=fe(),b=(p,x)=>{if(p.button!==0)return;let{autoPanOnConnect:k,domNode:S,connectionMode:A,connectionRadius:M,lib:B,onConnectStart:L,cancelConnection:q,nodeLookup:H,rfId:w,panBy:E,updateConnection:N}=g.getState(),C=x.type==="target",R=($,j)=>{u(!1),f?.($,n,x.type,j)},z=$=>c?.(n,$),V=($,j)=>{u(!0),d?.(p,n,x.type),L?.($,j)};Sr.onPointerDown(p.nativeEvent,{autoPanOnConnect:k,connectionMode:A,connectionRadius:M,domNode:S,handleId:x.id,nodeId:x.nodeId,nodeLookup:H,isTarget:C,edgeUpdaterType:x.type,lib:B,flowId:w,cancelConnection:q,panBy:E,isValidConnection:(...$)=>g.getState().isValidConnection?.(...$)??!0,onConnect:z,onConnectStart:V,onConnectEnd:(...$)=>g.getState().onConnectEnd?.(...$),onReconnectEnd:R,updateConnection:N,getTransform:()=>g.getState().transform,getFromHandle:()=>g.getState().connection.fromHandle,dragThreshold:g.getState().connectionDragThreshold,handleDomNode:p.currentTarget})},v=p=>b(p,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),y=p=>b(p,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),_=()=>h(!0),m=()=>h(!1);return(0,I.jsxs)(I.Fragment,{children:[(e===!0||e==="source")&&(0,I.jsx)(Ul,{position:s,centerX:r,centerY:o,radius:t,onMouseDown:v,onMouseEnter:_,onMouseOut:m,type:"source"}),(e===!0||e==="target")&&(0,I.jsx)(Ul,{position:l,centerX:i,centerY:a,radius:t,onMouseDown:y,onMouseEnter:_,onMouseOut:m,type:"target"})]})}function Gb({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,rfId:g,edgeTypes:b,noPanClassName:v,onError:y,disableKeyboardA11y:_}){let m=le(Z=>Z.edgeLookup.get(e)),p=le(Z=>Z.defaultEdgeOptions);m=p?{...p,...m}:m;let x=m.type||"default",k=b?.[x]||Xl[x];k===void 0&&(y?.("011",Me.error011(x)),x="default",k=b?.default||Xl.default);let S=!!(m.focusable||t&&typeof m.focusable>"u"),A=typeof f<"u"&&(m.reconnectable||n&&typeof m.reconnectable>"u"),M=!!(m.selectable||r&&typeof m.selectable>"u"),B=(0,O.useRef)(null),[L,q]=(0,O.useState)(!1),[H,w]=(0,O.useState)(!1),E=fe(),{zIndex:N=m.zIndex,sourceX:C,sourceY:R,targetX:z,targetY:V,sourcePosition:$,targetPosition:j}=le((0,O.useCallback)(Z=>{let K=Z.nodeLookup.get(m.source),oe=Z.nodeLookup.get(m.target);if(!K||!oe)return Zl;let ie=Us({id:e,sourceNode:K,targetNode:oe,sourceHandle:m.sourceHandle||null,targetHandle:m.targetHandle||null,connectionMode:Z.connectionMode,onError:y}),ce=Xs({selected:m.selected,zIndex:m.zIndex,sourceNode:K,targetNode:oe,elevateOnSelect:Z.elevateEdgesOnSelect,zIndexMode:Z.zIndexMode});return{...ie||Zl,zIndex:ce}},[m.source,m.target,m.sourceHandle,m.targetHandle,m.selected,m.zIndex,y]),he),J=(0,O.useMemo)(()=>m.markerStart?`url('#${_r(m.markerStart,g)}')`:void 0,[m.markerStart,g]),G=(0,O.useMemo)(()=>m.markerEnd?`url('#${_r(m.markerEnd,g)}')`:void 0,[m.markerEnd,g]);if(m.hidden||C===null||R===null||z===null||V===null)return null;let ee=Z=>{let{addSelectedEdges:K,unselectNodesAndEdges:oe,multiSelectionActive:ie}=E.getState();M&&(E.setState({nodesSelectionActive:!1}),m.selected&&ie?(oe({nodes:[],edges:[m]}),B.current?.blur()):K([e])),o&&o(Z,m)},re=i?Z=>{i(Z,{...m})}:void 0,U=a?Z=>{a(Z,{...m})}:void 0,T=s?Z=>{s(Z,{...m})}:void 0,Y=l?Z=>{l(Z,{...m})}:void 0,ne=c?Z=>{c(Z,{...m})}:void 0,te=Z=>{if(!_&&Bo.includes(Z.key)&&M){let{unselectNodesAndEdges:K,addSelectedEdges:oe}=E.getState();Z.key==="Escape"?(B.current?.blur(),K({edges:[m]})):oe([e])}};return(0,I.jsx)("svg",{style:{zIndex:N},children:(0,I.jsxs)("g",{className:pe(["react-flow__edge",`react-flow__edge-${x}`,m.className,v,{selected:m.selected,animated:m.animated,inactive:!M&&!o,updating:L,selectable:M}]),onClick:ee,onDoubleClick:re,onContextMenu:U,onMouseEnter:T,onMouseMove:Y,onMouseLeave:ne,onKeyDown:S?te:void 0,tabIndex:S?0:void 0,role:m.ariaRole??(S?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":m.ariaLabel===null?void 0:m.ariaLabel||`Edge from ${m.source} to ${m.target}`,"aria-describedby":S?`${ic}-${g}`:void 0,ref:B,...m.domAttributes,children:[!H&&(0,I.jsx)(k,{id:e,source:m.source,target:m.target,type:m.type,selected:m.selected,animated:m.animated,selectable:M,deletable:m.deletable??!0,label:m.label,labelStyle:m.labelStyle,labelShowBg:m.labelShowBg,labelBgStyle:m.labelBgStyle,labelBgPadding:m.labelBgPadding,labelBgBorderRadius:m.labelBgBorderRadius,sourceX:C,sourceY:R,targetX:z,targetY:V,sourcePosition:$,targetPosition:j,data:m.data,style:m.style,sourceHandleId:m.sourceHandle,targetHandleId:m.targetHandle,markerStart:J,markerEnd:G,pathOptions:"pathOptions"in m?m.pathOptions:void 0,interactionWidth:m.interactionWidth}),A&&(0,I.jsx)(Yb,{edge:m,isReconnectable:A,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,sourceX:C,sourceY:R,targetX:z,targetY:V,sourcePosition:$,targetPosition:j,setUpdateHover:q,setReconnecting:w})]})})}var Xb=(0,O.memo)(Gb),Zb=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Pc({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:s,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:h,onReconnectEnd:g,disableKeyboardA11y:b}){let{edgesFocusable:v,edgesReconnectable:y,elementsSelectable:_,onError:m}=le(Zb,he),p=Rb(t);return(0,I.jsxs)("div",{className:"react-flow__edges",children:[(0,I.jsx)(Hb,{defaultColor:e,rfId:n}),p.map(x=>(0,I.jsx)(Xb,{id:x,edgesFocusable:v,edgesReconnectable:y,elementsSelectable:_,noPanClassName:o,onReconnect:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:h,onReconnectEnd:g,rfId:n,onError:m,edgeTypes:r,disableKeyboardA11y:b},x))]})}Pc.displayName="EdgeRenderer";var Kb=(0,O.memo)(Pc),Ql=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function Ub({children:e}){let t=fe(),n=(0,O.useRef)(null),[r]=(0,O.useState)(()=>t.getState().transform);return cc(()=>{let o=null,i=()=>{let a=t.getState().transform;o&&a[0]===o[0]&&a[1]===o[1]&&a[2]===o[2]||(o=a,n.current&&(n.current.style.transform=Ql(a)))};return i(),t.subscribe(i)},[t]),(0,I.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:Ql(r)},children:e})}function Qb(e){let t=An(),n=(0,O.useRef)(!1);(0,O.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Jb=e=>e.panZoom?.syncViewport;function ev(e){let t=le(Jb),n=fe();return(0,O.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function Jl(e){return e.connection.inProgress?{...e.connection,to:tn(e.connection.to,e.transform)}:{...e.connection}}function tv(e){return e?n=>{let r=Jl(n);return e(r)}:Jl}function nv(e){let t=tv(e);return le(t,he)}var rv=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function ov({containerStyle:e,style:t,type:n,component:r}){let{nodesConnectable:o,width:i,height:a,isValid:s,inProgress:l}=le(rv,he);return!(i&&o&&l)?null:(0,I.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,I.jsx)("g",{className:pe(["react-flow__connection",ei(s)]),children:(0,I.jsx)(Ac,{style:t,type:n,CustomComponent:r,isValid:s})})})}var Ac=({style:e,type:t=Xe.Bezier,CustomComponent:n,isValid:r})=>{let{inProgress:o,from:i,fromNode:a,fromHandle:s,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:h}=nv();if(!o)return;if(n)return(0,I.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:a,fromHandle:s,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:ei(r),toNode:d,toHandle:f,pointer:h});let g="",b={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Xe.Bezier:[g]=xr(b);break;case Xe.SimpleBezier:[g]=vc(b);break;case Xe.Step:[g]=On({...b,borderRadius:0});break;case Xe.SmoothStep:[g]=On(b);break;default:[g]=kr(b)}return(0,I.jsx)("path",{d:g,fill:"none",className:"react-flow__connection-path",style:e})};Ac.displayName="ConnectionLine";var iv={};function ec(e=iv){let t=(0,O.useRef)(e),n=fe();(0,O.useEffect)(()=>{},[e])}function av(){let e=fe(),t=(0,O.useRef)(!1);(0,O.useEffect)(()=>{},[])}function Rc({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:h,connectionLineType:g,connectionLineStyle:b,connectionLineComponent:v,connectionLineContainerStyle:y,selectionKeyCode:_,selectionOnDrag:m,selectionMode:p,multiSelectionKeyCode:x,panActivationKeyCode:k,zoomActivationKeyCode:S,deleteKeyCode:A,onlyRenderVisibleElements:M,elementsSelectable:B,defaultViewport:L,translateExtent:q,minZoom:H,maxZoom:w,preventScrolling:E,defaultMarkerColor:N,zoomOnScroll:C,zoomOnPinch:R,panOnScroll:z,panOnScrollSpeed:V,panOnScrollMode:$,zoomOnDoubleClick:j,panOnDrag:J,autoPanOnSelection:G,onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:T,onPaneScroll:Y,onPaneContextMenu:ne,paneClickDistance:te,nodeClickDistance:Z,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:ve,onReconnect:Ke,onReconnectStart:Fe,onReconnectEnd:qe,noDragClassName:Ue,noWheelClassName:ln,noPanClassName:bt,disableKeyboardA11y:vt,nodeExtent:De,rfId:Qe,viewport:Je,onViewportChange:wt,nodesDraggable:Wr}){return ec(e),ec(t),av(),Qb(n),ev(Je),(0,I.jsx)(_b,{onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:T,onPaneContextMenu:ne,onPaneScroll:Y,paneClickDistance:te,deleteKeyCode:A,selectionKeyCode:_,selectionOnDrag:m,selectionMode:p,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:x,panActivationKeyCode:k,zoomActivationKeyCode:S,elementsSelectable:B,zoomOnScroll:C,zoomOnPinch:R,zoomOnDoubleClick:j,panOnScroll:z,panOnScrollSpeed:V,panOnScrollMode:$,panOnDrag:J,autoPanOnSelection:G,defaultViewport:L,translateExtent:q,minZoom:H,maxZoom:w,onSelectionContextMenu:f,preventScrolling:E,noDragClassName:Ue,noWheelClassName:ln,noPanClassName:bt,disableKeyboardA11y:vt,onViewportChange:wt,isControlledViewport:!!Je,children:(0,I.jsxs)(Ub,{children:[(0,I.jsx)(Kb,{edgeTypes:t,onEdgeClick:o,onEdgeDoubleClick:a,onReconnect:Ke,onReconnectStart:Fe,onReconnectEnd:qe,onlyRenderVisibleElements:M,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:ve,defaultMarkerColor:N,noPanClassName:bt,disableKeyboardA11y:vt,rfId:Qe}),(0,I.jsx)(ov,{style:b,type:g,component:v,containerStyle:y}),(0,I.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,I.jsx)(Ab,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Z,onlyRenderVisibleElements:M,noPanClassName:bt,noDragClassName:Ue,disableKeyboardA11y:vt,nodeExtent:De,rfId:Qe,nodesDraggable:Wr}),(0,I.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Rc.displayName="GraphView";var sv=(0,O.memo)(Rc),lv=Ko("React Flow","https://reactflow.dev/"),tc=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let h=new Map,g=new Map,b=new Map,v=new Map,y=r??t??[],_=n??e??[],m=d??[0,0],p=f??Ut;ci(b,v,y);let{nodesInitialized:x}=Er(_,h,g,{nodeOrigin:m,nodeExtent:p,zIndexMode:u}),k=[0,0,1];if(a&&o&&i){let S=Qt(h,{filter:L=>!!((L.width||L.initialWidth)&&(L.height||L.initialHeight))}),{x:A,y:M,zoom:B}=In(S,o,i,l,c,s?.padding??.1);k=[A,M,B]}return{rfId:"1",width:o??0,height:i??0,transform:k,nodes:_,nodesInitialized:x,nodeLookup:h,parentLookup:g,edges:y,edgeLookup:v,connectionLookup:b,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:Ut,nodeExtent:p,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:gt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:m,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:s,fitViewResolver:null,connection:{...qo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:lv,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Fo,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},cv=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Ol((h,g)=>{async function b(){let{nodeLookup:v,panZoom:y,fitViewOptions:_,fitViewResolver:m,width:p,height:x,minZoom:k,maxZoom:S}=g();y&&(await Fs({nodes:v,width:p,height:x,panZoom:y,minZoom:k,maxZoom:S},_),m?.resolve(!0),h({fitViewResolver:null}))}return{...tc({nodes:e,edges:t,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:r,zIndexMode:u}),setNodes:v=>{let{nodeLookup:y,parentLookup:_,nodeOrigin:m,nodeExtent:p,elevateNodesOnSelect:x,fitViewQueued:k,zIndexMode:S,nodesSelectionActive:A}=g(),{nodesInitialized:M,hasSelectedNodes:B}=Er(v,y,_,{nodeOrigin:m,nodeExtent:p,elevateNodesOnSelect:x,checkEquality:!0,zIndexMode:S}),L=A&&B;k&&M?(b(),h({nodes:v,nodesInitialized:M,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:L})):h({nodes:v,nodesInitialized:M,nodesSelectionActive:L})},setEdges:v=>{let{connectionLookup:y,edgeLookup:_}=g();ci(y,_,v),h({edges:v})},setDefaultNodesAndEdges:(v,y)=>{if(v){let{setNodes:_}=g();_(v),h({hasDefaultNodes:!0})}if(y){let{setEdges:_}=g();_(y),h({hasDefaultEdges:!0})}},updateNodeInternals:v=>{let{triggerNodeChanges:y,nodeLookup:_,parentLookup:m,domNode:p,nodeOrigin:x,nodeExtent:k,debug:S,fitViewQueued:A,zIndexMode:M}=g(),{changes:B,updatedInternals:L}=nl(v,_,m,p,x,k,M);L&&(el(_,m,{nodeOrigin:x,nodeExtent:k,zIndexMode:M}),A?(b(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),B?.length>0&&(S&&console.log("React Flow: trigger node changes",B),y?.(B)))},updateNodePositions:(v,y=!1)=>{let _=[],m=[],{nodeLookup:p,triggerNodeChanges:x,connection:k,updateConnection:S,onNodesChangeMiddlewareMap:A}=g();for(let[M,B]of v){let L=p.get(M),q=!!(L?.expandParent&&L?.parentId&&B?.position),H={id:M,type:"position",position:q?{x:Math.max(0,B.position.x),y:Math.max(0,B.position.y)}:B.position,dragging:y};if(L&&k.inProgress&&k.fromNode.id===L.id){let w=mt(L,k.fromHandle,X.Left,!0);S({...k,from:w})}q&&L.parentId&&_.push({id:M,parentId:L.parentId,rect:{...B.internals.positionAbsolute,width:B.measured.width??0,height:B.measured.height??0}}),m.push(H)}if(_.length>0){let{parentLookup:M,nodeOrigin:B}=g(),L=Nr(_,p,M,B);m.push(...L)}for(let M of A.values())m=M(m);x(m)},triggerNodeChanges:v=>{let{onNodesChange:y,setNodes:_,nodes:m,hasDefaultNodes:p,debug:x}=g();if(v?.length){if(p){let k=gi(v,m);_(k)}x&&console.log("React Flow: trigger node changes",v),y?.(v)}},triggerEdgeChanges:v=>{let{onEdgesChange:y,setEdges:_,edges:m,hasDefaultEdges:p,debug:x}=g();if(v?.length){if(p){let k=j0(v,m);_(k)}x&&console.log("React Flow: trigger edge changes",v),y?.(v)}},addSelectedNodes:v=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:m,triggerNodeChanges:p,triggerEdgeChanges:x}=g();if(y){let k=v.map(S=>Dt(S,!0));p(k);return}p(on(m,new Set([...v]))),x(on(_))},addSelectedEdges:v=>{let{multiSelectionActive:y,edgeLookup:_,nodeLookup:m,triggerNodeChanges:p,triggerEdgeChanges:x}=g();if(y){let k=v.map(S=>Dt(S,!0));x(k);return}x(on(_,new Set([...v]))),p(on(m,new Set))},unselectNodesAndEdges:({nodes:v,edges:y}={})=>{let{edges:_,nodes:m,nodeLookup:p,triggerNodeChanges:x,triggerEdgeChanges:k}=g(),S=v||m,A=y||_,M=[];for(let L of S)L.selected&&M.push(Dt(L.id,!1));let B=[];for(let L of A)L.selected&&B.push(Dt(L.id,!1));x(M),k(B)},setMinZoom:v=>{let{panZoom:y,maxZoom:_}=g();y?.setScaleExtent([v,_]),h({minZoom:v})},setMaxZoom:v=>{let{panZoom:y,minZoom:_}=g();y?.setScaleExtent([_,v]),h({maxZoom:v})},setTranslateExtent:v=>{g().panZoom?.setTranslateExtent(v),h({translateExtent:v})},resetSelectedElements:()=>{let{edges:v,nodes:y,triggerNodeChanges:_,triggerEdgeChanges:m,elementsSelectable:p}=g();if(!p)return;let x=y.reduce((S,A)=>A.selected?[...S,Dt(A.id,!1)]:S,[]),k=v.reduce((S,A)=>A.selected?[...S,Dt(A.id,!1)]:S,[]);_(x),m(k)},setNodeExtent:v=>{let{nodes:y,nodeLookup:_,parentLookup:m,nodeOrigin:p,elevateNodesOnSelect:x,nodeExtent:k,zIndexMode:S}=g();v[0][0]===k[0][0]&&v[0][1]===k[0][1]&&v[1][0]===k[1][0]&&v[1][1]===k[1][1]||(Er(y,_,m,{nodeOrigin:p,nodeExtent:v,elevateNodesOnSelect:x,checkEquality:!1,zIndexMode:S}),h({nodeExtent:v}))},panBy:v=>{let{transform:y,width:_,height:m,panZoom:p,translateExtent:x}=g();return rl({delta:v,panZoom:p,transform:y,translateExtent:x,width:_,height:m})},setCenter:async(v,y,_)=>{let{width:m,height:p,maxZoom:x,panZoom:k}=g();if(!k)return!1;let S=typeof _?.zoom<"u"?_.zoom:x;return await k.setViewport({x:m/2-v*S,y:p/2-y*S,zoom:S},{duration:_?.duration,ease:_?.ease,interpolate:_?.interpolate}),!0},cancelConnection:()=>{h({connection:{...qo}})},updateConnection:v=>{h({connection:v})},reset:()=>h({...tc()})}},Object.is);function yi({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:a,initialMaxZoom:s,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:h}){let[g]=(0,O.useState)(()=>cv({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:c,minZoom:a,maxZoom:s,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,I.jsx)(E0,{value:g,children:(0,I.jsx)(Z0,{children:(0,I.jsx)(db,{children:h})})})}function dv({children:e,nodes:t,edges:n,defaultNodes:r,defaultEdges:o,width:i,height:a,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h}){return(0,O.useContext)(Ar)?(0,I.jsx)(I.Fragment,{children:e}):(0,I.jsx)(yi,{initialNodes:t,initialEdges:n,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:a,fitView:s,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h,children:e})}var uv={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function fv({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:a,onNodeClick:s,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:h,onConnectStart:g,onConnectEnd:b,onClickConnectStart:v,onClickConnectEnd:y,onNodeMouseEnter:_,onNodeMouseMove:m,onNodeMouseLeave:p,onNodeContextMenu:x,onNodeDoubleClick:k,onNodeDragStart:S,onNodeDrag:A,onNodeDragStop:M,onNodesDelete:B,onEdgesDelete:L,onDelete:q,onSelectionChange:H,onSelectionDragStart:w,onSelectionDrag:E,onSelectionDragStop:N,onSelectionContextMenu:C,onSelectionStart:R,onSelectionEnd:z,onBeforeDelete:V,connectionMode:$,connectionLineType:j=Xe.Bezier,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,deleteKeyCode:re="Backspace",selectionKeyCode:U="Shift",selectionOnDrag:T=!1,selectionMode:Y=Pt.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:te=nn()?"Meta":"Control",zoomActivationKeyCode:Z=nn()?"Meta":"Control",snapToGrid:K,snapGrid:oe,onlyRenderVisibleElements:ie=!1,selectNodesOnDrag:ce,nodesDraggable:ve,autoPanOnNodeFocus:Ke,nodesConnectable:Fe,nodesFocusable:qe,nodeOrigin:Ue=ac,edgesFocusable:ln,edgesReconnectable:bt,elementsSelectable:vt=!0,defaultViewport:De=L0,minZoom:Qe=.5,maxZoom:Je=2,translateExtent:wt=Ut,preventScrolling:Wr=!0,nodeExtent:Yr,defaultMarkerColor:wf="#b1b1b7",zoomOnScroll:xf=!0,zoomOnPinch:kf=!0,panOnScroll:_f=!1,panOnScrollSpeed:Ef=.5,panOnScrollMode:Nf=at.Free,zoomOnDoubleClick:Sf=!0,panOnDrag:Cf=!0,onPaneClick:Mf,onPaneMouseEnter:If,onPaneMouseMove:Of,onPaneMouseLeave:Pf,onPaneScroll:Af,onPaneContextMenu:Rf,paneClickDistance:zf=1,nodeClickDistance:Df=0,children:Tf,onReconnect:Lf,onReconnectStart:Hf,onReconnectEnd:$f,onEdgeContextMenu:Vf,onEdgeDoubleClick:Bf,onEdgeMouseEnter:Ff,onEdgeMouseMove:qf,onEdgeMouseLeave:jf,reconnectRadius:Wf=10,onNodesChange:Yf,onEdgesChange:Gf,noDragClassName:Xf="nodrag",noWheelClassName:Zf="nowheel",noPanClassName:na="nopan",fitView:ra,fitViewOptions:oa,connectOnClick:Kf,attributionPosition:Uf,proOptions:Qf,defaultEdgeOptions:Jf,elevateNodesOnSelect:eh=!0,elevateEdgesOnSelect:th=!1,disableKeyboardA11y:ia=!1,autoPanOnConnect:nh,autoPanOnNodeDrag:rh,autoPanOnSelection:oh=!0,autoPanSpeed:ih,connectionRadius:ah,isValidConnection:sh,onError:lh,style:ch,id:aa,nodeDragThreshold:dh,connectionDragThreshold:uh,viewport:fh,onViewportChange:hh,width:ph,height:gh,colorMode:mh="light",debug:yh,onScroll:sa,ariaLabelConfig:bh,zIndexMode:la="basic",...vh},wh){let Gr=aa||"1",xh=B0(mh),kh=(0,O.useCallback)(ca=>{ca.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),sa?.(ca)},[sa]);return(0,I.jsx)("div",{"data-testid":"rf__wrapper",...vh,onScroll:kh,style:{...ch,...uv},ref:wh,className:pe(["react-flow",o,xh]),id:aa,role:"application",children:(0,I.jsxs)(dv,{nodes:e,edges:t,width:ph,height:gh,fitView:ra,fitViewOptions:oa,minZoom:Qe,maxZoom:Je,nodeOrigin:Ue,nodeExtent:Yr,zIndexMode:la,children:[(0,I.jsx)(V0,{nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:h,onConnectStart:g,onConnectEnd:b,onClickConnectStart:v,onClickConnectEnd:y,nodesDraggable:ve,autoPanOnNodeFocus:Ke,nodesConnectable:Fe,nodesFocusable:qe,edgesFocusable:ln,edgesReconnectable:bt,elementsSelectable:vt,elevateNodesOnSelect:eh,elevateEdgesOnSelect:th,minZoom:Qe,maxZoom:Je,nodeExtent:Yr,onNodesChange:Yf,onEdgesChange:Gf,snapToGrid:K,snapGrid:oe,connectionMode:$,translateExtent:wt,connectOnClick:Kf,defaultEdgeOptions:Jf,fitView:ra,fitViewOptions:oa,onNodesDelete:B,onEdgesDelete:L,onDelete:q,onNodeDragStart:S,onNodeDrag:A,onNodeDragStop:M,onSelectionDrag:E,onSelectionDragStart:w,onSelectionDragStop:N,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:na,nodeOrigin:Ue,rfId:Gr,autoPanOnConnect:nh,autoPanOnNodeDrag:rh,autoPanSpeed:ih,onError:lh,connectionRadius:ah,isValidConnection:sh,selectNodesOnDrag:ce,nodeDragThreshold:dh,connectionDragThreshold:uh,onBeforeDelete:V,debug:yh,ariaLabelConfig:bh,zIndexMode:la}),(0,I.jsx)(sv,{onInit:c,onNodeClick:s,onEdgeClick:l,onNodeMouseEnter:_,onNodeMouseMove:m,onNodeMouseLeave:p,onNodeContextMenu:x,onNodeDoubleClick:k,nodeTypes:i,edgeTypes:a,connectionLineType:j,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,selectionKeyCode:U,selectionOnDrag:T,selectionMode:Y,deleteKeyCode:re,multiSelectionKeyCode:te,panActivationKeyCode:ne,zoomActivationKeyCode:Z,onlyRenderVisibleElements:ie,defaultViewport:De,translateExtent:wt,minZoom:Qe,maxZoom:Je,preventScrolling:Wr,zoomOnScroll:xf,zoomOnPinch:kf,zoomOnDoubleClick:Sf,panOnScroll:_f,panOnScrollSpeed:Ef,panOnScrollMode:Nf,panOnDrag:Cf,autoPanOnSelection:oh,onPaneClick:Mf,onPaneMouseEnter:If,onPaneMouseMove:Of,onPaneMouseLeave:Pf,onPaneScroll:Af,onPaneContextMenu:Rf,paneClickDistance:zf,nodeClickDistance:Df,onSelectionContextMenu:C,onSelectionStart:R,onSelectionEnd:z,onReconnect:Lf,onReconnectStart:Hf,onReconnectEnd:$f,onEdgeContextMenu:Vf,onEdgeDoubleClick:Bf,onEdgeMouseEnter:Ff,onEdgeMouseMove:qf,onEdgeMouseLeave:jf,reconnectRadius:Wf,defaultMarkerColor:wf,noDragClassName:Xf,noWheelClassName:Zf,noPanClassName:na,rfId:Gr,disableKeyboardA11y:ia,nodeExtent:Yr,viewport:fh,onViewportChange:hh,nodesDraggable:ve}),(0,I.jsx)(T0,{onSelectionChange:H}),Tf,(0,I.jsx)(P0,{proOptions:Qf,position:Uf}),(0,I.jsx)(O0,{rfId:Gr,disableKeyboardA11y:ia})]})})}var zc=lc(fv);var eE=Me.error014();function hv({dimensions:e,lineWidth:t,variant:n,className:r}){return(0,I.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:pe(["react-flow__background-pattern",n,r])})}function pv({radius:e,className:t}){return(0,I.jsx)("circle",{cx:e,cy:e,r:e,className:pe(["react-flow__background-pattern","dots",t])})}var Ze;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ze||(Ze={}));var gv={[Ze.Dots]:1,[Ze.Lines]:1,[Ze.Cross]:6},mv=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Dc({id:e,variant:t=Ze.Dots,gap:n=20,size:r,lineWidth:o=1,offset:i=0,color:a,bgColor:s,style:l,className:c,patternClassName:d}){let f=(0,O.useRef)(null),{transform:u,patternId:h}=le(mv,he),g=r||gv[t],b=t===Ze.Dots,v=t===Ze.Cross,y=Array.isArray(n)?n:[n,n],_=[y[0]*u[2]||1,y[1]*u[2]||1],m=g*u[2],p=Array.isArray(i)?i:[i,i],x=v?[m,m]:_,k=[p[0]*u[2]+x[0]/2,p[1]*u[2]+x[1]/2],S=`${h}${e||""}`;return(0,I.jsxs)("svg",{className:pe(["react-flow__background",c]),style:{...l,...zr,"--xy-background-color-props":s,"--xy-background-pattern-color-props":a},ref:f,"data-testid":"rf__background",children:[(0,I.jsx)("pattern",{id:S,x:u[0]%_[0],y:u[1]%_[1],width:_[0],height:_[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${k[0]},-${k[1]})`,children:b?(0,I.jsx)(pv,{radius:m/2,className:d}):(0,I.jsx)(hv,{dimensions:x,lineWidth:o,variant:t,className:d})}),(0,I.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${S})`})]})}Dc.displayName="Background";var Tc=(0,O.memo)(Dc);function yv(){return(0,I.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,I.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function bv(){return(0,I.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,I.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function vv(){return(0,I.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,I.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function wv(){return(0,I.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,I.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function xv(){return(0,I.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,I.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Or({children:e,className:t,...n}){return(0,I.jsx)("button",{type:"button",className:pe(["react-flow__controls-button",t]),...n,children:e})}var kv=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Lc({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:a,onFitView:s,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":h}){let g=fe(),{isInteractive:b,minZoomReached:v,maxZoomReached:y,ariaLabelConfig:_}=le(kv,he),{zoomIn:m,zoomOut:p,fitView:x}=An(),k=()=>{m(),i?.()},S=()=>{p(),a?.()},A=()=>{x(o),s?.()},M=()=>{g.setState({nodesDraggable:!b,nodesConnectable:!b,elementsSelectable:!b}),l?.(!b)};return(0,I.jsxs)(Rr,{className:pe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":h??_["controls.ariaLabel"],children:[t&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Or,{onClick:k,className:"react-flow__controls-zoomin",title:_["controls.zoomIn.ariaLabel"],"aria-label":_["controls.zoomIn.ariaLabel"],disabled:y,children:(0,I.jsx)(yv,{})}),(0,I.jsx)(Or,{onClick:S,className:"react-flow__controls-zoomout",title:_["controls.zoomOut.ariaLabel"],"aria-label":_["controls.zoomOut.ariaLabel"],disabled:v,children:(0,I.jsx)(bv,{})})]}),n&&(0,I.jsx)(Or,{className:"react-flow__controls-fitview",onClick:A,title:_["controls.fitView.ariaLabel"],"aria-label":_["controls.fitView.ariaLabel"],children:(0,I.jsx)(vv,{})}),r&&(0,I.jsx)(Or,{className:"react-flow__controls-interactive",onClick:M,title:_["controls.interactive.ariaLabel"],"aria-label":_["controls.interactive.ariaLabel"],children:b?(0,I.jsx)(xv,{}):(0,I.jsx)(wv,{})}),d]})}Lc.displayName="Controls";var Hc=(0,O.memo)(Lc);function _v({id:e,x:t,y:n,width:r,height:o,style:i,color:a,strokeColor:s,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:h}){let{background:g,backgroundColor:b}=i||{},v=a||g||b;return(0,I.jsx)("rect",{className:pe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:r,height:o,style:{fill:v,stroke:s,strokeWidth:l},shapeRendering:f,onClick:h?y=>h(y,e):void 0})}var Ev=(0,O.memo)(_v),Nv=e=>e.nodes.map(t=>t.id),hi=e=>e instanceof Function?e:()=>e;function Sv({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Ev,onClick:a}){let s=le(Nv,he),l=hi(t),c=hi(e),d=hi(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,I.jsx)(I.Fragment,{children:s.map(u=>(0,I.jsx)(Mv,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:a,shapeRendering:f},u))})}function Cv({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:s,onClick:l}){let{node:c,x:d,y:f,width:u,height:h}=le(g=>{let b=g.nodeLookup.get(e);if(!b)return{node:void 0,x:0,y:0,width:0,height:0};let v=b.internals.userNode,{x:y,y:_}=b.internals.positionAbsolute,{width:m,height:p}=Ae(v);return{node:v,x:y,y:_,width:m,height:p}},he);return!c||c.hidden||!Uo(c)?null:(0,I.jsx)(s,{x:d,y:f,width:u,height:h,style:c.style,selected:!!c.selected,className:r(c),color:t(c),borderRadius:o,strokeColor:n(c),strokeWidth:i,shapeRendering:a,onClick:l,id:c.id})}var Mv=(0,O.memo)(Cv),Iv=(0,O.memo)(Sv),Ov=200,Pv=150,Av=e=>!e.hidden,Rv=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let r of e.nodeLookup.values())if(!r.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Xo(Qt(e.nodeLookup,{filter:Av}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},nc=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,zv=(e,t)=>nc(e.viewBB,t.viewBB)&&nc(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Dv="react-flow__minimap-desc";function $c({style:e,className:t,nodeStrokeColor:n,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:s,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:h,onNodeClick:g,pannable:b=!1,zoomable:v=!1,ariaLabel:y,inversePan:_,zoomStep:m=1,offsetScale:p=5}){let x=fe(),k=(0,O.useRef)(null),{boundingRect:S,panZoom:A,viewBB:M,rfId:B,translateExtent:L,flowWidth:q,flowHeight:H,ariaLabelConfig:w}=le(Rv,zv),E=e?.width??Ov,N=e?.height??Pv,C=S.width/E,R=S.height/N,z=Math.max(C,R),V=z*E,$=z*N,j=p*z,J=S.x-(V-S.width)/2-j,G=S.y-($-S.height)/2-j,ee=V+j*2,re=$+j*2,U=`${Dv}-${B}`,T=(0,O.useRef)(0),Y=(0,O.useRef)();T.current=z,(0,O.useEffect)(()=>{let oe=x.getState().panZoom;if(k.current&&oe)return Y.current=dl({domNode:k.current,panZoom:oe,getTransform:()=>x.getState().transform,getViewScale:()=>T.current}),()=>{Y.current?.destroy()}},[A]),(0,O.useEffect)(()=>{Y.current?.update({translateExtent:L,width:q,height:H,inversePan:_,pannable:b,zoomStep:m,zoomable:v})},[b,v,_,m,L,q,H]);let ne=h?oe=>{let[ie,ce]=Y.current?.pointer(oe)||[0,0];h(oe,{x:ie,y:ce})}:void 0,te=(0,O.useCallback)((oe,ie)=>{let ce=x.getState().nodeLookup.get(ie).internals.userNode;g?.(oe,ce)},[g]),Z=g?te:void 0,K=y??w["minimap.ariaLabel"];return(0,I.jsx)(Rr,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*z:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:pe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,I.jsxs)("svg",{width:E,height:N,viewBox:`${J} ${G} ${ee} ${re}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":U,ref:k,onClick:ne,children:[K&&(0,I.jsx)("title",{id:U,children:K}),(0,I.jsx)(Iv,{onClick:Z,nodeColor:r,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:a,nodeComponent:s}),(0,I.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-j},${G-j}h${ee+j*2}v${re+j*2}h${-ee-j*2}z
        M${M.x},${M.y}h${M.width}v${M.height}h${-M.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}$c.displayName="MiniMap";var Vc=(0,O.memo)($c),Tv=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Lv={[yt.Line]:"right",[yt.Handle]:"bottom-right"};function Hv({nodeId:e,position:t,variant:n=yt.Handle,className:r,style:o=void 0,children:i,color:a,minWidth:s=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:h=!0,shouldResize:g,onResizeStart:b,onResize:v,onResizeEnd:y}){let _=hc(),m=typeof e=="string"?e:_,p=fe(),x=(0,O.useRef)(null),k=n===yt.Handle,S=le((0,O.useCallback)(Tv(k&&h),[k,h]),he),A=(0,O.useRef)(null),M=t??Lv[n];(0,O.useEffect)(()=>{if(!(!x.current||!m))return A.current||(A.current=gl({domNode:x.current,nodeId:m,getStoreItems:()=>{let{nodeLookup:L,transform:q,snapGrid:H,snapToGrid:w,nodeOrigin:E,domNode:N}=p.getState();return{nodeLookup:L,transform:q,snapGrid:H,snapToGrid:w,nodeOrigin:E,paneDomNode:N}},onChange:(L,q)=>{let{triggerNodeChanges:H,nodeLookup:w,parentLookup:E,nodeOrigin:N}=p.getState(),C=[],R={x:L.x,y:L.y},z=w.get(m);if(z&&z.expandParent&&z.parentId){let V=z.origin??N,$=L.width??z.measured.width??0,j=L.height??z.measured.height??0,J={id:z.id,parentId:z.parentId,rect:{width:$,height:j,...Qo({x:L.x??z.position.x,y:L.y??z.position.y},{width:$,height:j},z.parentId,w,V)}},G=Nr([J],w,E,N);C.push(...G),R.x=L.x?Math.max(V[0]*$,L.x):void 0,R.y=L.y?Math.max(V[1]*j,L.y):void 0}if(R.x!==void 0&&R.y!==void 0){let V={id:m,type:"position",position:{...R}};C.push(V)}if(L.width!==void 0&&L.height!==void 0){let $={id:m,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:L.width,height:L.height}};C.push($)}for(let V of q){let $={...V,type:"position"};C.push($)}H(C)},onEnd:({width:L,height:q})=>{let H={id:m,type:"dimensions",resizing:!1,dimensions:{width:L,height:q}};p.getState().triggerNodeChanges([H])}})),A.current.update({controlPosition:M,boundaries:{minWidth:s,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:b,onResize:v,onResizeEnd:y,shouldResize:g}),()=>{A.current?.destroy()}},[M,s,l,c,d,f,b,v,y,g]);let B=M.split("-");return(0,I.jsx)("div",{className:pe(["react-flow__resize-control","nodrag",...B,n,r]),ref:x,style:{...o,scale:S,...a&&{[k?"backgroundColor":"borderColor"]:a}},children:i})}var tE=(0,O.memo)(Hv);var Hi=Ie(df(),1),Br=208,Fr=52,$i=156,uf=36;function Vi(e){return e?.meta?.isLayer?{w:$i,h:uf}:e?.kind==="layer"?{w:$i,h:uf}:{w:Br,h:Fr}}function Tn(e,t,n,r,o){return{id:e.id,type:"ariKind",position:{x:t,y:n},width:r.w,height:r.h,draggable:o.draggable,data:{node:e}}}var X1={import:"var(--ari-border-strong)",render:"var(--ari-k-component)",route:"var(--ari-k-route)",event:"var(--ari-k-route)",call:"var(--ari-k-function)",data:"var(--ari-k-data)",flow:"var(--ari-k-component)",serves:"var(--ari-k-data)",used:"var(--ari-k-db)",feeds:"var(--ari-k-data)"};function Bi(e,t,n=!1,r="r",o="l"){let i=!!e.ai,a=t.highlight.size>0&&!(t.highlight.has(e.source)&&t.highlight.has(e.target)),s=i?"var(--ari-accent)":X1[String(e.kind||"")]||"var(--ari-border-strong)";return{id:e.id,source:e.source,target:e.target,sourceHandle:r,targetHandle:o,type:n?"default":"smoothstep",...n?{pathOptions:{curvature:.42}}:{pathOptions:{borderRadius:10,offset:14}},animated:t.animated&&i,markerEnd:{type:"arrowclosed",width:9,height:9,color:s},style:{stroke:s,strokeWidth:1.35,opacity:a?.1:.72},data:{label:e.label,kind:e.kind}}}function Z1(e,t,n=!1){if(n||!e||!t)return{sourceHandle:"r",targetHandle:"l"};let r=t.x-e.x,o=t.y-e.y;return Math.abs(r)>=40?r>=0?{sourceHandle:"r",targetHandle:"l"}:{sourceHandle:"l",targetHandle:"r"}:Math.abs(o)>=24?o>=0?{sourceHandle:"b",targetHandle:"t"}:{sourceHandle:"t",targetHandle:"b"}:{sourceHandle:"r",targetHandle:"l"}}function K1(e,t){let n=["entry","ui","logic","data"],r=new Map,o=new Map;for(let f of e.nodes){if(f.meta?.isLayer||f.kind==="layer"){o.set(String(f.meta?.row||""),f);continue}let u=String(f.meta?.row||"logic");r.has(u)||r.set(u,[]),r.get(u).push(f)}let i=[],a=t.compact?18:26,s=t.compact?96:118,l=8;for(let f of n){let u=r.get(f)||[],h=o.get(f);h&&i.push(Tn(h,0,l+8,Vi(h),{draggable:t.draggable}));let g=$i+34;for(let b of u){let v=Vi(b);i.push(Tn(b,g,l,v,{draggable:t.draggable})),g+=v.w+a}l+=s}let c=new Set(i.map(f=>f.id)),d=e.edges.filter(f=>c.has(f.source)&&c.has(f.target)).map(f=>Bi(f,t));return{nodes:i,edges:d,height:l}}function U1(e,t){let n=new Hi.default.graphlib.Graph({multigraph:!0,compound:!1}),r=t.density==="compact";n.setGraph({rankdir:t.direction,nodesep:r?22:34,ranksep:r?60:96,edgesep:18,marginx:16,marginy:16,ranker:"tight-tree",acyclicer:"greedy",align:"UL"}),n.setDefaultEdgeLabel(()=>({}));let o=new Map;for(let d of e.nodes){let f=Vi(d);o.set(d.id,f),n.setNode(d.id,{width:f.w,height:f.h})}for(let d of e.edges)if(!(!o.has(d.source)||!o.has(d.target)))try{n.setEdge(d.source,d.target,{},d.id)}catch{}try{Hi.default.layout(n)}catch{}let i=[],a=0,s=new Map;for(let d of e.nodes){let f=o.get(d.id)||{w:Br,h:Fr},u=n.node(d.id);u&&Number.isFinite(u.x)?(s.set(d.id,{x:u.x,y:u.y}),i.push(Tn(d,u.x-f.w/2,u.y-f.h/2,f,{draggable:t.draggable}))):(i.push(Tn(d,a,0,f,{draggable:t.draggable})),a+=f.w+24)}let l=(r?60:96)+Br,c=e.edges.map(d=>{let f=s.get(d.source),u=s.get(d.target),h=!!f&&!!u&&Math.abs(u.x-f.x)>l*1.35,g=Z1(f,u,h);return Bi(d,t,h,g.sourceHandle,g.targetHandle)});return{nodes:i,edges:c,height:0}}function Q1(e,t){let n=new Map;for(let c of e.nodes){let d=String(c.chain||c.meta?.chain||"\u4E3B\u6D41\u7A0B"),f=/@(\d+)$/.exec(String(c.id)),u=f?Number(f[1]):Number.MAX_SAFE_INTEGER;n.has(d)||n.set(d,[]),n.get(d).push({node:c,step:u})}let r=[],o=t.compact?44:62,i=t.compact?26:38,a=8;for(let[,c]of n){c.sort((f,u)=>f.step-u.step);let d=0;for(let f of c){let u={w:Br,h:Fr};r.push(Tn(f.node,d,a,u,{draggable:t.draggable})),d+=u.w+o}a+=Fr+i}let s=new Set(r.map(c=>c.id)),l=e.edges.filter(c=>s.has(c.source)&&s.has(c.target)).map(c=>Bi(c,t));return{nodes:r,edges:l,height:a}}function ff(e,t){let n=t.highlight??new Set,r={draggable:!0,animated:t.animate,highlight:n,compact:!!t.compact};return e.view==="overview"?K1(e,r):e.view==="flow"?Q1(e,r):U1(e,{...r,direction:t.direction,density:t.density})}var J1=se.memo(function(t){let{data:n,selected:r}=t,o=n.node||{},i=!!(o.meta&&o.meta.isLayer)||o.kind==="layer",a=ct[o.kind]||"var(--ari-k-function)";return se.createElement("div",{className:"ari-node","data-selected":r?"1":"0","data-dim":n.dim?"1":void 0,"data-layer":i?"1":void 0,style:{"--ari-kind":a},title:o.sub?`${o.label}
${o.sub}`:o.label},se.createElement("span",{className:"ari-node-bar"}),se.createElement("div",{className:"ari-node-body"},se.createElement("div",{className:"ari-node-top"},se.createElement("span",{className:"ari-node-label"},o.label),o.ai?se.createElement("span",{className:"ari-node-ai"},"AI"):null),o.sub?se.createElement("span",{className:"ari-node-sub"},o.sub):null),se.createElement(st,{id:"l",type:"target",position:X.Left,className:"ari-handle"}),se.createElement(st,{id:"r",type:"source",position:X.Right,className:"ari-handle"}),se.createElement(st,{id:"t",type:"target",position:X.Top,className:"ari-handle"}),se.createElement(st,{id:"b",type:"source",position:X.Bottom,className:"ari-handle"}))}),ek={ariKind:J1},tk={type:"smoothstep"};function nk(e,t,n){let r=new Set([n]);for(let o of t)o.source===n?r.add(o.target):o.target===n&&r.add(o.source);return r}function rk(e){let{graph:t,direction:n,density:r,animate:o,selectedId:i,highlightKey:a,onSelect:s}=e,{fitView:l}=An(),[c,d]=se.useState([]),[f,u]=se.useState([]),h=`${t.view}:${t.generatedAt||0}:${t.nodes.length}:${t.edges.length}:${n}:${r}`;se.useEffect(()=>{let p=typeof performance<"u"?performance.now():Date.now(),x=ff(t,{direction:n,density:r,animate:o,highlight:new Set});d(x.nodes),u(x.edges);let k=(typeof performance<"u"?performance.now():Date.now())-p;try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:"perf:layout",error:`${t.view} nodes=${x.nodes.length} edges=${x.edges.length} layout=${k.toFixed(1)}ms`})}).catch(()=>{})}catch{}let S=setTimeout(()=>{try{l({padding:.12,duration:o?240:0,maxZoom:1.1})}catch{}},50);return()=>clearTimeout(S)},[h]);let g=se.useMemo(()=>a||!i?null:nk(c,f,i),[i,a,c,f]),b=se.useMemo(()=>c.map(p=>{let x=g?!g.has(p.id):!1,k=p.id===i;return!!p.data?.dim===x&&!!p.selected===k?p:{...p,selected:k,data:{...p.data,dim:x}}}),[c,i,g]),v=se.useMemo(()=>f.map(p=>{if(!g)return p;let x=!(g.has(p.source)&&g.has(p.target));return{...p,style:{...p.style||{},opacity:x?.08:.8}}}),[f,g]),y=se.useCallback(p=>d(x=>gi(p,x)),[]),_=se.useCallback((p,x)=>s(x.data?.node),[s]),m=se.useCallback(()=>s(null),[s]);return se.createElement(zc,{nodes:b,edges:v,nodeTypes:ek,onNodesChange:y,onNodeClick:_,onPaneClick:m,nodesDraggable:!0,nodesConnectable:!1,elementsSelectable:!0,onlyRenderVisibleElements:!0,fitView:!0,minZoom:.12,maxZoom:1.8,proOptions:{hideAttribution:!0},defaultEdgeOptions:tk},se.createElement(Tc,{variant:Ze.Dots,gap:20,size:1,color:"var(--ari-border)"}),se.createElement(Hc,{showInteractive:!1,position:"bottom-right"}),se.createElement(Vc,{pannable:!0,zoomable:!0,position:"bottom-left",maskColor:"color-mix(in srgb, var(--ari-bg) 72%, transparent)",style:{width:132,height:88},nodeColor:p=>{let x=p?.data?.node||{};return ct[x.kind]||"var(--ari-text-3)"}}))}var ok=se.memo(rk,(e,t)=>e.graph===t.graph&&e.selectedId===t.selectedId&&e.highlightKey===t.highlightKey&&e.direction===t.direction&&e.density===t.density&&e.animate===t.animate&&e.compact===t.compact);function Fi(e){return se.createElement(yi,null,se.createElement(ok,{...e}))}var ik={route:"kindRoute",entry:"kindEntry",component:"kindComponent",function:"kindFunction",handler:"kindHandler",event:"kindEvent",module:"kindModule",data:"kindData",api:"kindApi",db:"kindDb",env:"kindEnv",layer:"kindLayer",placeholder:"kindPlaceholder",note:"kindNote"};function Ln(e,t){let n=ik[t];return n?e(n):t}function qr(e){let t=String(e.status?.phase||"idle"),n=!["idle","error","ready"].includes(t),r=t==="error"?"error":n?"busy":t==="ready"?"ok":"idle",o=Number(e.status?.total||0),i=Number(e.status?.done||0),a=String(e.status?.message||""),s=t==="error"?e.tr("statusError"):n?`${e.tr("statusRunning")}${o?` ${i}/${o}`:""}`:t==="ready"?`${e.tr("statusDone")} \xB7 ${e.status?.memoryFiles||o||0} ${e.tr("statusFiles")}`:e.tr("statusIdle");return P.createElement("span",{className:"ari-pill","data-tone":r,title:a||s},P.createElement("span",{className:"ari-dot","data-pulse":n?"1":"0"}),s,n&&o>0?P.createElement(ba,{value:i/Math.max(1,o)}):null)}function ak(e){let[t,n]=P.useState("");return P.createElement("div",{style:{display:"flex",gap:8,width:"100%",maxWidth:520}},P.createElement("input",{className:"ari-input",value:t,placeholder:e.tr("pathPlaceholder"),onChange:r=>n(r.target.value),onKeyDown:r=>{r.key==="Enter"&&t.trim()&&e.onPick(t.trim())}}),P.createElement(de,{variant:"primary",onClick:()=>t.trim()&&e.onPick(t.trim())},e.tr("scanNow")))}function sk({nodes:e,tr:t}){let n=P.useMemo(()=>{let r=new Map;for(let o of e)o.meta?.isLayer||r.set(o.kind,(r.get(o.kind)||0)+1);return[...r.entries()].sort((o,i)=>i[1]-o[1]).slice(0,6)},[e]);return n.length===0?null:P.createElement("div",{className:"ari-legend"},n.map(([r,o])=>P.createElement("span",{className:"ari-legend-item",key:r,style:{color:ct[r]||"var(--ari-text-3)"}},P.createElement("span",{className:"ari-legend-swatch"}),P.createElement("span",{style:{color:"var(--ari-text-3)"}},Ln(t,r)," \xB7 ",o))))}function qi(e){let{state:t,actions:n,tr:r}=e,o=t.snapshot,i=t.graphs.overview,a=t.aiText["view:overview"]||i?.overviewText||i?.viewSummary||"",s=!!(i?.overviewText||i?.viewSummary),[l,c]=P.useState(!1);if(!o)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}));if(!o.active)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint"),action:P.createElement(ak,{tr:r,onPick:n.activate})}));if(!i)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("statusRunning"),hint:r("emptyNoFactsHint")}));if(i.empty)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:P.createElement(de,{variant:"primary",icon:P.createElement(et,null),onClick:n.scan},r("scanNow"))}));let d=i.nodes||[],f=o.summary,u=f?.counts||{},h=f?.stack||[],g=i.metrics||{},b=d.filter(p=>p.kind==="route"||p.kind==="entry").slice(0,7),v=d.filter(p=>p.meta&&p.meta.inDegree!==void 0).sort((p,x)=>Number(x.meta.inDegree)-Number(p.meta.inDegree)).slice(0,6),y=d.filter(p=>["api","db","data","env"].includes(p.kind)).slice(0,5),_=P.useMemo(()=>{let p=[];b.length&&p.push(`\u5165\u53E3\uFF1A${b.slice(0,3).map(k=>k.label).join("\u3001")}`);let x=d.filter(k=>k.kind==="component").slice(0,4);return x.length&&p.push(`\u754C\u9762\uFF1A${x.map(k=>k.label).join("\u3001")}`),v.length&&p.push(`\u67A2\u7EBD\uFF1A${v.slice(0,3).map(k=>k.label).join("\u3001")}`),y.length&&p.push(`\u6570\u636E\uFF1A${y.slice(0,3).map(k=>k.label).join("\u3001")}`),p},[d.length]),m=async()=>{c(!0);try{await n.interpret({view:"overview"})}finally{c(!1)}};return P.createElement("div",{className:"ari-scroll"},P.createElement("div",{className:"ari-cards"},P.createElement(kt,{span:8,title:r("projectCard"),sub:o.active.name,actions:P.createElement(P.Fragment,null,P.createElement(de,{icon:P.createElement(et,null),onClick:n.scan,title:r("refresh")},r("rescan")))},P.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0}},P.createElement("span",{className:"ari-logo",style:{width:34,height:34,borderRadius:10}},P.createElement(Te,{size:20,active:!0})),P.createElement("div",{style:{display:"flex",flexDirection:"column",gap:3,minWidth:0}},P.createElement("div",{style:{fontSize:15,fontWeight:600,letterSpacing:"-0.01em"}},f?.name||o.active.name),P.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:o.active.root},o.active.root))),P.createElement("div",{className:"ari-chips"},h.length>0?h.map(p=>P.createElement(Ne,{key:p.name},p.name)):P.createElement(Ne,null,"\u672A\u8BC6\u522B\u6280\u672F\u6808")),P.createElement("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:11.5,color:"var(--ari-text-3)"}},P.createElement("span",null,"\u626B\u63CF\u4E8E ",f?.scannedAt?new Date(f.scannedAt).toLocaleString():"\u2014"),P.createElement("span",null,"\u8017\u65F6 ",f?.durationMs?`${(f.durationMs/1e3).toFixed(1)}s`:"\u2014"),P.createElement("span",null,"\u5F15\u64CE TS \xB7 ",f?.engine?.py||"off"),f?.engine?.truncated?P.createElement("span",{style:{color:"var(--ari-k-db)"}},"\u5DF2\u6309\u89C4\u6A21\u4E0A\u9650\u88C1\u526A"):null)),P.createElement(kt,{span:4,title:r("scaleCard"),sub:`${Object.keys(u).length} \u9879\u6307\u6807`},P.createElement("div",{className:"ari-metrics"},P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.files??0),P.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.loc??0),P.createElement("span",{className:"ari-metric-label"},"\u884C\u6570")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.components??0),P.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.routes??0),P.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.functions??0),P.createElement("span",{className:"ari-metric-label"},"\u51FD\u6570")),P.createElement("div",{className:"ari-metric"},P.createElement("span",{className:"ari-metric-num"},u.requests??0),P.createElement("span",{className:"ari-metric-label"},"\u8BF7\u6C42\u70B9")))),P.createElement(kt,{span:7,title:r("entryCard"),sub:r("entryHint")},b.length>0?P.createElement("div",{className:"ari-list"},b.map(p=>P.createElement("div",{className:"ari-list-row",key:p.id,onClick:()=>n.selectNode(p.id)},P.createElement("span",{className:"ari-legend-swatch",style:{color:ct[p.kind]||"var(--ari-text-3)",width:6,height:6,borderRadius:3}}),P.createElement("div",{className:"ari-list-main"},P.createElement("span",{className:"ari-list-title"},p.label),P.createElement("span",{className:"ari-list-sub ari-mono"},p.file,p.line?`:${p.line}`:""))))):P.createElement(Se,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(kt,{span:5,title:r("hubCard"),sub:r("hubHint")},v.length>0?P.createElement("div",{className:"ari-list"},v.map(p=>P.createElement("div",{className:"ari-list-row",key:p.id,onClick:()=>n.selectNode(p.id)},P.createElement("div",{className:"ari-list-main"},P.createElement("span",{className:"ari-list-title"},p.label),P.createElement("span",{className:"ari-list-sub ari-mono"},p.file)),P.createElement("span",{className:"ari-num"},"\u88AB\u5F15 ",String(p.meta?.inDegree??0))))):P.createElement(Se,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(kt,{span:12,title:r("orderCard"),sub:s?r("aiSaved"):a?"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u843D\u76D8":"",actions:P.createElement(de,{icon:P.createElement(xt,null),disabled:l,onClick:m},r(l?"interpreting":"interpret"))},a?P.createElement(je,{text:a}):_.length>0?P.createElement("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:6,fontSize:12.5,lineHeight:1.6,color:"var(--ari-text-2)"}},_.map((p,x)=>P.createElement("li",{key:x},p))):P.createElement(Se,{title:r("emptyView"),hint:r("emptyViewHint")})),P.createElement(kt,{span:12,title:r("mapCard"),sub:r("mapHint"),flat:!0},P.createElement("div",{style:{height:e.compact?340:460,border:"0.5px solid var(--ari-border)",borderRadius:12,overflow:"hidden",background:"var(--ari-bg)"}},P.createElement(Fi,{graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,selectedId:t.node?.id||null,highlight:new Set,highlightKey:"",onSelect:p=>n.selectNode(p?.id||null),compact:e.compact})))))}function ji(e){let{state:t,actions:n,tr:r,view:o}=e,i=t.graphs[o],[a,s]=P.useState(""),[l,c]=P.useState(0),[d,f]=P.useState(!1);P.useEffect(()=>{if(!t.snapshot?.active)return;let m=String(t.snapshot.status?.phase||"idle");["idle","ready","error"].includes(m)&&n.loadView(o)},[o,t.snapshot?.active?.root,t.snapshot?.revision,t.snapshot?.status?.phase]);let u=P.useMemo(()=>{let m=a.trim().toLowerCase();if(!m||!i)return[];let p=new Set;for(let x of i.nodes)(String(x.label).toLowerCase().includes(m)||String(x.id).toLowerCase().includes(m)||String(x.file||"").toLowerCase().includes(m))&&p.add(x.id);for(let x of i.edges)p.has(x.source)?p.add(x.target):p.has(x.target)&&p.add(x.source);return[...p].sort()},[a,i]),h=u.join("|"),g=P.useMemo(()=>new Set(u),[h]),b=a.trim(),v=b?u.length:0;if(!i){let m=String(t.snapshot?.status?.phase||"idle"),p=!["idle","ready","error"].includes(m);return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r(p?"statusRunning":"emptyNoFacts"),hint:p?String(t.snapshot?.status?.message||r("emptyNoFactsHint")):r("emptyNoFactsHint"),action:p?void 0:P.createElement(de,{variant:"primary",icon:P.createElement(et,null),onClick:n.scan},r("scanNow"))}))}if(i.empty)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:P.createElement(de,{variant:"primary",icon:P.createElement(et,null),onClick:n.scan},r("scanNow"))}));if((i.nodes||[]).length===0)return P.createElement("div",{className:"ari-scroll"},P.createElement(Se,{title:r("emptyView"),hint:r("emptyViewHint")}));let y=t.aiText[`view:${o}`]||i.viewSummary||"",_=async()=>{f(!0);try{await n.interpret({view:o})}finally{f(!1)}};return P.createElement("div",{className:"ari-graph"},P.createElement("div",{className:"ari-graph-toolbar"},P.createElement("span",{className:"ari-graph-sub",title:i.subtitle},i.subtitle||""," \xB7 ",(i.nodes||[]).length," ",r("nodesCount")," / ",(i.edges||[]).length," ",r("edgesCount")),P.createElement("div",{className:"ari-spacer"}),i.view==="logic"||i.view==="flow"?P.createElement(sk,{nodes:i.nodes,tr:r}):null,P.createElement("label",{className:"ari-search"},P.createElement(ma,null),P.createElement("input",{value:a,placeholder:r("search"),onChange:m=>s(m.target.value)}),b?P.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",whiteSpace:"nowrap"}},v>0?`${v} \u547D\u4E2D`:"\u65E0\u5339\u914D"):null),b?P.createElement("button",{type:"button",className:"ari-btn","data-variant":"ghost",onClick:()=>s("")},r("cancel")):null,P.createElement(He,{title:r("fit"),onClick:()=>c(m=>m+1)},P.createElement(ha,null)),P.createElement(de,{icon:P.createElement(xt,null),disabled:d||t.snapshot?.settings?.ai?.enabled===!1,onClick:_},r(d?"interpreting":"interpret"))),P.createElement("div",{className:"ari-canvas"},P.createElement(Fi,{key:l,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,selectedId:t.node?.id||null,highlight:g,highlightKey:h,onSelect:m=>n.selectNode(m?.id||null),compact:e.compact})),y?P.createElement("div",{style:{borderTop:"0.5px solid var(--ari-border)",padding:"12px 16px",maxHeight:e.compact?140:220,overflow:"auto",background:"var(--ari-layer)"}},P.createElement("div",{className:"ari-section-title"},r("aiCard")),P.createElement(je,{text:y,compact:!0})):null)}function Wi(e){let{state:t,tr:n}=e,r=t.snapshot?.catalog||[],o=t.snapshot?.views||["overview","interaction","logic","flow","data"],i=a=>{let s=r.find(c=>c.id===a),l=`view${a.charAt(0).toUpperCase()}${a.slice(1)}`;return s?.title||n(l)};return P.createElement("div",{className:"ari-tabs",role:"tablist"},o.map(a=>{let s=Ht[a]||Ht.overview,c=t.graphs[a]?.nodes?.length??r.find(d=>d.id===a)?.count;return P.createElement("button",{key:a,type:"button",role:"tab","aria-selected":t.activeView===a,className:"ari-tab","data-active":t.activeView===a?"1":"0",onClick:()=>e.onPick(a)},P.createElement(s,{size:14}),i(a),c?P.createElement("span",{className:"ari-tab-badge"},c):null)}))}function Yi(e){let{detail:t,loading:n,tr:r,actions:o}=e,[i,a]=F.useState(null),[s,l]=F.useState(!1),[c,d]=F.useState(!1),[f,u]=F.useState(!1);if(F.useEffect(()=>{a(null),d(!1),u(!1)},[t?.id]),n)return F.createElement("aside",{className:"ari-detail"},F.createElement("div",{className:"ari-detail-head"},F.createElement("div",{className:"ari-detail-title"},F.createElement("span",{className:"ari-detail-name"},r("statusRunning"))),F.createElement(He,{title:r("close"),onClick:e.onClose},F.createElement(Xr,null))));if(!t)return null;let h=t.stats||{},g=t.note?.text||"",b=typeof i=="string"?i:g,v=i!==null&&i!==g,y=()=>{o.saveNote(t.id,b),a(null),d(!1),u(!1)},_=()=>{a(null),d(!1),u(!1)},m=async()=>{l(!0);try{let p=await o.interpret({nodeId:t.id});p&&(a(p),d(!0))}finally{l(!1)}};return F.createElement("aside",{className:"ari-detail"},F.createElement("div",{className:"ari-detail-head"},F.createElement("div",{className:"ari-detail-title"},F.createElement("span",{className:"ari-detail-name"},t.name),F.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},F.createElement(Ne,null,Ln(r,t.kind)),t.file?F.createElement("span",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.file,":",t.line):null)),F.createElement("div",{style:{display:"flex",gap:2}},t.file?F.createElement(He,{title:r("openFile"),onClick:()=>o.openFile(t.file,t.line)},F.createElement(dn,null)):null,t.file?F.createElement(He,{title:r("copyPath"),onClick:()=>o.copy(`${t.file}${t.line?":"+t.line:""}`)},F.createElement(ga,null)):null,F.createElement(He,{title:r("close"),onClick:e.onClose},F.createElement(Xr,null)))),F.createElement("div",{className:"ari-detail-body"},Object.keys(h).length>0&&F.createElement("section",null,F.createElement("div",{className:"ari-section-title"},r("detailOverview")),F.createElement("dl",{className:"ari-kv"},h.loc?F.createElement(F.Fragment,null,F.createElement("dt",null,"\u884C\u6570"),F.createElement("dd",null,String(h.loc))):null,h.symbols!==void 0?F.createElement(F.Fragment,null,F.createElement("dt",null,"\u7B26\u53F7"),F.createElement("dd",null,String(h.symbols))):null,h.exports!==void 0?F.createElement(F.Fragment,null,F.createElement("dt",null,r("detailExports")),F.createElement("dd",null,String(h.exports))):null,h.in!==void 0?F.createElement(F.Fragment,null,F.createElement("dt",null,"\u88AB\u5F15\u7528"),F.createElement("dd",null,String(h.in))):null,h.out!==void 0?F.createElement(F.Fragment,null,F.createElement("dt",null,"\u4F9D\u8D56"),F.createElement("dd",null,String(h.out))):null,h.role?F.createElement(F.Fragment,null,F.createElement("dt",null,"\u89D2\u8272"),F.createElement("dd",null,String(h.role))):null)),F.createElement("section",null,F.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("detailNote"),F.createElement("span",{style:{flex:1}}),f?null:F.createElement(de,{variant:"ghost",icon:F.createElement(pa,{size:13}),onClick:()=>{a(b),u(!0)}},r("edit")),F.createElement(de,{variant:"ghost",icon:F.createElement(xt,{size:13}),disabled:s,onClick:m},r(s?"interpreting":"interpret"))),f?F.createElement(F.Fragment,null,F.createElement("textarea",{className:"ari-textarea",value:b,placeholder:r("detailNoteHint"),onChange:p=>a(p.target.value),rows:8,autoFocus:!0}),F.createElement("div",{style:{display:"flex",gap:6,marginTop:6,alignItems:"center"}},F.createElement(de,{variant:"primary",onClick:y},r("save")),F.createElement(de,{variant:"ghost",onClick:_},r("cancel")),F.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"\u652F\u6301 Markdown"))):F.createElement(F.Fragment,null,b.trim()?F.createElement(je,{text:b,compact:!0}):F.createElement("div",{className:"ari-note-empty"},r("detailNoteHint")),v?F.createElement("div",{style:{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}},F.createElement(de,{variant:"primary",onClick:y},r("save")),F.createElement(de,{variant:"ghost",onClick:_},r("cancel")),c?F.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"AI \u5EFA\u8BAE \xB7 \u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165 overlay.json"):null):null)),t.symbols.length>0&&F.createElement("section",null,F.createElement("div",{className:"ari-section-title"},r("detailSymbols")," \xB7 ",t.symbols.length),F.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.symbols.slice(0,40).map(p=>F.createElement(Ne,{key:`${p.kind}:${p.name}`,title:`${p.kind} \xB7 ${p.line}`},p.name)))),t.imports.length>0&&F.createElement("section",null,F.createElement("div",{className:"ari-section-title"},r("detailDeps")," \xB7 ",t.imports.length),F.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.imports.slice(0,24).map(p=>F.createElement(Ne,{key:p,onClick:()=>o.copy(p),title:p},p)))),t.importers.length>0&&F.createElement("section",null,F.createElement("div",{className:"ari-section-title"},r("detailImporters")," \xB7 ",t.importers.length),F.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.importers.slice(0,24).map(p=>F.createElement(Ne,{key:p,onClick:()=>o.copy(p),title:p},p.split("/").pop())))),t.snippet&&F.createElement("section",null,F.createElement("div",{className:"ari-section-title"},r("detailSnippet")),F.createElement("pre",{className:"ari-snippet"},t.snippet))))}var Gi={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"\u9879\u76EE\u7ED3\u6784\u56FE\u4E0E AI \u89E3\u8BFB",viewOverview:"\u603B\u89C8",viewInteraction:"\u4EA4\u4E92\u5C42",viewLogic:"\u4EE3\u7801\u903B\u8F91",viewFlow:"\u6D41\u7A0B",viewData:"\u6570\u636E\u6D41",refresh:"\u91CD\u65B0\u5206\u6790",analyzing:"\u5206\u6790\u4E2D",ready:"\u5DF2\u5206\u6790",idle:"\u672A\u5206\u6790",failed:"\u5206\u6790\u5931\u8D25",scanning:"\u6B63\u5728\u626B\u63CF",loadCached:"\u5DF2\u8F7D\u5165\u4E0A\u6B21\u5206\u6790",fit:"\u9002\u914D\u89C6\u56FE",search:"\u641C\u7D22\u8282\u70B9",openFull:"\u5728\u5B8C\u6574\u9875\u9762\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236",interpret:"AI \u89E3\u8BFB",interpreting:"\u89E3\u8BFB\u4E2D\u2026",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",close:"\u5173\u95ED",edit:"\u7F16\u8F91",scanNow:"\u5F00\u59CB\u5206\u6790",rescan:"\u91CD\u65B0\u626B\u63CF",openNode:"\u67E5\u770B\u8BE6\u60C5",chooseProject:"\u9009\u62E9\u9879\u76EE",projectCard:"\u9879\u76EE",scaleCard:"\u89C4\u6A21",entryCard:"\u5165\u53E3",entryHint:"\u8BF7\u6C42\u4ECE\u8FD9\u4E9B\u5730\u65B9\u8FDB\u5165\u7CFB\u7EDF",hubCard:"\u67A2\u7EBD",hubHint:"\u88AB\u5F15\u7528\u6700\u591A\u3001\u7B26\u53F7\u6700\u591A\u7684\u6A21\u5757",orderCard:"\u9605\u8BFB\u987A\u5E8F",mapCard:"\u7ED3\u6784\u5730\u56FE",mapHint:"\u70B9\u51FB\u8282\u70B9\u67E5\u770B\u8BE6\u60C5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u62D6\u62FD\u5E73\u79FB",aiCard:"AI \u89E3\u8BFB",aiEmpty:"\u8FD8\u6CA1\u6709\u89E3\u8BFB\u3002\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u8BA9\u5F53\u524D\u6A21\u578B\u8BFB\u4E00\u904D\u8FD9\u5F20\u56FE\u3002",aiSaved:"\u89E3\u8BFB\u5DF2\u5199\u5165 overlay.json\uFF0C\u4E0B\u6B21\u6253\u5F00\u8FD8\u5728\u3002",emptyNoProject:"\u8FD8\u6CA1\u6709\u9009\u62E9\u8981\u5206\u6790\u7684\u9879\u76EE",emptyNoProjectHint:"Ariadne \u4F1A\u81EA\u52A8\u5206\u6790\u5F53\u524D\u4F1A\u8BDD\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u624B\u52A8\u586B\u4E00\u4E2A\u7EDD\u5BF9\u8DEF\u5F84\u3002",emptyNoFacts:"\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",emptyNoFactsHint:"\u70B9\u300C\u5F00\u59CB\u5206\u6790\u300D\u626B\u63CF\u9879\u76EE\u7ED3\u6784\u3002\u5927\u4ED3\u5E93\u4F1A\u5148\u7ED9\u51FA\u4E3B\u5E72\u7684\u5F62\u72B6\uFF0C\u518D\u6309\u9700\u5C55\u5F00\u3002",emptyView:"\u8FD9\u4E2A\u89C6\u56FE\u6CA1\u6709\u5185\u5BB9",emptyViewHint:"\u53EF\u80FD\u662F\u9879\u76EE\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u7ED3\u6784\uFF0C\u6216\u8005\u5F53\u524D\u5206\u6790\u6DF1\u5EA6\u6CA1\u6709\u8986\u76D6\u5230\u3002",pathPlaceholder:"/absolute/path/to/project",kindRoute:"\u8DEF\u7531",kindEntry:"\u5165\u53E3",kindComponent:"\u7EC4\u4EF6",kindFunction:"\u51FD\u6570",kindHandler:"\u5904\u7406",kindEvent:"\u4E8B\u4EF6",kindModule:"\u6A21\u5757",kindData:"\u6570\u636E",kindApi:"\u63A5\u53E3",kindDb:"\u6570\u636E\u5E93",kindEnv:"\u73AF\u5883",kindLayer:"\u5206\u5C42",kindPlaceholder:"\u7A7A",kindNote:"\u6CE8\u89E3",detailOverview:"\u6982\u89C8",detailSymbols:"\u7B26\u53F7",detailDeps:"\u4F9D\u8D56",detailImporters:"\u88AB\u5F15\u7528",detailSnippet:"\u4EE3\u7801\u7247\u6BB5",detailNote:"\u6CE8\u89E3",detailNoteHint:"\u5199\u5728\u8FD9\u91CC\u7684\u6CE8\u89E3\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u91CC\u7684 overlay.json\uFF0C\u548C AI \u7684\u6539\u52A8\u653E\u5728\u4E00\u8D77\u3002",detailNoFile:"\u8FD9\u4E2A\u8282\u70B9\u6CA1\u6709\u5BF9\u5E94\u6587\u4EF6",detailLines:"\u884C",detailExports:"\u5BFC\u51FA",statusRunning:"\u6B63\u5728\u5206\u6790",statusIdle:"\u5F85\u5206\u6790",statusDone:"\u5206\u6790\u5B8C\u6210",statusError:"\u51FA\u9519\u4E86",statusFiles:"\u6587\u4EF6",legend:"\u56FE\u4F8B",nodesCount:"\u8282\u70B9",edgesCount:"\u8FDE\u7EBF",zoomHint:"\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB",rightTitle:"\u7ED3\u6784\u901F\u89C8",rightContext:"\u5F53\u524D\u8282\u70B9",rightNoSelection:"\u5728 Ariadne \u9875\u9762\u91CC\u70B9\u4E00\u4E2A\u8282\u70B9\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u7684\u7ED3\u6784\u3002",rightSummary:"\u9879\u76EE\u6458\u8981",rightViews:"\u89C6\u56FE",rightAi:"AI \u89E3\u8BFB",rightStatus:"\u5206\u6790\u72B6\u6001",rightOpenPage:"\u6253\u5F00\u5B8C\u6574\u9875\u9762",setView:"\u9ED8\u8BA4\u9875\u9762",setViewHint:"\u6253\u5F00 Ariadne \u65F6\u5148\u770B\u5230\u54EA\u4E00\u9875\u3002",setAuto:"\u81EA\u52A8\u5206\u6790",setAutoHint:"\u6253\u5F00\u9875\u9762\u65F6\u662F\u5426\u81EA\u52A8\u626B\u63CF\uFF1Bwatch \u4F1A\u5728\u540E\u7EED\u7248\u672C\u652F\u6301\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u3002",setAutoOnOpen:"\u6253\u5F00\u5373\u5206\u6790",setAutoManual:"\u624B\u52A8",setAutoWatch:"\u6587\u4EF6\u53D8\u66F4\u589E\u91CF",setDepth:"\u5206\u6790\u89C4\u6A21",setDepthHint:"\u5355\u6B21\u6700\u591A\u89E3\u6790\u591A\u5C11\u4E2A\u4EE3\u7801\u6587\u4EF6\uFF1B\u8D85\u51FA\u540E\u6309\u201C\u6D45\u5C42\u3001\u6E90\u7801\u76EE\u5F55\u3001\u975E\u6D4B\u8BD5\u201D\u4F18\u5148\u4FDD\u7559\u3002",setMaxFiles:"\u6700\u5927\u6587\u4EF6\u6570",setMaxBytes:"\u5355\u6587\u4EF6\u4E0A\u9650",setInclude:"\u5305\u542B glob",setIncludeHint:"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u7A7A = \u5168\u90E8\u4EE3\u7801\u6587\u4EF6\u3002\u4F8B\u5982 src/**",setExclude:"\u6392\u9664 glob",setExcludeHint:"\u6BCF\u884C\u4E00\u4E2A\u3002\u4F8B\u5982 **/*.test.ts\u3001legacy/**",setPython:"\u89E3\u6790 Python",setPythonHint:"\u7528 CPython \u7684 ast \u6A21\u5757\u89E3\u6790 .py\uFF1B\u627E\u4E0D\u5230\u89E3\u91CA\u5668\u65F6\u9000\u5316\u4E3A\u6B63\u5219\u8FD1\u4F3C\u3002",setAi:"AI \u89E3\u8BFB",setAiHint:"\u5141\u8BB8\u9875\u9762\u4E0A\u7684\u300CAI \u89E3\u8BFB\u300D\u6309\u94AE\u8C03\u7528\u6A21\u578B\u3002",setModel:"\u89E3\u8BFB\u6A21\u578B",setModelHint:"\u9ED8\u8BA4\u8DDF\u968F DSH \u7684\u9ED8\u8BA4\u6A21\u578B\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u6307\u5B9A\u3002",setScope:"\u89E3\u8BFB\u7C92\u5EA6",setScopeView:"\u6574\u5F20\u56FE",setScopeModule:"\u5355\u4E2A\u6A21\u5757",setLayout:"\u56FE\u5E03\u5C40",setDirection:"\u65B9\u5411",setDirectionRight:"\u4ECE\u5DE6\u5230\u53F3",setDirectionDown:"\u4ECE\u4E0A\u5230\u4E0B",setDensity:"\u5BC6\u5EA6",setDensityCompact:"\u7D27\u51D1",setDensityComfortable:"\u5BBD\u677E",setAnimate:"\u52A8\u753B",setAnimateHint:"AI \u65B0\u589E\u7684\u8FDE\u7EBF\u4F7F\u7528\u6D41\u52A8\u865A\u7EBF\u3002",setLang:"\u754C\u9762\u8BED\u8A00",setLangAuto:"\u8DDF\u968F\u5BBF\u4E3B",setStorage:"\u5B58\u50A8",setStorageHint:"\u5206\u6790\u4EA7\u7269\u5199\u5728\u9879\u76EE\u91CC\u7684\u8FD9\u4E2A\u76EE\u5F55\uFF0C\u53EF\u63D0\u4EA4\u3001\u53EF\u5206\u4EAB\u3002",setAtlasDir:"\u4EA7\u7269\u76EE\u5F55",setClearCache:"\u6E05\u7A7A\u672C\u673A\u7F13\u5B58",setClearCacheHint:"\u5220\u9664\u4E8B\u5B9E\u5C42\u7F13\u5B58\uFF08\u4E0D\u52A8 overlay.json\uFF09\uFF0C\u4E0B\u6B21\u6253\u5F00\u4F1A\u91CD\u65B0\u626B\u63CF\u3002",setClearOverlay:"\u5220\u9664\u9879\u76EE\u91CC\u7684 overlay.json",setClearOverlayHint:"\u6062\u590D\u4E3A\u7EAF\u81EA\u52A8\u7ED3\u679C\uFF0CAI \u7684\u6539\u52A8\u4E0E\u6CE8\u89E3\u4F1A\u4E00\u8D77\u6D88\u5931\u3002",setCurrentProject:"\u5F53\u524D\u9879\u76EE",setPythonFound:"Python \u89E3\u6790\u5668",setPythonMissing:"\u672A\u627E\u5230 Python \u89E3\u91CA\u5668\uFF08\u4F7F\u7528\u6B63\u5219\u8FD1\u4F3C\uFF09",setSaved:"\u5DF2\u4FDD\u5B58",setDanger:"\u5371\u9669\u64CD\u4F5C",toastScanStarted:"\u5DF2\u5F00\u59CB\u5206\u6790",toastNoteSaved:"\u6CE8\u89E3\u5DF2\u4FDD\u5B58",toastSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",toastCleared:"\u5DF2\u6E05\u7A7A",aiDisabled:"AI \u89E3\u8BFB\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED",noModel:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u91CC\u6307\u5B9A",openInPage:"\u5728 Ariadne \u4E2D\u6253\u5F00",openFile:"\u6253\u5F00\u6587\u4EF6",selectProject:"\u5207\u6362\u9879\u76EE\u2026"},lk={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"Project structure graphs and AI reading",viewOverview:"Overview",viewInteraction:"Interaction",viewLogic:"Code logic",viewFlow:"Flow",viewData:"Data flow",refresh:"Analyze again",analyzing:"Analyzing",ready:"Analyzed",idle:"Not analyzed",failed:"Failed",scanning:"Scanning",loadCached:"Loaded from cache",fit:"Fit view",search:"Find node",openFull:"Open full page",copyPath:"Copy path",copied:"Copied",interpret:"Explain with AI",interpreting:"Explaining\u2026",save:"Save",cancel:"Cancel",close:"Close",edit:"Edit",scanNow:"Start analysis",rescan:"Analyze again",openNode:"Details",chooseProject:"Choose project",projectCard:"Project",scaleCard:"Size",entryCard:"Entry points",entryHint:"Where requests enter the system",hubCard:"Hubs",hubHint:"Modules with the most references and symbols",orderCard:"Reading order",mapCard:"Structure map",mapHint:"Click a node for details; scroll to zoom, drag to pan",aiCard:"AI reading",aiEmpty:"No reading yet. Ask the current model to read this graph.",aiSaved:"Saved into overlay.json and kept for next time.",emptyNoProject:"No project selected",emptyNoProjectHint:"Ariadne follows the session working directory. You can also paste an absolute path.",emptyNoFacts:"Nothing analyzed yet",emptyNoFactsHint:"Start an analysis. Large repos first get the backbone shape, then details on demand.",emptyView:"This view is empty",emptyViewHint:"The project may not have that structure, or the current depth missed it.",pathPlaceholder:"/absolute/path/to/project",kindRoute:"route",kindEntry:"entry",kindComponent:"component",kindFunction:"function",kindHandler:"handler",kindEvent:"event",kindModule:"module",kindData:"data",kindApi:"API",kindDb:"database",kindEnv:"env",kindLayer:"layer",kindPlaceholder:"empty",kindNote:"note",detailOverview:"Overview",detailSymbols:"Symbols",detailDeps:"Imports",detailImporters:"Imported by",detailSnippet:"Snippet",detailNote:"Note",detailNoteHint:"Notes are stored in the project overlay.json together with AI edits.",detailNoFile:"This node has no file",detailLines:"lines",detailExports:"Exports",statusRunning:"Analyzing",statusIdle:"Idle",statusDone:"Ready",statusError:"Error",statusFiles:"files",legend:"Legend",nodesCount:"nodes",edgesCount:"edges",zoomHint:"Scroll to zoom \xB7 drag to pan",rightTitle:"Structure",rightContext:"Selected node",rightNoSelection:"Click a node in the Ariadne page to see its structure here.",rightSummary:"Project summary",rightViews:"Views",rightAi:"AI reading",rightStatus:"Analysis",rightOpenPage:"Open full page",setView:"Default page",setViewHint:"Which page opens first.",setAuto:"Analyze on open",setAutoHint:"Scan when the page opens; watch mode arrives later.",setAutoOnOpen:"On open",setAutoManual:"Manual",setAutoWatch:"On file change",setDepth:"Analysis size",setDepthHint:"Maximum code files parsed per run; the rest are dropped by depth and role.",setMaxFiles:"Max files",setMaxBytes:"Max file size",setInclude:"Include globs",setIncludeHint:"One per line; empty = all code files, e.g. src/**",setExclude:"Exclude globs",setExcludeHint:"One per line, e.g. **/*.test.ts, legacy/**",setPython:"Parse Python",setPythonHint:"Uses CPython ast; falls back to a regex approximation without an interpreter.",setAi:"AI reading",setAiHint:"Allow the on-page Explain button to call a model.",setModel:"Model",setModelHint:"Follows the DSH default model unless set here.",setScope:"Scope",setScopeView:"Whole graph",setScopeModule:"Single module",setLayout:"Layout",setDirection:"Direction",setDirectionRight:"Left to right",setDirectionDown:"Top to bottom",setDensity:"Density",setDensityCompact:"Compact",setDensityComfortable:"Comfortable",setAnimate:"Animation",setAnimateHint:"AI-added edges render as flowing dashes.",setLang:"Interface language",setLangAuto:"Follow host",setStorage:"Storage",setStorageHint:"Analysis artifacts live in this project folder and can be committed.",setAtlasDir:"Artifact folder",setClearCache:"Clear local cache",setClearCacheHint:"Drops the facts cache (keeps overlay.json); next open rescans.",setClearOverlay:"Delete overlay.json",setClearOverlayHint:"Restores pure automatic output; AI edits and notes are removed.",setCurrentProject:"Current project",setPythonFound:"Python parser",setPythonMissing:"No Python interpreter (regex approximation)",setSaved:"Saved",setDanger:"Danger zone",toastScanStarted:"Analysis started",toastNoteSaved:"Note saved",toastSettingsSaved:"Settings saved",toastCleared:"Cleared",aiDisabled:"AI reading is disabled in settings",noModel:"No model available; pick one in settings",openInPage:"Open in Ariadne",openFile:"Open file",selectProject:"Switch project\u2026"},ck={zh:Gi,en:lk};function Hn(e){let t=ck[e]||Gi,n=Gi;return r=>t[r]??n[r]??r}function $n(e,t){if(e==="zh"||e==="en")return e;let n=String(t||"").toLowerCase();return n.startsWith("zh")?"zh":n.startsWith("en")?"en":"zh"}function Zi(e,t){let n=(()=>{try{if(typeof t=="function"){let i=t();if(typeof i=="string"&&i.trim())return i}}catch{}try{return document.documentElement.lang||"zh"}catch{return"zh"}})(),r=$n(e.snapshot?.settings?.locale,n);return[D.useMemo(()=>Hn(r),[r]),r]}function Xi(e){let t=e.snapshot?.active;return t?{name:t.name,root:t.root}:null}function dk(e){let{state:t,tr:n,actions:r}=e,o=Xi(t),[i,a]=D.useState(!1),[s,l]=D.useState(""),c=()=>{let d=s.trim();d&&r.activate(d),a(!1),l("")};return D.createElement("div",{className:"ari-topbar",style:{flexWrap:"wrap"}},D.createElement("div",{className:"ari-brand"},D.createElement("span",{className:"ari-logo"},D.createElement(Te,{size:16,active:!0})),D.createElement("span",{className:"ari-title"},"Ariadne")),o?D.createElement("div",{className:"ari-project"},D.createElement("button",{type:"button",className:"ari-project-name ari-link",title:n("selectProject"),onClick:()=>a(d=>!d),style:{border:"none",background:"transparent",padding:0,font:"inherit",cursor:"pointer"}},o.name),e.compact?null:D.createElement("span",{className:"ari-project-path",title:o.root},o.root)):null,D.createElement("div",{className:"ari-spacer"}),D.createElement(qr,{status:t.snapshot?.status,tr:n}),o?D.createElement(D.Fragment,null,D.createElement(de,{variant:"ghost",onClick:()=>a(d=>!d),title:n("selectProject")},n("selectProject").replace("\u2026","")),D.createElement(de,{icon:D.createElement(et,null),onClick:r.scan},n("rescan"))):null,i?D.createElement("div",{style:{flexBasis:"100%",display:"flex",gap:8,paddingTop:6}},D.createElement("input",{className:"ari-input",style:{fontFamily:"var(--dsh-font-family-code, ui-monospace, monospace)",fontSize:11.5},value:s,placeholder:n("pathPlaceholder"),onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Enter"&&c(),d.key==="Escape"&&a(!1)},autoFocus:!0}),D.createElement(de,{variant:"primary",onClick:c},n("scanNow")),D.createElement(de,{variant:"ghost",onClick:()=>a(!1)},n("cancel"))):null)}function Ki(e){let{state:t,actions:n}=e,[r]=Zi(t,e.hostLanguage),o=t.activeView||"overview",i=a=>n.setView(a);return D.createElement("div",{className:"ari-root"},D.createElement(dk,{state:t,tr:r,actions:n}),t.error?D.createElement("div",{className:"ari-error",style:{alignItems:"center"}},D.createElement("span",{style:{flex:1}},t.error),n.retry?D.createElement(de,{variant:"ghost",onClick:n.retry},"\u91CD\u8BD5"):null,n.dismissError?D.createElement(He,{title:r("close"),onClick:n.dismissError},D.createElement("span",{style:{fontSize:12}},"\u2715")):null):null,D.createElement("div",{className:"ari-body"},D.createElement("div",{className:"ari-main"},t.snapshot?.active?D.createElement(Wi,{state:t,tr:r,onPick:i}):null,o==="overview"?D.createElement(qi,{state:t,actions:n,tr:r,lang:"zh"}):D.createElement(ji,{state:t,actions:n,tr:r,view:o})),t.node||t.nodeLoading?D.createElement(Yi,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?D.createElement("div",{className:"ari-toast"},t.toast):null)}function Ui(e){let{state:t,actions:n}=e,[r]=Zi(t,e.hostLanguage),o=t.activeView||"overview";return D.createElement("div",{className:"ari-root ari-inline"},D.createElement("div",{className:"ari-topbar",style:{minHeight:44,paddingTop:0}},D.createElement("div",{className:"ari-brand"},D.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},D.createElement(Te,{size:14,active:!0})),D.createElement("span",{className:"ari-title",style:{fontSize:13}},"Ariadne")),Xi(t)?D.createElement("span",{className:"ari-project-name"},Xi(t).name):null,D.createElement("div",{className:"ari-spacer"}),D.createElement(qr,{status:t.snapshot?.status,tr:r}),D.createElement(de,{variant:"ghost",icon:D.createElement(dn,{size:13}),onClick:()=>e.onOpenPanel?.()},r("openFull")),D.createElement(de,{icon:D.createElement(et,null),onClick:n.scan},r("rescan"))),t.snapshot?.active?D.createElement(Wi,{state:t,tr:r,onPick:i=>n.setView(i),compact:!0}):null,t.error?D.createElement("div",{className:"ari-error"},t.error):null,D.createElement("div",{className:"ari-body"},D.createElement("div",{className:"ari-main"},o==="overview"?D.createElement(qi,{state:t,actions:n,tr:r,lang:"zh",compact:!0}):D.createElement(ji,{state:t,actions:n,tr:r,view:o,compact:!0})),t.node||t.nodeLoading?D.createElement(Yi,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?D.createElement("div",{className:"ari-toast"},t.toast):null)}function Qi(e){let{state:t,actions:n}=e,[r]=Zi(t,e.hostLanguage),[o,i]=D.useState(!1),a=t.snapshot,s=a?.summary,l=s?.counts||{},c=t.node,d=t.activeView||"overview",f=t.aiText[`view:${d}`]||d==="overview"&&t.graphs.overview?.overviewText||"",u=a?.settings?.ai?.enabled!==!1,h=async()=>{if(c){i(!0);try{await n.interpret({nodeId:c.id})}finally{i(!1)}}};return D.createElement("div",{className:"ari-root ari-right"},D.createElement("div",{className:"ari-right-head"},D.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},D.createElement(Te,{size:14,active:!0})),D.createElement("strong",{style:{fontSize:13}},r("rightTitle")),D.createElement("div",{className:"ari-spacer"}),D.createElement(He,{title:r("rightOpenPage"),onClick:()=>e.onOpenPanel?.()},D.createElement(dn,{size:14})),D.createElement(He,{title:r("rescan"),onClick:n.scan},D.createElement(et,{size:14}))),t.error?D.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,a?.active?D.createElement(D.Fragment,null,D.createElement("section",{className:"ari-right-section"},D.createElement("div",{className:"ari-right-title"},r("rightStatus")),D.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},D.createElement(qr,{status:a.status,tr:r}),s?.durationMs?D.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},`${(s.durationMs/1e3).toFixed(1)}s`):null)),s?D.createElement("section",{className:"ari-right-section"},D.createElement("div",{className:"ari-right-title"},r("rightSummary")),D.createElement("div",{style:{fontSize:13,fontWeight:600}},s.name),D.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:s.root},s.root),D.createElement("div",{className:"ari-metrics","data-compact":"1",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))",marginTop:4}},D.createElement("div",{className:"ari-metric"},D.createElement("span",{className:"ari-metric-num"},l.files??0),D.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),D.createElement("div",{className:"ari-metric"},D.createElement("span",{className:"ari-metric-num"},l.components??0),D.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),D.createElement("div",{className:"ari-metric"},D.createElement("span",{className:"ari-metric-num"},l.routes??0),D.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531"))),D.createElement("div",{className:"ari-chips",style:{marginTop:2}},(s.stack||[]).slice(0,6).map(g=>D.createElement(Ne,{key:g.name},g.name)))):null,D.createElement("section",{className:"ari-right-section"},D.createElement("div",{className:"ari-right-title"},r("rightViews")),D.createElement("div",{className:"ari-chips"},(a?.views||[]).map(g=>{let b=Ht[g]||Ht.overview,v=(a?.catalog||[]).find(y=>y.id===g);return D.createElement(Ne,{key:g,tone:d===g?"accent":void 0,onClick:()=>n.setView(g),title:v?.title},D.createElement(b,{size:12}),v?.title||g,v?.count?D.createElement("span",{style:{opacity:.6}},v.count):null)}))),D.createElement("section",{className:"ari-right-section"},D.createElement("div",{className:"ari-right-title"},r("rightContext")),c?D.createElement("div",{style:{display:"flex",flexDirection:"column",gap:6}},D.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0}},D.createElement("span",{className:"ari-legend-swatch",style:{color:ct[c.kind]||"var(--ari-text-3)",width:7,height:7,borderRadius:4}}),D.createElement("span",{style:{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},c.name),D.createElement(Ne,null,Ln(r,c.kind))),c.file?D.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)"}},c.file,":",c.line):null,c.symbols?.length?D.createElement("div",{className:"ari-chips"},c.symbols.slice(0,8).map(g=>D.createElement(Ne,{key:g.name,title:g.kind},g.name))):null,c.note?.text?D.createElement(je,{text:c.note.text,compact:!0}):null,D.createElement("div",{style:{display:"flex",gap:6}},D.createElement(de,{variant:"ghost",icon:D.createElement(xt,{size:13}),disabled:o||!u,title:u?void 0:r("aiDisabled"),onClick:h},r(o?"interpreting":"interpret")),D.createElement(de,{variant:"ghost",onClick:()=>e.onOpenPanel?.()},r("rightOpenPage")))):D.createElement("div",{style:{fontSize:12,color:"var(--ari-text-3)",lineHeight:1.6}},r("rightNoSelection"))),f?D.createElement("section",{className:"ari-right-section"},D.createElement("div",{className:"ari-right-title"},r("rightAi")),D.createElement(je,{text:f,compact:!0})):null):D.createElement(Se,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}))}function Ji(e){return D.createElement(Te,{size:e.size||18,active:e.active})}var W=Ie(require("react"),1);var uk=["overview","interaction","logic","flow","data"];function fk(e,t){return e(`view${t.charAt(0).toUpperCase()}${t.slice(1)}`)}function ea(e){let{state:t,tr:n,api:r}=e,o=t.snapshot?.settings,[i,a]=W.useState(null),[s,l]=W.useState(""),[c,d]=W.useState(""),[f,u]=W.useState("");if(W.useEffect(()=>{r.models().then(a).catch(()=>a({available:[],resolved:null}))},[]),W.useEffect(()=>{o&&(l((o.analysis.include||[]).join(`
`)),d((o.analysis.exclude||[]).join(`
`)),u(o.atlasDir))},[o?.analysis.include?.join("|"),o?.analysis.exclude?.join("|"),o?.atlasDir]),!o)return W.createElement("div",{className:"ari-settings"},"\u2026");let h=async p=>{let x=await r.save(p);return x?r.toast(n("setSaved")):r.toast(String(t.error||n("failed"))),x},g=p=>{try{return typeof window<"u"&&window.confirm(p)}catch{return!1}},b=i?.available||[],v=[{id:"",label:"\u8DDF\u968F DSH \u9ED8\u8BA4"},...b.map(p=>({id:p.id,label:p.name||p.id}))],y=o.ai.provider||"",_=W.useMemo(()=>{let x=b.find(k=>k.id===y)?.models||[];return[{id:"",label:"\u9ED8\u8BA4\u6A21\u578B"},...x.map(k=>({id:k.id,label:k.name||k.id}))]},[b,y]),m=t.snapshot?.status?.python;return W.createElement("div",{className:"ari-settings"},t.error?W.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setView")),W.createElement("div",{className:"ari-group-hint"},n("setViewHint")),W.createElement(me,{label:n("setView")},W.createElement(dt,{value:o.defaultView,options:uk.map(p=>({id:p,label:fk(n,p)})),onChange:p=>h({defaultView:p})})),W.createElement(me,{label:n("setLang")},W.createElement(dt,{value:o.locale,options:[{id:"auto",label:n("setLangAuto")},{id:"zh",label:"\u4E2D\u6587"},{id:"en",label:"English"}],onChange:p=>h({locale:p})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setLayout")),W.createElement(me,{label:n("setDirection")},W.createElement(dt,{value:o.layout.direction,options:[{id:"RIGHT",label:n("setDirectionRight")},{id:"DOWN",label:n("setDirectionDown")}],onChange:p=>h({layout:{direction:p}})})),W.createElement(me,{label:n("setDensity")},W.createElement(dt,{value:o.layout.density,options:[{id:"compact",label:n("setDensityCompact")},{id:"comfortable",label:n("setDensityComfortable")}],onChange:p=>h({layout:{density:p}})})),W.createElement(me,{label:n("setAnimate"),hint:n("setAnimateHint")},W.createElement(Bn,{checked:o.layout.animate!==!1,onChange:p=>h({layout:{animate:p}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAuto")),W.createElement("div",{className:"ari-group-hint"},n("setAutoHint")),W.createElement(me,{label:n("setAuto")},W.createElement(dt,{value:o.autoAnalyze,options:[{id:"onOpen",label:n("setAutoOnOpen")},{id:"manual",label:n("setAutoManual")},{id:"watch",label:`${n("setAutoWatch")} \xB7 \u672A\u652F\u6301`}],onChange:p=>{if(p==="watch"){r.toast("\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u8FD8\u6CA1\u5B9E\u73B0\uFF0C\u5148\u6309\u201C\u624B\u52A8\u201D\u5904\u7406");return}h({autoAnalyze:p})}})),W.createElement(me,{label:n("setDepth"),hint:n("setDepthHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-end"}},W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxFiles"),W.createElement(Zr,{value:o.analysis.maxFiles,min:0,max:5e4,step:200,onCommit:p=>h({analysis:{maxFiles:p}})})),W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxBytes")," (KB)",W.createElement(Zr,{value:Math.round(o.analysis.maxFileBytes/1024),min:8,max:8192,step:64,onCommit:p=>h({analysis:{maxFileBytes:p*1024}})})))),W.createElement(me,{label:n("setInclude"),hint:n("setIncludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:s,rows:3,spellCheck:!1,onChange:p=>l(p.target.value),onBlur:()=>h({analysis:{include:s.split(`
`).map(p=>p.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setExclude"),hint:n("setExcludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:c,rows:3,spellCheck:!1,onChange:p=>d(p.target.value),onBlur:()=>h({analysis:{exclude:c.split(`
`).map(p=>p.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setPython"),hint:m?.available?`${n("setPythonFound")} \xB7 ${m.version}`:n("setPythonMissing")},W.createElement(Bn,{checked:o.analysis.python!==!1,onChange:p=>h({analysis:{python:p}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAi")),W.createElement(me,{label:n("setAi"),hint:n("setAiHint")},W.createElement(Bn,{checked:o.ai.enabled!==!1,onChange:p=>h({ai:{enabled:p}})})),W.createElement(me,{label:n("setModel"),hint:i?.resolved?`\u5F53\u524D\u751F\u6548\uFF1A${i.resolved.provider} / ${i.resolved.model}`:n("setModelHint")},W.createElement("div",{style:{display:"flex",gap:8}},W.createElement(Kr,{value:y,width:150,options:v,onChange:p=>h({ai:{provider:p||null,model:null}})}),W.createElement(Kr,{value:o.ai.model||"",width:170,options:_,onChange:p=>h({ai:{model:p||null}})}))),W.createElement(me,{label:n("setScope"),hint:n("setModelHint")},W.createElement(dt,{value:o.ai.scope,options:[{id:"view",label:n("setScopeView")},{id:"module",label:n("setScopeModule")}],onChange:p=>h({ai:{scope:p}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setStorage")),W.createElement("div",{className:"ari-group-hint"},n("setStorageHint")),W.createElement(me,{label:n("setAtlasDir"),stack:!0},W.createElement(ya,{value:f,mono:!0,onCommit:p=>h({atlasDir:p})})),W.createElement(me,{label:n("setCurrentProject"),stack:!0},W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-2)",wordBreak:"break-all"}},t.snapshot?.active?.root||"\u2014"),t.snapshot?.overlay?W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.snapshot.overlay.file):null)),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title",style:{color:"var(--ari-k-entry)"}},n("setDanger")),W.createElement(me,{label:n("setClearCache"),hint:n("setClearCacheHint")},W.createElement(de,{onClick:()=>{g(n("setClearCacheHint"))&&r.resetCache()}},n("setClearCache"))),W.createElement(me,{label:n("setClearOverlay"),hint:n("setClearOverlayHint")},W.createElement(de,{onClick:()=>{g(n("setClearOverlayHint"))&&r.resetOverlay()}},n("setClearOverlay")))),W.createElement(va,{text:t.toast}))}var an="ariadne",ta="ariadne",hk="ariadne",hf="ariadne-structure",pf="dsh-ariadne/structure",pk=`${String(ua)}
${String(fa)}`,gk={zh:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"\u9879\u76EE\u7ED3\u6784\u56FE\uFF1A\u4EA4\u4E92\u5C42\u3001\u4EE3\u7801\u903B\u8F91\u3001\u6D41\u7A0B\u4E0E\u6570\u636E\u6D41",rightTitle:"\u7ED3\u6784\u901F\u89C8"},en:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"Project structure graphs: interaction, logic, flow and data",rightTitle:"Structure"}},mk=["slots","locale"];function yk(e){return e.replace(/\\/g,"/").split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t).replace(/%3A/gi,":")).join("/")}function bk(e){let t=new cn,n={steps:[],errors:[]},r=(u,h,g)=>{try{let b=h();return n.steps.push(u),b}catch(b){return n.errors.push({step:u,message:String(b?.message??b)}),g}},o=()=>{try{n.href=typeof location<"u"?`${location.origin}${location.pathname}`:"",_e("client-report",{report:n,ua:typeof navigator<"u"?navigator.userAgent:""}).catch(()=>{})}catch{}},i=(u,h,g)=>r(u,()=>e.effect(h,g),()=>{});r("locale",()=>e.effect(()=>e.locale.register(an,gk),"ariadne: locale dictionaries"),()=>{});let a=e.locale.bind(an);i("styles",()=>{let u=document.createElement("style");return u.setAttribute("data-ariadne-style","1"),u.textContent=pk,document.head.appendChild(u),()=>{try{u.remove()}catch{}}},"ariadne: styles"),i("bridge",()=>(t.boot(),()=>t.dispose()),"ariadne: host bridge");let s=()=>{try{let u=e.locale,h=[typeof u.get=="function"?u.get():void 0,typeof u.current=="function"?u.current():void 0,u.language,u.locale,u.preference];for(let g of h)if(typeof g=="string"&&g.trim())return g}catch{}return document.documentElement.lang||"zh"},l=()=>{try{e.layout?.selectPanel?.(ta)}catch{}},c=()=>{try{e.get?.("sidebarRight")?.openTab?.(hf)}catch{}},d=u=>{try{navigator.clipboard?.writeText(u),t.toast("\u5DF2\u590D\u5236")}catch{}},f={scan:()=>t.scan(),setView:u=>t.setView(u),activate:u=>t.activate(u),selectNode:u=>t.selectNode(u),interpret:u=>t.interpret(u),saveNote:(u,h)=>t.saveNote(u,h),loadView:u=>t.loadView(u),copy:d,openFile:(u,h)=>{let g=t.state.snapshot?.active?.root;if(!g)return;let b=`${g.replace(/\\/g,"/")}/${u}`;try{let v=`dsh-resource://file/absolute/${yk(b)}`;if(e.sidebarRight?.openResource?.(v,{params:{line:h}})!==void 0)return}catch{}d(b)},saveSettings:u=>t.saveSettings(u),models:()=>t.models(),resetCache:async()=>{try{await _e("reset",{what:"cache"}),t.toast("\u5DF2\u6E05\u7A7A\u7F13\u5B58"),t.scan()}catch(u){t.toast(String(u?.message??u))}},resetOverlay:async()=>{try{let u=t.state.snapshot?.overlay?.file;await _e("reset",{what:"overlay",file:u}),t.toast("\u5DF2\u5220\u9664 overlay.json"),t.loadView(t.state.activeView)}catch(u){t.toast(String(u?.message??u))}},toast:u=>t.toast(u),retry:()=>t.reload(),dismissError:()=>t.clearError(),openPanel:l,openRightTab:c,hostLanguage:s};i("sidebar-entry",()=>{let u=e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ta,order:32,label:"Ariadne"},Ji));return()=>{try{u?.()}catch{}}},"ariadne: sidebar entry"),i("main-panel",()=>{let u=e.slots.inject("main",()=>e.slots.register({name:"main",key:ta,locale:an,inject:()=>({api:f,hostLanguage:s,onOpenPanel:l,hooks:{ariadne:t}})},mf));return()=>{try{u?.()}catch{}}},"ariadne: main panel"),i("settings-section",()=>{let u=[];return u.push(e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"ariadne",order:34,label:()=>a("settingsSection"),locale:an,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t}})},vf))),u.push(e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"ariadne"},h=>ue.createElement(Te,{size:h?.size||16,active:h?.active})))),()=>{for(let h of u)try{h?.()}catch{}}},"ariadne: settings section"),i("conversation-view",()=>{let u=e.slots.inject("conversation.view",()=>e.slots.register({name:"conversation.view",id:hk,order:30,locale:an,label:()=>a("viewTab"),inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l,onOpenRightTab:c})},yf));return()=>{try{u?.()}catch{}}},"ariadne: conversation view"),i("right-tab",()=>{let u=e.get?.("sidebarRightTabs");if(!u?.register)return()=>{};let h=u.register({id:pf,kind:hf,priority:"extension",title:()=>a("rightTitle"),guide:[{id:"structure",order:30,title:()=>a("rightTitle"),description:()=>a("settingsDescription"),icon:b=>ue.createElement(Te,{size:b?.size||20,active:!0})}],keepMounted:!0}),g=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:pf,locale:an,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l})},bf));return()=>{try{g?.()}catch{}try{h?.()}catch{}}},"ariadne: right sidebar tab"),i("focus-navigation",()=>{let u=!1,h=t.subscribe(()=>{t.pendingOpen&&!u&&(u=!0,t.pendingOpen=!1,l(),setTimeout(()=>{u=!1},400))});return()=>h()},"ariadne: focus navigation"),setTimeout(o,400),setTimeout(o,2500)}function gf(e,t){try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:e,error:String(t?.stack??t??"").slice(0,4e3)})}).catch(()=>{})}catch{}}var sn=class extends ue.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t){gf(`render:${this.props.label}`,t)}render(){return this.state.error?ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error",style:{margin:0}},"Ariadne \u6E32\u67D3\u5931\u8D25\uFF1A",String(this.state.error?.message??this.state.error))):this.props.children}};function jr(e){return(typeof e?.useAriadne=="function"?e.useAriadne:()=>null)(n=>n)}function mf(e){let t=jr(e);return ue.useEffect(()=>{gf("main-props",new Error("keys="+Object.keys(e).join(",")+" hooks="+typeof e.useAriadne+" api="+typeof e.api))},[]),t?ue.createElement(sn,{label:"main"},ue.createElement(Ki,{state:t,actions:e.api,hostLanguage:e.hostLanguage})):ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function yf(e){let t=jr(e);return t?ue.createElement(sn,{label:"inline"},ue.createElement(Ui,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-inline",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function bf(e){let t=jr(e);return t?ue.createElement(sn,{label:"right"},ue.createElement(Qi,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-right",style:{padding:16}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function vf(e){let t=jr(e),n=$n(t?.snapshot?.settings?.locale,typeof e.hostLanguage=="function"?e.hostLanguage():"zh"),r=ue.useMemo(()=>Hn(n),[n]);return t?ue.createElement(sn,{label:"settings"},ue.createElement(ea,{state:t,tr:r,api:e.api})):ue.createElement("div",{className:"ari-settings"},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}var vk={Markdown:je,MainPage:Ki,InlinePage:Ui,RightPane:Qi,SettingsSection:ea,SidebarIcon:Ji,MainSlot:mf,InlineSlot:yf,RightSlot:bf,SettingsSlot:vf,AriadneMark:Te,makeT:Hn,detectLang:$n};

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
