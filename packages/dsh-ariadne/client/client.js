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
var $h=Object.create;var Yn=Object.defineProperty;var Hh=Object.getOwnPropertyDescriptor;var Vh=Object.getOwnPropertyNames;var Bh=Object.getPrototypeOf,Fh=Object.prototype.hasOwnProperty;var Q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jh=(e,t)=>{for(var n in t)Yn(e,n,{get:t[n],enumerable:!0})},xa=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Vh(t))!Fh.call(e,o)&&o!==n&&Yn(e,o,{get:()=>t[o],enumerable:!(r=Hh(t,o))||r.enumerable});return e};var Ee=(e,t,n)=>(n=e!=null?$h(Bh(e)):{},xa(t||!e||!e.__esModule?Yn(n,"default",{value:e,enumerable:!0}):n,e)),Wh=e=>xa(Yn({},"__esModule",{value:!0}),e);var El=Q(_l=>{"use strict";var cn=require("react");function x0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var b0=typeof Object.is=="function"?Object.is:x0,v0=cn.useState,w0=cn.useEffect,k0=cn.useLayoutEffect,_0=cn.useDebugValue;function E0(e,t){var n=t(),r=v0({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return k0(function(){o.value=n,o.getSnapshot=t,gi(o)&&i({inst:o})},[e,n,t]),w0(function(){return gi(o)&&i({inst:o}),e(function(){gi(o)&&i({inst:o})})},[e]),_0(n),n}function gi(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!b0(e,n)}catch{return!0}}function N0(e,t){return t()}var S0=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?N0:E0;_l.useSyncExternalStore=cn.useSyncExternalStore!==void 0?cn.useSyncExternalStore:S0});var Sl=Q((rE,Nl)=>{"use strict";Nl.exports=El()});var Ml=Q(Cl=>{"use strict";var Rr=require("react"),C0=Sl();function M0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var I0=typeof Object.is=="function"?Object.is:M0,P0=C0.useSyncExternalStore,A0=Rr.useRef,O0=Rr.useEffect,R0=Rr.useMemo,z0=Rr.useDebugValue;Cl.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=A0(null);if(i.current===null){var a={hasValue:!1,value:null};i.current=a}else a=i.current;i=R0(function(){function l(h){if(!c){if(c=!0,d=h,h=r(h),o!==void 0&&a.hasValue){var p=a.value;if(o(p,h))return f=p}return f=h}if(p=f,I0(d,h))return p;var y=r(h);return o!==void 0&&o(p,y)?(d=h,p):(d=h,f=y)}var c=!1,d,f,u=n===void 0?null:n;return[function(){return l(t())},u===null?void 0:function(){return l(u())}]},[t,n,r,o]);var s=P0(e,i[0],i[1]);return O0(function(){a.hasValue=!0,a.value=s},[s]),z0(s),s}});var Pl=Q((iE,Il)=>{"use strict";Il.exports=Ml()});var Vr=Q((IE,Jc)=>{"use strict";var ev="\0",Bt="\0",Kc="",Ei=class{_isDirected=!0;_isMultigraph=!1;_isCompound=!1;_label;_defaultNodeLabelFn=()=>{};_defaultEdgeLabelFn=()=>{};_nodes={};_in={};_preds={};_out={};_sucs={};_edgeObjs={};_edgeLabels={};_nodeCount=0;_edgeCount=0;_parent;_children;constructor(t){t&&(this._isDirected=Object.hasOwn(t,"directed")?t.directed:!0,this._isMultigraph=Object.hasOwn(t,"multigraph")?t.multigraph:!1,this._isCompound=Object.hasOwn(t,"compound")?t.compound:!1),this._isCompound&&(this._parent={},this._children={},this._children[Bt]={})}isDirected(){return this._isDirected}isMultigraph(){return this._isMultigraph}isCompound(){return this._isCompound}setGraph(t){return this._label=t,this}graph(){return this._label}setDefaultNodeLabel(t){return this._defaultNodeLabelFn=t,typeof t!="function"&&(this._defaultNodeLabelFn=()=>t),this}nodeCount(){return this._nodeCount}nodes(){return Object.keys(this._nodes)}sources(){var t=this;return this.nodes().filter(n=>Object.keys(t._in[n]).length===0)}sinks(){var t=this;return this.nodes().filter(n=>Object.keys(t._out[n]).length===0)}setNodes(t,n){var r=arguments,o=this;return t.forEach(function(i){r.length>1?o.setNode(i,n):o.setNode(i)}),this}setNode(t,n){return Object.hasOwn(this._nodes,t)?(arguments.length>1&&(this._nodes[t]=n),this):(this._nodes[t]=arguments.length>1?n:this._defaultNodeLabelFn(t),this._isCompound&&(this._parent[t]=Bt,this._children[t]={},this._children[Bt][t]=!0),this._in[t]={},this._preds[t]={},this._out[t]={},this._sucs[t]={},++this._nodeCount,this)}node(t){return this._nodes[t]}hasNode(t){return Object.hasOwn(this._nodes,t)}removeNode(t){var n=this;if(Object.hasOwn(this._nodes,t)){var r=o=>n.removeEdge(n._edgeObjs[o]);delete this._nodes[t],this._isCompound&&(this._removeFromParentsChildList(t),delete this._parent[t],this.children(t).forEach(function(o){n.setParent(o)}),delete this._children[t]),Object.keys(this._in[t]).forEach(r),delete this._in[t],delete this._preds[t],Object.keys(this._out[t]).forEach(r),delete this._out[t],delete this._sucs[t],--this._nodeCount}return this}setParent(t,n){if(!this._isCompound)throw new Error("Cannot set parent in a non-compound graph");if(n===void 0)n=Bt;else{n+="";for(var r=n;r!==void 0;r=this.parent(r))if(r===t)throw new Error("Setting "+n+" as parent of "+t+" would create a cycle");this.setNode(n)}return this.setNode(t),this._removeFromParentsChildList(t),this._parent[t]=n,this._children[n][t]=!0,this}_removeFromParentsChildList(t){delete this._children[this._parent[t]][t]}parent(t){if(this._isCompound){var n=this._parent[t];if(n!==Bt)return n}}children(t=Bt){if(this._isCompound){var n=this._children[t];if(n)return Object.keys(n)}else{if(t===Bt)return this.nodes();if(this.hasNode(t))return[]}}predecessors(t){var n=this._preds[t];if(n)return Object.keys(n)}successors(t){var n=this._sucs[t];if(n)return Object.keys(n)}neighbors(t){var n=this.predecessors(t);if(n){let o=new Set(n);for(var r of this.successors(t))o.add(r);return Array.from(o.values())}}isLeaf(t){var n;return this.isDirected()?n=this.successors(t):n=this.neighbors(t),n.length===0}filterNodes(t){var n=new this.constructor({directed:this._isDirected,multigraph:this._isMultigraph,compound:this._isCompound});n.setGraph(this.graph());var r=this;Object.entries(this._nodes).forEach(function([a,s]){t(a)&&n.setNode(a,s)}),Object.values(this._edgeObjs).forEach(function(a){n.hasNode(a.v)&&n.hasNode(a.w)&&n.setEdge(a,r.edge(a))});var o={};function i(a){var s=r.parent(a);return s===void 0||n.hasNode(s)?(o[a]=s,s):s in o?o[s]:i(s)}return this._isCompound&&n.nodes().forEach(a=>n.setParent(a,i(a))),n}setDefaultEdgeLabel(t){return this._defaultEdgeLabelFn=t,typeof t!="function"&&(this._defaultEdgeLabelFn=()=>t),this}edgeCount(){return this._edgeCount}edges(){return Object.values(this._edgeObjs)}setPath(t,n){var r=this,o=arguments;return t.reduce(function(i,a){return o.length>1?r.setEdge(i,a,n):r.setEdge(i,a),a}),this}setEdge(){var t,n,r,o,i=!1,a=arguments[0];typeof a=="object"&&a!==null&&"v"in a?(t=a.v,n=a.w,r=a.name,arguments.length===2&&(o=arguments[1],i=!0)):(t=a,n=arguments[1],r=arguments[3],arguments.length>2&&(o=arguments[2],i=!0)),t=""+t,n=""+n,r!==void 0&&(r=""+r);var s=Hn(this._isDirected,t,n,r);if(Object.hasOwn(this._edgeLabels,s))return i&&(this._edgeLabels[s]=o),this;if(r!==void 0&&!this._isMultigraph)throw new Error("Cannot set a named edge when isMultigraph = false");this.setNode(t),this.setNode(n),this._edgeLabels[s]=i?o:this._defaultEdgeLabelFn(t,n,r);var l=tv(this._isDirected,t,n,r);return t=l.v,n=l.w,Object.freeze(l),this._edgeObjs[s]=l,Uc(this._preds[n],t),Uc(this._sucs[t],n),this._in[n][s]=l,this._out[t][s]=l,this._edgeCount++,this}edge(t,n,r){var o=arguments.length===1?_i(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r);return this._edgeLabels[o]}edgeAsObj(){let t=this.edge(...arguments);return typeof t!="object"?{label:t}:t}hasEdge(t,n,r){var o=arguments.length===1?_i(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r);return Object.hasOwn(this._edgeLabels,o)}removeEdge(t,n,r){var o=arguments.length===1?_i(this._isDirected,arguments[0]):Hn(this._isDirected,t,n,r),i=this._edgeObjs[o];return i&&(t=i.v,n=i.w,delete this._edgeLabels[o],delete this._edgeObjs[o],Qc(this._preds[n],t),Qc(this._sucs[t],n),delete this._in[n][o],delete this._out[t][o],this._edgeCount--),this}inEdges(t,n){var r=this._in[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.v===n):o}}outEdges(t,n){var r=this._out[t];if(r){var o=Object.values(r);return n?o.filter(i=>i.w===n):o}}nodeEdges(t,n){var r=this.inEdges(t,n);if(r)return r.concat(this.outEdges(t,n))}};function Uc(e,t){e[t]?e[t]++:e[t]=1}function Qc(e,t){--e[t]||delete e[t]}function Hn(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}return o+Kc+i+Kc+(r===void 0?ev:r)}function tv(e,t,n,r){var o=""+t,i=""+n;if(!e&&o>i){var a=o;o=i,i=a}var s={v:o,w:i};return r&&(s.name=r),s}function _i(e,t){return Hn(e,t.v,t.w,t.name)}Jc.exports=Ei});var td=Q((PE,ed)=>{ed.exports="2.2.4"});var rd=Q((AE,nd)=>{nd.exports={Graph:Vr(),version:td()}});var id=Q((OE,od)=>{var nv=Vr();od.exports={write:rv,read:av};function rv(e){var t={options:{directed:e.isDirected(),multigraph:e.isMultigraph(),compound:e.isCompound()},nodes:ov(e),edges:iv(e)};return e.graph()!==void 0&&(t.value=structuredClone(e.graph())),t}function ov(e){return e.nodes().map(function(t){var n=e.node(t),r=e.parent(t),o={v:t};return n!==void 0&&(o.value=n),r!==void 0&&(o.parent=r),o})}function iv(e){return e.edges().map(function(t){var n=e.edge(t),r={v:t.v,w:t.w};return t.name!==void 0&&(r.name=t.name),n!==void 0&&(r.value=n),r})}function av(e){var t=new nv(e.options).setGraph(e.value);return e.nodes.forEach(function(n){t.setNode(n.v,n.value),n.parent&&t.setParent(n.v,n.parent)}),e.edges.forEach(function(n){t.setEdge({v:n.v,w:n.w,name:n.name},n.value)}),t}});var sd=Q((RE,ad)=>{ad.exports=sv;function sv(e){var t={},n=[],r;function o(i){Object.hasOwn(t,i)||(t[i]=!0,r.push(i),e.successors(i).forEach(o),e.predecessors(i).forEach(o))}return e.nodes().forEach(function(i){r=[],o(i),r.length&&n.push(r)}),n}});var Si=Q((zE,ld)=>{var Ni=class{_arr=[];_keyIndices={};size(){return this._arr.length}keys(){return this._arr.map(function(t){return t.key})}has(t){return Object.hasOwn(this._keyIndices,t)}priority(t){var n=this._keyIndices[t];if(n!==void 0)return this._arr[n].priority}min(){if(this.size()===0)throw new Error("Queue underflow");return this._arr[0].key}add(t,n){var r=this._keyIndices;if(t=String(t),!Object.hasOwn(r,t)){var o=this._arr,i=o.length;return r[t]=i,o.push({key:t,priority:n}),this._decrease(i),!0}return!1}removeMin(){this._swap(0,this._arr.length-1);var t=this._arr.pop();return delete this._keyIndices[t.key],this._heapify(0),t.key}decrease(t,n){var r=this._keyIndices[t];if(n>this._arr[r].priority)throw new Error("New priority is greater than current priority. Key: "+t+" Old: "+this._arr[r].priority+" New: "+n);this._arr[r].priority=n,this._decrease(r)}_heapify(t){var n=this._arr,r=2*t,o=r+1,i=t;r<n.length&&(i=n[r].priority<n[i].priority?r:i,o<n.length&&(i=n[o].priority<n[i].priority?o:i),i!==t&&(this._swap(t,i),this._heapify(i)))}_decrease(t){for(var n=this._arr,r=n[t].priority,o;t!==0&&(o=t>>1,!(n[o].priority<r));)this._swap(t,o),t=o}_swap(t,n){var r=this._arr,o=this._keyIndices,i=r[t],a=r[n];r[t]=a,r[n]=i,o[a.key]=t,o[i.key]=n}};ld.exports=Ni});var Ci=Q((TE,cd)=>{var lv=Si();cd.exports=dv;var cv=()=>1;function dv(e,t,n,r){return uv(e,String(t),n||cv,r||function(o){return e.outEdges(o)})}function uv(e,t,n,r){var o={},i=new lv,a,s,l=function(c){var d=c.v!==a?c.v:c.w,f=o[d],u=n(c),h=s.distance+u;if(u<0)throw new Error("dijkstra does not allow negative edge weights. Bad edge: "+c+" Weight: "+u);h<f.distance&&(f.distance=h,f.predecessor=a,i.decrease(d,h))};for(e.nodes().forEach(function(c){var d=c===t?0:Number.POSITIVE_INFINITY;o[c]={distance:d},i.add(c,d)});i.size()>0&&(a=i.removeMin(),s=o[a],s.distance!==Number.POSITIVE_INFINITY);)r(a).forEach(l);return o}});var ud=Q((DE,dd)=>{var fv=Ci();dd.exports=hv;function hv(e,t,n){return e.nodes().reduce(function(r,o){return r[o]=fv(e,o,t,n),r},{})}});var Mi=Q((LE,fd)=>{fd.exports=pv;function pv(e){var t=0,n=[],r={},o=[];function i(a){var s=r[a]={onStack:!0,lowlink:t,index:t++};if(n.push(a),e.successors(a).forEach(function(d){Object.hasOwn(r,d)?r[d].onStack&&(s.lowlink=Math.min(s.lowlink,r[d].index)):(i(d),s.lowlink=Math.min(s.lowlink,r[d].lowlink))}),s.lowlink===s.index){var l=[],c;do c=n.pop(),r[c].onStack=!1,l.push(c);while(a!==c);o.push(l)}}return e.nodes().forEach(function(a){Object.hasOwn(r,a)||i(a)}),o}});var pd=Q(($E,hd)=>{var gv=Mi();hd.exports=mv;function mv(e){return gv(e).filter(function(t){return t.length>1||t.length===1&&e.hasEdge(t[0],t[0])})}});var md=Q((HE,gd)=>{gd.exports=xv;var yv=()=>1;function xv(e,t,n){return bv(e,t||yv,n||function(r){return e.outEdges(r)})}function bv(e,t,n){var r={},o=e.nodes();return o.forEach(function(i){r[i]={},r[i][i]={distance:0},o.forEach(function(a){i!==a&&(r[i][a]={distance:Number.POSITIVE_INFINITY})}),n(i).forEach(function(a){var s=a.v===i?a.w:a.v,l=t(a);r[i][s]={distance:l,predecessor:i}})}),o.forEach(function(i){var a=r[i];o.forEach(function(s){var l=r[s];o.forEach(function(c){var d=l[i],f=a[c],u=l[c],h=d.distance+f.distance;h<u.distance&&(u.distance=h,u.predecessor=f.predecessor)})})}),r}});var Ii=Q((VE,xd)=>{function yd(e){var t={},n={},r=[];function o(i){if(Object.hasOwn(n,i))throw new Vn;Object.hasOwn(t,i)||(n[i]=!0,t[i]=!0,e.predecessors(i).forEach(o),delete n[i],r.push(i))}if(e.sinks().forEach(o),Object.keys(t).length!==e.nodeCount())throw new Vn;return r}var Vn=class extends Error{constructor(){super(...arguments)}};xd.exports=yd;yd.CycleException=Vn});var wd=Q((BE,vd)=>{var bd=Ii();vd.exports=vv;function vv(e){try{bd(e)}catch(t){if(t instanceof bd.CycleException)return!1;throw t}return!0}});var Pi=Q((FE,_d)=>{_d.exports=wv;function wv(e,t,n){Array.isArray(t)||(t=[t]);var r=e.isDirected()?s=>e.successors(s):s=>e.neighbors(s),o=n==="post"?kv:_v,i=[],a={};return t.forEach(s=>{if(!e.hasNode(s))throw new Error("Graph does not have node: "+s);o(s,r,a,i)}),i}function kv(e,t,n,r){for(var o=[[e,!1]];o.length>0;){var i=o.pop();i[1]?r.push(i[0]):Object.hasOwn(n,i[0])||(n[i[0]]=!0,o.push([i[0],!0]),kd(t(i[0]),a=>o.push([a,!1])))}}function _v(e,t,n,r){for(var o=[e];o.length>0;){var i=o.pop();Object.hasOwn(n,i)||(n[i]=!0,r.push(i),kd(t(i),a=>o.push(a)))}}function kd(e,t){for(var n=e.length;n--;)t(e[n],n,e);return e}});var Nd=Q((jE,Ed)=>{var Ev=Pi();Ed.exports=Nv;function Nv(e,t){return Ev(e,t,"post")}});var Cd=Q((WE,Sd)=>{var Sv=Pi();Sd.exports=Cv;function Cv(e,t){return Sv(e,t,"pre")}});var Id=Q((qE,Md)=>{var Mv=Vr(),Iv=Si();Md.exports=Pv;function Pv(e,t){var n=new Mv,r={},o=new Iv,i;function a(l){var c=l.v===i?l.w:l.v,d=o.priority(c);if(d!==void 0){var f=t(l);f<d&&(r[c]=i,o.decrease(c,f))}}if(e.nodeCount()===0)return n;e.nodes().forEach(function(l){o.add(l,Number.POSITIVE_INFINITY),n.setNode(l)}),o.decrease(e.nodes()[0],0);for(var s=!1;o.size()>0;){if(i=o.removeMin(),Object.hasOwn(r,i))n.setEdge(i,r[i]);else{if(s)throw new Error("Input graph is not connected: "+e);s=!0}e.nodeEdges(i).forEach(a)}return n}});var Ad=Q((YE,Pd)=>{Pd.exports={components:sd(),dijkstra:Ci(),dijkstraAll:ud(),findCycles:pd(),floydWarshall:md(),isAcyclic:wd(),postorder:Nd(),preorder:Cd(),prim:Id(),tarjan:Mi(),topsort:Ii()}});var ze=Q((GE,Rd)=>{var Od=rd();Rd.exports={Graph:Od.Graph,json:id(),alg:Ad(),version:Od.version}});var Dd=Q((XE,Td)=>{var Ai=class{constructor(){let t={};t._next=t._prev=t,this._sentinel=t}dequeue(){let t=this._sentinel,n=t._prev;if(n!==t)return zd(n),n}enqueue(t){let n=this._sentinel;t._prev&&t._next&&zd(t),t._next=n._next,n._next._prev=t,n._next=t,t._prev=n}toString(){let t=[],n=this._sentinel,r=n._prev;for(;r!==n;)t.push(JSON.stringify(r,Av)),r=r._prev;return"["+t.join(", ")+"]"}};function zd(e){e._prev._next=e._next,e._next._prev=e._prev,delete e._next,delete e._prev}function Av(e,t){if(e!=="_next"&&e!=="_prev")return t}Td.exports=Ai});var $d=Q((ZE,Ld)=>{var Ov=ze().Graph,Rv=Dd();Ld.exports=Tv;var zv=()=>1;function Tv(e,t){if(e.nodeCount()<=1)return[];let n=Lv(e,t||zv);return Dv(n.graph,n.buckets,n.zeroIdx).flatMap(o=>e.outEdges(o.v,o.w))}function Dv(e,t,n){let r=[],o=t[t.length-1],i=t[0],a;for(;e.nodeCount();){for(;a=i.dequeue();)Oi(e,t,n,a);for(;a=o.dequeue();)Oi(e,t,n,a);if(e.nodeCount()){for(let s=t.length-2;s>0;--s)if(a=t[s].dequeue(),a){r=r.concat(Oi(e,t,n,a,!0));break}}}return r}function Oi(e,t,n,r,o){let i=o?[]:void 0;return e.inEdges(r.v).forEach(a=>{let s=e.edge(a),l=e.node(a.v);o&&i.push({v:a.v,w:a.w}),l.out-=s,Ri(t,n,l)}),e.outEdges(r.v).forEach(a=>{let s=e.edge(a),l=a.w,c=e.node(l);c.in-=s,Ri(t,n,c)}),e.removeNode(r.v),i}function Lv(e,t){let n=new Ov,r=0,o=0;e.nodes().forEach(s=>{n.setNode(s,{v:s,in:0,out:0})}),e.edges().forEach(s=>{let l=n.edge(s.v,s.w)||0,c=t(s),d=l+c;n.setEdge(s.v,s.w,d),o=Math.max(o,n.node(s.v).out+=c),r=Math.max(r,n.node(s.w).in+=c)});let i=$v(o+r+3).map(()=>new Rv),a=r+1;return n.nodes().forEach(s=>{Ri(i,a,n.node(s))}),{graph:n,buckets:i,zeroIdx:a}}function Ri(e,t,n){n.out?n.in?e[n.out-n.in+t].enqueue(n):e[e.length-1].enqueue(n):e[0].enqueue(n)}function $v(e){let t=[];for(let n=0;n<e;n++)t.push(n);return t}});var ge=Q((KE,qd)=>{"use strict";var Hd=ze().Graph;qd.exports={addBorderNode:Gv,addDummyNode:Vd,applyWithChunking:Br,asNonCompoundGraph:Vv,buildLayerMatrix:Wv,intersectRect:jv,mapValues:ew,maxRank:Fd,normalizeRanks:qv,notime:Uv,partition:Zv,pick:Jv,predecessorWeights:Fv,range:Wd,removeEmptyRanks:Yv,simplify:Hv,successorWeights:Bv,time:Kv,uniqueId:jd,zipObject:zi};function Vd(e,t,n,r){for(var o=r;e.hasNode(o);)o=jd(r);return n.dummy=t,e.setNode(o,n),o}function Hv(e){let t=new Hd().setGraph(e.graph());return e.nodes().forEach(n=>t.setNode(n,e.node(n))),e.edges().forEach(n=>{let r=t.edge(n.v,n.w)||{weight:0,minlen:1},o=e.edge(n);t.setEdge(n.v,n.w,{weight:r.weight+o.weight,minlen:Math.max(r.minlen,o.minlen)})}),t}function Vv(e){let t=new Hd({multigraph:e.isMultigraph()}).setGraph(e.graph());return e.nodes().forEach(n=>{e.children(n).length||t.setNode(n,e.node(n))}),e.edges().forEach(n=>{t.setEdge(n,e.edge(n))}),t}function Bv(e){let t=e.nodes().map(n=>{let r={};return e.outEdges(n).forEach(o=>{r[o.w]=(r[o.w]||0)+e.edge(o).weight}),r});return zi(e.nodes(),t)}function Fv(e){let t=e.nodes().map(n=>{let r={};return e.inEdges(n).forEach(o=>{r[o.v]=(r[o.v]||0)+e.edge(o).weight}),r});return zi(e.nodes(),t)}function jv(e,t){let n=e.x,r=e.y,o=t.x-n,i=t.y-r,a=e.width/2,s=e.height/2;if(!o&&!i)throw new Error("Not possible to find intersection inside of the rectangle");let l,c;return Math.abs(i)*a>Math.abs(o)*s?(i<0&&(s=-s),l=s*o/i,c=s):(o<0&&(a=-a),l=a,c=a*i/o),{x:n+l,y:r+c}}function Wv(e){let t=Wd(Fd(e)+1).map(()=>[]);return e.nodes().forEach(n=>{let r=e.node(n),o=r.rank;o!==void 0&&(t[o][r.order]=n)}),t}function qv(e){let t=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MAX_VALUE:o}),n=Br(Math.min,t);e.nodes().forEach(r=>{let o=e.node(r);Object.hasOwn(o,"rank")&&(o.rank-=n)})}function Yv(e){let t=e.nodes().map(a=>e.node(a).rank),n=Br(Math.min,t),r=[];e.nodes().forEach(a=>{let s=e.node(a).rank-n;r[s]||(r[s]=[]),r[s].push(a)});let o=0,i=e.graph().nodeRankFactor;Array.from(r).forEach((a,s)=>{a===void 0&&s%i!==0?--o:a!==void 0&&o&&a.forEach(l=>e.node(l).rank+=o)})}function Gv(e,t,n,r){let o={width:0,height:0};return arguments.length>=4&&(o.rank=n,o.order=r),Vd(e,"border",o,t)}function Xv(e,t=Bd){let n=[];for(let r=0;r<e.length;r+=t){let o=e.slice(r,r+t);n.push(o)}return n}var Bd=65535;function Br(e,t){if(t.length>Bd){let n=Xv(t);return e.apply(null,n.map(r=>e.apply(null,r)))}else return e.apply(null,t)}function Fd(e){let n=e.nodes().map(r=>{let o=e.node(r).rank;return o===void 0?Number.MIN_VALUE:o});return Br(Math.max,n)}function Zv(e,t){let n={lhs:[],rhs:[]};return e.forEach(r=>{t(r)?n.lhs.push(r):n.rhs.push(r)}),n}function Kv(e,t){let n=Date.now();try{return t()}finally{console.log(e+" time: "+(Date.now()-n)+"ms")}}function Uv(e,t){return t()}var Qv=0;function jd(e){var t=++Qv;return e+(""+t)}function Wd(e,t,n=1){t==null&&(t=e,e=0);let r=i=>i<t;n<0&&(r=i=>t<i);let o=[];for(let i=e;r(i);i+=n)o.push(i);return o}function Jv(e,t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}function ew(e,t){let n=t;return typeof t=="string"&&(n=r=>r[t]),Object.entries(e).reduce((r,[o,i])=>(r[o]=n(i,o),r),{})}function zi(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}});var Gd=Q((UE,Yd)=>{"use strict";var tw=$d(),nw=ge().uniqueId;Yd.exports={run:rw,undo:iw};function rw(e){(e.graph().acyclicer==="greedy"?tw(e,n(e)):ow(e)).forEach(r=>{let o=e.edge(r);e.removeEdge(r),o.forwardName=r.name,o.reversed=!0,e.setEdge(r.w,r.v,o,nw("rev"))});function n(r){return o=>r.edge(o).weight}}function ow(e){let t=[],n={},r={};function o(i){Object.hasOwn(r,i)||(r[i]=!0,n[i]=!0,e.outEdges(i).forEach(a=>{Object.hasOwn(n,a.w)?t.push(a):o(a.w)}),delete n[i])}return e.nodes().forEach(o),t}function iw(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.reversed){e.removeEdge(t);let r=n.forwardName;delete n.reversed,delete n.forwardName,e.setEdge(t.w,t.v,n,r)}})}});var Zd=Q((QE,Xd)=>{"use strict";var aw=ge();Xd.exports={run:sw,undo:cw};function sw(e){e.graph().dummyChains=[],e.edges().forEach(t=>lw(e,t))}function lw(e,t){let n=t.v,r=e.node(n).rank,o=t.w,i=e.node(o).rank,a=t.name,s=e.edge(t),l=s.labelRank;if(i===r+1)return;e.removeEdge(t);let c,d,f;for(f=0,++r;r<i;++f,++r)s.points=[],d={width:0,height:0,edgeLabel:s,edgeObj:t,rank:r},c=aw.addDummyNode(e,"edge",d,"_d"),r===l&&(d.width=s.width,d.height=s.height,d.dummy="edge-label",d.labelpos=s.labelpos),e.setEdge(n,c,{weight:s.weight},a),f===0&&e.graph().dummyChains.push(c),n=c;e.setEdge(n,o,{weight:s.weight},a)}function cw(e){e.graph().dummyChains.forEach(t=>{let n=e.node(t),r=n.edgeLabel,o;for(e.setEdge(n.edgeObj,r);n.dummy;)o=e.successors(t)[0],e.removeNode(t),r.points.push({x:n.x,y:n.y}),n.dummy==="edge-label"&&(r.x=n.x,r.y=n.y,r.width=n.width,r.height=n.height),t=o,n=e.node(t)})}});var Bn=Q((JE,Kd)=>{"use strict";var{applyWithChunking:dw}=ge();Kd.exports={longestPath:uw,slack:fw};function uw(e){var t={};function n(r){var o=e.node(r);if(Object.hasOwn(t,r))return o.rank;t[r]=!0;let i=e.outEdges(r).map(s=>s==null?Number.POSITIVE_INFINITY:n(s.w)-e.edge(s).minlen);var a=dw(Math.min,i);return a===Number.POSITIVE_INFINITY&&(a=0),o.rank=a}e.sources().forEach(n)}function fw(e,t){return e.node(t.w).rank-e.node(t.v).rank-e.edge(t).minlen}});var Ti=Q((eN,Ud)=>{"use strict";var hw=ze().Graph,Fr=Bn().slack;Ud.exports=pw;function pw(e){var t=new hw({directed:!1}),n=e.nodes()[0],r=e.nodeCount();t.setNode(n,{});for(var o,i;gw(t,e)<r;)o=mw(t,e),i=t.hasNode(o.v)?Fr(e,o):-Fr(e,o),yw(t,e,i);return t}function gw(e,t){function n(r){t.nodeEdges(r).forEach(o=>{var i=o.v,a=r===i?o.w:i;!e.hasNode(a)&&!Fr(t,o)&&(e.setNode(a,{}),e.setEdge(r,a,{}),n(a))})}return e.nodes().forEach(n),e.nodeCount()}function mw(e,t){return t.edges().reduce((r,o)=>{let i=Number.POSITIVE_INFINITY;return e.hasNode(o.v)!==e.hasNode(o.w)&&(i=Fr(t,o)),i<r[0]?[i,o]:r},[Number.POSITIVE_INFINITY,null])[1]}function yw(e,t,n){e.nodes().forEach(r=>t.node(r).rank+=n)}});var au=Q((tN,iu)=>{"use strict";var xw=Ti(),Qd=Bn().slack,bw=Bn().longestPath,vw=ze().alg.preorder,ww=ze().alg.postorder,kw=ge().simplify;iu.exports=Ft;Ft.initLowLimValues=Li;Ft.initCutValues=Di;Ft.calcCutValue=eu;Ft.leaveEdge=nu;Ft.enterEdge=ru;Ft.exchangeEdges=ou;function Ft(e){e=kw(e),bw(e);var t=xw(e);Li(t),Di(t,e);for(var n,r;n=nu(t);)r=ru(t,e,n),ou(t,e,n,r)}function Di(e,t){var n=ww(e,e.nodes());n=n.slice(0,n.length-1),n.forEach(r=>_w(e,t,r))}function _w(e,t,n){var r=e.node(n),o=r.parent;e.edge(n,o).cutvalue=eu(e,t,n)}function eu(e,t,n){var r=e.node(n),o=r.parent,i=!0,a=t.edge(n,o),s=0;return a||(i=!1,a=t.edge(o,n)),s=a.weight,t.nodeEdges(n).forEach(l=>{var c=l.v===n,d=c?l.w:l.v;if(d!==o){var f=c===i,u=t.edge(l).weight;if(s+=f?u:-u,Nw(e,n,d)){var h=e.edge(n,d).cutvalue;s+=f?-h:h}}}),s}function Li(e,t){arguments.length<2&&(t=e.nodes()[0]),tu(e,{},1,t)}function tu(e,t,n,r,o){var i=n,a=e.node(r);return t[r]=!0,e.neighbors(r).forEach(s=>{Object.hasOwn(t,s)||(n=tu(e,t,n,s,r))}),a.low=i,a.lim=n++,o?a.parent=o:delete a.parent,n}function nu(e){return e.edges().find(t=>e.edge(t).cutvalue<0)}function ru(e,t,n){var r=n.v,o=n.w;t.hasEdge(r,o)||(r=n.w,o=n.v);var i=e.node(r),a=e.node(o),s=i,l=!1;i.lim>a.lim&&(s=a,l=!0);var c=t.edges().filter(d=>l===Jd(e,e.node(d.v),s)&&l!==Jd(e,e.node(d.w),s));return c.reduce((d,f)=>Qd(t,f)<Qd(t,d)?f:d)}function ou(e,t,n,r){var o=n.v,i=n.w;e.removeEdge(o,i),e.setEdge(r.v,r.w,{}),Li(e),Di(e,t),Ew(e,t)}function Ew(e,t){var n=e.nodes().find(o=>!t.node(o).parent),r=vw(e,n);r=r.slice(1),r.forEach(o=>{var i=e.node(o).parent,a=t.edge(o,i),s=!1;a||(a=t.edge(i,o),s=!0),t.node(o).rank=t.node(i).rank+(s?a.minlen:-a.minlen)})}function Nw(e,t,n){return e.hasEdge(t,n)}function Jd(e,t,n){return n.low<=t.lim&&t.lim<=n.lim}});var du=Q((nN,cu)=>{"use strict";var Sw=Bn(),lu=Sw.longestPath,Cw=Ti(),Mw=au();cu.exports=Iw;function Iw(e){var t=e.graph().ranker;if(t instanceof Function)return t(e);switch(e.graph().ranker){case"network-simplex":su(e);break;case"tight-tree":Aw(e);break;case"longest-path":Pw(e);break;case"none":break;default:su(e)}}var Pw=lu;function Aw(e){lu(e),Cw(e)}function su(e){Mw(e)}});var fu=Q((rN,uu)=>{uu.exports=Ow;function Ow(e){let t=zw(e);e.graph().dummyChains.forEach(n=>{let r=e.node(n),o=r.edgeObj,i=Rw(e,t,o.v,o.w),a=i.path,s=i.lca,l=0,c=a[l],d=!0;for(;n!==o.w;){if(r=e.node(n),d){for(;(c=a[l])!==s&&e.node(c).maxRank<r.rank;)l++;c===s&&(d=!1)}if(!d){for(;l<a.length-1&&e.node(c=a[l+1]).minRank<=r.rank;)l++;c=a[l]}e.setParent(n,c),n=e.successors(n)[0]}})}function Rw(e,t,n,r){let o=[],i=[],a=Math.min(t[n].low,t[r].low),s=Math.max(t[n].lim,t[r].lim),l,c;l=n;do l=e.parent(l),o.push(l);while(l&&(t[l].low>a||s>t[l].lim));for(c=l,l=r;(l=e.parent(l))!==c;)i.push(l);return{path:o.concat(i.reverse()),lca:c}}function zw(e){let t={},n=0;function r(o){let i=n;e.children(o).forEach(r),t[o]={low:i,lim:n++}}return e.children().forEach(r),t}});var gu=Q((oN,pu)=>{var jr=ge();pu.exports={run:Tw,cleanup:$w};function Tw(e){let t=jr.addDummyNode(e,"root",{},"_root"),n=Dw(e),r=Object.values(n),o=jr.applyWithChunking(Math.max,r)-1,i=2*o+1;e.graph().nestingRoot=t,e.edges().forEach(s=>e.edge(s).minlen*=i);let a=Lw(e)+1;e.children().forEach(s=>hu(e,t,i,a,o,n,s)),e.graph().nodeRankFactor=i}function hu(e,t,n,r,o,i,a){let s=e.children(a);if(!s.length){a!==t&&e.setEdge(t,a,{weight:0,minlen:n});return}let l=jr.addBorderNode(e,"_bt"),c=jr.addBorderNode(e,"_bb"),d=e.node(a);e.setParent(l,a),d.borderTop=l,e.setParent(c,a),d.borderBottom=c,s.forEach(f=>{hu(e,t,n,r,o,i,f);let u=e.node(f),h=u.borderTop?u.borderTop:f,p=u.borderBottom?u.borderBottom:f,y=u.borderTop?r:2*r,x=h!==p?1:o-i[a]+1;e.setEdge(l,h,{weight:y,minlen:x,nestingEdge:!0}),e.setEdge(p,c,{weight:y,minlen:x,nestingEdge:!0})}),e.parent(a)||e.setEdge(t,l,{weight:0,minlen:o+i[a]})}function Dw(e){var t={};function n(r,o){var i=e.children(r);i&&i.length&&i.forEach(a=>n(a,o+1)),t[r]=o}return e.children().forEach(r=>n(r,1)),t}function Lw(e){return e.edges().reduce((t,n)=>t+e.edge(n).weight,0)}function $w(e){var t=e.graph();e.removeNode(t.nestingRoot),delete t.nestingRoot,e.edges().forEach(n=>{var r=e.edge(n);r.nestingEdge&&e.removeEdge(n)})}});var xu=Q((iN,yu)=>{var Hw=ge();yu.exports=Vw;function Vw(e){function t(n){let r=e.children(n),o=e.node(n);if(r.length&&r.forEach(t),Object.hasOwn(o,"minRank")){o.borderLeft=[],o.borderRight=[];for(let i=o.minRank,a=o.maxRank+1;i<a;++i)mu(e,"borderLeft","_bl",n,o,i),mu(e,"borderRight","_br",n,o,i)}}e.children().forEach(t)}function mu(e,t,n,r,o,i){let a={width:0,height:0,rank:i,borderType:t},s=o[t][i-1],l=Hw.addDummyNode(e,"border",a,n);o[t][i]=l,e.setParent(l,r),s&&e.setEdge(s,l,{weight:1})}});var ku=Q((aN,wu)=>{"use strict";wu.exports={adjust:Bw,undo:Fw};function Bw(e){let t=e.graph().rankdir.toLowerCase();(t==="lr"||t==="rl")&&vu(e)}function Fw(e){let t=e.graph().rankdir.toLowerCase();(t==="bt"||t==="rl")&&jw(e),(t==="lr"||t==="rl")&&(Ww(e),vu(e))}function vu(e){e.nodes().forEach(t=>bu(e.node(t))),e.edges().forEach(t=>bu(e.edge(t)))}function bu(e){let t=e.width;e.width=e.height,e.height=t}function jw(e){e.nodes().forEach(t=>$i(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach($i),Object.hasOwn(n,"y")&&$i(n)})}function $i(e){e.y=-e.y}function Ww(e){e.nodes().forEach(t=>Hi(e.node(t))),e.edges().forEach(t=>{let n=e.edge(t);n.points.forEach(Hi),Object.hasOwn(n,"x")&&Hi(n)})}function Hi(e){let t=e.x;e.x=e.y,e.y=t}});var Nu=Q((sN,Eu)=>{"use strict";var _u=ge();Eu.exports=qw;function qw(e){let t={},n=e.nodes().filter(l=>!e.children(l).length),r=n.map(l=>e.node(l).rank),o=_u.applyWithChunking(Math.max,r),i=_u.range(o+1).map(()=>[]);function a(l){if(t[l])return;t[l]=!0;let c=e.node(l);i[c.rank].push(l),e.successors(l).forEach(a)}return n.sort((l,c)=>e.node(l).rank-e.node(c).rank).forEach(a),i}});var Cu=Q((lN,Su)=>{"use strict";var Yw=ge().zipObject;Su.exports=Gw;function Gw(e,t){let n=0;for(let r=1;r<t.length;++r)n+=Xw(e,t[r-1],t[r]);return n}function Xw(e,t,n){let r=Yw(n,n.map((c,d)=>d)),o=t.flatMap(c=>e.outEdges(c).map(d=>({pos:r[d.w],weight:e.edge(d).weight})).sort((d,f)=>d.pos-f.pos)),i=1;for(;i<n.length;)i<<=1;let a=2*i-1;i-=1;let s=new Array(a).fill(0),l=0;return o.forEach(c=>{let d=c.pos+i;s[d]+=c.weight;let f=0;for(;d>0;)d%2&&(f+=s[d+1]),d=d-1>>1,s[d]+=c.weight;l+=c.weight*f}),l}});var Iu=Q((cN,Mu)=>{Mu.exports=Zw;function Zw(e,t=[]){return t.map(n=>{let r=e.inEdges(n);if(r.length){let o=r.reduce((i,a)=>{let s=e.edge(a),l=e.node(a.v);return{sum:i.sum+s.weight*l.order,weight:i.weight+s.weight}},{sum:0,weight:0});return{v:n,barycenter:o.sum/o.weight,weight:o.weight}}else return{v:n}})}});var Au=Q((dN,Pu)=>{"use strict";var Kw=ge();Pu.exports=Uw;function Uw(e,t){let n={};e.forEach((o,i)=>{let a=n[o.v]={indegree:0,in:[],out:[],vs:[o.v],i};o.barycenter!==void 0&&(a.barycenter=o.barycenter,a.weight=o.weight)}),t.edges().forEach(o=>{let i=n[o.v],a=n[o.w];i!==void 0&&a!==void 0&&(a.indegree++,i.out.push(n[o.w]))});let r=Object.values(n).filter(o=>!o.indegree);return Qw(r)}function Qw(e){let t=[];function n(o){return i=>{i.merged||(i.barycenter===void 0||o.barycenter===void 0||i.barycenter>=o.barycenter)&&Jw(o,i)}}function r(o){return i=>{i.in.push(o),--i.indegree===0&&e.push(i)}}for(;e.length;){let o=e.pop();t.push(o),o.in.reverse().forEach(n(o)),o.out.forEach(r(o))}return t.filter(o=>!o.merged).map(o=>Kw.pick(o,["vs","i","barycenter","weight"]))}function Jw(e,t){let n=0,r=0;e.weight&&(n+=e.barycenter*e.weight,r+=e.weight),t.weight&&(n+=t.barycenter*t.weight,r+=t.weight),e.vs=t.vs.concat(e.vs),e.barycenter=n/r,e.weight=r,e.i=Math.min(t.i,e.i),t.merged=!0}});var zu=Q((uN,Ru)=>{var e1=ge();Ru.exports=t1;function t1(e,t){let n=e1.partition(e,d=>Object.hasOwn(d,"barycenter")),r=n.lhs,o=n.rhs.sort((d,f)=>f.i-d.i),i=[],a=0,s=0,l=0;r.sort(n1(!!t)),l=Ou(i,o,l),r.forEach(d=>{l+=d.vs.length,i.push(d.vs),a+=d.barycenter*d.weight,s+=d.weight,l=Ou(i,o,l)});let c={vs:i.flat(!0)};return s&&(c.barycenter=a/s,c.weight=s),c}function Ou(e,t,n){let r;for(;t.length&&(r=t[t.length-1]).i<=n;)t.pop(),e.push(r.vs),n++;return n}function n1(e){return(t,n)=>t.barycenter<n.barycenter?-1:t.barycenter>n.barycenter?1:e?n.i-t.i:t.i-n.i}});var Lu=Q((fN,Du)=>{var r1=Iu(),o1=Au(),i1=zu();Du.exports=Tu;function Tu(e,t,n,r){let o=e.children(t),i=e.node(t),a=i?i.borderLeft:void 0,s=i?i.borderRight:void 0,l={};a&&(o=o.filter(u=>u!==a&&u!==s));let c=r1(e,o);c.forEach(u=>{if(e.children(u.v).length){let h=Tu(e,u.v,n,r);l[u.v]=h,Object.hasOwn(h,"barycenter")&&s1(u,h)}});let d=o1(c,n);a1(d,l);let f=i1(d,r);if(a&&(f.vs=[a,f.vs,s].flat(!0),e.predecessors(a).length)){let u=e.node(e.predecessors(a)[0]),h=e.node(e.predecessors(s)[0]);Object.hasOwn(f,"barycenter")||(f.barycenter=0,f.weight=0),f.barycenter=(f.barycenter*f.weight+u.order+h.order)/(f.weight+2),f.weight+=2}return f}function a1(e,t){e.forEach(n=>{n.vs=n.vs.flatMap(r=>t[r]?t[r].vs:r)})}function s1(e,t){e.barycenter!==void 0?(e.barycenter=(e.barycenter*e.weight+t.barycenter*t.weight)/(e.weight+t.weight),e.weight+=t.weight):(e.barycenter=t.barycenter,e.weight=t.weight)}});var Hu=Q((hN,$u)=>{var l1=ze().Graph,c1=ge();$u.exports=d1;function d1(e,t,n,r){r||(r=e.nodes());let o=u1(e),i=new l1({compound:!0}).setGraph({root:o}).setDefaultNodeLabel(a=>e.node(a));return r.forEach(a=>{let s=e.node(a),l=e.parent(a);(s.rank===t||s.minRank<=t&&t<=s.maxRank)&&(i.setNode(a),i.setParent(a,l||o),e[n](a).forEach(c=>{let d=c.v===a?c.w:c.v,f=i.edge(d,a),u=f!==void 0?f.weight:0;i.setEdge(d,a,{weight:e.edge(c).weight+u})}),Object.hasOwn(s,"minRank")&&i.setNode(a,{borderLeft:s.borderLeft[t],borderRight:s.borderRight[t]}))}),i}function u1(e){for(var t;e.hasNode(t=c1.uniqueId("_root")););return t}});var Bu=Q((pN,Vu)=>{Vu.exports=f1;function f1(e,t,n){let r={},o;n.forEach(i=>{let a=e.parent(i),s,l;for(;a;){if(s=e.parent(a),s?(l=r[s],r[s]=a):(l=o,o=a),l&&l!==a){t.setEdge(l,a);return}a=s}})}});var Yu=Q((gN,qu)=>{"use strict";var h1=Nu(),p1=Cu(),g1=Lu(),m1=Hu(),y1=Bu(),x1=ze().Graph,Wr=ge();qu.exports=Wu;function Wu(e,t){if(t&&typeof t.customOrder=="function"){t.customOrder(e,Wu);return}let n=Wr.maxRank(e),r=Fu(e,Wr.range(1,n+1),"inEdges"),o=Fu(e,Wr.range(n-1,-1,-1),"outEdges"),i=h1(e);if(ju(e,i),t&&t.disableOptimalOrderHeuristic)return;let a=Number.POSITIVE_INFINITY,s;for(let l=0,c=0;c<4;++l,++c){b1(l%2?r:o,l%4>=2),i=Wr.buildLayerMatrix(e);let d=p1(e,i);d<a&&(c=0,s=Object.assign({},i),a=d)}ju(e,s)}function Fu(e,t,n){let r=new Map,o=(i,a)=>{r.has(i)||r.set(i,[]),r.get(i).push(a)};for(let i of e.nodes()){let a=e.node(i);if(typeof a.rank=="number"&&o(a.rank,i),typeof a.minRank=="number"&&typeof a.maxRank=="number")for(let s=a.minRank;s<=a.maxRank;s++)s!==a.rank&&o(s,i)}return t.map(function(i){return m1(e,i,n,r.get(i)||[])})}function b1(e,t){let n=new x1;e.forEach(function(r){let o=r.graph().root,i=g1(r,o,n,t);i.vs.forEach((a,s)=>r.node(a).order=s),y1(r,n,i.vs)})}function ju(e,t){Object.values(t).forEach(n=>n.forEach((r,o)=>e.node(r).order=o))}});var nf=Q((mN,tf)=>{"use strict";var v1=ze().Graph,ut=ge();tf.exports={positionX:_1,findType1Conflicts:Gu,findType2Conflicts:Xu,addConflict:Vi,hasConflict:Zu,verticalAlignment:Ku,horizontalCompaction:Uu,alignCoordinates:Ju,findSmallestWidthAlignment:Qu,balance:ef};function Gu(e,t){let n={};function r(o,i){let a=0,s=0,l=o.length,c=i[i.length-1];return i.forEach((d,f)=>{let u=w1(e,d),h=u?e.node(u).order:l;(u||d===c)&&(i.slice(s,f+1).forEach(p=>{e.predecessors(p).forEach(y=>{let x=e.node(y),b=x.order;(b<a||h<b)&&!(x.dummy&&e.node(p).dummy)&&Vi(n,y,p)})}),s=f+1,a=h)}),i}return t.length&&t.reduce(r),n}function Xu(e,t){let n={};function r(i,a,s,l,c){let d;ut.range(a,s).forEach(f=>{d=i[f],e.node(d).dummy&&e.predecessors(d).forEach(u=>{let h=e.node(u);h.dummy&&(h.order<l||h.order>c)&&Vi(n,u,d)})})}function o(i,a){let s=-1,l,c=0;return a.forEach((d,f)=>{if(e.node(d).dummy==="border"){let u=e.predecessors(d);u.length&&(l=e.node(u[0]).order,r(a,c,f,s,l),c=f,s=l)}r(a,c,a.length,l,i.length)}),a}return t.length&&t.reduce(o),n}function w1(e,t){if(e.node(t).dummy)return e.predecessors(t).find(n=>e.node(n).dummy)}function Vi(e,t,n){if(t>n){let o=t;t=n,n=o}let r=e[t];r||(e[t]=r={}),r[n]=!0}function Zu(e,t,n){if(t>n){let r=t;t=n,n=r}return!!e[t]&&Object.hasOwn(e[t],n)}function Ku(e,t,n,r){let o={},i={},a={};return t.forEach(s=>{s.forEach((l,c)=>{o[l]=l,i[l]=l,a[l]=c})}),t.forEach(s=>{let l=-1;s.forEach(c=>{let d=r(c);if(d.length){d=d.sort((u,h)=>a[u]-a[h]);let f=(d.length-1)/2;for(let u=Math.floor(f),h=Math.ceil(f);u<=h;++u){let p=d[u];i[c]===c&&l<a[p]&&!Zu(n,c,p)&&(i[p]=c,i[c]=o[c]=o[p],l=a[p])}}})}),{root:o,align:i}}function Uu(e,t,n,r,o){let i={},a=k1(e,t,n,o),s=o?"borderLeft":"borderRight";function l(f,u){let h=a.nodes(),p=h.pop(),y={};for(;p;)y[p]?f(p):(y[p]=!0,h.push(p),h=h.concat(u(p))),p=h.pop()}function c(f){i[f]=a.inEdges(f).reduce((u,h)=>Math.max(u,i[h.v]+a.edge(h)),0)}function d(f){let u=a.outEdges(f).reduce((p,y)=>Math.min(p,i[y.w]-a.edge(y)),Number.POSITIVE_INFINITY),h=e.node(f);u!==Number.POSITIVE_INFINITY&&h.borderType!==s&&(i[f]=Math.max(i[f],u))}return l(c,a.predecessors.bind(a)),l(d,a.successors.bind(a)),Object.keys(r).forEach(f=>i[f]=i[n[f]]),i}function k1(e,t,n,r){let o=new v1,i=e.graph(),a=E1(i.nodesep,i.edgesep,r);return t.forEach(s=>{let l;s.forEach(c=>{let d=n[c];if(o.setNode(d),l){var f=n[l],u=o.edge(f,d);o.setEdge(f,d,Math.max(a(e,c,l),u||0))}l=c})}),o}function Qu(e,t){return Object.values(t).reduce((n,r)=>{let o=Number.NEGATIVE_INFINITY,i=Number.POSITIVE_INFINITY;Object.entries(r).forEach(([s,l])=>{let c=N1(e,s)/2;o=Math.max(l+c,o),i=Math.min(l-c,i)});let a=o-i;return a<n[0]&&(n=[a,r]),n},[Number.POSITIVE_INFINITY,null])[1]}function Ju(e,t){let n=Object.values(t),r=ut.applyWithChunking(Math.min,n),o=ut.applyWithChunking(Math.max,n);["u","d"].forEach(i=>{["l","r"].forEach(a=>{let s=i+a,l=e[s];if(l===t)return;let c=Object.values(l),d=r-ut.applyWithChunking(Math.min,c);a!=="l"&&(d=o-ut.applyWithChunking(Math.max,c)),d&&(e[s]=ut.mapValues(l,f=>f+d))})})}function ef(e,t){return ut.mapValues(e.ul,(n,r)=>{if(t)return e[t.toLowerCase()][r];{let o=Object.values(e).map(i=>i[r]).sort((i,a)=>i-a);return(o[1]+o[2])/2}})}function _1(e){let t=ut.buildLayerMatrix(e),n=Object.assign(Gu(e,t),Xu(e,t)),r={},o;["u","d"].forEach(a=>{o=a==="u"?t:Object.values(t).reverse(),["l","r"].forEach(s=>{s==="r"&&(o=o.map(f=>Object.values(f).reverse()));let l=(a==="u"?e.predecessors:e.successors).bind(e),c=Ku(e,o,n,l),d=Uu(e,o,c.root,c.align,s==="r");s==="r"&&(d=ut.mapValues(d,f=>-f)),r[a+s]=d})});let i=Qu(e,r);return Ju(r,i),ef(r,e.graph().align)}function E1(e,t,n){return(r,o,i)=>{let a=r.node(o),s=r.node(i),l=0,c;if(l+=a.width/2,Object.hasOwn(a,"labelpos"))switch(a.labelpos.toLowerCase()){case"l":c=-a.width/2;break;case"r":c=a.width/2;break}if(c&&(l+=n?c:-c),c=0,l+=(a.dummy?t:e)/2,l+=(s.dummy?t:e)/2,l+=s.width/2,Object.hasOwn(s,"labelpos"))switch(s.labelpos.toLowerCase()){case"l":c=s.width/2;break;case"r":c=-s.width/2;break}return c&&(l+=n?c:-c),c=0,l}}function N1(e,t){return e.node(t).width}});var af=Q((yN,of)=>{"use strict";var rf=ge(),S1=nf().positionX;of.exports=C1;function C1(e){e=rf.asNonCompoundGraph(e),M1(e),Object.entries(S1(e)).forEach(([t,n])=>e.node(t).x=n)}function M1(e){let t=rf.buildLayerMatrix(e),n=e.graph().ranksep,r=0;t.forEach(o=>{let i=o.reduce((a,s)=>{let l=e.node(s).height;return a>l?a:l},0);o.forEach(a=>e.node(a).y=r+i/2),r+=i+n})}});var hf=Q((xN,ff)=>{"use strict";var sf=Gd(),lf=Zd(),I1=du(),P1=ge().normalizeRanks,A1=fu(),O1=ge().removeEmptyRanks,cf=gu(),R1=xu(),df=ku(),z1=Yu(),T1=af(),Te=ge(),D1=ze().Graph;ff.exports=L1;function L1(e,t){let n=t&&t.debugTiming?Te.time:Te.notime;n("layout",()=>{let r=n("  buildLayoutGraph",()=>G1(e));n("  runLayout",()=>$1(r,n,t)),n("  updateInputGraph",()=>H1(e,r))})}function $1(e,t,n){t("    makeSpaceForEdgeLabels",()=>X1(e)),t("    removeSelfEdges",()=>rk(e)),t("    acyclic",()=>sf.run(e)),t("    nestingGraph.run",()=>cf.run(e)),t("    rank",()=>I1(Te.asNonCompoundGraph(e))),t("    injectEdgeLabelProxies",()=>Z1(e)),t("    removeEmptyRanks",()=>O1(e)),t("    nestingGraph.cleanup",()=>cf.cleanup(e)),t("    normalizeRanks",()=>P1(e)),t("    assignRankMinMax",()=>K1(e)),t("    removeEdgeLabelProxies",()=>U1(e)),t("    normalize.run",()=>lf.run(e)),t("    parentDummyChains",()=>A1(e)),t("    addBorderSegments",()=>R1(e)),t("    order",()=>z1(e,n)),t("    insertSelfEdges",()=>ok(e)),t("    adjustCoordinateSystem",()=>df.adjust(e)),t("    position",()=>T1(e)),t("    positionSelfEdges",()=>ik(e)),t("    removeBorderNodes",()=>nk(e)),t("    normalize.undo",()=>lf.undo(e)),t("    fixupEdgeLabelCoords",()=>ek(e)),t("    undoCoordinateSystem",()=>df.undo(e)),t("    translateGraph",()=>Q1(e)),t("    assignNodeIntersects",()=>J1(e)),t("    reversePoints",()=>tk(e)),t("    acyclic.undo",()=>sf.undo(e))}function H1(e,t){e.nodes().forEach(n=>{let r=e.node(n),o=t.node(n);r&&(r.x=o.x,r.y=o.y,r.rank=o.rank,t.children(n).length&&(r.width=o.width,r.height=o.height))}),e.edges().forEach(n=>{let r=e.edge(n),o=t.edge(n);r.points=o.points,Object.hasOwn(o,"x")&&(r.x=o.x,r.y=o.y)}),e.graph().width=t.graph().width,e.graph().height=t.graph().height}var V1=["nodesep","edgesep","ranksep","marginx","marginy"],B1={ranksep:50,edgesep:20,nodesep:50,rankdir:"tb"},F1=["acyclicer","ranker","rankdir","align"],j1=["width","height","rank"],uf={width:0,height:0},W1=["minlen","weight","width","height","labeloffset"],q1={minlen:1,weight:1,width:0,height:0,labeloffset:10,labelpos:"r"},Y1=["labelpos"];function G1(e){let t=new D1({multigraph:!0,compound:!0}),n=Fi(e.graph());return t.setGraph(Object.assign({},B1,Bi(n,V1),Te.pick(n,F1))),e.nodes().forEach(r=>{let o=Fi(e.node(r)),i=Bi(o,j1);Object.keys(uf).forEach(a=>{i[a]===void 0&&(i[a]=uf[a])}),t.setNode(r,i),t.setParent(r,e.parent(r))}),e.edges().forEach(r=>{let o=Fi(e.edge(r));t.setEdge(r,Object.assign({},q1,Bi(o,W1),Te.pick(o,Y1)))}),t}function X1(e){let t=e.graph();t.ranksep/=2,e.edges().forEach(n=>{let r=e.edge(n);r.minlen*=2,r.labelpos.toLowerCase()!=="c"&&(t.rankdir==="TB"||t.rankdir==="BT"?r.width+=r.labeloffset:r.height+=r.labeloffset)})}function Z1(e){e.edges().forEach(t=>{let n=e.edge(t);if(n.width&&n.height){let r=e.node(t.v),i={rank:(e.node(t.w).rank-r.rank)/2+r.rank,e:t};Te.addDummyNode(e,"edge-proxy",i,"_ep")}})}function K1(e){let t=0;e.nodes().forEach(n=>{let r=e.node(n);r.borderTop&&(r.minRank=e.node(r.borderTop).rank,r.maxRank=e.node(r.borderBottom).rank,t=Math.max(t,r.maxRank))}),e.graph().maxRank=t}function U1(e){e.nodes().forEach(t=>{let n=e.node(t);n.dummy==="edge-proxy"&&(e.edge(n.e).labelRank=n.rank,e.removeNode(t))})}function Q1(e){let t=Number.POSITIVE_INFINITY,n=0,r=Number.POSITIVE_INFINITY,o=0,i=e.graph(),a=i.marginx||0,s=i.marginy||0;function l(c){let d=c.x,f=c.y,u=c.width,h=c.height;t=Math.min(t,d-u/2),n=Math.max(n,d+u/2),r=Math.min(r,f-h/2),o=Math.max(o,f+h/2)}e.nodes().forEach(c=>l(e.node(c))),e.edges().forEach(c=>{let d=e.edge(c);Object.hasOwn(d,"x")&&l(d)}),t-=a,r-=s,e.nodes().forEach(c=>{let d=e.node(c);d.x-=t,d.y-=r}),e.edges().forEach(c=>{let d=e.edge(c);d.points.forEach(f=>{f.x-=t,f.y-=r}),Object.hasOwn(d,"x")&&(d.x-=t),Object.hasOwn(d,"y")&&(d.y-=r)}),i.width=n-t+a,i.height=o-r+s}function J1(e){e.edges().forEach(t=>{let n=e.edge(t),r=e.node(t.v),o=e.node(t.w),i,a;n.points?(i=n.points[0],a=n.points[n.points.length-1]):(n.points=[],i=o,a=r),n.points.unshift(Te.intersectRect(r,i)),n.points.push(Te.intersectRect(o,a))})}function ek(e){e.edges().forEach(t=>{let n=e.edge(t);if(Object.hasOwn(n,"x"))switch((n.labelpos==="l"||n.labelpos==="r")&&(n.width-=n.labeloffset),n.labelpos){case"l":n.x-=n.width/2+n.labeloffset;break;case"r":n.x+=n.width/2+n.labeloffset;break}})}function tk(e){e.edges().forEach(t=>{let n=e.edge(t);n.reversed&&n.points.reverse()})}function nk(e){e.nodes().forEach(t=>{if(e.children(t).length){let n=e.node(t),r=e.node(n.borderTop),o=e.node(n.borderBottom),i=e.node(n.borderLeft[n.borderLeft.length-1]),a=e.node(n.borderRight[n.borderRight.length-1]);n.width=Math.abs(a.x-i.x),n.height=Math.abs(o.y-r.y),n.x=i.x+n.width/2,n.y=r.y+n.height/2}}),e.nodes().forEach(t=>{e.node(t).dummy==="border"&&e.removeNode(t)})}function rk(e){e.edges().forEach(t=>{if(t.v===t.w){var n=e.node(t.v);n.selfEdges||(n.selfEdges=[]),n.selfEdges.push({e:t,label:e.edge(t)}),e.removeEdge(t)}})}function ok(e){var t=Te.buildLayerMatrix(e);t.forEach(n=>{var r=0;n.forEach((o,i)=>{var a=e.node(o);a.order=i+r,(a.selfEdges||[]).forEach(s=>{Te.addDummyNode(e,"selfedge",{width:s.label.width,height:s.label.height,rank:a.rank,order:i+ ++r,e:s.e,label:s.label},"_se")}),delete a.selfEdges})})}function ik(e){e.nodes().forEach(t=>{var n=e.node(t);if(n.dummy==="selfedge"){var r=e.node(n.e.v),o=r.x+r.width/2,i=r.y,a=n.x-o,s=r.height/2;e.setEdge(n.e,n.label),e.removeNode(t),n.label.points=[{x:o+2*a/3,y:i-s},{x:o+5*a/6,y:i-s},{x:o+a,y:i},{x:o+5*a/6,y:i+s},{x:o+2*a/3,y:i+s}],n.label.x=n.x,n.label.y=n.y}})}function Bi(e,t){return Te.mapValues(Te.pick(e,t),Number)}function Fi(e){var t={};return e&&Object.entries(e).forEach(([n,r])=>{typeof n=="string"&&(n=n.toLowerCase()),t[n]=r}),t}});var gf=Q((bN,pf)=>{var ak=ge(),sk=ze().Graph;pf.exports={debugOrdering:lk};function lk(e){let t=ak.buildLayerMatrix(e),n=new sk({compound:!0,multigraph:!0}).setGraph({});return e.nodes().forEach(r=>{n.setNode(r,{label:r}),n.setParent(r,"layer"+e.node(r).rank)}),e.edges().forEach(r=>n.setEdge(r.v,r.w,{},r.name)),t.forEach((r,o)=>{let i="layer"+o;n.setNode(i,{rank:"same"}),r.reduce((a,s)=>(n.setEdge(a,s,{style:"invis"}),s))}),n}});var yf=Q((vN,mf)=>{mf.exports="1.1.8"});var bf=Q((wN,xf)=>{xf.exports={graphlib:ze(),layout:hf(),debug:gf(),util:{time:ge().time,notime:ge().notime},version:yf()}});var qk={};jh(qk,{__internals:()=>Wk,apply:()=>jk,inject:()=>Bk});module.exports=Wh(qk);var ue=Ee(require("react"),1);var ba=`/* this gets exported as style.css and can be used for the default theming */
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
`;var va=`/* Ariadne \u2014\u2014 \u5168\u90E8\u6837\u5F0F\u3002\u7C7B\u540D\u7EDF\u4E00 ari- \u524D\u7F00\uFF0C\u989C\u8272\u53EA\u7528\u5BBF\u4E3B\u4E3B\u9898 token\u3002 */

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

/* \u56DB\u5411\u8FDE\u63A5\u70B9\u53EA\u7528\u6765\u7ED9\u8FB9\u5B9A\u951A\u70B9\uFF1A\u4E0D\u53EF\u89C1\u3001\u4E0D\u53EF\u70B9\uFF0C\u4F46\u5FC5\u987B\u4FDD\u7559\u5C3A\u5BF8\uFF08\u5426\u5219\u8FB9\u7AEF\u70B9\u7B97\u4E0D\u51FA\u6765\uFF09 */
.ari-handle {
  opacity: 0 !important;
  pointer-events: none !important;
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

/* \u6A21\u578B\u81EA\u68C0\u7ED3\u679C */
.ari-probe {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 11.5px;
  line-height: 1.6;
  border: 0.5px solid var(--ari-border);
  background: var(--ari-layer-2);
  color: var(--ari-text-2);
}

.ari-probe[data-ok='1'] {
  border-color: color-mix(in srgb, var(--ari-k-data) 45%, var(--ari-border));
}

.ari-probe[data-ok='0'] {
  border-color: color-mix(in srgb, var(--ari-k-entry) 45%, var(--ari-border));
}

.ari-probe-head {
  margin-top: 4px;
  color: var(--ari-text-3);
  font-family: var(--dsh-font-family-code, ui-monospace, monospace);
  font-size: 11px;
  white-space: pre-wrap;
  word-break: break-word;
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

`;var Gh={snapshot:null,activeView:"overview",graphs:{},node:null,nodeLoading:!1,busy:!1,error:null,toast:null,connected:!1,focusNonce:0,aiText:{}};async function we(e,t={}){let n=null;for(let r=0;r<2;r++)try{let o=await fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:e,...t})}),i=null;try{i=await o.json()}catch{i=null}if(i&&i.ok)return i.data;let a=i?.error||`HTTP ${o.status}`,s=new Error(`${e}: ${a}`);if(o.status===405||o.status===404||o.status>=500){n=s,await new Promise(l=>setTimeout(l,350));continue}throw s}catch(o){if(n=new Error(`${e}: ${String(o?.message??o)}`),r===0){await new Promise(i=>setTimeout(i,350));continue}throw o}throw n instanceof Error?n:new Error(String(n??"rpc failed"))}var pn=class{state=Gh;listeners=new Set;source=null;booted=!1;toastTimer=0;getSnapshot=()=>this.state;subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});update(t){this.state={...this.state,...t};for(let n of[...this.listeners])try{n()}catch{}}toast(t){this.update({toast:t}),this.toastTimer&&clearTimeout(this.toastTimer),t&&(this.toastTimer=setTimeout(()=>this.update({toast:null}),2600))}async boot(){if(!this.booted){this.booted=!0;try{let t=await we("hello");this.applySnapshot(t),this.connect();let n=t.active?.root||t.suggestedRoot||t.settings?.lastProject;!t.active&&n?await this.activate(n):t.active&&this.loadView(this.viewFor(t)).catch(()=>{})}catch(t){this.booted=!1,this.update({error:String(t?.message??t)})}}}connect(){if(!this.source)try{let t=new EventSource("/ariadne/events");this.source=t,t.addEventListener("open",()=>this.update({connected:!0})),t.addEventListener("error",()=>this.update({connected:!1})),t.addEventListener("hello",n=>{try{this.applySnapshot(JSON.parse(n.data)),this.update({connected:!0})}catch{}}),t.addEventListener("state",n=>{try{this.applySnapshot(JSON.parse(n.data))}catch{}}),t.addEventListener("progress",n=>{try{let r=JSON.parse(n.data);if(this.state.snapshot){let o={...this.state.snapshot,status:r.status};if(this.signatureOf(o)===this.signatureOf(this.state.snapshot))return;this.update({snapshot:o})}}catch{}}),t.addEventListener("focus",n=>{try{let r=JSON.parse(n.data);this.onFocus(r)}catch{}})}catch{}}dispose(){try{this.source?.close()}catch{}this.source=null,this.listeners.clear()}viewFor(t){let n=this.state.activeView;return n&&t.views?.includes(n)?n:t.settings?.defaultView||"overview"}signatureOf(t){return t?JSON.stringify([t.revision,t.active?.root??null,t.overlay?.updatedAt??null,t.status?.phase??null,t.status?.done??null,t.status?.total??null,t.status?.message??null,t.settings?JSON.stringify(t.settings):null]):""}applySnapshot(t){if(this.signatureOf(this.state.snapshot)===this.signatureOf(t))return;let n=this.state.activeView&&t.views?.includes(this.state.activeView)?this.state.activeView:this.viewFor(t),r=this.state.snapshot?.active?.root===t.active?.root;this.update({snapshot:t,activeView:n,graphs:r?this.state.graphs:{}}),t.active&&!this.state.graphs[n]&&this.loadView(n).catch(()=>{})}onFocus(t){t.nonce!==this.state.focusNonce&&(this.update({focusNonce:t.nonce}),t.view&&this.setView(t.view),t.nodeId&&this.findNode(t.nodeId)&&this.selectNode(t.nodeId),t.open&&(this.pendingOpen=!0))}pendingOpen=!1;viewRequests=new Map;findNode(t){for(let n of Object.values(this.state.graphs)){let r=n.nodes.find(o=>o.id===t);if(r)return r}return null}async reload(){this.booted=!1;try{this.source?.close()}catch{}this.source=null,this.update({error:null}),await this.boot();let t=this.state.activeView;this.update({graphs:{}}),await this.loadView(t)}clearError(){this.update({error:null})}async activate(t){try{let n=await we("activate",{root:t});this.applySnapshot(n),n.active&&await this.loadView(this.viewFor(n))}catch(n){this.update({error:String(n?.message??n)})}}async loadView(t){let n=this.state.snapshot;if(!n?.active)return;let r=this.state.graphs[t];if(r&&r.revision===n.revision)return;let o=`${t}@${n.revision}`,i=this.viewRequests.get(o);if(i)return i;this.update({busy:!0});let a=(async()=>{try{let s=await we("view",{view:t});this.update({graphs:{...this.state.graphs,[t]:s},busy:!1})}catch(s){this.update({busy:!1,error:String(s?.message??s)})}finally{this.viewRequests.delete(o)}})();return this.viewRequests.set(o,a),a}setView(t){this.state.activeView===t&&this.state.graphs[t]||(this.update({activeView:t}),this.loadView(t).catch(()=>{}))}async scan(){this.update({busy:!0,error:null});try{await we("scan",{force:!0}),this.toast("\u5DF2\u5F00\u59CB\u5206\u6790")}catch(t){this.update({error:String(t?.message??t)})}finally{this.update({busy:!1})}}async selectNode(t){if(!t){this.update({node:null});return}this.update({nodeLoading:!0});try{let n=await we("node",{id:t});this.update({node:n,nodeLoading:!1})}catch(n){this.update({nodeLoading:!1,error:String(n?.message??n)})}}async saveSettings(t){try{let n=await we("settings",{patch:t});return this.state.snapshot&&this.update({snapshot:{...this.state.snapshot,settings:n}}),t.defaultView&&this.state.snapshot&&this.update({activeView:String(t.defaultView)}),n}catch(n){return this.update({error:String(n?.message??n)}),null}}async probeModel(t,n){return we("llm-probe",{...t?{provider:t}:{},...n?{model:n}:{}})}async interpret(t){this.update({busy:!0,error:null});try{let n=!t.nodeId,r=await we("interpret",{...t,save:n}),o=String(r?.text??"").trim();if(!o)throw new Error("\u6A21\u578B\u8FD4\u56DE\u4E86\u7A7A\u5185\u5BB9\uFF0C\u5DF2\u4FDD\u7559\u539F\u6709\u89E3\u8BFB");let i=t.nodeId?`node:${t.nodeId}`:`view:${t.view}`;return this.update({aiText:{...this.state.aiText,[i]:o},busy:!1}),o}catch(n){return this.update({busy:!1,error:String(n?.message??n)}),null}}async saveNote(t,n){try{let r=await we("note",{id:t,text:n});this.update({node:r}),this.toast("\u6CE8\u89E3\u5DF2\u4FDD\u5B58"),this.loadView(this.state.activeView).catch(()=>{})}catch(r){this.update({error:String(r?.message??r)})}}async models(){return we("models")}},Zk=new pn;var L=Ee(require("react"),1);var Ne=Ee(require("react"),1);function Le({size:e=18,active:t=!1}){return Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.2a8.8 8.8 0 1 1-8.6 10.6",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round"}),Ne.createElement("path",{d:"M12 7.1a4.9 4.9 0 1 1-4.75 6.1",stroke:"currentColor",strokeWidth:t?1.9:1.7,strokeLinecap:"round",opacity:.72}),Ne.createElement("circle",{cx:"12",cy:"12",r:"1.55",fill:"currentColor"}))}var $e=(e,t=16,n)=>Ne.createElement("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"},...n},Ne.createElement("path",{d:e,stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"})),nt=({size:e=15})=>$e("M20 11a8 8 0 1 0-2.3 6.3M20 5v6h-6",e),wa=({size:e=15})=>$e("M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",e),Qr=({size:e=15})=>$e("M6 6l12 12M18 6L6 18",e),ka=({size:e=14})=>$e("M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17v3zM14.5 6.5l3 3",e),_a=({size:e=14})=>$e("M9 9h9v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1",e),Ea=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("circle",{cx:"11",cy:"11",r:"6.4",stroke:"currentColor",strokeWidth:1.7}),Ne.createElement("path",{d:"M16 16l4 4",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round"})),Nt=({size:e=14})=>Ne.createElement("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",style:{display:"block"}},Ne.createElement("path",{d:"M12 3.5l1.7 4.6 4.6 1.7-4.6 1.7L12 16.1l-1.7-4.6L5.7 9.8l4.6-1.7L12 3.5z",stroke:"currentColor",strokeWidth:1.6,strokeLinejoin:"round"}),Ne.createElement("path",{d:"M18.4 15.2l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z",fill:"currentColor",opacity:.55}));var Xh=({size:e=14})=>$e("M12 3.5l8 4.2-8 4.2-8-4.2 8-4.2zM4 12.4l8 4.2 8-4.2M4 16.6l8 4.2 8-4.2",e),Zh=({size:e=14})=>$e("M6 19a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8.5 16.5h4a3 3 0 0 0 3-3v-1",e),Kh=({size:e=14})=>$e("M4 6h6M4 12h9M4 18h5M14 6h6M17 18h3",e),Uh=({size:e=14})=>$e("M12 3.5c3.6 0 6.5 1.2 6.5 2.6v11.8c0 1.4-2.9 2.6-6.5 2.6s-6.5-1.2-6.5-2.6V6.1c0-1.4 2.9-2.6 6.5-2.6zM5.5 6.1c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6",e);var Qh=({size:e=14})=>$e("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",e),gn=({size:e=14})=>$e("M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",e),jt={overview:Qh,interaction:Zh,logic:Xh,flow:Kh,data:Uh},ft={route:"var(--ari-k-route)",entry:"var(--ari-k-entry)",component:"var(--ari-k-component)",function:"var(--ari-k-function)",handler:"var(--ari-k-function)",event:"var(--ari-k-function)",module:"var(--ari-k-function)",hook:"var(--ari-k-function)",service:"var(--ari-k-function)",state:"var(--ari-k-function)",util:"var(--ari-k-function)",type:"var(--ari-k-env)",test:"var(--ari-k-env)",data:"var(--ari-k-data)",api:"var(--ari-k-data)",endpoint:"var(--ari-k-data)",db:"var(--ari-k-db)",env:"var(--ari-k-env)",storage:"var(--ari-k-env)",layer:"var(--ari-k-env)",placeholder:"var(--ari-k-env)",note:"var(--ari-k-ai)"};var se=Ee(require("react"),1);function de(e){let{children:t,onClick:n,variant:r="default",disabled:o,title:i,icon:a}=e;return se.createElement("button",{type:"button",className:"ari-btn","data-variant":r,onClick:n,disabled:o,title:i},a,t)}function He(e){return se.createElement("button",{type:"button",className:"ari-icon-btn",onClick:e.onClick,title:e.title,"aria-label":e.title},e.children)}function Se(e){let{children:t,tone:n,onClick:r,title:o}=e;return se.createElement("span",{className:"ari-chip","data-tone":n,"data-clickable":r?"1":void 0,onClick:r,title:o,role:r?"button":void 0,tabIndex:r?0:void 0,onKeyDown:r?i=>{(i.key==="Enter"||i.key===" ")&&r()}:void 0},t)}function St(e){return se.createElement("section",{className:"ari-card","data-span":e.span??12,"data-flat":e.flat?"1":void 0},(e.title||e.actions)&&se.createElement("header",{className:"ari-card-head"},e.title&&se.createElement("span",{className:"ari-card-title"},e.title),e.sub&&se.createElement("span",{className:"ari-card-sub"},e.sub),e.actions&&se.createElement("div",{className:"ari-card-actions"},e.actions)),e.children)}function me(e){return se.createElement("div",{className:"ari-row","data-stack":e.stack?"1":void 0},se.createElement("div",{className:"ari-row-text"},se.createElement("div",{className:"ari-row-label"},e.label),e.hint&&se.createElement("div",{className:"ari-row-hint"},e.hint)),se.createElement("div",{className:"ari-row-ctl","data-wide":e.stack||e.wide?"1":void 0},e.children))}function rt(e){return se.createElement("div",{className:"ari-seg",role:"group"},e.options.map(t=>se.createElement("button",{key:t.id,type:"button",className:"ari-seg-btn","data-on":e.value===t.id?"1":"0",disabled:e.disabled,onClick:()=>e.onChange(t.id)},t.label)))}function mn(e){return se.createElement("button",{type:"button",className:"ari-switch","data-on":e.checked?"1":"0",disabled:e.disabled,title:e.title,role:"switch","aria-checked":e.checked,onClick:()=>e.onChange(!e.checked)})}function Jr(e){let[t,n]=se.useState(e.value),[r,o]=se.useState(!1);se.useEffect(()=>{r||n(e.value)},[e.value,r]);let i=()=>{let a=t.trim();a!==e.value&&e.onCommit(a)};return se.createElement("input",{className:"ari-input",style:e.mono?{fontFamily:"var(--dsh-font-family-mono, ui-monospace, monospace)",fontSize:11.5}:void 0,value:t,placeholder:e.placeholder,disabled:e.disabled,onChange:a=>n(a.target.value),onFocus:()=>o(!0),onBlur:()=>{o(!1),i()},onKeyDown:a=>{a.key==="Enter"&&a.currentTarget.blur()}})}function eo(e){let[t,n]=se.useState(String(e.value));return se.useEffect(()=>n(String(e.value)),[e.value]),se.createElement("input",{className:"ari-input",type:"number",style:{width:110},value:t,min:e.min,max:e.max,step:e.step??1,onChange:r=>n(r.target.value),onBlur:()=>{let r=Number(t);Number.isFinite(r)?e.onCommit(r):n(String(e.value))},onKeyDown:r=>{r.key==="Enter"&&r.currentTarget.blur()}})}function to(e){return se.createElement("select",{className:"ari-select",style:e.width?{width:e.width}:{width:190},value:e.value,disabled:e.disabled,onChange:t=>e.onChange(t.target.value)},e.options.map(t=>se.createElement("option",{key:t.id,value:t.id},t.label)))}function Ce(e){return se.createElement("div",{className:"ari-empty"},se.createElement("div",{className:"ari-empty-title"},e.title),e.hint&&se.createElement("div",{className:"ari-empty-hint"},e.hint),e.action)}function Na(e){let t=Math.max(0,Math.min(100,Math.round(e.value*100)));return se.createElement("div",{className:"ari-progress",role:"progressbar","aria-valuenow":t},se.createElement("i",{style:{width:`${t}%`}}))}function Sa(e){return e.text?se.createElement("div",{className:"ari-toast"},e.text):null}var j=Ee(require("react"),1);var ye=Ee(require("react"),1),Jh=/^(#{1,6})\s+(.*)$/,no=/^[-*+]\s+(.*)$/,ro=/^(\d+)[.)]\s+(.*)$/,ep=/^>\s?(.*)$/,tp=/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/,Ca=/^\s*```(\w*)\s*$/;function np(e){let t=String(e??"").replace(/\r\n?/g,`
`).split(`
`),n=[],r=[],o=()=>{r.length&&(n.push({kind:"p",text:r.join(`
`)}),r=[])};for(let i=0;i<t.length;i++){let a=t[i],s=Ca.exec(a);if(s){o();let d=[];for(i++;i<t.length&&!Ca.test(t[i]);)d.push(t[i++]);n.push({kind:"code",text:d.join(`
`),lang:s[1]||""});continue}if(!a.trim()){o();continue}if(tp.test(a)){o(),n.push({kind:"hr"});continue}let l=Jh.exec(a);if(l){o(),n.push({kind:"h",level:l[1].length,text:l[2]});continue}let c=ep.exec(a);if(c){o(),n.push({kind:"quote",text:c[1]});continue}if(no.test(a)){o();let d=[],f=i;for(;f<t.length&&no.test(t[f]);)d.push(no.exec(t[f])[1]),f++;i=f-1,n.push({kind:"ul",items:d});continue}if(ro.test(a)){o();let d=[],f=i;for(;f<t.length&&ro.test(t[f]);)d.push(ro.exec(t[f])[2]),f++;i=f-1,n.push({kind:"ol",items:d});continue}r.push(a)}return o(),n}var Ma=/(`[^`\n]+`|\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|\[[^\]\n]+\]\([^)\s]+\))/g;function yn(e,t){let n=[],r=0,o;for(Ma.lastIndex=0;(o=Ma.exec(e))!==null;){o.index>r&&n.push(e.slice(r,o.index));let i=o[0],a=`${t}:${o.index}`;if(i.startsWith("`"))n.push(ye.createElement("code",{key:a},i.slice(1,-1)));else if(i.startsWith("**")||i.startsWith("__"))n.push(ye.createElement("strong",{key:a},i.slice(2,-2)));else if(i.startsWith("*")||i.startsWith("_"))n.push(ye.createElement("em",{key:a},i.slice(1,-1)));else{let s=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(i);s?n.push(ye.createElement("a",{key:a,href:s[2],target:"_blank",rel:"noreferrer noopener"},s[1])):n.push(i)}r=o.index+i.length}return r<e.length&&n.push(e.slice(r)),n}function qe(e){let t=String(e.text??""),n=ye.useMemo(()=>np(t),[t]);return t.trim()?ye.createElement("div",{className:`ari-md${e.compact?" ari-md-compact":""}${e.className?` ${e.className}`:""}`},n.map((r,o)=>{let i=`b${o}`;if(r.kind==="h"){let a=`h${Math.min(6,Math.max(3,r.level+1))}`;return ye.createElement(a,{key:i},yn(r.text,i))}return r.kind==="hr"?ye.createElement("hr",{key:i}):r.kind==="code"?ye.createElement("pre",{key:i,className:"ari-md-code"},ye.createElement("code",null,r.text)):r.kind==="quote"?ye.createElement("blockquote",{key:i},yn(r.text,i)):r.kind==="ul"?ye.createElement("ul",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},yn(a,`${i}:${s}`)))):r.kind==="ol"?ye.createElement("ol",{key:i},r.items.map((a,s)=>ye.createElement("li",{key:`${i}:${s}`},yn(a,`${i}:${s}`)))):ye.createElement("p",{key:i},yn(r.text,i))})):null}var A=Ee(require("react"),1);var ae=Ee(require("react"),1);var O=require("react/jsx-runtime"),R=require("react");function pe(e){if(typeof e=="string"||typeof e=="number")return""+e;let t="";if(Array.isArray(e))for(let n=0,r;n<e.length;n++)(r=pe(e[n]))!==""&&(t+=(t&&" ")+r);else for(let n in e)e[n]&&(t+=(t&&" ")+n);return t}var rp={value:()=>{}};function Ct(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Gn(n)}function Gn(e){this._=e}function op(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",o=n.indexOf(".");if(o>=0&&(r=n.slice(o+1),n=n.slice(0,o)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Gn.prototype=Ct.prototype={constructor:Gn,on:function(e,t){var n=this._,r=op(e+"",n),o,i=-1,a=r.length;if(arguments.length<2){for(;++i<a;)if((o=(e=r[i]).type)&&(o=ip(n[o],e.name)))return o;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<a;)if(o=(e=r[i]).type)n[o]=Ia(n[o],e.name,t);else if(t==null)for(o in n)n[o]=Ia(n[o],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Gn(e)},call:function(e,t){if((o=arguments.length-2)>0)for(var n=new Array(o),r=0,o,i;r<o;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,o=i.length;r<o;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],o=0,i=r.length;o<i;++o)r[o].value.apply(t,n)}};function ip(e,t){for(var n=0,r=e.length,o;n<r;++n)if((o=e[n]).name===t)return o.value}function Ia(e,t,n){for(var r=0,o=e.length;r<o;++r)if(e[r].name===t){e[r]=rp,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var oo="http://www.w3.org/1999/xhtml",Pa={svg:"http://www.w3.org/2000/svg",xhtml:oo,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function xn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Pa.hasOwnProperty(t)?{space:Pa[t],local:e}:e}function ap(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===oo&&t.documentElement.namespaceURI===oo?t.createElement(e):t.createElementNS(n,e)}}function sp(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Aa(e){var t=xn(e);return(t.local?sp:ap)(t)}function lp(){}function Zn(e){return e==null?lp:function(){return this.querySelector(e)}}function cp(e){typeof e!="function"&&(e=Zn(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=new Array(a),l,c,d=0;d<a;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),s[d]=c);return new Me(r,this._parents)}function dp(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function up(){return[]}function ao(e){return e==null?up:function(){return this.querySelectorAll(e)}}function fp(e){return function(){return dp(e.apply(this,arguments))}}function hp(e){typeof e=="function"?e=fp(e):e=ao(e);for(var t=this._groups,n=t.length,r=[],o=[],i=0;i<n;++i)for(var a=t[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&(r.push(e.call(l,l.__data__,c,a)),o.push(l));return new Me(r,o)}function so(e){return function(){return this.matches(e)}}function Oa(e){return function(t){return t.matches(e)}}var pp=Array.prototype.find;function gp(e){return function(){return pp.call(this.children,e)}}function mp(){return this.firstElementChild}function yp(e){return this.select(e==null?mp:gp(typeof e=="function"?e:Oa(e)))}var xp=Array.prototype.filter;function bp(){return Array.from(this.children)}function vp(e){return function(){return xp.call(this.children,e)}}function wp(e){return this.selectAll(e==null?bp:vp(typeof e=="function"?e:Oa(e)))}function kp(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new Me(r,this._parents)}function Ra(e){return new Array(e.length)}function _p(){return new Me(this._enter||this._groups.map(Ra),this._parents)}function Xn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Xn.prototype={constructor:Xn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Ep(e){return function(){return e}}function Np(e,t,n,r,o,i){for(var a=0,s,l=t.length,c=i.length;a<c;++a)(s=t[a])?(s.__data__=i[a],r[a]=s):n[a]=new Xn(e,i[a]);for(;a<l;++a)(s=t[a])&&(o[a]=s)}function Sp(e,t,n,r,o,i,a){var s,l,c=new Map,d=t.length,f=i.length,u=new Array(d),h;for(s=0;s<d;++s)(l=t[s])&&(u[s]=h=a.call(l,l.__data__,s,t)+"",c.has(h)?o[s]=l:c.set(h,l));for(s=0;s<f;++s)h=a.call(e,i[s],s,i)+"",(l=c.get(h))?(r[s]=l,l.__data__=i[s],c.delete(h)):n[s]=new Xn(e,i[s]);for(s=0;s<d;++s)(l=t[s])&&c.get(u[s])===l&&(o[s]=l)}function Cp(e){return e.__data__}function Mp(e,t){if(!arguments.length)return Array.from(this,Cp);var n=t?Sp:Np,r=this._parents,o=this._groups;typeof e!="function"&&(e=Ep(e));for(var i=o.length,a=new Array(i),s=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],f=o[c],u=f.length,h=Ip(e.call(d,d&&d.__data__,c,r)),p=h.length,y=s[c]=new Array(p),x=a[c]=new Array(p),b=l[c]=new Array(u);n(d,f,y,x,b,h,t);for(var k=0,m=0,g,w;k<p;++k)if(g=y[k]){for(k>=m&&(m=k+1);!(w=x[m])&&++m<p;);g._next=w||null}}return a=new Me(a,r),a._enter=s,a._exit=l,a}function Ip(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Pp(){return new Me(this._exit||this._groups.map(Ra),this._parents)}function Ap(e,t,n){var r=this.enter(),o=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(o=t(o),o&&(o=o.selection())),n==null?i.remove():n(i),r&&o?r.merge(o).order():o}function Op(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,o=n.length,i=r.length,a=Math.min(o,i),s=new Array(o),l=0;l<a;++l)for(var c=n[l],d=r[l],f=c.length,u=s[l]=new Array(f),h,p=0;p<f;++p)(h=c[p]||d[p])&&(u[p]=h);for(;l<o;++l)s[l]=n[l];return new Me(s,this._parents)}function Rp(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],o=r.length-1,i=r[o],a;--o>=0;)(a=r[o])&&(i&&a.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(a,i),i=a);return this}function zp(e){e||(e=Tp);function t(f,u){return f&&u?e(f.__data__,u.__data__):!f-!u}for(var n=this._groups,r=n.length,o=new Array(r),i=0;i<r;++i){for(var a=n[i],s=a.length,l=o[i]=new Array(s),c,d=0;d<s;++d)(c=a[d])&&(l[d]=c);l.sort(t)}return new Me(o,this._parents).order()}function Tp(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Dp(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Lp(){return Array.from(this)}function $p(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length;o<i;++o){var a=r[o];if(a)return a}return null}function Hp(){let e=0;for(let t of this)++e;return e}function Vp(){return!this.node()}function Bp(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var o=t[n],i=0,a=o.length,s;i<a;++i)(s=o[i])&&e.call(s,s.__data__,i,o);return this}function Fp(e){return function(){this.removeAttribute(e)}}function jp(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Wp(e,t){return function(){this.setAttribute(e,t)}}function qp(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Yp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Gp(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Xp(e,t){var n=xn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?jp:Fp:typeof t=="function"?n.local?Gp:Yp:n.local?qp:Wp)(n,t))}function za(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Zp(e){return function(){this.style.removeProperty(e)}}function Kp(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Up(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Qp(e,t,n){return arguments.length>1?this.each((t==null?Zp:typeof t=="function"?Up:Kp)(e,t,n??"")):Mt(this.node(),e)}function Mt(e,t){return e.style.getPropertyValue(t)||za(e).getComputedStyle(e,null).getPropertyValue(t)}function Jp(e){return function(){delete this[e]}}function eg(e,t){return function(){this[e]=t}}function tg(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function ng(e,t){return arguments.length>1?this.each((t==null?Jp:typeof t=="function"?tg:eg)(e,t)):this.node()[e]}function Ta(e){return e.trim().split(/^|\s+/)}function lo(e){return e.classList||new Da(e)}function Da(e){this._node=e,this._names=Ta(e.getAttribute("class")||"")}Da.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function La(e,t){for(var n=lo(e),r=-1,o=t.length;++r<o;)n.add(t[r])}function $a(e,t){for(var n=lo(e),r=-1,o=t.length;++r<o;)n.remove(t[r])}function rg(e){return function(){La(this,e)}}function og(e){return function(){$a(this,e)}}function ig(e,t){return function(){(t.apply(this,arguments)?La:$a)(this,e)}}function ag(e,t){var n=Ta(e+"");if(arguments.length<2){for(var r=lo(this.node()),o=-1,i=n.length;++o<i;)if(!r.contains(n[o]))return!1;return!0}return this.each((typeof t=="function"?ig:t?rg:og)(n,t))}function sg(){this.textContent=""}function lg(e){return function(){this.textContent=e}}function cg(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function dg(e){return arguments.length?this.each(e==null?sg:(typeof e=="function"?cg:lg)(e)):this.node().textContent}function ug(){this.innerHTML=""}function fg(e){return function(){this.innerHTML=e}}function hg(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function pg(e){return arguments.length?this.each(e==null?ug:(typeof e=="function"?hg:fg)(e)):this.node().innerHTML}function gg(){this.nextSibling&&this.parentNode.appendChild(this)}function mg(){return this.each(gg)}function yg(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function xg(){return this.each(yg)}function bg(e){var t=typeof e=="function"?e:Aa(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function vg(){return null}function wg(e,t){var n=typeof e=="function"?e:Aa(e),r=t==null?vg:typeof t=="function"?t:Zn(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function kg(){var e=this.parentNode;e&&e.removeChild(this)}function _g(){return this.each(kg)}function Eg(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Ng(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Sg(e){return this.select(e?Ng:Eg)}function Cg(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Mg(e){return function(t){e.call(this,t,this.__data__)}}function Ig(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function Pg(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,o=t.length,i;n<o;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function Ag(e,t,n){return function(){var r=this.__on,o,i=Mg(t);if(r){for(var a=0,s=r.length;a<s;++a)if((o=r[a]).type===e.type&&o.name===e.name){this.removeEventListener(o.type,o.listener,o.options),this.addEventListener(o.type,o.listener=i,o.options=n),o.value=t;return}}this.addEventListener(e.type,i,n),o={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(o):this.__on=[o]}}function Og(e,t,n){var r=Ig(e+""),o,i=r.length,a;if(arguments.length<2){var s=this.node().__on;if(s){for(var l=0,c=s.length,d;l<c;++l)for(o=0,d=s[l];o<i;++o)if((a=r[o]).type===d.type&&a.name===d.name)return d.value}return}for(s=t?Ag:Pg,o=0;o<i;++o)this.each(s(r[o],t,n));return this}function Ha(e,t,n){var r=za(e),o=r.CustomEvent;typeof o=="function"?o=new o(t,n):(o=r.document.createEvent("Event"),n?(o.initEvent(t,n.bubbles,n.cancelable),o.detail=n.detail):o.initEvent(t,!1,!1)),e.dispatchEvent(o)}function Rg(e,t){return function(){return Ha(this,e,t)}}function zg(e,t){return function(){return Ha(this,e,t.apply(this,arguments))}}function Tg(e,t){return this.each((typeof t=="function"?zg:Rg)(e,t))}function*Dg(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],o=0,i=r.length,a;o<i;++o)(a=r[o])&&(yield a)}var Va=[null];function Me(e,t){this._groups=e,this._parents=t}function It(){return new Me([[document.documentElement]],Va)}function Lg(){return this}Me.prototype=It.prototype={constructor:Me,select:cp,selectAll:hp,selectChild:yp,selectChildren:wp,filter:kp,data:Mp,enter:_p,exit:Pp,join:Ap,merge:Op,selection:Lg,order:Rp,sort:zp,call:Dp,nodes:Lp,node:$p,size:Hp,empty:Vp,each:Bp,attr:Xp,style:Qp,property:ng,classed:ag,text:dg,html:pg,raise:mg,lower:xg,append:bg,insert:wg,remove:_g,clone:Sg,datum:Cg,on:Og,dispatch:Tg,[Symbol.iterator]:Dg};function ve(e){return typeof e=="string"?new Me([[document.querySelector(e)]],[document.documentElement]):new Me([[e]],Va)}var $g=0;function Hg(){return new io}function io(){this._="@"+(++$g).toString(36)}io.prototype=Hg.prototype={constructor:io,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Vg(e){let t;for(;t=e.sourceEvent;)e=t;return e}function ke(e,t){if(e=Vg(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var o=t.getBoundingClientRect();return[e.clientX-o.left-t.clientLeft,e.clientY-o.top-t.clientTop]}}return[e.pageX,e.pageY]}var Bg={passive:!1},bn={capture:!0,passive:!1};function co(e){e.stopImmediatePropagation()}function Wt(e){e.preventDefault(),e.stopImmediatePropagation()}function fo(e){var t=e.document.documentElement,n=ve(e).on("dragstart.drag",Wt,bn);"onselectstart"in t?n.on("selectstart.drag",Wt,bn):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect="none")}function ho(e,t){var n=e.document.documentElement,r=ve(e).on("dragstart.drag",null);t&&(r.on("click.drag",Wt,bn),setTimeout(function(){r.on("click.drag",null)},0)),"onselectstart"in n?r.on("selectstart.drag",null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var Kn=e=>()=>e;function uo(e,{sourceEvent:t,subject:n,target:r,identifier:o,active:i,x:a,y:s,dx:l,dy:c,dispatch:d}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:o,enumerable:!0,configurable:!0},active:{value:i,enumerable:!0,configurable:!0},x:{value:a,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:l,enumerable:!0,configurable:!0},dy:{value:c,enumerable:!0,configurable:!0},_:{value:d}})}uo.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function Fg(e){return!e.ctrlKey&&!e.button}function jg(){return this.parentNode}function Wg(e,t){return t??{x:e.x,y:e.y}}function qg(){return navigator.maxTouchPoints||"ontouchstart"in this}function po(){var e=Fg,t=jg,n=Wg,r=qg,o={},i=Ct("start","drag","end"),a=0,s,l,c,d,f=0;function u(g){g.on("mousedown.drag",h).filter(r).on("touchstart.drag",x).on("touchmove.drag",b,Bg).on("touchend.drag touchcancel.drag",k).style("touch-action","none").style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}function h(g,w){if(!(d||!e.call(this,g,w))){var E=m(this,t.call(this,g,w),g,w,"mouse");E&&(ve(g.view).on("mousemove.drag",p,bn).on("mouseup.drag",y,bn),fo(g.view),co(g),c=!1,s=g.clientX,l=g.clientY,E("start",g))}}function p(g){if(Wt(g),!c){var w=g.clientX-s,E=g.clientY-l;c=w*w+E*E>f}o.mouse("drag",g)}function y(g){ve(g.view).on("mousemove.drag mouseup.drag",null),ho(g.view,c),Wt(g),o.mouse("end",g)}function x(g,w){if(e.call(this,g,w)){var E=g.changedTouches,_=t.call(this,g,w),S=E.length,I,N;for(I=0;I<S;++I)(N=m(this,_,g,w,E[I].identifier,E[I]))&&(co(g),N("start",g,E[I]))}}function b(g){var w=g.changedTouches,E=w.length,_,S;for(_=0;_<E;++_)(S=o[w[_].identifier])&&(Wt(g),S("drag",g,w[_]))}function k(g){var w=g.changedTouches,E=w.length,_,S;for(d&&clearTimeout(d),d=setTimeout(function(){d=null},500),_=0;_<E;++_)(S=o[w[_].identifier])&&(co(g),S("end",g,w[_]))}function m(g,w,E,_,S,I){var N=i.copy(),z=ke(I||E,w),$,V,v;if((v=n.call(g,new uo("beforestart",{sourceEvent:E,target:u,identifier:S,active:a,x:z[0],y:z[1],dx:0,dy:0,dispatch:N}),_))!=null)return $=v.x-z[0]||0,V=v.y-z[1]||0,function C(M,P,T){var D=z,F;switch(M){case"start":o[S]=C,F=a++;break;case"end":delete o[S],--a;case"drag":z=ke(T||P,w),F=a;break}N.call(M,g,new uo(M,{sourceEvent:P,subject:v,target:u,identifier:S,active:F,x:z[0]+$,y:z[1]+V,dx:z[0]-D[0],dy:z[1]-D[1],dispatch:N}),_)}}return u.filter=function(g){return arguments.length?(e=typeof g=="function"?g:Kn(!!g),u):e},u.container=function(g){return arguments.length?(t=typeof g=="function"?g:Kn(g),u):t},u.subject=function(g){return arguments.length?(n=typeof g=="function"?g:Kn(g),u):n},u.touchable=function(g){return arguments.length?(r=typeof g=="function"?g:Kn(!!g),u):r},u.on=function(){var g=i.on.apply(i,arguments);return g===i?u:g},u.clickDistance=function(g){return arguments.length?(f=(g=+g)*g,u):Math.sqrt(f)},u}function Xt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function kn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ht(){}var Rt=.7,Gt=1/Rt,qt="\\s*([+-]?\\d+)\\s*",vn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ye="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Yg=/^#([0-9a-f]{3,8})$/,Gg=new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`),Xg=new RegExp(`^rgb\\(${Ye},${Ye},${Ye}\\)$`),Zg=new RegExp(`^rgba\\(${qt},${qt},${qt},${vn}\\)$`),Kg=new RegExp(`^rgba\\(${Ye},${Ye},${Ye},${vn}\\)$`),Ug=new RegExp(`^hsl\\(${vn},${Ye},${Ye}\\)$`),Qg=new RegExp(`^hsla\\(${vn},${Ye},${Ye},${vn}\\)$`),Ba={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xt(ht,it,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Fa,formatHex:Fa,formatHex8:Jg,formatHsl:em,formatRgb:ja,toString:ja});function Fa(){return this.rgb().formatHex()}function Jg(){return this.rgb().formatHex8()}function em(){return Qa(this).formatHsl()}function ja(){return this.rgb().formatRgb()}function it(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=Yg.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Wa(t):n===3?new xe(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Un(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Un(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Gg.exec(e))?new xe(t[1],t[2],t[3],1):(t=Xg.exec(e))?new xe(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Zg.exec(e))?Un(t[1],t[2],t[3],t[4]):(t=Kg.exec(e))?Un(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Ug.exec(e))?Ga(t[1],t[2]/100,t[3]/100,1):(t=Qg.exec(e))?Ga(t[1],t[2]/100,t[3]/100,t[4]):Ba.hasOwnProperty(e)?Wa(Ba[e]):e==="transparent"?new xe(NaN,NaN,NaN,0):null}function Wa(e){return new xe(e>>16&255,e>>8&255,e&255,1)}function Un(e,t,n,r){return r<=0&&(e=t=n=NaN),new xe(e,t,n,r)}function vo(e){return e instanceof ht||(e=it(e)),e?(e=e.rgb(),new xe(e.r,e.g,e.b,e.opacity)):new xe}function _n(e,t,n,r){return arguments.length===1?vo(e):new xe(e,t,n,r??1)}function xe(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Xt(xe,_n,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new xe(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new xe(At(this.r),At(this.g),At(this.b),Jn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:qa,formatHex:qa,formatHex8:tm,formatRgb:Ya,toString:Ya}));function qa(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}`}function tm(){return`#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}${Pt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ya(){let e=Jn(this.opacity);return`${e===1?"rgb(":"rgba("}${At(this.r)}, ${At(this.g)}, ${At(this.b)}${e===1?")":`, ${e})`}`}function Jn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function At(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Pt(e){return e=At(e),(e<16?"0":"")+e.toString(16)}function Ga(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ve(e,t,n,r)}function Qa(e){if(e instanceof Ve)return new Ve(e.h,e.s,e.l,e.opacity);if(e instanceof ht||(e=it(e)),!e)return new Ve;if(e instanceof Ve)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,o=Math.min(t,n,r),i=Math.max(t,n,r),a=NaN,s=i-o,l=(i+o)/2;return s?(t===i?a=(n-r)/s+(n<r)*6:n===i?a=(r-t)/s+2:a=(t-n)/s+4,s/=l<.5?i+o:2-i-o,a*=60):s=l>0&&l<1?0:a,new Ve(a,s,l,e.opacity)}function tr(e,t,n,r){return arguments.length===1?Qa(e):new Ve(e,t,n,r??1)}function Ve(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Ve,tr,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ve(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,o=2*n-r;return new xe(go(e>=240?e-240:e+120,o,r),go(e,o,r),go(e<120?e+240:e-120,o,r),this.opacity)},clamp(){return new Ve(Xa(this.h),Qn(this.s),Qn(this.l),Jn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Jn(this.opacity);return`${e===1?"hsl(":"hsla("}${Xa(this.h)}, ${Qn(this.s)*100}%, ${Qn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Xa(e){return e=(e||0)%360,e<0?e+360:e}function Qn(e){return Math.max(0,Math.min(1,e||0))}function go(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Ja=Math.PI/180,es=180/Math.PI,er=18,ts=.96422,ns=1,rs=.82521,os=4/29,Yt=6/29,is=3*Yt*Yt,nm=Yt*Yt*Yt;function as(e){if(e instanceof Ge)return new Ge(e.l,e.a,e.b,e.opacity);if(e instanceof ot)return ls(e);e instanceof xe||(e=vo(e));var t=bo(e.r),n=bo(e.g),r=bo(e.b),o=mo((.2225045*t+.7168786*n+.0606169*r)/ns),i,a;return t===n&&n===r?i=a=o:(i=mo((.4360747*t+.3850649*n+.1430804*r)/ts),a=mo((.0139322*t+.0971045*n+.7141733*r)/rs)),new Ge(116*o-16,500*(i-o),200*(o-a),e.opacity)}function ss(e,t,n,r){return arguments.length===1?as(e):new Ge(e,t,n,r??1)}function Ge(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Xt(Ge,ss,kn(ht,{brighter(e){return new Ge(this.l+er*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ge(this.l-er*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ts*yo(t),e=ns*yo(e),n=rs*yo(n),new xe(xo(3.1338561*t-1.6168667*e-.4906146*n),xo(-.9787684*t+1.9161415*e+.033454*n),xo(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function mo(e){return e>nm?Math.pow(e,1/3):e/is+os}function yo(e){return e>Yt?e*e*e:is*(e-os)}function xo(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function bo(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function rm(e){if(e instanceof ot)return new ot(e.h,e.c,e.l,e.opacity);if(e instanceof Ge||(e=as(e)),e.a===0&&e.b===0)return new ot(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*es;return new ot(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function nr(e,t,n,r){return arguments.length===1?rm(e):new ot(e,t,n,r??1)}function ot(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function ls(e){if(isNaN(e.h))return new Ge(e.l,0,0,e.opacity);var t=e.h*Ja;return new Ge(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Xt(ot,nr,kn(ht,{brighter(e){return new ot(this.h,this.c,this.l+er*(e??1),this.opacity)},darker(e){return new ot(this.h,this.c,this.l-er*(e??1),this.opacity)},rgb(){return ls(this).rgb()}}));var cs=-.14861,wo=1.78277,ko=-.29227,rr=-.90649,wn=1.97294,Za=wn*rr,Ka=wn*wo,Ua=wo*ko-rr*cs;function om(e){if(e instanceof Ot)return new Ot(e.h,e.s,e.l,e.opacity);e instanceof xe||(e=vo(e));var t=e.r/255,n=e.g/255,r=e.b/255,o=(Ua*r+Za*t-Ka*n)/(Ua+Za-Ka),i=r-o,a=(wn*(n-o)-ko*i)/rr,s=Math.sqrt(a*a+i*i)/(wn*o*(1-o)),l=s?Math.atan2(a,i)*es-120:NaN;return new Ot(l<0?l+360:l,s,o,e.opacity)}function or(e,t,n,r){return arguments.length===1?om(e):new Ot(e,t,n,r??1)}function Ot(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Ot,or,kn(ht,{brighter(e){return e=e==null?Gt:Math.pow(Gt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Rt:Math.pow(Rt,e),new Ot(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Ja,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),o=Math.sin(e);return new xe(255*(t+n*(cs*r+wo*o)),255*(t+n*(ko*r+rr*o)),255*(t+n*(wn*r)),this.opacity)}}));function fs(e,t,n,r,o){var i=e*e,a=i*e;return((1-3*e+3*i-a)*t+(4-6*i+3*a)*n+(1+3*e+3*i-3*a)*r+a*o)/6}function im(e){var t=e.length-1;return function(n){var r=n<=0?n=0:n>=1?(n=1,t-1):Math.floor(n*t),o=e[r],i=e[r+1],a=r>0?e[r-1]:2*o-i,s=r<t-1?e[r+2]:2*i-o;return fs((n-r/t)*t,a,o,i,s)}}function am(e){var t=e.length;return function(n){var r=Math.floor(((n%=1)<0?++n:n)*t),o=e[(r+t-1)%t],i=e[r%t],a=e[(r+1)%t],s=e[(r+2)%t];return fs((n-r/t)*t,o,i,a,s)}}var ar=e=>()=>e;function hs(e,t){return function(n){return e+n*t}}function sm(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function So(e,t){var n=t-e;return n?hs(e,n>180||n<-180?n-360*Math.round(n/360):n):ar(isNaN(e)?t:e)}function lm(e){return(e=+e)==1?_e:function(t,n){return n-t?sm(t,n,e):ar(isNaN(t)?n:t)}}function _e(e,t){var n=t-e;return n?hs(e,n):ar(isNaN(e)?t:e)}var En=(function e(t){var n=lm(t);function r(o,i){var a=n((o=_n(o)).r,(i=_n(i)).r),s=n(o.g,i.g),l=n(o.b,i.b),c=_e(o.opacity,i.opacity);return function(d){return o.r=a(d),o.g=s(d),o.b=l(d),o.opacity=c(d),o+""}}return r.gamma=e,r})(1);function ps(e){return function(t){var n=t.length,r=new Array(n),o=new Array(n),i=new Array(n),a,s;for(a=0;a<n;++a)s=_n(t[a]),r[a]=s.r||0,o[a]=s.g||0,i[a]=s.b||0;return r=e(r),o=e(o),i=e(i),s.opacity=1,function(l){return s.r=r(l),s.g=o(l),s.b=i(l),s+""}}}var l_=ps(im),c_=ps(am);function cm(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),o;return function(i){for(o=0;o<n;++o)r[o]=e[o]*(1-i)+t[o]*i;return r}}function dm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function um(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,o=new Array(r),i=new Array(n),a;for(a=0;a<r;++a)o[a]=Zt(e[a],t[a]);for(;a<n;++a)i[a]=t[a];return function(s){for(a=0;a<r;++a)i[a]=o[a](s);return i}}function fm(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function hm(e,t){var n={},r={},o;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(o in t)o in e?n[o]=Zt(e[o],t[o]):r[o]=t[o];return function(i){for(o in n)r[o]=n[o](i);return r}}var Eo=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,_o=new RegExp(Eo.source,"g");function pm(e){return function(){return e}}function gm(e){return function(t){return e(t)+""}}function Co(e,t){var n=Eo.lastIndex=_o.lastIndex=0,r,o,i,a=-1,s=[],l=[];for(e=e+"",t=t+"";(r=Eo.exec(e))&&(o=_o.exec(t));)(i=o.index)>n&&(i=t.slice(n,i),s[a]?s[a]+=i:s[++a]=i),(r=r[0])===(o=o[0])?s[a]?s[a]+=o:s[++a]=o:(s[++a]=null,l.push({i:a,x:Be(r,o)})),n=_o.lastIndex;return n<t.length&&(i=t.slice(n),s[a]?s[a]+=i:s[++a]=i),s.length<2?l[0]?gm(l[0].x):pm(t):(t=l.length,function(c){for(var d=0,f;d<t;++d)s[(f=l[d]).i]=f.x(c);return s.join("")})}function Zt(e,t){var n=typeof t,r;return t==null||n==="boolean"?ar(t):(n==="number"?Be:n==="string"?(r=it(t))?(t=r,En):Co:t instanceof it?En:t instanceof Date?fm:dm(t)?cm:Array.isArray(t)?um:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?hm:Be)(e,t)}var ds=180/Math.PI,No={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function gs(e,t,n,r,o,i){var a,s,l;return(a=Math.sqrt(e*e+t*t))&&(e/=a,t/=a),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,l/=s),e*r<t*n&&(e=-e,t=-t,l=-l,a=-a),{translateX:o,translateY:i,rotate:Math.atan2(t,e)*ds,skewX:Math.atan(l)*ds,scaleX:a,scaleY:s}}var ir;function mm(e){let t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?No:gs(t.a,t.b,t.c,t.d,t.e,t.f)}function ym(e){return e==null||(ir||(ir=document.createElementNS("http://www.w3.org/2000/svg","g")),ir.setAttribute("transform",e),!(e=ir.transform.baseVal.consolidate()))?No:(e=e.matrix,gs(e.a,e.b,e.c,e.d,e.e,e.f))}function ms(e,t,n,r){function o(c){return c.length?c.pop()+" ":""}function i(c,d,f,u,h,p){if(c!==f||d!==u){var y=h.push("translate(",null,t,null,n);p.push({i:y-4,x:Be(c,f)},{i:y-2,x:Be(d,u)})}else(f||u)&&h.push("translate("+f+t+u+n)}function a(c,d,f,u){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),u.push({i:f.push(o(f)+"rotate(",null,r)-2,x:Be(c,d)})):d&&f.push(o(f)+"rotate("+d+r)}function s(c,d,f,u){c!==d?u.push({i:f.push(o(f)+"skewX(",null,r)-2,x:Be(c,d)}):d&&f.push(o(f)+"skewX("+d+r)}function l(c,d,f,u,h,p){if(c!==f||d!==u){var y=h.push(o(h)+"scale(",null,",",null,")");p.push({i:y-4,x:Be(c,f)},{i:y-2,x:Be(d,u)})}else(f!==1||u!==1)&&h.push(o(h)+"scale("+f+","+u+")")}return function(c,d){var f=[],u=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,f,u),a(c.rotate,d.rotate,f,u),s(c.skewX,d.skewX,f,u),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,f,u),c=d=null,function(h){for(var p=-1,y=u.length,x;++p<y;)f[(x=u[p]).i]=x.x(h);return f.join("")}}}var ys=ms(mm,"px, ","px)","deg)"),xs=ms(ym,", ",")",")"),xm=1e-12;function us(e){return((e=Math.exp(e))+1/e)/2}function bm(e){return((e=Math.exp(e))-1/e)/2}function vm(e){return((e=Math.exp(2*e))-1)/(e+1)}var Kt=(function e(t,n,r){function o(i,a){var s=i[0],l=i[1],c=i[2],d=a[0],f=a[1],u=a[2],h=d-s,p=f-l,y=h*h+p*p,x,b;if(y<xm)b=Math.log(u/c)/t,x=function(_){return[s+_*h,l+_*p,c*Math.exp(t*_*b)]};else{var k=Math.sqrt(y),m=(u*u-c*c+r*y)/(2*c*n*k),g=(u*u-c*c-r*y)/(2*u*n*k),w=Math.log(Math.sqrt(m*m+1)-m),E=Math.log(Math.sqrt(g*g+1)-g);b=(E-w)/t,x=function(_){var S=_*b,I=us(w),N=c/(n*k)*(I*vm(t*S+w)-bm(w));return[s+N*h,l+N*p,c*I/us(t*S+w)]}}return x.duration=Math.abs(b)*1e3*t/Math.SQRT2,x}return o.rho=function(i){var a=Math.max(.001,+i),s=a*a,l=s*s;return e(a,s,l)},o})(Math.SQRT2,2,4);function bs(e){return function(t,n){var r=e((t=tr(t)).h,(n=tr(n)).h),o=_e(t.s,n.s),i=_e(t.l,n.l),a=_e(t.opacity,n.opacity);return function(s){return t.h=r(s),t.s=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var d_=bs(So),u_=bs(_e);function vs(e){return function(t,n){var r=e((t=nr(t)).h,(n=nr(n)).h),o=_e(t.c,n.c),i=_e(t.l,n.l),a=_e(t.opacity,n.opacity);return function(s){return t.h=r(s),t.c=o(s),t.l=i(s),t.opacity=a(s),t+""}}}var f_=vs(So),h_=vs(_e);function ws(e){return(function t(n){n=+n;function r(o,i){var a=e((o=or(o)).h,(i=or(i)).h),s=_e(o.s,i.s),l=_e(o.l,i.l),c=_e(o.opacity,i.opacity);return function(d){return o.h=a(d),o.s=s(d),o.l=l(Math.pow(d,n)),o.opacity=c(d),o+""}}return r.gamma=t,r})(1)}var p_=ws(So),g_=ws(_e);var Ut=0,Sn=0,Nn=0,_s=1e3,sr,Cn,lr=0,zt=0,dr=0,Mn=typeof performance=="object"&&performance.now?performance:Date,Es=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ur(){return zt||(Es(wm),zt=Mn.now()+dr)}function wm(){zt=0}function cr(){this._call=this._time=this._next=null}cr.prototype=Io.prototype={constructor:cr,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?ur():+n)+(t==null?0:+t),!this._next&&Cn!==this&&(Cn?Cn._next=this:sr=this,Cn=this),this._call=e,this._time=n,Mo()},stop:function(){this._call&&(this._call=null,this._time=1/0,Mo())}};function Io(e,t,n){var r=new cr;return r.restart(e,t,n),r}function km(){ur(),++Ut;for(var e=sr,t;e;)(t=zt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Ut}function ks(){zt=(lr=Mn.now())+dr,Ut=Sn=0;try{km()}finally{Ut=0,Em(),zt=0}}function _m(){var e=Mn.now(),t=e-lr;t>_s&&(dr-=t,lr=e)}function Em(){for(var e,t=sr,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:sr=n);Cn=e,Mo(r)}function Mo(e){if(!Ut){Sn&&(Sn=clearTimeout(Sn));var t=e-zt;t>24?(e<1/0&&(Sn=setTimeout(ks,Math.ceil(e-Mn.now()-dr)+1)),Nn&&(Nn=clearInterval(Nn))):(Nn||(lr=Mn.now(),Nn=setInterval(_m,_s)),Ut=1,Es(ks))}}function Po(e,t,n){var r=new cr;return t=t==null?0:+t,r.restart(o=>{r.stop(),e(o+t)},t,n),r}function Ss(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ao=3,x_=(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Ao),b_=(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Ao),v_=(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Ao),Nm=Math.PI,w_=Nm/2;function fr(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ns=4/11,k_=6/11,__=8/11,E_=3/4,N_=9/11,S_=10/11,C_=15/16,M_=21/22,I_=63/64,P_=1/Ns/Ns;var Oo=1.70158,A_=(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Oo),O_=(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Oo),R_=(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Oo),Qt=2*Math.PI,Ro=1,zo=.3,z_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return t*fr(- --i)*Math.sin((r-i)/n)}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})(Ro,zo),T_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return 1-t*fr(i=+i)*Math.sin((i+r)/n)}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})(Ro,zo),D_=(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Qt);function o(i){return((i=i*2-1)<0?t*fr(-i)*Math.sin((r-i)/n):2-t*fr(i)*Math.sin((r+i)/n))/2}return o.amplitude=function(i){return e(i,n*Qt)},o.period=function(i){return e(t,i)},o})(Ro,zo);var Sm=Ct("start","end","cancel","interrupt"),Cm=[],Is=0,Cs=1,To=2,hr=3,Ms=4,Do=5,pr=6;function gr(e,t,n,r,o,i){var a=e.__transition;if(!a)e.__transition={};else if(n in a)return;Mm(e,n,{name:t,index:r,group:o,on:Sm,tween:Cm,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Is})}function Lo(e,t){var n=Fe(e,t);if(n.state>Is)throw new Error("too late; already scheduled");return n}function Xe(e,t){var n=Fe(e,t);if(n.state>hr)throw new Error("too late; already running");return n}function Fe(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Mm(e,t,n){var r=e.__transition,o;r[t]=n,n.timer=Io(i,0,n.time);function i(c){n.state=Cs,n.timer.restart(a,n.delay,n.time),n.delay<=c&&a(c-n.delay)}function a(c){var d,f,u,h;if(n.state!==Cs)return l();for(d in r)if(h=r[d],h.name===n.name){if(h.state===hr)return Po(a);h.state===Ms?(h.state=pr,h.timer.stop(),h.on.call("interrupt",e,e.__data__,h.index,h.group),delete r[d]):+d<t&&(h.state=pr,h.timer.stop(),h.on.call("cancel",e,e.__data__,h.index,h.group),delete r[d])}if(Po(function(){n.state===hr&&(n.state=Ms,n.timer.restart(s,n.delay,n.time),s(c))}),n.state=To,n.on.call("start",e,e.__data__,n.index,n.group),n.state===To){for(n.state=hr,o=new Array(u=n.tween.length),d=0,f=-1;d<u;++d)(h=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(o[++f]=h);o.length=f+1}}function s(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Do,1),f=-1,u=o.length;++f<u;)o[f].call(e,d);n.state===Do&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=pr,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function In(e,t){var n=e.__transition,r,o,i=!0,a;if(n){t=t==null?null:t+"";for(a in n){if((r=n[a]).name!==t){i=!1;continue}o=r.state>To&&r.state<Do,r.state=pr,r.timer.stop(),r.on.call(o?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[a]}i&&delete e.__transition}}function Im(e){return this.each(function(){In(this,e)})}function Pm(e,t){var n,r;return function(){var o=Xe(this,e),i=o.tween;if(i!==n){r=n=i;for(var a=0,s=r.length;a<s;++a)if(r[a].name===t){r=r.slice(),r.splice(a,1);break}}o.tween=r}}function Am(e,t,n){var r,o;if(typeof n!="function")throw new Error;return function(){var i=Xe(this,e),a=i.tween;if(a!==r){o=(r=a).slice();for(var s={name:t,value:n},l=0,c=o.length;l<c;++l)if(o[l].name===t){o[l]=s;break}l===c&&o.push(s)}i.tween=o}}function Om(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=Fe(this.node(),n).tween,o=0,i=r.length,a;o<i;++o)if((a=r[o]).name===e)return a.value;return null}return this.each((t==null?Pm:Am)(n,e,t))}function $o(e,t,n){var r=e._id;return e.each(function(){var o=Xe(this,r);(o.value||(o.value={}))[t]=n.apply(this,arguments)}),function(o){return Fe(o,r).value[t]}}function Ps(e,t){var n;return(typeof t=="number"?Be:t instanceof it?En:(n=it(t))?(t=n,En):Co)(e,t)}function Rm(e){return function(){this.removeAttribute(e)}}function zm(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Tm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttribute(e);return a===o?null:a===r?i:i=t(r=a,n)}}function Dm(e,t,n){var r,o=n+"",i;return function(){var a=this.getAttributeNS(e.space,e.local);return a===o?null:a===r?i:i=t(r=a,n)}}function Lm(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttribute(e):(a=this.getAttribute(e),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function $m(e,t,n){var r,o,i;return function(){var a,s=n(this),l;return s==null?void this.removeAttributeNS(e.space,e.local):(a=this.getAttributeNS(e.space,e.local),l=s+"",a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s)))}}function Hm(e,t){var n=xn(e),r=n==="transform"?xs:Ps;return this.attrTween(e,typeof t=="function"?(n.local?$m:Lm)(n,r,$o(this,"attr."+e,t)):t==null?(n.local?zm:Rm)(n):(n.local?Dm:Tm)(n,r,t))}function Vm(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Bm(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Fm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Bm(e,i)),n}return o._value=t,o}function jm(e,t){var n,r;function o(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Vm(e,i)),n}return o._value=t,o}function Wm(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=xn(e);return this.tween(n,(r.local?Fm:jm)(r,t))}function qm(e,t){return function(){Lo(this,e).delay=+t.apply(this,arguments)}}function Ym(e,t){return t=+t,function(){Lo(this,e).delay=t}}function Gm(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?qm:Ym)(t,e)):Fe(this.node(),t).delay}function Xm(e,t){return function(){Xe(this,e).duration=+t.apply(this,arguments)}}function Zm(e,t){return t=+t,function(){Xe(this,e).duration=t}}function Km(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Xm:Zm)(t,e)):Fe(this.node(),t).duration}function Um(e,t){if(typeof t!="function")throw new Error;return function(){Xe(this,e).ease=t}}function Qm(e){var t=this._id;return arguments.length?this.each(Um(t,e)):Fe(this.node(),t).ease}function Jm(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Xe(this,e).ease=n}}function ey(e){if(typeof e!="function")throw new Error;return this.each(Jm(this._id,e))}function ty(e){typeof e!="function"&&(e=so(e));for(var t=this._groups,n=t.length,r=new Array(n),o=0;o<n;++o)for(var i=t[o],a=i.length,s=r[o]=[],l,c=0;c<a;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&s.push(l);return new st(r,this._parents,this._name,this._id)}function ny(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,o=n.length,i=Math.min(r,o),a=new Array(r),s=0;s<i;++s)for(var l=t[s],c=n[s],d=l.length,f=a[s]=new Array(d),u,h=0;h<d;++h)(u=l[h]||c[h])&&(f[h]=u);for(;s<r;++s)a[s]=t[s];return new st(a,this._parents,this._name,this._id)}function ry(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function oy(e,t,n){var r,o,i=ry(t)?Lo:Xe;return function(){var a=i(this,e),s=a.on;s!==r&&(o=(r=s).copy()).on(t,n),a.on=o}}function iy(e,t){var n=this._id;return arguments.length<2?Fe(this.node(),n).on.on(e):this.each(oy(n,e,t))}function ay(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function sy(){return this.on("end.remove",ay(this._id))}function ly(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Zn(e));for(var r=this._groups,o=r.length,i=new Array(o),a=0;a<o;++a)for(var s=r[a],l=s.length,c=i[a]=new Array(l),d,f,u=0;u<l;++u)(d=s[u])&&(f=e.call(d,d.__data__,u,s))&&("__data__"in d&&(f.__data__=d.__data__),c[u]=f,gr(c[u],t,n,u,c,Fe(d,n)));return new st(i,this._parents,t,n)}function cy(e){var t=this._name,n=this._id;typeof e!="function"&&(e=ao(e));for(var r=this._groups,o=r.length,i=[],a=[],s=0;s<o;++s)for(var l=r[s],c=l.length,d,f=0;f<c;++f)if(d=l[f]){for(var u=e.call(d,d.__data__,f,l),h,p=Fe(d,n),y=0,x=u.length;y<x;++y)(h=u[y])&&gr(h,t,n,y,u,p);i.push(u),a.push(d)}return new st(i,a,t,n)}var dy=It.prototype.constructor;function uy(){return new dy(this._groups,this._parents)}function fy(e,t){var n,r,o;return function(){var i=Mt(this,e),a=(this.style.removeProperty(e),Mt(this,e));return i===a?null:i===n&&a===r?o:o=t(n=i,r=a)}}function As(e){return function(){this.style.removeProperty(e)}}function hy(e,t,n){var r,o=n+"",i;return function(){var a=Mt(this,e);return a===o?null:a===r?i:i=t(r=a,n)}}function py(e,t,n){var r,o,i;return function(){var a=Mt(this,e),s=n(this),l=s+"";return s==null&&(l=s=(this.style.removeProperty(e),Mt(this,e))),a===l?null:a===r&&l===o?i:(o=l,i=t(r=a,s))}}function gy(e,t){var n,r,o,i="style."+t,a="end."+i,s;return function(){var l=Xe(this,e),c=l.on,d=l.value[i]==null?s||(s=As(t)):void 0;(c!==n||o!==d)&&(r=(n=c).copy()).on(a,o=d),l.on=r}}function my(e,t,n){var r=(e+="")=="transform"?ys:Ps;return t==null?this.styleTween(e,fy(e,r)).on("end.style."+e,As(e)):typeof t=="function"?this.styleTween(e,py(e,r,$o(this,"style."+e,t))).each(gy(this._id,e)):this.styleTween(e,hy(e,r,t),n).on("end.style."+e,null)}function yy(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function xy(e,t,n){var r,o;function i(){var a=t.apply(this,arguments);return a!==o&&(r=(o=a)&&yy(e,a,n)),r}return i._value=t,i}function by(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,xy(e,t,n??""))}function vy(e){return function(){this.textContent=e}}function wy(e){return function(){var t=e(this);this.textContent=t??""}}function ky(e){return this.tween("text",typeof e=="function"?wy($o(this,"text",e)):vy(e==null?"":e+""))}function _y(e){return function(t){this.textContent=e.call(this,t)}}function Ey(e){var t,n;function r(){var o=e.apply(this,arguments);return o!==n&&(t=(n=o)&&_y(o)),t}return r._value=e,r}function Ny(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Ey(e))}function Sy(){for(var e=this._name,t=this._id,n=Os(),r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)if(l=a[c]){var d=Fe(l,t);gr(l,e,n,c,a,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new st(r,this._parents,e,n)}function Cy(){var e,t,n=this,r=n._id,o=n.size();return new Promise(function(i,a){var s={value:a},l={value:function(){--o===0&&i()}};n.each(function(){var c=Xe(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(l)),c.on=t}),o===0&&i()})}var My=0;function st(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Iy(e){return It().transition(e)}function Os(){return++My}var at=It.prototype;st.prototype=Iy.prototype={constructor:st,select:ly,selectAll:cy,selectChild:at.selectChild,selectChildren:at.selectChildren,filter:ty,merge:ny,selection:uy,transition:Sy,call:at.call,nodes:at.nodes,node:at.node,size:at.size,empty:at.empty,each:at.each,on:iy,attr:Hm,attrTween:Wm,style:my,styleTween:by,text:ky,textTween:Ny,remove:sy,tween:Om,delay:Gm,duration:Km,ease:Qm,easeVarying:ey,end:Cy,[Symbol.iterator]:at[Symbol.iterator]};var Py={time:null,delay:0,duration:250,ease:Ss};function Ay(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Oy(e){var t,n;e instanceof st?(t=e._id,e=e._name):(t=Os(),(n=Py).time=ur(),e=e==null?null:e+"");for(var r=this._groups,o=r.length,i=0;i<o;++i)for(var a=r[i],s=a.length,l,c=0;c<s;++c)(l=a[c])&&gr(l,e,t,c,a,n||Ay(l,t));return new st(r,this._parents,e,t)}It.prototype.interrupt=Im;It.prototype.transition=Oy;var mr=e=>()=>e;function Ry(e,{sourceEvent:t,target:n,transform:r,dispatch:o}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:o}})}function lt(e,t,n){this.k=e,this.x=t,this.y=n}lt.prototype={constructor:lt,scale:function(e){return e===1?this:new lt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new lt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};var An=new lt(1,0,0);Vo.prototype=lt.prototype;function Vo(e){for(;!e.__zoom;)if(!(e=e.parentNode))return An;return e.__zoom}function Ho(e){e.stopImmediatePropagation()}function Pn(e){e.preventDefault(),e.stopImmediatePropagation()}function zy(e){return(!e.ctrlKey||e.type==="wheel")&&!e.button}function Ty(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute("viewBox")?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Rs(){return this.__zoom||An}function Dy(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Ly(){return navigator.maxTouchPoints||"ontouchstart"in this}function $y(e,t,n){var r=e.invertX(t[0][0])-n[0][0],o=e.invertX(t[1][0])-n[1][0],i=e.invertY(t[0][1])-n[0][1],a=e.invertY(t[1][1])-n[1][1];return e.translate(o>r?(r+o)/2:Math.min(0,r)||Math.max(0,o),a>i?(i+a)/2:Math.min(0,i)||Math.max(0,a))}function Bo(){var e=zy,t=Ty,n=$y,r=Dy,o=Ly,i=[0,1/0],a=[[-1/0,-1/0],[1/0,1/0]],s=250,l=Kt,c=Ct("start","zoom","end"),d,f,u,h=500,p=150,y=0,x=10;function b(v){v.property("__zoom",Rs).on("wheel.zoom",S,{passive:!1}).on("mousedown.zoom",I).on("dblclick.zoom",N).filter(o).on("touchstart.zoom",z).on("touchmove.zoom",$).on("touchend.zoom touchcancel.zoom",V).style("-webkit-tap-highlight-color","rgba(0,0,0,0)")}b.transform=function(v,C,M,P){var T=v.selection?v.selection():v;T.property("__zoom",Rs),v!==T?w(v,C,M,P):T.interrupt().each(function(){E(this,arguments).event(P).start().zoom(null,typeof C=="function"?C.apply(this,arguments):C).end()})},b.scaleBy=function(v,C,M,P){b.scaleTo(v,function(){var T=this.__zoom.k,D=typeof C=="function"?C.apply(this,arguments):C;return T*D},M,P)},b.scaleTo=function(v,C,M,P){b.transform(v,function(){var T=t.apply(this,arguments),D=this.__zoom,F=M==null?g(T):typeof M=="function"?M.apply(this,arguments):M,B=D.invert(F),q=typeof C=="function"?C.apply(this,arguments):C;return n(m(k(D,q),F,B),T,a)},M,P)},b.translateBy=function(v,C,M,P){b.transform(v,function(){return n(this.__zoom.translate(typeof C=="function"?C.apply(this,arguments):C,typeof M=="function"?M.apply(this,arguments):M),t.apply(this,arguments),a)},null,P)},b.translateTo=function(v,C,M,P,T){b.transform(v,function(){var D=t.apply(this,arguments),F=this.__zoom,B=P==null?g(D):typeof P=="function"?P.apply(this,arguments):P;return n(An.translate(B[0],B[1]).scale(F.k).translate(typeof C=="function"?-C.apply(this,arguments):-C,typeof M=="function"?-M.apply(this,arguments):-M),D,a)},P,T)};function k(v,C){return C=Math.max(i[0],Math.min(i[1],C)),C===v.k?v:new lt(C,v.x,v.y)}function m(v,C,M){var P=C[0]-M[0]*v.k,T=C[1]-M[1]*v.k;return P===v.x&&T===v.y?v:new lt(v.k,P,T)}function g(v){return[(+v[0][0]+ +v[1][0])/2,(+v[0][1]+ +v[1][1])/2]}function w(v,C,M,P){v.on("start.zoom",function(){E(this,arguments).event(P).start()}).on("interrupt.zoom end.zoom",function(){E(this,arguments).event(P).end()}).tween("zoom",function(){var T=this,D=arguments,F=E(T,D).event(P),B=t.apply(T,D),q=M==null?g(B):typeof M=="function"?M.apply(T,D):M,J=Math.max(B[1][0]-B[0][0],B[1][1]-B[0][1]),G=T.__zoom,ee=typeof C=="function"?C.apply(T,D):C,re=l(G.invert(q).concat(J/G.k),ee.invert(q).concat(J/ee.k));return function(U){if(U===1)U=ee;else{var H=re(U),Y=J/H[2];U=new lt(Y,q[0]-H[0]*Y,q[1]-H[1]*Y)}F.zoom(null,U)}})}function E(v,C,M){return!M&&v.__zooming||new _(v,C)}function _(v,C){this.that=v,this.args=C,this.active=0,this.sourceEvent=null,this.extent=t.apply(v,C),this.taps=0}_.prototype={event:function(v){return v&&(this.sourceEvent=v),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit("start")),this},zoom:function(v,C){return this.mouse&&v!=="mouse"&&(this.mouse[1]=C.invert(this.mouse[0])),this.touch0&&v!=="touch"&&(this.touch0[1]=C.invert(this.touch0[0])),this.touch1&&v!=="touch"&&(this.touch1[1]=C.invert(this.touch1[0])),this.that.__zoom=C,this.emit("zoom"),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit("end")),this},emit:function(v){var C=ve(this.that).datum();c.call(v,this.that,new Ry(v,{sourceEvent:this.sourceEvent,target:b,transform:this.that.__zoom,dispatch:c}),C)}};function S(v,...C){if(!e.apply(this,arguments))return;var M=E(this,C).event(v),P=this.__zoom,T=Math.max(i[0],Math.min(i[1],P.k*Math.pow(2,r.apply(this,arguments)))),D=ke(v);if(M.wheel)(M.mouse[0][0]!==D[0]||M.mouse[0][1]!==D[1])&&(M.mouse[1]=P.invert(M.mouse[0]=D)),clearTimeout(M.wheel);else{if(P.k===T)return;M.mouse=[D,P.invert(D)],In(this),M.start()}Pn(v),M.wheel=setTimeout(F,p),M.zoom("mouse",n(m(k(P,T),M.mouse[0],M.mouse[1]),M.extent,a));function F(){M.wheel=null,M.end()}}function I(v,...C){if(u||!e.apply(this,arguments))return;var M=v.currentTarget,P=E(this,C,!0).event(v),T=ve(v.view).on("mousemove.zoom",q,!0).on("mouseup.zoom",J,!0),D=ke(v,M),F=v.clientX,B=v.clientY;fo(v.view),Ho(v),P.mouse=[D,this.__zoom.invert(D)],In(this),P.start();function q(G){if(Pn(G),!P.moved){var ee=G.clientX-F,re=G.clientY-B;P.moved=ee*ee+re*re>y}P.event(G).zoom("mouse",n(m(P.that.__zoom,P.mouse[0]=ke(G,M),P.mouse[1]),P.extent,a))}function J(G){T.on("mousemove.zoom mouseup.zoom",null),ho(G.view,P.moved),Pn(G),P.event(G).end()}}function N(v,...C){if(e.apply(this,arguments)){var M=this.__zoom,P=ke(v.changedTouches?v.changedTouches[0]:v,this),T=M.invert(P),D=M.k*(v.shiftKey?.5:2),F=n(m(k(M,D),P,T),t.apply(this,C),a);Pn(v),s>0?ve(this).transition().duration(s).call(w,F,P,v):ve(this).call(b.transform,F,P,v)}}function z(v,...C){if(e.apply(this,arguments)){var M=v.touches,P=M.length,T=E(this,C,v.changedTouches.length===P).event(v),D,F,B,q;for(Ho(v),F=0;F<P;++F)B=M[F],q=ke(B,this),q=[q,this.__zoom.invert(q),B.identifier],T.touch0?!T.touch1&&T.touch0[2]!==q[2]&&(T.touch1=q,T.taps=0):(T.touch0=q,D=!0,T.taps=1+!!d);d&&(d=clearTimeout(d)),D&&(T.taps<2&&(f=q[0],d=setTimeout(function(){d=null},h)),In(this),T.start())}}function $(v,...C){if(this.__zooming){var M=E(this,C).event(v),P=v.changedTouches,T=P.length,D,F,B,q;for(Pn(v),D=0;D<T;++D)F=P[D],B=ke(F,this),M.touch0&&M.touch0[2]===F.identifier?M.touch0[0]=B:M.touch1&&M.touch1[2]===F.identifier&&(M.touch1[0]=B);if(F=M.that.__zoom,M.touch1){var J=M.touch0[0],G=M.touch0[1],ee=M.touch1[0],re=M.touch1[1],U=(U=ee[0]-J[0])*U+(U=ee[1]-J[1])*U,H=(H=re[0]-G[0])*H+(H=re[1]-G[1])*H;F=k(F,Math.sqrt(U/H)),B=[(J[0]+ee[0])/2,(J[1]+ee[1])/2],q=[(G[0]+re[0])/2,(G[1]+re[1])/2]}else if(M.touch0)B=M.touch0[0],q=M.touch0[1];else return;M.zoom("touch",n(m(F,B,q),M.extent,a))}}function V(v,...C){if(this.__zooming){var M=E(this,C).event(v),P=v.changedTouches,T=P.length,D,F;for(Ho(v),u&&clearTimeout(u),u=setTimeout(function(){u=null},h),D=0;D<T;++D)F=P[D],M.touch0&&M.touch0[2]===F.identifier?delete M.touch0:M.touch1&&M.touch1[2]===F.identifier&&delete M.touch1;if(M.touch1&&!M.touch0&&(M.touch0=M.touch1,delete M.touch1),M.touch0)M.touch0[1]=this.__zoom.invert(M.touch0[0]);else if(M.end(),M.taps===2&&(F=ke(F,this),Math.hypot(f[0]-F[0],f[1]-F[1])<x)){var B=ve(this).on("dblclick.zoom");B&&B.apply(this,arguments)}}}return b.wheelDelta=function(v){return arguments.length?(r=typeof v=="function"?v:mr(+v),b):r},b.filter=function(v){return arguments.length?(e=typeof v=="function"?v:mr(!!v),b):e},b.touchable=function(v){return arguments.length?(o=typeof v=="function"?v:mr(!!v),b):o},b.extent=function(v){return arguments.length?(t=typeof v=="function"?v:mr([[+v[0][0],+v[0][1]],[+v[1][0],+v[1][1]]]),b):t},b.scaleExtent=function(v){return arguments.length?(i[0]=+v[0],i[1]=+v[1],b):[i[0],i[1]]},b.translateExtent=function(v){return arguments.length?(a[0][0]=+v[0][0],a[1][0]=+v[1][0],a[0][1]=+v[0][1],a[1][1]=+v[1][1],b):[[a[0][0],a[0][1]],[a[1][0],a[1][1]]]},b.constrain=function(v){return arguments.length?(n=v,b):n},b.duration=function(v){return arguments.length?(s=+v,b):s},b.interpolate=function(v){return arguments.length?(l=v,b):l},b.on=function(){var v=c.on.apply(c,arguments);return v===c?b:v},b.clickDistance=function(v){return arguments.length?(y=(v=+v)*v,b):Math.sqrt(y)},b.tapDistance=function(v){return arguments.length?(x=+v,b):x},b}var Ie={error001:(e="react")=>`Seems like you have not used ${e==="svelte"?"SvelteFlowProvider":"ReactFlowProvider"} as an ancestor. Help: https://${e}flow.dev/error#001`,error002:()=>"It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>"The parent container needs a width and a height to render the graph.",error005:()=>"Only child nodes can use a parent extent.",error006:()=>"Can't create edge. An edge needs a source and a target.",error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,{id:t,sourceHandle:n,targetHandle:r})=>`Couldn't create edge for ${e} handle id: "${e==="source"?n:r}", edge id: ${t}.`,error010:()=>"Handle: No node id found. Make sure to only use a Handle inside a custom Node.",error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,error013:(e="react")=>`It seems that you haven't loaded the styles. Please import '@xyflow/${e}/dist/style.css' or base.css to make sure everything is working properly.`,error014:()=>"useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",error015:()=>"It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",error016:e=>`Edge with id "${e}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`},nn=[[Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY],[Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY]],Yo=["Enter"," ","Escape"],Go={"node.a11yDescription.default":"Press enter or space to select a node. Press delete to remove it and escape to cancel.","node.a11yDescription.keyboardDisabled":"Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.","node.a11yDescription.ariaLiveMessage":({direction:e,x:t,y:n})=>`Moved selected node ${e}. New position, x: ${t}, y: ${n}`,"edge.a11yDescription.default":"Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.","controls.ariaLabel":"Control Panel","controls.zoomIn.ariaLabel":"Zoom In","controls.zoomOut.ariaLabel":"Zoom Out","controls.fitView.ariaLabel":"Fit View","controls.interactive.ariaLabel":"Toggle Interactivity","minimap.ariaLabel":"Mini Map","handle.ariaLabel":"Handle"},yt;(function(e){e.Strict="strict",e.Loose="loose"})(yt||(yt={}));var ct;(function(e){e.Free="free",e.Vertical="vertical",e.Horizontal="horizontal"})(ct||(ct={}));var Tt;(function(e){e.Partial="partial",e.Full="full"})(Tt||(Tt={}));var Xo={inProgress:!1,isValid:null,from:null,fromHandle:null,fromPosition:null,fromNode:null,to:null,toHandle:null,toPosition:null,toNode:null,pointer:null},Ze;(function(e){e.Bezier="default",e.Straight="straight",e.Step="step",e.SmoothStep="smoothstep",e.SimpleBezier="simplebezier"})(Ze||(Ze={}));var en;(function(e){e.Arrow="arrow",e.ArrowClosed="arrowclosed"})(en||(en={}));var X;(function(e){e.Left="left",e.Top="top",e.Right="right",e.Bottom="bottom"})(X||(X={}));var zs={[X.Left]:X.Right,[X.Right]:X.Left,[X.Top]:X.Bottom,[X.Bottom]:X.Top},Zo=e=>!!e&&typeof e=="object"&&"id"in e&&"source"in e&&"target"in e,Gs=e=>!!e&&typeof e=="object"&&"id"in e&&"position"in e&&!("source"in e)&&!("target"in e),Ko=e=>!!e&&typeof e=="object"&&"id"in e&&"internals"in e&&!("source"in e)&&!("target"in e);var Rn=(e,t=[0,0])=>{let{width:n,height:r}=Re(e),o=e.origin??t,i=n*o[0],a=r*o[1];return{x:e.position.x-i,y:e.position.y-a}},Uo=(e,t={nodeOrigin:[0,0]})=>{if(e.length===0)return{x:0,y:0,width:0,height:0};let n=!1,r=e.reduce((o,i)=>{let a=typeof i=="string",s=!t.nodeLookup&&!a?i:void 0;return t.nodeLookup&&(s=a?t.nodeLookup.get(i):Ko(i)?i:t.nodeLookup.get(i.id)),s?(n=!0,kr(o,br(s,t.nodeOrigin))):o},{x:1/0,y:1/0,x2:-1/0,y2:-1/0});return n?_r(r):{x:0,y:0,width:0,height:0}},rn=(e,t={})=>{let n={x:1/0,y:1/0,x2:-1/0,y2:-1/0},r=!1;return e.forEach(o=>{(t.filter===void 0||t.filter(o))&&(n=kr(n,br(o)),r=!0)}),r?_r(n):{x:0,y:0,width:0,height:0}},vr=(e,t,[n,r,o]=[0,0,1],i=!1,a=!1)=>{let s=(t.x-n)/o,l=(t.y-r)/o,c=t.width/o,d=t.height/o,f=[];for(let u of e.values()){let{measured:h,selectable:p=!0,hidden:y=!1}=u;if(a&&!p||y)continue;let x=h.width??u.width??u.initialWidth??0,b=h.height??u.height??u.initialHeight??0,{x:k,y:m}=u.internals.positionAbsolute,g=Qs(s,l,c,d,k,m,x,b),w=x*b,E=i&&g>0;(!u.internals.handleBounds||E||g>=w||u.dragging)&&f.push(u)}return f},Xs=(e,t)=>{let n=new Set;return e.forEach(r=>{n.add(r.id)}),t.filter(r=>n.has(r.source)||n.has(r.target))};function Hy(e,t){let n=new Map,r=t?.nodes?new Set(t.nodes.map(o=>o.id)):null;return e.forEach(o=>{let i;if(t?.includeHiddenNodes){let{width:a,height:s}=Re(o);i=a>0&&s>0}else i=!!(o.measured.width&&o.measured.height&&!o.hidden);i&&(!r||r.has(o.id))&&n.set(o.id,o)}),n}async function Zs({nodes:e,width:t,height:n,panZoom:r,minZoom:o,maxZoom:i},a){if(e.size===0)return!0;let s=Hy(e,a),l=rn(s),c=Tn(l,t,n,a?.minZoom??o,a?.maxZoom??i,a?.padding??.1);return await r.setViewport(c,{duration:a?.duration,ease:a?.ease,interpolate:a?.interpolate}),!0}function Qo({nodeId:e,nextPosition:t,nodeLookup:n,nodeOrigin:r=[0,0],nodeExtent:o,onError:i}){let a=n.get(e),s=a.parentId?n.get(a.parentId):void 0,{x:l,y:c}=s?s.internals.positionAbsolute:{x:0,y:0},d=a.origin??r,f=a.extent||o;if(a.extent==="parent"&&!a.expandParent)if(!s)i?.("005",Ie.error005());else{let{width:h,height:p}=Re(s);h&&p&&(f=[[l,c],[l+h,c+p]])}else s&&$t(a.extent)&&(f=[[a.extent[0][0]+l,a.extent[0][1]+c],[a.extent[1][0]+l,a.extent[1][1]+c]]);let u=$t(f)?Dt(t,f,a.measured):t;return(a.measured.width===void 0||a.measured.height===void 0)&&i?.("015",Ie.error015()),{position:{x:u.x-l+(a.measured.width??0)*d[0],y:u.y-c+(a.measured.height??0)*d[1]},positionAbsolute:u}}async function Ks({nodesToRemove:e=[],edgesToRemove:t=[],nodes:n,edges:r,onBeforeDelete:o}){let i=new Set(e.map(u=>u.id)),a=[];for(let u of n){if(u.deletable===!1)continue;let h=i.has(u.id),p=!h&&u.parentId&&a.find(y=>y.id===u.parentId);(h||p)&&a.push(u)}let s=new Set(t.map(u=>u.id)),l=r.filter(u=>u.deletable!==!1),d=Xs(a,l);for(let u of l)s.has(u.id)&&!d.find(p=>p.id===u.id)&&d.push(u);if(!o)return{edges:d,nodes:a};let f=await o({nodes:a,edges:d});return typeof f=="boolean"?f?{edges:d,nodes:a}:{edges:[],nodes:[]}:f}var tn=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Dt=(e={x:0,y:0},t,n)=>({x:tn(e.x,t[0][0],t[1][0]-(n?.width??0)),y:tn(e.y,t[0][1],t[1][1]-(n?.height??0))});function Us(e,t,n){let{width:r,height:o}=Re(n),{x:i,y:a}=n.internals.positionAbsolute;return Dt(e,[[i,a],[i+r,a+o]],t)}var Ts=(e,t,n)=>e<t?tn(Math.abs(e-t),1,t)/t:e>n?-tn(Math.abs(e-n),1,t)/t:0,wr=(e,t,n=15,r=40)=>{let o=Ts(e.x,r,t.width-r)*n,i=Ts(e.y,r,t.height-r)*n;return[o,i]},kr=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),qo=({x:e,y:t,width:n,height:r})=>({x:e,y:t,x2:e+n,y2:t+r}),_r=({x:e,y:t,x2:n,y2:r})=>({x:e,y:t,width:n-e,height:r-t}),on=(e,t=[0,0])=>{let{x:n,y:r}=Ko(e)?e.internals.positionAbsolute:Rn(e,t);return{x:n,y:r,width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}},br=(e,t=[0,0])=>{let{x:n,y:r}=Ko(e)?e.internals.positionAbsolute:Rn(e,t);return{x:n,y:r,x2:n+(e.measured?.width??e.width??e.initialWidth??0),y2:r+(e.measured?.height??e.height??e.initialHeight??0)}},Jo=(e,t)=>_r(kr(qo(e),qo(t))),Qs=(e,t,n,r,o,i,a,s)=>{let l=Math.max(0,Math.min(e+n,o+a)-Math.max(e,o)),c=Math.max(0,Math.min(t+r,i+s)-Math.max(t,i));return Math.ceil(l*c)},zn=(e,t)=>Qs(e.x,e.y,e.width,e.height,t.x,t.y,t.width,t.height),ei=e=>Ae(e.width)&&Ae(e.height)&&Ae(e.x)&&Ae(e.y),Ae=e=>!isNaN(e)&&isFinite(e),ti=(e,t)=>(n,r)=>{},an=(e,t=[1,1])=>({x:t[0]*Math.round(e.x/t[0]),y:t[1]*Math.round(e.y/t[1])}),sn=({x:e,y:t},[n,r,o],i=!1,a=[1,1])=>{let s={x:(e-n)/o,y:(t-r)/o};return i?an(s,a):s},Lt=({x:e,y:t},[n,r,o])=>({x:e*o+n,y:t*o+r});function Jt(e,t){if(typeof e=="number")return Math.floor((t-t/(1+e))*.5);if(typeof e=="string"&&e.endsWith("px")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(n)}if(typeof e=="string"&&e.endsWith("%")){let n=parseFloat(e);if(!Number.isNaN(n))return Math.floor(t*n*.01)}return console.error(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`),0}function Vy(e,t,n){if(typeof e=="string"||typeof e=="number"){let r=Jt(e,n),o=Jt(e,t);return{top:r,right:o,bottom:r,left:o,x:o*2,y:r*2}}if(typeof e=="object"){let r=Jt(e.top??e.y??0,n),o=Jt(e.bottom??e.y??0,n),i=Jt(e.left??e.x??0,t),a=Jt(e.right??e.x??0,t);return{top:r,right:a,bottom:o,left:i,x:i+a,y:r+o}}return{top:0,right:0,bottom:0,left:0,x:0,y:0}}function By(e,t,n,r,o,i){let{x:a,y:s}=Lt(e,[t,n,r]),{x:l,y:c}=Lt({x:e.x+e.width,y:e.y+e.height},[t,n,r]),d=o-l,f=i-c;return{left:Math.floor(a),top:Math.floor(s),right:Math.floor(d),bottom:Math.floor(f)}}var Tn=(e,t,n,r,o,i)=>{let a=Vy(i,t,n),s=(t-a.x)/e.width,l=(n-a.y)/e.height,c=Math.min(s,l),d=tn(c,r,o),f=e.x+e.width/2,u=e.y+e.height/2,h=t/2-f*d,p=n/2-u*d,y=By(e,h,p,d,t,n),x={left:Math.min(y.left-a.left,0),top:Math.min(y.top-a.top,0),right:Math.min(y.right-a.right,0),bottom:Math.min(y.bottom-a.bottom,0)};return{x:h-x.left+x.right,y:p-x.top+x.bottom,zoom:d}},ln=()=>typeof navigator<"u"&&navigator?.userAgent?.indexOf("Mac")>=0;function $t(e){return e!=null&&e!=="parent"}function Re(e){return{width:e.measured?.width??e.width??e.initialWidth??0,height:e.measured?.height??e.height??e.initialHeight??0}}function ni(e){return(e.measured?.width??e.width??e.initialWidth)!==void 0&&(e.measured?.height??e.height??e.initialHeight)!==void 0}function ri(e,t={width:0,height:0},n,r,o){let i={...e},a=r.get(n);if(a){let s=a.origin||o;i.x+=a.internals.positionAbsolute.x-(t.width??0)*s[0],i.y+=a.internals.positionAbsolute.y-(t.height??0)*s[1]}return i}function oi(e,t){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}function Js(){let e,t;return{promise:new Promise((r,o)=>{e=r,t=o}),resolve:e,reject:t}}function el(e){return{...Go,...e||{}}}function ii(e){return e===null?null:e?"valid":"invalid"}function On(e,{snapGrid:t=[0,0],snapToGrid:n=!1,transform:r,containerBounds:o}){let{x:i,y:a}=Oe(e),s=sn({x:i-(o?.left??0),y:a-(o?.top??0)},r),{x:l,y:c}=n?an(s,t):s;return{xSnapped:l,ySnapped:c,...s}}var Er=e=>({width:e.offsetWidth,height:e.offsetHeight}),ai=e=>e?.getRootNode?.()||window?.document,Fy=["INPUT","SELECT","TEXTAREA"];function si(e){let t=e.composedPath?.()?.[0]||e.target;return t?.nodeType!==1?!1:Fy.includes(t.nodeName)||t.hasAttribute("contenteditable")||!!t.closest(".nokey")}var li=e=>"clientX"in e,Oe=(e,t)=>{let n=li(e),r=n?e.clientX:e.touches?.[0].clientX,o=n?e.clientY:e.touches?.[0].clientY;return{x:r-(t?.left??0),y:o-(t?.top??0)}},Ds=(e,t,n,r,o)=>{let i=t.querySelectorAll(`.${e}`);return!i||!i.length?null:Array.from(i).map(a=>{let s=a.getBoundingClientRect();return{id:a.getAttribute("data-handleid"),type:e,nodeId:o,position:a.getAttribute("data-handlepos"),x:(s.left-n.left)/r,y:(s.top-n.top)/r,...Er(a)}})};function Nr({sourceX:e,sourceY:t,targetX:n,targetY:r,sourceControlX:o,sourceControlY:i,targetControlX:a,targetControlY:s}){let l=e*.125+o*.375+a*.375+n*.125,c=t*.125+i*.375+s*.375+r*.125,d=Math.abs(l-e),f=Math.abs(c-t);return[l,c,d,f]}function yr(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Ls({pos:e,x1:t,y1:n,x2:r,y2:o,c:i}){switch(e){case X.Left:return[t-yr(t-r,i),n];case X.Right:return[t+yr(r-t,i),n];case X.Top:return[t,n-yr(n-o,i)];case X.Bottom:return[t,n+yr(o-n,i)]}}function Sr({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,curvature:a=.25}){let[s,l]=Ls({pos:n,x1:e,y1:t,x2:r,y2:o,c:a}),[c,d]=Ls({pos:i,x1:r,y1:o,x2:e,y2:t,c:a}),[f,u,h,p]=Nr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:s,sourceControlY:l,targetControlX:c,targetControlY:d});return[`M${e},${t} C${s},${l} ${c},${d} ${r},${o}`,f,u,h,p]}function ci({sourceX:e,sourceY:t,targetX:n,targetY:r}){let o=Math.abs(n-e)/2,i=n<e?n+o:n-o,a=Math.abs(r-t)/2,s=r<t?r+a:r-a;return[i,s,o,a]}function tl({sourceNode:e,targetNode:t,selected:n=!1,zIndex:r=0,elevateOnSelect:o=!1,zIndexMode:i="basic"}){if(i==="manual")return r;let a=o&&n?r+1e3:r,s=Math.max(e.parentId||o&&e.selected?e.internals.z:0,t.parentId||o&&t.selected?t.internals.z:0);return a+s}function nl({sourceNode:e,targetNode:t,width:n,height:r,transform:o}){let i=kr(br(e),br(t));i.x===i.x2&&(i.x2+=1),i.y===i.y2&&(i.y2+=1);let a={x:-o[0]/o[2],y:-o[1]/o[2],width:n/o[2],height:r/o[2]};return zn(a,_r(i))>0}var jy=({source:e,sourceHandle:t,target:n,targetHandle:r})=>`xy-edge__${e}${t||""}-${n}${r||""}`,Wy=(e,t)=>t.some(n=>n.source===e.source&&n.target===e.target&&(n.sourceHandle===e.sourceHandle||!n.sourceHandle&&!e.sourceHandle)&&(n.targetHandle===e.targetHandle||!n.targetHandle&&!e.targetHandle)),rl=(e,t,n={})=>{if(!e.source||!e.target)return n.onError?.("006",Ie.error006()),t;let r=n.getEdgeId||jy,o;return Zo(e)?o={...e}:o={...e,id:r(e)},Wy(o,t)?t:(o.sourceHandle===null&&delete o.sourceHandle,o.targetHandle===null&&delete o.targetHandle,t.concat(o))};function Cr({sourceX:e,sourceY:t,targetX:n,targetY:r}){let[o,i,a,s]=ci({sourceX:e,sourceY:t,targetX:n,targetY:r});return[`M ${e},${t}L ${n},${r}`,o,i,a,s]}var $s={[X.Left]:{x:-1,y:0},[X.Right]:{x:1,y:0},[X.Top]:{x:0,y:-1},[X.Bottom]:{x:0,y:1}},qy=({source:e,sourcePosition:t=X.Bottom,target:n})=>t===X.Left||t===X.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Hs=(e,t)=>Math.sqrt(Math.pow(t.x-e.x,2)+Math.pow(t.y-e.y,2)),Yy=(e,t,n)=>e.x===t.x&&t.x===n.x&&(t.y-e.y)*(n.y-t.y)>=0||e.y===t.y&&t.y===n.y&&(t.x-e.x)*(n.x-t.x)>=0;function Gy({source:e,sourcePosition:t=X.Bottom,target:n,targetPosition:r=X.Top,center:o,offset:i,stepPosition:a}){let s=$s[t],l=$s[r],c={x:e.x+s.x*i,y:e.y+s.y*i},d={x:n.x+l.x*i,y:n.y+l.y*i},f=qy({source:c,sourcePosition:t,target:d}),u=f.x!==0?"x":"y",h=f[u],p=[],y,x,b={x:0,y:0},k={x:0,y:0},[,,m,g]=ci({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(s[u]*l[u]===-1){u==="x"?(y=o.x??c.x+(d.x-c.x)*a,x=o.y??(c.y+d.y)/2):(y=o.x??(c.x+d.x)/2,x=o.y??c.y+(d.y-c.y)*a);let S=[{x:y,y:c.y},{x:y,y:d.y}],I=[{x:c.x,y:x},{x:d.x,y:x}];s[u]===h?p=u==="x"?S:I:p=u==="x"?I:S}else{let S=[{x:c.x,y:d.y}],I=[{x:d.x,y:c.y}];if(u==="x"?p=s.x===h?I:S:p=s.y===h?S:I,t===r){let v=Math.abs(e[u]-n[u]);if(v<=i){let C=Math.min(i-1,i-v);s[u]===h?b[u]=(c[u]>e[u]?-1:1)*C:k[u]=(d[u]>n[u]?-1:1)*C}}if(t!==r){let v=u==="x"?"y":"x",C=s[u]===l[v],M=c[v]>d[v],P=c[v]<d[v];(s[u]===1&&(!C&&M||C&&P)||s[u]!==1&&(!C&&P||C&&M))&&(p=u==="x"?S:I)}let N={x:c.x+b.x,y:c.y+b.y},z={x:d.x+k.x,y:d.y+k.y},$=Math.max(Math.abs(N.x-p[0].x),Math.abs(z.x-p[0].x)),V=Math.max(Math.abs(N.y-p[0].y),Math.abs(z.y-p[0].y));$>=V?(y=(N.x+z.x)/2,x=p[0].y):(y=p[0].x,x=(N.y+z.y)/2)}let w={x:c.x+b.x,y:c.y+b.y},E={x:d.x+k.x,y:d.y+k.y},_=[];for(let S of[e,w,...p,E,n]){let[I,N]=_.slice(-2);N&&Yy(I,N,S)&&_.pop(),_.push(S)}return[_,y,x,m,g]}function Xy(e,t,n,r){let o=Math.min(Hs(e,t)/2,Hs(t,n)/2,r),{x:i,y:a}=t;if(e.x===i&&i===n.x||e.y===a&&a===n.y)return`L${i} ${a}`;if(e.y===a){let c=e.x<n.x?-1:1,d=e.y<n.y?1:-1;return`L ${i+o*c},${a}Q ${i},${a} ${i},${a+o*d}`}let s=e.x<n.x?1:-1,l=e.y<n.y?-1:1;return`L ${i},${a+o*l}Q ${i},${a} ${i+o*s},${a}`}function Dn({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top,borderRadius:a=5,centerX:s,centerY:l,offset:c=20,stepPosition:d=.5}){let[f,u,h,p,y]=Gy({source:{x:e,y:t},sourcePosition:n,target:{x:r,y:o},targetPosition:i,center:{x:s,y:l},offset:c,stepPosition:d}),x=`M${f[0].x} ${f[0].y}`;for(let b=1;b<f.length-1;b++)x+=Xy(f[b-1],f[b],f[b+1],a);return x+=`L${f[f.length-1].x} ${f[f.length-1].y}`,[x,u,h,p,y]}function Vs(e){return e&&!!(e.internals.handleBounds||e.handles?.length)&&!!(e.measured.width||e.width||e.initialWidth)}function ol(e){let{sourceNode:t,targetNode:n}=e;if(!Vs(t)||!Vs(n))return null;let r=t.internals.handleBounds||Bs(t.handles),o=n.internals.handleBounds||Bs(n.handles),i=Fs(r?.source??[],e.sourceHandle),a=Fs(e.connectionMode===yt.Strict?o?.target??[]:(o?.target??[]).concat(o?.source??[]),e.targetHandle);if(!i||!a)return e.onError?.("008",Ie.error008(i?"target":"source",{id:e.id,sourceHandle:e.sourceHandle,targetHandle:e.targetHandle})),null;let s=i?.position||X.Bottom,l=a?.position||X.Top,c=xt(t,i,s),d=xt(n,a,l);return{sourceX:c.x,sourceY:c.y,targetX:d.x,targetY:d.y,sourcePosition:s,targetPosition:l}}function Bs(e){if(!e)return null;let t=[],n=[];for(let r of e)r.width=r.width??1,r.height=r.height??1,r.type==="source"?t.push(r):r.type==="target"&&n.push(r);return{source:t,target:n}}function xt(e,t,n=X.Left,r=!1){let o=(t?.x??0)+e.internals.positionAbsolute.x,i=(t?.y??0)+e.internals.positionAbsolute.y,{width:a,height:s}=t??Re(e);if(r)return{x:o+a/2,y:i+s/2};switch(t?.position??n){case X.Top:return{x:o+a/2,y:i};case X.Right:return{x:o+a,y:i+s/2};case X.Bottom:return{x:o+a/2,y:i+s};case X.Left:return{x:o,y:i+s/2}}}function Fs(e,t){return e&&(t?e.find(n=>n.id===t):e[0])||null}function Mr(e,t){return e?typeof e=="string"?e:`${t?`${t}__`:""}${Object.keys(e).sort().map(r=>`${r}=${e[r]}`).join("&")}`:""}function il(e,{id:t,defaultColor:n,defaultMarkerStart:r,defaultMarkerEnd:o}){let i=new Set;return e.reduce((a,s)=>([s.markerStart||r,s.markerEnd||o].forEach(l=>{if(l&&typeof l=="object"){let c=Mr(l,t);i.has(c)||(a.push({id:c,color:l.color||n,...l}),i.add(c))}}),a),[]).sort((a,s)=>a.id.localeCompare(s.id))}var al=1e3,Zy=10,di={nodeOrigin:[0,0],nodeExtent:nn,elevateNodesOnSelect:!0,zIndexMode:"basic",defaults:{}},Ky={...di,checkEquality:!0};function ui(e,t){let n={...e};for(let r in t)t[r]!==void 0&&(n[r]=t[r]);return n}function sl(e,t,n){let r=ui(di,n);for(let o of e.values())if(o.parentId)hi(o,e,t,r);else{let i=Rn(o,r.nodeOrigin),a=$t(o.extent)?o.extent:r.nodeExtent,s=Dt(i,a,Re(o));o.internals.positionAbsolute=s}}function Uy(e,t){if(!e.handles)return e.measured?t?.internals.handleBounds:void 0;let n=[],r=[];for(let o of e.handles){let i={id:o.id,width:o.width??1,height:o.height??1,nodeId:e.id,x:o.x,y:o.y,position:o.position,type:o.type};o.type==="source"?n.push(i):o.type==="target"&&r.push(i)}return{source:n,target:r}}function fi(e){return e==="manual"}function Ir(e,t,n,r={}){let o=ui(Ky,r),i={i:0},a=new Map(t),s=o?.elevateNodesOnSelect&&!fi(o.zIndexMode)?al:0,l=e.length>0,c=!1;t.clear(),n.clear();for(let d of e){let f=a.get(d.id);if(o.checkEquality&&d===f?.internals.userNode)t.set(d.id,f);else{let u=Rn(d,o.nodeOrigin),h=$t(d.extent)?d.extent:o.nodeExtent,p=Dt(u,h,Re(d));f={...o.defaults,...d,measured:{width:d.measured?.width,height:d.measured?.height},internals:{positionAbsolute:p,handleBounds:Uy(d,f),z:ll(d,s,o.zIndexMode),userNode:d}},t.set(d.id,f)}(f.measured===void 0||f.measured.width===void 0||f.measured.height===void 0)&&!f.hidden&&(l=!1),d.parentId&&hi(f,t,n,r,i),c||=d.selected??!1}return{nodesInitialized:l,hasSelectedNodes:c}}function Qy(e,t){if(!e.parentId)return;let n=t.get(e.parentId);n?n.set(e.id,e):t.set(e.parentId,new Map([[e.id,e]]))}function hi(e,t,n,r,o){let{elevateNodesOnSelect:i,nodeOrigin:a,nodeExtent:s,zIndexMode:l}=ui(di,r),c=e.parentId,d=t.get(c);if(!d){console.warn(`Parent node ${c} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);return}Qy(e,n),o&&!d.parentId&&d.internals.rootParentIndex===void 0&&l==="auto"&&(d.internals.rootParentIndex=++o.i,d.internals.z=d.internals.z+o.i*Zy),o&&d.internals.rootParentIndex!==void 0&&(o.i=d.internals.rootParentIndex);let f=i&&!fi(l)?al:0,{x:u,y:h,z:p}=Jy(e,d,a,s,f,l),{positionAbsolute:y}=e.internals,x=u!==y.x||h!==y.y;(x||p!==e.internals.z)&&t.set(e.id,{...e,internals:{...e.internals,positionAbsolute:x?{x:u,y:h}:y,z:p}})}function ll(e,t,n){let r=Ae(e.zIndex)?e.zIndex:0;return fi(n)?r:r+(e.selected?t:0)}function Jy(e,t,n,r,o,i){let{x:a,y:s}=t.internals.positionAbsolute,l=Re(e),c=Rn(e,n),d=$t(e.extent)?Dt(c,e.extent,l):c,f=Dt({x:a+d.x,y:s+d.y},r,l);e.extent==="parent"&&(f=Us(f,l,t));let u=ll(e,o,i),h=t.internals.z??0;return{x:f.x,y:f.y,z:h>=u?h+1:u}}function Pr(e,t,n,r=[0,0]){let o=[],i=new Map;for(let a of e){let s=t.get(a.parentId);if(!s)continue;let l=i.get(a.parentId)?.expandedRect??on(s),c=Jo(l,a.rect);i.set(a.parentId,{expandedRect:c,parent:s})}return i.size>0&&i.forEach(({expandedRect:a,parent:s},l)=>{let c=s.internals.positionAbsolute,d=Re(s),f=s.origin??r,u=a.x<c.x?Math.round(Math.abs(c.x-a.x)):0,h=a.y<c.y?Math.round(Math.abs(c.y-a.y)):0,p=Math.max(d.width,Math.round(a.width)),y=Math.max(d.height,Math.round(a.height)),x=(p-d.width)*f[0],b=(y-d.height)*f[1];(u>0||h>0||x||b)&&(o.push({id:l,type:"position",position:{x:s.position.x-u+x,y:s.position.y-h+b}}),n.get(l)?.forEach(k=>{e.some(m=>m.id===k.id)||o.push({id:k.id,type:"position",position:{x:k.position.x+u,y:k.position.y+h}})})),(d.width<a.width||d.height<a.height||u||h)&&o.push({id:l,type:"dimensions",setAttributes:!0,dimensions:{width:p+(u?f[0]*u-x:0),height:y+(h?f[1]*h-b:0)}})}),o}function cl(e,t,n,r,o,i,a){let s=r?.querySelector(".xyflow__viewport"),l=!1;if(!s)return{changes:[],updatedInternals:l};let c=[],d=window.getComputedStyle(s),{m22:f}=new window.DOMMatrixReadOnly(d.transform),u=[];for(let h of e.values()){let p=t.get(h.id);if(!p)continue;if(p.hidden){t.set(p.id,{...p,internals:{...p.internals,handleBounds:void 0}}),l=!0;continue}let y=Er(h.nodeElement),x=p.measured.width!==y.width||p.measured.height!==y.height;if(!!(y.width&&y.height&&(x||!p.internals.handleBounds||h.force))){let k=h.nodeElement.getBoundingClientRect(),m=$t(p.extent)?p.extent:i,{positionAbsolute:g}=p.internals;if(p.parentId&&p.extent==="parent"){let E=t.get(p.parentId);E&&(g=Us(g,y,E))}else m&&(g=Dt(g,m,y));let w={...p,measured:y,internals:{...p.internals,positionAbsolute:g,handleBounds:{source:Ds("source",h.nodeElement,k,f,p.id),target:Ds("target",h.nodeElement,k,f,p.id)}}};t.set(p.id,w),p.parentId&&hi(w,t,n,{nodeOrigin:o,zIndexMode:a}),l=!0,x&&(c.push({id:p.id,type:"dimensions",dimensions:y}),p.expandParent&&p.parentId&&u.push({id:p.id,parentId:p.parentId,rect:on(w,o)}))}}if(u.length>0){let h=Pr(u,t,n,o);c.push(...h)}return{changes:c,updatedInternals:l}}async function dl({delta:e,panZoom:t,transform:n,translateExtent:r,width:o,height:i}){if(!t||!e.x&&!e.y)return!1;let a=await t.setViewportConstrained({x:n[0]+e.x,y:n[1]+e.y,zoom:n[2]},[[0,0],[o,i]],r);return!!a&&(a.x!==n[0]||a.y!==n[1]||a.k!==n[2])}function js(e,t,n,r,o,i){let a=o,s=r.get(a)||new Map;r.set(a,s.set(n,t)),a=`${o}-${e}`;let l=r.get(a)||new Map;if(r.set(a,l.set(n,t)),i){a=`${o}-${e}-${i}`;let c=r.get(a)||new Map;r.set(a,c.set(n,t))}}function pi(e,t,n){e.clear(),t.clear();for(let r of n){let{source:o,target:i,sourceHandle:a=null,targetHandle:s=null}=r,l={edgeId:r.id,source:o,target:i,sourceHandle:a,targetHandle:s},c=`${o}-${a}--${i}-${s}`,d=`${i}-${s}--${o}-${a}`;js("source",l,d,e,o,a),js("target",l,c,e,i,s),t.set(r.id,r)}}function ul(e,t){if(!e.parentId)return!1;let n=t.get(e.parentId);return n?n.selected?!0:ul(n,t):!1}function Ws(e,t,n){let r=e;do{if(r?.matches?.(t))return!0;if(r===n)return!1;r=r?.parentElement}while(r);return!1}function e0(e,t,n,r,o){let i=new Map;for(let[a,s]of e)if((o?s.id===r:s.selected||s.id===r)&&(o||!s.parentId||!ul(s,e))&&(s.draggable||t&&typeof s.draggable>"u")){let c=e.get(a);c&&i.set(a,{id:a,position:c.position||{x:0,y:0},distance:{x:n.x-c.internals.positionAbsolute.x,y:n.y-c.internals.positionAbsolute.y},extent:c.extent,parentId:c.parentId,origin:c.origin,expandParent:c.expandParent,internals:{positionAbsolute:c.internals.positionAbsolute||{x:0,y:0}},measured:{width:c.measured.width??0,height:c.measured.height??0}})}return i}function Fo({nodeId:e,dragItems:t,nodeLookup:n,dragging:r=!0}){let o=[];for(let[a,s]of t){let l=n.get(a)?.internals.userNode;l&&o.push({...l,position:s.position,dragging:r})}if(!e)return[o[0],o];let i=n.get(e)?.internals.userNode;return[i?{...i,position:t.get(e)?.position||i.position,dragging:r}:o[0],o]}function t0({dragItems:e,snapGrid:t,x:n,y:r}){let o=e.values().next().value;if(!o)return null;let i={x:n-o.distance.x,y:r-o.distance.y},a=an(i,t);return{x:a.x-i.x,y:a.y-i.y}}function fl({onNodeMouseDown:e,getStoreItems:t,onDragStart:n,onDrag:r,onDragStop:o}){let i={x:null,y:null},a=0,s=new Map,l=!1,c={x:0,y:0},d=null,f=!1,u=null,h=!1,p=!1,y=null;function x({noDragClassName:k,handleSelector:m,domNode:g,isSelectable:w,nodeId:E,nodeClickDistance:_=0}){u=ve(g);function S({x:$,y:V}){let{nodeLookup:v,nodeExtent:C,snapGrid:M,snapToGrid:P,nodeOrigin:T,onNodeDrag:D,onSelectionDrag:F,onError:B,updateNodePositions:q}=t();i={x:$,y:V};let J=!1,G=s.size>1,ee=G&&C?qo(rn(s)):null,re=G&&P?t0({dragItems:s,snapGrid:M,x:$,y:V}):null;for(let[U,H]of s){if(!v.has(U))continue;let Y={x:$-H.distance.x,y:V-H.distance.y};P&&(Y=re?{x:Math.round(Y.x+re.x),y:Math.round(Y.y+re.y)}:an(Y,M));let ne=null;if(G&&C&&!H.extent&&ee){let{positionAbsolute:K}=H.internals,oe=K.x-ee.x+C[0][0],ie=K.x+H.measured.width-ee.x2+C[1][0],ce=K.y-ee.y+C[0][1],be=K.y+H.measured.height-ee.y2+C[1][1];ne=[[oe,ce],[ie,be]]}let{position:te,positionAbsolute:Z}=Qo({nodeId:U,nextPosition:Y,nodeLookup:v,nodeExtent:ne||C,nodeOrigin:T,onError:B});J=J||H.position.x!==te.x||H.position.y!==te.y,H.position=te,H.internals.positionAbsolute=Z}if(p=p||J,!!J&&(q(s,!0),y&&(r||D||!E&&F))){let[U,H]=Fo({nodeId:E,dragItems:s,nodeLookup:v});r?.(y,s,U,H),D?.(y,U,H),E||F?.(y,H)}}async function I(){if(!d)return;let{transform:$,panBy:V,autoPanSpeed:v,autoPanOnNodeDrag:C}=t();if(!C){l=!1,cancelAnimationFrame(a);return}let[M,P]=wr(c,d,v);(M!==0||P!==0)&&(i.x=(i.x??0)-M/$[2],i.y=(i.y??0)-P/$[2],await V({x:M,y:P})&&S(i)),a=requestAnimationFrame(I)}function N($){let{nodeLookup:V,multiSelectionActive:v,nodesDraggable:C,transform:M,snapGrid:P,snapToGrid:T,selectNodesOnDrag:D,onNodeDragStart:F,onSelectionDragStart:B,unselectNodesAndEdges:q}=t();f=!0;let J=!!E&&!v&&!V.get(E)?.selected;(!D||!w)&&!v&&E&&(V.get(E)?.selected||q()),w&&D&&E&&e?.(E);let G=On($.sourceEvent,{transform:M,snapGrid:P,snapToGrid:T,containerBounds:d});if(i=G,s=e0(V,C,G,E,J),s.size>0&&(n||F||!E&&B)){let[ee,re]=Fo({nodeId:E,dragItems:s,nodeLookup:V});n?.($.sourceEvent,s,ee,re),F?.($.sourceEvent,ee,re),E||B?.($.sourceEvent,re)}}let z=po().clickDistance(_).on("start",$=>{let{domNode:V,nodeDragThreshold:v,transform:C,snapGrid:M,snapToGrid:P}=t();d=V?.getBoundingClientRect()||null,h=!1,p=!1,y=$.sourceEvent,v===0&&N($),i=On($.sourceEvent,{transform:C,snapGrid:M,snapToGrid:P,containerBounds:d}),c=Oe($.sourceEvent,d)}).on("drag",$=>{let{autoPanOnNodeDrag:V,transform:v,snapGrid:C,snapToGrid:M,nodeDragThreshold:P,nodeLookup:T}=t(),D=On($.sourceEvent,{transform:v,snapGrid:C,snapToGrid:M,containerBounds:d});if(y=$.sourceEvent,($.sourceEvent.type==="touchmove"&&$.sourceEvent.touches.length>1||E&&!T.has(E))&&(h=!0),!h){if(!l&&V&&f&&(l=!0,I()),!f){let F=Oe($.sourceEvent,d),B=F.x-c.x,q=F.y-c.y;Math.sqrt(B*B+q*q)>P&&N($)}(i.x!==D.xSnapped||i.y!==D.ySnapped)&&s&&f&&(c=Oe($.sourceEvent,d),S(D))}}).on("end",$=>{if(!f||h){h&&s.size>0&&t().updateNodePositions(s,!1);return}if(l=!1,f=!1,cancelAnimationFrame(a),s.size>0){let{nodeLookup:V,updateNodePositions:v,onNodeDragStop:C,onSelectionDragStop:M}=t();if(p&&(v(s,!1),p=!1),o||C||!E&&M){let[P,T]=Fo({nodeId:E,dragItems:s,nodeLookup:V,dragging:!1});o?.($.sourceEvent,s,P,T),C?.($.sourceEvent,P,T),E||M?.($.sourceEvent,T)}}}).filter($=>{let V=$.target;return!$.button&&(!k||!Ws(V,`.${k}`,g))&&(!m||Ws(V,m,g))});u.call(z)}function b(){u?.on(".drag",null)}return{update:x,destroy:b}}function n0(e,t,n){let r=[],o={x:e.x-n,y:e.y-n,width:n*2,height:n*2};for(let i of t.values())zn(o,on(i))>0&&r.push(i);return r}var r0=250;function o0(e,t,n,r){let o=[],i=1/0,a=n0(e,n,t+r0);for(let s of a){let l=[...s.internals.handleBounds?.source??[],...s.internals.handleBounds?.target??[]];for(let c of l){if(r.nodeId===c.nodeId&&r.type===c.type&&r.id===c.id)continue;let{x:d,y:f}=xt(s,c,c.position,!0),u=Math.sqrt(Math.pow(d-e.x,2)+Math.pow(f-e.y,2));u>t||(u<i?(o=[{...c,x:d,y:f}],i=u):u===i&&o.push({...c,x:d,y:f}))}}if(!o.length)return null;if(o.length>1){let s=r.type==="source"?"target":"source";return o.find(l=>l.type===s)??o[0]}return o[0]}function hl(e,t,n,r,o,i=!1){let a=r.get(e);if(!a)return null;let s=o==="strict"?a.internals.handleBounds?.[t]:[...a.internals.handleBounds?.source??[],...a.internals.handleBounds?.target??[]],l=(n?s?.find(c=>c.id===n):s?.[0])??null;return l&&i?{...l,...xt(a,l,l.position,!0)}:l}function pl(e,t){return e||(t?.classList.contains("target")?"target":t?.classList.contains("source")?"source":null)}function i0(e,t){let n=null;return t?n=!0:e&&!t&&(n=!1),n}var gl=()=>!0;function a0(e,{connectionMode:t,connectionRadius:n,handleId:r,nodeId:o,edgeUpdaterType:i,isTarget:a,domNode:s,nodeLookup:l,lib:c,autoPanOnConnect:d,flowId:f,panBy:u,cancelConnection:h,onConnectStart:p,onConnect:y,onConnectEnd:x,isValidConnection:b=gl,onReconnectEnd:k,updateConnection:m,getTransform:g,getFromHandle:w,autoPanSpeed:E,dragThreshold:_=1,handleDomNode:S}){let I=ai(e.target),N=0,z,{x:$,y:V}=Oe(e),v=pl(i,S),C=s?.getBoundingClientRect(),M=!1;if(!C||!v)return;let P=hl(o,v,r,l,t);if(!P)return;let T=Oe(e,C),D=!1,F=null,B=!1,q=null;function J(){if(!d||!C)return;let[te,Z]=wr(T,C,E);u({x:te,y:Z}),N=requestAnimationFrame(J)}let G={...P,nodeId:o,type:v,position:P.position},ee=l.get(o),U={inProgress:!0,isValid:null,from:xt(ee,G,X.Left,!0),fromHandle:G,fromPosition:G.position,fromNode:ee,to:T,toHandle:null,toPosition:zs[G.position],toNode:null,pointer:T};function H(){M=!0,m(U),p?.(e,{nodeId:o,handleId:r,handleType:v})}_===0&&H();function Y(te){if(!M){let{x:be,y:Qe}=Oe(te),je=be-$,We=Qe-V;if(!(je*je+We*We>_*_))return;H()}if(!w()||!G){ne(te);return}let Z=g();T=Oe(te,C),z=o0(sn(T,Z,!1,[1,1]),n,l,G),D||(J(),D=!0);let K=ml(te,{handle:z,connectionMode:t,fromNodeId:o,fromHandleId:r,fromType:a?"target":"source",isValidConnection:b,doc:I,lib:c,flowId:f,nodeLookup:l});q=K.handleDomNode,F=K.connection,B=i0(!!z,K.isValid);let oe=l.get(o),ie=oe?xt(oe,G,X.Left,!0):U.from,ce={...U,from:ie,isValid:B,to:K.toHandle&&B?Lt({x:K.toHandle.x,y:K.toHandle.y},Z):T,toHandle:K.toHandle,toPosition:B&&K.toHandle?K.toHandle.position:zs[G.position],toNode:K.toHandle?l.get(K.toHandle.nodeId):null,pointer:T};m(ce),U=ce}function ne(te){if(!("touches"in te&&te.touches.length>0)){if(M){(z||q)&&F&&B&&y?.(F);let{inProgress:Z,...K}=U,oe={...K,toPosition:U.toHandle?U.toPosition:null};x?.(te,oe),i&&k?.(te,oe)}h(),cancelAnimationFrame(N),D=!1,B=!1,F=null,q=null,I.removeEventListener("mousemove",Y),I.removeEventListener("mouseup",ne),I.removeEventListener("touchmove",Y),I.removeEventListener("touchend",ne)}}I.addEventListener("mousemove",Y),I.addEventListener("mouseup",ne),I.addEventListener("touchmove",Y),I.addEventListener("touchend",ne)}function ml(e,{handle:t,connectionMode:n,fromNodeId:r,fromHandleId:o,fromType:i,doc:a,lib:s,flowId:l,isValidConnection:c=gl,nodeLookup:d}){let f=i==="target",u=t?a.querySelector(`.${s}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`):null,{x:h,y:p}=Oe(e),y=a.elementFromPoint(h,p),x=y?.classList.contains(`${s}-flow__handle`)?y:u,b={handleDomNode:x,isValid:!1,connection:null,toHandle:null};if(x){let k=pl(void 0,x),m=x.getAttribute("data-nodeid"),g=x.getAttribute("data-handleid"),w=x.classList.contains("connectable"),E=x.classList.contains("connectableend");if(!m||!k)return b;let _={source:f?m:r,sourceHandle:f?g:o,target:f?r:m,targetHandle:f?o:g};b.connection=_;let I=w&&E&&(n===yt.Strict?f&&k==="source"||!f&&k==="target":m!==r||g!==o);b.isValid=I&&c(_),b.toHandle=hl(m,k,g,d,n,!0)}return b}var Ar={onPointerDown:a0,isValid:ml};function yl({domNode:e,panZoom:t,getTransform:n,getViewScale:r}){let o=ve(e);function i({translateExtent:s,width:l,height:c,zoomStep:d=1,pannable:f=!0,zoomable:u=!0,inversePan:h=!1}){let p=m=>{if(m.sourceEvent.type!=="wheel"||!t)return;let g=n(),w=m.sourceEvent.ctrlKey&&ln()?10:1,E=-m.sourceEvent.deltaY*(m.sourceEvent.deltaMode===1?.05:m.sourceEvent.deltaMode?1:.002)*d,_=g[2]*Math.pow(2,E*w);t.scaleTo(_)},y=[0,0],x=m=>{(m.sourceEvent.type==="mousedown"||m.sourceEvent.type==="touchstart")&&(y=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY])},b=m=>{let g=n();if(m.sourceEvent.type!=="mousemove"&&m.sourceEvent.type!=="touchmove"||!t)return;let w=[m.sourceEvent.clientX??m.sourceEvent.touches[0].clientX,m.sourceEvent.clientY??m.sourceEvent.touches[0].clientY],E=[w[0]-y[0],w[1]-y[1]];y=w;let _=r()*Math.max(g[2],Math.log(g[2]))*(h?-1:1),S={x:g[0]-E[0]*_,y:g[1]-E[1]*_},I=[[0,0],[l,c]];t.setViewportConstrained({x:S.x,y:S.y,zoom:g[2]},I,s)},k=Bo().on("start",x).on("zoom",f?b:null).on("zoom.wheel",u?p:null);o.call(k,{})}function a(){o.on("zoom",null)}return{update:i,destroy:a,pointer:ke}}var Or=e=>({x:e.x,y:e.y,zoom:e.k}),jo=({x:e,y:t,zoom:n})=>An.translate(e,t).scale(n),mt=(e,t)=>e.target.closest(`.${t}`),xl=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),s0=e=>((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2,Wo=(e,t=0,n=s0,r=()=>{})=>{let o=typeof t=="number"&&t>0;return o||r(),o?e.transition().duration(t).ease(n).on("end",r):e},bl=e=>{let t=e.ctrlKey&&ln()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t};function l0({zoomPanValues:e,noWheelClassName:t,d3Selection:n,d3Zoom:r,panOnScrollMode:o,panOnScrollSpeed:i,zoomOnPinch:a,onPanZoomStart:s,onPanZoom:l,onPanZoomEnd:c}){return d=>{if(mt(d,t))return d.ctrlKey&&d.preventDefault(),!1;d.preventDefault(),d.stopImmediatePropagation();let f=n.property("__zoom").k||1;if(d.ctrlKey&&a){let x=ke(d),b=bl(d),k=f*Math.pow(2,b);r.scaleTo(n,k,x,d);return}let u=d.deltaMode===1?20:1,h=o===ct.Vertical?0:d.deltaX*u,p=o===ct.Horizontal?0:d.deltaY*u;!ln()&&d.shiftKey&&o!==ct.Vertical&&(h=d.deltaY*u,p=0),r.translateBy(n,-(h/f)*i,-(p/f)*i,{internal:!0});let y=Or(n.property("__zoom"));clearTimeout(e.panScrollTimeout),e.isPanScrolling?l?.(d,y):(e.isPanScrolling=!0,s?.(d,y)),e.panScrollTimeout=setTimeout(()=>{c?.(d,y),e.isPanScrolling=!1},150)}}function c0({noWheelClassName:e,preventScrolling:t,d3ZoomHandler:n}){return function(r,o){let i=r.type==="wheel",a=!t&&i&&!r.ctrlKey,s=mt(r,e);if(r.ctrlKey&&i&&s&&r.preventDefault(),a||s)return null;r.preventDefault(),n.call(this,r,o)}}function d0({zoomPanValues:e,onDraggingChange:t,onPanZoomStart:n}){return r=>{if(r.sourceEvent?.internal)return;let o=Or(r.transform);e.mouseButton=r.sourceEvent?.button||0,e.isZoomingOrPanning=!0,e.prevViewport=o,r.sourceEvent?.type==="mousedown"&&t(!0),n&&n?.(r.sourceEvent,o)}}function u0({zoomPanValues:e,panOnDrag:t,onPaneContextMenu:n,onTransformChange:r,onPanZoom:o}){return i=>{e.usedRightMouseButton=!!(n&&xl(t,e.mouseButton??0)),i.sourceEvent?.sync||r([i.transform.x,i.transform.y,i.transform.k]),o&&!i.sourceEvent?.internal&&o?.(i.sourceEvent,Or(i.transform))}}function f0({zoomPanValues:e,panOnDrag:t,panOnScroll:n,onDraggingChange:r,onPanZoomEnd:o,onPaneContextMenu:i}){return a=>{if(!a.sourceEvent?.internal&&(e.isZoomingOrPanning=!1,i&&xl(t,e.mouseButton??0)&&!e.usedRightMouseButton&&a.sourceEvent&&i(a.sourceEvent),e.usedRightMouseButton=!1,r(!1),o)){let s=Or(a.transform);e.prevViewport=s,clearTimeout(e.timerId),e.timerId=setTimeout(()=>{o?.(a.sourceEvent,s)},n?150:0)}}}function h0({panActivationKeyPressed:e,zoomActivationKeyPressed:t,zoomOnScroll:n,zoomOnPinch:r,panOnDrag:o,panOnScroll:i,zoomOnDoubleClick:a,userSelectionActive:s,noWheelClassName:l,noPanClassName:c,lib:d,connectionInProgress:f}){return u=>{let h=t||n,p=r&&u.ctrlKey,y=u.type==="wheel";if(u.button===1&&u.type==="mousedown"&&(mt(u,`${d}-flow__node`)||mt(u,`${d}-flow__edge`)||mt(u,`${d}-flow__selection`)||mt(u,`${d}-flow__nodesselection`)))return!0;if(!o&&!h&&!i&&!a&&!r||s||f&&!y||mt(u,l)&&y||mt(u,c)&&(!y||i&&y&&!t)||!r&&u.ctrlKey&&y)return!1;if(!r&&u.type==="touchstart"&&u.touches?.length>1)return u.preventDefault(),!1;if(!h&&!i&&!p&&y||!o&&(u.type==="mousedown"||u.type==="touchstart")||Array.isArray(o)&&!o.includes(u.button)&&u.type==="mousedown")return!1;let x=Array.isArray(o)&&o.includes(u.button)||!u.button||u.button<=1;return(!u.ctrlKey||y||e)&&x}}function vl({domNode:e,minZoom:t,maxZoom:n,translateExtent:r,viewport:o,onPanZoom:i,onPanZoomStart:a,onPanZoomEnd:s,onDraggingChange:l}){let c={isZoomingOrPanning:!1,usedRightMouseButton:!1,prevViewport:{},mouseButton:0,timerId:void 0,panScrollTimeout:void 0,isPanScrolling:!1},d=e.getBoundingClientRect(),f=[[0,0],[d.width,d.height]],u=typeof ResizeObserver<"u"?new ResizeObserver(V=>{let v=V[0];v?.contentRect&&(f=[[0,0],[v.contentRect.width,v.contentRect.height]])}):null;u?.observe(e);let h=Bo().extent(()=>f).scaleExtent([t,n]).translateExtent(r),p=ve(e).call(h);g({x:o.x,y:o.y,zoom:tn(o.zoom,t,n)},[[0,0],[d.width,d.height]],r);let y=p.on("wheel.zoom"),x=p.on("dblclick.zoom");h.wheelDelta(bl);async function b(V,v){return p?new Promise(C=>{h?.interpolate(v?.interpolate==="linear"?Zt:Kt).transform(Wo(p,v?.duration,v?.ease,()=>C(!0)),V)}):!1}function k({noWheelClassName:V,noPanClassName:v,onPaneContextMenu:C,userSelectionActive:M,panOnScroll:P,panOnDrag:T,panOnScrollMode:D,panOnScrollSpeed:F,preventScrolling:B,zoomOnPinch:q,zoomOnScroll:J,zoomOnDoubleClick:G,panActivationKeyPressed:ee=!1,zoomActivationKeyPressed:re,lib:U,onTransformChange:H,connectionInProgress:Y,paneClickDistance:ne,selectionOnDrag:te}){M&&!c.isZoomingOrPanning&&h.on("zoom",null);let Z=P&&!re&&!M;h.clickDistance(te?1/0:!Ae(ne)||ne<0?0:ne);let K=Z?l0({zoomPanValues:c,noWheelClassName:V,d3Selection:p,d3Zoom:h,panOnScrollMode:D,panOnScrollSpeed:F,zoomOnPinch:q,onPanZoomStart:a,onPanZoom:i,onPanZoomEnd:s}):c0({noWheelClassName:V,preventScrolling:B,d3ZoomHandler:y});p.on("wheel.zoom",K,{passive:!1});let oe=d0({zoomPanValues:c,onDraggingChange:l,onPanZoomStart:a});h.on("start",oe);let ie=u0({zoomPanValues:c,panOnDrag:T,onPaneContextMenu:!!C,onPanZoom:i,onTransformChange:H});h.on("zoom",ie);let ce=f0({zoomPanValues:c,panOnDrag:T,panOnScroll:P,onPaneContextMenu:C,onPanZoomEnd:s,onDraggingChange:l});h.on("end",ce);let be=h0({panActivationKeyPressed:ee,zoomActivationKeyPressed:re,panOnDrag:T,zoomOnScroll:J,panOnScroll:P,zoomOnDoubleClick:G,zoomOnPinch:q,userSelectionActive:M,noPanClassName:v,noWheelClassName:V,lib:U,connectionInProgress:Y});h.filter(be),G?p.on("dblclick.zoom",x):p.on("dblclick.zoom",null)}function m(){h.on("zoom",null),u?.disconnect()}async function g(V,v,C){let M=jo(V),P=h?.constrain()(M,v,C);return P&&await b(P),P}async function w(V,v){let C=jo(V);return await b(C,v),C}function E(V){if(p){let v=jo(V),C=p.property("__zoom");(C.k!==V.zoom||C.x!==V.x||C.y!==V.y)&&h?.transform(p,v,null,{sync:!0})}}function _(){let V=p?Vo(p.node()):{x:0,y:0,k:1};return{x:V.x,y:V.y,zoom:V.k}}async function S(V,v){return p?new Promise(C=>{h?.interpolate(v?.interpolate==="linear"?Zt:Kt).scaleTo(Wo(p,v?.duration,v?.ease,()=>C(!0)),V)}):!1}async function I(V,v){return p?new Promise(C=>{h?.interpolate(v?.interpolate==="linear"?Zt:Kt).scaleBy(Wo(p,v?.duration,v?.ease,()=>C(!0)),V)}):!1}function N(V){h?.scaleExtent(V)}function z(V){h?.translateExtent(V)}function $(V){let v=!Ae(V)||V<0?0:V;h?.clickDistance(v)}return{update:k,destroy:m,setViewport:w,setViewportConstrained:g,getViewport:_,scaleTo:S,scaleBy:I,setScaleExtent:N,setTranslateExtent:z,syncViewport:E,setClickDistance:$}}var bt;(function(e){e.Line="line",e.Handle="handle"})(bt||(bt={}));function p0({width:e,prevWidth:t,height:n,prevHeight:r,affectsX:o,affectsY:i}){let a=e-t,s=n-r,l=[a>0?1:a<0?-1:0,s>0?1:s<0?-1:0];return a&&o&&(l[0]=l[0]*-1),s&&i&&(l[1]=l[1]*-1),l}function qs(e){let t=e.includes("right")||e.includes("left"),n=e.includes("bottom")||e.includes("top"),r=e.includes("left"),o=e.includes("top");return{isHorizontal:t,isVertical:n,affectsX:r,affectsY:o}}function pt(e,t){return Math.max(0,t-e)}function gt(e,t){return Math.max(0,e-t)}function xr(e,t,n){return Math.max(0,t-e,e-n)}function Ys(e,t){return e?!t:t}function g0(e,t,n,r,o,i,a,s){let{affectsX:l,affectsY:c}=t,{isHorizontal:d,isVertical:f}=t,u=d&&f,{xSnapped:h,ySnapped:p}=n,{minWidth:y,maxWidth:x,minHeight:b,maxHeight:k}=r,{x:m,y:g,width:w,height:E,aspectRatio:_}=e,S=Math.floor(d?h-e.pointerX:0),I=Math.floor(f?p-e.pointerY:0),N=w+(l?-S:S),z=E+(c?-I:I),$=-i[0]*w,V=-i[1]*E,v=xr(N,y,x),C=xr(z,b,k);if(a){let T=0,D=0;l&&S<0?T=pt(m+S+$,a[0][0]):!l&&S>0&&(T=gt(m+N+$,a[1][0])),c&&I<0?D=pt(g+I+V,a[0][1]):!c&&I>0&&(D=gt(g+z+V,a[1][1])),v=Math.max(v,T),C=Math.max(C,D)}if(s){let T=0,D=0;l&&S>0?T=gt(m+S,s[0][0]):!l&&S<0&&(T=pt(m+N,s[1][0])),c&&I>0?D=gt(g+I,s[0][1]):!c&&I<0&&(D=pt(g+z,s[1][1])),v=Math.max(v,T),C=Math.max(C,D)}if(o){if(d){let T=xr(N/_,b,k)*_;if(v=Math.max(v,T),a){let D=0;!l&&!c||l&&!c&&u?D=gt(g+V+N/_,a[1][1])*_:D=pt(g+V+(l?S:-S)/_,a[0][1])*_,v=Math.max(v,D)}if(s){let D=0;!l&&!c||l&&!c&&u?D=pt(g+N/_,s[1][1])*_:D=gt(g+(l?S:-S)/_,s[0][1])*_,v=Math.max(v,D)}}if(f){let T=xr(z*_,y,x)/_;if(C=Math.max(C,T),a){let D=0;!l&&!c||c&&!l&&u?D=gt(m+z*_+$,a[1][0])/_:D=pt(m+(c?I:-I)*_+$,a[0][0])/_,C=Math.max(C,D)}if(s){let D=0;!l&&!c||c&&!l&&u?D=pt(m+z*_,s[1][0])/_:D=gt(m+(c?I:-I)*_,s[0][0])/_,C=Math.max(C,D)}}}I=I+(I<0?C:-C),S=S+(S<0?v:-v),o&&(u?N>z*_?I=(Ys(l,c)?-S:S)/_:S=(Ys(l,c)?-I:I)*_:d?(I=S/_,c=l):(S=I*_,l=c));let M=l?m+S:m,P=c?g+I:g;return{width:w+(l?-S:S),height:E+(c?-I:I),x:i[0]*S*(l?-1:1)+M,y:i[1]*I*(c?-1:1)+P}}var wl={width:0,height:0,x:0,y:0},m0={...wl,pointerX:0,pointerY:0,aspectRatio:1};function y0(e,t,n){let r=t.position.x+e.position.x,o=t.position.y+e.position.y,i=e.measured.width??0,a=e.measured.height??0,s=n[0]*i,l=n[1]*a;return[[r-s,o-l],[r+i-s,o+a-l]]}function kl({domNode:e,nodeId:t,getStoreItems:n,onChange:r,onEnd:o}){let i=ve(e),a={controlDirection:qs("bottom-right"),boundaries:{minWidth:0,minHeight:0,maxWidth:Number.MAX_VALUE,maxHeight:Number.MAX_VALUE},resizeDirection:void 0,keepAspectRatio:!1};function s({controlPosition:c,boundaries:d,keepAspectRatio:f,resizeDirection:u,onResizeStart:h,onResize:p,onResizeEnd:y,shouldResize:x}){let b={...wl},k={...m0};a={boundaries:d,resizeDirection:u,keepAspectRatio:f,controlDirection:qs(c)};let m,g=null,w=[],E,_,S,I=po().on("start",N=>{let{nodeLookup:z,transform:$,snapGrid:V,snapToGrid:v,nodeOrigin:C,paneDomNode:M}=n();if(m=z.get(t),!m)return;g=M?.getBoundingClientRect()??null;let{xSnapped:P,ySnapped:T}=On(N.sourceEvent,{transform:$,snapGrid:V,snapToGrid:v,containerBounds:g});b={width:m.measured.width??0,height:m.measured.height??0,x:m.position.x??0,y:m.position.y??0},k={...b,pointerX:P,pointerY:T,aspectRatio:b.width/b.height},E=void 0,_=$t(m.extent)?m.extent:void 0,m.parentId&&(m.extent==="parent"||m.expandParent)&&(E=z.get(m.parentId)),E&&m.extent==="parent"&&(_=[[0,0],[E.measured.width,E.measured.height]]),w=[],S=void 0;for(let[D,F]of z)if(F.parentId===t&&(w.push({id:D,position:{...F.position},extent:F.extent}),F.extent==="parent"||F.expandParent)){let B=y0(F,m,F.origin??C);S?S=[[Math.min(B[0][0],S[0][0]),Math.min(B[0][1],S[0][1])],[Math.max(B[1][0],S[1][0]),Math.max(B[1][1],S[1][1])]]:S=B}h?.(N,{...b})}).on("drag",N=>{let{transform:z,snapGrid:$,snapToGrid:V,nodeOrigin:v}=n(),C=On(N.sourceEvent,{transform:z,snapGrid:$,snapToGrid:V,containerBounds:g}),M=[];if(!m)return;let{x:P,y:T,width:D,height:F}=b,B={},q=m.origin??v,{width:J,height:G,x:ee,y:re}=g0(k,a.controlDirection,C,a.boundaries,a.keepAspectRatio,q,_,S),U=J!==D,H=G!==F,Y=ee!==P&&U,ne=re!==T&&H;if(!Y&&!ne&&!U&&!H)return;let te={prevValues:{...b},startX:k.x,startY:k.y,childNodes:w.map(ie=>({...ie,position:{...ie.position}}))};if((Y||ne||q[0]===1||q[1]===1)&&(B.x=Y?ee:b.x,B.y=ne?re:b.y,b.x=B.x,b.y=B.y,w.length>0)){let ie=ee-P,ce=re-T;for(let be of w)be.position={x:be.position.x-ie+q[0]*(J-D),y:be.position.y-ce+q[1]*(G-F)},M.push(be)}if((U||H)&&(B.width=U&&(!a.resizeDirection||a.resizeDirection==="horizontal")?J:b.width,B.height=H&&(!a.resizeDirection||a.resizeDirection==="vertical")?G:b.height,b.width=B.width,b.height=B.height),E&&m.expandParent){let ie=q[0]*(B.width??0);B.x&&B.x<ie&&(b.x=ie,k.x=k.x-(B.x-ie));let ce=q[1]*(B.height??0);B.y&&B.y<ce&&(b.y=ce,k.y=k.y-(B.y-ce))}let Z=p0({width:b.width,prevWidth:D,height:b.height,prevHeight:F,affectsX:a.controlDirection.affectsX,affectsY:a.controlDirection.affectsY}),K={...b,direction:Z};if(x?.(N,K)===!1){b=te.prevValues,k.x=te.startX,k.y=te.startY,w.forEach((ie,ce)=>{ie.position=te.childNodes[ce].position});return}p?.(N,K),r(B,M)}).on("end",N=>{y?.(N,{...b}),o?.({...b})});i.call(I)}function l(){i.on(".drag",null)}return{update:s,destroy:l}}var Tl=Ee(require("react"),1),Dl=Ee(Pl(),1);var Ol={},Al=e=>{let t,n=new Set,r=(d,f)=>{let u=typeof d=="function"?d(t):d;if(!Object.is(u,t)){let h=t;t=f??(typeof u!="object"||u===null)?u:Object.assign({},t,u),n.forEach(p=>p(t,h))}},o=()=>t,l={setState:r,getState:o,getInitialState:()=>c,subscribe:d=>(n.add(d),()=>n.delete(d)),destroy:()=>{(Ol.env?Ol.env.MODE:void 0)!=="production"&&console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},c=t=e(r,o,l);return l},Rl=e=>e?Al(e):Al;var{useDebugValue:T0}=Tl.default,{useSyncExternalStoreWithSelector:D0}=Dl.default,L0=e=>e;function mi(e,t=L0,n){let r=D0(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return T0(r),r}var zl=(e,t)=>{let n=Rl(e),r=(o,i=t)=>mi(n,o,i);return Object.assign(r,n),r},Ll=(e,t)=>e?zl(e,t):zl;function he(e,t){if(Object.is(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[r,o]of e)if(!Object.is(o,t.get(r)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let r of e)if(!t.has(r))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n)if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.is(e[r],t[r]))return!1;return!0}var dc=require("react-dom"),Lr=(0,R.createContext)(null),$0=Lr.Provider,uc=Ie.error001("react");function le(e,t){let n=(0,R.useContext)(Lr);if(n===null)throw new Error(uc);return mi(n,e,t)}function fe(){let e=(0,R.useContext)(Lr);if(e===null)throw new Error(uc);return(0,R.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe}),[e])}var $l={display:"none"},H0={position:"absolute",width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0px, 0px, 0px, 0px)",clipPath:"inset(100%)"},fc="react-flow__node-desc",hc="react-flow__edge-desc",V0="react-flow__aria-live",B0=e=>e.ariaLiveMessage,F0=e=>e.ariaLabelConfig;function j0({rfId:e}){let t=le(B0);return(0,O.jsx)("div",{id:`${V0}-${e}`,"aria-live":"assertive","aria-atomic":"true",style:H0,children:t})}function W0({rfId:e,disableKeyboardA11y:t}){let n=le(F0);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("div",{id:`${fc}-${e}`,style:$l,children:t?n["node.a11yDescription.default"]:n["node.a11yDescription.keyboardDisabled"]}),(0,O.jsx)("div",{id:`${hc}-${e}`,style:$l,children:n["edge.a11yDescription.default"]}),!t&&(0,O.jsx)(j0,{rfId:e})]})}var $r=(0,R.forwardRef)(({position:e="top-left",children:t,className:n,style:r,...o},i)=>{let a=`${e}`.split("-");return(0,O.jsx)("div",{className:pe(["react-flow__panel",n,...a]),style:r,ref:i,...o,children:t})});$r.displayName="Panel";var Hl="https://reactflow.dev?utm_source=attribution";function q0({proOptions:e,position:t="bottom-right"}){return(0,R.useEffect)(()=>{},[]),e?.hideAttribution?null:(0,O.jsx)($r,{position:t,className:"react-flow__attribution","data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: ${Hl}`,children:(0,O.jsx)("a",{href:Hl,target:"_blank",rel:"noopener noreferrer","aria-label":"React Flow attribution",children:"React Flow"})})}var Y0=e=>{let t=[],n=[];for(let[,r]of e.nodeLookup)r.selected&&t.push(r.internals.userNode);for(let[,r]of e.edgeLookup)r.selected&&n.push(r);return{selectedNodes:t,selectedEdges:n}},zr=e=>e.id;function G0(e,t){return he(e.selectedNodes.map(zr),t.selectedNodes.map(zr))&&he(e.selectedEdges.map(zr),t.selectedEdges.map(zr))}function X0({onSelectionChange:e}){let t=fe(),{selectedNodes:n,selectedEdges:r}=le(Y0,G0);return(0,R.useEffect)(()=>{let o={nodes:n,edges:r};e?.(o),t.getState().onSelectionChangeHandlers.forEach(i=>i(o))},[n,r,e]),null}var Z0=e=>!!e.onSelectionChangeHandlers;function K0({onSelectionChange:e}){let t=le(Z0);return e||t?(0,O.jsx)(X0,{onSelectionChange:e}):null}var pc=[0,0],U0={x:0,y:0,zoom:1},Q0=["nodes","edges","defaultNodes","defaultEdges","onConnect","onConnectStart","onConnectEnd","onClickConnectStart","onClickConnectEnd","nodesDraggable","autoPanOnNodeFocus","nodesConnectable","nodesFocusable","edgesFocusable","edgesReconnectable","elevateNodesOnSelect","elevateEdgesOnSelect","minZoom","maxZoom","nodeExtent","onNodesChange","onEdgesChange","elementsSelectable","connectionMode","snapGrid","snapToGrid","translateExtent","connectOnClick","defaultEdgeOptions","fitView","fitViewOptions","onNodesDelete","onEdgesDelete","onDelete","onNodeDrag","onNodeDragStart","onNodeDragStop","onSelectionDrag","onSelectionDragStart","onSelectionDragStop","onMoveStart","onMove","onMoveEnd","noPanClassName","nodeOrigin","autoPanOnConnect","autoPanOnNodeDrag","onError","connectionRadius","isValidConnection","selectNodesOnDrag","nodeDragThreshold","connectionDragThreshold","onBeforeDelete","debug","autoPanSpeed","ariaLabelConfig","zIndexMode"],Vl=[...Q0,"rfId"],J0=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges}),Bl={translateExtent:nn,nodeOrigin:pc,minZoom:.5,maxZoom:2,elementsSelectable:!0,noPanClassName:"nopan",rfId:"1"};function ex(e){let{setNodes:t,setEdges:n,setMinZoom:r,setMaxZoom:o,setTranslateExtent:i,setNodeExtent:a,reset:s,setDefaultNodesAndEdges:l}=le(J0,he),c=fe();(0,R.useEffect)(()=>(l(e.defaultNodes,e.defaultEdges),()=>{d.current=Bl,s()}),[]);let d=(0,R.useRef)(Bl);return(0,R.useEffect)(()=>{for(let f of Vl){let u=e[f],h=d.current[f];u!==h&&(typeof e[f]>"u"||(f==="nodes"?t(u):f==="edges"?n(u):f==="minZoom"?r(u):f==="maxZoom"?o(u):f==="translateExtent"?i(u):f==="nodeExtent"?a(u):f==="ariaLabelConfig"?c.setState({ariaLabelConfig:el(u)}):f==="fitView"?c.setState({fitViewQueued:u}):f==="fitViewOptions"?c.setState({fitViewOptions:u}):c.setState({[f]:u})))}d.current=e},Vl.map(f=>e[f])),null}function Fl(){return typeof window>"u"||!window.matchMedia?null:window.matchMedia("(prefers-color-scheme: dark)")}function tx(e){let[t,n]=(0,R.useState)(e==="system"?null:e);return(0,R.useEffect)(()=>{if(e!=="system"){n(e);return}let r=Fl(),o=()=>n(r?.matches?"dark":"light");return o(),r?.addEventListener("change",o),()=>{r?.removeEventListener("change",o)}},[e]),t!==null?t:Fl()?.matches?"dark":"light"}var jl=typeof document<"u"?document:null;function Ln(e=null,t={target:jl,actInsideInputWithModifier:!0}){let[n,r]=(0,R.useState)(!1),o=(0,R.useRef)(!1),i=(0,R.useRef)(new Set([])),[a,s]=(0,R.useMemo)(()=>{if(e!==null){let c=(Array.isArray(e)?e:[e]).filter(f=>typeof f=="string").map(f=>f.replace(/\+/g,`
`).replace(`

`,`
+`).split(`
`)),d=c.reduce((f,u)=>f.concat(...u),[]);return[c,d]}return[[],[]]},[e]);return(0,R.useEffect)(()=>{let l=t?.target??jl,c=t?.actInsideInputWithModifier??!0;if(e!==null){let d=h=>{if(o.current=h.ctrlKey||h.metaKey||h.shiftKey||h.altKey,(!o.current||o.current&&!c)&&si(h))return!1;let y=ql(h.code,s);if(i.current.add(h[y]),Wl(a,i.current,!1)){let x=h.composedPath?.()?.[0]||h.target,b=x?.nodeName==="BUTTON"||x?.nodeName==="A";t.preventDefault!==!1&&(o.current||!b)&&h.preventDefault(),r(!0)}},f=h=>{let p=ql(h.code,s);Wl(a,i.current,!0)?(r(!1),i.current.clear()):i.current.delete(h[p]),h.key==="Meta"&&i.current.clear(),o.current=!1},u=()=>{i.current.clear(),r(!1)};return l?.addEventListener("keydown",d),l?.addEventListener("keyup",f),window.addEventListener("blur",u),window.addEventListener("contextmenu",u),()=>{l?.removeEventListener("keydown",d),l?.removeEventListener("keyup",f),window.removeEventListener("blur",u),window.removeEventListener("contextmenu",u)}}},[e,r]),n}function Wl(e,t,n){return e.filter(r=>n||r.length===t.size).some(r=>r.every(o=>t.has(o)))}function ql(e,t){return t.includes(e)?"code":"key"}var nx=()=>{let e=fe();return(0,R.useMemo)(()=>({zoomIn:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1.2,t):!1},zoomOut:async t=>{let{panZoom:n}=e.getState();return n?n.scaleBy(1/1.2,t):!1},zoomTo:async(t,n)=>{let{panZoom:r}=e.getState();return r?r.scaleTo(t,n):!1},getZoom:()=>e.getState().transform[2],setViewport:async(t,n)=>{let{transform:[r,o,i],panZoom:a}=e.getState();return a?(await a.setViewport({x:t.x??r,y:t.y??o,zoom:t.zoom??i},n),!0):!1},getViewport:()=>{let[t,n,r]=e.getState().transform;return{x:t,y:n,zoom:r}},setCenter:async(t,n,r)=>e.getState().setCenter(t,n,r),fitBounds:async(t,n)=>{let{width:r,height:o,minZoom:i,maxZoom:a,panZoom:s}=e.getState(),l=Tn(t,r,o,i,a,n?.padding??.1);return s?(await s.setViewport(l,{duration:n?.duration,ease:n?.ease,interpolate:n?.interpolate}),!0):!1},screenToFlowPosition:(t,n={})=>{let{transform:r,snapGrid:o,snapToGrid:i,domNode:a}=e.getState();if(!a)return t;let{x:s,y:l}=a.getBoundingClientRect(),c={x:t.x-s,y:t.y-l},d=n.snapGrid??o,f=n.snapToGrid??i;return sn(c,r,f,d)},flowToScreenPosition:t=>{let{transform:n,domNode:r}=e.getState();if(!r)return t;let{x:o,y:i}=r.getBoundingClientRect(),a=Lt(t,n);return{x:a.x+o,y:a.y+i}}}),[])};function gc(e,t){let n=[],r=new Map,o=[];for(let i of e)if(i.type==="add"){o.push(i);continue}else if(i.type==="remove"||i.type==="replace")r.set(i.id,[i]);else{let a=r.get(i.id);a?a.push(i):r.set(i.id,[i])}for(let i of t){let a=r.get(i.id);if(!a){n.push(i);continue}if(a[0].type==="remove")continue;if(a[0].type==="replace"){n.push({...a[0].item});continue}let s={...i};for(let l of a)rx(l,s);n.push(s)}return o.length&&o.forEach(i=>{i.index!==void 0?n.splice(i.index,0,{...i.item}):n.push({...i.item})}),n}function rx(e,t){switch(e.type){case"select":{t.selected=e.selected;break}case"position":{typeof e.position<"u"&&(t.position=e.position),typeof e.dragging<"u"&&(t.dragging=e.dragging);break}case"dimensions":{typeof e.dimensions<"u"&&(t.measured={...e.dimensions},e.setAttributes&&((e.setAttributes===!0||e.setAttributes==="width")&&(t.width=e.dimensions.width),(e.setAttributes===!0||e.setAttributes==="height")&&(t.height=e.dimensions.height))),typeof e.resizing=="boolean"&&(t.resizing=e.resizing);break}}}function vi(e,t){return gc(e,t)}function ox(e,t){return gc(e,t)}function Ht(e,t){return{id:e,type:"select",selected:t}}function dn(e,t=new Set){let n=[];for(let[r,o]of e){let i=t.has(r);!(o.selected===void 0&&!i)&&o.selected!==i&&n.push(Ht(o.id,i))}return n}function Yl({items:e=[],lookup:t}){let n=[],r=new Map(e.map(o=>[o.id,o]));for(let[o,i]of e.entries()){let a=t.get(i.id),s=a?.internals?.userNode??a;s!==void 0&&s!==i&&n.push({id:i.id,item:i,type:"replace"}),s===void 0&&n.push({item:i,type:"add",index:o})}for(let[o]of t)r.get(o)===void 0&&n.push({id:o,type:"remove"});return n}function Gl(e){return{id:e.id,type:"remove"}}var ix=ti("React Flow","https://reactflow.dev/");function ax(e,t,n={}){return rl(e,t,{...n,onError:n.onError??ix})}var Xl=e=>Gs(e),sx=e=>Zo(e);function mc(e){return(0,R.forwardRef)(e)}var yc=typeof window<"u"?R.useLayoutEffect:R.useEffect;function Zl(e){let[t,n]=(0,R.useState)(BigInt(0)),[r]=(0,R.useState)(()=>lx(()=>n(o=>o+BigInt(1))));return yc(()=>{let o=r.get();o.length&&(e(o),r.reset())},[t]),r}function lx(e){let t=[];return{get:()=>t,reset:()=>{t=[]},push:n=>{t.push(n),e()}}}var xc=(0,R.createContext)(null);function cx({children:e}){let t=fe(),n=(0,R.useCallback)(s=>{let{nodes:l=[],setNodes:c,hasDefaultNodes:d,onNodesChange:f,nodeLookup:u,fitViewQueued:h,onNodesChangeMiddlewareMap:p}=t.getState(),y=l;for(let b of s)y=typeof b=="function"?b(y):b;let x=Yl({items:y,lookup:u});for(let b of p.values())x=b(x);d&&c(y),x.length>0?f?.(x):h&&window.requestAnimationFrame(()=>{let{fitViewQueued:b,nodes:k,setNodes:m}=t.getState();b&&m(k)})},[]),r=Zl(n),o=(0,R.useCallback)(s=>{let{edges:l=[],setEdges:c,hasDefaultEdges:d,onEdgesChange:f,edgeLookup:u}=t.getState(),h=l;for(let p of s)h=typeof p=="function"?p(h):p;d?c(h):f&&f(Yl({items:h,lookup:u}))},[]),i=Zl(o),a=(0,R.useMemo)(()=>({nodeQueue:r,edgeQueue:i}),[]);return(0,O.jsx)(xc.Provider,{value:a,children:e})}function dx(){let e=(0,R.useContext)(xc);if(!e)throw new Error("useBatchContext must be used within a BatchProvider");return e}var ux=e=>!!e.panZoom;function $n(){let e=nx(),t=fe(),n=dx(),r=le(ux),o=(0,R.useMemo)(()=>{let i=f=>t.getState().nodeLookup.get(f),a=f=>{n.nodeQueue.push(f)},s=f=>{n.edgeQueue.push(f)},l=f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState(),p=Xl(f)?f:u.get(f.id),y=p.parentId?ri(p.position,p.measured,p.parentId,u,h):p.position,x={...p,position:y,width:p.measured?.width??p.width,height:p.measured?.height??p.height};return on(x,p.parentId?void 0:h)},c=(f,u,h={replace:!1})=>{a(p=>p.map(y=>{if(y.id===f){let x=typeof u=="function"?u(y):u;return h.replace&&Xl(x)?x:{...y,...x}}return y}))},d=(f,u,h={replace:!1})=>{s(p=>p.map(y=>{if(y.id===f){let x=typeof u=="function"?u(y):u;return h.replace&&sx(x)?x:{...y,...x}}return y}))};return{getNodes:()=>t.getState().nodes.map(f=>({...f})),getNode:f=>i(f)?.internals.userNode,getInternalNode:i,getEdges:()=>{let{edges:f=[]}=t.getState();return f.map(u=>({...u}))},getEdge:f=>t.getState().edgeLookup.get(f),setNodes:a,setEdges:s,addNodes:f=>{let u=Array.isArray(f)?f:[f];n.nodeQueue.push(h=>[...h,...u])},addEdges:f=>{let u=Array.isArray(f)?f:[f];n.edgeQueue.push(h=>[...h,...u])},toObject:()=>{let{nodes:f=[],edges:u=[],transform:h}=t.getState(),[p,y,x]=h;return{nodes:f.map(b=>({...b})),edges:u.map(b=>({...b})),viewport:{x:p,y,zoom:x}}},deleteElements:async({nodes:f=[],edges:u=[]})=>{let{nodes:h,edges:p,onNodesDelete:y,onEdgesDelete:x,triggerNodeChanges:b,triggerEdgeChanges:k,onDelete:m,onBeforeDelete:g}=t.getState(),{nodes:w,edges:E}=await Ks({nodesToRemove:f,edgesToRemove:u,nodes:h,edges:p,onBeforeDelete:g}),_=E.length>0,S=w.length>0;if(_){let I=E.map(Gl);x?.(E),k(I)}if(S){let I=w.map(Gl);y?.(w),b(I)}return(S||_)&&m?.({nodes:w,edges:E}),{deletedNodes:w,deletedEdges:E}},getIntersectingNodes:(f,u=!0,h)=>{let p=ei(f),y=p?f:l(f),x=h!==void 0;if(!y)return[];let{nodeOrigin:b}=t.getState();return(h||t.getState().nodes).filter(k=>{let m=t.getState().nodeLookup.get(k.id);if(m&&!p&&(k.id===f.id||!m.internals.positionAbsolute))return!1;let g=on(x?k:m,b),w=zn(g,y);return u&&w>0||w>=g.width*g.height||w>=y.width*y.height})},isNodeIntersecting:(f,u,h=!0)=>{let y=ei(f)?f:l(f);if(!y)return!1;let x=zn(y,u);return h&&x>0||x>=u.width*u.height||x>=y.width*y.height},updateNode:c,updateNodeData:(f,u,h={replace:!1})=>{c(f,p=>{let y=typeof u=="function"?u(p):u;return h.replace?{...p,data:y}:{...p,data:{...p.data,...y}}},h)},updateEdge:d,updateEdgeData:(f,u,h={replace:!1})=>{d(f,p=>{let y=typeof u=="function"?u(p):u;return h.replace?{...p,data:y}:{...p,data:{...p.data,...y}}},h)},getNodesBounds:f=>{let{nodeLookup:u,nodeOrigin:h}=t.getState();return Uo(f,{nodeLookup:u,nodeOrigin:h})},getHandleConnections:({type:f,id:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}-${f}${u?`-${u}`:""}`)?.values()??[]),getNodeConnections:({type:f,handleId:u,nodeId:h})=>Array.from(t.getState().connectionLookup.get(`${h}${f?u?`-${f}-${u}`:`-${f}`:""}`)?.values()??[]),fitView:async f=>{let u=t.getState().fitViewResolver??Js();return t.setState({fitViewQueued:!0,fitViewOptions:f,fitViewResolver:u}),n.nodeQueue.push(h=>[...h]),u.promise}}},[]);return(0,R.useMemo)(()=>({...o,...e,viewportInitialized:r}),[r])}var Kl=e=>e.selected,fx=typeof window<"u"?window:void 0;function hx({deleteKeyCode:e,multiSelectionKeyCode:t}){let n=fe(),{deleteElements:r}=$n(),o=Ln(e,{actInsideInputWithModifier:!1}),i=Ln(t,{target:fx});(0,R.useEffect)(()=>{if(o){let{edges:a,nodes:s}=n.getState();r({nodes:s.filter(Kl),edges:a.filter(Kl)}),n.setState({nodesSelectionActive:!1})}},[o]),(0,R.useEffect)(()=>{n.setState({multiSelectionActive:i})},[i])}function px(e){let t=fe();(0,R.useEffect)(()=>{let n=()=>{if(!e.current||!(e.current.checkVisibility?.()??!0))return!1;let r=Er(e.current);(r.height===0||r.width===0)&&t.getState().onError?.("004",Ie.error004()),t.setState({width:r.width||500,height:r.height||500})};if(e.current){n(),window.addEventListener("resize",n);let r=new ResizeObserver(()=>n());return r.observe(e.current),()=>{window.removeEventListener("resize",n),r.disconnect()}}},[])}var Hr={position:"absolute",width:"100%",height:"100%",top:0,left:0},gx=e=>({userSelectionActive:e.userSelectionActive,lib:e.lib,connectionInProgress:e.connection.inProgress});function mx({onPaneContextMenu:e,zoomOnScroll:t=!0,zoomOnPinch:n=!0,panOnScroll:r=!1,panActivationKeyPressed:o,panOnScrollSpeed:i=.5,panOnScrollMode:a=ct.Free,zoomOnDoubleClick:s=!0,panOnDrag:l=!0,defaultViewport:c,translateExtent:d,minZoom:f,maxZoom:u,zoomActivationKeyCode:h,preventScrolling:p=!0,children:y,noWheelClassName:x,noPanClassName:b,onViewportChange:k,isControlledViewport:m,paneClickDistance:g,selectionOnDrag:w}){let E=fe(),_=(0,R.useRef)(null),{userSelectionActive:S,lib:I,connectionInProgress:N}=le(gx,he),z=Ln(h),$=(0,R.useRef)();px(_);let V=(0,R.useCallback)(v=>{k?.({x:v[0],y:v[1],zoom:v[2]}),m||E.setState({transform:v})},[k,m]);return(0,R.useEffect)(()=>{if(_.current){$.current=vl({domNode:_.current,minZoom:f,maxZoom:u,translateExtent:d,viewport:c,onDraggingChange:P=>E.setState(T=>T.paneDragging===P?T:{paneDragging:P}),onPanZoomStart:(P,T)=>{let{onViewportChangeStart:D,onMoveStart:F}=E.getState();F?.(P,T),D?.(T)},onPanZoom:(P,T)=>{let{onViewportChange:D,onMove:F}=E.getState();F?.(P,T),D?.(T)},onPanZoomEnd:(P,T)=>{let{onViewportChangeEnd:D,onMoveEnd:F}=E.getState();F?.(P,T),D?.(T)}});let{x:v,y:C,zoom:M}=$.current.getViewport();return E.setState({panZoom:$.current,transform:[v,C,M],domNode:_.current.closest(".react-flow")}),()=>{$.current?.destroy()}}},[]),(0,R.useEffect)(()=>{$.current?.update({onPaneContextMenu:e,zoomOnScroll:t,zoomOnPinch:n,panOnScroll:r,panActivationKeyPressed:o,panOnScrollSpeed:i,panOnScrollMode:a,zoomOnDoubleClick:s,panOnDrag:l,zoomActivationKeyPressed:z,preventScrolling:p,noPanClassName:b,userSelectionActive:S,noWheelClassName:x,lib:I,onTransformChange:V,connectionInProgress:N,selectionOnDrag:w,paneClickDistance:g})},[e,t,n,r,o,i,a,s,l,z,p,b,S,x,I,V,N,w,g]),(0,O.jsx)("div",{className:"react-flow__renderer",ref:_,style:Hr,children:y})}var yx=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function xx(){let{userSelectionActive:e,userSelectionRect:t}=le(yx,he);return e&&t?(0,O.jsx)("div",{className:"react-flow__selection react-flow__container",style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}var yi=(e,t)=>n=>{n.target===t.current&&e?.(n)},bx=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging,panBy:e.panBy,autoPanSpeed:e.autoPanSpeed});function vx({isSelecting:e,selectionKeyPressed:t,selectionMode:n=Tt.Full,panOnDrag:r,autoPanOnSelection:o,paneClickDistance:i,selectionOnDrag:a,onSelectionStart:s,onSelectionEnd:l,onPaneClick:c,onPaneContextMenu:d,onPaneScroll:f,onPaneMouseEnter:u,onPaneMouseMove:h,onPaneMouseLeave:p,children:y}){let x=(0,R.useRef)(0),b=fe(),{userSelectionActive:k,elementsSelectable:m,dragging:g,panBy:w,autoPanSpeed:E}=le(bx,he),_=m&&(e||k),S=(0,R.useRef)(null),I=(0,R.useRef)(),N=(0,R.useRef)(new Set),z=(0,R.useRef)(new Set),$=(0,R.useRef)(!1),V=(0,R.useRef)(!1),v=(0,R.useRef)({x:0,y:0}),C=(0,R.useRef)(!1),M=H=>{if(V.current||$.current||b.getState().connection.inProgress){V.current=!1,$.current=!1;return}let{connectionClickStartHandle:Y,connection:ne,onClickConnectEnd:te,resetSelectedElements:Z}=b.getState();if(Y){let K=structuredClone(ne);delete K.inProgress,K.toPosition=K.toHandle?K.toHandle.position:null,te?.(H.nativeEvent,K),b.setState({connectionClickStartHandle:null})}c?.(H),Z(),b.setState({nodesSelectionActive:!1})},P=H=>{if(Array.isArray(r)&&r?.includes(2)){H.preventDefault();return}d?.(H)},T=f?H=>f(H):void 0,D=H=>{V.current&&(H.stopPropagation(),V.current=!1)},F=H=>{if(H.pointerType==="touch"&&r!==!1&&!t)return;let{domNode:Y,transform:ne}=b.getState();if(I.current=Y?.getBoundingClientRect(),!I.current)return;let te=H.target===S.current;if(!te&&!!H.target.closest(".nokey")||!e||!(a&&te||t)||H.button!==0||!H.isPrimary)return;H.target?.setPointerCapture?.(H.pointerId),V.current=!1;let{x:oe,y:ie}=Oe(H.nativeEvent,I.current),ce=sn({x:oe,y:ie},ne);b.setState({userSelectionRect:{width:0,height:0,startX:ce.x,startY:ce.y,x:oe,y:ie}}),te||(H.stopPropagation(),H.preventDefault())};function B(H,Y){let{userSelectionRect:ne}=b.getState();if(!ne)return;let{transform:te,nodeLookup:Z,edgeLookup:K,connectionLookup:oe,triggerNodeChanges:ie,triggerEdgeChanges:ce,defaultEdgeOptions:be}=b.getState(),Qe={x:ne.startX,y:ne.startY},{x:je,y:We}=Lt(Qe,te),Je={startX:Qe.x,startY:Qe.y,x:H<je?H:je,y:Y<We?Y:We,width:Math.abs(H-je),height:Math.abs(Y-We)},hn=N.current,kt=z.current;N.current=new Set(vr(Z,Je,te,n===Tt.Partial,!0).map(De=>De.id)),z.current=new Set;let _t=be?.selectable??!0;for(let De of N.current){let et=oe.get(De);if(et)for(let{edgeId:tt}of et.values()){let Et=K.get(tt);Et&&(Et.selectable??_t)&&z.current.add(tt)}}if(!oi(hn,N.current)){let De=dn(Z,N.current);ie(De)}if(!oi(kt,z.current)){let De=dn(K,z.current);ce(De)}b.setState({userSelectionRect:Je,userSelectionActive:!0,nodesSelectionActive:!1})}function q(){if(!o||!I.current)return;let[H,Y]=wr(v.current,I.current,E);w({x:H,y:Y}).then(ne=>{if(!V.current||!ne){x.current=requestAnimationFrame(q);return}let{x:te,y:Z}=v.current;B(te,Z),x.current=requestAnimationFrame(q)})}let J=()=>{cancelAnimationFrame(x.current),x.current=0,C.current=!1};(0,R.useEffect)(()=>()=>J(),[]);let G=H=>{let{userSelectionRect:Y,transform:ne,resetSelectedElements:te}=b.getState();if(!I.current||!Y)return;let{x:Z,y:K}=Oe(H.nativeEvent,I.current);v.current={x:Z,y:K};let oe=Lt({x:Y.startX,y:Y.startY},ne);if(!V.current){let ie=t?0:i;if(Math.hypot(Z-oe.x,K-oe.y)<=ie)return;te(),s?.(H)}V.current=!0,C.current||(q(),C.current=!0),B(Z,K)},ee=H=>{if(!_){H.target===S.current&&b.getState().connection.inProgress&&($.current=!0);return}H.button===0&&(H.target?.releasePointerCapture?.(H.pointerId),!k&&H.target===S.current&&b.getState().userSelectionRect&&M?.(H),b.setState({userSelectionActive:!1,userSelectionRect:null}),V.current&&(l?.(H),b.setState({nodesSelectionActive:N.current.size>0})),J())},re=H=>{H.target?.releasePointerCapture?.(H.pointerId),J()},U=r===!0||Array.isArray(r)&&r.includes(0);return(0,O.jsxs)("div",{className:pe(["react-flow__pane",{draggable:U,dragging:g,selection:e}]),onClick:_?void 0:yi(M,S),onContextMenu:yi(P,S),onWheel:yi(T,S),onPointerEnter:_?void 0:u,onPointerMove:_?G:h,onPointerUp:ee,onPointerCancel:_?re:void 0,onPointerDownCapture:_?F:void 0,onClickCapture:_?D:void 0,onPointerLeave:p,ref:S,style:Hr,children:[y,(0,O.jsx)(xx,{})]})}function bi({id:e,store:t,unselect:n=!1,nodeRef:r}){let{addSelectedNodes:o,unselectNodesAndEdges:i,multiSelectionActive:a,nodeLookup:s,onError:l}=t.getState(),c=s.get(e);if(!c){l?.("012",Ie.error012(e));return}t.setState({nodesSelectionActive:!1}),c.selected?(n||c.selected&&a)&&(i({nodes:[c],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):o([e])}function bc({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:r,nodeId:o,isSelectable:i,nodeClickDistance:a}){let s=fe(),[l,c]=(0,R.useState)(!1),d=(0,R.useRef)();return(0,R.useEffect)(()=>{if(!t)return d.current=fl({getStoreItems:()=>s.getState(),onNodeMouseDown:f=>{bi({id:f,store:s,nodeRef:e})},onDragStart:()=>{c(!0)},onDragStop:()=>{c(!1)}}),()=>{d.current?.destroy(),d.current=void 0}},[t,s,e]),(0,R.useEffect)(()=>{t||!e.current||!d.current||d.current.update({noDragClassName:n,handleSelector:r,domNode:e.current,isSelectable:i,nodeId:o,nodeClickDistance:a})},[n,r,t,i,e,o,a]),l}var wx=e=>t=>t.selected&&(t.draggable||e&&typeof t.draggable>"u");function vc(){let e=fe();return(0,R.useCallback)(n=>{let{nodeExtent:r,snapToGrid:o,snapGrid:i,nodesDraggable:a,onError:s,updateNodePositions:l,nodeLookup:c,nodeOrigin:d}=e.getState(),f=new Map,u=wx(a),h=o?i[0]:5,p=o?i[1]:5,y=n.direction.x*h*n.factor,x=n.direction.y*p*n.factor;for(let[,b]of c){if(!u(b))continue;let k={x:b.internals.positionAbsolute.x+y,y:b.internals.positionAbsolute.y+x};o&&(k=an(k,i));let{position:m,positionAbsolute:g}=Qo({nodeId:b.id,nextPosition:k,nodeLookup:c,nodeExtent:r,nodeOrigin:d,onError:s});b.position=m,b.internals.positionAbsolute=g,f.set(b.id,b)}l(f)},[])}var wi=(0,R.createContext)(null),kx=wi.Provider;wi.Consumer;var wc=()=>(0,R.useContext)(wi),_x=e=>({connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName,rfId:e.rfId}),kc=(0,R.createContext)(null);function Ex({children:e}){let t=le(_x,he);return(0,O.jsx)(kc.Provider,{value:t,children:e})}function Nx(){let e=(0,R.useContext)(kc);if(!e)throw new Error("useHandleConfig must be used within a HandleConfigProvider");return e}var Sx={connectingFrom:!1,connectingTo:!1,clickConnecting:!1,isPossibleEndHandle:!0,connectionInProcess:!1,clickConnectionInProcess:!1,valid:!1},Cx=(e,t,n)=>r=>{let{connectionClickStartHandle:o,connectionMode:i,connection:a}=r,{fromHandle:s,toHandle:l,isValid:c}=a;if(!s&&!o)return Sx;let d=l?.nodeId===e&&l?.id===t&&l?.type===n;return{connectingFrom:s?.nodeId===e&&s?.id===t&&s?.type===n,connectingTo:d,clickConnecting:o?.nodeId===e&&o?.id===t&&o?.type===n,isPossibleEndHandle:i===yt.Strict?s?.type!==n:e!==s?.nodeId||t!==s?.id,connectionInProcess:!!s,clickConnectionInProcess:!!o,valid:d&&c}};function Mx({type:e="source",position:t=X.Top,isValidConnection:n,isConnectable:r=!0,isConnectableStart:o=!0,isConnectableEnd:i=!0,id:a,onConnect:s,children:l,className:c,onMouseDown:d,onTouchStart:f,...u},h){let p=a||null,y=e==="target",x=fe(),b=wc(),{connectOnClick:k,noPanClassName:m,rfId:g}=Nx(),{connectingFrom:w,connectingTo:E,clickConnecting:_,isPossibleEndHandle:S,connectionInProcess:I,clickConnectionInProcess:N,valid:z}=le(Cx(b,p,e),he);b||x.getState().onError?.("010",Ie.error010());let $=C=>{let{defaultEdgeOptions:M,onConnect:P,hasDefaultEdges:T}=x.getState(),D={...M,...C};if(T){let{edges:F,setEdges:B,onError:q}=x.getState();B(ax(D,F,{onError:q}))}P?.(D),s?.(D)},V=C=>{if(!b)return;let M=li(C.nativeEvent);if(o&&(M&&C.button===0||!M)){let P=x.getState();Ar.onPointerDown(C.nativeEvent,{handleDomNode:C.currentTarget,autoPanOnConnect:P.autoPanOnConnect,connectionMode:P.connectionMode,connectionRadius:P.connectionRadius,domNode:P.domNode,nodeLookup:P.nodeLookup,lib:P.lib,isTarget:y,handleId:p,nodeId:b,flowId:P.rfId,panBy:P.panBy,cancelConnection:P.cancelConnection,onConnectStart:P.onConnectStart,onConnectEnd:(...T)=>x.getState().onConnectEnd?.(...T),updateConnection:P.updateConnection,onConnect:$,isValidConnection:n||((...T)=>x.getState().isValidConnection?.(...T)??!0),getTransform:()=>x.getState().transform,getFromHandle:()=>x.getState().connection.fromHandle,autoPanSpeed:P.autoPanSpeed,dragThreshold:P.connectionDragThreshold})}M?d?.(C):f?.(C)},v=C=>{let{onClickConnectStart:M,onClickConnectEnd:P,connectionClickStartHandle:T,connectionMode:D,isValidConnection:F,lib:B,rfId:q,nodeLookup:J,connection:G}=x.getState();if(!b||!T&&!o)return;if(!T){M?.(C.nativeEvent,{nodeId:b,handleId:p,handleType:e}),x.setState({connectionClickStartHandle:{nodeId:b,type:e,id:p}});return}let ee=ai(C.target),re=n||F,{connection:U,isValid:H}=Ar.isValid(C.nativeEvent,{handle:{nodeId:b,id:p,type:e},connectionMode:D,fromNodeId:T.nodeId,fromHandleId:T.id||null,fromType:T.type,isValidConnection:re,flowId:q,doc:ee,lib:B,nodeLookup:J});H&&U&&$(U);let Y=structuredClone(G);delete Y.inProgress,Y.toPosition=Y.toHandle?Y.toHandle.position:null,P?.(C,Y),x.setState({connectionClickStartHandle:null})};return(0,O.jsx)("div",{"data-handleid":p,"data-nodeid":b,"data-handlepos":t,"data-id":`${g}-${b}-${p}-${e}`,className:pe(["react-flow__handle",`react-flow__handle-${t}`,"nodrag",m,c,{source:!y,target:y,connectable:r,connectablestart:o,connectableend:i,clickconnecting:_,connectingfrom:w,connectingto:E,valid:z,connectionindicator:r&&(!I||S)&&(I||N?i:o)}]),onMouseDown:V,onTouchStart:V,onClick:k?v:void 0,ref:h,...u,children:l})}var dt=(0,R.memo)(mc(Mx));function Ix({data:e,isConnectable:t,sourcePosition:n=X.Bottom}){return(0,O.jsxs)(O.Fragment,{children:[e?.label,(0,O.jsx)(dt,{type:"source",position:n,isConnectable:t})]})}function Px({data:e,isConnectable:t,targetPosition:n=X.Top,sourcePosition:r=X.Bottom}){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label,(0,O.jsx)(dt,{type:"source",position:r,isConnectable:t})]})}function Ax(){return null}function Ox({data:e,isConnectable:t,targetPosition:n=X.Top}){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(dt,{type:"target",position:n,isConnectable:t}),e?.label]})}var Dr={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Ul={input:Ix,default:Px,output:Ox,group:Ax};function Rx(e){return e.internals.handleBounds===void 0?{width:e.width??e.initialWidth??e.style?.width,height:e.height??e.initialHeight??e.style?.height}:{width:e.width??e.style?.width,height:e.height??e.style?.height}}var zx=e=>{let{width:t,height:n,x:r,y:o}=rn(e.nodeLookup,{filter:i=>!!i.selected});return{width:Ae(t)?t:null,height:Ae(n)?n:null,userSelectionActive:e.userSelectionActive,transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${r}px,${o}px)`}};function Tx({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let r=fe(),{width:o,height:i,transformString:a,userSelectionActive:s}=le(zx,he),l=vc(),c=(0,R.useRef)(null);(0,R.useEffect)(()=>{n||c.current?.focus({preventScroll:!0})},[n]);let d=!s&&o!==null&&i!==null;if(bc({nodeRef:c,disabled:!d}),!d)return null;let f=e?h=>{let p=r.getState().nodes.filter(y=>y.selected);e(h,p)}:void 0,u=h=>{Object.prototype.hasOwnProperty.call(Dr,h.key)&&(h.preventDefault(),l({direction:Dr[h.key],factor:h.shiftKey?4:1}))};return(0,O.jsx)("div",{className:pe(["react-flow__nodesselection","react-flow__container",t]),style:{transform:a},children:(0,O.jsx)("div",{ref:c,className:"react-flow__nodesselection-rect",onContextMenu:f,tabIndex:n?void 0:-1,onKeyDown:n?void 0:u,style:{width:o,height:i}})})}var Ql=typeof window<"u"?window:void 0,Dx=e=>({nodesSelectionActive:e.nodesSelectionActive,userSelectionActive:e.userSelectionActive});function _c({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,paneClickDistance:s,deleteKeyCode:l,selectionKeyCode:c,selectionOnDrag:d,selectionMode:f,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:p,panActivationKeyCode:y,zoomActivationKeyCode:x,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:m,panOnScroll:g,panOnScrollSpeed:w,panOnScrollMode:E,zoomOnDoubleClick:_,panOnDrag:S,autoPanOnSelection:I,defaultViewport:N,translateExtent:z,minZoom:$,maxZoom:V,preventScrolling:v,onSelectionContextMenu:C,noWheelClassName:M,noPanClassName:P,disableKeyboardA11y:T,onViewportChange:D,isControlledViewport:F}){let{nodesSelectionActive:B,userSelectionActive:q}=le(Dx,he),J=Ln(c,{target:Ql}),G=Ln(y,{target:Ql}),ee=G||S,re=G||g,U=d&&ee!==!0,H=J||q||U;return hx({deleteKeyCode:l,multiSelectionKeyCode:p}),(0,O.jsx)(mx,{onPaneContextMenu:i,elementsSelectable:b,zoomOnScroll:k,zoomOnPinch:m,panOnScroll:re,panActivationKeyPressed:G,panOnScrollSpeed:w,panOnScrollMode:E,zoomOnDoubleClick:_,panOnDrag:!J&&ee,defaultViewport:N,translateExtent:z,minZoom:$,maxZoom:V,zoomActivationKeyCode:x,preventScrolling:v,noWheelClassName:M,noPanClassName:P,onViewportChange:D,isControlledViewport:F,paneClickDistance:s,selectionOnDrag:U,children:(0,O.jsxs)(vx,{onSelectionStart:u,onSelectionEnd:h,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:o,onPaneContextMenu:i,onPaneScroll:a,panOnDrag:ee,autoPanOnSelection:I,isSelecting:!!H,selectionMode:f,selectionKeyPressed:J,paneClickDistance:s,selectionOnDrag:U,children:[e,B&&(0,O.jsx)(Tx,{onSelectionContextMenu:C,noPanClassName:P,disableKeyboardA11y:T})]})})}_c.displayName="FlowRenderer";var Lx=(0,R.memo)(_c),$x=e=>t=>e?vr(t.nodeLookup,{x:0,y:0,width:t.width,height:t.height},t.transform,!0).map(n=>n.id):Array.from(t.nodeLookup.keys());function Hx(e){return le((0,R.useCallback)($x(e),[e]),he)}var Vx=e=>e.updateNodeInternals;function Bx(){let e=le(Vx),[t]=(0,R.useState)(()=>typeof ResizeObserver>"u"?null:new ResizeObserver(n=>{let r=new Map;n.forEach(o=>{let i=o.target.getAttribute("data-id");r.set(i,{id:i,nodeElement:o.target,force:!0})}),e(r)}));return(0,R.useEffect)(()=>()=>{t?.disconnect()},[t]),t}function Fx({node:e,nodeType:t,hasDimensions:n,resizeObserver:r}){let o=fe(),i=(0,R.useRef)(null),a=(0,R.useRef)(null),s=(0,R.useRef)(e.sourcePosition),l=(0,R.useRef)(e.targetPosition),c=(0,R.useRef)(t),d=n&&!!e.internals.handleBounds;return(0,R.useEffect)(()=>{i.current&&!e.hidden&&(!d||a.current!==i.current)&&(a.current&&r?.unobserve(a.current),r?.observe(i.current),a.current=i.current)},[d,e.hidden]),(0,R.useEffect)(()=>()=>{a.current&&(r?.unobserve(a.current),a.current=null)},[]),(0,R.useEffect)(()=>{if(i.current){let f=c.current!==t,u=s.current!==e.sourcePosition,h=l.current!==e.targetPosition;(f||u||h)&&(c.current=t,s.current=e.sourcePosition,l.current=e.targetPosition,o.getState().updateNodeInternals(new Map([[e.id,{id:e.id,nodeElement:i.current,force:!0}]])))}},[e.id,t,e.sourcePosition,e.targetPosition]),i}function jx({id:e,onClick:t,onMouseEnter:n,onMouseMove:r,onMouseLeave:o,onContextMenu:i,onDoubleClick:a,nodesDraggable:s,elementsSelectable:l,nodesConnectable:c,nodesFocusable:d,resizeObserver:f,noDragClassName:u,noPanClassName:h,disableKeyboardA11y:p,rfId:y,nodeTypes:x,nodeClickDistance:b,onError:k}){let{node:m,internals:g,isParent:w}=le(H=>{let Y=H.nodeLookup.get(e),ne=H.parentLookup.has(e);return{node:Y,internals:Y.internals,isParent:ne}},he),E=m.type||"default",_=x?.[E]||Ul[E];_===void 0&&(k?.("003",Ie.error003(E)),E="default",_=x?.default||Ul.default);let S=!!(m.draggable||s&&typeof m.draggable>"u"),I=!!(m.selectable||l&&typeof m.selectable>"u"),N=!!(m.connectable||c&&typeof m.connectable>"u"),z=!!(m.focusable||d&&typeof m.focusable>"u"),$=fe(),V=ni(m),v=Fx({node:m,nodeType:E,hasDimensions:V,resizeObserver:f}),C=bc({nodeRef:v,disabled:m.hidden||!S,noDragClassName:u,handleSelector:m.dragHandle,nodeId:e,isSelectable:I,nodeClickDistance:b}),M=vc();if(m.hidden)return null;let P=Re(m),T=Rx(m),D=I||S||t||n||r||o,F=n?H=>n(H,{...g.userNode}):void 0,B=r?H=>r(H,{...g.userNode}):void 0,q=o?H=>o(H,{...g.userNode}):void 0,J=i?H=>i(H,{...g.userNode}):void 0,G=a?H=>a(H,{...g.userNode}):void 0,ee=H=>{let{selectNodesOnDrag:Y,nodeDragThreshold:ne}=$.getState();I&&(!Y||!S||ne>0)&&bi({id:e,store:$,nodeRef:v}),t&&t(H,{...g.userNode})},re=H=>{if(!(si(H.nativeEvent)||p)){if(Yo.includes(H.key)&&I){let Y=H.key==="Escape";bi({id:e,store:$,unselect:Y,nodeRef:v})}else if(S&&m.selected&&Object.prototype.hasOwnProperty.call(Dr,H.key)){H.preventDefault();let{ariaLabelConfig:Y}=$.getState();$.setState({ariaLiveMessage:Y["node.a11yDescription.ariaLiveMessage"]({direction:H.key.replace("Arrow","").toLowerCase(),x:~~g.positionAbsolute.x,y:~~g.positionAbsolute.y})}),M({direction:Dr[H.key],factor:H.shiftKey?4:1})}}},U=()=>{if(p||!v.current?.matches(":focus-visible"))return;let{transform:H,width:Y,height:ne,autoPanOnNodeFocus:te,setCenter:Z}=$.getState();if(!te)return;vr(new Map([[e,m]]),{x:0,y:0,width:Y,height:ne},H,!0).length>0||Z(m.position.x+P.width/2,m.position.y+P.height/2,{zoom:H[2]})};return(0,O.jsx)("div",{className:pe(["react-flow__node",`react-flow__node-${E}`,{[h]:S},m.className,{selected:m.selected,selectable:I,parent:w,draggable:S,dragging:C}]),ref:v,style:{zIndex:g.z,transform:`translate(${g.positionAbsolute.x}px,${g.positionAbsolute.y}px)`,pointerEvents:D?"all":"none",visibility:V?"visible":"hidden",...m.style,...T},"data-id":e,"data-testid":`rf__node-${e}`,onMouseEnter:F,onMouseMove:B,onMouseLeave:q,onContextMenu:J,onClick:ee,onDoubleClick:G,onKeyDown:z?re:void 0,tabIndex:z?0:void 0,onFocus:z?U:void 0,role:m.ariaRole??(z?"group":void 0),"aria-roledescription":"node","aria-describedby":p?void 0:`${fc}-${y}`,"aria-label":m.ariaLabel,...m.domAttributes,children:(0,O.jsx)(kx,{value:e,children:(0,O.jsx)(_,{id:e,data:m.data,type:E,positionAbsoluteX:g.positionAbsolute.x,positionAbsoluteY:g.positionAbsolute.y,selected:m.selected??!1,selectable:I,draggable:S,deletable:m.deletable??!0,isConnectable:N,sourcePosition:m.sourcePosition,targetPosition:m.targetPosition,dragging:C,dragHandle:m.dragHandle,zIndex:g.z,parentId:m.parentId,...P})})})}var Wx=(0,R.memo)(jx),qx=e=>({nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,onError:e.onError});function Ec(e){let{nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,onError:o}=le(qx,he),i=Hx(e.onlyRenderVisibleElements),a=Bx();return(0,O.jsx)("div",{className:"react-flow__nodes",style:Hr,children:i.map(s=>(0,O.jsx)(Wx,{id:s,nodeTypes:e.nodeTypes,nodeExtent:e.nodeExtent,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,resizeObserver:a,nodesDraggable:e.nodesDraggable??!0,nodesConnectable:t,nodesFocusable:n,elementsSelectable:r,nodeClickDistance:e.nodeClickDistance,onError:o},s))})}Ec.displayName="NodeRenderer";var Yx=(0,R.memo)(Ec);function Gx(e){return le((0,R.useCallback)(n=>{if(!e)return n.edges.map(o=>o.id);let r=[];if(n.width&&n.height)for(let o of n.edges){let i=n.nodeLookup.get(o.source),a=n.nodeLookup.get(o.target);i&&a&&nl({sourceNode:i,targetNode:a,width:n.width,height:n.height,transform:n.transform})&&r.push(o.id)}return r},[e]),he)}var Xx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e}};return(0,O.jsx)("polyline",{className:"arrow",style:n,strokeLinecap:"round",fill:"none",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4"})},Zx=({color:e="none",strokeWidth:t=1})=>{let n={strokeWidth:t,...e&&{stroke:e,fill:e}};return(0,O.jsx)("polyline",{className:"arrowclosed",style:n,strokeLinecap:"round",strokeLinejoin:"round",points:"-5,-4 0,0 -5,4 -5,-4"})},Jl={[en.Arrow]:Xx,[en.ArrowClosed]:Zx};function Kx(e){let t=fe();return(0,R.useMemo)(()=>Object.prototype.hasOwnProperty.call(Jl,e)?Jl[e]:(t.getState().onError?.("009",Ie.error009(e)),null),[e])}var Ux=({id:e,type:t,color:n,width:r=12.5,height:o=12.5,markerUnits:i="strokeWidth",strokeWidth:a,orient:s="auto-start-reverse"})=>{let l=Kx(t);return l?(0,O.jsx)("marker",{className:"react-flow__arrowhead",id:e,markerWidth:`${r}`,markerHeight:`${o}`,viewBox:"-10 -10 20 20",markerUnits:i,orient:s,refX:"0",refY:"0",children:(0,O.jsx)(l,{color:n,strokeWidth:a})}):null},Nc=({defaultColor:e,rfId:t})=>{let n=le(i=>i.edges),r=le(i=>i.defaultEdgeOptions),o=(0,R.useMemo)(()=>il(n,{id:t,defaultColor:e,defaultMarkerStart:r?.markerStart,defaultMarkerEnd:r?.markerEnd}),[n,r,t,e]);return o.length?(0,O.jsx)("svg",{className:"react-flow__marker","aria-hidden":"true",children:(0,O.jsx)("defs",{children:o.map(i=>(0,O.jsx)(Ux,{id:i.id,type:i.type,color:i.color,width:i.width,height:i.height,markerUnits:i.markerUnits,strokeWidth:i.strokeWidth,orient:i.orient},i.id))})}):null};Nc.displayName="MarkerDefinitions";var Qx=(0,R.memo)(Nc);function Sc({x:e,y:t,label:n,labelStyle:r,labelShowBg:o=!0,labelBgStyle:i,labelBgPadding:a=[2,4],labelBgBorderRadius:s=2,children:l,className:c,...d}){let[f,u]=(0,R.useState)({x:1,y:0,width:0,height:0}),h=pe(["react-flow__edge-textwrapper",c]),p=(0,R.useRef)(null);return(0,R.useEffect)(()=>{if(p.current){let y=p.current.getBBox();u({x:y.x,y:y.y,width:y.width,height:y.height})}},[n]),n?(0,O.jsxs)("g",{transform:`translate(${e-f.width/2} ${t-f.height/2})`,className:h,visibility:f.width?"visible":"hidden",...d,children:[o&&(0,O.jsx)("rect",{width:f.width+2*a[0],x:-a[0],y:-a[1],height:f.height+2*a[1],className:"react-flow__edge-textbg",style:i,rx:s,ry:s}),(0,O.jsx)("text",{className:"react-flow__edge-text",y:f.height/2,dy:"0.3em",ref:p,style:r,children:n}),l]}):null}Sc.displayName="EdgeText";var Jx=(0,R.memo)(Sc);function Vt({path:e,labelX:t,labelY:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l,interactionWidth:c=20,...d}){return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("path",{...d,d:e,fill:"none",className:pe(["react-flow__edge-path",d.className])}),c?(0,O.jsx)("path",{d:e,fill:"none",strokeOpacity:0,strokeWidth:c,className:"react-flow__edge-interaction"}):null,r&&Ae(t)&&Ae(n)?(0,O.jsx)(Jx,{x:t,y:n,label:r,labelStyle:o,labelShowBg:i,labelBgStyle:a,labelBgPadding:s,labelBgBorderRadius:l}):null]})}function ec({pos:e,x1:t,y1:n,x2:r,y2:o}){return e===X.Left||e===X.Right?[.5*(t+r),n]:[t,.5*(n+o)]}function Cc({sourceX:e,sourceY:t,sourcePosition:n=X.Bottom,targetX:r,targetY:o,targetPosition:i=X.Top}){let[a,s]=ec({pos:n,x1:e,y1:t,x2:r,y2:o}),[l,c]=ec({pos:i,x1:r,y1:o,x2:e,y2:t}),[d,f,u,h]=Nr({sourceX:e,sourceY:t,targetX:r,targetY:o,sourceControlX:a,sourceControlY:s,targetControlX:l,targetControlY:c});return[`M${e},${t} C${a},${s} ${l},${c} ${r},${o}`,d,f,u,h]}function Mc(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a,targetPosition:s,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:b})=>{let[k,m,g]=Cc({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s}),w=e.isInternal?void 0:t;return(0,O.jsx)(Vt,{id:w,path:k,labelX:m,labelY:g,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:b})})}var eb=Mc({isInternal:!1}),Ic=Mc({isInternal:!0});eb.displayName="SimpleBezierEdge";Ic.displayName="SimpleBezierEdgeInternal";function Pc(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,sourcePosition:h=X.Bottom,targetPosition:p=X.Top,markerEnd:y,markerStart:x,pathOptions:b,interactionWidth:k})=>{let[m,g,w]=Dn({sourceX:n,sourceY:r,sourcePosition:h,targetX:o,targetY:i,targetPosition:p,borderRadius:b?.borderRadius,offset:b?.offset,stepPosition:b?.stepPosition}),E=e.isInternal?void 0:t;return(0,O.jsx)(Vt,{id:E,path:m,labelX:g,labelY:w,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:y,markerStart:x,interactionWidth:k})})}var Ac=Pc({isInternal:!1}),Oc=Pc({isInternal:!0});Ac.displayName="SmoothStepEdge";Oc.displayName="SmoothStepEdgeInternal";function Rc(e){return(0,R.memo)(({id:t,...n})=>{let r=e.isInternal?void 0:t;return(0,O.jsx)(Ac,{...n,id:r,pathOptions:(0,R.useMemo)(()=>({borderRadius:0,offset:n.pathOptions?.offset}),[n.pathOptions?.offset])})})}var tb=Rc({isInternal:!1}),zc=Rc({isInternal:!0});tb.displayName="StepEdge";zc.displayName="StepEdgeInternal";function Tc(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:p,interactionWidth:y})=>{let[x,b,k]=Cr({sourceX:n,sourceY:r,targetX:o,targetY:i}),m=e.isInternal?void 0:t;return(0,O.jsx)(Vt,{id:m,path:x,labelX:b,labelY:k,label:a,labelStyle:s,labelShowBg:l,labelBgStyle:c,labelBgPadding:d,labelBgBorderRadius:f,style:u,markerEnd:h,markerStart:p,interactionWidth:y})})}var nb=Tc({isInternal:!1}),Dc=Tc({isInternal:!0});nb.displayName="StraightEdge";Dc.displayName="StraightEdgeInternal";function Lc(e){return(0,R.memo)(({id:t,sourceX:n,sourceY:r,targetX:o,targetY:i,sourcePosition:a=X.Bottom,targetPosition:s=X.Top,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,pathOptions:b,interactionWidth:k})=>{let[m,g,w]=Sr({sourceX:n,sourceY:r,sourcePosition:a,targetX:o,targetY:i,targetPosition:s,curvature:b?.curvature}),E=e.isInternal?void 0:t;return(0,O.jsx)(Vt,{id:E,path:m,labelX:g,labelY:w,label:l,labelStyle:c,labelShowBg:d,labelBgStyle:f,labelBgPadding:u,labelBgBorderRadius:h,style:p,markerEnd:y,markerStart:x,interactionWidth:k})})}var rb=Lc({isInternal:!1}),$c=Lc({isInternal:!0});rb.displayName="BezierEdge";$c.displayName="BezierEdgeInternal";var tc={default:$c,straight:Dc,step:zc,smoothstep:Oc,simplebezier:Ic},nc={sourceX:null,sourceY:null,targetX:null,targetY:null,sourcePosition:null,targetPosition:null,zIndex:void 0},ob=(e,t,n)=>n===X.Left?e-t:n===X.Right?e+t:e,ib=(e,t,n)=>n===X.Top?e-t:n===X.Bottom?e+t:e,rc="react-flow__edgeupdater";function oc({position:e,centerX:t,centerY:n,radius:r=10,onMouseDown:o,onMouseEnter:i,onMouseOut:a,type:s}){return(0,O.jsx)("circle",{onMouseDown:o,onMouseEnter:i,onMouseOut:a,className:pe([rc,`${rc}-${s}`]),cx:ob(t,r,e),cy:ib(n,r,e),r,stroke:"transparent",fill:"transparent"})}function ab({isReconnectable:e,reconnectRadius:t,edge:n,sourceX:r,sourceY:o,targetX:i,targetY:a,sourcePosition:s,targetPosition:l,onReconnect:c,onReconnectStart:d,onReconnectEnd:f,setReconnecting:u,setUpdateHover:h}){let p=fe(),y=(g,w)=>{if(g.button!==0)return;let{autoPanOnConnect:E,domNode:_,connectionMode:S,connectionRadius:I,lib:N,onConnectStart:z,cancelConnection:$,nodeLookup:V,rfId:v,panBy:C,updateConnection:M}=p.getState(),P=w.type==="target",T=(B,q)=>{u(!1),f?.(B,n,w.type,q)},D=B=>c?.(n,B),F=(B,q)=>{u(!0),d?.(g,n,w.type),z?.(B,q)};Ar.onPointerDown(g.nativeEvent,{autoPanOnConnect:E,connectionMode:S,connectionRadius:I,domNode:_,handleId:w.id,nodeId:w.nodeId,nodeLookup:V,isTarget:P,edgeUpdaterType:w.type,lib:N,flowId:v,cancelConnection:$,panBy:C,isValidConnection:(...B)=>p.getState().isValidConnection?.(...B)??!0,onConnect:D,onConnectStart:F,onConnectEnd:(...B)=>p.getState().onConnectEnd?.(...B),onReconnectEnd:T,updateConnection:M,getTransform:()=>p.getState().transform,getFromHandle:()=>p.getState().connection.fromHandle,dragThreshold:p.getState().connectionDragThreshold,handleDomNode:g.currentTarget})},x=g=>y(g,{nodeId:n.target,id:n.targetHandle??null,type:"target"}),b=g=>y(g,{nodeId:n.source,id:n.sourceHandle??null,type:"source"}),k=()=>h(!0),m=()=>h(!1);return(0,O.jsxs)(O.Fragment,{children:[(e===!0||e==="source")&&(0,O.jsx)(oc,{position:s,centerX:r,centerY:o,radius:t,onMouseDown:x,onMouseEnter:k,onMouseOut:m,type:"source"}),(e===!0||e==="target")&&(0,O.jsx)(oc,{position:l,centerX:i,centerY:a,radius:t,onMouseDown:b,onMouseEnter:k,onMouseOut:m,type:"target"})]})}function sb({id:e,edgesFocusable:t,edgesReconnectable:n,elementsSelectable:r,onClick:o,onDoubleClick:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,rfId:p,edgeTypes:y,noPanClassName:x,onError:b,disableKeyboardA11y:k}){let m=le(Z=>Z.edgeLookup.get(e)),g=le(Z=>Z.defaultEdgeOptions);m=g?{...g,...m}:m;let w=m.type||"default",E=y?.[w]||tc[w];E===void 0&&(b?.("011",Ie.error011(w)),w="default",E=y?.default||tc.default);let _=!!(m.focusable||t&&typeof m.focusable>"u"),S=typeof f<"u"&&(m.reconnectable||n&&typeof m.reconnectable>"u"),I=!!(m.selectable||r&&typeof m.selectable>"u"),N=(0,R.useRef)(null),[z,$]=(0,R.useState)(!1),[V,v]=(0,R.useState)(!1),C=fe(),{zIndex:M=m.zIndex,sourceX:P,sourceY:T,targetX:D,targetY:F,sourcePosition:B,targetPosition:q}=le((0,R.useCallback)(Z=>{let K=Z.nodeLookup.get(m.source),oe=Z.nodeLookup.get(m.target);if(!K||!oe)return nc;let ie=ol({id:e,sourceNode:K,targetNode:oe,sourceHandle:m.sourceHandle||null,targetHandle:m.targetHandle||null,connectionMode:Z.connectionMode,onError:b}),ce=tl({selected:m.selected,zIndex:m.zIndex,sourceNode:K,targetNode:oe,elevateOnSelect:Z.elevateEdgesOnSelect,zIndexMode:Z.zIndexMode});return{...ie||nc,zIndex:ce}},[m.source,m.target,m.sourceHandle,m.targetHandle,m.selected,m.zIndex,b]),he),J=(0,R.useMemo)(()=>m.markerStart?`url('#${Mr(m.markerStart,p)}')`:void 0,[m.markerStart,p]),G=(0,R.useMemo)(()=>m.markerEnd?`url('#${Mr(m.markerEnd,p)}')`:void 0,[m.markerEnd,p]);if(m.hidden||P===null||T===null||D===null||F===null)return null;let ee=Z=>{let{addSelectedEdges:K,unselectNodesAndEdges:oe,multiSelectionActive:ie}=C.getState();I&&(C.setState({nodesSelectionActive:!1}),m.selected&&ie?(oe({nodes:[],edges:[m]}),N.current?.blur()):K([e])),o&&o(Z,m)},re=i?Z=>{i(Z,{...m})}:void 0,U=a?Z=>{a(Z,{...m})}:void 0,H=s?Z=>{s(Z,{...m})}:void 0,Y=l?Z=>{l(Z,{...m})}:void 0,ne=c?Z=>{c(Z,{...m})}:void 0,te=Z=>{if(!k&&Yo.includes(Z.key)&&I){let{unselectNodesAndEdges:K,addSelectedEdges:oe}=C.getState();Z.key==="Escape"?(N.current?.blur(),K({edges:[m]})):oe([e])}};return(0,O.jsx)("svg",{style:{zIndex:M},children:(0,O.jsxs)("g",{className:pe(["react-flow__edge",`react-flow__edge-${w}`,m.className,x,{selected:m.selected,animated:m.animated,inactive:!I&&!o,updating:z,selectable:I}]),onClick:ee,onDoubleClick:re,onContextMenu:U,onMouseEnter:H,onMouseMove:Y,onMouseLeave:ne,onKeyDown:_?te:void 0,tabIndex:_?0:void 0,role:m.ariaRole??(_?"group":"img"),"aria-roledescription":"edge","data-id":e,"data-testid":`rf__edge-${e}`,"aria-label":m.ariaLabel===null?void 0:m.ariaLabel||`Edge from ${m.source} to ${m.target}`,"aria-describedby":_?`${hc}-${p}`:void 0,ref:N,...m.domAttributes,children:[!V&&(0,O.jsx)(E,{id:e,source:m.source,target:m.target,type:m.type,selected:m.selected,animated:m.animated,selectable:I,deletable:m.deletable??!0,label:m.label,labelStyle:m.labelStyle,labelShowBg:m.labelShowBg,labelBgStyle:m.labelBgStyle,labelBgPadding:m.labelBgPadding,labelBgBorderRadius:m.labelBgBorderRadius,sourceX:P,sourceY:T,targetX:D,targetY:F,sourcePosition:B,targetPosition:q,data:m.data,style:m.style,sourceHandleId:m.sourceHandle,targetHandleId:m.targetHandle,markerStart:J,markerEnd:G,pathOptions:"pathOptions"in m?m.pathOptions:void 0,interactionWidth:m.interactionWidth}),S&&(0,O.jsx)(ab,{edge:m,isReconnectable:S,reconnectRadius:d,onReconnect:f,onReconnectStart:u,onReconnectEnd:h,sourceX:P,sourceY:T,targetX:D,targetY:F,sourcePosition:B,targetPosition:q,setUpdateHover:$,setReconnecting:v})]})})}var lb=(0,R.memo)(sb),cb=e=>({edgesFocusable:e.edgesFocusable,edgesReconnectable:e.edgesReconnectable,elementsSelectable:e.elementsSelectable,connectionMode:e.connectionMode,onError:e.onError});function Hc({defaultMarkerColor:e,onlyRenderVisibleElements:t,rfId:n,edgeTypes:r,noPanClassName:o,onReconnect:i,onEdgeContextMenu:a,onEdgeMouseEnter:s,onEdgeMouseMove:l,onEdgeMouseLeave:c,onEdgeClick:d,reconnectRadius:f,onEdgeDoubleClick:u,onReconnectStart:h,onReconnectEnd:p,disableKeyboardA11y:y}){let{edgesFocusable:x,edgesReconnectable:b,elementsSelectable:k,onError:m}=le(cb,he),g=Gx(t);return(0,O.jsxs)("div",{className:"react-flow__edges",children:[(0,O.jsx)(Qx,{defaultColor:e,rfId:n}),g.map(w=>(0,O.jsx)(lb,{id:w,edgesFocusable:x,edgesReconnectable:b,elementsSelectable:k,noPanClassName:o,onReconnect:i,onContextMenu:a,onMouseEnter:s,onMouseMove:l,onMouseLeave:c,onClick:d,reconnectRadius:f,onDoubleClick:u,onReconnectStart:h,onReconnectEnd:p,rfId:n,onError:m,edgeTypes:r,disableKeyboardA11y:y},w))]})}Hc.displayName="EdgeRenderer";var db=(0,R.memo)(Hc),ic=e=>`translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;function ub({children:e}){let t=fe(),n=(0,R.useRef)(null),[r]=(0,R.useState)(()=>t.getState().transform);return yc(()=>{let o=null,i=()=>{let a=t.getState().transform;o&&a[0]===o[0]&&a[1]===o[1]&&a[2]===o[2]||(o=a,n.current&&(n.current.style.transform=ic(a)))};return i(),t.subscribe(i)},[t]),(0,O.jsx)("div",{ref:n,className:"react-flow__viewport xyflow__viewport react-flow__container",style:{transform:ic(r)},children:e})}function fb(e){let t=$n(),n=(0,R.useRef)(!1);(0,R.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var hb=e=>e.panZoom?.syncViewport;function pb(e){let t=le(hb),n=fe();return(0,R.useEffect)(()=>{e&&(t?.(e),n.setState({transform:[e.x,e.y,e.zoom]}))},[e,t]),null}function ac(e){return e.connection.inProgress?{...e.connection,to:sn(e.connection.to,e.transform)}:{...e.connection}}function gb(e){return e?n=>{let r=ac(n);return e(r)}:ac}function mb(e){let t=gb(e);return le(t,he)}var yb=e=>({nodesConnectable:e.nodesConnectable,isValid:e.connection.isValid,inProgress:e.connection.inProgress,width:e.width,height:e.height});function xb({containerStyle:e,style:t,type:n,component:r}){let{nodesConnectable:o,width:i,height:a,isValid:s,inProgress:l}=le(yb,he);return!(i&&o&&l)?null:(0,O.jsx)("svg",{style:e,width:i,height:a,className:"react-flow__connectionline react-flow__container",children:(0,O.jsx)("g",{className:pe(["react-flow__connection",ii(s)]),children:(0,O.jsx)(Vc,{style:t,type:n,CustomComponent:r,isValid:s})})})}var Vc=({style:e,type:t=Ze.Bezier,CustomComponent:n,isValid:r})=>{let{inProgress:o,from:i,fromNode:a,fromHandle:s,fromPosition:l,to:c,toNode:d,toHandle:f,toPosition:u,pointer:h}=mb();if(!o)return;if(n)return(0,O.jsx)(n,{connectionLineType:t,connectionLineStyle:e,fromNode:a,fromHandle:s,fromX:i.x,fromY:i.y,toX:c.x,toY:c.y,fromPosition:l,toPosition:u,connectionStatus:ii(r),toNode:d,toHandle:f,pointer:h});let p="",y={sourceX:i.x,sourceY:i.y,sourcePosition:l,targetX:c.x,targetY:c.y,targetPosition:u};switch(t){case Ze.Bezier:[p]=Sr(y);break;case Ze.SimpleBezier:[p]=Cc(y);break;case Ze.Step:[p]=Dn({...y,borderRadius:0});break;case Ze.SmoothStep:[p]=Dn(y);break;default:[p]=Cr(y)}return(0,O.jsx)("path",{d:p,fill:"none",className:"react-flow__connection-path",style:e})};Vc.displayName="ConnectionLine";var bb={};function sc(e=bb){let t=(0,R.useRef)(e),n=fe();(0,R.useEffect)(()=>{},[e])}function vb(){let e=fe(),t=(0,R.useRef)(!1);(0,R.useEffect)(()=>{},[])}function Bc({nodeTypes:e,edgeTypes:t,onInit:n,onNodeClick:r,onEdgeClick:o,onNodeDoubleClick:i,onEdgeDoubleClick:a,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,onSelectionContextMenu:f,onSelectionStart:u,onSelectionEnd:h,connectionLineType:p,connectionLineStyle:y,connectionLineComponent:x,connectionLineContainerStyle:b,selectionKeyCode:k,selectionOnDrag:m,selectionMode:g,multiSelectionKeyCode:w,panActivationKeyCode:E,zoomActivationKeyCode:_,deleteKeyCode:S,onlyRenderVisibleElements:I,elementsSelectable:N,defaultViewport:z,translateExtent:$,minZoom:V,maxZoom:v,preventScrolling:C,defaultMarkerColor:M,zoomOnScroll:P,zoomOnPinch:T,panOnScroll:D,panOnScrollSpeed:F,panOnScrollMode:B,zoomOnDoubleClick:q,panOnDrag:J,autoPanOnSelection:G,onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:H,onPaneScroll:Y,onPaneContextMenu:ne,paneClickDistance:te,nodeClickDistance:Z,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:be,onReconnect:Qe,onReconnectStart:je,onReconnectEnd:We,noDragClassName:Je,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,nodeExtent:De,rfId:et,viewport:tt,onViewportChange:Et,nodesDraggable:Zr}){return sc(e),sc(t),vb(),fb(n),pb(tt),(0,O.jsx)(Lx,{onPaneClick:ee,onPaneMouseEnter:re,onPaneMouseMove:U,onPaneMouseLeave:H,onPaneContextMenu:ne,onPaneScroll:Y,paneClickDistance:te,deleteKeyCode:S,selectionKeyCode:k,selectionOnDrag:m,selectionMode:g,onSelectionStart:u,onSelectionEnd:h,multiSelectionKeyCode:w,panActivationKeyCode:E,zoomActivationKeyCode:_,elementsSelectable:N,zoomOnScroll:P,zoomOnPinch:T,zoomOnDoubleClick:q,panOnScroll:D,panOnScrollSpeed:F,panOnScrollMode:B,panOnDrag:J,autoPanOnSelection:G,defaultViewport:z,translateExtent:$,minZoom:V,maxZoom:v,onSelectionContextMenu:f,preventScrolling:C,noDragClassName:Je,noWheelClassName:hn,noPanClassName:kt,disableKeyboardA11y:_t,onViewportChange:Et,isControlledViewport:!!tt,children:(0,O.jsxs)(ub,{children:[(0,O.jsx)(db,{edgeTypes:t,onEdgeClick:o,onEdgeDoubleClick:a,onReconnect:Qe,onReconnectStart:je,onReconnectEnd:We,onlyRenderVisibleElements:I,onEdgeContextMenu:K,onEdgeMouseEnter:oe,onEdgeMouseMove:ie,onEdgeMouseLeave:ce,reconnectRadius:be,defaultMarkerColor:M,noPanClassName:kt,disableKeyboardA11y:_t,rfId:et}),(0,O.jsx)(xb,{style:y,type:p,component:x,containerStyle:b}),(0,O.jsx)("div",{className:"react-flow__edgelabel-renderer"}),(0,O.jsx)(Yx,{nodeTypes:e,onNodeClick:r,onNodeDoubleClick:i,onNodeMouseEnter:s,onNodeMouseMove:l,onNodeMouseLeave:c,onNodeContextMenu:d,nodeClickDistance:Z,onlyRenderVisibleElements:I,noPanClassName:kt,noDragClassName:Je,disableKeyboardA11y:_t,nodeExtent:De,rfId:et,nodesDraggable:Zr}),(0,O.jsx)("div",{className:"react-flow__viewport-portal"})]})})}Bc.displayName="GraphView";var wb=(0,R.memo)(Bc),kb=ti("React Flow","https://reactflow.dev/"),lc=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l=.5,maxZoom:c=2,nodeOrigin:d,nodeExtent:f,zIndexMode:u="basic"}={})=>{let h=new Map,p=new Map,y=new Map,x=new Map,b=r??t??[],k=n??e??[],m=d??[0,0],g=f??nn;pi(y,x,b);let{nodesInitialized:w}=Ir(k,h,p,{nodeOrigin:m,nodeExtent:g,zIndexMode:u}),E=[0,0,1];if(a&&o&&i){let _=rn(h,{filter:z=>!!((z.width||z.initialWidth)&&(z.height||z.initialHeight))}),{x:S,y:I,zoom:N}=Tn(_,o,i,l,c,s?.padding??.1);E=[S,I,N]}return{rfId:"1",width:o??0,height:i??0,transform:E,nodes:k,nodesInitialized:w,nodeLookup:h,parentLookup:p,edges:b,edgeLookup:x,connectionLookup:y,onNodesChange:null,onEdgesChange:null,hasDefaultNodes:n!==void 0,hasDefaultEdges:r!==void 0,panZoom:null,minZoom:l,maxZoom:c,translateExtent:nn,nodeExtent:g,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionMode:yt.Strict,domNode:null,paneDragging:!1,noPanClassName:"nopan",nodeOrigin:m,nodeDragThreshold:1,connectionDragThreshold:1,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesReconnectable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,elevateEdgesOnSelect:!0,selectNodesOnDrag:!0,multiSelectionActive:!1,fitViewQueued:a??!1,fitViewOptions:s,fitViewResolver:null,connection:{...Xo},connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:"",autoPanOnConnect:!0,autoPanOnNodeDrag:!0,autoPanOnNodeFocus:!0,autoPanSpeed:15,connectionRadius:20,onError:kb,isValidConnection:void 0,onSelectionChangeHandlers:[],lib:"react",debug:!1,ariaLabelConfig:Go,zIndexMode:u,defaultEdgeOptions:void 0,onNodesChangeMiddlewareMap:new Map,onEdgesChangeMiddlewareMap:new Map,onNodesDelete:void 0,onEdgesDelete:void 0,onDelete:void 0,onBeforeDelete:void 0,onViewportChangeStart:void 0,onViewportChange:void 0,onViewportChangeEnd:void 0,onNodeDragStart:void 0,onNodeDrag:void 0,onNodeDragStop:void 0,onSelectionDragStart:void 0,onSelectionDrag:void 0,onSelectionDragStop:void 0,onMoveStart:void 0,onMove:void 0,onMoveEnd:void 0,onConnect:void 0,onConnectStart:void 0,onConnectEnd:void 0,onClickConnectStart:void 0,onClickConnectEnd:void 0}},_b=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u})=>Ll((h,p)=>{async function y(){let{nodeLookup:x,panZoom:b,fitViewOptions:k,fitViewResolver:m,width:g,height:w,minZoom:E,maxZoom:_}=p();b&&(await Zs({nodes:x,width:g,height:w,panZoom:b,minZoom:E,maxZoom:_},k),m?.resolve(!0),h({fitViewResolver:null}))}return{...lc({nodes:e,edges:t,width:o,height:i,fitView:a,fitViewOptions:s,minZoom:l,maxZoom:c,nodeOrigin:d,nodeExtent:f,defaultNodes:n,defaultEdges:r,zIndexMode:u}),setNodes:x=>{let{nodeLookup:b,parentLookup:k,nodeOrigin:m,nodeExtent:g,elevateNodesOnSelect:w,fitViewQueued:E,zIndexMode:_,nodesSelectionActive:S}=p(),{nodesInitialized:I,hasSelectedNodes:N}=Ir(x,b,k,{nodeOrigin:m,nodeExtent:g,elevateNodesOnSelect:w,checkEquality:!0,zIndexMode:_}),z=S&&N;E&&I?(y(),h({nodes:x,nodesInitialized:I,fitViewQueued:!1,fitViewOptions:void 0,nodesSelectionActive:z})):h({nodes:x,nodesInitialized:I,nodesSelectionActive:z})},setEdges:x=>{let{connectionLookup:b,edgeLookup:k}=p();pi(b,k,x),h({edges:x})},setDefaultNodesAndEdges:(x,b)=>{if(x){let{setNodes:k}=p();k(x),h({hasDefaultNodes:!0})}if(b){let{setEdges:k}=p();k(b),h({hasDefaultEdges:!0})}},updateNodeInternals:x=>{let{triggerNodeChanges:b,nodeLookup:k,parentLookup:m,domNode:g,nodeOrigin:w,nodeExtent:E,debug:_,fitViewQueued:S,zIndexMode:I}=p(),{changes:N,updatedInternals:z}=cl(x,k,m,g,w,E,I);z&&(sl(k,m,{nodeOrigin:w,nodeExtent:E,zIndexMode:I}),S?(y(),h({fitViewQueued:!1,fitViewOptions:void 0})):h({}),N?.length>0&&(_&&console.log("React Flow: trigger node changes",N),b?.(N)))},updateNodePositions:(x,b=!1)=>{let k=[],m=[],{nodeLookup:g,triggerNodeChanges:w,connection:E,updateConnection:_,onNodesChangeMiddlewareMap:S}=p();for(let[I,N]of x){let z=g.get(I),$=!!(z?.expandParent&&z?.parentId&&N?.position),V={id:I,type:"position",position:$?{x:Math.max(0,N.position.x),y:Math.max(0,N.position.y)}:N.position,dragging:b};if(z&&E.inProgress&&E.fromNode.id===z.id){let v=xt(z,E.fromHandle,X.Left,!0);_({...E,from:v})}$&&z.parentId&&k.push({id:I,parentId:z.parentId,rect:{...N.internals.positionAbsolute,width:N.measured.width??0,height:N.measured.height??0}}),m.push(V)}if(k.length>0){let{parentLookup:I,nodeOrigin:N}=p(),z=Pr(k,g,I,N);m.push(...z)}for(let I of S.values())m=I(m);w(m)},triggerNodeChanges:x=>{let{onNodesChange:b,setNodes:k,nodes:m,hasDefaultNodes:g,debug:w}=p();if(x?.length){if(g){let E=vi(x,m);k(E)}w&&console.log("React Flow: trigger node changes",x),b?.(x)}},triggerEdgeChanges:x=>{let{onEdgesChange:b,setEdges:k,edges:m,hasDefaultEdges:g,debug:w}=p();if(x?.length){if(g){let E=ox(x,m);k(E)}w&&console.log("React Flow: trigger edge changes",x),b?.(x)}},addSelectedNodes:x=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:m,triggerNodeChanges:g,triggerEdgeChanges:w}=p();if(b){let E=x.map(_=>Ht(_,!0));g(E);return}g(dn(m,new Set([...x]))),w(dn(k))},addSelectedEdges:x=>{let{multiSelectionActive:b,edgeLookup:k,nodeLookup:m,triggerNodeChanges:g,triggerEdgeChanges:w}=p();if(b){let E=x.map(_=>Ht(_,!0));w(E);return}w(dn(k,new Set([...x]))),g(dn(m,new Set))},unselectNodesAndEdges:({nodes:x,edges:b}={})=>{let{edges:k,nodes:m,nodeLookup:g,triggerNodeChanges:w,triggerEdgeChanges:E}=p(),_=x||m,S=b||k,I=[];for(let z of _)z.selected&&I.push(Ht(z.id,!1));let N=[];for(let z of S)z.selected&&N.push(Ht(z.id,!1));w(I),E(N)},setMinZoom:x=>{let{panZoom:b,maxZoom:k}=p();b?.setScaleExtent([x,k]),h({minZoom:x})},setMaxZoom:x=>{let{panZoom:b,minZoom:k}=p();b?.setScaleExtent([k,x]),h({maxZoom:x})},setTranslateExtent:x=>{p().panZoom?.setTranslateExtent(x),h({translateExtent:x})},resetSelectedElements:()=>{let{edges:x,nodes:b,triggerNodeChanges:k,triggerEdgeChanges:m,elementsSelectable:g}=p();if(!g)return;let w=b.reduce((_,S)=>S.selected?[..._,Ht(S.id,!1)]:_,[]),E=x.reduce((_,S)=>S.selected?[..._,Ht(S.id,!1)]:_,[]);k(w),m(E)},setNodeExtent:x=>{let{nodes:b,nodeLookup:k,parentLookup:m,nodeOrigin:g,elevateNodesOnSelect:w,nodeExtent:E,zIndexMode:_}=p();x[0][0]===E[0][0]&&x[0][1]===E[0][1]&&x[1][0]===E[1][0]&&x[1][1]===E[1][1]||(Ir(b,k,m,{nodeOrigin:g,nodeExtent:x,elevateNodesOnSelect:w,checkEquality:!1,zIndexMode:_}),h({nodeExtent:x}))},panBy:x=>{let{transform:b,width:k,height:m,panZoom:g,translateExtent:w}=p();return dl({delta:x,panZoom:g,transform:b,translateExtent:w,width:k,height:m})},setCenter:async(x,b,k)=>{let{width:m,height:g,maxZoom:w,panZoom:E}=p();if(!E)return!1;let _=typeof k?.zoom<"u"?k.zoom:w;return await E.setViewport({x:m/2-x*_,y:g/2-b*_,zoom:_},{duration:k?.duration,ease:k?.ease,interpolate:k?.interpolate}),!0},cancelConnection:()=>{h({connection:{...Xo}})},updateConnection:x=>{h({connection:x})},reset:()=>h({...lc()})}},Object.is);function ki({initialNodes:e,initialEdges:t,defaultNodes:n,defaultEdges:r,initialWidth:o,initialHeight:i,initialMinZoom:a,initialMaxZoom:s,initialFitViewOptions:l,fitView:c,nodeOrigin:d,nodeExtent:f,zIndexMode:u,children:h}){let[p]=(0,R.useState)(()=>_b({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,width:o,height:i,fitView:c,minZoom:a,maxZoom:s,fitViewOptions:l,nodeOrigin:d,nodeExtent:f,zIndexMode:u}));return(0,O.jsx)($0,{value:p,children:(0,O.jsx)(cx,{children:(0,O.jsx)(Ex,{children:h})})})}function Eb({children:e,nodes:t,edges:n,defaultNodes:r,defaultEdges:o,width:i,height:a,fitView:s,fitViewOptions:l,minZoom:c,maxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h}){return(0,R.useContext)(Lr)?(0,O.jsx)(O.Fragment,{children:e}):(0,O.jsx)(ki,{initialNodes:t,initialEdges:n,defaultNodes:r,defaultEdges:o,initialWidth:i,initialHeight:a,fitView:s,initialFitViewOptions:l,initialMinZoom:c,initialMaxZoom:d,nodeOrigin:f,nodeExtent:u,zIndexMode:h,children:e})}var Nb={width:"100%",height:"100%",overflow:"hidden",position:"relative",zIndex:0};function Sb({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,className:o,nodeTypes:i,edgeTypes:a,onNodeClick:s,onEdgeClick:l,onInit:c,onMove:d,onMoveStart:f,onMoveEnd:u,onConnect:h,onConnectStart:p,onConnectEnd:y,onClickConnectStart:x,onClickConnectEnd:b,onNodeMouseEnter:k,onNodeMouseMove:m,onNodeMouseLeave:g,onNodeContextMenu:w,onNodeDoubleClick:E,onNodeDragStart:_,onNodeDrag:S,onNodeDragStop:I,onNodesDelete:N,onEdgesDelete:z,onDelete:$,onSelectionChange:V,onSelectionDragStart:v,onSelectionDrag:C,onSelectionDragStop:M,onSelectionContextMenu:P,onSelectionStart:T,onSelectionEnd:D,onBeforeDelete:F,connectionMode:B,connectionLineType:q=Ze.Bezier,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,deleteKeyCode:re="Backspace",selectionKeyCode:U="Shift",selectionOnDrag:H=!1,selectionMode:Y=Tt.Full,panActivationKeyCode:ne="Space",multiSelectionKeyCode:te=ln()?"Meta":"Control",zoomActivationKeyCode:Z=ln()?"Meta":"Control",snapToGrid:K,snapGrid:oe,onlyRenderVisibleElements:ie=!1,selectNodesOnDrag:ce,nodesDraggable:be,autoPanOnNodeFocus:Qe,nodesConnectable:je,nodesFocusable:We,nodeOrigin:Je=pc,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t=!0,defaultViewport:De=U0,minZoom:et=.5,maxZoom:tt=2,translateExtent:Et=nn,preventScrolling:Zr=!0,nodeExtent:Kr,defaultMarkerColor:Tf="#b1b1b7",zoomOnScroll:Df=!0,zoomOnPinch:Lf=!0,panOnScroll:$f=!1,panOnScrollSpeed:Hf=.5,panOnScrollMode:Vf=ct.Free,zoomOnDoubleClick:Bf=!0,panOnDrag:Ff=!0,onPaneClick:jf,onPaneMouseEnter:Wf,onPaneMouseMove:qf,onPaneMouseLeave:Yf,onPaneScroll:Gf,onPaneContextMenu:Xf,paneClickDistance:Zf=1,nodeClickDistance:Kf=0,children:Uf,onReconnect:Qf,onReconnectStart:Jf,onReconnectEnd:eh,onEdgeContextMenu:th,onEdgeDoubleClick:nh,onEdgeMouseEnter:rh,onEdgeMouseMove:oh,onEdgeMouseLeave:ih,reconnectRadius:ah=10,onNodesChange:sh,onEdgesChange:lh,noDragClassName:ch="nodrag",noWheelClassName:dh="nowheel",noPanClassName:da="nopan",fitView:ua,fitViewOptions:fa,connectOnClick:uh,attributionPosition:fh,proOptions:hh,defaultEdgeOptions:ph,elevateNodesOnSelect:gh=!0,elevateEdgesOnSelect:mh=!1,disableKeyboardA11y:ha=!1,autoPanOnConnect:yh,autoPanOnNodeDrag:xh,autoPanOnSelection:bh=!0,autoPanSpeed:vh,connectionRadius:wh,isValidConnection:kh,onError:_h,style:Eh,id:pa,nodeDragThreshold:Nh,connectionDragThreshold:Sh,viewport:Ch,onViewportChange:Mh,width:Ih,height:Ph,colorMode:Ah="light",debug:Oh,onScroll:ga,ariaLabelConfig:Rh,zIndexMode:ma="basic",...zh},Th){let Ur=pa||"1",Dh=tx(Ah),Lh=(0,R.useCallback)(ya=>{ya.currentTarget.scrollTo({top:0,left:0,behavior:"instant"}),ga?.(ya)},[ga]);return(0,O.jsx)("div",{"data-testid":"rf__wrapper",...zh,onScroll:Lh,style:{...Eh,...Nb},ref:Th,className:pe(["react-flow",o,Dh]),id:pa,role:"application",children:(0,O.jsxs)(Eb,{nodes:e,edges:t,width:Ih,height:Ph,fitView:ua,fitViewOptions:fa,minZoom:et,maxZoom:tt,nodeOrigin:Je,nodeExtent:Kr,zIndexMode:ma,children:[(0,O.jsx)(ex,{nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:h,onConnectStart:p,onConnectEnd:y,onClickConnectStart:x,onClickConnectEnd:b,nodesDraggable:be,autoPanOnNodeFocus:Qe,nodesConnectable:je,nodesFocusable:We,edgesFocusable:hn,edgesReconnectable:kt,elementsSelectable:_t,elevateNodesOnSelect:gh,elevateEdgesOnSelect:mh,minZoom:et,maxZoom:tt,nodeExtent:Kr,onNodesChange:sh,onEdgesChange:lh,snapToGrid:K,snapGrid:oe,connectionMode:B,translateExtent:Et,connectOnClick:uh,defaultEdgeOptions:ph,fitView:ua,fitViewOptions:fa,onNodesDelete:N,onEdgesDelete:z,onDelete:$,onNodeDragStart:_,onNodeDrag:S,onNodeDragStop:I,onSelectionDrag:C,onSelectionDragStart:v,onSelectionDragStop:M,onMove:d,onMoveStart:f,onMoveEnd:u,noPanClassName:da,nodeOrigin:Je,rfId:Ur,autoPanOnConnect:yh,autoPanOnNodeDrag:xh,autoPanSpeed:vh,onError:_h,connectionRadius:wh,isValidConnection:kh,selectNodesOnDrag:ce,nodeDragThreshold:Nh,connectionDragThreshold:Sh,onBeforeDelete:F,debug:Oh,ariaLabelConfig:Rh,zIndexMode:ma}),(0,O.jsx)(wb,{onInit:c,onNodeClick:s,onEdgeClick:l,onNodeMouseEnter:k,onNodeMouseMove:m,onNodeMouseLeave:g,onNodeContextMenu:w,onNodeDoubleClick:E,nodeTypes:i,edgeTypes:a,connectionLineType:q,connectionLineStyle:J,connectionLineComponent:G,connectionLineContainerStyle:ee,selectionKeyCode:U,selectionOnDrag:H,selectionMode:Y,deleteKeyCode:re,multiSelectionKeyCode:te,panActivationKeyCode:ne,zoomActivationKeyCode:Z,onlyRenderVisibleElements:ie,defaultViewport:De,translateExtent:Et,minZoom:et,maxZoom:tt,preventScrolling:Zr,zoomOnScroll:Df,zoomOnPinch:Lf,zoomOnDoubleClick:Bf,panOnScroll:$f,panOnScrollSpeed:Hf,panOnScrollMode:Vf,panOnDrag:Ff,autoPanOnSelection:bh,onPaneClick:jf,onPaneMouseEnter:Wf,onPaneMouseMove:qf,onPaneMouseLeave:Yf,onPaneScroll:Gf,onPaneContextMenu:Xf,paneClickDistance:Zf,nodeClickDistance:Kf,onSelectionContextMenu:P,onSelectionStart:T,onSelectionEnd:D,onReconnect:Qf,onReconnectStart:Jf,onReconnectEnd:eh,onEdgeContextMenu:th,onEdgeDoubleClick:nh,onEdgeMouseEnter:rh,onEdgeMouseMove:oh,onEdgeMouseLeave:ih,reconnectRadius:ah,defaultMarkerColor:Tf,noDragClassName:ch,noWheelClassName:dh,noPanClassName:da,rfId:Ur,disableKeyboardA11y:ha,nodeExtent:Kr,viewport:Ch,onViewportChange:Mh,nodesDraggable:be}),(0,O.jsx)(K0,{onSelectionChange:V}),Uf,(0,O.jsx)(q0,{proOptions:hh,position:fh}),(0,O.jsx)(W0,{rfId:Ur,disableKeyboardA11y:ha})]})})}var Fc=mc(Sb),Cb=e=>e.domNode?.querySelector(".react-flow__edgelabel-renderer");function jc({children:e}){let t=le(Cb);return t?(0,dc.createPortal)(e,t):null}var NE=Ie.error014();function Mb({dimensions:e,lineWidth:t,variant:n,className:r}){return(0,O.jsx)("path",{strokeWidth:t,d:`M${e[0]/2} 0 V${e[1]} M0 ${e[1]/2} H${e[0]}`,className:pe(["react-flow__background-pattern",n,r])})}function Ib({radius:e,className:t}){return(0,O.jsx)("circle",{cx:e,cy:e,r:e,className:pe(["react-flow__background-pattern","dots",t])})}var Ke;(function(e){e.Lines="lines",e.Dots="dots",e.Cross="cross"})(Ke||(Ke={}));var Pb={[Ke.Dots]:1,[Ke.Lines]:1,[Ke.Cross]:6},Ab=e=>({transform:e.transform,patternId:`pattern-${e.rfId}`});function Wc({id:e,variant:t=Ke.Dots,gap:n=20,size:r,lineWidth:o=1,offset:i=0,color:a,bgColor:s,style:l,className:c,patternClassName:d}){let f=(0,R.useRef)(null),{transform:u,patternId:h}=le(Ab,he),p=r||Pb[t],y=t===Ke.Dots,x=t===Ke.Cross,b=Array.isArray(n)?n:[n,n],k=[b[0]*u[2]||1,b[1]*u[2]||1],m=p*u[2],g=Array.isArray(i)?i:[i,i],w=x?[m,m]:k,E=[g[0]*u[2]+w[0]/2,g[1]*u[2]+w[1]/2],_=`${h}${e||""}`;return(0,O.jsxs)("svg",{className:pe(["react-flow__background",c]),style:{...l,...Hr,"--xy-background-color-props":s,"--xy-background-pattern-color-props":a},ref:f,"data-testid":"rf__background",children:[(0,O.jsx)("pattern",{id:_,x:u[0]%k[0],y:u[1]%k[1],width:k[0],height:k[1],patternUnits:"userSpaceOnUse",patternTransform:`translate(-${E[0]},-${E[1]})`,children:y?(0,O.jsx)(Ib,{radius:m/2,className:d}):(0,O.jsx)(Mb,{dimensions:w,lineWidth:o,variant:t,className:d})}),(0,O.jsx)("rect",{x:"0",y:"0",width:"100%",height:"100%",fill:`url(#${_})`})]})}Wc.displayName="Background";var qc=(0,R.memo)(Wc);function Ob(){return(0,O.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 32",children:(0,O.jsx)("path",{d:"M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z"})})}function Rb(){return(0,O.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 5",children:(0,O.jsx)("path",{d:"M0 0h32v4.2H0z"})})}function zb(){return(0,O.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 32 30",children:(0,O.jsx)("path",{d:"M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z"})})}function Tb(){return(0,O.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,O.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z"})})}function Db(){return(0,O.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 25 32",children:(0,O.jsx)("path",{d:"M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z"})})}function Tr({children:e,className:t,...n}){return(0,O.jsx)("button",{type:"button",className:pe(["react-flow__controls-button",t]),...n,children:e})}var Lb=e=>({isInteractive:e.nodesDraggable||e.nodesConnectable||e.elementsSelectable,minZoomReached:e.transform[2]<=e.minZoom,maxZoomReached:e.transform[2]>=e.maxZoom,ariaLabelConfig:e.ariaLabelConfig});function Yc({style:e,showZoom:t=!0,showFitView:n=!0,showInteractive:r=!0,fitViewOptions:o,onZoomIn:i,onZoomOut:a,onFitView:s,onInteractiveChange:l,className:c,children:d,position:f="bottom-left",orientation:u="vertical","aria-label":h}){let p=fe(),{isInteractive:y,minZoomReached:x,maxZoomReached:b,ariaLabelConfig:k}=le(Lb,he),{zoomIn:m,zoomOut:g,fitView:w}=$n(),E=()=>{m(),i?.()},_=()=>{g(),a?.()},S=()=>{w(o),s?.()},I=()=>{p.setState({nodesDraggable:!y,nodesConnectable:!y,elementsSelectable:!y}),l?.(!y)};return(0,O.jsxs)($r,{className:pe(["react-flow__controls",u==="horizontal"?"horizontal":"vertical",c]),position:f,style:e,"data-testid":"rf__controls","aria-label":h??k["controls.ariaLabel"],children:[t&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(Tr,{onClick:E,className:"react-flow__controls-zoomin",title:k["controls.zoomIn.ariaLabel"],"aria-label":k["controls.zoomIn.ariaLabel"],disabled:b,children:(0,O.jsx)(Ob,{})}),(0,O.jsx)(Tr,{onClick:_,className:"react-flow__controls-zoomout",title:k["controls.zoomOut.ariaLabel"],"aria-label":k["controls.zoomOut.ariaLabel"],disabled:x,children:(0,O.jsx)(Rb,{})})]}),n&&(0,O.jsx)(Tr,{className:"react-flow__controls-fitview",onClick:S,title:k["controls.fitView.ariaLabel"],"aria-label":k["controls.fitView.ariaLabel"],children:(0,O.jsx)(zb,{})}),r&&(0,O.jsx)(Tr,{className:"react-flow__controls-interactive",onClick:I,title:k["controls.interactive.ariaLabel"],"aria-label":k["controls.interactive.ariaLabel"],children:y?(0,O.jsx)(Db,{}):(0,O.jsx)(Tb,{})}),d]})}Yc.displayName="Controls";var Gc=(0,R.memo)(Yc);function $b({id:e,x:t,y:n,width:r,height:o,style:i,color:a,strokeColor:s,strokeWidth:l,className:c,borderRadius:d,shapeRendering:f,selected:u,onClick:h}){let{background:p,backgroundColor:y}=i||{},x=a||p||y;return(0,O.jsx)("rect",{className:pe(["react-flow__minimap-node",{selected:u},c]),x:t,y:n,rx:d,ry:d,width:r,height:o,style:{fill:x,stroke:s,strokeWidth:l},shapeRendering:f,onClick:h?b=>h(b,e):void 0})}var Hb=(0,R.memo)($b),Vb=e=>e.nodes.map(t=>t.id),xi=e=>e instanceof Function?e:()=>e;function Bb({nodeStrokeColor:e,nodeColor:t,nodeClassName:n="",nodeBorderRadius:r=5,nodeStrokeWidth:o,nodeComponent:i=Hb,onClick:a}){let s=le(Vb,he),l=xi(t),c=xi(e),d=xi(n),f=typeof window>"u"||window.chrome?"crispEdges":"geometricPrecision";return(0,O.jsx)(O.Fragment,{children:s.map(u=>(0,O.jsx)(jb,{id:u,nodeColorFunc:l,nodeStrokeColorFunc:c,nodeClassNameFunc:d,nodeBorderRadius:r,nodeStrokeWidth:o,NodeComponent:i,onClick:a,shapeRendering:f},u))})}function Fb({id:e,nodeColorFunc:t,nodeStrokeColorFunc:n,nodeClassNameFunc:r,nodeBorderRadius:o,nodeStrokeWidth:i,shapeRendering:a,NodeComponent:s,onClick:l}){let{node:c,x:d,y:f,width:u,height:h}=le(p=>{let y=p.nodeLookup.get(e);if(!y)return{node:void 0,x:0,y:0,width:0,height:0};let x=y.internals.userNode,{x:b,y:k}=y.internals.positionAbsolute,{width:m,height:g}=Re(x);return{node:x,x:b,y:k,width:m,height:g}},he);return!c||c.hidden||!ni(c)?null:(0,O.jsx)(s,{x:d,y:f,width:u,height:h,style:c.style,selected:!!c.selected,className:r(c),color:t(c),borderRadius:o,strokeColor:n(c),strokeWidth:i,shapeRendering:a,onClick:l,id:c.id})}var jb=(0,R.memo)(Fb),Wb=(0,R.memo)(Bb),qb=200,Yb=150,Gb=e=>!e.hidden,Xb=e=>{let t={x:-e.transform[0]/e.transform[2],y:-e.transform[1]/e.transform[2],width:e.width/e.transform[2],height:e.height/e.transform[2]},n=!1;for(let r of e.nodeLookup.values())if(!r.hidden){n=!0;break}return{viewBB:t,boundingRect:n?Jo(rn(e.nodeLookup,{filter:Gb}),t):t,rfId:e.rfId,panZoom:e.panZoom,translateExtent:e.translateExtent,flowWidth:e.width,flowHeight:e.height,ariaLabelConfig:e.ariaLabelConfig}},cc=(e,t)=>e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height,Zb=(e,t)=>cc(e.viewBB,t.viewBB)&&cc(e.boundingRect,t.boundingRect)&&e.rfId===t.rfId&&e.panZoom===t.panZoom&&e.translateExtent===t.translateExtent&&e.flowWidth===t.flowWidth&&e.flowHeight===t.flowHeight&&e.ariaLabelConfig===t.ariaLabelConfig,Kb="react-flow__minimap-desc";function Xc({style:e,className:t,nodeStrokeColor:n,nodeColor:r,nodeClassName:o="",nodeBorderRadius:i=5,nodeStrokeWidth:a,nodeComponent:s,bgColor:l,maskColor:c,maskStrokeColor:d,maskStrokeWidth:f,position:u="bottom-right",onClick:h,onNodeClick:p,pannable:y=!1,zoomable:x=!1,ariaLabel:b,inversePan:k,zoomStep:m=1,offsetScale:g=5}){let w=fe(),E=(0,R.useRef)(null),{boundingRect:_,panZoom:S,viewBB:I,rfId:N,translateExtent:z,flowWidth:$,flowHeight:V,ariaLabelConfig:v}=le(Xb,Zb),C=e?.width??qb,M=e?.height??Yb,P=_.width/C,T=_.height/M,D=Math.max(P,T),F=D*C,B=D*M,q=g*D,J=_.x-(F-_.width)/2-q,G=_.y-(B-_.height)/2-q,ee=F+q*2,re=B+q*2,U=`${Kb}-${N}`,H=(0,R.useRef)(0),Y=(0,R.useRef)();H.current=D,(0,R.useEffect)(()=>{let oe=w.getState().panZoom;if(E.current&&oe)return Y.current=yl({domNode:E.current,panZoom:oe,getTransform:()=>w.getState().transform,getViewScale:()=>H.current}),()=>{Y.current?.destroy()}},[S]),(0,R.useEffect)(()=>{Y.current?.update({translateExtent:z,width:$,height:V,inversePan:k,pannable:y,zoomStep:m,zoomable:x})},[y,x,k,m,z,$,V]);let ne=h?oe=>{let[ie,ce]=Y.current?.pointer(oe)||[0,0];h(oe,{x:ie,y:ce})}:void 0,te=(0,R.useCallback)((oe,ie)=>{let ce=w.getState().nodeLookup.get(ie).internals.userNode;p?.(oe,ce)},[p]),Z=p?te:void 0,K=b??v["minimap.ariaLabel"];return(0,O.jsx)($r,{position:u,style:{...e,"--xy-minimap-background-color-props":typeof l=="string"?l:void 0,"--xy-minimap-mask-background-color-props":typeof c=="string"?c:void 0,"--xy-minimap-mask-stroke-color-props":typeof d=="string"?d:void 0,"--xy-minimap-mask-stroke-width-props":typeof f=="number"?f*D:void 0,"--xy-minimap-node-background-color-props":typeof r=="string"?r:void 0,"--xy-minimap-node-stroke-color-props":typeof n=="string"?n:void 0,"--xy-minimap-node-stroke-width-props":typeof a=="number"?a:void 0},className:pe(["react-flow__minimap",t]),"data-testid":"rf__minimap",children:(0,O.jsxs)("svg",{width:C,height:M,viewBox:`${J} ${G} ${ee} ${re}`,className:"react-flow__minimap-svg",role:"img","aria-labelledby":U,ref:E,onClick:ne,children:[K&&(0,O.jsx)("title",{id:U,children:K}),(0,O.jsx)(Wb,{onClick:Z,nodeColor:r,nodeStrokeColor:n,nodeBorderRadius:i,nodeClassName:o,nodeStrokeWidth:a,nodeComponent:s}),(0,O.jsx)("path",{className:"react-flow__minimap-mask",d:`M${J-q},${G-q}h${ee+q*2}v${re+q*2}h${-ee-q*2}z
        M${I.x},${I.y}h${I.width}v${I.height}h${-I.width}z`,fillRule:"evenodd",pointerEvents:"none"})]})})}Xc.displayName="MiniMap";var Zc=(0,R.memo)(Xc),Ub=e=>t=>e?`${Math.max(1/t.transform[2],1)}`:void 0,Qb={[bt.Line]:"right",[bt.Handle]:"bottom-right"};function Jb({nodeId:e,position:t,variant:n=bt.Handle,className:r,style:o=void 0,children:i,color:a,minWidth:s=10,minHeight:l=10,maxWidth:c=Number.MAX_VALUE,maxHeight:d=Number.MAX_VALUE,keepAspectRatio:f=!1,resizeDirection:u,autoScale:h=!0,shouldResize:p,onResizeStart:y,onResize:x,onResizeEnd:b}){let k=wc(),m=typeof e=="string"?e:k,g=fe(),w=(0,R.useRef)(null),E=n===bt.Handle,_=le((0,R.useCallback)(Ub(E&&h),[E,h]),he),S=(0,R.useRef)(null),I=t??Qb[n];(0,R.useEffect)(()=>{if(!(!w.current||!m))return S.current||(S.current=kl({domNode:w.current,nodeId:m,getStoreItems:()=>{let{nodeLookup:z,transform:$,snapGrid:V,snapToGrid:v,nodeOrigin:C,domNode:M}=g.getState();return{nodeLookup:z,transform:$,snapGrid:V,snapToGrid:v,nodeOrigin:C,paneDomNode:M}},onChange:(z,$)=>{let{triggerNodeChanges:V,nodeLookup:v,parentLookup:C,nodeOrigin:M}=g.getState(),P=[],T={x:z.x,y:z.y},D=v.get(m);if(D&&D.expandParent&&D.parentId){let F=D.origin??M,B=z.width??D.measured.width??0,q=z.height??D.measured.height??0,J={id:D.id,parentId:D.parentId,rect:{width:B,height:q,...ri({x:z.x??D.position.x,y:z.y??D.position.y},{width:B,height:q},D.parentId,v,F)}},G=Pr([J],v,C,M);P.push(...G),T.x=z.x?Math.max(F[0]*B,z.x):void 0,T.y=z.y?Math.max(F[1]*q,z.y):void 0}if(T.x!==void 0&&T.y!==void 0){let F={id:m,type:"position",position:{...T}};P.push(F)}if(z.width!==void 0&&z.height!==void 0){let B={id:m,type:"dimensions",resizing:!0,setAttributes:u?u==="horizontal"?"width":"height":!0,dimensions:{width:z.width,height:z.height}};P.push(B)}for(let F of $){let B={...F,type:"position"};P.push(B)}V(P)},onEnd:({width:z,height:$})=>{let V={id:m,type:"dimensions",resizing:!1,dimensions:{width:z,height:$}};g.getState().triggerNodeChanges([V])}})),S.current.update({controlPosition:I,boundaries:{minWidth:s,minHeight:l,maxWidth:c,maxHeight:d},keepAspectRatio:f,resizeDirection:u,onResizeStart:y,onResize:x,onResizeEnd:b,shouldResize:p}),()=>{S.current?.destroy()}},[I,s,l,c,d,f,y,x,b,p]);let N=I.split("-");return(0,O.jsx)("div",{className:pe(["react-flow__resize-control","nodrag",...N,n,r]),ref:w,style:{...o,scale:_,...a&&{[E?"backgroundColor":"borderColor"]:a}},children:i})}var SE=(0,R.memo)(Jb);var Wi=Ee(bf(),1);function ck(e,t){return Math.abs(e.x-t.x)<.5?`L${Ue(t.x)} ${Ue(t.y)}`:Math.abs(e.y-t.y)<.5?`L${Ue(t.x)} ${Ue(t.y)}`:`L${Ue(t.x)} ${Ue(e.y)} L${Ue(t.x)} ${Ue(t.y)}`}function Ue(e){return Math.round(e*10)/10}function vt(e,t){switch(t){case"l":return{x:e.x,y:e.y+e.h/2};case"r":return{x:e.x+e.w,y:e.y+e.h/2};case"t":return{x:e.x+e.w/2,y:e.y};case"b":return{x:e.x+e.w/2,y:e.y+e.h}}}function wt(e,t){switch(t){case"l":return{x:e.x-16,y:e.y};case"r":return{x:e.x+16,y:e.y};case"t":return{x:e.x,y:e.y-16};case"b":return{x:e.x,y:e.y+16}}}function vf(e,t){let n=e.x+e.w/2,r=e.y+e.h/2,o=t.x+t.w/2,i=t.y+t.h/2,a=o-n,s=i-r;return Math.abs(a)>(e.w+t.w)/2?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:Math.abs(s)>(e.h+t.h)/2?s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}:Math.abs(a)>=Math.abs(s)?a>=0?{source:"r",target:"l"}:{source:"l",target:"r"}:s>=0?{source:"b",target:"t"}:{source:"t",target:"b"}}function wf(e,t,n,r,o,i){if(i===r||i===o)return!1;let a=Math.min(e.x,t.x),s=Math.max(e.x,t.x),l=Math.min(e.y,t.y),c=Math.max(e.y,t.y);return!(s<n.x+5||a>n.x+n.w-5||c<n.y+5||l>n.y+n.h-5)}function ji(e,t,n,r){let o=0;for(let i=0;i<e.length-1;i++){let a=e[i],s=e[i+1];for(let l of t)wf(a,s,l.rect,n,r,l.id)&&o++}return o}function dk(e,t,n,r){for(let o=0;o<e.length-1;o++){let i=e[o],a=e[o+1];for(let s of t)if(wf(i,a,s.rect,n,r,s.id))return{box:s,index:o}}return null}function uk(e,t,n,r,o,i,a,s){let l=vt(n,o),c=vt(r,i),d=wt(l,o),f=wt(c,i),u=o==="r"||o==="l",h=dk(e,t,a,s),p=t.filter(g=>g.id!==a&&g.id!==s),y=[];if(!h)return null;let x=h.box.rect;if(u)for(let g of[x.y-10,x.y+x.h+10])y.push([l,d,{x:d.x,y:g},{x:f.x,y:g},f,c]);else for(let g of[x.x-10,x.x+x.w+10])y.push([l,d,{x:g,y:d.y},{x:g,y:f.y},f,c]);u&&(y.push([l,d,{x:d.x,y:Math.min(...p.map(g=>g.rect.y))-10},{x:f.x,y:Math.min(...p.map(g=>g.rect.y))-10},f,c]),y.push([l,d,{x:d.x,y:Math.max(...p.map(g=>g.rect.y+g.rect.h))+10},{x:f.x,y:Math.max(...p.map(g=>g.rect.y+g.rect.h))+10},f,c]));let b=null,k=Number.POSITIVE_INFINITY,m=Number.POSITIVE_INFINITY;for(let g of y){let w=ji(g,t,a,s),E=kf(g);(w<k||w===k&&E<m)&&(b=g,k=w,m=E)}return b?{points:b,hits:k}:null}function fk(e,t,n,r,o,i,a,s){let l=vt(e,r),c=vt(t,o),d=wt(l,r),f=wt(c,o),u=r==="r"||r==="l",h=g=>g==="r"||g==="b"?1:-1,p=n.filter(g=>g.id!==a&&g.id!==s),y=(i-1)*7,x=[];if(u){let g=new Set;for(let w of p)g.add(w.rect.y-10-y),g.add(w.rect.y+w.rect.h+10+y);g.add(Math.min(e.y,t.y)-30-y),g.add(Math.max(e.y+e.h,t.y+t.h)+30+y);for(let w of g)for(let E of[0,1,2]){let _=w+(w<Math.min(e.y,t.y)?-E:E)*7;x.push([l,d,{x:d.x,y:_},{x:f.x,y:_},f,c])}x.push([l,d,{x:d.x,y:(d.y+f.y)/2},{x:f.x,y:(d.y+f.y)/2},f,c])}else{let g=new Set;for(let w of p)g.add(w.rect.x-10-y),g.add(w.rect.x+w.rect.w+10+y);g.add(Math.min(e.x,t.x)-30-y),g.add(Math.max(e.x+e.w,t.x+t.w)+30+y);for(let w of g)for(let E of[0,1,2]){let _=w+(w<Math.min(e.x,t.x)?-E:E)*7;x.push([l,d,{x:_,y:d.y},{x:_,y:f.y},f,c])}x.push([l,d,{x:(d.x+f.x)/2,y:d.y},{x:(d.x+f.x)/2,y:f.y},f,c])}let b=x[0],k=Number.POSITIVE_INFINITY,m=Number.POSITIVE_INFINITY;for(let g of x){let w=ji(g,n,a,s),E=kf(g);(w<k||w===k&&E<m)&&(b=g,k=w,m=E)}return{points:b,hits:k}}function kf(e){let t=0;for(let n=0;n<e.length-1;n++)t+=Math.abs(e[n].x-e[n+1].x)+Math.abs(e[n].y-e[n+1].y);return t}function hk(e){let t=[];for(let r of e){let o=t[t.length-1];o&&Math.abs(o.x-r.x)<.6&&Math.abs(o.y-r.y)<.6||t.push(r)}if(t.length<2)return"";let n=`M${Ue(t[0].x)} ${Ue(t[0].y)}`;for(let r=1;r<t.length;r++)n+=ck(t[r-1],t[r]);return n}function _f(e,t){let n=[...t.entries()].map(([a,s])=>({id:a,rect:s})),r=new Map,o=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=vf(s,l),d=`${c.source}${c.target}`,f=(r.get(d)||0)+1;r.set(d,f),o.set(a.id,(f-1)%9+1)}let i=new Map;for(let a of e){let s=t.get(a.source),l=t.get(a.target);if(!s||!l)continue;let c=vf(s,l),d=o.get(a.id)||1,f=c.source,u=c.target,h=f==="r"||f==="l",p=s.x+s.w/2<=l.x+l.w/2?s:l,y=p===s?l:s,x=s.y+s.h/2<=l.y+l.h/2?s:l,b=x===s?l:s,k;if(h){let E=f==="r"?p:y,_=E===s?l:s,S=vt(E,f),I=vt(_,u),N=wt(S,f),z=wt(I,u),$=(N.x+z.x)/2;$=f==="r"?Math.max($,N.x+8,z.x+8):Math.min($,N.x-8,z.x-8),$+=(d-1)*7*(f==="r"?1:-1),k=[S,N,{x:$,y:N.y},{x:$,y:z.y},z,I]}else{let E=f==="b"?x:b,_=E===s?l:s,S=vt(E,f),I=vt(_,u),N=wt(S,f),z=wt(I,u),$=(N.y+z.y)/2;$=f==="b"?Math.max($,N.y+8,z.y+8):Math.min($,N.y-8,z.y-8),$+=(d-1)*7*(f==="b"?1:-1),k=[S,N,{x:N.x,y:$},{x:z.x,y:$},z,I]}let m=!1,g=ji(k,n,a.source,a.target);if(g>0){let E=uk(k,n,s,l,c.source,c.target,a.source,a.target);if(E&&E.hits<g&&(k=E.points,g=E.hits,m=!0),g>0){let _=fk(s,l,n,c.source,c.target,d,a.source,a.target);_.hits<g&&(k=_.points,g=_.hits,m=!0)}}let w=hk(k);w&&i.set(a.id,{path:w,sourceSide:c.source,targetSide:c.target,detour:m})}return i}var Gi=208,qr=52,qi=156,Ef=36;function Yi(e){return e?.meta?.isLayer?{w:qi,h:Ef}:e?.kind==="layer"?{w:qi,h:Ef}:{w:Gi,h:qr}}function Fn(e,t,n,r,o){return{id:e.id,type:"ariKind",position:{x:t,y:n},width:r.w,height:r.h,draggable:o.draggable,data:{node:e}}}var pk={import:"var(--ari-border-strong)",render:"var(--ari-k-component)",route:"var(--ari-k-route)",event:"var(--ari-k-route)",call:"var(--ari-k-function)",data:"var(--ari-k-data)",flow:"var(--ari-k-component)",serves:"var(--ari-k-data)",used:"var(--ari-k-db)",feeds:"var(--ari-k-data)"};function gk(e,t){let n=!!e.ai,r=t.highlight.size>0&&!(t.highlight.has(e.source)&&t.highlight.has(e.target)),o="var(--ari-border-strong)",i=pk[String(e.kind||"")]||o,a=n?"var(--ari-accent)":t.colorful===!1?o:i,s=Math.min(3,Math.max(.8,t.edgeWidth??1.35));return{id:e.id,source:e.source,target:e.target,type:"ariOrtho",animated:t.animated&&n,markerEnd:{type:"arrowclosed",width:6.5,height:6.5,color:a},style:{stroke:a,strokeWidth:s,opacity:r?.08:.85},data:{label:e.label,kind:e.kind}}}function mk(e){let t=e.match(/[MLA][^MLA]*/g)||[];if(t.length<2)return e;let n=a=>(a.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),r=a=>(Math.round(a*10)/10).toString(),o=[],i=null;for(let a of t){let s=n(a);if(a[0]==="M"){i={x:s[0],y:s[1]},o.push(`M${r(i.x)} ${r(i.y)}`);continue}if(a[0]==="A"){o.push(a),i={x:s[5]??i?.x??0,y:s[6]??i?.y??0};continue}let l={x:s[0],y:s[1]};i&&Math.abs(i.x-l.x)>.6&&Math.abs(i.y-l.y)>.6&&o.push(`L${r(l.x)} ${r(i.y)}`),o.push(`L${r(l.x)} ${r(l.y)}`),i=l}return o.join("")}function yk(e,t,n,r=9){if(n<=1||t<0)return e;let o=e.match(/[MLA][^MLA]*/g)||[];if(o.length<3)return e;let i=h=>(h.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a=(t-(n-1)/2)*r;if(!Math.abs(a))return e;let s=h=>(Math.round(h*10)/10).toString(),l={x:i(o[0])[0],y:i(o[0])[1]},c={x:i(o[1])[0],y:i(o[1])[1]},d={x:i(o[2])[0],y:i(o[2])[1]},f=Math.abs(l.y-c.y)<.5,u=[`M${s(l.x)} ${s(l.y)}`,`L${s(c.x)} ${s(c.y)}`];f?(u.push(`L${s(c.x)} ${s(c.y+a)}`),u.push(`L${s(d.x)} ${s(d.y+a)}`)):(u.push(`L${s(c.x+a)} ${s(c.y)}`),u.push(`L${s(d.x+a)} ${s(d.y)}`));for(let h=3;h<o.length;h++){let p=o[h];if(p[0]==="A"){u.push(p);continue}let y=i(p);u.push(`${p[0]}${s(y[0])} ${s(y[1])}`)}return u.join("")}function Xi(e,t,n,r){let o=new Map;for(let[f,u]of n)o.set(f,{x:u.x,y:u.y,w:u.w,h:u.h});let i=r.filter(f=>o.has(f.source)&&o.has(f.target)),a=_f(i,o),s=new Map;for(let f of i){let u=a.get(f.id);if(!u)continue;let h=`${f.source}`;s.has(h)||s.set(h,[]),s.get(h).push({id:f.id,target:f.target,path:u.path})}let l=new Map;for(let[,f]of s){if(f.length<2)continue;let u=y=>{let x=(y.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return x.length>=4?Math.abs(x[1]-x[3])<.5?x[2]:x[3]:0};f.sort((y,x)=>u(y.path)-u(x.path));let h=y=>{let x=(y.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return x.length<4?"?":Math.abs(x[1]-x[3])<.5?x[2]>x[0]?"r":"l":x[3]>x[1]?"b":"t"},p=new Map;for(let y of f){let x=h(y.path);p.has(x)||p.set(x,[]),p.get(x).push(y)}for(let[,y]of p)y.length<2||y.forEach((x,b)=>l.set(x.id,{index:b,count:y.length}))}let c=new Map(e.edges.map(f=>[f.id,f])),d=`${e.view}:${e.generatedAt||0}`;return i.map(f=>{let u=gk(c.get(f.id)||f,t),h=a.get(f.id),p=l.get(f.id),y=h?.path||"";if(h&&p){let x=yk(h.path,p.index,p.count);x&&Nf(x,o,f.source,f.target)<=Nf(y,o,f.source,f.target)&&(y=x)}return u.data={...u.data||{},path:y?mk(y):"",layoutKey:d},u})}function Nf(e,t,n,r){let o=e.match(/[MLA][^MLA]*/g)||[],i={x:0,y:0},a=0;for(let s of o){let l=(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(s[0]==="M"){i={x:l[0],y:l[1]};continue}if(s[0]==="A"){i={x:l[5]??i.x,y:l[6]??i.y};continue}let c={x:l[0],y:l[1]},d=Math.min(i.x,c.x),f=Math.max(i.x,c.x),u=Math.min(i.y,c.y),h=Math.max(i.y,c.y);for(let[p,y]of t)p===n||p===r||f>y.x+3&&d<y.x+y.w-3&&h>y.y+3&&u<y.y+y.h-3&&a++;i=c}return a}function xk(e,t){let n=["entry","ui","logic","data"],r=new Map,o=new Map;for(let u of e.nodes){if(u.meta?.isLayer||u.kind==="layer"){o.set(String(u.meta?.row||""),u);continue}let h=String(u.meta?.row||"logic");r.has(h)||r.set(h,[]),r.get(h).push(u)}let i=[],a=new Map,s=t.compact?18:26,l=t.compact?96:118,c=8;for(let u of n){let h=r.get(u)||[],p=o.get(u);if(p){let x=Yi(p);i.push(Fn(p,0,c+8,x,{draggable:t.draggable})),a.set(p.id,{x:0,y:c+8,w:x.w,h:x.h})}let y=qi+34;for(let x of h){let b=Yi(x);i.push(Fn(x,y,c,b,{draggable:t.draggable})),a.set(x.id,{x:y,y:c,w:b.w,h:b.h}),y+=b.w+s}c+=l}let d=new Set(i.map(u=>u.id)),f=Xi(e,t,a,e.edges.filter(u=>d.has(u.source)&&d.has(u.target)));return{nodes:i,edges:f,height:c}}function bk(e,t){let n=new Wi.default.graphlib.Graph({multigraph:!0,compound:!1}),r=t.density==="compact",o=t.direction==="RIGHT",i=r?74:112,a=r?26:40;n.setGraph({rankdir:t.direction,nodesep:a,ranksep:i,edgesep:20,marginx:24,marginy:24,ranker:"tight-tree",acyclicer:"greedy",align:"UL"}),n.setDefaultEdgeLabel(()=>({}));let s=new Map;for(let g of e.nodes){let w=Yi(g);s.set(g.id,w),n.setNode(g.id,{width:w.w,height:w.h})}for(let g of e.edges)if(!(!s.has(g.source)||!s.has(g.target)))try{n.setEdge(g.source,g.target,{},g.id)}catch{}try{Wi.default.layout(n)}catch{}let l=new Map,c=[];for(let g of e.nodes){let w=n.node(g.id),E=s.get(g.id)||{w:Gi,h:qr};if(!w||!Number.isFinite(w.x)){c.push({node:g,dim:E});continue}let _=o?w.x:w.y,S=Math.round(_/10);l.has(S)||l.set(S,[]),l.get(S).push({node:g,dim:E,center:o?w.y:w.x})}let d=new Map,f=[],u=[...l.keys()].sort((g,w)=>g-w),h=o?i:a,p=o?a:i,y=u.map(g=>{let w=l.get(g).sort((S,I)=>S.center-I.center),E=w.reduce((S,I)=>S+(o?I.dim.h:I.dim.w),0)+p*(w.length-1),_=Math.max(...w.map(S=>o?S.dim.w:S.dim.h));return{col:g,items:w,extent:E,depth:_}}),x=Math.max(0,...y.map(g=>g.extent)),b=0;for(let g of y){let E=(x-g.extent)/2;for(let _ of g.items){let S=o?g.depth:_.dim.w,I=o?_.dim.h:g.depth,N=o?b:E,z=o?E:b,$=o?b:E+(S-_.dim.w)/2,V=o?E+(I-_.dim.h)/2:b;d.set(_.node.id,{x:$,y:V,w:_.dim.w,h:_.dim.h}),f.push(Fn(_.node,$,V,_.dim,{draggable:t.draggable})),E+=(o?_.dim.h:_.dim.w)+p}b+=g.depth+h}let k=b;for(let g of c)d.set(g.node.id,{x:o?k:0,y:o?0:k,w:g.dim.w,h:g.dim.h}),f.push(Fn(g.node,o?k:0,o?0:k,g.dim,{draggable:t.draggable})),k+=(o?g.dim.w:g.dim.h)+p;let m=Xi(e,t,d,e.edges);return{nodes:f,edges:m,height:0}}function vk(e,t){let n=new Map;for(let c of e.nodes){let d=String(c.chain||c.meta?.chain||"\u4E3B\u6D41\u7A0B"),f=/@(\d+)$/.exec(String(c.id)),u=f?Number(f[1]):Number.MAX_SAFE_INTEGER;n.has(d)||n.set(d,[]),n.get(d).push({node:c,step:u})}let r=[],o=new Map,i=t.compact?44:62,a=t.compact?26:38,s=8;for(let[,c]of n){c.sort((f,u)=>f.step-u.step);let d=0;for(let f of c){let u={w:Gi,h:qr};r.push(Fn(f.node,d,s,u,{draggable:t.draggable})),o.set(f.node.id,{x:d,y:s,w:u.w,h:u.h}),d+=u.w+i}s+=qr+a}let l=Xi(e,t,o,e.edges);return{nodes:r,edges:l,height:s}}function Sf(e,t){let n=t.highlight??new Set,r={draggable:!0,animated:t.animate,highlight:n,compact:!!t.compact,colorful:t.colorful!==!1,edgeWidth:t.edgeWidth??1.35};return e.view==="overview"?xk(e,r):e.view==="flow"?vk(e,r):bk(e,{...r,direction:t.direction,density:t.density})}var Pe=Ee(require("react"),1);function Zi(e){if(!e.match(/-?\d+(?:\.\d+)?/g))return[];let n=e.match(/[MLA][^MLA]*/g)||[],r=[],o={x:0,y:0};for(let i of n){let a=(i.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),s=i[0];if(s==="M"||s==="L"){let l={x:a[0],y:a[1]};s==="L"&&r.push([o,l]),o=l}else s==="A"&&(o={x:a[5]??o.x,y:a[6]??o.y})}return r.filter(([i,a])=>Math.abs(i.x-a.x)<.5||Math.abs(i.y-a.y)<.5)}function wk(e,t,n){let[r,o]=e,[i,a]=t,s=Math.abs(r.y-o.y)<.5,l=Math.abs(i.y-a.y)<.5;if(s===l)return null;let[c,d]=s?[e,t]:[t,e],f=c[0].y,u=d[0].x,h=(p,y,x)=>p>Math.min(y,x)+n&&p<Math.max(y,x)-n;return!h(u,c[0].x,c[1].x)||!h(f,d[0].y,d[1].y)?null:{x:u,y:f}}function kk(e,t){if(!t.length||!Zi(e).length)return e;let r=5.5,o=e.match(/[MLA][^MLA]*/g)||[],i=c=>(c.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number),a="",s={x:0,y:0},l=c=>(Math.round(c*10)/10).toString();for(let c of o){let d=i(c),f=c[0];if(f==="M"){s={x:d[0],y:d[1]},a+=`M${l(s.x)} ${l(s.y)}`;continue}if(f==="A"){a+=c,s={x:d[5]??s.x,y:d[6]??s.y};continue}let u={x:d[0],y:d[1]},p=Math.abs(s.y-u.y)<.5?t.filter(x=>Math.abs(x.y-s.y)<.5&&x.x>Math.min(s.x,u.x)+r+2&&x.x<Math.max(s.x,u.x)-r-2).sort((x,b)=>(x.x-b.x)*Math.sign(u.x-s.x)):[];if(!p.length){a+=`L${l(u.x)} ${l(u.y)}`,s=u;continue}let y=s;for(let x of p){let b=Math.sign(u.x-s.x)||1,k={x:x.x-r*b,y:x.y},m={x:x.x+r*b,y:x.y};a+=`L${l(k.x)} ${l(k.y)}`,a+=`A${r} ${r} 0 0 1 ${l(m.x)} ${l(m.y)}`,y=m}a+=`L${l(u.x)} ${l(u.y)}`,s=u}return a}function _k(e){let{id:t,data:n,style:r,markerEnd:o,label:i}=e,a=n?.path||e.path||"",s=n?.layoutKey||"",[l,c]=Pe.useState(""),[d,f]=Pe.useState([]);if(Pe.useEffect(()=>{if(!a)return;let h=globalThis.__ariEdgePaths||=new Map;globalThis.__ariEdgeKey!==s&&(h.clear(),globalThis.__ariEdgeKey=s),h.set(t,a);let p=[...h.keys()].sort(),y=[];for(let g of p){if(g===t)break;let w=h.get(g);w&&y.push(w)}let x=Zi(a),b=[];for(let g of y)for(let w of Zi(g))for(let E of x){let _=wk(E,w,7);_&&b.push(_)}let k=[];for(let g of b)k.some(w=>Math.abs(w.x-g.x)<3&&Math.abs(w.y-g.y)<3)||k.push(g);k.length>20&&(k.length=20);let m=`${s}|${k.map(g=>`${Math.round(g.x)},${Math.round(g.y)}`).join("|")}`;m!==l&&(c(m),f(k))},[a,t,s,l]),!a){let h=e.sourceX??0,p=e.sourceY??0,y=e.targetX??h+40,x=e.targetY??p;return Pe.createElement(Vt,{id:t,path:`M${h} ${p} L${y} ${x}`,style:r,markerEnd:o,interactionWidth:14})}let u=kk(a,d);return Pe.createElement(Pe.Fragment,null,Pe.createElement(Vt,{id:t,path:u,style:r,markerEnd:o,interactionWidth:14}),i?Pe.createElement(jc,null,Pe.createElement("div",{className:"ari-edge-label",style:{transform:`translate(-50%, -50%) translate(${n?.labelX??0}px, ${n?.labelY??0}px)`}},i)):null)}var Cf={ariOrtho:_k};var Ek=ae.memo(function(t){let{data:n,selected:r}=t,o=n.node||{},i=!!(o.meta&&o.meta.isLayer)||o.kind==="layer",a=ft[o.kind]||"var(--ari-k-function)";return ae.createElement("div",{className:"ari-node","data-selected":r?"1":"0","data-dim":n.dim?"1":void 0,"data-focus":n.focus?"1":void 0,"data-layer":i?"1":void 0,style:{"--ari-kind":a},title:o.sub?`${o.label}
${o.sub}`:o.label},ae.createElement("span",{className:"ari-node-bar"}),ae.createElement("div",{className:"ari-node-body"},ae.createElement("div",{className:"ari-node-top"},ae.createElement("span",{className:"ari-node-label"},o.label),o.ai?ae.createElement("span",{className:"ari-node-ai"},"AI"):null),o.sub?ae.createElement("span",{className:"ari-node-sub"},o.sub):null),ae.createElement(dt,{id:"l",type:"target",position:X.Left,className:"ari-handle",style:Yr,isConnectable:!1}),ae.createElement(dt,{id:"r",type:"source",position:X.Right,className:"ari-handle",style:Yr,isConnectable:!1}),ae.createElement(dt,{id:"t",type:"target",position:X.Top,className:"ari-handle",style:Yr,isConnectable:!1}),ae.createElement(dt,{id:"b",type:"source",position:X.Bottom,className:"ari-handle",style:Yr,isConnectable:!1}))}),Nk={ariKind:Ek},Sk={type:"ariOrtho"},Yr={width:1,height:1,minWidth:1,minHeight:1,opacity:0,border:"none",background:"transparent",pointerEvents:"none"};function Ck(e,t,n){let r=new Set([n]);for(let o of t)o.source===n?r.add(o.target):o.target===n&&r.add(o.source);return r}function Mk(e){let{graph:t,direction:n,density:r,animate:o,colorful:i,edgeWidth:a,selectedId:s,highlight:l,highlightKey:c,onSelect:d}=e,{fitView:f}=$n(),[u,h]=ae.useState([]),[p,y]=ae.useState([]),x=`${t.view}:${t.generatedAt||0}:${t.nodes.length}:${t.edges.length}:${n}:${r}:${i}:${a}`;ae.useEffect(()=>{let _=typeof performance<"u"?performance.now():Date.now(),S=Sf(t,{direction:n,density:r,animate:o,colorful:i,edgeWidth:a,highlight:new Set});h(S.nodes),y(S.edges);let I=(typeof performance<"u"?performance.now():Date.now())-_;try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:"perf:layout",error:`${t.view} nodes=${S.nodes.length} edges=${S.edges.length} layout=${I.toFixed(1)}ms`})}).catch(()=>{})}catch{}let N=setTimeout(()=>{try{f({padding:.12,duration:o?240:0,maxZoom:1.1})}catch{}},50);return()=>clearTimeout(N)},[x]),ae.useEffect(()=>{globalThis.__ariEdgePaths=new Map},[x]);let b=ae.useMemo(()=>c?l.size?{ids:l,key:`h:${c}`}:null:s?{ids:Ck(u,p,s),key:`s:${s}`}:null,[s,c,l,u,p]),k=ae.useMemo(()=>u.map(_=>{let S=b?b.ids.has(_.id):!0,I=b?!S:!1,N=_.id===s,z=!!_.data?.dim,$=!!_.data?.focus;return z===I&&$===S&&!!_.selected===N?_:{..._,selected:N,data:{..._.data,dim:I,focus:S}}}),[u,s,b]),m=ae.useMemo(()=>b?p.map(_=>{let S=b.ids.has(_.source)&&b.ids.has(_.target);return{..._,zIndex:S?2:0,style:S?{..._.style||{},opacity:1,strokeWidth:1.8}:{..._.style||{},opacity:.07}}}):p.some(_=>_.zIndex!==void 0)?p.map(_=>{let S={..._};return delete S.zIndex,S}):p,[p,b]),g=ae.useCallback(_=>h(S=>vi(_,S)),[]),w=ae.useCallback((_,S)=>d(S.data?.node),[d]),E=ae.useCallback(()=>d(null),[d]);return ae.createElement(Fc,{nodes:k,edges:m,nodeTypes:Nk,edgeTypes:Cf,onNodesChange:g,onNodeClick:w,onPaneClick:E,nodesDraggable:!0,nodesConnectable:!1,elementsSelectable:!0,onlyRenderVisibleElements:!0,fitView:!0,minZoom:.12,maxZoom:1.8,proOptions:{hideAttribution:!0},defaultEdgeOptions:Sk},ae.createElement(qc,{variant:Ke.Dots,gap:20,size:1,color:"var(--ari-border)"}),ae.createElement(Gc,{showInteractive:!1,position:"bottom-right"}),ae.createElement(Zc,{pannable:!0,zoomable:!0,position:"bottom-left",maskColor:"color-mix(in srgb, var(--ari-bg) 72%, transparent)",style:{width:132,height:88},nodeColor:_=>{let S=_?.data?.node||{};return ft[S.kind]||"var(--ari-text-3)"}}))}var Ik=ae.memo(Mk,(e,t)=>e.graph===t.graph&&e.selectedId===t.selectedId&&e.highlightKey===t.highlightKey&&e.highlight===t.highlight&&e.direction===t.direction&&e.density===t.density&&e.animate===t.animate&&e.compact===t.compact);function Ki(e){return ae.createElement(ki,null,ae.createElement(Ik,{...e}))}var Pk={route:"kindRoute",entry:"kindEntry",component:"kindComponent",function:"kindFunction",handler:"kindHandler",event:"kindEvent",module:"kindModule",data:"kindData",api:"kindApi",db:"kindDb",env:"kindEnv",layer:"kindLayer",placeholder:"kindPlaceholder",note:"kindNote"};function jn(e,t){let n=Pk[t];return n?e(n):t}function Gr(e){let t=String(e.status?.phase||"idle"),n=!["idle","error","ready"].includes(t),r=t==="error"?"error":n?"busy":t==="ready"?"ok":"idle",o=Number(e.status?.total||0),i=Number(e.status?.done||0),a=String(e.status?.message||""),s=t==="error"?e.tr("statusError"):n?`${e.tr("statusRunning")}${o?` ${i}/${o}`:""}`:t==="ready"?`${e.tr("statusDone")} \xB7 ${e.status?.memoryFiles||o||0} ${e.tr("statusFiles")}`:e.tr("statusIdle");return A.createElement("span",{className:"ari-pill","data-tone":r,title:a||s},A.createElement("span",{className:"ari-dot","data-pulse":n?"1":"0"}),s,n&&o>0?A.createElement(Na,{value:i/Math.max(1,o)}):null)}function Ak(e){let[t,n]=A.useState("");return A.createElement("div",{style:{display:"flex",gap:8,width:"100%",maxWidth:520}},A.createElement("input",{className:"ari-input",value:t,placeholder:e.tr("pathPlaceholder"),onChange:r=>n(r.target.value),onKeyDown:r=>{r.key==="Enter"&&t.trim()&&e.onPick(t.trim())}}),A.createElement(de,{variant:"primary",onClick:()=>t.trim()&&e.onPick(t.trim())},e.tr("scanNow")))}function Ok({nodes:e,tr:t}){let n=A.useMemo(()=>{let r=new Map;for(let o of e)o.meta?.isLayer||r.set(o.kind,(r.get(o.kind)||0)+1);return[...r.entries()].sort((o,i)=>i[1]-o[1]).slice(0,6)},[e]);return n.length===0?null:A.createElement("div",{className:"ari-legend"},n.map(([r,o])=>A.createElement("span",{className:"ari-legend-item",key:r,style:{color:ft[r]||"var(--ari-text-3)"}},A.createElement("span",{className:"ari-legend-swatch"}),A.createElement("span",{style:{color:"var(--ari-text-3)"}},jn(t,r)," \xB7 ",o))))}function Ui(e){let{state:t,actions:n,tr:r}=e,o=t.snapshot,i=t.graphs.overview,a=t.aiText["view:overview"]||i?.overviewText||i?.viewSummary||"",s=!!(i?.overviewText||i?.viewSummary),[l,c]=A.useState(!1);if(!o)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}));if(!o.active)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint"),action:A.createElement(Ak,{tr:r,onPick:n.activate})}));if(!i)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("statusRunning"),hint:r("emptyNoFactsHint")}));if(i.empty)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:A.createElement(de,{variant:"primary",icon:A.createElement(nt,null),onClick:n.scan},r("scanNow"))}));let d=i.nodes||[],f=o.summary,u=f?.counts||{},h=f?.stack||[],p=i.metrics||{},y=d.filter(g=>g.kind==="route"||g.kind==="entry").slice(0,7),x=d.filter(g=>g.meta&&g.meta.inDegree!==void 0).sort((g,w)=>Number(w.meta.inDegree)-Number(g.meta.inDegree)).slice(0,6),b=d.filter(g=>["api","db","data","env"].includes(g.kind)).slice(0,5),k=A.useMemo(()=>{let g=[];y.length&&g.push(`\u5165\u53E3\uFF1A${y.slice(0,3).map(E=>E.label).join("\u3001")}`);let w=d.filter(E=>E.kind==="component").slice(0,4);return w.length&&g.push(`\u754C\u9762\uFF1A${w.map(E=>E.label).join("\u3001")}`),x.length&&g.push(`\u67A2\u7EBD\uFF1A${x.slice(0,3).map(E=>E.label).join("\u3001")}`),b.length&&g.push(`\u6570\u636E\uFF1A${b.slice(0,3).map(E=>E.label).join("\u3001")}`),g},[d.length]),m=async()=>{c(!0);try{await n.interpret({view:"overview"})}finally{c(!1)}};return A.createElement("div",{className:"ari-scroll"},A.createElement("div",{className:"ari-cards"},A.createElement(St,{span:8,title:r("projectCard"),sub:o.active.name,actions:A.createElement(A.Fragment,null,A.createElement(de,{icon:A.createElement(nt,null),onClick:n.scan,title:r("refresh")},r("rescan")))},A.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0}},A.createElement("span",{className:"ari-logo",style:{width:34,height:34,borderRadius:10}},A.createElement(Le,{size:20,active:!0})),A.createElement("div",{style:{display:"flex",flexDirection:"column",gap:3,minWidth:0}},A.createElement("div",{style:{fontSize:15,fontWeight:600,letterSpacing:"-0.01em"}},f?.name||o.active.name),A.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:o.active.root},o.active.root))),A.createElement("div",{className:"ari-chips"},h.length>0?h.map(g=>A.createElement(Se,{key:g.name},g.name)):A.createElement(Se,null,"\u672A\u8BC6\u522B\u6280\u672F\u6808")),A.createElement("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:11.5,color:"var(--ari-text-3)"}},A.createElement("span",null,"\u626B\u63CF\u4E8E ",f?.scannedAt?new Date(f.scannedAt).toLocaleString():"\u2014"),A.createElement("span",null,"\u8017\u65F6 ",f?.durationMs?`${(f.durationMs/1e3).toFixed(1)}s`:"\u2014"),A.createElement("span",null,"\u5F15\u64CE TS \xB7 ",f?.engine?.py||"off"),f?.engine?.truncated?A.createElement("span",{style:{color:"var(--ari-k-db)"}},"\u5DF2\u6309\u89C4\u6A21\u4E0A\u9650\u88C1\u526A"):null)),A.createElement(St,{span:4,title:r("scaleCard"),sub:`${Object.keys(u).length} \u9879\u6307\u6807`},A.createElement("div",{className:"ari-metrics"},A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.files??0),A.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.loc??0),A.createElement("span",{className:"ari-metric-label"},"\u884C\u6570")),A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.components??0),A.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.routes??0),A.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531")),A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.functions??0),A.createElement("span",{className:"ari-metric-label"},"\u51FD\u6570")),A.createElement("div",{className:"ari-metric"},A.createElement("span",{className:"ari-metric-num"},u.requests??0),A.createElement("span",{className:"ari-metric-label"},"\u8BF7\u6C42\u70B9")))),A.createElement(St,{span:7,title:r("entryCard"),sub:r("entryHint")},y.length>0?A.createElement("div",{className:"ari-list"},y.map(g=>A.createElement("div",{className:"ari-list-row",key:g.id,onClick:()=>n.selectNode(g.id)},A.createElement("span",{className:"ari-legend-swatch",style:{color:ft[g.kind]||"var(--ari-text-3)",width:6,height:6,borderRadius:3}}),A.createElement("div",{className:"ari-list-main"},A.createElement("span",{className:"ari-list-title"},g.label),A.createElement("span",{className:"ari-list-sub ari-mono"},g.file,g.line?`:${g.line}`:""))))):A.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),A.createElement(St,{span:5,title:r("hubCard"),sub:r("hubHint")},x.length>0?A.createElement("div",{className:"ari-list"},x.map(g=>A.createElement("div",{className:"ari-list-row",key:g.id,onClick:()=>n.selectNode(g.id)},A.createElement("div",{className:"ari-list-main"},A.createElement("span",{className:"ari-list-title"},g.label),A.createElement("span",{className:"ari-list-sub ari-mono"},g.file)),A.createElement("span",{className:"ari-num"},"\u88AB\u5F15 ",String(g.meta?.inDegree??0))))):A.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),A.createElement(St,{span:12,title:r("orderCard"),sub:s?r("aiSaved"):a?"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u843D\u76D8":"",actions:A.createElement(de,{icon:A.createElement(Nt,null),disabled:l,onClick:m},r(l?"interpreting":"interpret"))},a?A.createElement(qe,{text:a}):k.length>0?A.createElement("ol",{style:{margin:0,paddingLeft:20,display:"flex",flexDirection:"column",gap:6,fontSize:12.5,lineHeight:1.6,color:"var(--ari-text-2)"}},k.map((g,w)=>A.createElement("li",{key:w},g))):A.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")})),A.createElement(St,{span:12,title:r("mapCard"),sub:r("mapHint"),flat:!0},A.createElement("div",{style:{height:e.compact?340:460,border:"0.5px solid var(--ari-border)",borderRadius:12,overflow:"hidden",background:"var(--ari-bg)"}},A.createElement(Ki,{graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,selectedId:t.node?.id||null,highlight:new Set,highlightKey:"",onSelect:g=>n.selectNode(g?.id||null),compact:e.compact})))))}function Qi(e){let{state:t,actions:n,tr:r,view:o}=e,i=t.graphs[o],[a,s]=A.useState(""),[l,c]=A.useState(0),[d,f]=A.useState(!1);A.useEffect(()=>{if(!t.snapshot?.active)return;let m=String(t.snapshot.status?.phase||"idle");["idle","ready","error"].includes(m)&&n.loadView(o)},[o,t.snapshot?.active?.root,t.snapshot?.revision,t.snapshot?.status?.phase]);let u=A.useMemo(()=>{let m=a.trim().toLowerCase();if(!m||!i)return[];let g=new Set;for(let w of i.nodes)(String(w.label).toLowerCase().includes(m)||String(w.id).toLowerCase().includes(m)||String(w.file||"").toLowerCase().includes(m))&&g.add(w.id);for(let w of i.edges)g.has(w.source)?g.add(w.target):g.has(w.target)&&g.add(w.source);return[...g].sort()},[a,i]),h=u.join("|"),p=A.useMemo(()=>new Set(u),[h]),y=a.trim(),x=y?u.length:0;if(!i){let m=String(t.snapshot?.status?.phase||"idle"),g=!["idle","ready","error"].includes(m);return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r(g?"statusRunning":"emptyNoFacts"),hint:g?String(t.snapshot?.status?.message||r("emptyNoFactsHint")):r("emptyNoFactsHint"),action:g?void 0:A.createElement(de,{variant:"primary",icon:A.createElement(nt,null),onClick:n.scan},r("scanNow"))}))}if(i.empty)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("emptyNoFacts"),hint:r("emptyNoFactsHint"),action:A.createElement(de,{variant:"primary",icon:A.createElement(nt,null),onClick:n.scan},r("scanNow"))}));if((i.nodes||[]).length===0)return A.createElement("div",{className:"ari-scroll"},A.createElement(Ce,{title:r("emptyView"),hint:r("emptyViewHint")}));let b=t.aiText[`view:${o}`]||i.viewSummary||"",k=async()=>{f(!0);try{await n.interpret({view:o})}finally{f(!1)}};return A.createElement("div",{className:"ari-graph"},A.createElement("div",{className:"ari-graph-toolbar"},A.createElement("span",{className:"ari-graph-sub",title:i.subtitle},i.subtitle||""," \xB7 ",(i.nodes||[]).length," ",r("nodesCount")," / ",(i.edges||[]).length," ",r("edgesCount")),A.createElement("div",{className:"ari-spacer"}),i.view==="logic"||i.view==="flow"?A.createElement(Ok,{nodes:i.nodes,tr:r}):null,A.createElement("label",{className:"ari-search"},A.createElement(Ea,null),A.createElement("input",{value:a,placeholder:r("search"),onChange:m=>s(m.target.value)}),y?A.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",whiteSpace:"nowrap"}},x>0?`${x} \u547D\u4E2D`:"\u65E0\u5339\u914D"):null),y?A.createElement("button",{type:"button",className:"ari-btn","data-variant":"ghost",onClick:()=>s("")},r("cancel")):null,A.createElement(He,{title:r("fit"),onClick:()=>c(m=>m+1)},A.createElement(wa,null)),A.createElement(de,{icon:A.createElement(Nt,null),disabled:d||t.snapshot?.settings?.ai?.enabled===!1,onClick:k},r(d?"interpreting":"interpret"))),A.createElement("div",{className:"ari-canvas"},A.createElement(Ki,{key:l,graph:i,direction:t.snapshot?.settings?.layout?.direction||"RIGHT",density:t.snapshot?.settings?.layout?.density||"comfortable",animate:t.snapshot?.settings?.layout?.animate!==!1,colorful:t.snapshot?.settings?.layout?.colorfulEdges!==!1,edgeWidth:t.snapshot?.settings?.layout?.edgeWidth??1.35,selectedId:t.node?.id||null,highlight:p,highlightKey:h,onSelect:m=>n.selectNode(m?.id||null),compact:e.compact})),d?A.createElement("div",{className:"ari-ai-panel"},A.createElement("div",{className:"ari-section-title"},r("aiCard")),A.createElement("div",{className:"ari-note-pending"},A.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09")):b?A.createElement("div",{className:"ari-ai-panel"},A.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("aiCard"),A.createElement("span",{style:{flex:1}}),A.createElement("span",{style:{fontSize:10.5,color:"var(--ari-text-3)",fontWeight:400}},i.viewSummary?"\u5DF2\u4FDD\u5B58\u5230 overlay.json":"\u672C\u6B21\u4F1A\u8BDD\u751F\u6210 \xB7 \u672A\u4FDD\u5B58")),A.createElement(qe,{text:b,compact:!0})):null)}function Ji(e){let{state:t,tr:n}=e,r=t.snapshot?.catalog||[],o=t.snapshot?.views||["overview","interaction","logic","flow","data"],i=a=>{let s=r.find(c=>c.id===a),l=`view${a.charAt(0).toUpperCase()}${a.slice(1)}`;return s?.title||n(l)};return A.createElement("div",{className:"ari-tabs",role:"tablist"},o.map(a=>{let s=jt[a]||jt.overview,c=t.graphs[a]?.nodes?.length??r.find(d=>d.id===a)?.count;return A.createElement("button",{key:a,type:"button",role:"tab","aria-selected":t.activeView===a,className:"ari-tab","data-active":t.activeView===a?"1":"0",onClick:()=>e.onPick(a)},A.createElement(s,{size:14}),i(a),c?A.createElement("span",{className:"ari-tab-badge"},c):null)}))}function ea(e){let{detail:t,loading:n,tr:r,actions:o}=e,[i,a]=j.useState(null),[s,l]=j.useState(!1),[c,d]=j.useState(!1),[f,u]=j.useState(!1);if(j.useEffect(()=>{a(null),d(!1),u(!1)},[t?.id]),n)return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},r("statusRunning"))),j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(Qr,null))));if(!t)return null;let h=t.stats||{},p=t.note?.text||"",y=typeof i=="string"?i:p,x=i!==null&&i!==p,b=()=>{o.saveNote(t.id,y),a(null),d(!1),u(!1)},k=()=>{a(null),d(!1),u(!1)},m=async()=>{l(!0);try{let g=await o.interpret({nodeId:t.id});g&&(a(g),d(!0))}finally{l(!1)}};return j.createElement("aside",{className:"ari-detail"},j.createElement("div",{className:"ari-detail-head"},j.createElement("div",{className:"ari-detail-title"},j.createElement("span",{className:"ari-detail-name"},t.name),j.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}},j.createElement(Se,null,jn(r,t.kind)),t.file?j.createElement("span",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.file,":",t.line):null)),j.createElement("div",{style:{display:"flex",gap:2}},t.file?j.createElement(He,{title:r("openFile"),onClick:()=>o.openFile(t.file,t.line)},j.createElement(gn,null)):null,t.file?j.createElement(He,{title:r("copyPath"),onClick:()=>o.copy(`${t.file}${t.line?":"+t.line:""}`)},j.createElement(_a,null)):null,j.createElement(He,{title:r("close"),onClick:e.onClose},j.createElement(Qr,null)))),j.createElement("div",{className:"ari-detail-body"},Object.keys(h).length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailOverview")),j.createElement("dl",{className:"ari-kv"},h.loc?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u884C\u6570"),j.createElement("dd",null,String(h.loc))):null,h.symbols!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u7B26\u53F7"),j.createElement("dd",null,String(h.symbols))):null,h.exports!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,r("detailExports")),j.createElement("dd",null,String(h.exports))):null,h.in!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u88AB\u5F15\u7528"),j.createElement("dd",null,String(h.in))):null,h.out!==void 0?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u4F9D\u8D56"),j.createElement("dd",null,String(h.out))):null,h.role?j.createElement(j.Fragment,null,j.createElement("dt",null,"\u89D2\u8272"),j.createElement("dd",null,String(h.role))):null)),j.createElement("section",null,j.createElement("div",{className:"ari-section-title",style:{display:"flex",alignItems:"center"}},r("detailNote"),j.createElement("span",{style:{flex:1}}),f?null:j.createElement(de,{variant:"ghost",icon:j.createElement(ka,{size:13}),onClick:()=>{a(y),u(!0)}},r("edit")),j.createElement(de,{variant:"ghost",icon:j.createElement(Nt,{size:13}),disabled:s,onClick:m},r(s?"interpreting":"interpret"))),f?j.createElement(j.Fragment,null,j.createElement("textarea",{className:"ari-textarea",value:y,placeholder:r("detailNoteHint"),onChange:g=>a(g.target.value),rows:8,autoFocus:!0}),j.createElement("div",{style:{display:"flex",gap:6,marginTop:6,alignItems:"center"}},j.createElement(de,{variant:"primary",onClick:b},r("save")),j.createElement(de,{variant:"ghost",onClick:k},r("cancel")),j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"\u652F\u6301 Markdown"))):s?j.createElement("div",{className:"ari-note-pending"},j.createElement("span",{className:"ari-spinner"}),r("interpreting"),"\uFF08\u7B2C\u4E00\u6B21\u4F1A\u8DF3\u8FC7\u4E0D\u652F\u6301\u7684\u6A21\u578B\uFF0C\u53EF\u80FD\u8981\u5341\u51E0\u79D2\uFF09"):j.createElement(j.Fragment,null,y.trim()?j.createElement(qe,{text:y,compact:!0}):j.createElement("div",{className:"ari-note-empty"},r("detailNoteHint")),x?j.createElement("div",{style:{display:"flex",gap:6,marginTop:8,alignItems:"center",flexWrap:"wrap"}},j.createElement(de,{variant:"primary",onClick:b},r("save")),j.createElement(de,{variant:"ghost",onClick:k},r("cancel")),c?j.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},"AI \u5EFA\u8BAE \xB7 \u4FDD\u5B58\u540E\u624D\u4F1A\u5199\u5165 overlay.json"):null):null)),t.symbols.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSymbols")," \xB7 ",t.symbols.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.symbols.slice(0,40).map(g=>j.createElement(Se,{key:`${g.kind}:${g.name}`,title:`${g.kind} \xB7 ${g.line}`},g.name)))),t.imports.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailDeps")," \xB7 ",t.imports.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.imports.slice(0,24).map(g=>j.createElement(Se,{key:g,onClick:()=>o.copy(g),title:g},g)))),t.importers.length>0&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailImporters")," \xB7 ",t.importers.length),j.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:5}},t.importers.slice(0,24).map(g=>j.createElement(Se,{key:g,onClick:()=>o.copy(g),title:g},g.split("/").pop())))),t.snippet&&j.createElement("section",null,j.createElement("div",{className:"ari-section-title"},r("detailSnippet")),j.createElement("pre",{className:"ari-snippet"},t.snippet))))}var ta={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"\u9879\u76EE\u7ED3\u6784\u56FE\u4E0E AI \u89E3\u8BFB",viewOverview:"\u603B\u89C8",viewInteraction:"\u4EA4\u4E92\u5C42",viewLogic:"\u4EE3\u7801\u903B\u8F91",viewFlow:"\u6D41\u7A0B",viewData:"\u6570\u636E\u6D41",refresh:"\u91CD\u65B0\u5206\u6790",analyzing:"\u5206\u6790\u4E2D",ready:"\u5DF2\u5206\u6790",idle:"\u672A\u5206\u6790",failed:"\u5206\u6790\u5931\u8D25",scanning:"\u6B63\u5728\u626B\u63CF",loadCached:"\u5DF2\u8F7D\u5165\u4E0A\u6B21\u5206\u6790",fit:"\u9002\u914D\u89C6\u56FE",search:"\u641C\u7D22\u8282\u70B9",openFull:"\u5728\u5B8C\u6574\u9875\u9762\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236",interpret:"AI \u89E3\u8BFB",interpreting:"\u89E3\u8BFB\u4E2D\u2026",save:"\u4FDD\u5B58",cancel:"\u53D6\u6D88",close:"\u5173\u95ED",edit:"\u7F16\u8F91",scanNow:"\u5F00\u59CB\u5206\u6790",rescan:"\u91CD\u65B0\u626B\u63CF",openNode:"\u67E5\u770B\u8BE6\u60C5",chooseProject:"\u9009\u62E9\u9879\u76EE",projectCard:"\u9879\u76EE",scaleCard:"\u89C4\u6A21",entryCard:"\u5165\u53E3",entryHint:"\u8BF7\u6C42\u4ECE\u8FD9\u4E9B\u5730\u65B9\u8FDB\u5165\u7CFB\u7EDF",hubCard:"\u67A2\u7EBD",hubHint:"\u88AB\u5F15\u7528\u6700\u591A\u3001\u7B26\u53F7\u6700\u591A\u7684\u6A21\u5757",orderCard:"\u9605\u8BFB\u987A\u5E8F",mapCard:"\u7ED3\u6784\u5730\u56FE",mapHint:"\u70B9\u51FB\u8282\u70B9\u67E5\u770B\u8BE6\u60C5\uFF0C\u6EDA\u8F6E\u7F29\u653E\uFF0C\u62D6\u62FD\u5E73\u79FB",aiCard:"AI \u89E3\u8BFB",aiEmpty:"\u8FD8\u6CA1\u6709\u89E3\u8BFB\u3002\u70B9\u4E0A\u9762\u7684\u6309\u94AE\u8BA9\u5F53\u524D\u6A21\u578B\u8BFB\u4E00\u904D\u8FD9\u5F20\u56FE\u3002",aiSaved:"\u89E3\u8BFB\u5DF2\u5199\u5165 overlay.json\uFF0C\u4E0B\u6B21\u6253\u5F00\u8FD8\u5728\u3002",emptyNoProject:"\u8FD8\u6CA1\u6709\u9009\u62E9\u8981\u5206\u6790\u7684\u9879\u76EE",emptyNoProjectHint:"Ariadne \u4F1A\u81EA\u52A8\u5206\u6790\u5F53\u524D\u4F1A\u8BDD\u7684\u5DE5\u4F5C\u76EE\u5F55\uFF1B\u4E5F\u53EF\u4EE5\u624B\u52A8\u586B\u4E00\u4E2A\u7EDD\u5BF9\u8DEF\u5F84\u3002",emptyNoFacts:"\u8FD8\u6CA1\u6709\u5206\u6790\u7ED3\u679C",emptyNoFactsHint:"\u70B9\u300C\u5F00\u59CB\u5206\u6790\u300D\u626B\u63CF\u9879\u76EE\u7ED3\u6784\u3002\u5927\u4ED3\u5E93\u4F1A\u5148\u7ED9\u51FA\u4E3B\u5E72\u7684\u5F62\u72B6\uFF0C\u518D\u6309\u9700\u5C55\u5F00\u3002",emptyView:"\u8FD9\u4E2A\u89C6\u56FE\u6CA1\u6709\u5185\u5BB9",emptyViewHint:"\u53EF\u80FD\u662F\u9879\u76EE\u91CC\u6CA1\u6709\u5BF9\u5E94\u7684\u7ED3\u6784\uFF0C\u6216\u8005\u5F53\u524D\u5206\u6790\u6DF1\u5EA6\u6CA1\u6709\u8986\u76D6\u5230\u3002",pathPlaceholder:"/absolute/path/to/project",kindRoute:"\u8DEF\u7531",kindEntry:"\u5165\u53E3",kindComponent:"\u7EC4\u4EF6",kindFunction:"\u51FD\u6570",kindHandler:"\u5904\u7406",kindEvent:"\u4E8B\u4EF6",kindModule:"\u6A21\u5757",kindData:"\u6570\u636E",kindApi:"\u63A5\u53E3",kindDb:"\u6570\u636E\u5E93",kindEnv:"\u73AF\u5883",kindLayer:"\u5206\u5C42",kindPlaceholder:"\u7A7A",kindNote:"\u6CE8\u89E3",detailOverview:"\u6982\u89C8",detailSymbols:"\u7B26\u53F7",detailDeps:"\u4F9D\u8D56",detailImporters:"\u88AB\u5F15\u7528",detailSnippet:"\u4EE3\u7801\u7247\u6BB5",detailNote:"\u6CE8\u89E3",detailNoteHint:"\u5199\u5728\u8FD9\u91CC\u7684\u6CE8\u89E3\u4F1A\u4FDD\u5B58\u5230\u9879\u76EE\u91CC\u7684 overlay.json\uFF0C\u548C AI \u7684\u6539\u52A8\u653E\u5728\u4E00\u8D77\u3002",detailNoFile:"\u8FD9\u4E2A\u8282\u70B9\u6CA1\u6709\u5BF9\u5E94\u6587\u4EF6",detailLines:"\u884C",detailExports:"\u5BFC\u51FA",statusRunning:"\u6B63\u5728\u5206\u6790",statusIdle:"\u5F85\u5206\u6790",statusDone:"\u5206\u6790\u5B8C\u6210",statusError:"\u51FA\u9519\u4E86",statusFiles:"\u6587\u4EF6",legend:"\u56FE\u4F8B",nodesCount:"\u8282\u70B9",edgesCount:"\u8FDE\u7EBF",zoomHint:"\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB",rightTitle:"\u7ED3\u6784\u901F\u89C8",rightContext:"\u5F53\u524D\u8282\u70B9",rightNoSelection:"\u5728 Ariadne \u9875\u9762\u91CC\u70B9\u4E00\u4E2A\u8282\u70B9\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u5B83\u7684\u7ED3\u6784\u3002",rightSummary:"\u9879\u76EE\u6458\u8981",rightViews:"\u89C6\u56FE",rightAi:"AI \u89E3\u8BFB",rightStatus:"\u5206\u6790\u72B6\u6001",rightOpenPage:"\u6253\u5F00\u5B8C\u6574\u9875\u9762",setView:"\u9ED8\u8BA4\u9875\u9762",setViewHint:"\u6253\u5F00 Ariadne \u65F6\u5148\u770B\u5230\u54EA\u4E00\u9875\u3002",setAuto:"\u81EA\u52A8\u5206\u6790",setAutoHint:"\u6253\u5F00\u9875\u9762\u65F6\u662F\u5426\u81EA\u52A8\u626B\u63CF\uFF1Bwatch \u4F1A\u5728\u540E\u7EED\u7248\u672C\u652F\u6301\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u3002",setAutoOnOpen:"\u6253\u5F00\u5373\u5206\u6790",setAutoManual:"\u624B\u52A8",setAutoWatch:"\u6587\u4EF6\u53D8\u66F4\u589E\u91CF",setDepth:"\u5206\u6790\u89C4\u6A21",setDepthHint:"\u5355\u6B21\u6700\u591A\u89E3\u6790\u591A\u5C11\u4E2A\u4EE3\u7801\u6587\u4EF6\uFF1B\u8D85\u51FA\u540E\u6309\u201C\u6D45\u5C42\u3001\u6E90\u7801\u76EE\u5F55\u3001\u975E\u6D4B\u8BD5\u201D\u4F18\u5148\u4FDD\u7559\u3002",setMaxFiles:"\u6700\u5927\u6587\u4EF6\u6570",setMaxBytes:"\u5355\u6587\u4EF6\u4E0A\u9650",setInclude:"\u5305\u542B glob",setIncludeHint:"\u6BCF\u884C\u4E00\u4E2A\uFF0C\u7A7A = \u5168\u90E8\u4EE3\u7801\u6587\u4EF6\u3002\u4F8B\u5982 src/**",setExclude:"\u6392\u9664 glob",setExcludeHint:"\u6BCF\u884C\u4E00\u4E2A\u3002\u4F8B\u5982 **/*.test.ts\u3001legacy/**",setPython:"\u89E3\u6790 Python",setPythonHint:"\u7528 CPython \u7684 ast \u6A21\u5757\u89E3\u6790 .py\uFF1B\u627E\u4E0D\u5230\u89E3\u91CA\u5668\u65F6\u9000\u5316\u4E3A\u6B63\u5219\u8FD1\u4F3C\u3002",setAi:"AI \u89E3\u8BFB",setAiHint:"\u5141\u8BB8\u9875\u9762\u4E0A\u7684\u300CAI \u89E3\u8BFB\u300D\u6309\u94AE\u8C03\u7528\u6A21\u578B\u3002",setModel:"\u89E3\u8BFB\u6A21\u578B",setModelHint:"\u9ED8\u8BA4\u8DDF\u968F DSH \u7684\u9ED8\u8BA4\u6A21\u578B\uFF1B\u4E5F\u53EF\u4EE5\u5728\u8FD9\u91CC\u6307\u5B9A\u3002\u70B9\u300C\u6D4B\u8BD5\u300D\u4F1A\u771F\u8DD1\u4E00\u6B21\uFF0C\u786E\u8BA4\u8FD9\u4E2A\u6A21\u578B\u80FD\u5410\u51FA\u6B63\u6587\u3002",setTestModel:"\u6D4B\u8BD5\u6A21\u578B",setTesting:"\u6D4B\u8BD5\u4E2D\u2026",setScope:"\u89E3\u8BFB\u7C92\u5EA6",setScopeView:"\u6574\u5F20\u56FE",setScopeModule:"\u5355\u4E2A\u6A21\u5757",setLayout:"\u56FE\u5E03\u5C40",setDirection:"\u65B9\u5411",setDirectionRight:"\u4ECE\u5DE6\u5230\u53F3",setDirectionDown:"\u4ECE\u4E0A\u5230\u4E0B",setDensity:"\u5BC6\u5EA6",setDensityCompact:"\u7D27\u51D1",setDensityComfortable:"\u5BBD\u677E",setAnimate:"\u52A8\u753B",setColorful:"\u5F69\u8272\u8FDE\u7EBF",setColorfulHint:"\u6309\u5173\u7CFB\u7C7B\u578B\u7ED9\u8FDE\u7EBF\u4E0A\u8272\uFF08\u6E32\u67D3 / \u8C03\u7528 / \u6570\u636E / \u63A5\u53E3\uFF09\uFF1B\u5173\u6389\u5C31\u7EDF\u4E00\u4E2D\u6027\u7070\uFF0C\u53EA\u9760\u8D70\u5411\u533A\u5206\u3002",setEdgeWidth:"\u8FDE\u7EBF\u7C97\u7EC6",setEdgeWidthHint:"\u7EBF\u592A\u5BC6\u65F6\u8C03\u7EC6\u4E00\u70B9\uFF0C\u7BAD\u5934\u4F1A\u8DDF\u7740\u53D8\u5C0F\u3002",setThin:"\u7EC6",setNormal:"\u6807\u51C6",setThick:"\u7C97",setAnimateHint:"AI \u65B0\u589E\u7684\u8FDE\u7EBF\u4F7F\u7528\u6D41\u52A8\u865A\u7EBF\u3002",setLang:"\u754C\u9762\u8BED\u8A00",setLangAuto:"\u8DDF\u968F\u5BBF\u4E3B",setStorage:"\u5B58\u50A8",setStorageHint:"\u5206\u6790\u4EA7\u7269\u5199\u5728\u9879\u76EE\u91CC\u7684\u8FD9\u4E2A\u76EE\u5F55\uFF0C\u53EF\u63D0\u4EA4\u3001\u53EF\u5206\u4EAB\u3002",setAtlasDir:"\u4EA7\u7269\u76EE\u5F55",setClearCache:"\u6E05\u7A7A\u672C\u673A\u7F13\u5B58",setClearCacheHint:"\u5220\u9664\u4E8B\u5B9E\u5C42\u7F13\u5B58\uFF08\u4E0D\u52A8 overlay.json\uFF09\uFF0C\u4E0B\u6B21\u6253\u5F00\u4F1A\u91CD\u65B0\u626B\u63CF\u3002",setClearOverlay:"\u5220\u9664\u9879\u76EE\u91CC\u7684 overlay.json",setClearOverlayHint:"\u6062\u590D\u4E3A\u7EAF\u81EA\u52A8\u7ED3\u679C\uFF0CAI \u7684\u6539\u52A8\u4E0E\u6CE8\u89E3\u4F1A\u4E00\u8D77\u6D88\u5931\u3002",setCurrentProject:"\u5F53\u524D\u9879\u76EE",setPythonFound:"Python \u89E3\u6790\u5668",setPythonMissing:"\u672A\u627E\u5230 Python \u89E3\u91CA\u5668\uFF08\u4F7F\u7528\u6B63\u5219\u8FD1\u4F3C\uFF09",setSaved:"\u5DF2\u4FDD\u5B58",setDanger:"\u5371\u9669\u64CD\u4F5C",toastScanStarted:"\u5DF2\u5F00\u59CB\u5206\u6790",toastNoteSaved:"\u6CE8\u89E3\u5DF2\u4FDD\u5B58",toastSettingsSaved:"\u8BBE\u7F6E\u5DF2\u4FDD\u5B58",toastCleared:"\u5DF2\u6E05\u7A7A",aiDisabled:"AI \u89E3\u8BFB\u5DF2\u5728\u8BBE\u7F6E\u91CC\u5173\u95ED",noModel:"\u6CA1\u6709\u53EF\u7528\u6A21\u578B\uFF0C\u8BF7\u5148\u5728\u8BBE\u7F6E\u91CC\u6307\u5B9A",openInPage:"\u5728 Ariadne \u4E2D\u6253\u5F00",openFile:"\u6253\u5F00\u6587\u4EF6",selectProject:"\u5207\u6362\u9879\u76EE\u2026"},Rk={nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsSectionDesc:"Project structure graphs and AI reading",viewOverview:"Overview",viewInteraction:"Interaction",viewLogic:"Code logic",viewFlow:"Flow",viewData:"Data flow",refresh:"Analyze again",analyzing:"Analyzing",ready:"Analyzed",idle:"Not analyzed",failed:"Failed",scanning:"Scanning",loadCached:"Loaded from cache",fit:"Fit view",search:"Find node",openFull:"Open full page",copyPath:"Copy path",copied:"Copied",interpret:"Explain with AI",interpreting:"Explaining\u2026",save:"Save",cancel:"Cancel",close:"Close",edit:"Edit",scanNow:"Start analysis",rescan:"Analyze again",openNode:"Details",chooseProject:"Choose project",projectCard:"Project",scaleCard:"Size",entryCard:"Entry points",entryHint:"Where requests enter the system",hubCard:"Hubs",hubHint:"Modules with the most references and symbols",orderCard:"Reading order",mapCard:"Structure map",mapHint:"Click a node for details; scroll to zoom, drag to pan",aiCard:"AI reading",aiEmpty:"No reading yet. Ask the current model to read this graph.",aiSaved:"Saved into overlay.json and kept for next time.",emptyNoProject:"No project selected",emptyNoProjectHint:"Ariadne follows the session working directory. You can also paste an absolute path.",emptyNoFacts:"Nothing analyzed yet",emptyNoFactsHint:"Start an analysis. Large repos first get the backbone shape, then details on demand.",emptyView:"This view is empty",emptyViewHint:"The project may not have that structure, or the current depth missed it.",pathPlaceholder:"/absolute/path/to/project",kindRoute:"route",kindEntry:"entry",kindComponent:"component",kindFunction:"function",kindHandler:"handler",kindEvent:"event",kindModule:"module",kindData:"data",kindApi:"API",kindDb:"database",kindEnv:"env",kindLayer:"layer",kindPlaceholder:"empty",kindNote:"note",detailOverview:"Overview",detailSymbols:"Symbols",detailDeps:"Imports",detailImporters:"Imported by",detailSnippet:"Snippet",detailNote:"Note",detailNoteHint:"Notes are stored in the project overlay.json together with AI edits.",detailNoFile:"This node has no file",detailLines:"lines",detailExports:"Exports",statusRunning:"Analyzing",statusIdle:"Idle",statusDone:"Ready",statusError:"Error",statusFiles:"files",legend:"Legend",nodesCount:"nodes",edgesCount:"edges",zoomHint:"Scroll to zoom \xB7 drag to pan",rightTitle:"Structure",rightContext:"Selected node",rightNoSelection:"Click a node in the Ariadne page to see its structure here.",rightSummary:"Project summary",rightViews:"Views",rightAi:"AI reading",rightStatus:"Analysis",rightOpenPage:"Open full page",setView:"Default page",setViewHint:"Which page opens first.",setAuto:"Analyze on open",setAutoHint:"Scan when the page opens; watch mode arrives later.",setAutoOnOpen:"On open",setAutoManual:"Manual",setAutoWatch:"On file change",setDepth:"Analysis size",setDepthHint:"Maximum code files parsed per run; the rest are dropped by depth and role.",setMaxFiles:"Max files",setMaxBytes:"Max file size",setInclude:"Include globs",setIncludeHint:"One per line; empty = all code files, e.g. src/**",setExclude:"Exclude globs",setExcludeHint:"One per line, e.g. **/*.test.ts, legacy/**",setPython:"Parse Python",setPythonHint:"Uses CPython ast; falls back to a regex approximation without an interpreter.",setAi:"AI reading",setAiHint:"Allow the on-page Explain button to call a model.",setModel:"Model",setModelHint:"Follows the DSH default model unless set here. Test runs one real call to confirm the model returns text.",setTestModel:"Test model",setTesting:"Testing\u2026",setScope:"Scope",setScopeView:"Whole graph",setScopeModule:"Single module",setLayout:"Layout",setDirection:"Direction",setDirectionRight:"Left to right",setDirectionDown:"Top to bottom",setDensity:"Density",setDensityCompact:"Compact",setDensityComfortable:"Comfortable",setAnimate:"Animation",setColorful:"Colored edges",setColorfulHint:"Tint edges by relation (render / call / data / API). Turn off for neutral gray that relies on routing alone.",setEdgeWidth:"Edge width",setEdgeWidthHint:"Thinner lines for dense graphs; arrowheads scale with it.",setThin:"Thin",setNormal:"Normal",setThick:"Thick",setAnimateHint:"AI-added edges render as flowing dashes.",setLang:"Interface language",setLangAuto:"Follow host",setStorage:"Storage",setStorageHint:"Analysis artifacts live in this project folder and can be committed.",setAtlasDir:"Artifact folder",setClearCache:"Clear local cache",setClearCacheHint:"Drops the facts cache (keeps overlay.json); next open rescans.",setClearOverlay:"Delete overlay.json",setClearOverlayHint:"Restores pure automatic output; AI edits and notes are removed.",setCurrentProject:"Current project",setPythonFound:"Python parser",setPythonMissing:"No Python interpreter (regex approximation)",setSaved:"Saved",setDanger:"Danger zone",toastScanStarted:"Analysis started",toastNoteSaved:"Note saved",toastSettingsSaved:"Settings saved",toastCleared:"Cleared",aiDisabled:"AI reading is disabled in settings",noModel:"No model available; pick one in settings",openInPage:"Open in Ariadne",openFile:"Open file",selectProject:"Switch project\u2026"},zk={zh:ta,en:Rk};function Wn(e){let t=zk[e]||ta,n=ta;return r=>t[r]??n[r]??r}function qn(e,t){if(e==="zh"||e==="en")return e;let n=String(t||"").toLowerCase();return n.startsWith("zh")?"zh":n.startsWith("en")?"en":"zh"}function ra(e,t){let n=(()=>{try{if(typeof t=="function"){let i=t();if(typeof i=="string"&&i.trim())return i}}catch{}try{return document.documentElement.lang||"zh"}catch{return"zh"}})(),r=qn(e.snapshot?.settings?.locale,n);return[L.useMemo(()=>Wn(r),[r]),r]}function na(e){let t=e.snapshot?.active;return t?{name:t.name,root:t.root}:null}function Tk(e){let{state:t,tr:n,actions:r}=e,o=na(t),[i,a]=L.useState(!1),[s,l]=L.useState(""),c=()=>{let d=s.trim();d&&r.activate(d),a(!1),l("")};return L.createElement("div",{className:"ari-topbar",style:{flexWrap:"wrap"}},L.createElement("div",{className:"ari-brand"},L.createElement("span",{className:"ari-logo"},L.createElement(Le,{size:16,active:!0})),L.createElement("span",{className:"ari-title"},"Ariadne")),o?L.createElement("div",{className:"ari-project"},L.createElement("button",{type:"button",className:"ari-project-name ari-link",title:n("selectProject"),onClick:()=>a(d=>!d),style:{border:"none",background:"transparent",padding:0,font:"inherit",cursor:"pointer"}},o.name),e.compact?null:L.createElement("span",{className:"ari-project-path",title:o.root},o.root)):null,L.createElement("div",{className:"ari-spacer"}),L.createElement(Gr,{status:t.snapshot?.status,tr:n}),o?L.createElement(L.Fragment,null,L.createElement(de,{variant:"ghost",onClick:()=>a(d=>!d),title:n("selectProject")},n("selectProject").replace("\u2026","")),L.createElement(de,{icon:L.createElement(nt,null),onClick:r.scan},n("rescan"))):null,i?L.createElement("div",{style:{flexBasis:"100%",display:"flex",gap:8,paddingTop:6}},L.createElement("input",{className:"ari-input",style:{fontFamily:"var(--dsh-font-family-code, ui-monospace, monospace)",fontSize:11.5},value:s,placeholder:n("pathPlaceholder"),onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Enter"&&c(),d.key==="Escape"&&a(!1)},autoFocus:!0}),L.createElement(de,{variant:"primary",onClick:c},n("scanNow")),L.createElement(de,{variant:"ghost",onClick:()=>a(!1)},n("cancel"))):null)}function oa(e){let{state:t,actions:n}=e,[r]=ra(t,e.hostLanguage),o=t.activeView||"overview",i=a=>n.setView(a);return L.createElement("div",{className:"ari-root"},L.createElement(Tk,{state:t,tr:r,actions:n}),t.error?L.createElement("div",{className:"ari-error",style:{alignItems:"center"}},L.createElement("span",{style:{flex:1}},t.error),n.retry?L.createElement(de,{variant:"ghost",onClick:n.retry},"\u91CD\u8BD5"):null,n.dismissError?L.createElement(He,{title:r("close"),onClick:n.dismissError},L.createElement("span",{style:{fontSize:12}},"\u2715")):null):null,L.createElement("div",{className:"ari-body"},L.createElement("div",{className:"ari-main"},t.snapshot?.active?L.createElement(Ji,{state:t,tr:r,onPick:i}):null,o==="overview"?L.createElement(Ui,{state:t,actions:n,tr:r,lang:"zh"}):L.createElement(Qi,{state:t,actions:n,tr:r,view:o})),t.node||t.nodeLoading?L.createElement(ea,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?L.createElement("div",{className:"ari-toast"},t.toast):null)}function ia(e){let{state:t,actions:n}=e,[r]=ra(t,e.hostLanguage),o=t.activeView||"overview";return L.createElement("div",{className:"ari-root ari-inline"},L.createElement("div",{className:"ari-topbar",style:{minHeight:44,paddingTop:0}},L.createElement("div",{className:"ari-brand"},L.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},L.createElement(Le,{size:14,active:!0})),L.createElement("span",{className:"ari-title",style:{fontSize:13}},"Ariadne")),na(t)?L.createElement("span",{className:"ari-project-name"},na(t).name):null,L.createElement("div",{className:"ari-spacer"}),L.createElement(Gr,{status:t.snapshot?.status,tr:r}),L.createElement(de,{variant:"ghost",icon:L.createElement(gn,{size:13}),onClick:()=>e.onOpenPanel?.()},r("openFull")),L.createElement(de,{icon:L.createElement(nt,null),onClick:n.scan},r("rescan"))),t.snapshot?.active?L.createElement(Ji,{state:t,tr:r,onPick:i=>n.setView(i),compact:!0}):null,t.error?L.createElement("div",{className:"ari-error"},t.error):null,L.createElement("div",{className:"ari-body"},L.createElement("div",{className:"ari-main"},o==="overview"?L.createElement(Ui,{state:t,actions:n,tr:r,lang:"zh",compact:!0}):L.createElement(Qi,{state:t,actions:n,tr:r,view:o,compact:!0})),t.node||t.nodeLoading?L.createElement(ea,{detail:t.node,loading:t.nodeLoading&&!t.node,tr:r,actions:n,onClose:()=>n.selectNode(null)}):null),t.toast?L.createElement("div",{className:"ari-toast"},t.toast):null)}function aa(e){let{state:t,actions:n}=e,[r]=ra(t,e.hostLanguage),[o,i]=L.useState(!1),a=t.snapshot,s=a?.summary,l=s?.counts||{},c=t.node,d=t.activeView||"overview",f=t.aiText[`view:${d}`]||d==="overview"&&t.graphs.overview?.overviewText||"",u=a?.settings?.ai?.enabled!==!1,h=async()=>{if(c){i(!0);try{await n.interpret({nodeId:c.id})}finally{i(!1)}}};return L.createElement("div",{className:"ari-root ari-right"},L.createElement("div",{className:"ari-right-head"},L.createElement("span",{className:"ari-logo",style:{width:22,height:22,borderRadius:7}},L.createElement(Le,{size:14,active:!0})),L.createElement("strong",{style:{fontSize:13}},r("rightTitle")),L.createElement("div",{className:"ari-spacer"}),L.createElement(He,{title:r("rightOpenPage"),onClick:()=>e.onOpenPanel?.()},L.createElement(gn,{size:14})),L.createElement(He,{title:r("rescan"),onClick:n.scan},L.createElement(nt,{size:14}))),t.error?L.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,a?.active?L.createElement(L.Fragment,null,L.createElement("section",{className:"ari-right-section"},L.createElement("div",{className:"ari-right-title"},r("rightStatus")),L.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}},L.createElement(Gr,{status:a.status,tr:r}),s?.durationMs?L.createElement("span",{style:{fontSize:11,color:"var(--ari-text-3)"}},`${(s.durationMs/1e3).toFixed(1)}s`):null)),s?L.createElement("section",{className:"ari-right-section"},L.createElement("div",{className:"ari-right-title"},r("rightSummary")),L.createElement("div",{style:{fontSize:13,fontWeight:600}},s.name),L.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},title:s.root},s.root),L.createElement("div",{className:"ari-metrics","data-compact":"1",style:{gridTemplateColumns:"repeat(3, minmax(0, 1fr))",marginTop:4}},L.createElement("div",{className:"ari-metric"},L.createElement("span",{className:"ari-metric-num"},l.files??0),L.createElement("span",{className:"ari-metric-label"},"\u6587\u4EF6")),L.createElement("div",{className:"ari-metric"},L.createElement("span",{className:"ari-metric-num"},l.components??0),L.createElement("span",{className:"ari-metric-label"},"\u7EC4\u4EF6")),L.createElement("div",{className:"ari-metric"},L.createElement("span",{className:"ari-metric-num"},l.routes??0),L.createElement("span",{className:"ari-metric-label"},"\u8DEF\u7531"))),L.createElement("div",{className:"ari-chips",style:{marginTop:2}},(s.stack||[]).slice(0,6).map(p=>L.createElement(Se,{key:p.name},p.name)))):null,L.createElement("section",{className:"ari-right-section"},L.createElement("div",{className:"ari-right-title"},r("rightViews")),L.createElement("div",{className:"ari-chips"},(a?.views||[]).map(p=>{let y=jt[p]||jt.overview,x=(a?.catalog||[]).find(b=>b.id===p);return L.createElement(Se,{key:p,tone:d===p?"accent":void 0,onClick:()=>n.setView(p),title:x?.title},L.createElement(y,{size:12}),x?.title||p,x?.count?L.createElement("span",{style:{opacity:.6}},x.count):null)}))),L.createElement("section",{className:"ari-right-section"},L.createElement("div",{className:"ari-right-title"},r("rightContext")),c?L.createElement("div",{style:{display:"flex",flexDirection:"column",gap:6}},L.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0}},L.createElement("span",{className:"ari-legend-swatch",style:{color:ft[c.kind]||"var(--ari-text-3)",width:7,height:7,borderRadius:4}}),L.createElement("span",{style:{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},c.name),L.createElement(Se,null,jn(r,c.kind))),c.file?L.createElement("div",{className:"ari-mono",style:{fontSize:10.5,color:"var(--ari-text-3)"}},c.file,":",c.line):null,c.symbols?.length?L.createElement("div",{className:"ari-chips"},c.symbols.slice(0,8).map(p=>L.createElement(Se,{key:p.name,title:p.kind},p.name))):null,c.note?.text?L.createElement(qe,{text:c.note.text,compact:!0}):null,L.createElement("div",{style:{display:"flex",gap:6}},L.createElement(de,{variant:"ghost",icon:L.createElement(Nt,{size:13}),disabled:o||!u,title:u?void 0:r("aiDisabled"),onClick:h},r(o?"interpreting":"interpret")),L.createElement(de,{variant:"ghost",onClick:()=>e.onOpenPanel?.()},r("rightOpenPage")))):L.createElement("div",{style:{fontSize:12,color:"var(--ari-text-3)",lineHeight:1.6}},r("rightNoSelection"))),f?L.createElement("section",{className:"ari-right-section"},L.createElement("div",{className:"ari-right-title"},r("rightAi")),L.createElement(qe,{text:f,compact:!0})):null):L.createElement(Ce,{title:r("emptyNoProject"),hint:r("emptyNoProjectHint")}))}function sa(e){return L.createElement(Le,{size:e.size||18,active:e.active})}var W=Ee(require("react"),1);var Dk=["overview","interaction","logic","flow","data"];function Lk(e,t){return e(`view${t.charAt(0).toUpperCase()}${t.slice(1)}`)}function la(e){let{state:t,tr:n,api:r}=e,o=t.snapshot?.settings,[i,a]=W.useState(null),[s,l]=W.useState(""),[c,d]=W.useState(""),[f,u]=W.useState(""),[h,p]=W.useState(!1),[y,x]=W.useState(null),[b,k]=W.useState("");if(W.useEffect(()=>{r.models().then(a).catch(()=>a({available:[],resolved:null}))},[]),W.useEffect(()=>{o&&(l((o.analysis.include||[]).join(`
`)),d((o.analysis.exclude||[]).join(`
`)),u(o.atlasDir))},[o?.analysis.include?.join("|"),o?.analysis.exclude?.join("|"),o?.atlasDir]),!o)return W.createElement("div",{className:"ari-settings"},"\u2026");let m=async N=>{let z=await r.save(N);return z?r.toast(n("setSaved")):r.toast(String(t.error||n("failed"))),z},g=N=>{try{return typeof window<"u"&&window.confirm(N)}catch{return!1}},w=i?.available||[],E=[{id:"",label:"\u8DDF\u968F DSH \u9ED8\u8BA4"},...w.map(N=>({id:N.id,label:N.name||N.id}))],_=o.ai.provider||"",S=W.useMemo(()=>{let z=w.find($=>$.id===_)?.models||[];return[{id:"",label:"\u9ED8\u8BA4\u6A21\u578B"},...z.map($=>({id:$.id,label:$.name||$.id}))]},[w,_]),I=t.snapshot?.status?.python;return W.createElement("div",{className:"ari-settings"},t.error?W.createElement("div",{className:"ari-error",style:{margin:0}},t.error):null,W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setView")),W.createElement("div",{className:"ari-group-hint"},n("setViewHint")),W.createElement(me,{label:n("setView")},W.createElement(rt,{value:o.defaultView,options:Dk.map(N=>({id:N,label:Lk(n,N)})),onChange:N=>m({defaultView:N})})),W.createElement(me,{label:n("setLang")},W.createElement(rt,{value:o.locale,options:[{id:"auto",label:n("setLangAuto")},{id:"zh",label:"\u4E2D\u6587"},{id:"en",label:"English"}],onChange:N=>m({locale:N})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setLayout")),W.createElement(me,{label:n("setDirection")},W.createElement(rt,{value:o.layout.direction,options:[{id:"RIGHT",label:n("setDirectionRight")},{id:"DOWN",label:n("setDirectionDown")}],onChange:N=>m({layout:{direction:N}})})),W.createElement(me,{label:n("setDensity")},W.createElement(rt,{value:o.layout.density,options:[{id:"compact",label:n("setDensityCompact")},{id:"comfortable",label:n("setDensityComfortable")}],onChange:N=>m({layout:{density:N}})})),W.createElement(me,{label:n("setAnimate"),hint:n("setAnimateHint")},W.createElement(mn,{checked:o.layout.animate!==!1,onChange:N=>m({layout:{animate:N}})})),W.createElement(me,{label:n("setColorful"),hint:n("setColorfulHint")},W.createElement(mn,{checked:o.layout.colorfulEdges!==!1,onChange:N=>m({layout:{colorfulEdges:N}})})),W.createElement(me,{label:n("setEdgeWidth"),hint:n("setEdgeWidthHint")},W.createElement(rt,{value:String(o.layout.edgeWidth??1.35),options:[{id:"1",label:n("setThin")},{id:"1.35",label:n("setNormal")},{id:"2",label:n("setThick")}],onChange:N=>m({layout:{edgeWidth:Number(N)}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAuto")),W.createElement("div",{className:"ari-group-hint"},n("setAutoHint")),W.createElement(me,{label:n("setAuto")},W.createElement(rt,{value:o.autoAnalyze,options:[{id:"onOpen",label:n("setAutoOnOpen")},{id:"manual",label:n("setAutoManual")},{id:"watch",label:`${n("setAutoWatch")} \xB7 \u672A\u652F\u6301`}],onChange:N=>{if(N==="watch"){r.toast("\u6587\u4EF6\u53D8\u66F4\u589E\u91CF\u8FD8\u6CA1\u5B9E\u73B0\uFF0C\u5148\u6309\u201C\u624B\u52A8\u201D\u5904\u7406");return}m({autoAnalyze:N})}})),W.createElement(me,{label:n("setDepth"),hint:n("setDepthHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"flex-end"}},W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxFiles"),W.createElement(eo,{value:o.analysis.maxFiles,min:0,max:5e4,step:200,onCommit:N=>m({analysis:{maxFiles:N}})})),W.createElement("label",{style:{display:"flex",flexDirection:"column",gap:4,fontSize:11.5,color:"var(--ari-text-3)"}},n("setMaxBytes")," (KB)",W.createElement(eo,{value:Math.round(o.analysis.maxFileBytes/1024),min:8,max:8192,step:64,onCommit:N=>m({analysis:{maxFileBytes:N*1024}})})))),W.createElement(me,{label:n("setInclude"),hint:n("setIncludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:s,rows:3,spellCheck:!1,onChange:N=>l(N.target.value),onBlur:()=>m({analysis:{include:s.split(`
`).map(N=>N.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setExclude"),hint:n("setExcludeHint"),stack:!0},W.createElement("textarea",{className:"ari-textarea",value:c,rows:3,spellCheck:!1,onChange:N=>d(N.target.value),onBlur:()=>m({analysis:{exclude:c.split(`
`).map(N=>N.trim()).filter(Boolean)}})})),W.createElement(me,{label:n("setPython"),hint:I?.available?`${n("setPythonFound")} \xB7 ${I.version}`:n("setPythonMissing")},W.createElement(mn,{checked:o.analysis.python!==!1,onChange:N=>m({analysis:{python:N}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setAi")),W.createElement(me,{label:n("setAi"),hint:n("setAiHint")},W.createElement(mn,{checked:o.ai.enabled!==!1,onChange:N=>m({ai:{enabled:N}})})),W.createElement(me,{label:n("setModel"),hint:i?.resolved?`\u5F53\u524D\u751F\u6548\uFF1A${i.resolved.provider} / ${i.resolved.model}`:n("setModelHint"),stack:!0},W.createElement("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},W.createElement(to,{value:_,width:170,options:E,onChange:N=>m({ai:{provider:N||null,model:null}})}),W.createElement(to,{value:o.ai.model||"",width:190,options:S,onChange:N=>m({ai:{model:N||null}})}),W.createElement(de,{disabled:h,onClick:async()=>{p(!0);try{let N=await r.probe(o.ai.provider||null,o.ai.model||null);x(N),N?.ok&&(N.textChars||0)>0?r.toast(`\u6A21\u578B\u53EF\u7528 \xB7 ${N.textChars} \u5B57`):r.toast(N?.error||"\u8FD9\u4E2A\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6B63\u6587\uFF0C\u6362\u4E00\u4E2A\u8BD5\u8BD5")}catch(N){x({ok:!1,error:String(N?.message??N)}),r.toast(String(N?.message??N))}finally{p(!1)}}},n(h?"setTesting":"setTestModel"))),W.createElement("div",{style:{display:"flex",gap:8,marginTop:8,alignItems:"center"}},W.createElement(Jr,{value:b||o.ai.model||"",placeholder:"\u6216\u76F4\u63A5\u586B\u6A21\u578B id\uFF0C\u4F8B\u5982 deepseek-flash",mono:!0,onCommit:N=>{k(N),m({ai:{model:N||null}})}})),y?W.createElement("div",{className:"ari-probe","data-ok":y.ok&&(y.textChars||0)>0?"1":"0"},y.ok&&(y.textChars||0)>0?W.createElement(W.Fragment,null,W.createElement("strong",null,"\u53EF\u7528")," \xB7 ",y.model?.provider,"/",y.model?.model," \xB7 ",y.textChars," \u5B57\u6B63\u6587",y.reasoningChars?`\uFF08\u53E6\u6709 ${y.reasoningChars} \u5B57\u63A8\u7406\uFF09`:""," \xB7 ",y.ms," ms",y.textHead?W.createElement("div",{className:"ari-probe-head"},y.textHead):null):W.createElement(W.Fragment,null,W.createElement("strong",null,"\u4E0D\u53EF\u7528")," \xB7 ",y.error||`\u53EA\u6536\u5230 ${JSON.stringify(y.counts||{})}\uFF0C\u6CA1\u6709\u6B63\u6587`,W.createElement("div",{className:"ari-probe-head"},"\u8FD9\u7C7B provider \u901A\u5E38\u662F\u5DE5\u5177\u8C03\u7528\u4E13\u7528\u901A\u9053\uFF0C\u6362\u4E00\u4E2A\u518D\u8BD5\u3002"))):null),W.createElement(me,{label:n("setScope"),hint:n("setModelHint")},W.createElement(rt,{value:o.ai.scope,options:[{id:"view",label:n("setScopeView")},{id:"module",label:n("setScopeModule")}],onChange:N=>m({ai:{scope:N}})}))),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title"},n("setStorage")),W.createElement("div",{className:"ari-group-hint"},n("setStorageHint")),W.createElement(me,{label:n("setAtlasDir"),stack:!0},W.createElement(Jr,{value:f,mono:!0,onCommit:N=>m({atlasDir:N})})),W.createElement(me,{label:n("setCurrentProject"),stack:!0},W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-2)",wordBreak:"break-all"}},t.snapshot?.active?.root||"\u2014"),t.snapshot?.overlay?W.createElement("div",{className:"ari-mono",style:{color:"var(--ari-text-3)",fontSize:11}},t.snapshot.overlay.file):null)),W.createElement("div",{className:"ari-group"},W.createElement("div",{className:"ari-group-title",style:{color:"var(--ari-k-entry)"}},n("setDanger")),W.createElement(me,{label:n("setClearCache"),hint:n("setClearCacheHint")},W.createElement(de,{onClick:()=>{g(n("setClearCacheHint"))&&r.resetCache()}},n("setClearCache"))),W.createElement(me,{label:n("setClearOverlay"),hint:n("setClearOverlayHint")},W.createElement(de,{onClick:()=>{g(n("setClearOverlayHint"))&&r.resetOverlay()}},n("setClearOverlay")))),W.createElement(Sa,{text:t.toast}))}var un="ariadne",ca="ariadne",$k="ariadne",Mf="ariadne-structure",If="dsh-ariadne/structure",Hk=`${String(ba)}
${String(va)}`,Vk={zh:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"\u9879\u76EE\u7ED3\u6784\u56FE\uFF1A\u4EA4\u4E92\u5C42\u3001\u4EE3\u7801\u903B\u8F91\u3001\u6D41\u7A0B\u4E0E\u6570\u636E\u6D41",rightTitle:"\u7ED3\u6784\u901F\u89C8"},en:{nav:"Ariadne",viewTab:"Ariadne",settingsSection:"Ariadne",settingsDescription:"Project structure graphs: interaction, logic, flow and data",rightTitle:"Structure"}},Bk=["slots","locale"];function Fk(e){return e.replace(/\\/g,"/").split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t).replace(/%3A/gi,":")).join("/")}function jk(e){let t=new pn,n={steps:[],errors:[]},r=(u,h,p)=>{try{let y=h();return n.steps.push(u),y}catch(y){return n.errors.push({step:u,message:String(y?.message??y)}),p}},o=()=>{try{n.href=typeof location<"u"?`${location.origin}${location.pathname}`:"",we("client-report",{report:n,ua:typeof navigator<"u"?navigator.userAgent:""}).catch(()=>{})}catch{}},i=(u,h,p)=>r(u,()=>e.effect(h,p),()=>{});r("locale",()=>e.effect(()=>e.locale.register(un,Vk),"ariadne: locale dictionaries"),()=>{});let a=e.locale.bind(un);i("styles",()=>{let u=document.createElement("style");return u.setAttribute("data-ariadne-style","1"),u.textContent=Hk,document.head.appendChild(u),()=>{try{u.remove()}catch{}}},"ariadne: styles"),i("bridge",()=>(t.boot(),()=>t.dispose()),"ariadne: host bridge");let s=()=>{try{let u=e.locale,h=[typeof u.get=="function"?u.get():void 0,typeof u.current=="function"?u.current():void 0,u.language,u.locale,u.preference];for(let p of h)if(typeof p=="string"&&p.trim())return p}catch{}return document.documentElement.lang||"zh"},l=()=>{try{e.layout?.selectPanel?.(ca)}catch{}},c=()=>{try{e.get?.("sidebarRight")?.openTab?.(Mf)}catch{}},d=u=>{try{navigator.clipboard?.writeText(u),t.toast("\u5DF2\u590D\u5236")}catch{}},f={scan:()=>t.scan(),setView:u=>t.setView(u),activate:u=>t.activate(u),selectNode:u=>t.selectNode(u),interpret:u=>t.interpret(u),saveNote:(u,h)=>t.saveNote(u,h),loadView:u=>t.loadView(u),copy:d,openFile:(u,h)=>{let p=t.state.snapshot?.active?.root;if(!p)return;let y=`${p.replace(/\\/g,"/")}/${u}`;try{let x=`dsh-resource://file/absolute/${Fk(y)}`;if(e.sidebarRight?.openResource?.(x,{params:{line:h}})!==void 0)return}catch{}d(y)},saveSettings:u=>t.saveSettings(u),models:()=>t.models(),resetCache:async()=>{try{await we("reset",{what:"cache"}),t.toast("\u5DF2\u6E05\u7A7A\u7F13\u5B58"),t.scan()}catch(u){t.toast(String(u?.message??u))}},resetOverlay:async()=>{try{let u=t.state.snapshot?.overlay?.file;await we("reset",{what:"overlay",file:u}),t.toast("\u5DF2\u5220\u9664 overlay.json"),t.loadView(t.state.activeView)}catch(u){t.toast(String(u?.message??u))}},toast:u=>t.toast(u),probe:(u,h)=>t.probeModel(u,h),retry:()=>t.reload(),dismissError:()=>t.clearError(),openPanel:l,openRightTab:c,hostLanguage:s};i("sidebar-entry",()=>{let u=e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:ca,order:32,label:"Ariadne"},sa));return()=>{try{u?.()}catch{}}},"ariadne: sidebar entry"),i("main-panel",()=>{let u=e.slots.inject("main",()=>e.slots.register({name:"main",key:ca,locale:un,inject:()=>({api:f,hostLanguage:s,onOpenPanel:l,hooks:{ariadne:t}})},Af));return()=>{try{u?.()}catch{}}},"ariadne: main panel"),i("settings-section",()=>{let u=[];return u.push(e.slots.inject("settings.section",()=>e.slots.register({name:"settings.section",id:"ariadne",order:34,label:()=>a("settingsSection"),locale:un,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t}})},zf))),u.push(e.slots.inject("settings.section.icon",()=>e.slots.register({name:"settings.section.icon",id:"ariadne"},h=>ue.createElement(Le,{size:h?.size||16,active:h?.active})))),()=>{for(let h of u)try{h?.()}catch{}}},"ariadne: settings section"),i("conversation-view",()=>{let u=e.slots.inject("conversation.view",()=>e.slots.register({name:"conversation.view",id:$k,order:30,locale:un,label:()=>a("viewTab"),inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l,onOpenRightTab:c})},Of));return()=>{try{u?.()}catch{}}},"ariadne: conversation view"),i("right-tab",()=>{let u=e.get?.("sidebarRightTabs");if(!u?.register)return()=>{};let h=u.register({id:If,kind:Mf,priority:"extension",title:()=>a("rightTitle"),guide:[{id:"structure",order:30,title:()=>a("rightTitle"),description:()=>a("settingsDescription"),icon:y=>ue.createElement(Le,{size:y?.size||20,active:!0})}],keepMounted:!0}),p=e.slots.inject("sidebar.right.pane.tab",()=>e.slots.register({name:"sidebar.right.pane.tab",key:If,locale:un,inject:()=>({api:f,hostLanguage:s,hooks:{ariadne:t},onOpenPanel:l})},Rf));return()=>{try{p?.()}catch{}try{h?.()}catch{}}},"ariadne: right sidebar tab"),i("focus-navigation",()=>{let u=!1,h=t.subscribe(()=>{t.pendingOpen&&!u&&(u=!0,t.pendingOpen=!1,l(),setTimeout(()=>{u=!1},400))});return()=>h()},"ariadne: focus navigation"),setTimeout(o,400),setTimeout(o,2500)}function Pf(e,t){try{fetch("/ariadne/rpc",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({cmd:"client-error",stage:e,error:String(t?.stack??t??"").slice(0,4e3)})}).catch(()=>{})}catch{}}var fn=class extends ue.Component{constructor(t){super(t),this.state={error:null}}static getDerivedStateFromError(t){return{error:t}}componentDidCatch(t){Pf(`render:${this.props.label}`,t)}render(){return this.state.error?ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error",style:{margin:0}},"Ariadne \u6E32\u67D3\u5931\u8D25\uFF1A",String(this.state.error?.message??this.state.error))):this.props.children}};function Xr(e){return(typeof e?.useAriadne=="function"?e.useAriadne:()=>null)(n=>n)}function Af(e){let t=Xr(e);return ue.useEffect(()=>{Pf("main-props",new Error("keys="+Object.keys(e).join(",")+" hooks="+typeof e.useAriadne+" api="+typeof e.api))},[]),t?ue.createElement(fn,{label:"main"},ue.createElement(oa,{state:t,actions:e.api,hostLanguage:e.hostLanguage})):ue.createElement("div",{className:"ari-root",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Of(e){let t=Xr(e);return t?ue.createElement(fn,{label:"inline"},ue.createElement(ia,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-inline",style:{padding:24}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function Rf(e){let t=Xr(e);return t?ue.createElement(fn,{label:"right"},ue.createElement(aa,{state:t,actions:e.api,hostLanguage:e.hostLanguage,onOpenPanel:e.onOpenPanel})):ue.createElement("div",{className:"ari-root ari-right",style:{padding:16}},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}function zf(e){let t=Xr(e),n=qn(t?.snapshot?.settings?.locale,typeof e.hostLanguage=="function"?e.hostLanguage():"zh"),r=ue.useMemo(()=>Wn(n),[n]);return t?ue.createElement(fn,{label:"settings"},ue.createElement(la,{state:t,tr:r,api:e.api})):ue.createElement("div",{className:"ari-settings"},ue.createElement("div",{className:"ari-error"},"Ariadne: useAriadne \u672A\u6CE8\u5165"))}var Wk={Markdown:qe,MainPage:oa,InlinePage:ia,RightPane:aa,SettingsSection:la,SidebarIcon:sa,MainSlot:Af,InlineSlot:Of,RightSlot:Rf,SettingsSlot:zf,AriadneMark:Le,makeT:Wn,detectLang:qn};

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
