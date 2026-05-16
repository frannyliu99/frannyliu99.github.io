(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var vd={exports:{}},Vo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i_;function Ey(){if(i_)return Vo;i_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var f=null;if(u!==void 0&&(f=""+u),l.key!==void 0&&(f=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:s,type:r,key:f,ref:l!==void 0?l:null,props:u}}return Vo.Fragment=e,Vo.jsx=i,Vo.jsxs=i,Vo}var a_;function Ty(){return a_||(a_=1,vd.exports=Ey()),vd.exports}var z=Ty(),xd={exports:{}},rt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function Ay(){if(r_)return rt;r_=1;var s=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),f=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),g=Symbol.iterator;function M(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,y={};function S(O,Q,Me){this.props=O,this.context=Q,this.refs=y,this.updater=Me||E}S.prototype.isReactComponent={},S.prototype.setState=function(O,Q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Q,"setState")},S.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function w(){}w.prototype=S.prototype;function U(O,Q,Me){this.props=O,this.context=Q,this.refs=y,this.updater=Me||E}var L=U.prototype=new w;L.constructor=U,C(L,S.prototype),L.isPureReactComponent=!0;var V=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function F(O,Q,Me){var Ae=Me.ref;return{$$typeof:s,type:O,key:Q,ref:Ae!==void 0?Ae:null,props:Me}}function K(O,Q){return F(O.type,Q,O.props)}function G(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function Y(O){var Q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Me){return Q[Me]})}var ue=/\/+/g;function me(O,Q){return typeof O=="object"&&O!==null&&O.key!=null?Y(""+O.key):Q.toString(36)}function W(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(P,P):(O.status="pending",O.then(function(Q){O.status==="pending"&&(O.status="fulfilled",O.value=Q)},function(Q){O.status==="pending"&&(O.status="rejected",O.reason=Q)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function N(O,Q,Me,Ae,we){var re=typeof O;(re==="undefined"||re==="boolean")&&(O=null);var ye=!1;if(O===null)ye=!0;else switch(re){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(O.$$typeof){case s:case e:ye=!0;break;case v:return ye=O._init,N(ye(O._payload),Q,Me,Ae,we)}}if(ye)return we=we(O),ye=Ae===""?"."+me(O,0):Ae,V(we)?(Me="",ye!=null&&(Me=ye.replace(ue,"$&/")+"/"),N(we,Q,Me,"",function(et){return et})):we!=null&&(G(we)&&(we=K(we,Me+(we.key==null||O&&O.key===we.key?"":(""+we.key).replace(ue,"$&/")+"/")+ye)),Q.push(we)),1;ye=0;var he=Ae===""?".":Ae+":";if(V(O))for(var ze=0;ze<O.length;ze++)Ae=O[ze],re=he+me(Ae,ze),ye+=N(Ae,Q,Me,re,we);else if(ze=M(O),typeof ze=="function")for(O=ze.call(O),ze=0;!(Ae=O.next()).done;)Ae=Ae.value,re=he+me(Ae,ze++),ye+=N(Ae,Q,Me,re,we);else if(re==="object"){if(typeof O.then=="function")return N(W(O),Q,Me,Ae,we);throw Q=String(O),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return ye}function I(O,Q,Me){if(O==null)return O;var Ae=[],we=0;return N(O,Ae,"","",function(re){return Q.call(Me,re,we++)}),Ae}function oe(O){if(O._status===-1){var Q=O._result;Q=Q(),Q.then(function(Me){(O._status===0||O._status===-1)&&(O._status=1,O._result=Me)},function(Me){(O._status===0||O._status===-1)&&(O._status=2,O._result=Me)}),O._status===-1&&(O._status=0,O._result=Q)}if(O._status===1)return O._result.default;throw O._result}var _e=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},be={map:I,forEach:function(O,Q,Me){I(O,function(){Q.apply(this,arguments)},Me)},count:function(O){var Q=0;return I(O,function(){Q++}),Q},toArray:function(O){return I(O,function(Q){return Q})||[]},only:function(O){if(!G(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return rt.Activity=_,rt.Children=be,rt.Component=S,rt.Fragment=i,rt.Profiler=l,rt.PureComponent=U,rt.StrictMode=r,rt.Suspense=m,rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,rt.__COMPILER_RUNTIME={__proto__:null,c:function(O){return B.H.useMemoCache(O)}},rt.cache=function(O){return function(){return O.apply(null,arguments)}},rt.cacheSignal=function(){return null},rt.cloneElement=function(O,Q,Me){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Ae=C({},O.props),we=O.key;if(Q!=null)for(re in Q.key!==void 0&&(we=""+Q.key),Q)!T.call(Q,re)||re==="key"||re==="__self"||re==="__source"||re==="ref"&&Q.ref===void 0||(Ae[re]=Q[re]);var re=arguments.length-2;if(re===1)Ae.children=Me;else if(1<re){for(var ye=Array(re),he=0;he<re;he++)ye[he]=arguments[he+2];Ae.children=ye}return F(O.type,we,Ae)},rt.createContext=function(O){return O={$$typeof:f,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},rt.createElement=function(O,Q,Me){var Ae,we={},re=null;if(Q!=null)for(Ae in Q.key!==void 0&&(re=""+Q.key),Q)T.call(Q,Ae)&&Ae!=="key"&&Ae!=="__self"&&Ae!=="__source"&&(we[Ae]=Q[Ae]);var ye=arguments.length-2;if(ye===1)we.children=Me;else if(1<ye){for(var he=Array(ye),ze=0;ze<ye;ze++)he[ze]=arguments[ze+2];we.children=he}if(O&&O.defaultProps)for(Ae in ye=O.defaultProps,ye)we[Ae]===void 0&&(we[Ae]=ye[Ae]);return F(O,re,we)},rt.createRef=function(){return{current:null}},rt.forwardRef=function(O){return{$$typeof:p,render:O}},rt.isValidElement=G,rt.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:oe}},rt.memo=function(O,Q){return{$$typeof:h,type:O,compare:Q===void 0?null:Q}},rt.startTransition=function(O){var Q=B.T,Me={};B.T=Me;try{var Ae=O(),we=B.S;we!==null&&we(Me,Ae),typeof Ae=="object"&&Ae!==null&&typeof Ae.then=="function"&&Ae.then(P,_e)}catch(re){_e(re)}finally{Q!==null&&Me.types!==null&&(Q.types=Me.types),B.T=Q}},rt.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},rt.use=function(O){return B.H.use(O)},rt.useActionState=function(O,Q,Me){return B.H.useActionState(O,Q,Me)},rt.useCallback=function(O,Q){return B.H.useCallback(O,Q)},rt.useContext=function(O){return B.H.useContext(O)},rt.useDebugValue=function(){},rt.useDeferredValue=function(O,Q){return B.H.useDeferredValue(O,Q)},rt.useEffect=function(O,Q){return B.H.useEffect(O,Q)},rt.useEffectEvent=function(O){return B.H.useEffectEvent(O)},rt.useId=function(){return B.H.useId()},rt.useImperativeHandle=function(O,Q,Me){return B.H.useImperativeHandle(O,Q,Me)},rt.useInsertionEffect=function(O,Q){return B.H.useInsertionEffect(O,Q)},rt.useLayoutEffect=function(O,Q){return B.H.useLayoutEffect(O,Q)},rt.useMemo=function(O,Q){return B.H.useMemo(O,Q)},rt.useOptimistic=function(O,Q){return B.H.useOptimistic(O,Q)},rt.useReducer=function(O,Q,Me){return B.H.useReducer(O,Q,Me)},rt.useRef=function(O){return B.H.useRef(O)},rt.useState=function(O){return B.H.useState(O)},rt.useSyncExternalStore=function(O,Q,Me){return B.H.useSyncExternalStore(O,Q,Me)},rt.useTransition=function(){return B.H.useTransition()},rt.version="19.2.6",rt}var s_;function $h(){return s_||(s_=1,xd.exports=Ay()),xd.exports}var le=$h(),Sd={exports:{}},ko={},yd={exports:{}},Md={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o_;function Ry(){return o_||(o_=1,(function(s){function e(N,I){var oe=N.length;N.push(I);e:for(;0<oe;){var _e=oe-1>>>1,be=N[_e];if(0<l(be,I))N[_e]=I,N[oe]=be,oe=_e;else break e}}function i(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var I=N[0],oe=N.pop();if(oe!==I){N[0]=oe;e:for(var _e=0,be=N.length,O=be>>>1;_e<O;){var Q=2*(_e+1)-1,Me=N[Q],Ae=Q+1,we=N[Ae];if(0>l(Me,oe))Ae<be&&0>l(we,Me)?(N[_e]=we,N[Ae]=oe,_e=Ae):(N[_e]=Me,N[Q]=oe,_e=Q);else if(Ae<be&&0>l(we,oe))N[_e]=we,N[Ae]=oe,_e=Ae;else break e}}return I}function l(N,I){var oe=N.sortIndex-I.sortIndex;return oe!==0?oe:N.id-I.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var f=Date,p=f.now();s.unstable_now=function(){return f.now()-p}}var m=[],h=[],v=1,_=null,g=3,M=!1,E=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function L(N){for(var I=i(h);I!==null;){if(I.callback===null)r(h);else if(I.startTime<=N)r(h),I.sortIndex=I.expirationTime,e(m,I);else break;I=i(h)}}function V(N){if(C=!1,L(N),!E)if(i(m)!==null)E=!0,P||(P=!0,Y());else{var I=i(h);I!==null&&W(V,I.startTime-N)}}var P=!1,B=-1,T=5,F=-1;function K(){return y?!0:!(s.unstable_now()-F<T)}function G(){if(y=!1,P){var N=s.unstable_now();F=N;var I=!0;try{e:{E=!1,C&&(C=!1,w(B),B=-1),M=!0;var oe=g;try{t:{for(L(N),_=i(m);_!==null&&!(_.expirationTime>N&&K());){var _e=_.callback;if(typeof _e=="function"){_.callback=null,g=_.priorityLevel;var be=_e(_.expirationTime<=N);if(N=s.unstable_now(),typeof be=="function"){_.callback=be,L(N),I=!0;break t}_===i(m)&&r(m),L(N)}else r(m);_=i(m)}if(_!==null)I=!0;else{var O=i(h);O!==null&&W(V,O.startTime-N),I=!1}}break e}finally{_=null,g=oe,M=!1}I=void 0}}finally{I?Y():P=!1}}}var Y;if(typeof U=="function")Y=function(){U(G)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,me=ue.port2;ue.port1.onmessage=G,Y=function(){me.postMessage(null)}}else Y=function(){S(G,0)};function W(N,I){B=S(function(){N(s.unstable_now())},I)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(N){N.callback=null},s.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<N?Math.floor(1e3/N):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_next=function(N){switch(g){case 1:case 2:case 3:var I=3;break;default:I=g}var oe=g;g=I;try{return N()}finally{g=oe}},s.unstable_requestPaint=function(){y=!0},s.unstable_runWithPriority=function(N,I){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var oe=g;g=N;try{return I()}finally{g=oe}},s.unstable_scheduleCallback=function(N,I,oe){var _e=s.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?_e+oe:_e):oe=_e,N){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=oe+be,N={id:v++,callback:I,priorityLevel:N,startTime:oe,expirationTime:be,sortIndex:-1},oe>_e?(N.sortIndex=oe,e(h,N),i(m)===null&&N===i(h)&&(C?(w(B),B=-1):C=!0,W(V,oe-_e))):(N.sortIndex=be,e(m,N),E||M||(E=!0,P||(P=!0,Y()))),N},s.unstable_shouldYield=K,s.unstable_wrapCallback=function(N){var I=g;return function(){var oe=g;g=I;try{return N.apply(this,arguments)}finally{g=oe}}}})(Md)),Md}var l_;function Cy(){return l_||(l_=1,yd.exports=Ry()),yd.exports}var bd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u_;function wy(){if(u_)return Ln;u_=1;var s=$h();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)h+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,h,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:h,implementation:v}}var f=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Ln.createPortal=function(m,h){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return u(m,h,null,v)},Ln.flushSync=function(m){var h=f.T,v=r.p;try{if(f.T=null,r.p=2,m)return m()}finally{f.T=h,r.p=v,r.d.f()}},Ln.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},Ln.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Ln.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var v=h.as,_=p(v,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,M=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;v==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:_,integrity:g,fetchPriority:M}):v==="script"&&r.d.X(m,{crossOrigin:_,integrity:g,fetchPriority:M,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ln.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var v=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},Ln.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var v=h.as,_=p(v,h.crossOrigin);r.d.L(m,v,{crossOrigin:_,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ln.preloadModule=function(m,h){if(typeof m=="string")if(h){var v=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},Ln.requestFormReset=function(m){r.d.r(m)},Ln.unstable_batchedUpdates=function(m,h){return m(h)},Ln.useFormState=function(m,h,v){return f.H.useFormState(m,h,v)},Ln.useFormStatus=function(){return f.H.useHostTransitionStatus()},Ln.version="19.2.6",Ln}var c_;function Dy(){if(c_)return bd.exports;c_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),bd.exports=wy(),bd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f_;function Ny(){if(f_)return ko;f_=1;var s=Cy(),e=$h(),i=Dy();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function f(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(r(188))}function h(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var d=c.alternate;if(d===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===a)return m(c),t;if(d===o)return m(c),n;d=d.sibling}throw Error(r(188))}if(a.return!==o.return)a=c,o=d;else{for(var x=!1,R=c.child;R;){if(R===a){x=!0,a=c,o=d;break}if(R===o){x=!0,o=c,a=d;break}R=R.sibling}if(!x){for(R=d.child;R;){if(R===a){x=!0,a=d,o=c;break}if(R===o){x=!0,o=d,a=c;break}R=R.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var _=Object.assign,g=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),U=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),K=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function Y(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var ue=Symbol.for("react.client.reference");function me(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ue?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case C:return"Fragment";case S:return"Profiler";case y:return"StrictMode";case V:return"Suspense";case P:return"SuspenseList";case F:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case U:return t.displayName||"Context";case w:return(t._context.displayName||"Context")+".Consumer";case L:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case B:return n=t.displayName||null,n!==null?n:me(t.type)||"Memo";case T:n=t._payload,t=t._init;try{return me(t(n))}catch{}}return null}var W=Array.isArray,N=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},_e=[],be=-1;function O(t){return{current:t}}function Q(t){0>be||(t.current=_e[be],_e[be]=null,be--)}function Me(t,n){be++,_e[be]=t.current,t.current=n}var Ae=O(null),we=O(null),re=O(null),ye=O(null);function he(t,n){switch(Me(re,n),Me(we,t),Me(Ae,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?A0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=A0(n),t=R0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Q(Ae),Me(Ae,t)}function ze(){Q(Ae),Q(we),Q(re)}function et(t){t.memoizedState!==null&&Me(ye,t);var n=Ae.current,a=R0(n,t.type);n!==a&&(Me(we,t),Me(Ae,a))}function Je(t){we.current===t&&(Q(Ae),Q(we)),ye.current===t&&(Q(ye),Io._currentValue=oe)}var Xt,dt;function vt(t){if(Xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Xt=n&&n[1]||"",dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xt+t+dt}var Lt=!1;function ut(t,n){if(!t||Lt)return"";Lt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Se=function(){throw Error()};if(Object.defineProperty(Se.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Se,[])}catch(ce){var ae=ce}Reflect.construct(t,[],Se)}else{try{Se.call()}catch(ce){ae=ce}t.call(Se.prototype)}}else{try{throw Error()}catch(ce){ae=ce}(Se=t())&&typeof Se.catch=="function"&&Se.catch(function(){})}}catch(ce){if(ce&&ae&&typeof ce.stack=="string")return[ce.stack,ae.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=o.DetermineComponentFrameRoot(),x=d[0],R=d[1];if(x&&R){var H=x.split(`
`),ee=R.split(`
`);for(c=o=0;o<H.length&&!H[o].includes("DetermineComponentFrameRoot");)o++;for(;c<ee.length&&!ee[c].includes("DetermineComponentFrameRoot");)c++;if(o===H.length||c===ee.length)for(o=H.length-1,c=ee.length-1;1<=o&&0<=c&&H[o]!==ee[c];)c--;for(;1<=o&&0<=c;o--,c--)if(H[o]!==ee[c]){if(o!==1||c!==1)do if(o--,c--,0>c||H[o]!==ee[c]){var pe=`
`+H[o].replace(" at new "," at ");return t.displayName&&pe.includes("<anonymous>")&&(pe=pe.replace("<anonymous>",t.displayName)),pe}while(1<=o&&0<=c);break}}}finally{Lt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?vt(a):""}function sn(t,n){switch(t.tag){case 26:case 27:case 5:return vt(t.type);case 16:return vt("Lazy");case 13:return t.child!==n&&n!==null?vt("Suspense Fallback"):vt("Suspense");case 19:return vt("SuspenseList");case 0:case 15:return ut(t.type,!1);case 11:return ut(t.type.render,!1);case 1:return ut(t.type,!0);case 31:return vt("Activity");default:return""}}function qt(t){try{var n="",a=null;do n+=sn(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var En=Object.prototype.hasOwnProperty,j=s.unstable_scheduleCallback,tn=s.unstable_cancelCallback,ht=s.unstable_shouldYield,Ht=s.unstable_requestPaint,Ce=s.unstable_now,Kt=s.unstable_getCurrentPriorityLevel,D=s.unstable_ImmediatePriority,b=s.unstable_UserBlockingPriority,J=s.unstable_NormalPriority,xe=s.unstable_LowPriority,Te=s.unstable_IdlePriority,De=s.log,Oe=s.unstable_setDisableYieldValue,fe=null,de=null;function Pe(t){if(typeof De=="function"&&Oe(t),de&&typeof de.setStrictMode=="function")try{de.setStrictMode(fe,t)}catch{}}var Fe=Math.clz32?Math.clz32:it,Ue=Math.log,Ne=Math.LN2;function it(t){return t>>>=0,t===0?32:31-(Ue(t)/Ne|0)|0}var at=256,pt=262144,k=4194304;function Re(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ge(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,d=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var R=o&134217727;return R!==0?(o=R&~d,o!==0?c=Re(o):(x&=R,x!==0?c=Re(x):a||(a=R&~t,a!==0&&(c=Re(a))))):(R=o&~d,R!==0?c=Re(R):x!==0?c=Re(x):a||(a=o&~t,a!==0&&(c=Re(a)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:c}function He(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Le(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ee(){var t=k;return k<<=1,(k&62914560)===0&&(k=4194304),t}function qe(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function tt(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function nn(t,n,a,o,c,d){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,H=t.expirationTimes,ee=t.hiddenUpdates;for(a=x&~a;0<a;){var pe=31-Fe(a),Se=1<<pe;R[pe]=0,H[pe]=-1;var ae=ee[pe];if(ae!==null)for(ee[pe]=null,pe=0;pe<ae.length;pe++){var ce=ae[pe];ce!==null&&(ce.lane&=-536870913)}a&=~Se}o!==0&&Ct(t,o,0),d!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=d&~(x&~n))}function Ct(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-Fe(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function li(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-Fe(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function Yn(t,n){var a=n&-n;return a=(a&42)!==0?1:hr(a),(a&(t.suspendedLanes|n))!==0?0:a}function hr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Zs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ks(){var t=I.p;return t!==0?t:(t=window.event,t===void 0?32:K0(t.type))}function Qs(t,n){var a=I.p;try{return I.p=t,n()}finally{I.p=a}}var Nn=Math.random().toString(36).slice(2),on="__reactFiber$"+Nn,Tn="__reactProps$"+Nn,Qi="__reactContainer$"+Nn,wa="__reactEvents$"+Nn,cl="__reactListeners$"+Nn,jr="__reactHandles$"+Nn,Js="__reactResources$"+Nn,Da="__reactMarker$"+Nn;function $s(t){delete t[on],delete t[Tn],delete t[wa],delete t[cl],delete t[jr]}function Na(t){var n=t[on];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Qi]||a[on]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=O0(t);t!==null;){if(a=t[on])return a;t=O0(t)}return n}t=a,a=t.parentNode}return null}function Ua(t){if(t=t[on]||t[Qi]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pr(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function La(t){var n=t[Js];return n||(n=t[Js]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function fn(t){t[Da]=!0}var fl=new Set,A={};function q(t,n){ie(t,n),ie(t+"Capture",n)}function ie(t,n){for(A[t]=n,t=0;t<n.length;t++)fl.add(n[t])}var te=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ne={},Ie={};function ke(t){return En.call(Ie,t)?!0:En.call(ne,t)?!1:te.test(t)?Ie[t]=!0:(ne[t]=!0,!1)}function Be(t,n,a){if(ke(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function We(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function Xe(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+o)}}function Ke(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ot(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ze(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,d=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,d.call(this,x)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tt(t){if(!t._valueTracker){var n=ot(t)?"checked":"value";t._valueTracker=Ze(t,n,""+t[n])}}function Qt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=ot(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}function Wt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Ot=/[\n"\\]/g;function Pt(t){return t.replace(Ot,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ve(t,n,a,o,c,d,x,R){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ke(n)):t.value!==""+Ke(n)&&(t.value=""+Ke(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?mt(t,x,Ke(n)):a!=null?mt(t,x,Ke(a)):o!=null&&t.removeAttribute("value"),c==null&&d!=null&&(t.defaultChecked=!!d),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Ke(R):t.removeAttribute("name")}function Un(t,n,a,o,c,d,x,R){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(t.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){Tt(t);return}a=a!=null?""+Ke(a):"",n=n!=null?""+Ke(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=R?t.checked:!!o,t.defaultChecked=!!o,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Tt(t)}function mt(t,n,a){n==="number"&&Wt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function _n(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Ke(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Zn(t,n,a){if(n!=null&&(n=""+Ke(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ke(a):""}function Si(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(W(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Ke(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Tt(t)}function Kn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ft=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jt(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||Ft.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function yi(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="");for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&Jt(t,c,o)}else for(var d in n)n.hasOwnProperty(d)&&Jt(t,d,n[d])}function Dt(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fi=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Oa=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mr(t){return Oa.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ji(){}var pc=null;function mc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qr=null,Yr=null;function Tp(t){var n=Ua(t);if(n&&(t=n.stateNode)){var a=t[Tn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Ve(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Pt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[Tn]||null;if(!c)throw Error(r(90));Ve(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Qt(o)}break e;case"textarea":Zn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&_n(t,!!a.multiple,n,!1)}}}var gc=!1;function Ap(t,n,a){if(gc)return t(n,a);gc=!0;try{var o=t(n);return o}finally{if(gc=!1,(qr!==null||Yr!==null)&&(Jl(),qr&&(n=qr,t=Yr,Yr=qr=null,Tp(n),t)))for(n=0;n<t.length;n++)Tp(t[n])}}function eo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[Tn]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_c=!1;if($i)try{var to={};Object.defineProperty(to,"passive",{get:function(){_c=!0}}),window.addEventListener("test",to,to),window.removeEventListener("test",to,to)}catch{_c=!1}var Pa=null,vc=null,dl=null;function Rp(){if(dl)return dl;var t,n=vc,a=n.length,o,c="value"in Pa?Pa.value:Pa.textContent,d=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(o=1;o<=x&&n[a-o]===c[d-o];o++);return dl=c.slice(t,1<o?1-o:void 0)}function hl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Cp(){return!1}function Hn(t){function n(a,o,c,d,x){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=d,this.target=x,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(d):d[R]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?pl:Cp,this.isPropagationStopped=Cp,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),n}var gr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ml=Hn(gr),no=_({},gr,{view:0,detail:0}),Mx=Hn(no),xc,Sc,io,gl=_({},no,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==io&&(io&&t.type==="mousemove"?(xc=t.screenX-io.screenX,Sc=t.screenY-io.screenY):Sc=xc=0,io=t),xc)},movementY:function(t){return"movementY"in t?t.movementY:Sc}}),wp=Hn(gl),bx=_({},gl,{dataTransfer:0}),Ex=Hn(bx),Tx=_({},no,{relatedTarget:0}),yc=Hn(Tx),Ax=_({},gr,{animationName:0,elapsedTime:0,pseudoElement:0}),Rx=Hn(Ax),Cx=_({},gr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wx=Hn(Cx),Dx=_({},gr,{data:0}),Dp=Hn(Dx),Nx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ux={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ox(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Lx[t])?!!n[t]:!1}function Mc(){return Ox}var Px=_({},no,{key:function(t){if(t.key){var n=Nx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ux[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mc,charCode:function(t){return t.type==="keypress"?hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fx=Hn(Px),Bx=_({},gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Np=Hn(Bx),Ix=_({},no,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mc}),zx=Hn(Ix),Hx=_({},gr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gx=Hn(Hx),Vx=_({},gl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),kx=Hn(Vx),Xx=_({},gr,{newState:0,oldState:0}),Wx=Hn(Xx),jx=[9,13,27,32],bc=$i&&"CompositionEvent"in window,ao=null;$i&&"documentMode"in document&&(ao=document.documentMode);var qx=$i&&"TextEvent"in window&&!ao,Up=$i&&(!bc||ao&&8<ao&&11>=ao),Lp=" ",Op=!1;function Pp(t,n){switch(t){case"keyup":return jx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zr=!1;function Yx(t,n){switch(t){case"compositionend":return Fp(n);case"keypress":return n.which!==32?null:(Op=!0,Lp);case"textInput":return t=n.data,t===Lp&&Op?null:t;default:return null}}function Zx(t,n){if(Zr)return t==="compositionend"||!bc&&Pp(t,n)?(t=Rp(),dl=vc=Pa=null,Zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Up&&n.locale!=="ko"?null:n.data;default:return null}}var Kx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Kx[t.type]:n==="textarea"}function Ip(t,n,a,o){qr?Yr?Yr.push(o):Yr=[o]:qr=o,n=ru(n,"onChange"),0<n.length&&(a=new ml("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var ro=null,so=null;function Qx(t){S0(t,0)}function _l(t){var n=pr(t);if(Qt(n))return t}function zp(t,n){if(t==="change")return n}var Hp=!1;if($i){var Ec;if($i){var Tc="oninput"in document;if(!Tc){var Gp=document.createElement("div");Gp.setAttribute("oninput","return;"),Tc=typeof Gp.oninput=="function"}Ec=Tc}else Ec=!1;Hp=Ec&&(!document.documentMode||9<document.documentMode)}function Vp(){ro&&(ro.detachEvent("onpropertychange",kp),so=ro=null)}function kp(t){if(t.propertyName==="value"&&_l(so)){var n=[];Ip(n,so,t,mc(t)),Ap(Qx,n)}}function Jx(t,n,a){t==="focusin"?(Vp(),ro=n,so=a,ro.attachEvent("onpropertychange",kp)):t==="focusout"&&Vp()}function $x(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _l(so)}function eS(t,n){if(t==="click")return _l(n)}function tS(t,n){if(t==="input"||t==="change")return _l(n)}function nS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Qn=typeof Object.is=="function"?Object.is:nS;function oo(t,n){if(Qn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!En.call(n,c)||!Qn(t[c],n[c]))return!1}return!0}function Xp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Wp(t,n){var a=Xp(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Xp(a)}}function jp(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?jp(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function qp(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Wt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Wt(t.document)}return n}function Ac(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var iS=$i&&"documentMode"in document&&11>=document.documentMode,Kr=null,Rc=null,lo=null,Cc=!1;function Yp(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Kr==null||Kr!==Wt(o)||(o=Kr,"selectionStart"in o&&Ac(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),lo&&oo(lo,o)||(lo=o,o=ru(Rc,"onSelect"),0<o.length&&(n=new ml("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Kr)))}function _r(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Qr={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},wc={},Zp={};$i&&(Zp=document.createElement("div").style,"AnimationEvent"in window||(delete Qr.animationend.animation,delete Qr.animationiteration.animation,delete Qr.animationstart.animation),"TransitionEvent"in window||delete Qr.transitionend.transition);function vr(t){if(wc[t])return wc[t];if(!Qr[t])return t;var n=Qr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zp)return wc[t]=n[a];return t}var Kp=vr("animationend"),Qp=vr("animationiteration"),Jp=vr("animationstart"),aS=vr("transitionrun"),rS=vr("transitionstart"),sS=vr("transitioncancel"),$p=vr("transitionend"),em=new Map,Dc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dc.push("scrollEnd");function Mi(t,n){em.set(t,n),q(n,[t])}var vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],Jr=0,Nc=0;function xl(){for(var t=Jr,n=Nc=Jr=0;n<t;){var a=ui[n];ui[n++]=null;var o=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var d=ui[n];if(ui[n++]=null,o!==null&&c!==null){var x=o.pending;x===null?c.next=c:(c.next=x.next,x.next=c),o.pending=c}d!==0&&tm(a,c,d)}}function Sl(t,n,a,o){ui[Jr++]=t,ui[Jr++]=n,ui[Jr++]=a,ui[Jr++]=o,Nc|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Uc(t,n,a,o){return Sl(t,n,a,o),yl(t)}function xr(t,n){return Sl(t,null,null,n),yl(t)}function tm(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,d=t.return;d!==null;)d.childLanes|=a,o=d.alternate,o!==null&&(o.childLanes|=a),d.tag===22&&(t=d.stateNode,t===null||t._visibility&1||(c=!0)),t=d,d=d.return;return t.tag===3?(d=t.stateNode,c&&n!==null&&(c=31-Fe(a),t=d.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),d):null}function yl(t){if(50<No)throw No=0,Vf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var $r={};function oS(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,o){return new oS(t,n,a,o)}function Lc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ea(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function nm(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ml(t,n,a,o,c,d){var x=0;if(o=t,typeof t=="function")Lc(t)&&(x=1);else if(typeof t=="string")x=dy(t,a,Ae.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case F:return t=Jn(31,a,n,c),t.elementType=F,t.lanes=d,t;case C:return Sr(a.children,c,d,n);case y:x=8,c|=24;break;case S:return t=Jn(12,a,n,c|2),t.elementType=S,t.lanes=d,t;case V:return t=Jn(13,a,n,c),t.elementType=V,t.lanes=d,t;case P:return t=Jn(19,a,n,c),t.elementType=P,t.lanes=d,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:x=10;break e;case w:x=9;break e;case L:x=11;break e;case B:x=14;break e;case T:x=16,o=null;break e}x=29,a=Error(r(130,t===null?"null":typeof t,"")),o=null}return n=Jn(x,a,n,c),n.elementType=t,n.type=o,n.lanes=d,n}function Sr(t,n,a,o){return t=Jn(7,t,o,n),t.lanes=a,t}function Oc(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function im(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Pc(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var am=new WeakMap;function ci(t,n){if(typeof t=="object"&&t!==null){var a=am.get(t);return a!==void 0?a:(n={value:t,source:n,stack:qt(n)},am.set(t,n),n)}return{value:t,source:n,stack:qt(n)}}var es=[],ts=0,bl=null,uo=0,fi=[],di=0,Fa=null,Bi=1,Ii="";function ta(t,n){es[ts++]=uo,es[ts++]=bl,bl=t,uo=n}function rm(t,n,a){fi[di++]=Bi,fi[di++]=Ii,fi[di++]=Fa,Fa=t;var o=Bi;t=Ii;var c=32-Fe(o)-1;o&=~(1<<c),a+=1;var d=32-Fe(n)+c;if(30<d){var x=c-c%5;d=(o&(1<<x)-1).toString(32),o>>=x,c-=x,Bi=1<<32-Fe(n)+c|a<<c|o,Ii=d+t}else Bi=1<<d|a<<c|o,Ii=t}function Fc(t){t.return!==null&&(ta(t,1),rm(t,1,0))}function Bc(t){for(;t===bl;)bl=es[--ts],es[ts]=null,uo=es[--ts],es[ts]=null;for(;t===Fa;)Fa=fi[--di],fi[di]=null,Ii=fi[--di],fi[di]=null,Bi=fi[--di],fi[di]=null}function sm(t,n){fi[di++]=Bi,fi[di++]=Ii,fi[di++]=Fa,Bi=n.id,Ii=n.overflow,Fa=t}var An=null,Yt=null,yt=!1,Ba=null,hi=!1,Ic=Error(r(519));function Ia(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw co(ci(n,t)),Ic}function om(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[on]=t,n[Tn]=o,a){case"dialog":_t("cancel",n),_t("close",n);break;case"iframe":case"object":case"embed":_t("load",n);break;case"video":case"audio":for(a=0;a<Lo.length;a++)_t(Lo[a],n);break;case"source":_t("error",n);break;case"img":case"image":case"link":_t("error",n),_t("load",n);break;case"details":_t("toggle",n);break;case"input":_t("invalid",n),Un(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":_t("invalid",n);break;case"textarea":_t("invalid",n),Si(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||E0(n.textContent,a)?(o.popover!=null&&(_t("beforetoggle",n),_t("toggle",n)),o.onScroll!=null&&_t("scroll",n),o.onScrollEnd!=null&&_t("scrollend",n),o.onClick!=null&&(n.onclick=Ji),n=!0):n=!1,n||Ia(t,!0)}function lm(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:hi=!1;return;case 27:case 3:hi=!0;return;default:An=An.return}}function ns(t){if(t!==An)return!1;if(!yt)return lm(t),yt=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||id(t.type,t.memoizedProps)),a=!a),a&&Yt&&Ia(t),lm(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=L0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Yt=L0(t)}else n===27?(n=Yt,Ja(t.type)?(t=ld,ld=null,Yt=t):Yt=n):Yt=An?mi(t.stateNode.nextSibling):null;return!0}function yr(){Yt=An=null,yt=!1}function zc(){var t=Ba;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Ba=null),t}function co(t){Ba===null?Ba=[t]:Ba.push(t)}var Hc=O(null),Mr=null,na=null;function za(t,n,a){Me(Hc,n._currentValue),n._currentValue=a}function ia(t){t._currentValue=Hc.current,Q(Hc)}function Gc(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function Vc(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var d=c.dependencies;if(d!==null){var x=c.child;d=d.firstContext;e:for(;d!==null;){var R=d;d=c;for(var H=0;H<n.length;H++)if(R.context===n[H]){d.lanes|=a,R=d.alternate,R!==null&&(R.lanes|=a),Gc(d.return,a,t),o||(x=null);break e}d=R.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(r(341));x.lanes|=a,d=x.alternate,d!==null&&(d.lanes|=a),Gc(x,a,t),x=null}else x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function is(t,n,a,o){t=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var R=c.type;Qn(c.pendingProps.value,x.value)||(t!==null?t.push(R):t=[R])}}else if(c===ye.current){if(x=c.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Io):t=[Io])}c=c.return}t!==null&&Vc(n,t,a,o),n.flags|=262144}function El(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function br(t){Mr=t,na=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return um(Mr,t)}function Tl(t,n){return Mr===null&&br(t),um(t,n)}function um(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},na===null){if(t===null)throw Error(r(308));na=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else na=na.next=n;return a}var lS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},uS=s.unstable_scheduleCallback,cS=s.unstable_NormalPriority,dn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kc(){return{controller:new lS,data:new Map,refCount:0}}function fo(t){t.refCount--,t.refCount===0&&uS(cS,function(){t.controller.abort()})}var ho=null,Xc=0,as=0,rs=null;function fS(t,n){if(ho===null){var a=ho=[];Xc=0,as=Yf(),rs={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Xc++,n.then(cm,cm),n}function cm(){if(--Xc===0&&ho!==null){rs!==null&&(rs.status="fulfilled");var t=ho;ho=null,as=0,rs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function dS(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var fm=N.S;N.S=function(t,n){Yg=Ce(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fS(t,n),fm!==null&&fm(t,n)};var Er=O(null);function Wc(){var t=Er.current;return t!==null?t:jt.pooledCache}function Al(t,n){n===null?Me(Er,Er.current):Me(Er,n.pool)}function dm(){var t=Wc();return t===null?null:{parent:dn._currentValue,pool:t}}var ss=Error(r(460)),jc=Error(r(474)),Rl=Error(r(542)),Cl={then:function(){}};function hm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function pm(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ji,Ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,gm(t),t;default:if(typeof n.status=="string")n.then(Ji,Ji);else{if(t=jt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,gm(t),t}throw Ar=n,ss}}function Tr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ar=a,ss):a}}var Ar=null;function mm(){if(Ar===null)throw Error(r(459));var t=Ar;return Ar=null,t}function gm(t){if(t===ss||t===Rl)throw Error(r(483))}var os=null,po=0;function wl(t){var n=po;return po+=1,os===null&&(os=[]),pm(os,t,n)}function mo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Dl(t,n){throw n.$$typeof===g?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function _m(t){function n(Z,X){if(t){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function a(Z,X){if(!t)return null;for(;X!==null;)n(Z,X),X=X.sibling;return null}function o(Z){for(var X=new Map;Z!==null;)Z.key!==null?X.set(Z.key,Z):X.set(Z.index,Z),Z=Z.sibling;return X}function c(Z,X){return Z=ea(Z,X),Z.index=0,Z.sibling=null,Z}function d(Z,X,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=67108866,X):$):(Z.flags|=67108866,X)):(Z.flags|=1048576,X)}function x(Z){return t&&Z.alternate===null&&(Z.flags|=67108866),Z}function R(Z,X,$,ve){return X===null||X.tag!==6?(X=Oc($,Z.mode,ve),X.return=Z,X):(X=c(X,$),X.return=Z,X)}function H(Z,X,$,ve){var Qe=$.type;return Qe===C?pe(Z,X,$.props.children,ve,$.key):X!==null&&(X.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===T&&Tr(Qe)===X.type)?(X=c(X,$.props),mo(X,$),X.return=Z,X):(X=Ml($.type,$.key,$.props,null,Z.mode,ve),mo(X,$),X.return=Z,X)}function ee(Z,X,$,ve){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=Pc($,Z.mode,ve),X.return=Z,X):(X=c(X,$.children||[]),X.return=Z,X)}function pe(Z,X,$,ve,Qe){return X===null||X.tag!==7?(X=Sr($,Z.mode,ve,Qe),X.return=Z,X):(X=c(X,$),X.return=Z,X)}function Se(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Oc(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case M:return $=Ml(X.type,X.key,X.props,null,Z.mode,$),mo($,X),$.return=Z,$;case E:return X=Pc(X,Z.mode,$),X.return=Z,X;case T:return X=Tr(X),Se(Z,X,$)}if(W(X)||Y(X))return X=Sr(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return Se(Z,wl(X),$);if(X.$$typeof===U)return Se(Z,Tl(Z,X),$);Dl(Z,X)}return null}function ae(Z,X,$,ve){var Qe=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Qe!==null?null:R(Z,X,""+$,ve);if(typeof $=="object"&&$!==null){switch($.$$typeof){case M:return $.key===Qe?H(Z,X,$,ve):null;case E:return $.key===Qe?ee(Z,X,$,ve):null;case T:return $=Tr($),ae(Z,X,$,ve)}if(W($)||Y($))return Qe!==null?null:pe(Z,X,$,ve,null);if(typeof $.then=="function")return ae(Z,X,wl($),ve);if($.$$typeof===U)return ae(Z,X,Tl(Z,$),ve);Dl(Z,$)}return null}function ce(Z,X,$,ve,Qe){if(typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint")return Z=Z.get($)||null,R(X,Z,""+ve,Qe);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case M:return Z=Z.get(ve.key===null?$:ve.key)||null,H(X,Z,ve,Qe);case E:return Z=Z.get(ve.key===null?$:ve.key)||null,ee(X,Z,ve,Qe);case T:return ve=Tr(ve),ce(Z,X,$,ve,Qe)}if(W(ve)||Y(ve))return Z=Z.get($)||null,pe(X,Z,ve,Qe,null);if(typeof ve.then=="function")return ce(Z,X,$,wl(ve),Qe);if(ve.$$typeof===U)return ce(Z,X,$,Tl(X,ve),Qe);Dl(X,ve)}return null}function je(Z,X,$,ve){for(var Qe=null,At=null,Ye=X,ct=X=0,St=null;Ye!==null&&ct<$.length;ct++){Ye.index>ct?(St=Ye,Ye=null):St=Ye.sibling;var Rt=ae(Z,Ye,$[ct],ve);if(Rt===null){Ye===null&&(Ye=St);break}t&&Ye&&Rt.alternate===null&&n(Z,Ye),X=d(Rt,X,ct),At===null?Qe=Rt:At.sibling=Rt,At=Rt,Ye=St}if(ct===$.length)return a(Z,Ye),yt&&ta(Z,ct),Qe;if(Ye===null){for(;ct<$.length;ct++)Ye=Se(Z,$[ct],ve),Ye!==null&&(X=d(Ye,X,ct),At===null?Qe=Ye:At.sibling=Ye,At=Ye);return yt&&ta(Z,ct),Qe}for(Ye=o(Ye);ct<$.length;ct++)St=ce(Ye,Z,ct,$[ct],ve),St!==null&&(t&&St.alternate!==null&&Ye.delete(St.key===null?ct:St.key),X=d(St,X,ct),At===null?Qe=St:At.sibling=St,At=St);return t&&Ye.forEach(function(ir){return n(Z,ir)}),yt&&ta(Z,ct),Qe}function $e(Z,X,$,ve){if($==null)throw Error(r(151));for(var Qe=null,At=null,Ye=X,ct=X=0,St=null,Rt=$.next();Ye!==null&&!Rt.done;ct++,Rt=$.next()){Ye.index>ct?(St=Ye,Ye=null):St=Ye.sibling;var ir=ae(Z,Ye,Rt.value,ve);if(ir===null){Ye===null&&(Ye=St);break}t&&Ye&&ir.alternate===null&&n(Z,Ye),X=d(ir,X,ct),At===null?Qe=ir:At.sibling=ir,At=ir,Ye=St}if(Rt.done)return a(Z,Ye),yt&&ta(Z,ct),Qe;if(Ye===null){for(;!Rt.done;ct++,Rt=$.next())Rt=Se(Z,Rt.value,ve),Rt!==null&&(X=d(Rt,X,ct),At===null?Qe=Rt:At.sibling=Rt,At=Rt);return yt&&ta(Z,ct),Qe}for(Ye=o(Ye);!Rt.done;ct++,Rt=$.next())Rt=ce(Ye,Z,ct,Rt.value,ve),Rt!==null&&(t&&Rt.alternate!==null&&Ye.delete(Rt.key===null?ct:Rt.key),X=d(Rt,X,ct),At===null?Qe=Rt:At.sibling=Rt,At=Rt);return t&&Ye.forEach(function(by){return n(Z,by)}),yt&&ta(Z,ct),Qe}function kt(Z,X,$,ve){if(typeof $=="object"&&$!==null&&$.type===C&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case M:e:{for(var Qe=$.key;X!==null;){if(X.key===Qe){if(Qe=$.type,Qe===C){if(X.tag===7){a(Z,X.sibling),ve=c(X,$.props.children),ve.return=Z,Z=ve;break e}}else if(X.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===T&&Tr(Qe)===X.type){a(Z,X.sibling),ve=c(X,$.props),mo(ve,$),ve.return=Z,Z=ve;break e}a(Z,X);break}else n(Z,X);X=X.sibling}$.type===C?(ve=Sr($.props.children,Z.mode,ve,$.key),ve.return=Z,Z=ve):(ve=Ml($.type,$.key,$.props,null,Z.mode,ve),mo(ve,$),ve.return=Z,Z=ve)}return x(Z);case E:e:{for(Qe=$.key;X!==null;){if(X.key===Qe)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){a(Z,X.sibling),ve=c(X,$.children||[]),ve.return=Z,Z=ve;break e}else{a(Z,X);break}else n(Z,X);X=X.sibling}ve=Pc($,Z.mode,ve),ve.return=Z,Z=ve}return x(Z);case T:return $=Tr($),kt(Z,X,$,ve)}if(W($))return je(Z,X,$,ve);if(Y($)){if(Qe=Y($),typeof Qe!="function")throw Error(r(150));return $=Qe.call($),$e(Z,X,$,ve)}if(typeof $.then=="function")return kt(Z,X,wl($),ve);if($.$$typeof===U)return kt(Z,X,Tl(Z,$),ve);Dl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(a(Z,X.sibling),ve=c(X,$),ve.return=Z,Z=ve):(a(Z,X),ve=Oc($,Z.mode,ve),ve.return=Z,Z=ve),x(Z)):a(Z,X)}return function(Z,X,$,ve){try{po=0;var Qe=kt(Z,X,$,ve);return os=null,Qe}catch(Ye){if(Ye===ss||Ye===Rl)throw Ye;var At=Jn(29,Ye,null,Z.mode);return At.lanes=ve,At.return=Z,At}finally{}}}var Rr=_m(!0),vm=_m(!1),Ha=!1;function qc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yc(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(wt&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=yl(t),tm(t,null,a),n}return Sl(t,o,n,a),yl(t)}function go(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,li(t,a)}}function Zc(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?c=d=x:d=d.next=x,a=a.next}while(a!==null);d===null?c=d=n:d=d.next=n}else c=d=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Kc=!1;function _o(){if(Kc){var t=rs;if(t!==null)throw t}}function vo(t,n,a,o){Kc=!1;var c=t.updateQueue;Ha=!1;var d=c.firstBaseUpdate,x=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var H=R,ee=H.next;H.next=null,x===null?d=ee:x.next=ee,x=H;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,R=pe.lastBaseUpdate,R!==x&&(R===null?pe.firstBaseUpdate=ee:R.next=ee,pe.lastBaseUpdate=H))}if(d!==null){var Se=c.baseState;x=0,pe=ee=H=null,R=d;do{var ae=R.lane&-536870913,ce=ae!==R.lane;if(ce?(xt&ae)===ae:(o&ae)===ae){ae!==0&&ae===as&&(Kc=!0),pe!==null&&(pe=pe.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var je=t,$e=R;ae=n;var kt=a;switch($e.tag){case 1:if(je=$e.payload,typeof je=="function"){Se=je.call(kt,Se,ae);break e}Se=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=$e.payload,ae=typeof je=="function"?je.call(kt,Se,ae):je,ae==null)break e;Se=_({},Se,ae);break e;case 2:Ha=!0}}ae=R.callback,ae!==null&&(t.flags|=64,ce&&(t.flags|=8192),ce=c.callbacks,ce===null?c.callbacks=[ae]:ce.push(ae))}else ce={lane:ae,tag:R.tag,payload:R.payload,callback:R.callback,next:null},pe===null?(ee=pe=ce,H=Se):pe=pe.next=ce,x|=ae;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;ce=R,R=ce.next,ce.next=null,c.lastBaseUpdate=ce,c.shared.pending=null}}while(!0);pe===null&&(H=Se),c.baseState=H,c.firstBaseUpdate=ee,c.lastBaseUpdate=pe,d===null&&(c.shared.lanes=0),qa|=x,t.lanes=x,t.memoizedState=Se}}function xm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Sm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)xm(a[t],n)}var ls=O(null),Nl=O(0);function ym(t,n){t=da,Me(Nl,t),Me(ls,n),da=t|n.baseLanes}function Qc(){Me(Nl,da),Me(ls,ls.current)}function Jc(){da=Nl.current,Q(ls),Q(Nl)}var $n=O(null),pi=null;function ka(t){var n=t.alternate;Me(ln,ln.current&1),Me($n,t),pi===null&&(n===null||ls.current!==null||n.memoizedState!==null)&&(pi=t)}function $c(t){Me(ln,ln.current),Me($n,t),pi===null&&(pi=t)}function Mm(t){t.tag===22?(Me(ln,ln.current),Me($n,t),pi===null&&(pi=t)):Xa()}function Xa(){Me(ln,ln.current),Me($n,$n.current)}function ei(t){Q($n),pi===t&&(pi=null),Q(ln)}var ln=O(0);function Ul(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||sd(a)||od(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var aa=0,lt=null,Gt=null,hn=null,Ll=!1,us=!1,Cr=!1,Ol=0,xo=0,cs=null,hS=0;function an(){throw Error(r(321))}function ef(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Qn(t[a],n[a]))return!1;return!0}function tf(t,n,a,o,c,d){return aa=d,lt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,N.H=t===null||t.memoizedState===null?rg:_f,Cr=!1,d=a(o,c),Cr=!1,us&&(d=Em(n,a,o,c)),bm(t),d}function bm(t){N.H=Mo;var n=Gt!==null&&Gt.next!==null;if(aa=0,hn=Gt=lt=null,Ll=!1,xo=0,cs=null,n)throw Error(r(300));t===null||pn||(t=t.dependencies,t!==null&&El(t)&&(pn=!0))}function Em(t,n,a,o){lt=t;var c=0;do{if(us&&(cs=null),xo=0,us=!1,25<=c)throw Error(r(301));if(c+=1,hn=Gt=null,t.updateQueue!=null){var d=t.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}N.H=sg,d=n(a,o)}while(us);return d}function pS(){var t=N.H,n=t.useState()[0];return n=typeof n.then=="function"?So(n):n,t=t.useState()[0],(Gt!==null?Gt.memoizedState:null)!==t&&(lt.flags|=1024),n}function nf(){var t=Ol!==0;return Ol=0,t}function af(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function rf(t){if(Ll){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ll=!1}aa=0,hn=Gt=lt=null,us=!1,xo=Ol=0,cs=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?lt.memoizedState=hn=t:hn=hn.next=t,hn}function un(){if(Gt===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var n=hn===null?lt.memoizedState:hn.next;if(n!==null)hn=n,Gt=t;else{if(t===null)throw lt.alternate===null?Error(r(467)):Error(r(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},hn===null?lt.memoizedState=hn=t:hn=hn.next=t}return hn}function Pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function So(t){var n=xo;return xo+=1,cs===null&&(cs=[]),t=pm(cs,t,n),n=lt,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,N.H=n===null||n.memoizedState===null?rg:_f),t}function Fl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return So(t);if(t.$$typeof===U)return Rn(t)}throw Error(r(438,String(t)))}function sf(t){var n=null,a=lt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=lt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Pl(),lt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=K;return n.index++,a}function ra(t,n){return typeof n=="function"?n(t):n}function Bl(t){var n=un();return of(n,Gt,t)}function of(t,n,a){var o=t.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var c=t.baseQueue,d=o.pending;if(d!==null){if(c!==null){var x=c.next;c.next=d.next,d.next=x}n.baseQueue=c=d,o.pending=null}if(d=t.baseState,c===null)t.memoizedState=d;else{n=c.next;var R=x=null,H=null,ee=n,pe=!1;do{var Se=ee.lane&-536870913;if(Se!==ee.lane?(xt&Se)===Se:(aa&Se)===Se){var ae=ee.revertLane;if(ae===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),Se===as&&(pe=!0);else if((aa&ae)===ae){ee=ee.next,ae===as&&(pe=!0);continue}else Se={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},H===null?(R=H=Se,x=d):H=H.next=Se,lt.lanes|=ae,qa|=ae;Se=ee.action,Cr&&a(d,Se),d=ee.hasEagerState?ee.eagerState:a(d,Se)}else ae={lane:Se,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},H===null?(R=H=ae,x=d):H=H.next=ae,lt.lanes|=Se,qa|=Se;ee=ee.next}while(ee!==null&&ee!==n);if(H===null?x=d:H.next=R,!Qn(d,t.memoizedState)&&(pn=!0,pe&&(a=rs,a!==null)))throw a;t.memoizedState=d,t.baseState=x,t.baseQueue=H,o.lastRenderedState=d}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function lf(t){var n=un(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,d=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do d=t(d,x.action),x=x.next;while(x!==c);Qn(d,n.memoizedState)||(pn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,o]}function Tm(t,n,a){var o=lt,c=un(),d=yt;if(d){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!Qn((Gt||c).memoizedState,a);if(x&&(c.memoizedState=a,pn=!0),c=c.queue,ff(Cm.bind(null,o,c,t),[t]),c.getSnapshot!==n||x||hn!==null&&hn.memoizedState.tag&1){if(o.flags|=2048,fs(9,{destroy:void 0},Rm.bind(null,o,c,a,n),null),jt===null)throw Error(r(349));d||(aa&127)!==0||Am(o,n,a)}return a}function Am(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=lt.updateQueue,n===null?(n=Pl(),lt.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Rm(t,n,a,o){n.value=a,n.getSnapshot=o,wm(n)&&Dm(t)}function Cm(t,n,a){return a(function(){wm(n)&&Dm(t)})}function wm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Qn(t,a)}catch{return!0}}function Dm(t){var n=xr(t,2);n!==null&&Wn(n,t,2)}function uf(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),Cr){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:t},n}function Nm(t,n,a,o){return t.baseState=a,of(t,Gt,typeof o=="function"?o:ra)}function mS(t,n,a,o,c){if(Hl(t))throw Error(r(485));if(t=n.action,t!==null){var d={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){d.listeners.push(x)}};N.T!==null?a(!0):d.isTransition=!1,o(d),a=n.pending,a===null?(d.next=n.pending=d,Um(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Um(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var d=N.T,x={};N.T=x;try{var R=a(c,o),H=N.S;H!==null&&H(x,R),Lm(t,n,R)}catch(ee){cf(t,n,ee)}finally{d!==null&&x.types!==null&&(d.types=x.types),N.T=d}}else try{d=a(c,o),Lm(t,n,d)}catch(ee){cf(t,n,ee)}}function Lm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Om(t,n,o)},function(o){return cf(t,n,o)}):Om(t,n,a)}function Om(t,n,a){n.status="fulfilled",n.value=a,Pm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Um(t,a)))}function cf(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Pm(n),n=n.next;while(n!==o)}t.action=null}function Pm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Fm(t,n){return n}function Bm(t,n){if(yt){var a=jt.formState;if(a!==null){e:{var o=lt;if(yt){if(Yt){t:{for(var c=Yt,d=hi;c.nodeType!==8;){if(!d){c=null;break t}if(c=mi(c.nextSibling),c===null){c=null;break t}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){Yt=mi(c.nextSibling),o=c.data==="F!";break e}}Ia(o)}o=!1}o&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fm,lastRenderedState:n},a.queue=o,a=ng.bind(null,lt,o),o.dispatch=a,o=uf(!1),d=gf.bind(null,lt,!1,o.queue),o=Bn(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=mS.bind(null,lt,c,d,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function Im(t){var n=un();return zm(n,Gt,t)}function zm(t,n,a){if(n=of(t,n,Fm)[0],t=Bl(ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=So(n)}catch(x){throw x===ss?Rl:x}else o=n;n=un();var c=n.queue,d=c.dispatch;return a!==n.memoizedState&&(lt.flags|=2048,fs(9,{destroy:void 0},gS.bind(null,c,a),null)),[o,d,t]}function gS(t,n){t.action=n}function Hm(t){var n=un(),a=Gt;if(a!==null)return zm(n,a,t);un(),n=n.memoizedState,a=un();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function fs(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=lt.updateQueue,n===null&&(n=Pl(),lt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Gm(){return un().memoizedState}function Il(t,n,a,o){var c=Bn();lt.flags|=t,c.memoizedState=fs(1|n,{destroy:void 0},a,o===void 0?null:o)}function zl(t,n,a,o){var c=un();o=o===void 0?null:o;var d=c.memoizedState.inst;Gt!==null&&o!==null&&ef(o,Gt.memoizedState.deps)?c.memoizedState=fs(n,d,a,o):(lt.flags|=t,c.memoizedState=fs(1|n,d,a,o))}function Vm(t,n){Il(8390656,8,t,n)}function ff(t,n){zl(2048,8,t,n)}function _S(t){lt.flags|=4;var n=lt.updateQueue;if(n===null)n=Pl(),lt.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function km(t){var n=un().memoizedState;return _S({ref:n,nextImpl:t}),function(){if((wt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Xm(t,n){return zl(4,2,t,n)}function Wm(t,n){return zl(4,4,t,n)}function jm(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function qm(t,n,a){a=a!=null?a.concat([t]):null,zl(4,4,jm.bind(null,n,t),a)}function df(){}function Ym(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&ef(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Zm(t,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&ef(n,o[1]))return o[0];if(o=t(),Cr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o}function hf(t,n,a){return a===void 0||(aa&1073741824)!==0&&(xt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kg(),lt.lanes|=t,qa|=t,a)}function Km(t,n,a,o){return Qn(a,n)?a:ls.current!==null?(t=hf(t,a,o),Qn(t,n)||(pn=!0),t):(aa&42)===0||(aa&1073741824)!==0&&(xt&261930)===0?(pn=!0,t.memoizedState=a):(t=Kg(),lt.lanes|=t,qa|=t,n)}function Qm(t,n,a,o,c){var d=I.p;I.p=d!==0&&8>d?d:8;var x=N.T,R={};N.T=R,gf(t,!1,n,a);try{var H=c(),ee=N.S;if(ee!==null&&ee(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var pe=dS(H,o);yo(t,n,pe,ii(t))}else yo(t,n,o,ii(t))}catch(Se){yo(t,n,{then:function(){},status:"rejected",reason:Se},ii())}finally{I.p=d,x!==null&&R.types!==null&&(x.types=R.types),N.T=x}}function vS(){}function pf(t,n,a,o){if(t.tag!==5)throw Error(r(476));var c=Jm(t).queue;Qm(t,c,n,oe,a===null?vS:function(){return $m(t),a(o)})}function Jm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function $m(t){var n=Jm(t);n.next===null&&(n=t.alternate.memoizedState),yo(t,n.next.queue,{},ii())}function mf(){return Rn(Io)}function eg(){return un().memoizedState}function tg(){return un().memoizedState}function xS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ii();t=Ga(a);var o=Va(n,t,a);o!==null&&(Wn(o,n,a),go(o,n,a)),n={cache:kc()},t.payload=n;return}n=n.return}}function SS(t,n,a){var o=ii();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hl(t)?ig(n,a):(a=Uc(t,n,a,o),a!==null&&(Wn(a,t,o),ag(a,n,o)))}function ng(t,n,a){var o=ii();yo(t,n,a,o)}function yo(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Hl(t))ig(n,c);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var x=n.lastRenderedState,R=d(x,a);if(c.hasEagerState=!0,c.eagerState=R,Qn(R,x))return Sl(t,n,c,0),jt===null&&xl(),!1}catch{}finally{}if(a=Uc(t,n,c,o),a!==null)return Wn(a,t,o),ag(a,n,o),!0}return!1}function gf(t,n,a,o){if(o={lane:2,revertLane:Yf(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Hl(t)){if(n)throw Error(r(479))}else n=Uc(t,a,o,2),n!==null&&Wn(n,t,2)}function Hl(t){var n=t.alternate;return t===lt||n!==null&&n===lt}function ig(t,n){us=Ll=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function ag(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,li(t,a)}}var Mo={readContext:Rn,use:Fl,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an};Mo.useEffectEvent=an;var rg={readContext:Rn,use:Fl,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:Vm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Il(4194308,4,jm.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Il(4194308,4,t,n)},useInsertionEffect:function(t,n){Il(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var o=t();if(Cr){Pe(!0);try{t()}finally{Pe(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=Bn();if(a!==void 0){var c=a(n);if(Cr){Pe(!0);try{a(n)}finally{Pe(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=SS.bind(null,lt,t),[o.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=uf(t);var n=t.queue,a=ng.bind(null,lt,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:df,useDeferredValue:function(t,n){var a=Bn();return hf(a,t,n)},useTransition:function(){var t=uf(!1);return t=Qm.bind(null,lt,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=lt,c=Bn();if(yt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),jt===null)throw Error(r(349));(xt&127)!==0||Am(o,n,a)}c.memoizedState=a;var d={value:a,getSnapshot:n};return c.queue=d,Vm(Cm.bind(null,o,d,t),[t]),o.flags|=2048,fs(9,{destroy:void 0},Rm.bind(null,o,d,a,n),null),a},useId:function(){var t=Bn(),n=jt.identifierPrefix;if(yt){var a=Ii,o=Bi;a=(o&~(1<<32-Fe(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Ol++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=hS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:mf,useFormState:Bm,useActionState:Bm,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=gf.bind(null,lt,!0,a),a.dispatch=n,[t,n]},useMemoCache:sf,useCacheRefresh:function(){return Bn().memoizedState=xS.bind(null,lt)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((wt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},_f={readContext:Rn,use:Fl,useCallback:Ym,useContext:Rn,useEffect:ff,useImperativeHandle:qm,useInsertionEffect:Xm,useLayoutEffect:Wm,useMemo:Zm,useReducer:Bl,useRef:Gm,useState:function(){return Bl(ra)},useDebugValue:df,useDeferredValue:function(t,n){var a=un();return Km(a,Gt.memoizedState,t,n)},useTransition:function(){var t=Bl(ra)[0],n=un().memoizedState;return[typeof t=="boolean"?t:So(t),n]},useSyncExternalStore:Tm,useId:eg,useHostTransitionStatus:mf,useFormState:Im,useActionState:Im,useOptimistic:function(t,n){var a=un();return Nm(a,Gt,t,n)},useMemoCache:sf,useCacheRefresh:tg};_f.useEffectEvent=km;var sg={readContext:Rn,use:Fl,useCallback:Ym,useContext:Rn,useEffect:ff,useImperativeHandle:qm,useInsertionEffect:Xm,useLayoutEffect:Wm,useMemo:Zm,useReducer:lf,useRef:Gm,useState:function(){return lf(ra)},useDebugValue:df,useDeferredValue:function(t,n){var a=un();return Gt===null?hf(a,t,n):Km(a,Gt.memoizedState,t,n)},useTransition:function(){var t=lf(ra)[0],n=un().memoizedState;return[typeof t=="boolean"?t:So(t),n]},useSyncExternalStore:Tm,useId:eg,useHostTransitionStatus:mf,useFormState:Hm,useActionState:Hm,useOptimistic:function(t,n){var a=un();return Gt!==null?Nm(a,Gt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:sf,useCacheRefresh:tg};sg.useEffectEvent=km;function vf(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:_({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var xf={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=ii(),c=Ga(o);c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,o),n!==null&&(Wn(n,t,o),go(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=ii(),c=Ga(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,o),n!==null&&(Wn(n,t,o),go(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ii(),o=Ga(a);o.tag=2,n!=null&&(o.callback=n),n=Va(t,o,a),n!==null&&(Wn(n,t,a),go(n,t,a))}};function og(t,n,a,o,c,d,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,d,x):n.prototype&&n.prototype.isPureReactComponent?!oo(a,o)||!oo(c,d):!0}function lg(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&xf.enqueueReplaceState(n,n.state,null)}function wr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=_({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function ug(t){vl(t)}function cg(t){console.error(t)}function fg(t){vl(t)}function Gl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function dg(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Sf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){Gl(t,n)},a}function hg(t){return t=Ga(t),t.tag=3,t}function pg(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var d=o.value;t.payload=function(){return c(d)},t.callback=function(){dg(n,a,o)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){dg(n,a,o),typeof c!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var R=o.stack;this.componentDidCatch(o.value,{componentStack:R!==null?R:""})})}function yS(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&is(n,a,c,!0),a=$n.current,a!==null){switch(a.tag){case 31:case 13:return pi===null?$l():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Wf(t,o,c)),!1;case 22:return a.flags|=65536,o===Cl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Wf(t,o,c)),!1}throw Error(r(435,a.tag))}return Wf(t,o,c),$l(),!1}if(yt)return n=$n.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==Ic&&(t=Error(r(422),{cause:o}),co(ci(t,a)))):(o!==Ic&&(n=Error(r(423),{cause:o}),co(ci(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=ci(o,a),c=Sf(t.stateNode,o,c),Zc(t,c),rn!==4&&(rn=2)),!1;var d=Error(r(520),{cause:o});if(d=ci(d,a),Do===null?Do=[d]:Do.push(d),rn!==4&&(rn=2),n===null)return!0;o=ci(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Sf(a.stateNode,o,t),Zc(a,t),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ya===null||!Ya.has(d))))return a.flags|=65536,c&=-c,a.lanes|=c,c=hg(c),pg(c,t,a,o),Zc(a,c),!1}a=a.return}while(a!==null);return!1}var yf=Error(r(461)),pn=!1;function Cn(t,n,a,o){n.child=t===null?vm(n,null,a,o):Rr(n,t.child,a,o)}function mg(t,n,a,o,c){a=a.render;var d=n.ref;if("ref"in o){var x={};for(var R in o)R!=="ref"&&(x[R]=o[R])}else x=o;return br(n),o=tf(t,n,a,x,d,c),R=nf(),t!==null&&!pn?(af(t,n,c),sa(t,n,c)):(yt&&R&&Fc(n),n.flags|=1,Cn(t,n,o,c),n.child)}function gg(t,n,a,o,c){if(t===null){var d=a.type;return typeof d=="function"&&!Lc(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,_g(t,n,d,o,c)):(t=Ml(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(d=t.child,!wf(t,c)){var x=d.memoizedProps;if(a=a.compare,a=a!==null?a:oo,a(x,o)&&t.ref===n.ref)return sa(t,n,c)}return n.flags|=1,t=ea(d,o),t.ref=n.ref,t.return=n,n.child=t}function _g(t,n,a,o,c){if(t!==null){var d=t.memoizedProps;if(oo(d,o)&&t.ref===n.ref)if(pn=!1,n.pendingProps=o=d,wf(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,sa(t,n,c)}return Mf(t,n,a,o,c)}function vg(t,n,a,o){var c=o.children,d=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~d}else o=0,n.child=null;return xg(t,n,d,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Al(n,d!==null?d.cachePool:null),d!==null?ym(n,d):Qc(),Mm(n);else return o=n.lanes=536870912,xg(t,n,d!==null?d.baseLanes|a:a,a,o)}else d!==null?(Al(n,d.cachePool),ym(n,d),Xa(),n.memoizedState=null):(t!==null&&Al(n,null),Qc(),Xa());return Cn(t,n,c,a),n.child}function bo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function xg(t,n,a,o,c){var d=Wc();return d=d===null?null:{parent:dn._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},t!==null&&Al(n,null),Qc(),Mm(n),t!==null&&is(t,n,o,!0),n.childLanes=c,null}function Vl(t,n){return n=Xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Sg(t,n,a){return Rr(n,t.child,null,a),t=Vl(n,n.pendingProps),t.flags|=2,ei(n),n.memoizedState=null,t}function MS(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(yt){if(o.mode==="hidden")return t=Vl(n,o),n.lanes=536870912,bo(null,t);if($c(n),(t=Yt)?(t=U0(t,hi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=im(t),a.return=n,n.child=a,An=n,Yt=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return Vl(n,o)}var d=t.memoizedState;if(d!==null){var x=d.dehydrated;if($c(n),c)if(n.flags&256)n.flags&=-257,n=Sg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(pn||is(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(o=jt,o!==null&&(x=Yn(o,a),x!==0&&x!==d.retryLane))throw d.retryLane=x,xr(t,x),Wn(o,t,x),yf;$l(),n=Sg(t,n,a)}else t=d.treeContext,Yt=mi(x.nextSibling),An=n,yt=!0,Ba=null,hi=!1,t!==null&&sm(n,t),n=Vl(n,o),n.flags|=4096;return n}return t=ea(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function kl(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Mf(t,n,a,o,c){return br(n),a=tf(t,n,a,o,void 0,c),o=nf(),t!==null&&!pn?(af(t,n,c),sa(t,n,c)):(yt&&o&&Fc(n),n.flags|=1,Cn(t,n,a,c),n.child)}function yg(t,n,a,o,c,d){return br(n),n.updateQueue=null,a=Em(n,o,a,c),bm(t),o=nf(),t!==null&&!pn?(af(t,n,d),sa(t,n,d)):(yt&&o&&Fc(n),n.flags|=1,Cn(t,n,a,d),n.child)}function Mg(t,n,a,o,c){if(br(n),n.stateNode===null){var d=$r,x=a.contextType;typeof x=="object"&&x!==null&&(d=Rn(x)),d=new a(o,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=xf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=o,d.state=n.memoizedState,d.refs={},qc(n),x=a.contextType,d.context=typeof x=="object"&&x!==null?Rn(x):$r,d.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(vf(n,a,x,o),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(x=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),x!==d.state&&xf.enqueueReplaceState(d,d.state,null),vo(n,o,d,c),_o(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){d=n.stateNode;var R=n.memoizedProps,H=wr(a,R);d.props=H;var ee=d.context,pe=a.contextType;x=$r,typeof pe=="object"&&pe!==null&&(x=Rn(pe));var Se=a.getDerivedStateFromProps;pe=typeof Se=="function"||typeof d.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,pe||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(R||ee!==x)&&lg(n,d,o,x),Ha=!1;var ae=n.memoizedState;d.state=ae,vo(n,o,d,c),_o(),ee=n.memoizedState,R||ae!==ee||Ha?(typeof Se=="function"&&(vf(n,a,Se,o),ee=n.memoizedState),(H=Ha||og(n,a,H,o,ae,ee,x))?(pe||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ee),d.props=o,d.state=ee,d.context=x,o=H):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{d=n.stateNode,Yc(t,n),x=n.memoizedProps,pe=wr(a,x),d.props=pe,Se=n.pendingProps,ae=d.context,ee=a.contextType,H=$r,typeof ee=="object"&&ee!==null&&(H=Rn(ee)),R=a.getDerivedStateFromProps,(ee=typeof R=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(x!==Se||ae!==H)&&lg(n,d,o,H),Ha=!1,ae=n.memoizedState,d.state=ae,vo(n,o,d,c),_o();var ce=n.memoizedState;x!==Se||ae!==ce||Ha||t!==null&&t.dependencies!==null&&El(t.dependencies)?(typeof R=="function"&&(vf(n,a,R,o),ce=n.memoizedState),(pe=Ha||og(n,a,pe,o,ae,ce,H)||t!==null&&t.dependencies!==null&&El(t.dependencies))?(ee||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(o,ce,H),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(o,ce,H)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||x===t.memoizedProps&&ae===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&ae===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ce),d.props=o,d.state=ce,d.context=H,o=pe):(typeof d.componentDidUpdate!="function"||x===t.memoizedProps&&ae===t.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&ae===t.memoizedState||(n.flags|=1024),o=!1)}return d=o,kl(t,n),o=(n.flags&128)!==0,d||o?(d=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,t!==null&&o?(n.child=Rr(n,t.child,null,c),n.child=Rr(n,null,a,c)):Cn(t,n,a,c),n.memoizedState=d.state,t=n.child):t=sa(t,n,c),t}function bg(t,n,a,o){return yr(),n.flags|=256,Cn(t,n,a,o),n.child}var bf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ef(t){return{baseLanes:t,cachePool:dm()}}function Tf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ni),t}function Eg(t,n,a){var o=n.pendingProps,c=!1,d=(n.flags&128)!==0,x;if((x=d)||(x=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(yt){if(c?ka(n):Xa(),(t=Yt)?(t=U0(t,hi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Fa!==null?{id:Bi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},a=im(t),a.return=n,n.child=a,An=n,Yt=null)):t=null,t===null)throw Ia(n);return od(t)?n.lanes=32:n.lanes=536870912,null}var R=o.children;return o=o.fallback,c?(Xa(),c=n.mode,R=Xl({mode:"hidden",children:R},c),o=Sr(o,c,a,null),R.return=n,o.return=n,R.sibling=o,n.child=R,o=n.child,o.memoizedState=Ef(a),o.childLanes=Tf(t,x,a),n.memoizedState=bf,bo(null,o)):(ka(n),Af(n,R))}var H=t.memoizedState;if(H!==null&&(R=H.dehydrated,R!==null)){if(d)n.flags&256?(ka(n),n.flags&=-257,n=Rf(t,n,a)):n.memoizedState!==null?(Xa(),n.child=t.child,n.flags|=128,n=null):(Xa(),R=o.fallback,c=n.mode,o=Xl({mode:"visible",children:o.children},c),R=Sr(R,c,a,null),R.flags|=2,o.return=n,R.return=n,o.sibling=R,n.child=o,Rr(n,t.child,null,a),o=n.child,o.memoizedState=Ef(a),o.childLanes=Tf(t,x,a),n.memoizedState=bf,n=bo(null,o));else if(ka(n),od(R)){if(x=R.nextSibling&&R.nextSibling.dataset,x)var ee=x.dgst;x=ee,o=Error(r(419)),o.stack="",o.digest=x,co({value:o,source:null,stack:null}),n=Rf(t,n,a)}else if(pn||is(t,n,a,!1),x=(a&t.childLanes)!==0,pn||x){if(x=jt,x!==null&&(o=Yn(x,a),o!==0&&o!==H.retryLane))throw H.retryLane=o,xr(t,o),Wn(x,t,o),yf;sd(R)||$l(),n=Rf(t,n,a)}else sd(R)?(n.flags|=192,n.child=t.child,n=null):(t=H.treeContext,Yt=mi(R.nextSibling),An=n,yt=!0,Ba=null,hi=!1,t!==null&&sm(n,t),n=Af(n,o.children),n.flags|=4096);return n}return c?(Xa(),R=o.fallback,c=n.mode,H=t.child,ee=H.sibling,o=ea(H,{mode:"hidden",children:o.children}),o.subtreeFlags=H.subtreeFlags&65011712,ee!==null?R=ea(ee,R):(R=Sr(R,c,a,null),R.flags|=2),R.return=n,o.return=n,o.sibling=R,n.child=o,bo(null,o),o=n.child,R=t.child.memoizedState,R===null?R=Ef(a):(c=R.cachePool,c!==null?(H=dn._currentValue,c=c.parent!==H?{parent:H,pool:H}:c):c=dm(),R={baseLanes:R.baseLanes|a,cachePool:c}),o.memoizedState=R,o.childLanes=Tf(t,x,a),n.memoizedState=bf,bo(t.child,o)):(ka(n),a=t.child,t=a.sibling,a=ea(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Af(t,n){return n=Xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xl(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function Rf(t,n,a){return Rr(n,t.child,null,a),t=Af(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Tg(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Gc(t.return,n,a)}function Cf(t,n,a,o,c,d){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:d}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=o,x.tail=a,x.tailMode=c,x.treeForkCount=d)}function Ag(t,n,a){var o=n.pendingProps,c=o.revealOrder,d=o.tail;o=o.children;var x=ln.current,R=(x&2)!==0;if(R?(x=x&1|2,n.flags|=128):x&=1,Me(ln,x),Cn(t,n,o,a),o=yt?uo:0,!R&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tg(t,a,n);else if(t.tag===19)Tg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)t=a.alternate,t!==null&&Ul(t)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Cf(n,!1,c,a,d,o);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Ul(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Cf(n,!0,a,null,d,o);break;case"together":Cf(n,!1,null,null,void 0,o);break;default:n.memoizedState=null}return n.child}function sa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(is(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ea(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ea(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function wf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&El(t)))}function bS(t,n,a){switch(n.tag){case 3:he(n,n.stateNode.containerInfo),za(n,dn,t.memoizedState.cache),yr();break;case 27:case 5:et(n);break;case 4:he(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,$c(n),null;break;case 13:var o=n.memoizedState;if(o!==null)return o.dehydrated!==null?(ka(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Eg(t,n,a):(ka(n),t=sa(t,n,a),t!==null?t.sibling:null);ka(n);break;case 19:var c=(t.flags&128)!==0;if(o=(a&n.childLanes)!==0,o||(is(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return Ag(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Me(ln,ln.current),o)break;return null;case 22:return n.lanes=0,vg(t,n,a,n.pendingProps);case 24:za(n,dn,t.memoizedState.cache)}return sa(t,n,a)}function Rg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!wf(t,a)&&(n.flags&128)===0)return pn=!1,bS(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,yt&&(n.flags&1048576)!==0&&rm(n,uo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(t=Tr(n.elementType),n.type=t,typeof t=="function")Lc(t)?(o=wr(t,o),n.tag=1,n=Mg(null,n,t,o,a)):(n.tag=0,n=Mf(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===L){n.tag=11,n=mg(null,n,t,o,a);break e}else if(c===B){n.tag=14,n=gg(null,n,t,o,a);break e}}throw n=me(t)||t,Error(r(306,n,""))}}return n;case 0:return Mf(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=wr(o,n.pendingProps),Mg(t,n,o,c,a);case 3:e:{if(he(n,n.stateNode.containerInfo),t===null)throw Error(r(387));o=n.pendingProps;var d=n.memoizedState;c=d.element,Yc(t,n),vo(n,o,null,a);var x=n.memoizedState;if(o=x.cache,za(n,dn,o),o!==d.cache&&Vc(n,[dn],a,!0),_o(),o=x.element,d.isDehydrated)if(d={element:o,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=bg(t,n,o,a);break e}else if(o!==c){c=ci(Error(r(424)),n),co(c),n=bg(t,n,o,a);break e}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Yt=mi(t.firstChild),An=n,yt=!0,Ba=null,hi=!0,a=vm(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(yr(),o===c){n=sa(t,n,a);break e}Cn(t,n,o,a)}n=n.child}return n;case 26:return kl(t,n),t===null?(a=I0(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(a=n.type,t=n.pendingProps,o=su(re.current).createElement(a),o[on]=n,o[Tn]=t,wn(o,a,t),fn(o),n.stateNode=o):n.memoizedState=I0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return et(n),t===null&&yt&&(o=n.stateNode=P0(n.type,n.pendingProps,re.current),An=n,hi=!0,c=Yt,Ja(n.type)?(ld=c,Yt=mi(o.firstChild)):Yt=c),Cn(t,n,n.pendingProps.children,a),kl(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&yt&&((c=o=Yt)&&(o=$S(o,n.type,n.pendingProps,hi),o!==null?(n.stateNode=o,An=n,Yt=mi(o.firstChild),hi=!1,c=!0):c=!1),c||Ia(n)),et(n),c=n.type,d=n.pendingProps,x=t!==null?t.memoizedProps:null,o=d.children,id(c,d)?o=null:x!==null&&id(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=tf(t,n,pS,null,null,a),Io._currentValue=c),kl(t,n),Cn(t,n,o,a),n.child;case 6:return t===null&&yt&&((t=a=Yt)&&(a=ey(a,n.pendingProps,hi),a!==null?(n.stateNode=a,An=n,Yt=null,t=!0):t=!1),t||Ia(n)),null;case 13:return Eg(t,n,a);case 4:return he(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=Rr(n,null,o,a):Cn(t,n,o,a),n.child;case 11:return mg(t,n,n.type,n.pendingProps,a);case 7:return Cn(t,n,n.pendingProps,a),n.child;case 8:return Cn(t,n,n.pendingProps.children,a),n.child;case 12:return Cn(t,n,n.pendingProps.children,a),n.child;case 10:return o=n.pendingProps,za(n,n.type,o.value),Cn(t,n,o.children,a),n.child;case 9:return c=n.type._context,o=n.pendingProps.children,br(n),c=Rn(c),o=o(c),n.flags|=1,Cn(t,n,o,a),n.child;case 14:return gg(t,n,n.type,n.pendingProps,a);case 15:return _g(t,n,n.type,n.pendingProps,a);case 19:return Ag(t,n,a);case 31:return MS(t,n,a);case 22:return vg(t,n,a,n.pendingProps);case 24:return br(n),o=Rn(dn),t===null?(c=Wc(),c===null&&(c=jt,d=kc(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=a),c=d),n.memoizedState={parent:o,cache:c},qc(n),za(n,dn,c)):((t.lanes&a)!==0&&(Yc(t,n),vo(n,null,null,a),_o()),c=t.memoizedState,d=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),za(n,dn,o)):(o=d.cache,za(n,dn,o),o!==c.cache&&Vc(n,[dn],a,!0))),Cn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function oa(t){t.flags|=4}function Df(t,n,a,o,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(e0())t.flags|=8192;else throw Ar=Cl,jc}else t.flags&=-16777217}function Cg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!k0(n))if(e0())t.flags|=8192;else throw Ar=Cl,jc}function Wl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ee():536870912,t.lanes|=n,ms|=n)}function Eo(t,n){if(!yt)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null}}function Zt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&65011712,o|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function ES(t,n,a){var o=n.pendingProps;switch(Bc(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Zt(n),null;case 1:return Zt(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),ia(dn),ze(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ns(n)?oa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,zc())),Zt(n),null;case 26:var c=n.type,d=n.memoizedState;return t===null?(oa(n),d!==null?(Zt(n),Cg(n,d)):(Zt(n),Df(n,c,null,o,a))):d?d!==t.memoizedState?(oa(n),Zt(n),Cg(n,d)):(Zt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&oa(n),Zt(n),Df(n,c,t,o,a)),null;case 27:if(Je(n),a=re.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&oa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Zt(n),null}t=Ae.current,ns(n)?om(n):(t=P0(c,o,a),n.stateNode=t,oa(n))}return Zt(n),null;case 5:if(Je(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&oa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return Zt(n),null}if(d=Ae.current,ns(n))om(n);else{var x=su(re.current);switch(d){case 1:d=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:d=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":d=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":d=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":d=x.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof o.is=="string"?x.createElement("select",{is:o.is}):x.createElement("select"),o.multiple?d.multiple=!0:o.size&&(d.size=o.size);break;default:d=typeof o.is=="string"?x.createElement(c,{is:o.is}):x.createElement(c)}}d[on]=n,d[Tn]=o;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)d.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=d;e:switch(wn(d,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&oa(n)}}return Zt(n),Df(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&oa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(t=re.current,ns(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=An,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[on]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||E0(t.nodeValue,a)),t||Ia(n,!0)}else t=su(t).createTextNode(o),t[on]=n,n.stateNode=t}return Zt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=ns(n),a!==null){if(t===null){if(!o)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[on]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),t=!1}else a=zc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ei(n),n):(ei(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Zt(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ns(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[on]=n}else yr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Zt(n),c=!1}else c=zc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ei(n),n):(ei(n),null)}return ei(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),d=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(d=o.memoizedState.cachePool.pool),d!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Wl(n,n.updateQueue),Zt(n),null);case 4:return ze(),t===null&&Jf(n.stateNode.containerInfo),Zt(n),null;case 10:return ia(n.type),Zt(n),null;case 19:if(Q(ln),o=n.memoizedState,o===null)return Zt(n),null;if(c=(n.flags&128)!==0,d=o.rendering,d===null)if(c)Eo(o,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(d=Ul(t),d!==null){for(n.flags|=128,Eo(o,!1),t=d.updateQueue,n.updateQueue=t,Wl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)nm(a,t),a=a.sibling;return Me(ln,ln.current&1|2),yt&&ta(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&Ce()>Kl&&(n.flags|=128,c=!0,Eo(o,!1),n.lanes=4194304)}else{if(!c)if(t=Ul(d),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Wl(n,t),Eo(o,!0),o.tail===null&&o.tailMode==="hidden"&&!d.alternate&&!yt)return Zt(n),null}else 2*Ce()-o.renderingStartTime>Kl&&a!==536870912&&(n.flags|=128,c=!0,Eo(o,!1),n.lanes=4194304);o.isBackwards?(d.sibling=n.child,n.child=d):(t=o.last,t!==null?t.sibling=d:n.child=d,o.last=d)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Ce(),t.sibling=null,a=ln.current,Me(ln,c?a&1|2:a&1),yt&&ta(n,o.treeForkCount),t):(Zt(n),null);case 22:case 23:return ei(n),Jc(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Zt(n),n.subtreeFlags&6&&(n.flags|=8192)):Zt(n),a=n.updateQueue,a!==null&&Wl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&Q(Er),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ia(dn),Zt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function TS(t,n){switch(Bc(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ia(dn),ze(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Je(n),null;case 31:if(n.memoizedState!==null){if(ei(n),n.alternate===null)throw Error(r(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ei(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));yr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Q(ln),null;case 4:return ze(),null;case 10:return ia(n.type),null;case 22:case 23:return ei(n),Jc(),t!==null&&Q(Er),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ia(dn),null;case 25:return null;default:return null}}function wg(t,n){switch(Bc(n),n.tag){case 3:ia(dn),ze();break;case 26:case 27:case 5:Je(n);break;case 4:ze();break;case 31:n.memoizedState!==null&&ei(n);break;case 13:ei(n);break;case 19:Q(ln);break;case 10:ia(n.type);break;case 22:case 23:ei(n),Jc(),t!==null&&Q(Er);break;case 24:ia(dn)}}function To(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var d=a.create,x=a.inst;o=d(),x.destroy=o}a=a.next}while(a!==c)}}catch(R){It(n,n.return,R)}}function Wa(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var d=c.next;o=d;do{if((o.tag&t)===t){var x=o.inst,R=x.destroy;if(R!==void 0){x.destroy=void 0,c=n;var H=a,ee=R;try{ee()}catch(pe){It(c,H,pe)}}}o=o.next}while(o!==d)}}catch(pe){It(n,n.return,pe)}}function Dg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Sm(n,a)}catch(o){It(t,t.return,o)}}}function Ng(t,n,a){a.props=wr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){It(t,n,o)}}function Ao(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(c){It(t,n,c)}}function zi(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){It(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){It(t,n,c)}else a.current=null}function Ug(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){It(t,t.return,c)}}function Nf(t,n,a){try{var o=t.stateNode;qS(o,t.type,a,n),o[Tn]=n}catch(c){It(t,t.return,c)}}function Lg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function Uf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Lg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Lf(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ji));else if(o!==4&&(o===27&&Ja(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(Lf(t,n,a),t=t.sibling;t!==null;)Lf(t,n,a),t=t.sibling}function jl(t,n,a){var o=t.tag;if(o===5||o===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(o!==4&&(o===27&&Ja(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(jl(t,n,a),t=t.sibling;t!==null;)jl(t,n,a),t=t.sibling}function Og(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);wn(n,o,a),n[on]=t,n[Tn]=a}catch(d){It(t,t.return,d)}}var la=!1,mn=!1,Of=!1,Pg=typeof WeakSet=="function"?WeakSet:Set,Mn=null;function AS(t,n){if(t=t.containerInfo,td=hu,t=qp(t),Ac(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var o=a.getSelection&&a.getSelection();if(o&&o.rangeCount!==0){a=o.anchorNode;var c=o.anchorOffset,d=o.focusNode;o=o.focusOffset;try{a.nodeType,d.nodeType}catch{a=null;break e}var x=0,R=-1,H=-1,ee=0,pe=0,Se=t,ae=null;t:for(;;){for(var ce;Se!==a||c!==0&&Se.nodeType!==3||(R=x+c),Se!==d||o!==0&&Se.nodeType!==3||(H=x+o),Se.nodeType===3&&(x+=Se.nodeValue.length),(ce=Se.firstChild)!==null;)ae=Se,Se=ce;for(;;){if(Se===t)break t;if(ae===a&&++ee===c&&(R=x),ae===d&&++pe===o&&(H=x),(ce=Se.nextSibling)!==null)break;Se=ae,ae=Se.parentNode}Se=ce}a=R===-1||H===-1?null:{start:R,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(nd={focusedElem:t,selectionRange:a},hu=!1,Mn=n;Mn!==null;)if(n=Mn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Mn=t;else for(;Mn!==null;){switch(n=Mn,d=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)c=t[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&d!==null){t=void 0,a=n,c=d.memoizedProps,d=d.memoizedState,o=a.stateNode;try{var je=wr(a.type,c);t=o.getSnapshotBeforeUpdate(je,d),o.__reactInternalSnapshotBeforeUpdate=t}catch($e){It(a,a.return,$e)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)rd(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":rd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,Mn=t;break}Mn=n.return}}function Fg(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ca(t,a),o&4&&To(5,a);break;case 1:if(ca(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){It(a,a.return,x)}else{var c=wr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){It(a,a.return,x)}}o&64&&Dg(a),o&512&&Ao(a,a.return);break;case 3:if(ca(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Sm(t,n)}catch(x){It(a,a.return,x)}}break;case 27:n===null&&o&4&&Og(a);case 26:case 5:ca(t,a),n===null&&o&4&&Ug(a),o&512&&Ao(a,a.return);break;case 12:ca(t,a);break;case 31:ca(t,a),o&4&&zg(t,a);break;case 13:ca(t,a),o&4&&Hg(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=PS.bind(null,a),ty(t,a))));break;case 22:if(o=a.memoizedState!==null||la,!o){n=n!==null&&n.memoizedState!==null||mn,c=la;var d=mn;la=o,(mn=n)&&!d?fa(t,a,(a.subtreeFlags&8772)!==0):ca(t,a),la=c,mn=d}break;case 30:break;default:ca(t,a)}}function Bg(t){var n=t.alternate;n!==null&&(t.alternate=null,Bg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&$s(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $t=null,Gn=!1;function ua(t,n,a){for(a=a.child;a!==null;)Ig(t,n,a),a=a.sibling}function Ig(t,n,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(fe,a)}catch{}switch(a.tag){case 26:mn||zi(a,n),ua(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mn||zi(a,n);var o=$t,c=Gn;Ja(a.type)&&($t=a.stateNode,Gn=!1),ua(t,n,a),Po(a.stateNode),$t=o,Gn=c;break;case 5:mn||zi(a,n);case 6:if(o=$t,c=Gn,$t=null,ua(t,n,a),$t=o,Gn=c,$t!==null)if(Gn)try{($t.nodeType===9?$t.body:$t.nodeName==="HTML"?$t.ownerDocument.body:$t).removeChild(a.stateNode)}catch(d){It(a,n,d)}else try{$t.removeChild(a.stateNode)}catch(d){It(a,n,d)}break;case 18:$t!==null&&(Gn?(t=$t,D0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),bs(t)):D0($t,a.stateNode));break;case 4:o=$t,c=Gn,$t=a.stateNode.containerInfo,Gn=!0,ua(t,n,a),$t=o,Gn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),mn||Wa(4,a,n),ua(t,n,a);break;case 1:mn||(zi(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Ng(a,n,o)),ua(t,n,a);break;case 21:ua(t,n,a);break;case 22:mn=(o=mn)||a.memoizedState!==null,ua(t,n,a),mn=o;break;default:ua(t,n,a)}}function zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{bs(t)}catch(a){It(n,n.return,a)}}}function Hg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{bs(t)}catch(a){It(n,n.return,a)}}function RS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Pg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Pg),n;default:throw Error(r(435,t.tag))}}function ql(t,n){var a=RS(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=FS.bind(null,t,o);o.then(c,c)}})}function Vn(t,n){var a=n.deletions;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o],d=t,x=n,R=x;e:for(;R!==null;){switch(R.tag){case 27:if(Ja(R.type)){$t=R.stateNode,Gn=!1;break e}break;case 5:$t=R.stateNode,Gn=!1;break e;case 3:case 4:$t=R.stateNode.containerInfo,Gn=!0;break e}R=R.return}if($t===null)throw Error(r(160));Ig(d,x,c),$t=null,Gn=!1,d=c.alternate,d!==null&&(d.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Gg(n,t),n=n.sibling}var bi=null;function Gg(t,n){var a=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Vn(n,t),kn(t),o&4&&(Wa(3,t,t.return),To(3,t),Wa(5,t,t.return));break;case 1:Vn(n,t),kn(t),o&512&&(mn||a===null||zi(a,a.return)),o&64&&la&&(t=t.updateQueue,t!==null&&(o=t.callbacks,o!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?o:a.concat(o))));break;case 26:var c=bi;if(Vn(n,t),kn(t),o&512&&(mn||a===null||zi(a,a.return)),o&4){var d=a!==null?a.memoizedState:null;if(o=t.memoizedState,a===null)if(o===null)if(t.stateNode===null){e:{o=t.type,a=t.memoizedProps,c=c.ownerDocument||c;t:switch(o){case"title":d=c.getElementsByTagName("title")[0],(!d||d[Da]||d[on]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=c.createElement(o),c.head.insertBefore(d,c.querySelector("head > title"))),wn(d,o,a),d[on]=t,fn(d),o=d;break e;case"link":var x=G0("link","href",c).get(o+(a.href||""));if(x){for(var R=0;R<x.length;R++)if(d=x[R],d.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&d.getAttribute("rel")===(a.rel==null?null:a.rel)&&d.getAttribute("title")===(a.title==null?null:a.title)&&d.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){x.splice(R,1);break t}}d=c.createElement(o),wn(d,o,a),c.head.appendChild(d);break;case"meta":if(x=G0("meta","content",c).get(o+(a.content||""))){for(R=0;R<x.length;R++)if(d=x[R],d.getAttribute("content")===(a.content==null?null:""+a.content)&&d.getAttribute("name")===(a.name==null?null:a.name)&&d.getAttribute("property")===(a.property==null?null:a.property)&&d.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&d.getAttribute("charset")===(a.charSet==null?null:a.charSet)){x.splice(R,1);break t}}d=c.createElement(o),wn(d,o,a),c.head.appendChild(d);break;default:throw Error(r(468,o))}d[on]=t,fn(d),o=d}t.stateNode=o}else V0(c,t.type,t.stateNode);else t.stateNode=H0(c,o,t.memoizedProps);else d!==o?(d===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):d.count--,o===null?V0(c,t.type,t.stateNode):H0(c,o,t.memoizedProps)):o===null&&t.stateNode!==null&&Nf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Vn(n,t),kn(t),o&512&&(mn||a===null||zi(a,a.return)),a!==null&&o&4&&Nf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Vn(n,t),kn(t),o&512&&(mn||a===null||zi(a,a.return)),t.flags&32){c=t.stateNode;try{Kn(c,"")}catch(je){It(t,t.return,je)}}o&4&&t.stateNode!=null&&(c=t.memoizedProps,Nf(t,c,a!==null?a.memoizedProps:c)),o&1024&&(Of=!0);break;case 6:if(Vn(n,t),kn(t),o&4){if(t.stateNode===null)throw Error(r(162));o=t.memoizedProps,a=t.stateNode;try{a.nodeValue=o}catch(je){It(t,t.return,je)}}break;case 3:if(uu=null,c=bi,bi=ou(n.containerInfo),Vn(n,t),bi=c,kn(t),o&4&&a!==null&&a.memoizedState.isDehydrated)try{bs(n.containerInfo)}catch(je){It(t,t.return,je)}Of&&(Of=!1,Vg(t));break;case 4:o=bi,bi=ou(t.stateNode.containerInfo),Vn(n,t),kn(t),bi=o;break;case 12:Vn(n,t),kn(t);break;case 31:Vn(n,t),kn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 13:Vn(n,t),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Zl=Ce()),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 22:c=t.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,ee=la,pe=mn;if(la=ee||c,mn=pe||H,Vn(n,t),mn=pe,la=ee,kn(t),o&8192)e:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||H||la||mn||Dr(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(d=H.stateNode,c)x=d.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{R=H.stateNode;var Se=H.memoizedProps.style,ae=Se!=null&&Se.hasOwnProperty("display")?Se.display:null;R.style.display=ae==null||typeof ae=="boolean"?"":(""+ae).trim()}}catch(je){It(H,H.return,je)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=c?"":H.memoizedProps}catch(je){It(H,H.return,je)}}}else if(n.tag===18){if(a===null){H=n;try{var ce=H.stateNode;c?N0(ce,!0):N0(H.stateNode,!1)}catch(je){It(H,H.return,je)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}o&4&&(o=t.updateQueue,o!==null&&(a=o.retryQueue,a!==null&&(o.retryQueue=null,ql(t,a))));break;case 19:Vn(n,t),kn(t),o&4&&(o=t.updateQueue,o!==null&&(t.updateQueue=null,ql(t,o)));break;case 30:break;case 21:break;default:Vn(n,t),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Lg(o)){a=o;break}o=o.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var c=a.stateNode,d=Uf(t);jl(t,d,c);break;case 5:var x=a.stateNode;a.flags&32&&(Kn(x,""),a.flags&=-33);var R=Uf(t);jl(t,R,x);break;case 3:case 4:var H=a.stateNode.containerInfo,ee=Uf(t);Lf(t,ee,H);break;default:throw Error(r(161))}}catch(pe){It(t,t.return,pe)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Vg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Vg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function ca(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Fg(t,n.alternate,n),n=n.sibling}function Dr(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Wa(4,n,n.return),Dr(n);break;case 1:zi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Ng(n,n.return,a),Dr(n);break;case 27:Po(n.stateNode);case 26:case 5:zi(n,n.return),Dr(n);break;case 22:n.memoizedState===null&&Dr(n);break;case 30:Dr(n);break;default:Dr(n)}t=t.sibling}}function fa(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var o=n.alternate,c=t,d=n,x=d.flags;switch(d.tag){case 0:case 11:case 15:fa(c,d,a),To(4,d);break;case 1:if(fa(c,d,a),o=d,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ee){It(o,o.return,ee)}if(o=d,c=o.updateQueue,c!==null){var R=o.stateNode;try{var H=c.shared.hiddenCallbacks;if(H!==null)for(c.shared.hiddenCallbacks=null,c=0;c<H.length;c++)xm(H[c],R)}catch(ee){It(o,o.return,ee)}}a&&x&64&&Dg(d),Ao(d,d.return);break;case 27:Og(d);case 26:case 5:fa(c,d,a),a&&o===null&&x&4&&Ug(d),Ao(d,d.return);break;case 12:fa(c,d,a);break;case 31:fa(c,d,a),a&&x&4&&zg(c,d);break;case 13:fa(c,d,a),a&&x&4&&Hg(c,d);break;case 22:d.memoizedState===null&&fa(c,d,a),Ao(d,d.return);break;case 30:break;default:fa(c,d,a)}n=n.sibling}}function Pf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&fo(a))}function Ff(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&fo(t))}function Ei(t,n,a,o){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)kg(t,n,a,o),n=n.sibling}function kg(t,n,a,o){var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,o),c&2048&&To(9,n);break;case 1:Ei(t,n,a,o);break;case 3:Ei(t,n,a,o),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&fo(t)));break;case 12:if(c&2048){Ei(t,n,a,o),t=n.stateNode;try{var d=n.memoizedProps,x=d.id,R=d.onPostCommit;typeof R=="function"&&R(x,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(H){It(n,n.return,H)}}else Ei(t,n,a,o);break;case 31:Ei(t,n,a,o);break;case 13:Ei(t,n,a,o);break;case 23:break;case 22:d=n.stateNode,x=n.alternate,n.memoizedState!==null?d._visibility&2?Ei(t,n,a,o):Ro(t,n):d._visibility&2?Ei(t,n,a,o):(d._visibility|=2,ds(t,n,a,o,(n.subtreeFlags&10256)!==0||!1)),c&2048&&Pf(x,n);break;case 24:Ei(t,n,a,o),c&2048&&Ff(n.alternate,n);break;default:Ei(t,n,a,o)}}function ds(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=t,x=n,R=a,H=o,ee=x.flags;switch(x.tag){case 0:case 11:case 15:ds(d,x,R,H,c),To(8,x);break;case 23:break;case 22:var pe=x.stateNode;x.memoizedState!==null?pe._visibility&2?ds(d,x,R,H,c):Ro(d,x):(pe._visibility|=2,ds(d,x,R,H,c)),c&&ee&2048&&Pf(x.alternate,x);break;case 24:ds(d,x,R,H,c),c&&ee&2048&&Ff(x.alternate,x);break;default:ds(d,x,R,H,c)}n=n.sibling}}function Ro(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:Ro(a,o),c&2048&&Pf(o.alternate,o);break;case 24:Ro(a,o),c&2048&&Ff(o.alternate,o);break;default:Ro(a,o)}n=n.sibling}}var Co=8192;function hs(t,n,a){if(t.subtreeFlags&Co)for(t=t.child;t!==null;)Xg(t,n,a),t=t.sibling}function Xg(t,n,a){switch(t.tag){case 26:hs(t,n,a),t.flags&Co&&t.memoizedState!==null&&hy(a,bi,t.memoizedState,t.memoizedProps);break;case 5:hs(t,n,a);break;case 3:case 4:var o=bi;bi=ou(t.stateNode.containerInfo),hs(t,n,a),bi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=Co,Co=16777216,hs(t,n,a),Co=o):hs(t,n,a));break;default:hs(t,n,a)}}function Wg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function wo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Mn=o,qg(o,t)}Wg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jg(t),t=t.sibling}function jg(t){switch(t.tag){case 0:case 11:case 15:wo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:wo(t);break;case 12:wo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Yl(t)):wo(t);break;default:wo(t)}}function Yl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Mn=o,qg(o,t)}Wg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Yl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Yl(n));break;default:Yl(n)}t=t.sibling}}function qg(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:fo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Mn=o;else e:for(a=t;Mn!==null;){o=Mn;var c=o.sibling,d=o.return;if(Bg(o),o===a){Mn=null;break e}if(c!==null){c.return=d,Mn=c;break e}Mn=d}}}var CS={getCacheForType:function(t){var n=Rn(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(dn).controller.signal}},wS=typeof WeakMap=="function"?WeakMap:Map,wt=0,jt=null,gt=null,xt=0,Bt=0,ti=null,ja=!1,ps=!1,Bf=!1,da=0,rn=0,qa=0,Nr=0,If=0,ni=0,ms=0,Do=null,Xn=null,zf=!1,Zl=0,Yg=0,Kl=1/0,Ql=null,Ya=null,vn=0,Za=null,gs=null,ha=0,Hf=0,Gf=null,Zg=null,No=0,Vf=null;function ii(){return(wt&2)!==0&&xt!==0?xt&-xt:N.T!==null?Yf():Ks()}function Kg(){if(ni===0)if((xt&536870912)===0||yt){var t=pt;pt<<=1,(pt&3932160)===0&&(pt=262144),ni=t}else ni=536870912;return t=$n.current,t!==null&&(t.flags|=32),ni}function Wn(t,n,a){(t===jt&&(Bt===2||Bt===9)||t.cancelPendingCommit!==null)&&(_s(t,0),Ka(t,xt,ni,!1)),tt(t,a),((wt&2)===0||t!==jt)&&(t===jt&&((wt&2)===0&&(Nr|=a),rn===4&&Ka(t,xt,ni,!1)),Hi(t))}function Qg(t,n,a){if((wt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||He(t,n),c=o?US(t,n):Xf(t,n,!0),d=o;do{if(c===0){ps&&!o&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,d&&!DS(a)){c=Xf(t,n,!1),d=!1;continue}if(c===2){if(d=n,t.errorRecoveryDisabledLanes&d)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var R=t;c=Do;var H=R.current.memoizedState.isDehydrated;if(H&&(_s(R,x).flags|=256),x=Xf(R,x,!1),x!==2){if(Bf&&!H){R.errorRecoveryDisabledLanes|=d,Nr|=d,c=4;break e}d=Xn,Xn=c,d!==null&&(Xn===null?Xn=d:Xn.push.apply(Xn,d))}c=x}if(d=!1,c!==2)continue}}if(c===1){_s(t,0),Ka(t,n,0,!0);break}e:{switch(o=t,d=c,d){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ka(o,n,ni,!ja);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Zl+300-Ce(),10<c)){if(Ka(o,n,ni,!ja),ge(o,0,!0)!==0)break e;ha=n,o.timeoutHandle=C0(Jg.bind(null,o,a,Xn,Ql,zf,n,ni,Nr,ms,ja,d,"Throttled",-0,0),c);break e}Jg(o,a,Xn,Ql,zf,n,ni,Nr,ms,ja,d,null,-0,0)}}break}while(!0);Hi(t)}function Jg(t,n,a,o,c,d,x,R,H,ee,pe,Se,ae,ce){if(t.timeoutHandle=-1,Se=n.subtreeFlags,Se&8192||(Se&16785408)===16785408){Se={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},Xg(n,d,Se);var je=(d&62914560)===d?Zl-Ce():(d&4194048)===d?Yg-Ce():0;if(je=py(Se,je),je!==null){ha=d,t.cancelPendingCommit=je(s0.bind(null,t,n,d,a,o,c,x,R,H,pe,Se,null,ae,ce)),Ka(t,d,x,!ee);return}}s0(t,n,d,a,o,c,x,R,H)}function DS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],d=c.getSnapshot;c=c.value;try{if(!Qn(d(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,o){n&=~If,n&=~Nr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var d=31-Fe(c),x=1<<d;o[d]=-1,c&=~x}a!==0&&Ct(t,a,n)}function Jl(){return(wt&6)===0?(Uo(0),!1):!0}function kf(){if(gt!==null){if(Bt===0)var t=gt.return;else t=gt,na=Mr=null,rf(t),os=null,po=0,t=gt;for(;t!==null;)wg(t.alternate,t),t=t.return;gt=null}}function _s(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,KS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ha=0,kf(),jt=t,gt=a=ea(t.current,null),xt=n,Bt=0,ti=null,ja=!1,ps=He(t,n),Bf=!1,ms=ni=If=Nr=qa=rn=0,Xn=Do=null,zf=!1,(n&8)!==0&&(n|=n&32);var o=t.entangledLanes;if(o!==0)for(t=t.entanglements,o&=n;0<o;){var c=31-Fe(o),d=1<<c;n|=t[c],o&=~d}return da=n,xl(),a}function $g(t,n){lt=null,N.H=Mo,n===ss||n===Rl?(n=mm(),Bt=3):n===jc?(n=mm(),Bt=4):Bt=n===yf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,gt===null&&(rn=1,Gl(t,ci(n,t.current)))}function e0(){var t=$n.current;return t===null?!0:(xt&4194048)===xt?pi===null:(xt&62914560)===xt||(xt&536870912)!==0?t===pi:!1}function t0(){var t=N.H;return N.H=Mo,t===null?Mo:t}function n0(){var t=N.A;return N.A=CS,t}function $l(){rn=4,ja||(xt&4194048)!==xt&&$n.current!==null||(ps=!0),(qa&134217727)===0&&(Nr&134217727)===0||jt===null||Ka(jt,xt,ni,!1)}function Xf(t,n,a){var o=wt;wt|=2;var c=t0(),d=n0();(jt!==t||xt!==n)&&(Ql=null,_s(t,n)),n=!1;var x=rn;e:do try{if(Bt!==0&&gt!==null){var R=gt,H=ti;switch(Bt){case 8:kf(),x=6;break e;case 3:case 2:case 9:case 6:$n.current===null&&(n=!0);var ee=Bt;if(Bt=0,ti=null,vs(t,R,H,ee),a&&ps){x=0;break e}break;default:ee=Bt,Bt=0,ti=null,vs(t,R,H,ee)}}NS(),x=rn;break}catch(pe){$g(t,pe)}while(!0);return n&&t.shellSuspendCounter++,na=Mr=null,wt=o,N.H=c,N.A=d,gt===null&&(jt=null,xt=0,xl()),x}function NS(){for(;gt!==null;)i0(gt)}function US(t,n){var a=wt;wt|=2;var o=t0(),c=n0();jt!==t||xt!==n?(Ql=null,Kl=Ce()+500,_s(t,n)):ps=He(t,n);e:do try{if(Bt!==0&&gt!==null){n=gt;var d=ti;t:switch(Bt){case 1:Bt=0,ti=null,vs(t,n,d,1);break;case 2:case 9:if(hm(d)){Bt=0,ti=null,a0(n);break}n=function(){Bt!==2&&Bt!==9||jt!==t||(Bt=7),Hi(t)},d.then(n,n);break e;case 3:Bt=7;break e;case 4:Bt=5;break e;case 7:hm(d)?(Bt=0,ti=null,a0(n)):(Bt=0,ti=null,vs(t,n,d,7));break;case 5:var x=null;switch(gt.tag){case 26:x=gt.memoizedState;case 5:case 27:var R=gt;if(x?k0(x):R.stateNode.complete){Bt=0,ti=null;var H=R.sibling;if(H!==null)gt=H;else{var ee=R.return;ee!==null?(gt=ee,eu(ee)):gt=null}break t}}Bt=0,ti=null,vs(t,n,d,5);break;case 6:Bt=0,ti=null,vs(t,n,d,6);break;case 8:kf(),rn=6;break e;default:throw Error(r(462))}}LS();break}catch(pe){$g(t,pe)}while(!0);return na=Mr=null,N.H=o,N.A=c,wt=a,gt!==null?0:(jt=null,xt=0,xl(),rn)}function LS(){for(;gt!==null&&!ht();)i0(gt)}function i0(t){var n=Rg(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?eu(t):gt=n}function a0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=yg(a,n,n.pendingProps,n.type,void 0,xt);break;case 11:n=yg(a,n,n.pendingProps,n.type.render,n.ref,xt);break;case 5:rf(n);default:wg(a,n),n=gt=nm(n,da),n=Rg(a,n,da)}t.memoizedProps=t.pendingProps,n===null?eu(t):gt=n}function vs(t,n,a,o){na=Mr=null,rf(n),os=null,po=0;var c=n.return;try{if(yS(t,c,n,a,xt)){rn=1,Gl(t,ci(a,t.current)),gt=null;return}}catch(d){if(c!==null)throw gt=c,d;rn=1,Gl(t,ci(a,t.current)),gt=null;return}n.flags&32768?(yt||o===1?t=!0:ps||(xt&536870912)!==0?t=!1:(ja=t=!0,(o===2||o===9||o===3||o===6)&&(o=$n.current,o!==null&&o.tag===13&&(o.flags|=16384))),r0(n,t)):eu(n)}function eu(t){var n=t;do{if((n.flags&32768)!==0){r0(n,ja);return}t=n.return;var a=ES(n.alternate,n,da);if(a!==null){gt=a;return}if(n=n.sibling,n!==null){gt=n;return}gt=n=t}while(n!==null);rn===0&&(rn=5)}function r0(t,n){do{var a=TS(t.alternate,t);if(a!==null){a.flags&=32767,gt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){gt=t;return}gt=t=a}while(t!==null);rn=6,gt=null}function s0(t,n,a,o,c,d,x,R,H){t.cancelPendingCommit=null;do tu();while(vn!==0);if((wt&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(d=n.lanes|n.childLanes,d|=Nc,nn(t,a,d,x,R,H),t===jt&&(gt=jt=null,xt=0),gs=n,Za=t,ha=a,Hf=d,Gf=c,Zg=o,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,BS(J,function(){return f0(),null})):(t.callbackNode=null,t.callbackPriority=0),o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=N.T,N.T=null,c=I.p,I.p=2,x=wt,wt|=4;try{AS(t,n,a)}finally{wt=x,I.p=c,N.T=o}}vn=1,o0(),l0(),u0()}}function o0(){if(vn===1){vn=0;var t=Za,n=gs,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=N.T,N.T=null;var o=I.p;I.p=2;var c=wt;wt|=4;try{Gg(n,t);var d=nd,x=qp(t.containerInfo),R=d.focusedElem,H=d.selectionRange;if(x!==R&&R&&R.ownerDocument&&jp(R.ownerDocument.documentElement,R)){if(H!==null&&Ac(R)){var ee=H.start,pe=H.end;if(pe===void 0&&(pe=ee),"selectionStart"in R)R.selectionStart=ee,R.selectionEnd=Math.min(pe,R.value.length);else{var Se=R.ownerDocument||document,ae=Se&&Se.defaultView||window;if(ae.getSelection){var ce=ae.getSelection(),je=R.textContent.length,$e=Math.min(H.start,je),kt=H.end===void 0?$e:Math.min(H.end,je);!ce.extend&&$e>kt&&(x=kt,kt=$e,$e=x);var Z=Wp(R,$e),X=Wp(R,kt);if(Z&&X&&(ce.rangeCount!==1||ce.anchorNode!==Z.node||ce.anchorOffset!==Z.offset||ce.focusNode!==X.node||ce.focusOffset!==X.offset)){var $=Se.createRange();$.setStart(Z.node,Z.offset),ce.removeAllRanges(),$e>kt?(ce.addRange($),ce.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),ce.addRange($))}}}}for(Se=[],ce=R;ce=ce.parentNode;)ce.nodeType===1&&Se.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Se.length;R++){var ve=Se[R];ve.element.scrollLeft=ve.left,ve.element.scrollTop=ve.top}}hu=!!td,nd=td=null}finally{wt=c,I.p=o,N.T=a}}t.current=n,vn=2}}function l0(){if(vn===2){vn=0;var t=Za,n=gs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var o=I.p;I.p=2;var c=wt;wt|=4;try{Fg(t,n.alternate,n)}finally{wt=c,I.p=o,N.T=a}}vn=3}}function u0(){if(vn===4||vn===3){vn=0,Ht();var t=Za,n=gs,a=ha,o=Zg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?vn=5:(vn=0,gs=Za=null,c0(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&(Ya=null),Zs(a),n=n.stateNode,de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(fe,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=N.T,c=I.p,I.p=2,N.T=null;try{for(var d=t.onRecoverableError,x=0;x<o.length;x++){var R=o[x];d(R.value,{componentStack:R.stack})}}finally{N.T=n,I.p=c}}(ha&3)!==0&&tu(),Hi(t),c=t.pendingLanes,(a&261930)!==0&&(c&42)!==0?t===Vf?No++:(No=0,Vf=t):No=0,Uo(0)}}function c0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,fo(n)))}function tu(){return o0(),l0(),u0(),f0()}function f0(){if(vn!==5)return!1;var t=Za,n=Hf;Hf=0;var a=Zs(ha),o=N.T,c=I.p;try{I.p=32>a?32:a,N.T=null,a=Gf,Gf=null;var d=Za,x=ha;if(vn=0,gs=Za=null,ha=0,(wt&6)!==0)throw Error(r(331));var R=wt;if(wt|=4,jg(d.current),kg(d,d.current,x,a),wt=R,Uo(0,!1),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(fe,d)}catch{}return!0}finally{I.p=c,N.T=o,c0(t,n)}}function d0(t,n,a){n=ci(a,n),n=Sf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(tt(t,2),Hi(t))}function It(t,n,a){if(t.tag===3)d0(t,t,a);else for(;n!==null;){if(n.tag===3){d0(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ya===null||!Ya.has(o))){t=ci(a,t),a=hg(2),o=Va(n,a,2),o!==null&&(pg(a,o,n,t),tt(o,2),Hi(o));break}}n=n.return}}function Wf(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new wS;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(Bf=!0,c.add(a),t=OS.bind(null,t,n,a),n.then(t,t))}function OS(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,jt===t&&(xt&a)===a&&(rn===4||rn===3&&(xt&62914560)===xt&&300>Ce()-Zl?(wt&2)===0&&_s(t,0):If|=a,ms===xt&&(ms=0)),Hi(t)}function h0(t,n){n===0&&(n=Ee()),t=xr(t,n),t!==null&&(tt(t,n),Hi(t))}function PS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),h0(t,a)}function FS(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),h0(t,a)}function BS(t,n){return j(t,n)}var nu=null,xs=null,jf=!1,iu=!1,qf=!1,Qa=0;function Hi(t){t!==xs&&t.next===null&&(xs===null?nu=xs=t:xs=xs.next=t),iu=!0,jf||(jf=!0,zS())}function Uo(t,n){if(!qf&&iu){qf=!0;do for(var a=!1,o=nu;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var d=0;else{var x=o.suspendedLanes,R=o.pingedLanes;d=(1<<31-Fe(42|t)+1)-1,d&=c&~(x&~R),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,_0(o,d))}else d=xt,d=ge(o,o===jt?d:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(d&3)===0||He(o,d)||(a=!0,_0(o,d));o=o.next}while(a);qf=!1}}function IS(){p0()}function p0(){iu=jf=!1;var t=0;Qa!==0&&ZS()&&(t=Qa);for(var n=Ce(),a=null,o=nu;o!==null;){var c=o.next,d=m0(o,n);d===0?(o.next=null,a===null?nu=c:a.next=c,c===null&&(xs=a)):(a=o,(t!==0||(d&3)!==0)&&(iu=!0)),o=c}vn!==0&&vn!==5||Uo(t),Qa!==0&&(Qa=0)}function m0(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,d=t.pendingLanes&-62914561;0<d;){var x=31-Fe(d),R=1<<x,H=c[x];H===-1?((R&a)===0||(R&o)!==0)&&(c[x]=Le(R,n)):H<=n&&(t.expiredLanes|=R),d&=~R}if(n=jt,a=xt,a=ge(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(Bt===2||Bt===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&tn(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||He(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&tn(o),Zs(a)){case 2:case 8:a=b;break;case 32:a=J;break;case 268435456:a=Te;break;default:a=J}return o=g0.bind(null,t),a=j(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&tn(o),t.callbackPriority=2,t.callbackNode=null,2}function g0(t,n){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tu()&&t.callbackNode!==a)return null;var o=xt;return o=ge(t,t===jt?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(Qg(t,o,n),m0(t,Ce()),t.callbackNode!=null&&t.callbackNode===a?g0.bind(null,t):null)}function _0(t,n){if(tu())return null;Qg(t,n,!0)}function zS(){QS(function(){(wt&6)!==0?j(D,IS):p0()})}function Yf(){if(Qa===0){var t=as;t===0&&(t=at,at<<=1,(at&261888)===0&&(at=256)),Qa=t}return Qa}function v0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:mr(""+t)}function x0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function HS(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var d=v0((c[Tn]||null).action),x=o.submitter;x&&(n=(n=x[Tn]||null)?v0(n.formAction):x.getAttribute("formAction"),n!==null&&(d=n,x=null));var R=new ml("action","action",null,o,c);t.push({event:R,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Qa!==0){var H=x?x0(c,x):new FormData(c);pf(a,{pending:!0,data:H,method:c.method,action:d},null,H)}}else typeof d=="function"&&(R.preventDefault(),H=x?x0(c,x):new FormData(c),pf(a,{pending:!0,data:H,method:c.method,action:d},d,H))},currentTarget:c}]})}}for(var Zf=0;Zf<Dc.length;Zf++){var Kf=Dc[Zf],GS=Kf.toLowerCase(),VS=Kf[0].toUpperCase()+Kf.slice(1);Mi(GS,"on"+VS)}Mi(Kp,"onAnimationEnd"),Mi(Qp,"onAnimationIteration"),Mi(Jp,"onAnimationStart"),Mi("dblclick","onDoubleClick"),Mi("focusin","onFocus"),Mi("focusout","onBlur"),Mi(aS,"onTransitionRun"),Mi(rS,"onTransitionStart"),Mi(sS,"onTransitionCancel"),Mi($p,"onTransitionEnd"),ie("onMouseEnter",["mouseout","mouseover"]),ie("onMouseLeave",["mouseout","mouseover"]),ie("onPointerEnter",["pointerout","pointerover"]),ie("onPointerLeave",["pointerout","pointerover"]),q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),q("onBeforeInput",["compositionend","keypress","textInput","paste"]),q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lo));function S0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;e:{var d=void 0;if(n)for(var x=o.length-1;0<=x;x--){var R=o[x],H=R.instance,ee=R.currentTarget;if(R=R.listener,H!==d&&c.isPropagationStopped())break e;d=R,c.currentTarget=ee;try{d(c)}catch(pe){vl(pe)}c.currentTarget=null,d=H}else for(x=0;x<o.length;x++){if(R=o[x],H=R.instance,ee=R.currentTarget,R=R.listener,H!==d&&c.isPropagationStopped())break e;d=R,c.currentTarget=ee;try{d(c)}catch(pe){vl(pe)}c.currentTarget=null,d=H}}}}function _t(t,n){var a=n[wa];a===void 0&&(a=n[wa]=new Set);var o=t+"__bubble";a.has(o)||(y0(n,t,2,!1),a.add(o))}function Qf(t,n,a){var o=0;n&&(o|=4),y0(a,t,o,n)}var au="_reactListening"+Math.random().toString(36).slice(2);function Jf(t){if(!t[au]){t[au]=!0,fl.forEach(function(a){a!=="selectionchange"&&(kS.has(a)||Qf(a,!1,t),Qf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[au]||(n[au]=!0,Qf("selectionchange",!1,n))}}function y0(t,n,a,o){switch(K0(n)){case 2:var c=_y;break;case 8:c=vy;break;default:c=hd}a=c.bind(null,n,a,t),c=void 0,!_c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function $f(t,n,a,o,c){var d=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var x=o.tag;if(x===3||x===4){var R=o.stateNode.containerInfo;if(R===c)break;if(x===4)for(x=o.return;x!==null;){var H=x.tag;if((H===3||H===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;R!==null;){if(x=Na(R),x===null)return;if(H=x.tag,H===5||H===6||H===26||H===27){o=d=x;continue e}R=R.parentNode}}o=o.return}Ap(function(){var ee=d,pe=mc(a),Se=[];e:{var ae=em.get(t);if(ae!==void 0){var ce=ml,je=t;switch(t){case"keypress":if(hl(a)===0)break e;case"keydown":case"keyup":ce=Fx;break;case"focusin":je="focus",ce=yc;break;case"focusout":je="blur",ce=yc;break;case"beforeblur":case"afterblur":ce=yc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=Ex;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=zx;break;case Kp:case Qp:case Jp:ce=Rx;break;case $p:ce=Gx;break;case"scroll":case"scrollend":ce=Mx;break;case"wheel":ce=kx;break;case"copy":case"cut":case"paste":ce=wx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=Np;break;case"toggle":case"beforetoggle":ce=Wx}var $e=(n&4)!==0,kt=!$e&&(t==="scroll"||t==="scrollend"),Z=$e?ae!==null?ae+"Capture":null:ae;$e=[];for(var X=ee,$;X!==null;){var ve=X;if($=ve.stateNode,ve=ve.tag,ve!==5&&ve!==26&&ve!==27||$===null||Z===null||(ve=eo(X,Z),ve!=null&&$e.push(Oo(X,ve,$))),kt)break;X=X.return}0<$e.length&&(ae=new ce(ae,je,null,a,pe),Se.push({event:ae,listeners:$e}))}}if((n&7)===0){e:{if(ae=t==="mouseover"||t==="pointerover",ce=t==="mouseout"||t==="pointerout",ae&&a!==pc&&(je=a.relatedTarget||a.fromElement)&&(Na(je)||je[Qi]))break e;if((ce||ae)&&(ae=pe.window===pe?pe:(ae=pe.ownerDocument)?ae.defaultView||ae.parentWindow:window,ce?(je=a.relatedTarget||a.toElement,ce=ee,je=je?Na(je):null,je!==null&&(kt=u(je),$e=je.tag,je!==kt||$e!==5&&$e!==27&&$e!==6)&&(je=null)):(ce=null,je=ee),ce!==je)){if($e=wp,ve="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&($e=Np,ve="onPointerLeave",Z="onPointerEnter",X="pointer"),kt=ce==null?ae:pr(ce),$=je==null?ae:pr(je),ae=new $e(ve,X+"leave",ce,a,pe),ae.target=kt,ae.relatedTarget=$,ve=null,Na(pe)===ee&&($e=new $e(Z,X+"enter",je,a,pe),$e.target=$,$e.relatedTarget=kt,ve=$e),kt=ve,ce&&je)t:{for($e=XS,Z=ce,X=je,$=0,ve=Z;ve;ve=$e(ve))$++;ve=0;for(var Qe=X;Qe;Qe=$e(Qe))ve++;for(;0<$-ve;)Z=$e(Z),$--;for(;0<ve-$;)X=$e(X),ve--;for(;$--;){if(Z===X||X!==null&&Z===X.alternate){$e=Z;break t}Z=$e(Z),X=$e(X)}$e=null}else $e=null;ce!==null&&M0(Se,ae,ce,$e,!1),je!==null&&kt!==null&&M0(Se,kt,je,$e,!0)}}e:{if(ae=ee?pr(ee):window,ce=ae.nodeName&&ae.nodeName.toLowerCase(),ce==="select"||ce==="input"&&ae.type==="file")var At=zp;else if(Bp(ae))if(Hp)At=tS;else{At=$x;var Ye=Jx}else ce=ae.nodeName,!ce||ce.toLowerCase()!=="input"||ae.type!=="checkbox"&&ae.type!=="radio"?ee&&Dt(ee.elementType)&&(At=zp):At=eS;if(At&&(At=At(t,ee))){Ip(Se,At,a,pe);break e}Ye&&Ye(t,ae,ee),t==="focusout"&&ee&&ae.type==="number"&&ee.memoizedProps.value!=null&&mt(ae,"number",ae.value)}switch(Ye=ee?pr(ee):window,t){case"focusin":(Bp(Ye)||Ye.contentEditable==="true")&&(Kr=Ye,Rc=ee,lo=null);break;case"focusout":lo=Rc=Kr=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,Yp(Se,a,pe);break;case"selectionchange":if(iS)break;case"keydown":case"keyup":Yp(Se,a,pe)}var ct;if(bc)e:{switch(t){case"compositionstart":var St="onCompositionStart";break e;case"compositionend":St="onCompositionEnd";break e;case"compositionupdate":St="onCompositionUpdate";break e}St=void 0}else Zr?Pp(t,a)&&(St="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(St="onCompositionStart");St&&(Up&&a.locale!=="ko"&&(Zr||St!=="onCompositionStart"?St==="onCompositionEnd"&&Zr&&(ct=Rp()):(Pa=pe,vc="value"in Pa?Pa.value:Pa.textContent,Zr=!0)),Ye=ru(ee,St),0<Ye.length&&(St=new Dp(St,t,null,a,pe),Se.push({event:St,listeners:Ye}),ct?St.data=ct:(ct=Fp(a),ct!==null&&(St.data=ct)))),(ct=qx?Yx(t,a):Zx(t,a))&&(St=ru(ee,"onBeforeInput"),0<St.length&&(Ye=new Dp("onBeforeInput","beforeinput",null,a,pe),Se.push({event:Ye,listeners:St}),Ye.data=ct)),HS(Se,t,ee,a,pe)}S0(Se,n)})}function Oo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ru(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=eo(t,a),c!=null&&o.unshift(Oo(t,c,d)),c=eo(t,n),c!=null&&o.push(Oo(t,c,d))),t.tag===3)return o;t=t.return}return[]}function XS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function M0(t,n,a,o,c){for(var d=n._reactName,x=[];a!==null&&a!==o;){var R=a,H=R.alternate,ee=R.stateNode;if(R=R.tag,H!==null&&H===o)break;R!==5&&R!==26&&R!==27||ee===null||(H=ee,c?(ee=eo(a,d),ee!=null&&x.unshift(Oo(a,ee,H))):c||(ee=eo(a,d),ee!=null&&x.push(Oo(a,ee,H)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var WS=/\r\n?/g,jS=/\u0000|\uFFFD/g;function b0(t){return(typeof t=="string"?t:""+t).replace(WS,`
`).replace(jS,"")}function E0(t,n){return n=b0(n),b0(t)===n}function Vt(t,n,a,o,c,d){switch(a){case"children":typeof o=="string"?n==="body"||n==="textarea"&&o===""||Kn(t,o):(typeof o=="number"||typeof o=="bigint")&&n!=="body"&&Kn(t,""+o);break;case"className":We(t,"class",o);break;case"tabIndex":We(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":We(t,a,o);break;case"style":yi(t,o,d);break;case"data":if(n!=="object"){We(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=mr(""+o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Vt(t,n,"name",c.name,c,null),Vt(t,n,"formEncType",c.formEncType,c,null),Vt(t,n,"formMethod",c.formMethod,c,null),Vt(t,n,"formTarget",c.formTarget,c,null)):(Vt(t,n,"encType",c.encType,c,null),Vt(t,n,"method",c.method,c,null),Vt(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=mr(""+o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=Ji);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=mr(""+o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""+o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":_t("beforetoggle",t),_t("toggle",t),Be(t,"popover",o);break;case"xlinkActuate":Xe(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Xe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Xe(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Xe(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Xe(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Xe(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Xe(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Be(t,"is",o);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Fi.get(a)||a,Be(t,a,o))}}function ed(t,n,a,o,c,d){switch(a){case"style":yi(t,o,d);break;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof o=="string"?Kn(t,o):(typeof o=="number"||typeof o=="bigint")&&Kn(t,""+o);break;case"onScroll":o!=null&&_t("scroll",t);break;case"onScrollEnd":o!=null&&_t("scrollend",t);break;case"onClick":o!=null&&(t.onclick=Ji);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!A.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),d=t[Tn]||null,d=d!=null?d[a]:null,typeof d=="function"&&t.removeEventListener(n,d,c),typeof o=="function")){typeof d!="function"&&d!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,o,c);break e}a in t?t[a]=o:o===!0?t.setAttribute(a,""):Be(t,a,o)}}}function wn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_t("error",t),_t("load",t);var o=!1,c=!1,d;for(d in a)if(a.hasOwnProperty(d)){var x=a[d];if(x!=null)switch(d){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Vt(t,n,d,x,a,null)}}c&&Vt(t,n,"srcSet",a.srcSet,a,null),o&&Vt(t,n,"src",a.src,a,null);return;case"input":_t("invalid",t);var R=d=x=c=null,H=null,ee=null;for(o in a)if(a.hasOwnProperty(o)){var pe=a[o];if(pe!=null)switch(o){case"name":c=pe;break;case"type":x=pe;break;case"checked":H=pe;break;case"defaultChecked":ee=pe;break;case"value":d=pe;break;case"defaultValue":R=pe;break;case"children":case"dangerouslySetInnerHTML":if(pe!=null)throw Error(r(137,n));break;default:Vt(t,n,o,pe,a,null)}}Un(t,d,R,H,ee,x,c,!1);return;case"select":_t("invalid",t),o=x=d=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":d=R;break;case"defaultValue":x=R;break;case"multiple":o=R;default:Vt(t,n,c,R,a,null)}n=d,a=x,t.multiple=!!o,n!=null?_n(t,!!o,n,!1):a!=null&&_n(t,!!o,a,!0);return;case"textarea":_t("invalid",t),d=c=o=null;for(x in a)if(a.hasOwnProperty(x)&&(R=a[x],R!=null))switch(x){case"value":o=R;break;case"defaultValue":c=R;break;case"children":d=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:Vt(t,n,x,R,a,null)}Si(t,o,c,d);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(o=a[H],o!=null))switch(H){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Vt(t,n,H,o,a,null)}return;case"dialog":_t("beforetoggle",t),_t("toggle",t),_t("cancel",t),_t("close",t);break;case"iframe":case"object":_t("load",t);break;case"video":case"audio":for(o=0;o<Lo.length;o++)_t(Lo[o],t);break;case"image":_t("error",t),_t("load",t);break;case"details":_t("toggle",t);break;case"embed":case"source":case"link":_t("error",t),_t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in a)if(a.hasOwnProperty(ee)&&(o=a[ee],o!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Vt(t,n,ee,o,a,null)}return;default:if(Dt(n)){for(pe in a)a.hasOwnProperty(pe)&&(o=a[pe],o!==void 0&&ed(t,n,pe,o,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(o=a[R],o!=null&&Vt(t,n,R,o,a,null))}function qS(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,x=null,R=null,H=null,ee=null,pe=null;for(ce in a){var Se=a[ce];if(a.hasOwnProperty(ce)&&Se!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":H=Se;default:o.hasOwnProperty(ce)||Vt(t,n,ce,null,o,Se)}}for(var ae in o){var ce=o[ae];if(Se=a[ae],o.hasOwnProperty(ae)&&(ce!=null||Se!=null))switch(ae){case"type":d=ce;break;case"name":c=ce;break;case"checked":ee=ce;break;case"defaultChecked":pe=ce;break;case"value":x=ce;break;case"defaultValue":R=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:ce!==Se&&Vt(t,n,ae,ce,o,Se)}}Ve(t,x,R,H,ee,pe,d,c);return;case"select":ce=x=R=ae=null;for(d in a)if(H=a[d],a.hasOwnProperty(d)&&H!=null)switch(d){case"value":break;case"multiple":ce=H;default:o.hasOwnProperty(d)||Vt(t,n,d,null,o,H)}for(c in o)if(d=o[c],H=a[c],o.hasOwnProperty(c)&&(d!=null||H!=null))switch(c){case"value":ae=d;break;case"defaultValue":R=d;break;case"multiple":x=d;default:d!==H&&Vt(t,n,c,d,o,H)}n=R,a=x,o=ce,ae!=null?_n(t,!!a,ae,!1):!!o!=!!a&&(n!=null?_n(t,!!a,n,!0):_n(t,!!a,a?[]:"",!1));return;case"textarea":ce=ae=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!o.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Vt(t,n,R,null,o,c)}for(x in o)if(c=o[x],d=a[x],o.hasOwnProperty(x)&&(c!=null||d!=null))switch(x){case"value":ae=c;break;case"defaultValue":ce=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==d&&Vt(t,n,x,c,o,d)}Zn(t,ae,ce);return;case"option":for(var je in a)if(ae=a[je],a.hasOwnProperty(je)&&ae!=null&&!o.hasOwnProperty(je))switch(je){case"selected":t.selected=!1;break;default:Vt(t,n,je,null,o,ae)}for(H in o)if(ae=o[H],ce=a[H],o.hasOwnProperty(H)&&ae!==ce&&(ae!=null||ce!=null))switch(H){case"selected":t.selected=ae&&typeof ae!="function"&&typeof ae!="symbol";break;default:Vt(t,n,H,ae,o,ce)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $e in a)ae=a[$e],a.hasOwnProperty($e)&&ae!=null&&!o.hasOwnProperty($e)&&Vt(t,n,$e,null,o,ae);for(ee in o)if(ae=o[ee],ce=a[ee],o.hasOwnProperty(ee)&&ae!==ce&&(ae!=null||ce!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(r(137,n));break;default:Vt(t,n,ee,ae,o,ce)}return;default:if(Dt(n)){for(var kt in a)ae=a[kt],a.hasOwnProperty(kt)&&ae!==void 0&&!o.hasOwnProperty(kt)&&ed(t,n,kt,void 0,o,ae);for(pe in o)ae=o[pe],ce=a[pe],!o.hasOwnProperty(pe)||ae===ce||ae===void 0&&ce===void 0||ed(t,n,pe,ae,o,ce);return}}for(var Z in a)ae=a[Z],a.hasOwnProperty(Z)&&ae!=null&&!o.hasOwnProperty(Z)&&Vt(t,n,Z,null,o,ae);for(Se in o)ae=o[Se],ce=a[Se],!o.hasOwnProperty(Se)||ae===ce||ae==null&&ce==null||Vt(t,n,Se,ae,o,ce)}function T0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function YS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],d=c.transferSize,x=c.initiatorType,R=c.duration;if(d&&R&&T0(x)){for(x=0,R=c.responseEnd,o+=1;o<a.length;o++){var H=a[o],ee=H.startTime;if(ee>R)break;var pe=H.transferSize,Se=H.initiatorType;pe&&T0(Se)&&(H=H.responseEnd,x+=pe*(H<R?1:(R-ee)/(H-ee)))}if(--o,n+=8*(d+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var td=null,nd=null;function su(t){return t.nodeType===9?t:t.ownerDocument}function A0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function R0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function id(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ad=null;function ZS(){var t=window.event;return t&&t.type==="popstate"?t===ad?!1:(ad=t,!0):(ad=null,!1)}var C0=typeof setTimeout=="function"?setTimeout:void 0,KS=typeof clearTimeout=="function"?clearTimeout:void 0,w0=typeof Promise=="function"?Promise:void 0,QS=typeof queueMicrotask=="function"?queueMicrotask:typeof w0<"u"?function(t){return w0.resolve(null).then(t).catch(JS)}:C0;function JS(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function D0(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),bs(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Po(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Po(a);for(var d=a.firstChild;d;){var x=d.nextSibling,R=d.nodeName;d[Da]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=x}}else a==="body"&&Po(t.ownerDocument.body);a=c}while(a);bs(n)}function N0(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function rd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":rd(a),$s(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $S(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Da])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(d=t.getAttribute("rel"),d==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(d!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(d=t.getAttribute("src"),(d!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===d)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function ey(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=mi(t.nextSibling),t===null))return null;return t}function U0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=mi(t.nextSibling),t===null))return null;return t}function sd(t){return t.data==="$?"||t.data==="$~"}function od(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function ty(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function mi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ld=null;function L0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return mi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function O0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function P0(t,n,a){switch(n=su(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Po(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);$s(t)}var gi=new Map,F0=new Set;function ou(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var pa=I.d;I.d={f:ny,r:iy,D:ay,C:ry,L:sy,m:oy,X:uy,S:ly,M:cy};function ny(){var t=pa.f(),n=Jl();return t||n}function iy(t){var n=Ua(t);n!==null&&n.tag===5&&n.type==="form"?$m(n):pa.r(t)}var Ss=typeof document>"u"?null:document;function B0(t,n,a){var o=Ss;if(o&&typeof n=="string"&&n){var c=Pt(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),F0.has(c)||(F0.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),wn(n,"link",t),fn(n),o.head.appendChild(n)))}}function ay(t){pa.D(t),B0("dns-prefetch",t,null)}function ry(t,n){pa.C(t,n),B0("preconnect",t,n)}function sy(t,n,a){pa.L(t,n,a);var o=Ss;if(o&&t&&n){var c='link[rel="preload"][as="'+Pt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Pt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Pt(a.imageSizes)+'"]')):c+='[href="'+Pt(t)+'"]';var d=c;switch(n){case"style":d=ys(t);break;case"script":d=Ms(t)}gi.has(d)||(t=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),gi.set(d,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(Fo(d))||n==="script"&&o.querySelector(Bo(d))||(n=o.createElement("link"),wn(n,"link",t),fn(n),o.head.appendChild(n)))}}function oy(t,n){pa.m(t,n);var a=Ss;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Pt(o)+'"][href="'+Pt(t)+'"]',d=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ms(t)}if(!gi.has(d)&&(t=_({rel:"modulepreload",href:t},n),gi.set(d,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Bo(d)))return}o=a.createElement("link"),wn(o,"link",t),fn(o),a.head.appendChild(o)}}}function ly(t,n,a){pa.S(t,n,a);var o=Ss;if(o&&t){var c=La(o).hoistableStyles,d=ys(t);n=n||"default";var x=c.get(d);if(!x){var R={loading:0,preload:null};if(x=o.querySelector(Fo(d)))R.loading=5;else{t=_({rel:"stylesheet",href:t,"data-precedence":n},a),(a=gi.get(d))&&ud(t,a);var H=x=o.createElement("link");fn(H),wn(H,"link",t),H._p=new Promise(function(ee,pe){H.onload=ee,H.onerror=pe}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,lu(x,n,o)}x={type:"stylesheet",instance:x,count:1,state:R},c.set(d,x)}}}function uy(t,n){pa.X(t,n);var a=Ss;if(a&&t){var o=La(a).hoistableScripts,c=Ms(t),d=o.get(c);d||(d=a.querySelector(Bo(c)),d||(t=_({src:t,async:!0},n),(n=gi.get(c))&&cd(t,n),d=a.createElement("script"),fn(d),wn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function cy(t,n){pa.M(t,n);var a=Ss;if(a&&t){var o=La(a).hoistableScripts,c=Ms(t),d=o.get(c);d||(d=a.querySelector(Bo(c)),d||(t=_({src:t,async:!0,type:"module"},n),(n=gi.get(c))&&cd(t,n),d=a.createElement("script"),fn(d),wn(d,"link",t),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},o.set(c,d))}}function I0(t,n,a,o){var c=(c=re.current)?ou(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ys(a.href),a=La(c).hoistableStyles,o=a.get(n),o||(o={type:"style",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ys(a.href);var d=La(c).hoistableStyles,x=d.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(t,x),(d=c.querySelector(Fo(t)))&&!d._p&&(x.instance=d,x.state.loading=5),gi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},gi.set(t,a),d||fy(c,t,a,x.state))),n&&o===null)throw Error(r(528,""));return x}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Ms(a),a=La(c).hoistableScripts,o=a.get(n),o||(o={type:"script",instance:null,count:0,state:null},a.set(n,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function ys(t){return'href="'+Pt(t)+'"'}function Fo(t){return'link[rel="stylesheet"]['+t+"]"}function z0(t){return _({},t,{"data-precedence":t.precedence,precedence:null})}function fy(t,n,a,o){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?o.loading=1:(n=t.createElement("link"),o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2}),wn(n,"link",a),fn(n),t.head.appendChild(n))}function Ms(t){return'[src="'+Pt(t)+'"]'}function Bo(t){return"script[async]"+t}function H0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Pt(a.href)+'"]');if(o)return n.instance=o,fn(o),o;var c=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),fn(o),wn(o,"style",c),lu(o,a.precedence,t),n.instance=o;case"stylesheet":c=ys(a.href);var d=t.querySelector(Fo(c));if(d)return n.state.loading|=4,n.instance=d,fn(d),d;o=z0(a),(c=gi.get(c))&&ud(o,c),d=(t.ownerDocument||t).createElement("link"),fn(d);var x=d;return x._p=new Promise(function(R,H){x.onload=R,x.onerror=H}),wn(d,"link",o),n.state.loading|=4,lu(d,a.precedence,t),n.instance=d;case"script":return d=Ms(a.src),(c=t.querySelector(Bo(d)))?(n.instance=c,fn(c),c):(o=a,(c=gi.get(d))&&(o=_({},a),cd(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),fn(c),wn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,lu(o,a.precedence,t));return n.instance}function lu(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,d=c,x=0;x<o.length;x++){var R=o[x];if(R.dataset.precedence===n)d=R;else if(d!==c)break}d?d.parentNode.insertBefore(t,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ud(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function cd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var uu=null;function G0(t,n,a){if(uu===null){var o=new Map,c=uu=new Map;c.set(a,o)}else c=uu,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var d=a[c];if(!(d[Da]||d[on]||t==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var x=d.getAttribute(n)||"";x=t+x;var R=o.get(x);R?R.push(d):o.set(x,[d])}}return o}function V0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function dy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function k0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function hy(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ys(o.href),d=n.querySelector(Fo(c));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=cu.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=d,fn(d);return}d=n.ownerDocument||n,o=z0(o),(c=gi.get(c))&&ud(o,c),d=d.createElement("link"),fn(d);var x=d;x._p=new Promise(function(R,H){x.onload=R,x.onerror=H}),wn(d,"link",o),a.instance=d}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=cu.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var fd=0;function py(t,n){return t.stylesheets&&t.count===0&&du(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&du(t,t.stylesheets),t.unsuspend){var d=t.unsuspend;t.unsuspend=null,d()}},6e4+n);0<t.imgBytes&&fd===0&&(fd=62500*YS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&du(t,t.stylesheets),t.unsuspend)){var d=t.unsuspend;t.unsuspend=null,d()}},(t.imgBytes>fd?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function cu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)du(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var fu=null;function du(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fu=new Map,n.forEach(my,t),fu=null,cu.call(t))}function my(t,n){if(!(n.state.loading&4)){var a=fu.get(t);if(a)var o=a.get(null);else{a=new Map,fu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var x=c[d];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),o=x)}o&&a.set(null,o)}c=n.instance,x=c.getAttribute("data-precedence"),d=a.get(x)||o,d===o&&a.set(null,c),a.set(x,c),this.count++,o=cu.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),d?d.parentNode.insertBefore(c,d.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Io={$$typeof:U,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function gy(t,n,a,o,c,d,x,R,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.hiddenUpdates=qe(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function X0(t,n,a,o,c,d,x,R,H,ee,pe,Se){return t=new gy(t,n,a,x,H,ee,pe,Se,R),n=1,d===!0&&(n|=24),d=Jn(3,null,null,n),t.current=d,d.stateNode=t,n=kc(),n.refCount++,t.pooledCache=n,n.refCount++,d.memoizedState={element:o,isDehydrated:a,cache:n},qc(d),t}function W0(t){return t?(t=$r,t):$r}function j0(t,n,a,o,c,d){c=W0(c),o.context===null?o.context=c:o.pendingContext=c,o=Ga(n),o.payload={element:a},d=d===void 0?null:d,d!==null&&(o.callback=d),a=Va(t,o,n),a!==null&&(Wn(a,t,n),go(a,t,n))}function q0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function dd(t,n){q0(t,n),(t=t.alternate)&&q0(t,n)}function Y0(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&Wn(n,t,67108864),dd(t,67108864)}}function Z0(t){if(t.tag===13||t.tag===31){var n=ii();n=hr(n);var a=xr(t,n);a!==null&&Wn(a,t,n),dd(t,n)}}var hu=!0;function _y(t,n,a,o){var c=N.T;N.T=null;var d=I.p;try{I.p=2,hd(t,n,a,o)}finally{I.p=d,N.T=c}}function vy(t,n,a,o){var c=N.T;N.T=null;var d=I.p;try{I.p=8,hd(t,n,a,o)}finally{I.p=d,N.T=c}}function hd(t,n,a,o){if(hu){var c=pd(o);if(c===null)$f(t,n,o,pu,a),Q0(t,o);else if(Sy(c,t,n,a,o))o.stopPropagation();else if(Q0(t,o),n&4&&-1<xy.indexOf(t)){for(;c!==null;){var d=Ua(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var x=Re(d.pendingLanes);if(x!==0){var R=d;for(R.pendingLanes|=2,R.entangledLanes|=2;x;){var H=1<<31-Fe(x);R.entanglements[1]|=H,x&=~H}Hi(d),(wt&6)===0&&(Kl=Ce()+500,Uo(0))}}break;case 31:case 13:R=xr(d,2),R!==null&&Wn(R,d,2),Jl(),dd(d,2)}if(d=pd(o),d===null&&$f(t,n,o,pu,a),d===c)break;c=d}c!==null&&o.stopPropagation()}else $f(t,n,o,null,a)}}function pd(t){return t=mc(t),md(t)}var pu=null;function md(t){if(pu=null,t=Na(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=f(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return pu=t,null}function K0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Kt()){case D:return 2;case b:return 8;case J:case xe:return 32;case Te:return 268435456;default:return 32}default:return 32}}var gd=!1,$a=null,er=null,tr=null,zo=new Map,Ho=new Map,nr=[],xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q0(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":er=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":zo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(n.pointerId)}}function Go(t,n,a,o,c,d){return t===null||t.nativeEvent!==d?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:d,targetContainers:[c]},n!==null&&(n=Ua(n),n!==null&&Y0(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Sy(t,n,a,o,c){switch(n){case"focusin":return $a=Go($a,t,n,a,o,c),!0;case"dragenter":return er=Go(er,t,n,a,o,c),!0;case"mouseover":return tr=Go(tr,t,n,a,o,c),!0;case"pointerover":var d=c.pointerId;return zo.set(d,Go(zo.get(d)||null,t,n,a,o,c)),!0;case"gotpointercapture":return d=c.pointerId,Ho.set(d,Go(Ho.get(d)||null,t,n,a,o,c)),!0}return!1}function J0(t){var n=Na(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=f(a),n!==null){t.blockedOn=n,Qs(t.priority,function(){Z0(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,Qs(t.priority,function(){Z0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=pd(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);pc=o,a.target.dispatchEvent(o),pc=null}else return n=Ua(a),n!==null&&Y0(n),t.blockedOn=a,!1;n.shift()}return!0}function $0(t,n,a){mu(t)&&a.delete(n)}function yy(){gd=!1,$a!==null&&mu($a)&&($a=null),er!==null&&mu(er)&&(er=null),tr!==null&&mu(tr)&&(tr=null),zo.forEach($0),Ho.forEach($0)}function gu(t,n){t.blockedOn===n&&(t.blockedOn=null,gd||(gd=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,yy)))}var _u=null;function e_(t){_u!==t&&(_u=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){_u===t&&(_u=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(md(o||a)===null)continue;break}var d=Ua(a);d!==null&&(t.splice(n,3),n-=3,pf(d,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function bs(t){function n(H){return gu(H,t)}$a!==null&&gu($a,t),er!==null&&gu(er,t),tr!==null&&gu(tr,t),zo.forEach(n),Ho.forEach(n);for(var a=0;a<nr.length;a++){var o=nr[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<nr.length&&(a=nr[0],a.blockedOn===null);)J0(a),a.blockedOn===null&&nr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],d=a[o+1],x=c[Tn]||null;if(typeof d=="function")x||e_(a);else if(x){var R=null;if(d&&d.hasAttribute("formAction")){if(c=d,x=d[Tn]||null)R=x.formAction;else if(md(c)!==null)continue}else R=x.action;typeof R=="function"?a[o+1]=R:(a.splice(o,3),o-=3),e_(a)}}}function t_(){function t(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function _d(t){this._internalRoot=t}vu.prototype.render=_d.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=ii();j0(a,o,t,n,null,null)},vu.prototype.unmount=_d.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;j0(t.current,2,null,t,null,null),Jl(),n[Qi]=null}};function vu(t){this._internalRoot=t}vu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ks();t={blockedOn:null,target:t,priority:n};for(var a=0;a<nr.length&&n!==0&&n<nr[a].priority;a++);nr.splice(a,0,t),a===0&&J0(t)}};var n_=e.version;if(n_!=="19.2.6")throw Error(r(527,n_,"19.2.6"));I.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=h(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var My={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xu.isDisabled&&xu.supportsFiber)try{fe=xu.inject(My),de=xu}catch{}}return ko.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,o="",c=ug,d=cg,x=fg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=X0(t,1,!1,null,null,a,o,null,c,d,x,t_),t[Qi]=n.current,Jf(t),new _d(n)},ko.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var o=!1,c="",d=ug,x=cg,R=fg,H=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=X0(t,1,!0,n,a??null,o,c,H,d,x,R,t_),n.context=W0(null),a=n.current,o=ii(),o=hr(o),c=Ga(o),c.callback=null,Va(a,c,o),a=o,n.current.lanes=a,tt(n,a),Hi(n),t[Qi]=n.current,Jf(t),new vu(n)},ko.version="19.2.6",ko}var d_;function Uy(){if(d_)return Sd.exports;d_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Sd.exports=Ny(),Sd.exports}var Ly=Uy();/**
 * react-router v7.15.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var h_="popstate";function p_(s){return typeof s=="object"&&s!=null&&"pathname"in s&&"search"in s&&"hash"in s&&"state"in s&&"key"in s}function Oy(s={}){function e(r,l){var h;let u=(h=l.state)==null?void 0:h.masked,{pathname:f,search:p,hash:m}=u||r.location;return sh("",{pathname:f,search:p,hash:m},l.state&&l.state.usr||null,l.state&&l.state.key||"default",u?{pathname:r.location.pathname,search:r.location.search,hash:r.location.hash}:void 0)}function i(r,l){return typeof l=="string"?l:tl(l)}return Fy(e,i,null,s)}function en(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Ui(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Py(){return Math.random().toString(36).substring(2,10)}function m_(s,e){return{usr:s.state,key:s.key,idx:e,masked:s.mask?{pathname:s.pathname,search:s.search,hash:s.hash}:void 0}}function sh(s,e,i=null,r,l){return{pathname:typeof s=="string"?s:s.pathname,search:"",hash:"",...typeof e=="string"?Xs(e):e,state:i,key:e&&e.key||r||Py(),mask:l}}function tl({pathname:s="/",search:e="",hash:i=""}){return e&&e!=="?"&&(s+=e.charAt(0)==="?"?e:"?"+e),i&&i!=="#"&&(s+=i.charAt(0)==="#"?i:"#"+i),s}function Xs(s){let e={};if(s){let i=s.indexOf("#");i>=0&&(e.hash=s.substring(i),s=s.substring(0,i));let r=s.indexOf("?");r>=0&&(e.search=s.substring(r),s=s.substring(0,r)),s&&(e.pathname=s)}return e}function Fy(s,e,i,r={}){let{window:l=document.defaultView,v5Compat:u=!1}=r,f=l.history,p="POP",m=null,h=v();h==null&&(h=0,f.replaceState({...f.state,idx:h},""));function v(){return(f.state||{idx:null}).idx}function _(){p="POP";let y=v(),S=y==null?null:y-h;h=y,m&&m({action:p,location:C.location,delta:S})}function g(y,S){p="PUSH";let w=p_(y)?y:sh(C.location,y,S);h=v()+1;let U=m_(w,h),L=C.createHref(w.mask||w);try{f.pushState(U,"",L)}catch(V){if(V instanceof DOMException&&V.name==="DataCloneError")throw V;l.location.assign(L)}u&&m&&m({action:p,location:C.location,delta:1})}function M(y,S){p="REPLACE";let w=p_(y)?y:sh(C.location,y,S);h=v();let U=m_(w,h),L=C.createHref(w.mask||w);f.replaceState(U,"",L),u&&m&&m({action:p,location:C.location,delta:0})}function E(y){return By(y)}let C={get action(){return p},get location(){return s(l,f)},listen(y){if(m)throw new Error("A history only accepts one active listener");return l.addEventListener(h_,_),m=y,()=>{l.removeEventListener(h_,_),m=null}},createHref(y){return e(l,y)},createURL:E,encodeLocation(y){let S=E(y);return{pathname:S.pathname,search:S.search,hash:S.hash}},push:g,replace:M,go(y){return f.go(y)}};return C}function By(s,e=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),en(i,"No window.location.(origin|href) available to create URL");let r=typeof s=="string"?s:tl(s);return r=r.replace(/ $/,"%20"),!e&&r.startsWith("//")&&(r=i+r),new URL(r,i)}function xv(s,e,i="/"){return Iy(s,e,i,!1)}function Iy(s,e,i,r,l){let u=typeof e=="string"?Xs(e):e,f=Ta(u.pathname||"/",i);if(f==null)return null;let p=zy(s),m=null,h=Qy(f);for(let v=0;m==null&&v<p.length;++v)m=Zy(p[v],h,r);return m}function zy(s){let e=Sv(s);return Hy(e),e}function Sv(s,e=[],i=[],r="",l=!1){let u=(f,p,m=l,h)=>{let v={relativePath:h===void 0?f.path||"":h,caseSensitive:f.caseSensitive===!0,childrenIndex:p,route:f};if(v.relativePath.startsWith("/")){if(!v.relativePath.startsWith(r)&&m)return;en(v.relativePath.startsWith(r),`Absolute route path "${v.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),v.relativePath=v.relativePath.slice(r.length)}let _=Ni([r,v.relativePath]),g=i.concat(v);f.children&&f.children.length>0&&(en(f.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${_}".`),Sv(f.children,e,g,_,m)),!(f.path==null&&!f.index)&&e.push({path:_,score:qy(_,f.index),routesMeta:g})};return s.forEach((f,p)=>{var m;if(f.path===""||!((m=f.path)!=null&&m.includes("?")))u(f,p);else for(let h of yv(f.path))u(f,p,!0,h)}),e}function yv(s){let e=s.split("/");if(e.length===0)return[];let[i,...r]=e,l=i.endsWith("?"),u=i.replace(/\?$/,"");if(r.length===0)return l?[u,""]:[u];let f=yv(r.join("/")),p=[];return p.push(...f.map(m=>m===""?u:[u,m].join("/"))),l&&p.push(...f),p.map(m=>s.startsWith("/")&&m===""?"/":m)}function Hy(s){s.sort((e,i)=>e.score!==i.score?i.score-e.score:Yy(e.routesMeta.map(r=>r.childrenIndex),i.routesMeta.map(r=>r.childrenIndex)))}var Gy=/^:[\w-]+$/,Vy=3,ky=2,Xy=1,Wy=10,jy=-2,g_=s=>s==="*";function qy(s,e){let i=s.split("/"),r=i.length;return i.some(g_)&&(r+=jy),e&&(r+=ky),i.filter(l=>!g_(l)).reduce((l,u)=>l+(Gy.test(u)?Vy:u===""?Xy:Wy),r)}function Yy(s,e){return s.length===e.length&&s.slice(0,-1).every((r,l)=>r===e[l])?s[s.length-1]-e[e.length-1]:0}function Zy(s,e,i=!1){let{routesMeta:r}=s,l={},u="/",f=[];for(let p=0;p<r.length;++p){let m=r[p],h=p===r.length-1,v=u==="/"?e:e.slice(u.length)||"/",_=Ju({path:m.relativePath,caseSensitive:m.caseSensitive,end:h},v),g=m.route;if(!_&&h&&i&&!r[r.length-1].route.index&&(_=Ju({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},v)),!_)return null;Object.assign(l,_.params),f.push({params:l,pathname:Ni([u,_.pathname]),pathnameBase:tM(Ni([u,_.pathnameBase])),route:g}),_.pathnameBase!=="/"&&(u=Ni([u,_.pathnameBase]))}return f}function Ju(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[i,r]=Ky(s.path,s.caseSensitive,s.end),l=e.match(i);if(!l)return null;let u=l[0],f=u.replace(/(.)\/+$/,"$1"),p=l.slice(1);return{params:r.reduce((h,{paramName:v,isOptional:_},g)=>{if(v==="*"){let E=p[g]||"";f=u.slice(0,u.length-E.length).replace(/(.)\/+$/,"$1")}const M=p[g];return _&&!M?h[v]=void 0:h[v]=(M||"").replace(/%2F/g,"/"),h},{}),pathname:u,pathnameBase:f,pattern:s}}function Ky(s,e=!1,i=!0){Ui(s==="*"||!s.endsWith("*")||s.endsWith("/*"),`Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);let r=[],l="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(f,p,m,h,v)=>{if(r.push({paramName:p,isOptional:m!=null}),m){let _=v.charAt(h+f.length);return _&&_!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return s.endsWith("*")?(r.push({paramName:"*"}),l+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?l+="\\/*$":s!==""&&s!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,e?void 0:"i"),r]}function Qy(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Ui(!1,`The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),s}}function Ta(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let i=e.endsWith("/")?e.length-1:e.length,r=s.charAt(i);return r&&r!=="/"?null:s.slice(i)||"/"}var Jy=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function $y(s,e="/"){let{pathname:i,search:r="",hash:l=""}=typeof s=="string"?Xs(s):s,u;return i?(i=Mv(i),i.startsWith("/")?u=__(i.substring(1),"/"):u=__(i,e)):u=e,{pathname:u,search:nM(r),hash:iM(l)}}function __(s,e){let i=$u(e).split("/");return s.split("/").forEach(l=>{l===".."?i.length>1&&i.pop():l!=="."&&i.push(l)}),i.length>1?i.join("/"):"/"}function Ed(s,e,i,r){return`Cannot include a '${s}' character in a manually specified \`to.${e}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function eM(s){return s.filter((e,i)=>i===0||e.route.path&&e.route.path.length>0)}function ep(s){let e=eM(s);return e.map((i,r)=>r===e.length-1?i.pathname:i.pathnameBase)}function oc(s,e,i,r=!1){let l;typeof s=="string"?l=Xs(s):(l={...s},en(!l.pathname||!l.pathname.includes("?"),Ed("?","pathname","search",l)),en(!l.pathname||!l.pathname.includes("#"),Ed("#","pathname","hash",l)),en(!l.search||!l.search.includes("#"),Ed("#","search","hash",l)));let u=s===""||l.pathname==="",f=u?"/":l.pathname,p;if(f==null)p=i;else{let _=e.length-1;if(!r&&f.startsWith("..")){let g=f.split("/");for(;g[0]==="..";)g.shift(),_-=1;l.pathname=g.join("/")}p=_>=0?e[_]:"/"}let m=$y(l,p),h=f&&f!=="/"&&f.endsWith("/"),v=(u||f===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(h||v)&&(m.pathname+="/"),m}var Mv=s=>s.replace(/\/\/+/g,"/"),Ni=s=>Mv(s.join("/")),$u=s=>s.replace(/\/+$/,""),tM=s=>$u(s).replace(/^\/*/,"/"),nM=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,iM=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s,aM=class{constructor(s,e,i,r=!1){this.status=s,this.statusText=e||"",this.internal=r,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function rM(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}function sM(s){let e=s.map(i=>i.route.path).filter(Boolean);return Ni(e)||"/"}var bv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Ev(s,e){let i=s;if(typeof i!="string"||!Jy.test(i))return{absoluteURL:void 0,isExternal:!1,to:i};let r=i,l=!1;if(bv)try{let u=new URL(window.location.href),f=i.startsWith("//")?new URL(u.protocol+i):new URL(i),p=Ta(f.pathname,e);f.origin===u.origin&&p!=null?i=p+f.search+f.hash:l=!0}catch{Ui(!1,`<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:l,to:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Tv=["POST","PUT","PATCH","DELETE"];new Set(Tv);var oM=["GET",...Tv];new Set(oM);var Ws=le.createContext(null);Ws.displayName="DataRouter";var lc=le.createContext(null);lc.displayName="DataRouterState";var Av=le.createContext(!1);function lM(){return le.useContext(Av)}var Rv=le.createContext({isTransitioning:!1});Rv.displayName="ViewTransition";var uM=le.createContext(new Map);uM.displayName="Fetchers";var cM=le.createContext(null);cM.displayName="Await";var oi=le.createContext(null);oi.displayName="Navigation";var al=le.createContext(null);al.displayName="Location";var Oi=le.createContext({outlet:null,matches:[],isDataRoute:!1});Oi.displayName="Route";var tp=le.createContext(null);tp.displayName="RouteError";var Cv="REACT_ROUTER_ERROR",fM="REDIRECT",dM="ROUTE_ERROR_RESPONSE";function hM(s){if(s.startsWith(`${Cv}:${fM}:{`))try{let e=JSON.parse(s.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function pM(s){if(s.startsWith(`${Cv}:${dM}:{`))try{let e=JSON.parse(s.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new aM(e.status,e.statusText,e.data)}catch{}}function mM(s,{relative:e}={}){en(js(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:r}=le.useContext(oi),{hash:l,pathname:u,search:f}=rl(s,{relative:e}),p=u;return i!=="/"&&(p=u==="/"?i:Ni([i,u])),r.createHref({pathname:p,search:f,hash:l})}function js(){return le.useContext(al)!=null}function Pi(){return en(js(),"useLocation() may be used only in the context of a <Router> component."),le.useContext(al).location}var wv="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Dv(s){le.useContext(oi).static||le.useLayoutEffect(s)}function Nv(){let{isDataRoute:s}=le.useContext(Oi);return s?DM():gM()}function gM(){en(js(),"useNavigate() may be used only in the context of a <Router> component.");let s=le.useContext(Ws),{basename:e,navigator:i}=le.useContext(oi),{matches:r}=le.useContext(Oi),{pathname:l}=Pi(),u=JSON.stringify(ep(r)),f=le.useRef(!1);return Dv(()=>{f.current=!0}),le.useCallback((m,h={})=>{if(Ui(f.current,wv),!f.current)return;if(typeof m=="number"){i.go(m);return}let v=oc(m,JSON.parse(u),l,h.relative==="path");s==null&&e!=="/"&&(v.pathname=v.pathname==="/"?e:Ni([e,v.pathname])),(h.replace?i.replace:i.push)(v,h.state,h)},[e,i,u,l,s])}var _M=le.createContext(null);function vM(s){let e=le.useContext(Oi).outlet;return le.useMemo(()=>e&&le.createElement(_M.Provider,{value:s},e),[e,s])}function rl(s,{relative:e}={}){let{matches:i}=le.useContext(Oi),{pathname:r}=Pi(),l=JSON.stringify(ep(i));return le.useMemo(()=>oc(s,JSON.parse(l),r,e==="path"),[s,l,r,e])}function xM(s,e){return Uv(s,e)}function Uv(s,e,i){var y;en(js(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=le.useContext(oi),{matches:l}=le.useContext(Oi),u=l[l.length-1],f=u?u.params:{},p=u?u.pathname:"/",m=u?u.pathnameBase:"/",h=u&&u.route;{let S=h&&h.path||"";Ov(p,!h||S.endsWith("*")||S.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${S}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${S}"> to <Route path="${S==="/"?"*":`${S}/*`}">.`)}let v=Pi(),_;if(e){let S=typeof e=="string"?Xs(e):e;en(m==="/"||((y=S.pathname)==null?void 0:y.startsWith(m)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${S.pathname}" was given in the \`location\` prop.`),_=S}else _=v;let g=_.pathname||"/",M=g;if(m!=="/"){let S=m.replace(/^\//,"").split("/");M="/"+g.replace(/^\//,"").split("/").slice(S.length).join("/")}let E=i&&i.state.matches.length?i.state.matches.map(S=>Object.assign(S,{route:i.manifest[S.route.id]||S.route})):xv(s,{pathname:M});Ui(h||E!=null,`No routes matched location "${_.pathname}${_.search}${_.hash}" `),Ui(E==null||E[E.length-1].route.element!==void 0||E[E.length-1].route.Component!==void 0||E[E.length-1].route.lazy!==void 0,`Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let C=EM(E&&E.map(S=>Object.assign({},S,{params:Object.assign({},f,S.params),pathname:Ni([m,r.encodeLocation?r.encodeLocation(S.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:S.pathname]),pathnameBase:S.pathnameBase==="/"?m:Ni([m,r.encodeLocation?r.encodeLocation(S.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:S.pathnameBase])})),l,i);return e&&C?le.createElement(al.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,..._},navigationType:"POP"}},C):C}function SM(){let s=wM(),e=rM(s)?`${s.status} ${s.statusText}`:s instanceof Error?s.message:JSON.stringify(s),i=s instanceof Error?s.stack:null,r="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:r},u={padding:"2px 4px",backgroundColor:r},f=null;return console.error("Error handled by React Router default ErrorBoundary:",s),f=le.createElement(le.Fragment,null,le.createElement("p",null,"💿 Hey developer 👋"),le.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",le.createElement("code",{style:u},"ErrorBoundary")," or"," ",le.createElement("code",{style:u},"errorElement")," prop on your route.")),le.createElement(le.Fragment,null,le.createElement("h2",null,"Unexpected Application Error!"),le.createElement("h3",{style:{fontStyle:"italic"}},e),i?le.createElement("pre",{style:l},i):null,f)}var yM=le.createElement(SM,null),Lv=class extends le.Component{constructor(s){super(s),this.state={location:s.location,revalidation:s.revalidation,error:s.error}}static getDerivedStateFromError(s){return{error:s}}static getDerivedStateFromProps(s,e){return e.location!==s.location||e.revalidation!=="idle"&&s.revalidation==="idle"?{error:s.error,location:s.location,revalidation:s.revalidation}:{error:s.error!==void 0?s.error:e.error,location:e.location,revalidation:s.revalidation||e.revalidation}}componentDidCatch(s,e){this.props.onError?this.props.onError(s,e):console.error("React Router caught the following error during render",s)}render(){let s=this.state.error;if(this.context&&typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){const i=pM(s.digest);i&&(s=i)}let e=s!==void 0?le.createElement(Oi.Provider,{value:this.props.routeContext},le.createElement(tp.Provider,{value:s,children:this.props.component})):this.props.children;return this.context?le.createElement(MM,{error:s},e):e}};Lv.contextType=Av;var Td=new WeakMap;function MM({children:s,error:e}){let{basename:i}=le.useContext(oi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let r=hM(e.digest);if(r){let l=Td.get(e);if(l)throw l;let u=Ev(r.location,i);if(bv&&!Td.get(e))if(u.isExternal||r.reloadDocument)window.location.href=u.absoluteURL||u.to;else{const f=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(u.to,{replace:r.replace}));throw Td.set(e,f),f}return le.createElement("meta",{httpEquiv:"refresh",content:`0;url=${u.absoluteURL||u.to}`})}}return s}function bM({routeContext:s,match:e,children:i}){let r=le.useContext(Ws);return r&&r.static&&r.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=e.route.id),le.createElement(Oi.Provider,{value:s},i)}function EM(s,e=[],i){let r=i==null?void 0:i.state;if(s==null){if(!r)return null;if(r.errors)s=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)s=r.matches;else return null}let l=s,u=r==null?void 0:r.errors;if(u!=null){let v=l.findIndex(_=>_.route.id&&(u==null?void 0:u[_.route.id])!==void 0);en(v>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),l=l.slice(0,Math.min(l.length,v+1))}let f=!1,p=-1;if(i&&r){f=r.renderFallback;for(let v=0;v<l.length;v++){let _=l[v];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(p=v),_.route.id){let{loaderData:g,errors:M}=r,E=_.route.loader&&!g.hasOwnProperty(_.route.id)&&(!M||M[_.route.id]===void 0);if(_.route.lazy||E){i.isStatic&&(f=!0),p>=0?l=l.slice(0,p+1):l=[l[0]];break}}}}let m=i==null?void 0:i.onError,h=r&&m?(v,_)=>{var g,M;m(v,{location:r.location,params:((M=(g=r.matches)==null?void 0:g[0])==null?void 0:M.params)??{},pattern:sM(r.matches),errorInfo:_})}:void 0;return l.reduceRight((v,_,g)=>{let M,E=!1,C=null,y=null;r&&(M=u&&_.route.id?u[_.route.id]:void 0,C=_.route.errorElement||yM,f&&(p<0&&g===0?(Ov("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,y=null):p===g&&(E=!0,y=_.route.hydrateFallbackElement||null)));let S=e.concat(l.slice(0,g+1)),w=()=>{let U;return M?U=C:E?U=y:_.route.Component?U=le.createElement(_.route.Component,null):_.route.element?U=_.route.element:U=v,le.createElement(bM,{match:_,routeContext:{outlet:v,matches:S,isDataRoute:r!=null},children:U})};return r&&(_.route.ErrorBoundary||_.route.errorElement||g===0)?le.createElement(Lv,{location:r.location,revalidation:r.revalidation,component:C,error:M,children:w(),routeContext:{outlet:null,matches:S,isDataRoute:!0},onError:h}):w()},null)}function np(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function TM(s){let e=le.useContext(Ws);return en(e,np(s)),e}function AM(s){let e=le.useContext(lc);return en(e,np(s)),e}function RM(s){let e=le.useContext(Oi);return en(e,np(s)),e}function ip(s){let e=RM(s),i=e.matches[e.matches.length-1];return en(i.route.id,`${s} can only be used on routes that contain a unique "id"`),i.route.id}function CM(){return ip("useRouteId")}function wM(){var r;let s=le.useContext(tp),e=AM("useRouteError"),i=ip("useRouteError");return s!==void 0?s:(r=e.errors)==null?void 0:r[i]}function DM(){let{router:s}=TM("useNavigate"),e=ip("useNavigate"),i=le.useRef(!1);return Dv(()=>{i.current=!0}),le.useCallback(async(l,u={})=>{Ui(i.current,wv),i.current&&(typeof l=="number"?await s.navigate(l):await s.navigate(l,{fromRouteId:e,...u}))},[s,e])}var v_={};function Ov(s,e,i){!e&&!v_[s]&&(v_[s]=!0,Ui(!1,i))}le.memo(NM);function NM({routes:s,manifest:e,future:i,state:r,isStatic:l,onError:u}){return Uv(s,void 0,{manifest:e,state:r,isStatic:l,onError:u})}function UM({to:s,replace:e,state:i,relative:r}){en(js(),"<Navigate> may be used only in the context of a <Router> component.");let{static:l}=le.useContext(oi);Ui(!l,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=le.useContext(Oi),{pathname:f}=Pi(),p=Nv(),m=oc(s,ep(u),f,r==="path"),h=JSON.stringify(m);return le.useEffect(()=>{p(JSON.parse(h),{replace:e,state:i,relative:r})},[p,h,r,e,i]),null}function LM(s){return vM(s.context)}function Fr(s){en(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function OM({basename:s="/",children:e=null,location:i,navigationType:r="POP",navigator:l,static:u=!1,useTransitions:f}){en(!js(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=s.replace(/^\/*/,"/"),m=le.useMemo(()=>({basename:p,navigator:l,static:u,useTransitions:f,future:{}}),[p,l,u,f]);typeof i=="string"&&(i=Xs(i));let{pathname:h="/",search:v="",hash:_="",state:g=null,key:M="default",mask:E}=i,C=le.useMemo(()=>{let y=Ta(h,p);return y==null?null:{location:{pathname:y,search:v,hash:_,state:g,key:M,mask:E},navigationType:r}},[p,h,v,_,g,M,r,E]);return Ui(C!=null,`<Router basename="${p}"> is not able to match the URL "${h}${v}${_}" because it does not start with the basename, so the <Router> won't render anything.`),C==null?null:le.createElement(oi.Provider,{value:m},le.createElement(al.Provider,{children:e,value:C}))}function PM({children:s,location:e}){return xM(oh(s),e)}function oh(s,e=[]){let i=[];return le.Children.forEach(s,(r,l)=>{if(!le.isValidElement(r))return;let u=[...e,l];if(r.type===le.Fragment){i.push.apply(i,oh(r.props.children,u));return}en(r.type===Fr,`[${typeof r.type=="string"?r.type:r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),en(!r.props.index||!r.props.children,"An index route cannot have child routes.");let f={id:r.props.id||u.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,middleware:r.props.middleware,loader:r.props.loader,action:r.props.action,hydrateFallbackElement:r.props.hydrateFallbackElement,HydrateFallback:r.props.HydrateFallback,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.hasErrorBoundary===!0||r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(f.children=oh(r.props.children,u)),i.push(f)}),i}var Xu="get",Wu="application/x-www-form-urlencoded";function uc(s){return typeof HTMLElement<"u"&&s instanceof HTMLElement}function FM(s){return uc(s)&&s.tagName.toLowerCase()==="button"}function BM(s){return uc(s)&&s.tagName.toLowerCase()==="form"}function IM(s){return uc(s)&&s.tagName.toLowerCase()==="input"}function zM(s){return!!(s.metaKey||s.altKey||s.ctrlKey||s.shiftKey)}function HM(s,e){return s.button===0&&(!e||e==="_self")&&!zM(s)}var Su=null;function GM(){if(Su===null)try{new FormData(document.createElement("form"),0),Su=!1}catch{Su=!0}return Su}var VM=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ad(s){return s!=null&&!VM.has(s)?(Ui(!1,`"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wu}"`),null):s}function kM(s,e){let i,r,l,u,f;if(BM(s)){let p=s.getAttribute("action");r=p?Ta(p,e):null,i=s.getAttribute("method")||Xu,l=Ad(s.getAttribute("enctype"))||Wu,u=new FormData(s)}else if(FM(s)||IM(s)&&(s.type==="submit"||s.type==="image")){let p=s.form;if(p==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=s.getAttribute("formaction")||p.getAttribute("action");if(r=m?Ta(m,e):null,i=s.getAttribute("formmethod")||p.getAttribute("method")||Xu,l=Ad(s.getAttribute("formenctype"))||Ad(p.getAttribute("enctype"))||Wu,u=new FormData(p,s),!GM()){let{name:h,type:v,value:_}=s;if(v==="image"){let g=h?`${h}.`:"";u.append(`${g}x`,"0"),u.append(`${g}y`,"0")}else h&&u.append(h,_)}}else{if(uc(s))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=Xu,r=null,l=Wu,f=s}return u&&l==="text/plain"&&(f=u,u=void 0),{action:r,method:i.toLowerCase(),encType:l,formData:u,body:f}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ap(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function Pv(s,e,i,r){let l=typeof s=="string"?new URL(s,typeof window>"u"?"server://singlefetch/":window.location.origin):s;return i?l.pathname.endsWith("/")?l.pathname=`${l.pathname}_.${r}`:l.pathname=`${l.pathname}.${r}`:l.pathname==="/"?l.pathname=`_root.${r}`:e&&Ta(l.pathname,e)==="/"?l.pathname=`${$u(e)}/_root.${r}`:l.pathname=`${$u(l.pathname)}.${r}`,l}async function XM(s,e){if(s.id in e)return e[s.id];try{let i=await import(s.module);return e[s.id]=i,i}catch(i){return console.error(`Error loading route module \`${s.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function WM(s){return s==null?!1:s.href==null?s.rel==="preload"&&typeof s.imageSrcSet=="string"&&typeof s.imageSizes=="string":typeof s.rel=="string"&&typeof s.href=="string"}async function jM(s,e,i){let r=await Promise.all(s.map(async l=>{let u=e.routes[l.route.id];if(u){let f=await XM(u,i);return f.links?f.links():[]}return[]}));return KM(r.flat(1).filter(WM).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function x_(s,e,i,r,l,u){let f=(m,h)=>i[h]?m.route.id!==i[h].route.id:!0,p=(m,h)=>{var v;return i[h].pathname!==m.pathname||((v=i[h].route.path)==null?void 0:v.endsWith("*"))&&i[h].params["*"]!==m.params["*"]};return u==="assets"?e.filter((m,h)=>f(m,h)||p(m,h)):u==="data"?e.filter((m,h)=>{var _;let v=r.routes[m.route.id];if(!v||!v.hasLoader)return!1;if(f(m,h)||p(m,h))return!0;if(m.route.shouldRevalidate){let g=m.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:((_=i[0])==null?void 0:_.params)||{},nextUrl:new URL(s,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof g=="boolean")return g}return!0}):[]}function qM(s,e,{includeHydrateFallback:i}={}){return YM(s.map(r=>{let l=e.routes[r.route.id];if(!l)return[];let u=[l.module];return l.clientActionModule&&(u=u.concat(l.clientActionModule)),l.clientLoaderModule&&(u=u.concat(l.clientLoaderModule)),i&&l.hydrateFallbackModule&&(u=u.concat(l.hydrateFallbackModule)),l.imports&&(u=u.concat(l.imports)),u}).flat(1))}function YM(s){return[...new Set(s)]}function ZM(s){let e={},i=Object.keys(s).sort();for(let r of i)e[r]=s[r];return e}function KM(s,e){let i=new Set;return new Set(e),s.reduce((r,l)=>{let u=JSON.stringify(ZM(l));return i.has(u)||(i.add(u),r.push({key:u,link:l})),r},[])}function rp(){let s=le.useContext(Ws);return ap(s,"You must render this element inside a <DataRouterContext.Provider> element"),s}function QM(){let s=le.useContext(lc);return ap(s,"You must render this element inside a <DataRouterStateContext.Provider> element"),s}var sp=le.createContext(void 0);sp.displayName="FrameworkContext";function op(){let s=le.useContext(sp);return ap(s,"You must render this element inside a <HydratedRouter> element"),s}function JM(s,e){let i=le.useContext(sp),[r,l]=le.useState(!1),[u,f]=le.useState(!1),{onFocus:p,onBlur:m,onMouseEnter:h,onMouseLeave:v,onTouchStart:_}=e,g=le.useRef(null);le.useEffect(()=>{if(s==="render"&&f(!0),s==="viewport"){let C=S=>{S.forEach(w=>{f(w.isIntersecting)})},y=new IntersectionObserver(C,{threshold:.5});return g.current&&y.observe(g.current),()=>{y.disconnect()}}},[s]),le.useEffect(()=>{if(r){let C=setTimeout(()=>{f(!0)},100);return()=>{clearTimeout(C)}}},[r]);let M=()=>{l(!0)},E=()=>{l(!1),f(!1)};return i?s!=="intent"?[u,g,{}]:[u,g,{onFocus:Xo(p,M),onBlur:Xo(m,E),onMouseEnter:Xo(h,M),onMouseLeave:Xo(v,E),onTouchStart:Xo(_,M)}]:[!1,g,{}]}function Xo(s,e){return i=>{s&&s(i),i.defaultPrevented||e(i)}}function $M({page:s,...e}){let i=lM(),{router:r}=rp(),l=le.useMemo(()=>xv(r.routes,s,r.basename),[r.routes,s,r.basename]);return l?i?le.createElement(tb,{page:s,matches:l,...e}):le.createElement(nb,{page:s,matches:l,...e}):null}function eb(s){let{manifest:e,routeModules:i}=op(),[r,l]=le.useState([]);return le.useEffect(()=>{let u=!1;return jM(s,e,i).then(f=>{u||l(f)}),()=>{u=!0}},[s,e,i]),r}function tb({page:s,matches:e,...i}){let r=Pi(),{future:l}=op(),{basename:u}=rp(),f=le.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let p=Pv(s,u,l.unstable_trailingSlashAwareDataRequests,"rsc"),m=!1,h=[];for(let v of e)typeof v.route.shouldRevalidate=="function"?m=!0:h.push(v.route.id);return m&&h.length>0&&p.searchParams.set("_routes",h.join(",")),[p.pathname+p.search]},[u,l.unstable_trailingSlashAwareDataRequests,s,r,e]);return le.createElement(le.Fragment,null,f.map(p=>le.createElement("link",{key:p,rel:"prefetch",as:"fetch",href:p,...i})))}function nb({page:s,matches:e,...i}){let r=Pi(),{future:l,manifest:u,routeModules:f}=op(),{basename:p}=rp(),{loaderData:m,matches:h}=QM(),v=le.useMemo(()=>x_(s,e,h,u,r,"data"),[s,e,h,u,r]),_=le.useMemo(()=>x_(s,e,h,u,r,"assets"),[s,e,h,u,r]),g=le.useMemo(()=>{if(s===r.pathname+r.search+r.hash)return[];let C=new Set,y=!1;if(e.forEach(w=>{var L;let U=u.routes[w.route.id];!U||!U.hasLoader||(!v.some(V=>V.route.id===w.route.id)&&w.route.id in m&&((L=f[w.route.id])!=null&&L.shouldRevalidate)||U.hasClientLoader?y=!0:C.add(w.route.id))}),C.size===0)return[];let S=Pv(s,p,l.unstable_trailingSlashAwareDataRequests,"data");return y&&C.size>0&&S.searchParams.set("_routes",e.filter(w=>C.has(w.route.id)).map(w=>w.route.id).join(",")),[S.pathname+S.search]},[p,l.unstable_trailingSlashAwareDataRequests,m,r,u,v,e,s,f]),M=le.useMemo(()=>qM(_,u),[_,u]),E=eb(_);return le.createElement(le.Fragment,null,g.map(C=>le.createElement("link",{key:C,rel:"prefetch",as:"fetch",href:C,...i})),M.map(C=>le.createElement("link",{key:C,rel:"modulepreload",href:C,...i})),E.map(({key:C,link:y})=>le.createElement("link",{key:C,nonce:i.nonce,...y,crossOrigin:y.crossOrigin??i.crossOrigin})))}function ib(...s){return e=>{s.forEach(i=>{typeof i=="function"?i(e):i!=null&&(i.current=e)})}}var ab=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{ab&&(window.__reactRouterVersion="7.15.1")}catch{}function rb({basename:s,children:e,useTransitions:i,window:r}){let l=le.useRef();l.current==null&&(l.current=Oy({window:r,v5Compat:!0}));let u=l.current,[f,p]=le.useState({action:u.action,location:u.location}),m=le.useCallback(h=>{i===!1?p(h):le.startTransition(()=>p(h))},[i]);return le.useLayoutEffect(()=>u.listen(m),[u,m]),le.createElement(OM,{basename:s,children:e,location:f.location,navigationType:f.action,navigator:u,useTransitions:i})}var Fv=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Bv=le.forwardRef(function({onClick:e,discover:i="render",prefetch:r="none",relative:l,reloadDocument:u,replace:f,mask:p,state:m,target:h,to:v,preventScrollReset:_,viewTransition:g,defaultShouldRevalidate:M,...E},C){let{basename:y,navigator:S,useTransitions:w}=le.useContext(oi),U=typeof v=="string"&&Fv.test(v),L=Ev(v,y);v=L.to;let V=mM(v,{relative:l}),P=Pi(),B=null;if(p){let W=oc(p,[],P.mask?P.mask.pathname:"/",!0);y!=="/"&&(W.pathname=W.pathname==="/"?y:Ni([y,W.pathname])),B=S.createHref(W)}let[T,F,K]=JM(r,E),G=lb(v,{replace:f,mask:p,state:m,target:h,preventScrollReset:_,relative:l,viewTransition:g,defaultShouldRevalidate:M,useTransitions:w});function Y(W){e&&e(W),W.defaultPrevented||G(W)}let ue=!(L.isExternal||u),me=le.createElement("a",{...E,...K,href:(ue?B:void 0)||L.absoluteURL||V,onClick:ue?Y:e,ref:ib(C,F),target:h,"data-discover":!U&&i==="render"?"true":void 0});return T&&!U?le.createElement(le.Fragment,null,me,le.createElement($M,{page:V})):me});Bv.displayName="Link";var Jo=le.forwardRef(function({"aria-current":e="page",caseSensitive:i=!1,className:r="",end:l=!1,style:u,to:f,viewTransition:p,children:m,...h},v){let _=rl(f,{relative:h.relative}),g=Pi(),M=le.useContext(lc),{navigator:E,basename:C}=le.useContext(oi),y=M!=null&&hb(_)&&p===!0,S=E.encodeLocation?E.encodeLocation(_).pathname:_.pathname,w=g.pathname,U=M&&M.navigation&&M.navigation.location?M.navigation.location.pathname:null;i||(w=w.toLowerCase(),U=U?U.toLowerCase():null,S=S.toLowerCase()),U&&C&&(U=Ta(U,C)||U);const L=S!=="/"&&S.endsWith("/")?S.length-1:S.length;let V=w===S||!l&&w.startsWith(S)&&w.charAt(L)==="/",P=U!=null&&(U===S||!l&&U.startsWith(S)&&U.charAt(S.length)==="/"),B={isActive:V,isPending:P,isTransitioning:y},T=V?e:void 0,F;typeof r=="function"?F=r(B):F=[r,V?"active":null,P?"pending":null,y?"transitioning":null].filter(Boolean).join(" ");let K=typeof u=="function"?u(B):u;return le.createElement(Bv,{...h,"aria-current":T,className:F,ref:v,style:K,to:f,viewTransition:p},typeof m=="function"?m(B):m)});Jo.displayName="NavLink";var sb=le.forwardRef(({discover:s="render",fetcherKey:e,navigate:i,reloadDocument:r,replace:l,state:u,method:f=Xu,action:p,onSubmit:m,relative:h,preventScrollReset:v,viewTransition:_,defaultShouldRevalidate:g,...M},E)=>{let{useTransitions:C}=le.useContext(oi),y=fb(),S=db(p,{relative:h}),w=f.toLowerCase()==="get"?"get":"post",U=typeof p=="string"&&Fv.test(p),L=V=>{if(m&&m(V),V.defaultPrevented)return;V.preventDefault();let P=V.nativeEvent.submitter,B=(P==null?void 0:P.getAttribute("formmethod"))||f,T=()=>y(P||V.currentTarget,{fetcherKey:e,method:B,navigate:i,replace:l,state:u,relative:h,preventScrollReset:v,viewTransition:_,defaultShouldRevalidate:g});C&&i!==!1?le.startTransition(()=>T()):T()};return le.createElement("form",{ref:E,method:w,action:S,onSubmit:r?m:L,...M,"data-discover":!U&&s==="render"?"true":void 0})});sb.displayName="Form";function ob(s){return`${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Iv(s){let e=le.useContext(Ws);return en(e,ob(s)),e}function lb(s,{target:e,replace:i,mask:r,state:l,preventScrollReset:u,relative:f,viewTransition:p,defaultShouldRevalidate:m,useTransitions:h}={}){let v=Nv(),_=Pi(),g=rl(s,{relative:f});return le.useCallback(M=>{if(HM(M,e)){M.preventDefault();let E=i!==void 0?i:tl(_)===tl(g),C=()=>v(s,{replace:E,mask:r,state:l,preventScrollReset:u,relative:f,viewTransition:p,defaultShouldRevalidate:m});h?le.startTransition(()=>C()):C()}},[_,v,g,i,r,l,e,s,u,f,p,m,h])}var ub=0,cb=()=>`__${String(++ub)}__`;function fb(){let{router:s}=Iv("useSubmit"),{basename:e}=le.useContext(oi),i=CM(),r=s.fetch,l=s.navigate;return le.useCallback(async(u,f={})=>{let{action:p,method:m,encType:h,formData:v,body:_}=kM(u,e);if(f.navigate===!1){let g=f.fetcherKey||cb();await r(g,i,f.action||p,{defaultShouldRevalidate:f.defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||h,flushSync:f.flushSync})}else await l(f.action||p,{defaultShouldRevalidate:f.defaultShouldRevalidate,preventScrollReset:f.preventScrollReset,formData:v,body:_,formMethod:f.method||m,formEncType:f.encType||h,replace:f.replace,state:f.state,fromRouteId:i,flushSync:f.flushSync,viewTransition:f.viewTransition})},[r,l,e,i])}function db(s,{relative:e}={}){let{basename:i}=le.useContext(oi),r=le.useContext(Oi);en(r,"useFormAction must be used inside a RouteContext");let[l]=r.matches.slice(-1),u={...rl(s||".",{relative:e})},f=Pi();if(s==null){u.search=f.search;let p=new URLSearchParams(u.search),m=p.getAll("index");if(m.some(v=>v==="")){p.delete("index"),m.filter(_=>_).forEach(_=>p.append("index",_));let v=p.toString();u.search=v?`?${v}`:""}}return(!s||s===".")&&l.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(u.pathname=u.pathname==="/"?i:Ni([i,u.pathname])),tl(u)}function hb(s,{relative:e}={}){let i=le.useContext(Rv);en(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Iv("useViewTransitionState"),l=rl(s,{relative:e});if(!i.isTransitioning)return!1;let u=Ta(i.currentLocation.pathname,r)||i.currentLocation.pathname,f=Ta(i.nextLocation.pathname,r)||i.nextLocation.pathname;return Ju(l.pathname,f)!=null||Ju(l.pathname,u)!=null}function pb({onComplete:s}){const[e]=le.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),[i,r]=le.useState(!1);return le.useEffect(()=>{if(e){s();return}const l=window.setTimeout(()=>r(!0),650),u=window.setTimeout(()=>s(),1200);return()=>{window.clearTimeout(l),window.clearTimeout(u)}},[s,e]),e?null:z.jsxs("div",{"aria-hidden":!0,className:`crt-root fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-700 ease-out ${i?"pointer-events-none opacity-0":"opacity-100"}`,children:[z.jsx("div",{className:"crt-scanlines absolute inset-0 opacity-40"}),z.jsx("div",{className:"absolute inset-8 rounded-xl border border-white/10 shadow-[0_0_80px_rgba(255,255,255,0.06)]"}),z.jsxs("div",{className:"relative h-[58vh] w-[88vw] max-w-lg overflow-hidden rounded-lg border border-white/15 bg-black/25 shadow-[0_25px_80px_rgba(0,0,0,0.55)]",children:[z.jsx("div",{className:"crt-glow crt-animate absolute inset-x-10 top-1/2 h-[125%] -translate-y-1/2 rounded-md bg-emerald-100/30 blur-md"}),z.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.14),transparent_55%)] opacity-70"}),z.jsx("div",{className:"absolute bottom-3 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/15"})]})]})}function mb(){return z.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-[90] opacity-[0.03]",style:{backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,backgroundRepeat:"repeat"}})}const gb=[{label:"Journal",href:"#"},{label:"Archive",href:"#"},{label:"Privacy",href:"#"}];function _b(){return z.jsxs("footer",{className:"mx-auto mt-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 border-t border-outline-variant bg-background px-margin-mobile py-stagger-offset md:flex-row md:px-20",children:[z.jsx("div",{className:"font-display-md mr-auto text-2xl text-primary md:mr-0",children:"Bubu"}),z.jsxs("p",{className:"font-body-md text-body-md order-3 text-secondary md:order-2",children:["© ",new Date().getFullYear()," Bubu. Crafted with intention."]}),z.jsx("ul",{className:"order-2 flex items-center gap-8 font-body-md text-body-md md:order-3",children:gb.map(s=>z.jsx("li",{children:z.jsx("a",{className:"text-secondary-fixed-dim opacity-80 transition-colors duration-500 hover:text-tertiary hover:opacity-100",href:s.href,children:s.label})},s.label))})]})}const S_=[{to:"/",label:"Home",end:!0},{to:"/about",label:"About",end:!1},{to:"/portfolio",label:"Portfolio",end:!1},{to:"/contact",label:"Contact",end:!1}];function vb(s){const e="transition-colors duration-500 ease-in-out hover:text-tertiary text-on-surface-variant";return s?`${e} border-b border-tertiary pb-1 font-bold text-tertiary`:e}function xb(){const[s,e]=le.useState(!1),i=()=>e(!1);return z.jsxs(z.Fragment,{children:[z.jsxs("nav",{className:"fixed top-4 right-4 z-[70] hidden items-center gap-6 rounded-full border border-outline-variant/20 bg-surface-container-low/50 px-6 py-3 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] backdrop-blur-xl transition-all duration-700 ease-in-out hover:scale-[1.02] md:right-20 md:flex md:gap-8",children:[z.jsx(Jo,{to:"/",className:"font-display-md mr-2 text-2xl text-primary md:mr-6",end:!0,onClick:i,children:"Bubu"}),z.jsx("ul",{className:"flex items-center gap-8 font-body-md text-label-md uppercase tracking-widest",children:S_.map(r=>z.jsx("li",{children:z.jsx(Jo,{to:r.to,end:r.end,className:({isActive:l})=>vb(l),onClick:i,children:r.label})},r.to))})]}),z.jsxs("nav",{className:"fixed left-4 right-4 top-4 z-[70] flex items-center justify-between rounded-full border border-outline-variant/20 bg-surface/90 px-5 py-3 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] backdrop-blur-md md:hidden",children:[z.jsx(Jo,{to:"/",className:"font-headline-lg-mobile text-headline-lg-mobile text-primary",onClick:i,children:"Bubu"}),z.jsx("button",{type:"button",className:"text-primary transition-colors hover:text-tertiary","aria-expanded":s,"aria-controls":"mobile-nav-sheet",onClick:()=>e(r=>!r),children:z.jsx("span",{className:"material-symbols-outlined",children:s?"close":"menu"})})]}),s?z.jsxs("div",{className:"fixed inset-0 z-[65] md:hidden",id:"mobile-nav-sheet",children:[z.jsx("button",{type:"button",className:"absolute inset-0 bg-inverse-surface/35 backdrop-blur-sm","aria-label":"Close navigation",onClick:i}),z.jsx("div",{className:"absolute left-4 right-4 top-24 rounded-3xl border border-outline-variant/30 bg-surface/95 p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.12)] backdrop-blur-md",style:{animation:"fadeSlide 420ms ease-out both"},children:z.jsx("ul",{className:"flex flex-col gap-4 font-body-md text-label-md uppercase tracking-widest",children:S_.map(r=>z.jsx("li",{children:z.jsx(Jo,{to:r.to,end:r.end,className:({isActive:l})=>l?"font-bold text-tertiary":"text-on-surface-variant",onClick:i,children:r.label})},r.to))})})]}):null]})}function Sb(){const{pathname:s}=Pi();return z.jsxs("div",{className:"relative flex min-h-screen flex-col overflow-x-hidden bg-surface text-on-surface selection:bg-tertiary-fixed selection:text-on-tertiary-fixed",children:[z.jsx(mb,{}),z.jsx(xb,{}),z.jsx("div",{className:"route-fade-in flex-1",children:z.jsx(LM,{})},s),z.jsx(_b,{})]})}const yb={1:"from-secondary-container via-primary-container/90 to-surface-bright",2:"from-tertiary-fixed/90 via-tertiary-container/55 to-surface",3:"from-primary-fixed via-outline-variant/55 to-surface-container-low",4:"from-surface-dim via-primary-container/75 to-secondary-fixed"};function zv({variant:s=1,aspectClassName:e="aspect-[3/4]",className:i=""}){return z.jsxs("div",{className:`relative overflow-hidden rounded-t-full rounded-b-3xl border border-surface-container-highest/50 shadow-[0px_40px_80px_rgba(45,58,49,0.12)] ${e} ${i}`,children:[z.jsx("div",{className:`absolute inset-0 bg-gradient-to-br ${yb[s]}`}),z.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-surface/45 to-transparent mix-blend-overlay"}),z.jsx("div",{className:"absolute -bottom-10 left-1/4 h-36 w-36 rounded-full bg-tertiary/15 blur-2xl"}),z.jsx("div",{className:"absolute right-0 top-1/3 h-24 w-24 rounded-full bg-primary-container/25 blur-xl"})]})}function Mb(){return z.jsxs("div",{className:"mx-auto max-w-7xl px-margin-mobile pb-32 pt-24 md:px-20 md:pt-28",children:[z.jsx("header",{className:"mb-24 md:mb-32",children:z.jsx("h1",{className:"mb-8 font-display-lg text-4xl text-primary sm:text-5xl md:w-2/3 md:text-6xl lg:text-display-lg",children:"Crafting meaningful digital landscapes."})}),z.jsxs("section",{className:"mb-24 grid grid-cols-1 items-center gap-gutter md:mb-32 md:grid-cols-12",children:[z.jsx("div",{className:"md:col-span-4",children:z.jsx("div",{className:"h-80 w-full overflow-hidden rounded-t-full rounded-b-xl border border-outline-variant/30 shadow-[0px_30px_50px_rgba(45,58,49,0.08)] md:h-96",children:z.jsx(zv,{variant:2,aspectClassName:"h-full w-full min-h-[20rem]"})})}),z.jsxs("div",{className:"md:col-span-8 md:pl-16",children:[z.jsxs("div",{className:"mb-8 flex gap-8 border-b border-outline-variant/50 pb-6",children:[z.jsxs("div",{children:[z.jsx("span",{className:"mb-1 block font-label-md text-label-md uppercase tracking-widest text-secondary",children:"Gender"}),z.jsx("span",{className:"font-body-lg text-body-lg text-on-surface",children:"Female"})]}),z.jsxs("div",{children:[z.jsx("span",{className:"mb-1 block font-label-md text-label-md uppercase tracking-widest text-secondary",children:"Age"}),z.jsx("span",{className:"font-body-lg text-body-lg text-on-surface",children:"30"})]})]}),z.jsxs("div",{className:"space-y-6 font-body-lg text-body-lg text-on-surface-variant",children:[z.jsx("p",{children:"My journey into design began not with screens, but with spatial architecture and tactile materials. I view digital interfaces as modern, inhabited spaces that require the same thoughtful structuring as a physical room."}),z.jsx("p",{children:"For me, design is an exercise in restraint and intention, paring back the unnecessary to reveal clear paths of interaction. Over the past decade, I have focused on translating complex systems into quiet, intuitive experiences."})]})]})]}),z.jsxs("section",{className:"mb-24 md:mb-32",children:[z.jsx("h2",{className:"mb-12 border-b border-outline-variant/30 pb-4 font-headline-lg text-headline-lg text-primary md:mb-16",children:"Education"}),z.jsxs("div",{className:"grid grid-cols-1 gap-gutter md:grid-cols-2",children:[z.jsxs("div",{className:"rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-500 hover:-translate-y-2 md:p-12",children:[z.jsx("span",{className:"mb-6 inline-block rounded-full bg-surface-container px-4 py-1 font-label-md text-label-md uppercase tracking-widest text-primary",children:"Undergraduate"}),z.jsx("h3",{className:"mb-2 font-headline-lg text-headline-lg-mobile text-on-surface",children:"Rhode Island School of Design"}),z.jsx("p",{className:"mb-4 font-body-lg text-body-lg text-tertiary",children:"BFA in Industrial Design"}),z.jsx("p",{className:"font-body-md text-body-md text-on-surface-variant",children:"Graduated with honors. Focused on tactile materiality, ergonomic structures, and human-centered design principles."})]}),z.jsxs("div",{className:"rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-500 hover:-translate-y-2 md:translate-y-12 md:p-12 md:hover:translate-y-10",children:[z.jsx("span",{className:"mb-6 inline-block rounded-full bg-surface-container px-4 py-1 font-label-md text-label-md uppercase tracking-widest text-primary",children:"Master's"}),z.jsx("h3",{className:"mb-2 font-headline-lg text-headline-lg-mobile text-on-surface",children:"Parsons School of Design"}),z.jsx("p",{className:"mb-4 font-body-lg text-body-lg text-tertiary",children:"MFA in Interaction Design"}),z.jsx("p",{className:"font-body-md text-body-md text-on-surface-variant",children:"Specialized in designing complex digital systems, micro-interactions, and blending physical metaphors with digital interfaces."})]})]})]}),z.jsxs("section",{children:[z.jsx("h2",{className:"mb-12 border-b border-outline-variant/30 pb-4 font-headline-lg text-headline-lg text-primary md:mb-16",children:"Experience"}),z.jsxs("div",{className:"relative space-y-gutter before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-outline-variant/50 before:to-transparent md:before:mx-auto md:before:translate-x-0",children:[z.jsxs("div",{className:"group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse",children:[z.jsx("div",{className:"z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-tertiary text-on-tertiary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2",children:z.jsx("span",{className:"material-symbols-outlined text-sm",style:{fontVariationSettings:"'FILL' 1"},children:"work"})}),z.jsxs("div",{className:"w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]",children:[z.jsxs("div",{className:"mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start",children:[z.jsxs("div",{children:[z.jsx("h3",{className:"font-headline-lg text-headline-lg-mobile text-on-surface",children:"Senior UX Designer"}),z.jsx("p",{className:"font-body-lg text-body-lg text-secondary",children:"Studio Noma"})]}),z.jsx("span",{className:"font-label-md text-label-md tracking-wider text-outline",children:"2021 - Present"})]}),z.jsxs("ul",{className:"list-none space-y-2 font-body-md text-body-md text-on-surface-variant",children:[z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-tertiary",children:"arrow_right"}),"Led the redesign of core enterprise tools, increasing user efficiency by 40%."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-tertiary",children:"arrow_right"}),"Established and maintained a comprehensive design system across 5 product lines."]})]})]})]}),z.jsxs("div",{className:"group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse",children:[z.jsx("div",{className:"z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-surface-container-high text-primary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2",children:z.jsx("span",{className:"material-symbols-outlined text-sm",children:"work"})}),z.jsxs("div",{className:"w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/50 bg-surface-container-low p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]",children:[z.jsxs("div",{className:"mb-6 flex flex-col justify-between gap-2 border-b border-outline-variant/30 pb-6 sm:flex-row sm:items-start",children:[z.jsxs("div",{children:[z.jsx("h3",{className:"font-headline-lg text-headline-lg-mobile text-on-surface",children:"Product Designer"}),z.jsx("p",{className:"font-body-lg text-body-lg text-secondary",children:"Aura Collective"})]}),z.jsx("span",{className:"font-label-md text-label-md tracking-wider text-outline",children:"2018 - 2021"})]}),z.jsxs("div",{className:"mb-6",children:[z.jsx("h4",{className:"mb-4 font-label-md text-label-md uppercase tracking-widest text-primary",children:"Project experience"}),z.jsxs("div",{className:"mb-6 rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6",children:[z.jsx("h5",{className:"mb-3 font-body-lg text-body-lg font-semibold text-on-surface",children:"Lumina Wellbeing App"}),z.jsxs("ul",{className:"list-none space-y-2 font-body-md text-body-md text-on-surface-variant",children:[z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Designed an end-to-end meditation and sleep tracking application from concept to launch."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Conducted extensive user research resulting in a calming, dark-mode prioritized UI."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Achieved over 100k downloads in the first six months with a 4.8-star average rating."]})]})]}),z.jsxs("div",{className:"rounded-2xl border border-outline-variant/20 bg-surface-container-lowest p-6",children:[z.jsx("h5",{className:"mb-3 font-body-lg text-body-lg font-semibold text-on-surface",children:"EcoCommute Dashboard"}),z.jsxs("ul",{className:"list-none space-y-2 font-body-md text-body-md text-on-surface-variant",children:[z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Revamped the data visualization dashboard for a sustainable transit initiative."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Simplified complex CO2 metric charts into accessible, user-friendly widgets."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-secondary",children:"done"}),"Collaborated closely with engineering to ensure seamless, performant data rendering."]})]})]})]})]})]}),z.jsxs("div",{className:"group relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse",children:[z.jsx("div",{className:"z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-background bg-surface-container-high text-primary shadow md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2",children:z.jsx("span",{className:"material-symbols-outlined text-sm",children:"work"})}),z.jsxs("div",{className:"w-[calc(100%-4rem)] rounded-3xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0px_30px_50px_rgba(45,58,49,0.1)] md:w-[calc(50%-2.5rem)]",children:[z.jsxs("div",{className:"mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start",children:[z.jsxs("div",{children:[z.jsx("h3",{className:"font-headline-lg text-headline-lg-mobile text-on-surface",children:"Junior Designer"}),z.jsx("p",{className:"font-body-lg text-body-lg text-secondary",children:"Creative Form"})]}),z.jsx("span",{className:"font-label-md text-label-md tracking-wider text-outline",children:"2016 - 2018"})]}),z.jsxs("ul",{className:"list-none space-y-2 font-body-md text-body-md text-on-surface-variant",children:[z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-tertiary",children:"arrow_right"}),"Assisted in the development of brand identities and marketing collateral."]}),z.jsxs("li",{className:"flex items-start gap-2",children:[z.jsx("span",{className:"material-symbols-outlined mt-1 text-sm text-tertiary",children:"arrow_right"}),"Prototyped interactive web experiences using HTML/CSS and early JS frameworks."]})]})]})]})]})]})]})}function bb(){return z.jsxs("main",{className:"relative z-10 mx-auto w-full max-w-7xl flex-grow px-margin-mobile pb-32 pt-36 md:px-20 md:pt-44",children:[z.jsxs("div",{className:"mb-16 max-w-3xl md:mb-24",children:[z.jsx("h1",{className:"mb-6 font-display-lg text-4xl text-primary sm:text-5xl md:text-6xl lg:text-display-lg",children:"Say hello."}),z.jsx("p",{className:"font-body-lg text-body-lg text-secondary",children:"Whether you have a project in mind, a question about my process, or simply want to connect, I'd love to hear from you. Let's create something tactile and meaningful."})]}),z.jsxs("div",{className:"grid grid-cols-1 gap-gutter md:grid-cols-12 md:gap-24",children:[z.jsx("div",{className:"space-y-12 md:col-span-7",children:z.jsxs("form",{className:"space-y-10",onSubmit:s=>s.preventDefault(),children:[z.jsxs("div",{className:"relative",children:[z.jsx("input",{className:"peer block w-full border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0",id:"name",name:"name",placeholder:" ",type:"text",autoComplete:"name"}),z.jsx("label",{className:"absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary",htmlFor:"name",children:"Your name"})]}),z.jsxs("div",{className:"relative",children:[z.jsx("input",{className:"peer block w-full border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0",id:"email",name:"email",placeholder:" ",type:"email",autoComplete:"email"}),z.jsx("label",{className:"absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary",htmlFor:"email",children:"Email address"})]}),z.jsxs("div",{className:"relative",children:[z.jsx("textarea",{className:"peer block w-full resize-none border-0 border-b border-outline-variant bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder-transparent transition-colors duration-500 focus:border-primary focus:ring-0",id:"message",name:"message",placeholder:" ",rows:4}),z.jsx("label",{className:"absolute left-0 top-4 -translate-y-6 font-label-md text-label-md uppercase tracking-widest text-secondary transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:font-body-lg peer-placeholder-shown:text-body-lg peer-focus:-translate-y-6 peer-focus:font-label-md peer-focus:text-label-md peer-focus:text-primary",htmlFor:"message",children:"Your message"})]}),z.jsx("div",{className:"pt-4",children:z.jsx("button",{className:"rounded-full bg-tertiary px-10 py-4 font-label-md text-label-md uppercase tracking-widest text-on-tertiary transition-all duration-500 ease-in-out hover:bg-tertiary-container hover:text-on-tertiary-container",type:"submit",children:"Send message"})})]})}),z.jsxs("div",{className:"relative mt-12 md:col-span-5 md:mt-0",children:[z.jsx("div",{className:"pointer-events-none absolute -right-12 -top-12 z-0 h-64 w-64 rounded-full bg-surface-container opacity-50 mix-blend-multiply blur-3xl"}),z.jsxs("div",{className:"relative z-10 mt-stagger-offset flex flex-col gap-6",children:[z.jsxs("a",{className:"group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1",href:"#wechat",children:[z.jsx("div",{className:"flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container",children:z.jsx("span",{className:"material-symbols-outlined text-3xl",style:{fontVariationSettings:"'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24"},children:"chat_bubble"})}),z.jsxs("div",{children:[z.jsx("p",{className:"mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary",children:"WeChat"}),z.jsx("p",{className:"font-body-lg text-body-lg text-on-surface",children:"bubu_placeholder"})]})]}),z.jsxs("a",{className:"group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1 md:ml-8",href:"mailto:hello@example.com",children:[z.jsx("div",{className:"flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container",children:z.jsx("span",{className:"material-symbols-outlined text-3xl",style:{fontVariationSettings:"'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24"},children:"mail"})}),z.jsxs("div",{children:[z.jsx("p",{className:"mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary",children:"Email"}),z.jsx("p",{className:"font-body-lg text-body-lg text-on-surface",children:"hello@example.com"})]})]}),z.jsxs("a",{className:"group flex items-center gap-6 rounded-3xl bg-surface-container-lowest p-6 shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-all duration-500 hover:-translate-y-1",href:"https://github.com/bubu",rel:"noreferrer",target:"_blank",children:[z.jsx("div",{className:"flex h-16 w-16 items-center justify-center rounded-full bg-surface text-primary transition-colors duration-500 group-hover:bg-primary-container group-hover:text-on-primary-container",children:z.jsx("span",{className:"material-symbols-outlined text-3xl",style:{fontVariationSettings:"'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24"},children:"code"})}),z.jsxs("div",{children:[z.jsx("p",{className:"mb-1 font-label-md text-label-md uppercase tracking-widest text-secondary",children:"GitHub"}),z.jsx("p",{className:"font-body-lg text-body-lg text-on-surface",children:"github.com/bubu"})]})]})]})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="184",Eb=0,y_=1,Tb=2,ju=1,Ab=2,$o=3,dr=0,qn=1,Sa=2,Ma=0,Is=1,M_=2,b_=3,E_=4,Rb=5,Ir=100,Cb=101,wb=102,Db=103,Nb=104,Ub=200,Lb=201,Ob=202,Pb=203,lh=204,uh=205,Fb=206,Bb=207,Ib=208,zb=209,Hb=210,Gb=211,Vb=212,kb=213,Xb=214,ch=0,fh=1,dh=2,Hs=3,hh=4,ph=5,mh=6,gh=7,Hv=0,Wb=1,jb=2,ji=0,Gv=1,Vv=2,kv=3,Xv=4,Wv=5,jv=6,qv=7,Yv=300,Vr=301,Gs=302,Rd=303,Cd=304,cc=306,_h=1e3,ya=1001,vh=1002,Dn=1003,qb=1004,yu=1005,Fn=1006,wd=1007,Hr=1008,xi=1009,Zv=1010,Kv=1011,nl=1012,up=1013,Zi=1014,Xi=1015,Aa=1016,cp=1017,fp=1018,il=1020,Qv=35902,Jv=35899,$v=1021,ex=1022,Di=1023,Ra=1026,Gr=1027,tx=1028,dp=1029,kr=1030,hp=1031,pp=1033,qu=33776,Yu=33777,Zu=33778,Ku=33779,xh=35840,Sh=35841,yh=35842,Mh=35843,bh=36196,Eh=37492,Th=37496,Ah=37488,Rh=37489,ec=37490,Ch=37491,wh=37808,Dh=37809,Nh=37810,Uh=37811,Lh=37812,Oh=37813,Ph=37814,Fh=37815,Bh=37816,Ih=37817,zh=37818,Hh=37819,Gh=37820,Vh=37821,kh=36492,Xh=36494,Wh=36495,jh=36283,qh=36284,tc=36285,Yh=36286,Yb=3200,T_=0,Zb=1,cr="",vi="srgb",nc="srgb-linear",ic="linear",zt="srgb",Es=7680,A_=519,Kb=512,Qb=513,Jb=514,mp=515,$b=516,eE=517,gp=518,tE=519,R_=35044,C_="300 es",Wi=2e3,ac=2001;function nE(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function iE(){const s=rc("canvas");return s.style.display="block",s}const w_={};function D_(...s){const e="THREE."+s.shift();console.log(e,...s)}function nx(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=nx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...s)}}function Et(...s){s=nx(s);const e="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...s)}}function Zh(...s){const e=s.join(" ");e in w_||(w_[e]=!0,nt(...s))}function aE(s,e,i){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}const rE={[ch]:fh,[dh]:mh,[hh]:gh,[Hs]:ph,[fh]:ch,[mh]:dh,[gh]:hh,[ph]:Hs};class Wr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,f=l.length;u<f;u++)l[u].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=Math.PI/180,Kh=180/Math.PI;function sl(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[i&63|128]+On[i>>8&255]+"-"+On[i>>16&255]+On[i>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function bt(s,e,i){return Math.max(e,Math.min(i,s))}function sE(s,e){return(s%e+e)%e}function Nd(s,e,i){return(1-i)*s+i*e}function Wo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sp=class Sp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,f=this.y-e.y;return this.x=u*r-f*l+e.x,this.y=u*l+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sp.prototype.isVector2=!0;let Ut=Sp;class qs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,f,p){let m=r[l+0],h=r[l+1],v=r[l+2],_=r[l+3],g=u[f+0],M=u[f+1],E=u[f+2],C=u[f+3];if(_!==C||m!==g||h!==M||v!==E){let y=m*g+h*M+v*E+_*C;y<0&&(g=-g,M=-M,E=-E,C=-C,y=-y);let S=1-p;if(y<.9995){const w=Math.acos(y),U=Math.sin(w);S=Math.sin(S*w)/U,p=Math.sin(p*w)/U,m=m*S+g*p,h=h*S+M*p,v=v*S+E*p,_=_*S+C*p}else{m=m*S+g*p,h=h*S+M*p,v=v*S+E*p,_=_*S+C*p;const w=1/Math.sqrt(m*m+h*h+v*v+_*_);m*=w,h*=w,v*=w,_*=w}}e[i]=m,e[i+1]=h,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,l,u,f){const p=r[l],m=r[l+1],h=r[l+2],v=r[l+3],_=u[f],g=u[f+1],M=u[f+2],E=u[f+3];return e[i]=p*E+v*_+m*M-h*g,e[i+1]=m*E+v*g+h*_-p*M,e[i+2]=h*E+v*M+p*g-m*_,e[i+3]=v*E-p*_-m*g-h*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,f=e._order,p=Math.cos,m=Math.sin,h=p(r/2),v=p(l/2),_=p(u/2),g=m(r/2),M=m(l/2),E=m(u/2);switch(f){case"XYZ":this._x=g*v*_+h*M*E,this._y=h*M*_-g*v*E,this._z=h*v*E+g*M*_,this._w=h*v*_-g*M*E;break;case"YXZ":this._x=g*v*_+h*M*E,this._y=h*M*_-g*v*E,this._z=h*v*E-g*M*_,this._w=h*v*_+g*M*E;break;case"ZXY":this._x=g*v*_-h*M*E,this._y=h*M*_+g*v*E,this._z=h*v*E+g*M*_,this._w=h*v*_-g*M*E;break;case"ZYX":this._x=g*v*_-h*M*E,this._y=h*M*_+g*v*E,this._z=h*v*E-g*M*_,this._w=h*v*_+g*M*E;break;case"YZX":this._x=g*v*_+h*M*E,this._y=h*M*_+g*v*E,this._z=h*v*E-g*M*_,this._w=h*v*_-g*M*E;break;case"XZY":this._x=g*v*_-h*M*E,this._y=h*M*_-g*v*E,this._z=h*v*E+g*M*_,this._w=h*v*_+g*M*E;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],f=i[1],p=i[5],m=i[9],h=i[2],v=i[6],_=i[10],g=r+p+_;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-m)*M,this._y=(u-h)*M,this._z=(f-l)*M}else if(r>p&&r>_){const M=2*Math.sqrt(1+r-p-_);this._w=(v-m)/M,this._x=.25*M,this._y=(l+f)/M,this._z=(u+h)/M}else if(p>_){const M=2*Math.sqrt(1+p-r-_);this._w=(u-h)/M,this._x=(l+f)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+_-r-p);this._w=(f-l)/M,this._x=(u+h)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,f=e._w,p=i._x,m=i._y,h=i._z,v=i._w;return this._x=r*v+f*p+l*h-u*m,this._y=l*v+f*m+u*p-r*h,this._z=u*v+f*h+r*m-l*p,this._w=f*v-r*p-l*m-u*h,this._onChangeCallback(),this}slerp(e,i){let r=e._x,l=e._y,u=e._z,f=e._w,p=this.dot(e);p<0&&(r=-r,l=-l,u=-u,f=-f,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),v=Math.sin(h);m=Math.sin(m*h)/v,i=Math.sin(i*h)/v,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+f*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+f*i,this.normalize();return this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yp=class yp{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(N_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(N_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,f=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*f,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*f,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*f,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,f=e.y,p=e.z,m=e.w,h=2*(f*l-p*r),v=2*(p*i-u*l),_=2*(u*r-f*i);return this.x=i+m*h+f*_-p*v,this.y=r+m*v+p*h-u*_,this.z=l+m*_+u*v-f*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this.z=bt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this.z=bt(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,f=i.x,p=i.y,m=i.z;return this.x=l*m-u*p,this.y=u*f-r*m,this.z=r*p-l*f,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ud.copy(this).projectOnVector(e),this.sub(Ud)}reflect(e){return this.sub(Ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(bt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yp.prototype.isVector3=!0;let se=yp;const Ud=new se,N_=new qs,Mp=class Mp{constructor(e,i,r,l,u,f,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,f,p,m,h)}set(e,i,r,l,u,f,p,m,h){const v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=i,v[4]=u,v[5]=m,v[6]=r,v[7]=f,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,f=r[0],p=r[3],m=r[6],h=r[1],v=r[4],_=r[7],g=r[2],M=r[5],E=r[8],C=l[0],y=l[3],S=l[6],w=l[1],U=l[4],L=l[7],V=l[2],P=l[5],B=l[8];return u[0]=f*C+p*w+m*V,u[3]=f*y+p*U+m*P,u[6]=f*S+p*L+m*B,u[1]=h*C+v*w+_*V,u[4]=h*y+v*U+_*P,u[7]=h*S+v*L+_*B,u[2]=g*C+M*w+E*V,u[5]=g*y+M*U+E*P,u[8]=g*S+M*L+E*B,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8];return i*f*v-i*p*h-r*u*v+r*p*m+l*u*h-l*f*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8],_=v*f-p*h,g=p*m-v*u,M=h*u-f*m,E=i*_+r*g+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=_*C,e[1]=(l*h-v*r)*C,e[2]=(p*r-l*f)*C,e[3]=g*C,e[4]=(v*i-l*m)*C,e[5]=(l*u-p*i)*C,e[6]=M*C,e[7]=(r*m-h*i)*C,e[8]=(f*i-r*u)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,f,p){const m=Math.cos(u),h=Math.sin(u);return this.set(r*m,r*h,-r*(m*f+h*p)+f+e,-l*h,l*m,-l*(-h*f+m*p)+p+i,0,0,1),this}scale(e,i){return this.premultiply(Ld.makeScale(e,i)),this}rotate(e){return this.premultiply(Ld.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ld.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mp.prototype.isMatrix3=!0;let st=Mp;const Ld=new st,U_=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L_=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oE(){const s={enabled:!0,workingColorSpace:nc,spaces:{},convert:function(l,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===zt&&(l.r=ba(l.r),l.g=ba(l.g),l.b=ba(l.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===zt&&(l.r=zs(l.r),l.g=zs(l.g),l.b=zs(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cr?ic:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,f){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[f].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Zh("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Zh("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[nc]:{primaries:e,whitePoint:r,transfer:ic,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:r,transfer:zt,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),s}const Mt=oE();function ba(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ts;class lE{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ts===void 0&&(Ts=rc("canvas")),Ts.width=e.width,Ts.height=e.height;const l=Ts.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Ts}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=rc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let f=0;f<u.length;f++)u[f]=ba(u[f]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ba(i[r]/255)*255):i[r]=ba(i[r]);return{data:i,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uE=0;class _p{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=sl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let f=0,p=l.length;f<p;f++)l[f].isDataTexture?u.push(Od(l[f].image)):u.push(Od(l[f]))}else u=Od(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function Od(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lE.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let cE=0;const Pd=new se;class zn extends Wr{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,r=ya,l=ya,u=Fn,f=Hr,p=Di,m=xi,h=zn.DEFAULT_ANISOTROPY,v=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=sl(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=f,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){nt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _h:e.x=e.x-Math.floor(e.x);break;case ya:e.x=e.x<0?0:1;break;case vh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _h:e.y=e.y-Math.floor(e.y);break;case ya:e.y=e.y<0?0:1;break;case vh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Yv;zn.DEFAULT_ANISOTROPY=1;const bp=class bp{constructor(e=0,i=0,r=0,l=1){this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*l+f[12]*u,this.y=f[1]*i+f[5]*r+f[9]*l+f[13]*u,this.z=f[2]*i+f[6]*r+f[10]*l+f[14]*u,this.w=f[3]*i+f[7]*r+f[11]*l+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const m=e.elements,h=m[0],v=m[4],_=m[8],g=m[1],M=m[5],E=m[9],C=m[2],y=m[6],S=m[10];if(Math.abs(v-g)<.01&&Math.abs(_-C)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+C)<.1&&Math.abs(E+y)<.1&&Math.abs(h+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(h+1)/2,L=(M+1)/2,V=(S+1)/2,P=(v+g)/4,B=(_+C)/4,T=(E+y)/4;return U>L&&U>V?U<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(U),l=P/r,u=B/r):L>V?L<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(L),r=P/l,u=T/l):V<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(V),r=B/u,l=T/u),this.set(r,l,u,i),this}let w=Math.sqrt((y-E)*(y-E)+(_-C)*(_-C)+(g-v)*(g-v));return Math.abs(w)<.001&&(w=1),this.x=(y-E)/w,this.y=(_-C)/w,this.z=(g-v)/w,this.w=Math.acos((h+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=bt(this.x,e.x,i.x),this.y=bt(this.y,e.y,i.y),this.z=bt(this.z,e.z,i.z),this.w=bt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=bt(this.x,e,i),this.y=bt(this.y,e,i),this.z=bt(this.z,e,i),this.w=bt(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(bt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bp.prototype.isVector4=!0;let cn=bp;class fE extends Wr{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new cn(0,0,e,i),this.scissorTest=!1,this.viewport=new cn(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:r.depth},u=new zn(l),f=r.count;for(let p=0;p<f;p++)this.textures[p]=u.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new _p(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends fE{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class ix extends zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dE extends zn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sc=class sc{constructor(e,i,r,l,u,f,p,m,h,v,_,g,M,E,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,f,p,m,h,v,_,g,M,E,C,y)}set(e,i,r,l,u,f,p,m,h,v,_,g,M,E,C,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=u,S[5]=f,S[9]=p,S[13]=m,S[2]=h,S[6]=v,S[10]=_,S[14]=g,S[3]=M,S[7]=E,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinant()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const i=this.elements,r=e.elements,l=1/As.setFromMatrixColumn(e,0).length(),u=1/As.setFromMatrixColumn(e,1).length(),f=1/As.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*f,i[9]=r[9]*f,i[10]=r[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,f=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),v=Math.cos(u),_=Math.sin(u);if(e.order==="XYZ"){const g=f*v,M=f*_,E=p*v,C=p*_;i[0]=m*v,i[4]=-m*_,i[8]=h,i[1]=M+E*h,i[5]=g-C*h,i[9]=-p*m,i[2]=C-g*h,i[6]=E+M*h,i[10]=f*m}else if(e.order==="YXZ"){const g=m*v,M=m*_,E=h*v,C=h*_;i[0]=g+C*p,i[4]=E*p-M,i[8]=f*h,i[1]=f*_,i[5]=f*v,i[9]=-p,i[2]=M*p-E,i[6]=C+g*p,i[10]=f*m}else if(e.order==="ZXY"){const g=m*v,M=m*_,E=h*v,C=h*_;i[0]=g-C*p,i[4]=-f*_,i[8]=E+M*p,i[1]=M+E*p,i[5]=f*v,i[9]=C-g*p,i[2]=-f*h,i[6]=p,i[10]=f*m}else if(e.order==="ZYX"){const g=f*v,M=f*_,E=p*v,C=p*_;i[0]=m*v,i[4]=E*h-M,i[8]=g*h+C,i[1]=m*_,i[5]=C*h+g,i[9]=M*h-E,i[2]=-h,i[6]=p*m,i[10]=f*m}else if(e.order==="YZX"){const g=f*m,M=f*h,E=p*m,C=p*h;i[0]=m*v,i[4]=C-g*_,i[8]=E*_+M,i[1]=_,i[5]=f*v,i[9]=-p*v,i[2]=-h*v,i[6]=M*_+E,i[10]=g-C*_}else if(e.order==="XZY"){const g=f*m,M=f*h,E=p*m,C=p*h;i[0]=m*v,i[4]=-_,i[8]=h*v,i[1]=g*_+C,i[5]=f*v,i[9]=M*_-E,i[2]=E*_-M,i[6]=p*v,i[10]=C*_+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hE,e,pE)}lookAt(e,i,r){const l=this.elements;return ai.subVectors(e,i),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ar.crossVectors(r,ai),ar.lengthSq()===0&&(Math.abs(r.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ar.crossVectors(r,ai)),ar.normalize(),Mu.crossVectors(ai,ar),l[0]=ar.x,l[4]=Mu.x,l[8]=ai.x,l[1]=ar.y,l[5]=Mu.y,l[9]=ai.y,l[2]=ar.z,l[6]=Mu.z,l[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,f=r[0],p=r[4],m=r[8],h=r[12],v=r[1],_=r[5],g=r[9],M=r[13],E=r[2],C=r[6],y=r[10],S=r[14],w=r[3],U=r[7],L=r[11],V=r[15],P=l[0],B=l[4],T=l[8],F=l[12],K=l[1],G=l[5],Y=l[9],ue=l[13],me=l[2],W=l[6],N=l[10],I=l[14],oe=l[3],_e=l[7],be=l[11],O=l[15];return u[0]=f*P+p*K+m*me+h*oe,u[4]=f*B+p*G+m*W+h*_e,u[8]=f*T+p*Y+m*N+h*be,u[12]=f*F+p*ue+m*I+h*O,u[1]=v*P+_*K+g*me+M*oe,u[5]=v*B+_*G+g*W+M*_e,u[9]=v*T+_*Y+g*N+M*be,u[13]=v*F+_*ue+g*I+M*O,u[2]=E*P+C*K+y*me+S*oe,u[6]=E*B+C*G+y*W+S*_e,u[10]=E*T+C*Y+y*N+S*be,u[14]=E*F+C*ue+y*I+S*O,u[3]=w*P+U*K+L*me+V*oe,u[7]=w*B+U*G+L*W+V*_e,u[11]=w*T+U*Y+L*N+V*be,u[15]=w*F+U*ue+L*I+V*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],f=e[1],p=e[5],m=e[9],h=e[13],v=e[2],_=e[6],g=e[10],M=e[14],E=e[3],C=e[7],y=e[11],S=e[15],w=m*M-h*g,U=p*M-h*_,L=p*g-m*_,V=f*M-h*v,P=f*g-m*v,B=f*_-p*v;return i*(C*w-y*U+S*L)-r*(E*w-y*V+S*P)+l*(E*U-C*V+S*B)-u*(E*L-C*P+y*B)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],h=e[7],v=e[8],_=e[9],g=e[10],M=e[11],E=e[12],C=e[13],y=e[14],S=e[15],w=i*p-r*f,U=i*m-l*f,L=i*h-u*f,V=r*m-l*p,P=r*h-u*p,B=l*h-u*m,T=v*C-_*E,F=v*y-g*E,K=v*S-M*E,G=_*y-g*C,Y=_*S-M*C,ue=g*S-M*y,me=w*ue-U*Y+L*G+V*K-P*F+B*T;if(me===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/me;return e[0]=(p*ue-m*Y+h*G)*W,e[1]=(l*Y-r*ue-u*G)*W,e[2]=(C*B-y*P+S*V)*W,e[3]=(g*P-_*B-M*V)*W,e[4]=(m*K-f*ue-h*F)*W,e[5]=(i*ue-l*K+u*F)*W,e[6]=(y*L-E*B-S*U)*W,e[7]=(v*B-g*L+M*U)*W,e[8]=(f*Y-p*K+h*T)*W,e[9]=(r*K-i*Y-u*T)*W,e[10]=(E*P-C*L+S*w)*W,e[11]=(_*L-v*P-M*w)*W,e[12]=(p*F-f*G-m*T)*W,e[13]=(i*G-r*F+l*T)*W,e[14]=(C*U-E*V-y*w)*W,e[15]=(v*V-_*U+g*w)*W,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,f=e.x,p=e.y,m=e.z,h=u*f,v=u*p;return this.set(h*f+r,h*p-l*m,h*m+l*p,0,h*p+l*m,v*p+r,v*m-l*f,0,h*m-l*p,v*m+l*f,u*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,f){return this.set(1,r,u,0,e,1,f,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,f=i._y,p=i._z,m=i._w,h=u+u,v=f+f,_=p+p,g=u*h,M=u*v,E=u*_,C=f*v,y=f*_,S=p*_,w=m*h,U=m*v,L=m*_,V=r.x,P=r.y,B=r.z;return l[0]=(1-(C+S))*V,l[1]=(M+L)*V,l[2]=(E-U)*V,l[3]=0,l[4]=(M-L)*P,l[5]=(1-(g+S))*P,l[6]=(y+w)*P,l[7]=0,l[8]=(E+U)*B,l[9]=(y-w)*B,l[10]=(1-(g+C))*B,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinant();if(u===0)return r.set(1,1,1),i.identity(),this;let f=As.set(l[0],l[1],l[2]).length();const p=As.set(l[4],l[5],l[6]).length(),m=As.set(l[8],l[9],l[10]).length();u<0&&(f=-f),Ti.copy(this);const h=1/f,v=1/p,_=1/m;return Ti.elements[0]*=h,Ti.elements[1]*=h,Ti.elements[2]*=h,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=_,Ti.elements[9]*=_,Ti.elements[10]*=_,i.setFromRotationMatrix(Ti),r.x=f,r.y=p,r.z=m,this}makePerspective(e,i,r,l,u,f,p=Wi,m=!1){const h=this.elements,v=2*u/(i-e),_=2*u/(r-l),g=(i+e)/(i-e),M=(r+l)/(r-l);let E,C;if(m)E=u/(f-u),C=f*u/(f-u);else if(p===Wi)E=-(f+u)/(f-u),C=-2*f*u/(f-u);else if(p===ac)E=-f/(f-u),C=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,r,l,u,f,p=Wi,m=!1){const h=this.elements,v=2/(i-e),_=2/(r-l),g=-(i+e)/(i-e),M=-(r+l)/(r-l);let E,C;if(m)E=1/(f-u),C=f/(f-u);else if(p===Wi)E=-2/(f-u),C=-(f+u)/(f-u);else if(p===ac)E=-1/(f-u),C=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=E,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};sc.prototype.isMatrix4=!0;let xn=sc;const As=new se,Ti=new xn,hE=new se(0,0,0),pE=new se(1,1,1),ar=new se,Mu=new se,ai=new se,O_=new xn,P_=new qs;class Xr{constructor(e=0,i=0,r=0,l=Xr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],f=l[4],p=l[8],m=l[1],h=l[5],v=l[9],_=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(bt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-f,h)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-bt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-f,h));break;case"YZX":this._z=Math.asin(bt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,u)):(this._x=Math.atan2(-v,M),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return O_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return P_.setFromEuler(this),this.setFromQuaternion(P_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xr.DEFAULT_ORDER="XYZ";class ax{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mE=0;const F_=new se,Rs=new qs,ma=new xn,bu=new se,jo=new se,gE=new se,_E=new qs,B_=new se(1,0,0),I_=new se(0,1,0),z_=new se(0,0,1),H_={type:"added"},vE={type:"removed"},Cs={type:"childadded",child:null},Fd={type:"childremoved",child:null};class si extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=sl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const e=new se,i=new Xr,r=new qs,l=new se(1,1,1);function u(){r.setFromEuler(i,!1)}function f(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new xn},normalMatrix:{value:new st}}),this.matrix=new xn,this.matrixWorld=new xn,this.matrixAutoUpdate=si.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ax,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Rs.setFromAxisAngle(e,i),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,i){return Rs.setFromAxisAngle(e,i),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(I_,e)}rotateZ(e){return this.rotateOnAxis(z_,e)}translateOnAxis(e,i){return F_.copy(e).applyQuaternion(this.quaternion),this.position.add(F_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(I_,e)}translateZ(e){return this.translateOnAxis(z_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?bu.copy(e):bu.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(jo,bu,this.up):ma.lookAt(bu,jo,this.up),this.quaternion.setFromRotationMatrix(ma),l&&(ma.extractRotation(l.matrixWorld),Rs.setFromRotationMatrix(ma),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H_),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(vE),Fd.child=e,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H_),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const f=this.children[r].getObjectByProperty(e,i);if(f!==void 0)return f}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,gE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,_E,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,r=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*r-u[8]*l,u[13]+=r-u[1]*i-u[5]*r-u[9]*l,u[14]+=l-u[2]*i-u[6]*r-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,v=m.length;h<v;h++){const _=m[h];u(e.shapes,_)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(u(e.materials,this.material[m]));l.material=p}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(u(e.animations,m))}}if(i){const p=f(e.geometries),m=f(e.materials),h=f(e.textures),v=f(e.images),_=f(e.shapes),g=f(e.skeletons),M=f(e.animations),E=f(e.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function f(p){const m=[];for(const h in p){const v=p[h];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}si.DEFAULT_UP=new se(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Eu extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xE={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Eu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Eu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Eu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,f=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){f=!0;for(const C of e.hand.values()){const y=i.getJointPose(C,r),S=this._getHandJoint(h,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=v.position.distanceTo(_.position),M=.02,E=.005;h.inputState.pinching&&g>M+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=M-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(xE)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),h!==null&&(h.visible=f!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Eu;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Tu={h:0,s:0,l:0};function Id(s,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(e-s)*6*i:i<1/2?e:i<2/3?s+(e-s)*6*(2/3-i):s}class Nt{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Mt.workingColorSpace){return this.r=e,this.g=i,this.b=r,Mt.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Mt.workingColorSpace){if(e=sE(e,1),i=bt(i,0,1),r=bt(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,f=2*r-u;this.r=Id(f,u,e+1/3),this.g=Id(f,u,e),this.b=Id(f,u,e-1/3)}return Mt.colorSpaceToWorking(this,l),this}setStyle(e,i=vi){function r(u){u!==void 0&&parseFloat(u)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=l[1],p=l[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:nt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(u,16),i);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=vi){const r=rx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Mt.workingToColorSpace(Pn.copy(this),e),Math.round(bt(Pn.r*255,0,255))*65536+Math.round(bt(Pn.g*255,0,255))*256+Math.round(bt(Pn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Mt.workingColorSpace){Mt.workingToColorSpace(Pn.copy(this),i);const r=Pn.r,l=Pn.g,u=Pn.b,f=Math.max(r,l,u),p=Math.min(r,l,u);let m,h;const v=(p+f)/2;if(p===f)m=0,h=0;else{const _=f-p;switch(h=v<=.5?_/(f+p):_/(2-f-p),f){case r:m=(l-u)/_+(l<u?6:0);break;case l:m=(u-r)/_+2;break;case u:m=(r-l)/_+4;break}m/=6}return e.h=m,e.s=h,e.l=v,e}getRGB(e,i=Mt.workingColorSpace){return Mt.workingToColorSpace(Pn.copy(this),i),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=vi){Mt.workingToColorSpace(Pn.copy(this),e);const i=Pn.r,r=Pn.g,l=Pn.b;return e!==vi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+i,rr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(rr),e.getHSL(Tu);const r=Nd(rr.h,Tu.h,i),l=Nd(rr.s,Tu.s,i),u=Nd(rr.l,Tu.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Nt;Nt.NAMES=rx;class SE extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xr,this.environmentIntensity=1,this.environmentRotation=new Xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ai=new se,ga=new se,zd=new se,_a=new se,ws=new se,Ds=new se,G_=new se,Hd=new se,Gd=new se,Vd=new se,kd=new cn,Xd=new cn,Wd=new cn;class wi{constructor(e=new se,i=new se,r=new se){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Ai.subVectors(e,i),l.cross(Ai);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){Ai.subVectors(l,i),ga.subVectors(r,i),zd.subVectors(e,i);const f=Ai.dot(Ai),p=Ai.dot(ga),m=Ai.dot(zd),h=ga.dot(ga),v=ga.dot(zd),_=f*h-p*p;if(_===0)return u.set(0,0,0),null;const g=1/_,M=(h*m-p*v)*g,E=(f*v-p*m)*g;return u.set(1-M-E,E,M)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,_a)===null?!1:_a.x>=0&&_a.y>=0&&_a.x+_a.y<=1}static getInterpolation(e,i,r,l,u,f,p,m){return this.getBarycoord(e,i,r,l,_a)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,_a.x),m.addScaledVector(f,_a.y),m.addScaledVector(p,_a.z),m)}static getInterpolatedAttribute(e,i,r,l,u,f){return kd.setScalar(0),Xd.setScalar(0),Wd.setScalar(0),kd.fromBufferAttribute(e,i),Xd.fromBufferAttribute(e,r),Wd.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(kd,u.x),f.addScaledVector(Xd,u.y),f.addScaledVector(Wd,u.z),f}static isFrontFacing(e,i,r,l){return Ai.subVectors(r,i),ga.subVectors(e,i),Ai.cross(ga).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ga.subVectors(this.a,this.b),Ai.cross(ga).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return wi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,u){return wi.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let f,p;ws.subVectors(l,r),Ds.subVectors(u,r),Hd.subVectors(e,r);const m=ws.dot(Hd),h=Ds.dot(Hd);if(m<=0&&h<=0)return i.copy(r);Gd.subVectors(e,l);const v=ws.dot(Gd),_=Ds.dot(Gd);if(v>=0&&_<=v)return i.copy(l);const g=m*_-v*h;if(g<=0&&m>=0&&v<=0)return f=m/(m-v),i.copy(r).addScaledVector(ws,f);Vd.subVectors(e,u);const M=ws.dot(Vd),E=Ds.dot(Vd);if(E>=0&&M<=E)return i.copy(u);const C=M*h-m*E;if(C<=0&&h>=0&&E<=0)return p=h/(h-E),i.copy(r).addScaledVector(Ds,p);const y=v*E-M*_;if(y<=0&&_-v>=0&&M-E>=0)return G_.subVectors(u,l),p=(_-v)/(_-v+(M-E)),i.copy(l).addScaledVector(G_,p);const S=1/(y+C+g);return f=C*S,p=g*S,i.copy(r).addScaledVector(ws,f).addScaledVector(Ds,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ol{constructor(e=new se(1/0,1/0,1/0),i=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ri.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ri.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ri.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let f=0,p=u.count;f<p;f++)e.isMesh===!0?e.getVertexPosition(f,Ri):Ri.fromBufferAttribute(u,f),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Au.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Au.copy(r.boundingBox)),Au.applyMatrix4(e.matrixWorld),this.union(Au)}const l=e.children;for(let u=0,f=l.length;u<f;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Ru.subVectors(this.max,qo),Ns.subVectors(e.a,qo),Us.subVectors(e.b,qo),Ls.subVectors(e.c,qo),sr.subVectors(Us,Ns),or.subVectors(Ls,Us),Ur.subVectors(Ns,Ls);let i=[0,-sr.z,sr.y,0,-or.z,or.y,0,-Ur.z,Ur.y,sr.z,0,-sr.x,or.z,0,-or.x,Ur.z,0,-Ur.x,-sr.y,sr.x,0,-or.y,or.x,0,-Ur.y,Ur.x,0];return!jd(i,Ns,Us,Ls,Ru)||(i=[1,0,0,0,1,0,0,0,1],!jd(i,Ns,Us,Ls,Ru))?!1:(Cu.crossVectors(sr,or),i=[Cu.x,Cu.y,Cu.z],jd(i,Ns,Us,Ls,Ru))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const va=[new se,new se,new se,new se,new se,new se,new se,new se],Ri=new se,Au=new ol,Ns=new se,Us=new se,Ls=new se,sr=new se,or=new se,Ur=new se,qo=new se,Ru=new se,Cu=new se,Lr=new se;function jd(s,e,i,r,l){for(let u=0,f=s.length-3;u<=f;u+=3){Lr.fromArray(s,u);const p=l.x*Math.abs(Lr.x)+l.y*Math.abs(Lr.y)+l.z*Math.abs(Lr.z),m=e.dot(Lr),h=i.dot(Lr),v=r.dot(Lr);if(Math.max(-Math.max(m,h,v),Math.min(m,h,v))>p)return!1}return!0}const gn=new se,wu=new Ut;let yE=0;class Yi extends Wr{constructor(e,i,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=R_,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)wu.fromBufferAttribute(this,i),wu.applyMatrix3(e),this.setXY(i,wu.x,wu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Wo(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Wo(i,this.array)),i}setX(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Wo(i,this.array)),i}setY(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Wo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Wo(i,this.array)),i}setW(e,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array),l=jn(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=jn(i,this.array),r=jn(r,this.array),l=jn(l,this.array),u=jn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R_&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class sx extends Yi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class ox extends Yi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ea extends Yi{constructor(e,i,r){super(new Float32Array(e),i,r)}}const ME=new ol,Yo=new se,qd=new se;class vp{constructor(e=new se,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ME.setFromPoints(e).getCenter(r);let l=0;for(let u=0,f=e.length;u<f;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);const i=Yo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Yo,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(qd)),this.expandByPoint(Yo.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bE=0;const _i=new xn,Yd=new si,Os=new se,ri=new ol,Zo=new ol,bn=new se;class Ca extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=sl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nE(e)?ox:sx)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new st().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,i,r){return _i.makeTranslation(e,i,r),this.applyMatrix4(_i),this}scale(e,i,r){return _i.makeScale(e,i,r),this.applyMatrix4(_i),this}lookAt(e){return Yd.lookAt(e),Yd.updateMatrix(),this.applyMatrix4(Yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];r.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ea(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ol);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];ri.setFromBufferAttribute(u),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),i)for(let u=0,f=i.length;u<f;u++){const p=i[u];Zo.setFromBufferAttribute(p),this.morphTargetsRelative?(bn.addVectors(ri.min,Zo.min),ri.expandByPoint(bn),bn.addVectors(ri.max,Zo.max),ri.expandByPoint(bn)):(ri.expandByPoint(Zo.min),ri.expandByPoint(Zo.max))}ri.getCenter(r);let l=0;for(let u=0,f=e.count;u<f;u++)bn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(bn));if(i)for(let u=0,f=i.length;u<f;u++){const p=i[u],m=this.morphTargetsRelative;for(let h=0,v=p.count;h<v;h++)bn.fromBufferAttribute(p,h),m&&(Os.fromBufferAttribute(e,h),bn.add(Os)),l=Math.max(l,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yi(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),p=[],m=[];for(let T=0;T<r.count;T++)p[T]=new se,m[T]=new se;const h=new se,v=new se,_=new se,g=new Ut,M=new Ut,E=new Ut,C=new se,y=new se;function S(T,F,K){h.fromBufferAttribute(r,T),v.fromBufferAttribute(r,F),_.fromBufferAttribute(r,K),g.fromBufferAttribute(u,T),M.fromBufferAttribute(u,F),E.fromBufferAttribute(u,K),v.sub(h),_.sub(h),M.sub(g),E.sub(g);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(C.copy(v).multiplyScalar(E.y).addScaledVector(_,-M.y).multiplyScalar(G),y.copy(_).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(G),p[T].add(C),p[F].add(C),p[K].add(C),m[T].add(y),m[F].add(y),m[K].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,F=w.length;T<F;++T){const K=w[T],G=K.start,Y=K.count;for(let ue=G,me=G+Y;ue<me;ue+=3)S(e.getX(ue+0),e.getX(ue+1),e.getX(ue+2))}const U=new se,L=new se,V=new se,P=new se;function B(T){V.fromBufferAttribute(l,T),P.copy(V);const F=p[T];U.copy(F),U.sub(V.multiplyScalar(V.dot(F))).normalize(),L.crossVectors(P,F);const G=L.dot(m[T])<0?-1:1;f.setXYZW(T,U.x,U.y,U.z,G)}for(let T=0,F=w.length;T<F;++T){const K=w[T],G=K.start,Y=K.count;for(let ue=G,me=G+Y;ue<me;ue+=3)B(e.getX(ue+0)),B(e.getX(ue+1)),B(e.getX(ue+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Yi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const l=new se,u=new se,f=new se,p=new se,m=new se,h=new se,v=new se,_=new se;if(e)for(let g=0,M=e.count;g<M;g+=3){const E=e.getX(g+0),C=e.getX(g+1),y=e.getX(g+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,y),v.subVectors(f,u),_.subVectors(l,u),v.cross(_),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,C),h.fromBufferAttribute(r,y),p.add(v),m.add(v),h.add(v),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),u.fromBufferAttribute(i,g+1),f.fromBufferAttribute(i,g+2),v.subVectors(f,u),_.subVectors(l,u),v.cross(_),r.setXYZ(g+0,v.x,v.y,v.z),r.setXYZ(g+1,v.x,v.y,v.z),r.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)bn.fromBufferAttribute(e,i),bn.normalize(),e.setXYZ(i,bn.x,bn.y,bn.z)}toNonIndexed(){function e(p,m){const h=p.array,v=p.itemSize,_=p.normalized,g=new h.constructor(m.length*v);let M=0,E=0;for(let C=0,y=m.length;C<y;C++){p.isInterleavedBufferAttribute?M=m[C]*p.data.stride+p.offset:M=m[C]*v;for(let S=0;S<v;S++)g[E++]=h[M++]}return new Yi(g,v,_)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ca,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,r);i.setAttribute(p,h)}const u=this.morphAttributes;for(const p in u){const m=[],h=u[p];for(let v=0,_=h.length;v<_;v++){const g=h[v],M=e(g,r);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let p=0,m=f.length;p<m;p++){const h=f[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],v=[];for(let _=0,g=h.length;_<g;_++){const M=h[_];v.push(M.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const h in l){const v=l[h];this.setAttribute(h,v.clone(i))}const u=e.morphAttributes;for(const h in u){const v=[],_=u[h];for(let g=0,M=_.length;g<M;g++)v.push(_[g].clone(i));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let h=0,v=f.length;h<v;h++){const _=f[h];this.addGroup(_.start,_.count,_.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let EE=0;class fc extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=sl(),this.name="",this.type="Material",this.blending=Is,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=uh,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){nt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){nt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(r.blending=this.blending),this.side!==dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==lh&&(r.blendSrc=this.blendSrc),this.blendDst!==uh&&(r.blendDst=this.blendDst),this.blendEquation!==Ir&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const f=[];for(const p in u){const m=u[p];delete m.metadata,f.push(m)}return f}if(i){const u=l(e.textures),f=l(e.images);u.length>0&&(r.textures=u),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xa=new se,Zd=new se,Du=new se,lr=new se,Kd=new se,Nu=new se,Qd=new se;class TE{constructor(e=new se,i=new se(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){Zd.copy(e).add(i).multiplyScalar(.5),Du.copy(i).sub(e).normalize(),lr.copy(this.origin).sub(Zd);const u=e.distanceTo(i)*.5,f=-this.direction.dot(Du),p=lr.dot(this.direction),m=-lr.dot(Du),h=lr.lengthSq(),v=Math.abs(1-f*f);let _,g,M,E;if(v>0)if(_=f*m-p,g=f*p-m,E=u*v,_>=0)if(g>=-E)if(g<=E){const C=1/v;_*=C,g*=C,M=_*(_+f*g+2*p)+g*(f*_+g+2*m)+h}else g=u,_=Math.max(0,-(f*g+p)),M=-_*_+g*(g+2*m)+h;else g=-u,_=Math.max(0,-(f*g+p)),M=-_*_+g*(g+2*m)+h;else g<=-E?(_=Math.max(0,-(-f*u+p)),g=_>0?-u:Math.min(Math.max(-u,-m),u),M=-_*_+g*(g+2*m)+h):g<=E?(_=0,g=Math.min(Math.max(-u,-m),u),M=g*(g+2*m)+h):(_=Math.max(0,-(f*u+p)),g=_>0?u:Math.min(Math.max(-u,-m),u),M=-_*_+g*(g+2*m)+h);else g=f>0?-u:u,_=Math.max(0,-(f*g+p)),M=-_*_+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(Zd).addScaledVector(Du,g),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const r=xa.dot(this.direction),l=xa.dot(xa)-r*r,u=e.radius*e.radius;if(l>u)return null;const f=Math.sqrt(u-l),p=r-f,m=r+f;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,f,p,m;const h=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,l=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,l=(e.min.x-g.x)*h),v>=0?(u=(e.min.y-g.y)*v,f=(e.max.y-g.y)*v):(u=(e.max.y-g.y)*v,f=(e.min.y-g.y)*v),r>f||u>l||((u>r||isNaN(r))&&(r=u),(f<l||isNaN(l))&&(l=f),_>=0?(p=(e.min.z-g.z)*_,m=(e.max.z-g.z)*_):(p=(e.max.z-g.z)*_,m=(e.min.z-g.z)*_),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,r,l,u){Kd.subVectors(i,e),Nu.subVectors(r,e),Qd.crossVectors(Kd,Nu);let f=this.direction.dot(Qd),p;if(f>0){if(l)return null;p=1}else if(f<0)p=-1,f=-f;else return null;lr.subVectors(this.origin,e);const m=p*this.direction.dot(Nu.crossVectors(lr,Nu));if(m<0)return null;const h=p*this.direction.dot(Kd.cross(lr));if(h<0||m+h>f)return null;const v=-p*lr.dot(Qd);return v<0?null:this.at(v/f,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lx extends fc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xr,this.combine=Hv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const V_=new xn,Or=new TE,Uu=new vp,k_=new se,Lu=new se,Ou=new se,Pu=new se,Jd=new se,Fu=new se,X_=new se,Bu=new se;class Ki extends si{constructor(e=new Ca,i=new lx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=l.length;u<f;u++){const p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,f=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(u&&p){Fu.set(0,0,0);for(let m=0,h=u.length;m<h;m++){const v=p[m],_=u[m];v!==0&&(Jd.fromBufferAttribute(_,e),f?Fu.addScaledVector(Jd,v):Fu.addScaledVector(Jd.sub(i),v))}i.add(Fu)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Uu.copy(r.boundingSphere),Uu.applyMatrix4(u),Or.copy(e.ray).recast(e.near),!(Uu.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Uu,k_)===null||Or.origin.distanceToSquared(k_)>(e.far-e.near)**2))&&(V_.copy(u).invert(),Or.copy(e.ray).applyMatrix4(V_),!(r.boundingBox!==null&&Or.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Or)))}_computeIntersections(e,i,r){let l;const u=this.geometry,f=this.material,p=u.index,m=u.attributes.position,h=u.attributes.uv,v=u.attributes.uv1,_=u.attributes.normal,g=u.groups,M=u.drawRange;if(p!==null)if(Array.isArray(f))for(let E=0,C=g.length;E<C;E++){const y=g[E],S=f[y.materialIndex],w=Math.max(y.start,M.start),U=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,V=U;L<V;L+=3){const P=p.getX(L),B=p.getX(L+1),T=p.getX(L+2);l=Iu(this,S,e,r,h,v,_,P,B,T),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let y=E,S=C;y<S;y+=3){const w=p.getX(y),U=p.getX(y+1),L=p.getX(y+2);l=Iu(this,f,e,r,h,v,_,w,U,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let E=0,C=g.length;E<C;E++){const y=g[E],S=f[y.materialIndex],w=Math.max(y.start,M.start),U=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,V=U;L<V;L+=3){const P=L,B=L+1,T=L+2;l=Iu(this,S,e,r,h,v,_,P,B,T),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),C=Math.min(m.count,M.start+M.count);for(let y=E,S=C;y<S;y+=3){const w=y,U=y+1,L=y+2;l=Iu(this,f,e,r,h,v,_,w,U,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function AE(s,e,i,r,l,u,f,p){let m;if(e.side===qn?m=r.intersectTriangle(f,u,l,!0,p):m=r.intersectTriangle(l,u,f,e.side===dr,p),m===null)return null;Bu.copy(p),Bu.applyMatrix4(s.matrixWorld);const h=i.ray.origin.distanceTo(Bu);return h<i.near||h>i.far?null:{distance:h,point:Bu.clone(),object:s}}function Iu(s,e,i,r,l,u,f,p,m,h){s.getVertexPosition(p,Lu),s.getVertexPosition(m,Ou),s.getVertexPosition(h,Pu);const v=AE(s,e,i,r,Lu,Ou,Pu,X_);if(v){const _=new se;wi.getBarycoord(X_,Lu,Ou,Pu,_),l&&(v.uv=wi.getInterpolatedAttribute(l,p,m,h,_,new Ut)),u&&(v.uv1=wi.getInterpolatedAttribute(u,p,m,h,_,new Ut)),f&&(v.normal=wi.getInterpolatedAttribute(f,p,m,h,_,new se),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new se,materialIndex:0};wi.getNormal(Lu,Ou,Pu,g.normal),v.face=g,v.barycoord=_}return v}class RE extends zn{constructor(e=null,i=1,r=1,l,u,f,p,m,h=Dn,v=Dn,_,g){super(null,f,p,m,h,v,l,u,_,g),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $d=new se,CE=new se,wE=new st;class Br{constructor(e=new se(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=$d.subVectors(r,i).cross(CE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,r=!0){const l=e.delta($d),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return r===!0&&(f<0||f>1)?null:i.copy(e.start).addScaledVector(l,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||wE.getNormalMatrix(e),l=this.coplanarPoint($d).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pr=new vp,DE=new Ut(.5,.5),zu=new se;class ux{constructor(e=new Br,i=new Br,r=new Br,l=new Br,u=new Br,f=new Br){this.planes=[e,i,r,l,u,f]}set(e,i,r,l,u,f){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(u),p[5].copy(f),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Wi,r=!1){const l=this.planes,u=e.elements,f=u[0],p=u[1],m=u[2],h=u[3],v=u[4],_=u[5],g=u[6],M=u[7],E=u[8],C=u[9],y=u[10],S=u[11],w=u[12],U=u[13],L=u[14],V=u[15];if(l[0].setComponents(h-f,M-v,S-E,V-w).normalize(),l[1].setComponents(h+f,M+v,S+E,V+w).normalize(),l[2].setComponents(h+p,M+_,S+C,V+U).normalize(),l[3].setComponents(h-p,M-_,S-C,V-U).normalize(),r)l[4].setComponents(m,g,y,L).normalize(),l[5].setComponents(h-m,M-g,S-y,V-L).normalize();else if(l[4].setComponents(h-m,M-g,S-y,V-L).normalize(),i===Wi)l[5].setComponents(h+m,M+g,S+y,V+L).normalize();else if(i===ac)l[5].setComponents(m,g,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){Pr.center.set(0,0,0);const i=DE.distanceTo(e.center);return Pr.radius=.7071067811865476+i,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(zu.x=l.normal.x>0?e.max.x:e.min.x,zu.y=l.normal.y>0?e.max.y:e.min.y,zu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(zu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cx extends zn{constructor(e=[],i=Vr,r,l,u,f,p,m,h,v){super(e,i,r,l,u,f,p,m,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vs extends zn{constructor(e,i,r=Zi,l,u,f,p=Dn,m=Dn,h,v=Ra,_=1){if(v!==Ra&&v!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:i,depth:_};super(g,l,u,f,p,m,v,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class NE extends Vs{constructor(e,i=Zi,r=Vr,l,u,f=Dn,p=Dn,m,h=Ra){const v={width:e,height:e,depth:1},_=[v,v,v,v,v,v];super(e,e,i,r,l,u,f,p,m,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class fx extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ll extends Ca{constructor(e=1,i=1,r=1,l=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:f};const p=this;l=Math.floor(l),u=Math.floor(u),f=Math.floor(f);const m=[],h=[],v=[],_=[];let g=0,M=0;E("z","y","x",-1,-1,r,i,e,f,u,0),E("z","y","x",1,-1,r,i,-e,f,u,1),E("x","z","y",1,1,e,r,i,l,f,2),E("x","z","y",1,-1,e,r,-i,l,f,3),E("x","y","z",1,-1,e,i,r,l,u,4),E("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(m),this.setAttribute("position",new Ea(h,3)),this.setAttribute("normal",new Ea(v,3)),this.setAttribute("uv",new Ea(_,2));function E(C,y,S,w,U,L,V,P,B,T,F){const K=L/B,G=V/T,Y=L/2,ue=V/2,me=P/2,W=B+1,N=T+1;let I=0,oe=0;const _e=new se;for(let be=0;be<N;be++){const O=be*G-ue;for(let Q=0;Q<W;Q++){const Me=Q*K-Y;_e[C]=Me*w,_e[y]=O*U,_e[S]=me,h.push(_e.x,_e.y,_e.z),_e[C]=0,_e[y]=0,_e[S]=P>0?1:-1,v.push(_e.x,_e.y,_e.z),_.push(Q/B),_.push(1-be/T),I+=1}}for(let be=0;be<T;be++)for(let O=0;O<B;O++){const Q=g+O+W*be,Me=g+O+W*(be+1),Ae=g+(O+1)+W*(be+1),we=g+(O+1)+W*be;m.push(Q,Me,we),m.push(Me,Ae,we),oe+=6}p.addGroup(M,oe,F),M+=oe,g+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ul extends Ca{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,f=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,v=m+1,_=e/p,g=i/m,M=[],E=[],C=[],y=[];for(let S=0;S<v;S++){const w=S*g-f;for(let U=0;U<h;U++){const L=U*_-u;E.push(L,-w,0),C.push(0,0,1),y.push(U/p),y.push(1-S/m)}}for(let S=0;S<m;S++)for(let w=0;w<p;w++){const U=w+h*S,L=w+h*(S+1),V=w+1+h*(S+1),P=w+1+h*S;M.push(U,L,P),M.push(L,V,P)}this.setIndex(M),this.setAttribute("position",new Ea(E,3)),this.setAttribute("normal",new Ea(C,3)),this.setAttribute("uv",new Ea(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.width,e.height,e.widthSegments,e.heightSegments)}}function ks(s){const e={};for(const i in s){e[i]={};for(const r in s[i]){const l=s[i][r];if(W_(l))l.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone();else if(Array.isArray(l))if(W_(l[0])){const u=[];for(let f=0,p=l.length;f<p;f++)u[f]=l[f].clone();e[i][r]=u}else e[i][r]=l.slice();else e[i][r]=l}}return e}function In(s){const e={};for(let i=0;i<s.length;i++){const r=ks(s[i]);for(const l in r)e[l]=r[l]}return e}function W_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function UE(s){const e=[];for(let i=0;i<s.length;i++)e.push(s[i].clone());return e}function dx(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const LE={clone:ks,merge:In};var OE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends fc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OE,this.fragmentShader=PE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=UE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class FE extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class BE extends fc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IE extends fc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hu=new se,Gu=new qs,Gi=new se;class hx extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xn,this.projectionMatrix=new xn,this.projectionMatrixInverse=new xn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hu,Gu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Gu,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorld.decompose(Hu,Gu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hu,Gu,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ur=new se,j_=new Ut,q_=new Ut;class Ci extends hx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Kh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kh*2*Math.atan(Math.tan(Dd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,i){return this.getViewBounds(e,j_,q_),i.subVectors(q_,j_)}setViewOffset(e,i,r,l,u,f){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Dd*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const m=f.fullWidth,h=f.fullHeight;u+=f.offsetX*l/m,i-=f.offsetY*r/h,l*=f.width/m,r*=f.height/h}const p=this.filmOffset;p!==0&&(u+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class xp extends hx{constructor(e=-1,i=1,r=1,l=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,f=r+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=h*this.view.offsetX,f=u+h*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(u,f,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Ps=-90,Fs=1;class zE extends si{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ci(Ps,Fs,e,i);l.layers=this.layers,this.add(l);const u=new Ci(Ps,Fs,e,i);u.layers=this.layers,this.add(u);const f=new Ci(Ps,Fs,e,i);f.layers=this.layers,this.add(f);const p=new Ci(Ps,Fs,e,i);p.layers=this.layers,this.add(p);const m=new Ci(Ps,Fs,e,i);m.layers=this.layers,this.add(m);const h=new Ci(Ps,Fs,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,f,p,m]=i;for(const h of i)this.remove(h);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===ac)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,p,m,h,v]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(r,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,f),e.setRenderTarget(r,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(r,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(r,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(_,g,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class HE extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ep=class Ep{constructor(e,i,r,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,l){const u=this.elements;return u[0]=e,u[2]=i,u[1]=r,u[3]=l,this}};Ep.prototype.isMatrix2=!0;let Y_=Ep;function Z_(s,e,i,r){const l=GE(r);switch(i){case $v:return s*e;case tx:return s*e/l.components*l.byteLength;case dp:return s*e/l.components*l.byteLength;case kr:return s*e*2/l.components*l.byteLength;case hp:return s*e*2/l.components*l.byteLength;case ex:return s*e*3/l.components*l.byteLength;case Di:return s*e*4/l.components*l.byteLength;case pp:return s*e*4/l.components*l.byteLength;case qu:case Yu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zu:case Ku:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Mh:return Math.max(s,16)*Math.max(e,8)/4;case xh:case yh:return Math.max(s,8)*Math.max(e,8)/2;case bh:case Eh:case Ah:case Rh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Th:case ec:case Ch:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case kh:case Xh:case Wh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jh:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case tc:case Yh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function GE(s){switch(s){case xi:case Zv:return{byteLength:1,components:1};case nl:case Kv:case Aa:return{byteLength:2,components:1};case cp:case fp:return{byteLength:2,components:4};case Zi:case up:case Xi:return{byteLength:4,components:1};case Qv:case Jv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function px(){let s=null,e=!1,i=null,r=null;function l(u,f){i(u,f),r=s.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){s=u}}}function VE(s){const e=new WeakMap;function i(p,m){const h=p.array,v=p.usage,_=h.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,h,v),p.onUploadCallback();let M;if(h instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=s.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=s.SHORT;else if(h instanceof Uint32Array)M=s.UNSIGNED_INT;else if(h instanceof Int32Array)M=s.INT;else if(h instanceof Int8Array)M=s.BYTE;else if(h instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:_}}function r(p,m,h){const v=m.array,_=m.updateRanges;if(s.bindBuffer(h,p),_.length===0)s.bufferSubData(h,0,v);else{_.sort((M,E)=>M.start-E.start);let g=0;for(let M=1;M<_.length;M++){const E=_[g],C=_[M];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++g,_[g]=C)}_.length=g+1;for(let M=0,E=_.length;M<E;M++){const C=_[M];s.bufferSubData(h,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function u(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(s.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=e.get(p);(!v||v.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:u,update:f}}var kE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,WE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,KE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,JE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,iT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_T=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ST=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,MT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ET=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,NT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,PT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,FT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,GT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,VT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,XT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WT=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$T=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,K1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,J1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,aA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_A=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:kE,alphahash_pars_fragment:XE,alphamap_fragment:WE,alphamap_pars_fragment:jE,alphatest_fragment:qE,alphatest_pars_fragment:YE,aomap_fragment:ZE,aomap_pars_fragment:KE,batching_pars_vertex:QE,batching_vertex:JE,begin_vertex:$E,beginnormal_vertex:eT,bsdfs:tT,iridescence_fragment:nT,bumpmap_pars_fragment:iT,clipping_planes_fragment:aT,clipping_planes_pars_fragment:rT,clipping_planes_pars_vertex:sT,clipping_planes_vertex:oT,color_fragment:lT,color_pars_fragment:uT,color_pars_vertex:cT,color_vertex:fT,common:dT,cube_uv_reflection_fragment:hT,defaultnormal_vertex:pT,displacementmap_pars_vertex:mT,displacementmap_vertex:gT,emissivemap_fragment:_T,emissivemap_pars_fragment:vT,colorspace_fragment:xT,colorspace_pars_fragment:ST,envmap_fragment:yT,envmap_common_pars_fragment:MT,envmap_pars_fragment:bT,envmap_pars_vertex:ET,envmap_physical_pars_fragment:PT,envmap_vertex:TT,fog_vertex:AT,fog_pars_vertex:RT,fog_fragment:CT,fog_pars_fragment:wT,gradientmap_pars_fragment:DT,lightmap_pars_fragment:NT,lights_lambert_fragment:UT,lights_lambert_pars_fragment:LT,lights_pars_begin:OT,lights_toon_fragment:FT,lights_toon_pars_fragment:BT,lights_phong_fragment:IT,lights_phong_pars_fragment:zT,lights_physical_fragment:HT,lights_physical_pars_fragment:GT,lights_fragment_begin:VT,lights_fragment_maps:kT,lights_fragment_end:XT,lightprobes_pars_fragment:WT,logdepthbuf_fragment:jT,logdepthbuf_pars_fragment:qT,logdepthbuf_pars_vertex:YT,logdepthbuf_vertex:ZT,map_fragment:KT,map_pars_fragment:QT,map_particle_fragment:JT,map_particle_pars_fragment:$T,metalnessmap_fragment:e1,metalnessmap_pars_fragment:t1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:a1,morphtarget_pars_vertex:r1,morphtarget_vertex:s1,normal_fragment_begin:o1,normal_fragment_maps:l1,normal_pars_fragment:u1,normal_pars_vertex:c1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:_1,packing:v1,premultiplied_alpha_fragment:x1,project_vertex:S1,dithering_fragment:y1,dithering_pars_fragment:M1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:w1,skinning_pars_vertex:D1,skinning_vertex:N1,skinnormal_vertex:U1,specularmap_fragment:L1,specularmap_pars_fragment:O1,tonemapping_fragment:P1,tonemapping_pars_fragment:F1,transmission_fragment:B1,transmission_pars_fragment:I1,uv_pars_fragment:z1,uv_pars_vertex:H1,uv_vertex:G1,worldpos_vertex:V1,background_vert:k1,background_frag:X1,backgroundCube_vert:W1,backgroundCube_frag:j1,cube_vert:q1,cube_frag:Y1,depth_vert:Z1,depth_frag:K1,distance_vert:Q1,distance_frag:J1,equirect_vert:$1,equirect_frag:eA,linedashed_vert:tA,linedashed_frag:nA,meshbasic_vert:iA,meshbasic_frag:aA,meshlambert_vert:rA,meshlambert_frag:sA,meshmatcap_vert:oA,meshmatcap_frag:lA,meshnormal_vert:uA,meshnormal_frag:cA,meshphong_vert:fA,meshphong_frag:dA,meshphysical_vert:hA,meshphysical_frag:pA,meshtoon_vert:mA,meshtoon_frag:gA,points_vert:_A,points_frag:vA,shadow_vert:xA,shadow_frag:SA,sprite_vert:yA,sprite_frag:MA},Ge={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ki={basic:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:In([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:In([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:In([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:In([Ge.points,Ge.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:In([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:In([Ge.common,Ge.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:In([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:In([Ge.sprite,Ge.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:In([Ge.common,Ge.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:In([Ge.lights,Ge.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ki.physical={uniforms:In([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Vu={r:0,b:0,g:0},bA=new xn,mx=new st;mx.set(-1,0,0,0,1,0,0,0,1);function EA(s,e,i,r,l,u){const f=new Nt(0);let p=l===!0?0:1,m,h,v=null,_=0,g=null;function M(w){let U=w.isScene===!0?w.background:null;if(U&&U.isTexture){const L=w.backgroundBlurriness>0;U=e.get(U,L)}return U}function E(w){let U=!1;const L=M(w);L===null?y(f,p):L&&L.isColor&&(y(L,1),U=!0);const V=s.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,u):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(s.autoClear||U)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(w,U){const L=M(U);L&&(L.isCubeTexture||L.mapping===cc)?(h===void 0&&(h=new Ki(new ll(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:ks(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=L,h.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bA.makeRotationFromEuler(U.backgroundRotation)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(mx),h.material.toneMapped=Mt.getTransfer(L.colorSpace)!==zt,(v!==L||_!==L.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,v=L,_=L.version,g=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Ki(new ul(2,2),new Li({name:"BackgroundMaterial",uniforms:ks(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=Mt.getTransfer(L.colorSpace)!==zt,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(v!==L||_!==L.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,v=L,_=L.version,g=s.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function y(w,U){w.getRGB(Vu,dx(s)),i.buffers.color.setClear(Vu.r,Vu.g,Vu.b,U,u)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return f},setClearColor:function(w,U=1){f.set(w),p=U,y(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,y(f,p)},render:E,addToRenderList:C,dispose:S}}function TA(s,e){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=g(null);let u=l,f=!1;function p(G,Y,ue,me,W){let N=!1;const I=_(G,me,ue,Y);u!==I&&(u=I,h(u.object)),N=M(G,me,ue,W),N&&E(G,me,ue,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(N||f)&&(f=!1,L(G,Y,ue,me),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function m(){return s.createVertexArray()}function h(G){return s.bindVertexArray(G)}function v(G){return s.deleteVertexArray(G)}function _(G,Y,ue,me){const W=me.wireframe===!0;let N=r[Y.id];N===void 0&&(N={},r[Y.id]=N);const I=G.isInstancedMesh===!0?G.id:0;let oe=N[I];oe===void 0&&(oe={},N[I]=oe);let _e=oe[ue.id];_e===void 0&&(_e={},oe[ue.id]=_e);let be=_e[W];return be===void 0&&(be=g(m()),_e[W]=be),be}function g(G){const Y=[],ue=[],me=[];for(let W=0;W<i;W++)Y[W]=0,ue[W]=0,me[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ue,attributeDivisors:me,object:G,attributes:{},index:null}}function M(G,Y,ue,me){const W=u.attributes,N=Y.attributes;let I=0;const oe=ue.getAttributes();for(const _e in oe)if(oe[_e].location>=0){const O=W[_e];let Q=N[_e];if(Q===void 0&&(_e==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),_e==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),O===void 0||O.attribute!==Q||Q&&O.data!==Q.data)return!0;I++}return u.attributesNum!==I||u.index!==me}function E(G,Y,ue,me){const W={},N=Y.attributes;let I=0;const oe=ue.getAttributes();for(const _e in oe)if(oe[_e].location>=0){let O=N[_e];O===void 0&&(_e==="instanceMatrix"&&G.instanceMatrix&&(O=G.instanceMatrix),_e==="instanceColor"&&G.instanceColor&&(O=G.instanceColor));const Q={};Q.attribute=O,O&&O.data&&(Q.data=O.data),W[_e]=Q,I++}u.attributes=W,u.attributesNum=I,u.index=me}function C(){const G=u.newAttributes;for(let Y=0,ue=G.length;Y<ue;Y++)G[Y]=0}function y(G){S(G,0)}function S(G,Y){const ue=u.newAttributes,me=u.enabledAttributes,W=u.attributeDivisors;ue[G]=1,me[G]===0&&(s.enableVertexAttribArray(G),me[G]=1),W[G]!==Y&&(s.vertexAttribDivisor(G,Y),W[G]=Y)}function w(){const G=u.newAttributes,Y=u.enabledAttributes;for(let ue=0,me=Y.length;ue<me;ue++)Y[ue]!==G[ue]&&(s.disableVertexAttribArray(ue),Y[ue]=0)}function U(G,Y,ue,me,W,N,I){I===!0?s.vertexAttribIPointer(G,Y,ue,W,N):s.vertexAttribPointer(G,Y,ue,me,W,N)}function L(G,Y,ue,me){C();const W=me.attributes,N=ue.getAttributes(),I=Y.defaultAttributeValues;for(const oe in N){const _e=N[oe];if(_e.location>=0){let be=W[oe];if(be===void 0&&(oe==="instanceMatrix"&&G.instanceMatrix&&(be=G.instanceMatrix),oe==="instanceColor"&&G.instanceColor&&(be=G.instanceColor)),be!==void 0){const O=be.normalized,Q=be.itemSize,Me=e.get(be);if(Me===void 0)continue;const Ae=Me.buffer,we=Me.type,re=Me.bytesPerElement,ye=we===s.INT||we===s.UNSIGNED_INT||be.gpuType===up;if(be.isInterleavedBufferAttribute){const he=be.data,ze=he.stride,et=be.offset;if(he.isInstancedInterleavedBuffer){for(let Je=0;Je<_e.locationSize;Je++)S(_e.location+Je,he.meshPerAttribute);G.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Je=0;Je<_e.locationSize;Je++)y(_e.location+Je);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Je=0;Je<_e.locationSize;Je++)U(_e.location+Je,Q/_e.locationSize,we,O,ze*re,(et+Q/_e.locationSize*Je)*re,ye)}else{if(be.isInstancedBufferAttribute){for(let he=0;he<_e.locationSize;he++)S(_e.location+he,be.meshPerAttribute);G.isInstancedMesh!==!0&&me._maxInstanceCount===void 0&&(me._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let he=0;he<_e.locationSize;he++)y(_e.location+he);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let he=0;he<_e.locationSize;he++)U(_e.location+he,Q/_e.locationSize,we,O,Q*re,Q/_e.locationSize*he*re,ye)}}else if(I!==void 0){const O=I[oe];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(_e.location,O);break;case 3:s.vertexAttrib3fv(_e.location,O);break;case 4:s.vertexAttrib4fv(_e.location,O);break;default:s.vertexAttrib1fv(_e.location,O)}}}}w()}function V(){F();for(const G in r){const Y=r[G];for(const ue in Y){const me=Y[ue];for(const W in me){const N=me[W];for(const I in N)v(N[I].object),delete N[I];delete me[W]}}delete r[G]}}function P(G){if(r[G.id]===void 0)return;const Y=r[G.id];for(const ue in Y){const me=Y[ue];for(const W in me){const N=me[W];for(const I in N)v(N[I].object),delete N[I];delete me[W]}}delete r[G.id]}function B(G){for(const Y in r){const ue=r[Y];for(const me in ue){const W=ue[me];if(W[G.id]===void 0)continue;const N=W[G.id];for(const I in N)v(N[I].object),delete N[I];delete W[G.id]}}}function T(G){for(const Y in r){const ue=r[Y],me=G.isInstancedMesh===!0?G.id:0,W=ue[me];if(W!==void 0){for(const N in W){const I=W[N];for(const oe in I)v(I[oe].object),delete I[oe];delete W[N]}delete ue[me],Object.keys(ue).length===0&&delete r[Y]}}}function F(){K(),f=!0,u!==l&&(u=l,h(u.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:F,resetDefaultState:K,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfObject:T,releaseStatesOfProgram:B,initAttributes:C,enableAttribute:y,disableUnusedAttributes:w}}function AA(s,e,i){let r;function l(m){r=m}function u(m,h){s.drawArrays(r,m,h),i.update(h,r,1)}function f(m,h,v){v!==0&&(s.drawArraysInstanced(r,m,h,v),i.update(h,r,v))}function p(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,h,0,v);let g=0;for(let M=0;M<v;M++)g+=h[M];i.update(g,r,1)}this.setMode=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function RA(s,e,i,r){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");l=s.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(B){return!(B!==Di&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(B){const T=B===Aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==xi&&r.convert(B)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Xi&&!T)}function m(B){if(B==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const v=m(h);v!==h&&(nt("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const _=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=s.getParameter(s.MAX_SAMPLES),P=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:w,maxVaryings:U,maxFragmentUniforms:L,maxSamples:V,samples:P}}function CA(s){const e=this;let i=null,r=0,l=!1,u=!1;const f=new Br,p=new st,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const M=_.length!==0||g||r!==0||l;return l=g,r=_.length,M},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,g){i=v(_,g,0)},this.setState=function(_,g,M){const E=_.clippingPlanes,C=_.clipIntersection,y=_.clipShadows,S=s.get(_);if(!l||E===null||E.length===0||u&&!y)u?v(null):h();else{const w=u?0:r,U=w*4;let L=S.clippingState||null;m.value=L,L=v(E,g,U,M);for(let V=0;V!==U;++V)L[V]=i[V];S.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,g,M,E){const C=_!==null?_.length:0;let y=null;if(C!==0){if(y=m.value,E!==!0||y===null){const S=M+C*4,w=g.matrixWorldInverse;p.getNormalMatrix(w),(y===null||y.length<S)&&(y=new Float32Array(S));for(let U=0,L=M;U!==C;++U,L+=4)f.copy(_[U]).applyMatrix4(w,p),f.normal.toArray(y,L),y[L+3]=f.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const fr=4,K_=[.125,.215,.35,.446,.526,.582],zr=20,wA=256,Ko=new xp,Q_=new Nt;let eh=null,th=0,nh=0,ih=!1;const DA=new se;class J_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,r=.1,l=100,u={}){const{size:f=256,position:p=DA}=u;eh=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(f);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(eh,th,nh),this._renderer.xr.enabled=ih,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Vr||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eh=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Aa,format:Di,colorSpace:nc,depthBuffer:!1},l=$_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(e,i,r);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=NA(u)),this._blurMaterial=LA(u,e,i),this._ggxMaterial=UA(u,e,i)}return l}_compileMaterial(e){const i=new Ki(new Ca,e);this._renderer.compile(i,Ko)}_sceneToCubeUV(e,i,r,l,u){const m=new Ci(90,1,i,r),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,M=_.toneMapping;_.getClearColor(Q_),_.toneMapping=ji,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(l),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ki(new ll,new lx({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,S=!0):(y.color.copy(Q_),S=!0);for(let U=0;U<6;U++){const L=U%3;L===0?(m.up.set(0,h[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[U],u.y,u.z)):L===1?(m.up.set(0,0,h[U]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[U],u.z)):(m.up.set(0,h[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[U]));const V=this._cubeSize;Bs(l,L*V,U>2?V:0,V,V),_.setRenderTarget(l),S&&_.render(C,m),_.render(e,m)}_.toneMapping=M,_.autoClear=g,e.background=w}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===Vr||e.mapping===Gs;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ev());const u=l?this._cubemapMaterial:this._equirectMaterial,f=this._lodMeshes[0];f.material=u;const p=u.uniforms;p.envMap.value=e;const m=this._cubeSize;Bs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(f,Ko)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(e,u-1,u);i.autoClear=r}_applyGGXFilter(e,i,r){const l=this._renderer,u=this._pingPongRenderTarget,f=this._ggxMaterial,p=this._lodMeshes[r];p.material=f;const m=f.uniforms,h=r/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),_=Math.sqrt(h*h-v*v),g=0+h*1.25,M=_*g,{_lodMax:E}=this,C=this._sizeLods[r],y=3*C*(r>E-fr?r-E+fr:0),S=4*(this._cubeSize-C);m.envMap.value=e.texture,m.roughness.value=M,m.mipInt.value=E-i,Bs(u,y,S,3*C,2*C),l.setRenderTarget(u),l.render(p,Ko),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=E-r,Bs(e,y,S,3*C,2*C),l.setRenderTarget(e),l.render(p,Ko)}_blur(e,i,r,l,u){const f=this._pingPongRenderTarget;this._halfBlur(e,f,i,r,l,"latitudinal",u),this._halfBlur(f,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,f,p){const m=this._renderer,h=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&Et("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[l];_.material=h;const g=h.uniforms,M=this._sizeLods[r]-1,E=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*zr-1),C=u/E,y=isFinite(u)?1+Math.floor(v*C):zr;y>zr&&nt(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${zr}`);const S=[];let w=0;for(let B=0;B<zr;++B){const T=B/C,F=Math.exp(-T*T/2);S.push(F),B===0?w+=F:B<y&&(w+=2*F)}for(let B=0;B<S.length;B++)S[B]=S[B]/w;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=S,g.latitudinal.value=f==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:U}=this;g.dTheta.value=E,g.mipInt.value=U-r;const L=this._sizeLods[l],V=3*L*(l>U-fr?l-U+fr:0),P=4*(this._cubeSize-L);Bs(i,V,P,3*L,2*L),m.setRenderTarget(i),m.render(_,Ko)}}function NA(s){const e=[],i=[],r=[];let l=s;const u=s-fr+1+K_.length;for(let f=0;f<u;f++){const p=Math.pow(2,l);e.push(p);let m=1/p;f>s-fr?m=K_[f-s+fr-1]:f===0&&(m=0),i.push(m);const h=1/(p-2),v=-h,_=1+h,g=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,E=6,C=3,y=2,S=1,w=new Float32Array(C*E*M),U=new Float32Array(y*E*M),L=new Float32Array(S*E*M);for(let P=0;P<M;P++){const B=P%3*2/3-1,T=P>2?0:-1,F=[B,T,0,B+2/3,T,0,B+2/3,T+1,0,B,T,0,B+2/3,T+1,0,B,T+1,0];w.set(F,C*E*P),U.set(g,y*E*P);const K=[P,P,P,P,P,P];L.set(K,S*E*P)}const V=new Ca;V.setAttribute("position",new Yi(w,C)),V.setAttribute("uv",new Yi(U,y)),V.setAttribute("faceIndex",new Yi(L,S)),r.push(new Ki(V,null)),l>fr&&l--}return{lodMeshes:r,sizeLods:e,sigmas:i}}function $_(s,e,i){const r=new qi(s,e,i);return r.texture.mapping=cc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Bs(s,e,i,r,l){s.viewport.set(e,i,r,l),s.scissor.set(e,i,r,l)}function UA(s,e,i){return new Li({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:dc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function LA(s,e,i){const r=new Float32Array(zr),l=new se(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function ev(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function tv(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function dc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class gx extends qi{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new cx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new ll(5,5,5),u=new Li({name:"CubemapFromEquirect",uniforms:ks(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:qn,blending:Ma});u.uniforms.tEquirect.value=i;const f=new Ki(l,u),p=i.minFilter;return i.minFilter===Hr&&(i.minFilter=Fn),new zE(1,10,this).update(e,f),i.minFilter=p,f.geometry.dispose(),f.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(i,r,l);e.setRenderTarget(u)}}function OA(s){let e=new WeakMap,i=new WeakMap,r=null;function l(g,M=!1){return g==null?null:M?f(g):u(g)}function u(g){if(g&&g.isTexture){const M=g.mapping;if(M===Rd||M===Cd)if(e.has(g)){const E=e.get(g).texture;return p(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const C=new gx(E.height);return C.fromEquirectangularTexture(s,g),e.set(g,C),g.addEventListener("dispose",h),p(C.texture,g.mapping)}else return null}}return g}function f(g){if(g&&g.isTexture){const M=g.mapping,E=M===Rd||M===Cd,C=M===Vr||M===Gs;if(E||C){let y=i.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return r===null&&(r=new J_(s)),y=E?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return E&&w&&w.height>0||C&&w&&m(w)?(r===null&&(r=new J_(s)),y=E?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",v),y.texture):null}}}return g}function p(g,M){return M===Rd?g.mapping=Vr:M===Cd&&(g.mapping=Gs),g}function m(g){let M=0;const E=6;for(let C=0;C<E;C++)g[C]!==void 0&&M++;return M===E}function h(g){const M=g.target;M.removeEventListener("dispose",h);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function v(g){const M=g.target;M.removeEventListener("dispose",v);const E=i.get(M);E!==void 0&&(i.delete(M),E.dispose())}function _(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:_}}function PA(s){const e={};function i(r){if(e[r]!==void 0)return e[r];const l=s.getExtension(r);return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Zh("WebGLRenderer: "+r+" extension not supported."),l}}}function FA(s,e,i,r){const l={},u=new WeakMap;function f(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);g.removeEventListener("dispose",f),delete l[g.id];const M=u.get(g);M&&(e.remove(M),u.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(_,g){return l[g.id]===!0||(g.addEventListener("dispose",f),l[g.id]=!0,i.memory.geometries++),g}function m(_){const g=_.attributes;for(const M in g)e.update(g[M],s.ARRAY_BUFFER)}function h(_){const g=[],M=_.index,E=_.attributes.position;let C=0;if(E===void 0)return;if(M!==null){const w=M.array;C=M.version;for(let U=0,L=w.length;U<L;U+=3){const V=w[U+0],P=w[U+1],B=w[U+2];g.push(V,P,P,B,B,V)}}else{const w=E.array;C=E.version;for(let U=0,L=w.length/3-1;U<L;U+=3){const V=U+0,P=U+1,B=U+2;g.push(V,P,P,B,B,V)}}const y=new(E.count>=65535?ox:sx)(g,1);y.version=C;const S=u.get(_);S&&e.remove(S),u.set(_,y)}function v(_){const g=u.get(_);if(g){const M=_.index;M!==null&&g.version<M.version&&h(_)}else h(_);return u.get(_)}return{get:p,update:m,getWireframeAttribute:v}}function BA(s,e,i){let r;function l(_){r=_}let u,f;function p(_){u=_.type,f=_.bytesPerElement}function m(_,g){s.drawElements(r,g,u,_*f),i.update(g,r,1)}function h(_,g,M){M!==0&&(s.drawElementsInstanced(r,g,u,_*f,M),i.update(g,r,M))}function v(_,g,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,u,_,0,M);let C=0;for(let y=0;y<M;y++)C+=g[y];i.update(C,r,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=v}function IA(s){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,f,p){switch(i.calls++,f){case s.TRIANGLES:i.triangles+=p*(u/3);break;case s.LINES:i.lines+=p*(u/2);break;case s.LINE_STRIP:i.lines+=p*(u-1);break;case s.LINE_LOOP:i.lines+=p*u;break;case s.POINTS:i.points+=p*u;break;default:Et("WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function zA(s,e,i){const r=new WeakMap,l=new cn;function u(f,p,m){const h=f.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,_=v!==void 0?v.length:0;let g=r.get(p);if(g===void 0||g.count!==_){let K=function(){T.dispose(),r.delete(p),p.removeEventListener("dispose",K)};var M=K;g!==void 0&&g.texture.dispose();const E=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,S=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],U=p.morphAttributes.color||[];let L=0;E===!0&&(L=1),C===!0&&(L=2),y===!0&&(L=3);let V=p.attributes.position.count*L,P=1;V>e.maxTextureSize&&(P=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const B=new Float32Array(V*P*4*_),T=new ix(B,V,P,_);T.type=Xi,T.needsUpdate=!0;const F=L*4;for(let G=0;G<_;G++){const Y=S[G],ue=w[G],me=U[G],W=V*P*4*G;for(let N=0;N<Y.count;N++){const I=N*F;E===!0&&(l.fromBufferAttribute(Y,N),B[W+I+0]=l.x,B[W+I+1]=l.y,B[W+I+2]=l.z,B[W+I+3]=0),C===!0&&(l.fromBufferAttribute(ue,N),B[W+I+4]=l.x,B[W+I+5]=l.y,B[W+I+6]=l.z,B[W+I+7]=0),y===!0&&(l.fromBufferAttribute(me,N),B[W+I+8]=l.x,B[W+I+9]=l.y,B[W+I+10]=l.z,B[W+I+11]=me.itemSize===4?l.w:1)}}g={count:_,texture:T,size:new Ut(V,P)},r.set(p,g),p.addEventListener("dispose",K)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",f.morphTexture,i);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const C=p.morphTargetsRelative?1:1-E;m.getUniforms().setValue(s,"morphTargetBaseInfluence",C),m.getUniforms().setValue(s,"morphTargetInfluences",h)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:u}}function HA(s,e,i,r,l){let u=new WeakMap;function f(h){const v=l.render.frame,_=h.geometry,g=e.get(h,_);if(u.get(g)!==v&&(e.update(g),u.set(g,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),u.get(h)!==v&&(i.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,s.ARRAY_BUFFER),u.set(h,v))),h.isSkinnedMesh){const M=h.skeleton;u.get(M)!==v&&(M.update(),u.set(M,v))}return g}function p(){u=new WeakMap}function m(h){const v=h.target;v.removeEventListener("dispose",m),r.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:p}}const GA={[Gv]:"LINEAR_TONE_MAPPING",[Vv]:"REINHARD_TONE_MAPPING",[kv]:"CINEON_TONE_MAPPING",[Xv]:"ACES_FILMIC_TONE_MAPPING",[jv]:"AGX_TONE_MAPPING",[qv]:"NEUTRAL_TONE_MAPPING",[Wv]:"CUSTOM_TONE_MAPPING"};function VA(s,e,i,r,l){const u=new qi(e,i,{type:s,depthBuffer:r,stencilBuffer:l,depthTexture:r?new Vs(e,i):void 0}),f=new qi(e,i,{type:Aa,depthBuffer:!1,stencilBuffer:!1}),p=new Ca;p.setAttribute("position",new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ea([0,2,0,0,2,0],2));const m=new FE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ki(p,m),v=new xp(-1,1,1,-1,0,1);let _=null,g=null,M=!1,E,C=null,y=[],S=!1;this.setSize=function(w,U){u.setSize(w,U),f.setSize(w,U);for(let L=0;L<y.length;L++){const V=y[L];V.setSize&&V.setSize(w,U)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;const U=u.width,L=u.height;for(let V=0;V<y.length;V++){const P=y[V];P.setSize&&P.setSize(U,L)}},this.begin=function(w,U){if(M||w.toneMapping===ji&&y.length===0)return!1;if(C=U,U!==null){const L=U.width,V=U.height;(u.width!==L||u.height!==V)&&this.setSize(L,V)}return S===!1&&w.setRenderTarget(u),E=w.toneMapping,w.toneMapping=ji,!0},this.hasRenderPass=function(){return S},this.end=function(w,U){w.toneMapping=E,M=!0;let L=u,V=f;for(let P=0;P<y.length;P++){const B=y[P];if(B.enabled!==!1&&(B.render(w,V,L,U),B.needsSwap!==!1)){const T=L;L=V,V=T}}if(_!==w.outputColorSpace||g!==w.toneMapping){_=w.outputColorSpace,g=w.toneMapping,m.defines={},Mt.getTransfer(_)===zt&&(m.defines.SRGB_TRANSFER="");const P=GA[g];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(C),w.render(h,v),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),f.dispose(),p.dispose(),m.dispose()}}const _x=new zn,Qh=new Vs(1,1),vx=new ix,xx=new dE,Sx=new cx,nv=[],iv=[],av=new Float32Array(16),rv=new Float32Array(9),sv=new Float32Array(4);function Ys(s,e,i){const r=s[0];if(r<=0||r>0)return s;const l=e*i;let u=nv[l];if(u===void 0&&(u=new Float32Array(l),nv[l]=u),e!==0){r.toArray(u,0);for(let f=1,p=0;f!==e;++f)p+=i,s[f].toArray(u,p)}return u}function Sn(s,e){if(s.length!==e.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==e[i])return!1;return!0}function yn(s,e){for(let i=0,r=e.length;i<r;i++)s[i]=e[i]}function hc(s,e){let i=iv[e];i===void 0&&(i=new Int32Array(e),iv[e]=i);for(let r=0;r!==e;++r)i[r]=s.allocateTextureUnit();return i}function kA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1f(this.addr,e),i[0]=e)}function XA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2fv(this.addr,e),yn(i,e)}}function WA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Sn(i,e))return;s.uniform3fv(this.addr,e),yn(i,e)}}function jA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4fv(this.addr,e),yn(i,e)}}function qA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;sv.set(r),s.uniformMatrix2fv(this.addr,!1,sv),yn(i,r)}}function YA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;rv.set(r),s.uniformMatrix3fv(this.addr,!1,rv),yn(i,r)}}function ZA(s,e){const i=this.cache,r=e.elements;if(r===void 0){if(Sn(i,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(Sn(i,r))return;av.set(r),s.uniformMatrix4fv(this.addr,!1,av),yn(i,r)}}function KA(s,e){const i=this.cache;i[0]!==e&&(s.uniform1i(this.addr,e),i[0]=e)}function QA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2iv(this.addr,e),yn(i,e)}}function JA(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3iv(this.addr,e),yn(i,e)}}function $A(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4iv(this.addr,e),yn(i,e)}}function eR(s,e){const i=this.cache;i[0]!==e&&(s.uniform1ui(this.addr,e),i[0]=e)}function tR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Sn(i,e))return;s.uniform2uiv(this.addr,e),yn(i,e)}}function nR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Sn(i,e))return;s.uniform3uiv(this.addr,e),yn(i,e)}}function iR(s,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Sn(i,e))return;s.uniform4uiv(this.addr,e),yn(i,e)}}function aR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(Qh.compareFunction=i.isReversedDepthBuffer()?gp:mp,u=Qh):u=_x,i.setTexture2D(e||u,l)}function rR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||xx,l)}function sR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Sx,l)}function oR(s,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||vx,l)}function lR(s){switch(s){case 5126:return kA;case 35664:return XA;case 35665:return WA;case 35666:return jA;case 35674:return qA;case 35675:return YA;case 35676:return ZA;case 5124:case 35670:return KA;case 35667:case 35671:return QA;case 35668:case 35672:return JA;case 35669:case 35673:return $A;case 5125:return eR;case 36294:return tR;case 36295:return nR;case 36296:return iR;case 35678:case 36198:case 36298:case 36306:case 35682:return aR;case 35679:case 36299:case 36307:return rR;case 35680:case 36300:case 36308:case 36293:return sR;case 36289:case 36303:case 36311:case 36292:return oR}}function uR(s,e){s.uniform1fv(this.addr,e)}function cR(s,e){const i=Ys(e,this.size,2);s.uniform2fv(this.addr,i)}function fR(s,e){const i=Ys(e,this.size,3);s.uniform3fv(this.addr,i)}function dR(s,e){const i=Ys(e,this.size,4);s.uniform4fv(this.addr,i)}function hR(s,e){const i=Ys(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function pR(s,e){const i=Ys(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function mR(s,e){const i=Ys(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function gR(s,e){s.uniform1iv(this.addr,e)}function _R(s,e){s.uniform2iv(this.addr,e)}function vR(s,e){s.uniform3iv(this.addr,e)}function xR(s,e){s.uniform4iv(this.addr,e)}function SR(s,e){s.uniform1uiv(this.addr,e)}function yR(s,e){s.uniform2uiv(this.addr,e)}function MR(s,e){s.uniform3uiv(this.addr,e)}function bR(s,e){s.uniform4uiv(this.addr,e)}function ER(s,e,i){const r=this.cache,l=e.length,u=hc(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),yn(r,u));let f;this.type===s.SAMPLER_2D_SHADOW?f=Qh:f=_x;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||f,u[p])}function TR(s,e,i){const r=this.cache,l=e.length,u=hc(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),yn(r,u));for(let f=0;f!==l;++f)i.setTexture3D(e[f]||xx,u[f])}function AR(s,e,i){const r=this.cache,l=e.length,u=hc(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),yn(r,u));for(let f=0;f!==l;++f)i.setTextureCube(e[f]||Sx,u[f])}function RR(s,e,i){const r=this.cache,l=e.length,u=hc(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),yn(r,u));for(let f=0;f!==l;++f)i.setTexture2DArray(e[f]||vx,u[f])}function CR(s){switch(s){case 5126:return uR;case 35664:return cR;case 35665:return fR;case 35666:return dR;case 35674:return hR;case 35675:return pR;case 35676:return mR;case 5124:case 35670:return gR;case 35667:case 35671:return _R;case 35668:case 35672:return vR;case 35669:case 35673:return xR;case 5125:return SR;case 36294:return yR;case 36295:return MR;case 36296:return bR;case 35678:case 36198:case 36298:case 36306:case 35682:return ER;case 35679:case 36299:case 36307:return TR;case 35680:case 36300:case 36308:case 36293:return AR;case 36289:case 36303:case 36311:case 36292:return RR}}class wR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=lR(i.type)}}class DR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=CR(i.type)}}class NR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,f=l.length;u!==f;++u){const p=l[u];p.setValue(e,i[p.id],r)}}}const ah=/(\w+)(\])?(\[|\.)?/g;function ov(s,e){s.seq.push(e),s.map[e.id]=e}function UR(s,e,i){const r=s.name,l=r.length;for(ah.lastIndex=0;;){const u=ah.exec(r),f=ah.lastIndex;let p=u[1];const m=u[2]==="]",h=u[3];if(m&&(p=p|0),h===void 0||h==="["&&f+2===l){ov(i,h===void 0?new wR(p,s,e):new DR(p,s,e));break}else{let _=i.map[p];_===void 0&&(_=new NR(p),ov(i,_)),i=_}}}class Qu{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let f=0;f<r;++f){const p=e.getActiveUniform(i,f),m=e.getUniformLocation(i,p.name);UR(p,m,this)}const l=[],u=[];for(const f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):u.push(f);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,f=i.length;u!==f;++u){const p=i[u],m=r[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const f=e[l];f.id in i&&r.push(f)}return r}}function lv(s,e,i){const r=s.createShader(e);return s.shaderSource(r,i),s.compileShader(r),r}const LR=37297;let OR=0;function PR(s,e){const i=s.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let f=l;f<u;f++){const p=f+1;r.push(`${p===e?">":" "} ${p}: ${i[f]}`)}return r.join(`
`)}const uv=new st;function FR(s){Mt._getMatrix(uv,Mt.workingColorSpace,s);const e=`mat3( ${uv.elements.map(i=>i.toFixed(4))} )`;switch(Mt.getTransfer(s)){case ic:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cv(s,e,i){const r=s.getShaderParameter(e,s.COMPILE_STATUS),u=(s.getShaderInfoLog(e)||"").trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const p=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+PR(s.getShaderSource(e),p)}else return u}function BR(s,e){const i=FR(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const IR={[Gv]:"Linear",[Vv]:"Reinhard",[kv]:"Cineon",[Xv]:"ACESFilmic",[jv]:"AgX",[qv]:"Neutral",[Wv]:"Custom"};function zR(s,e){const i=IR[e];return i===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const ku=new se;function HR(){Mt.getLuminanceCoefficients(ku);const s=ku.x.toFixed(4),e=ku.y.toFixed(4),i=ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GR(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function VR(s){const e=[];for(const i in s){const r=s[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function kR(s,e){const i={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(e,l),f=u.name;let p=1;u.type===s.FLOAT_MAT2&&(p=2),u.type===s.FLOAT_MAT3&&(p=3),u.type===s.FLOAT_MAT4&&(p=4),i[f]={type:u.type,location:s.getAttribLocation(e,f),locationSize:p}}return i}function el(s){return s!==""}function fv(s,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dv(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(XR,jR)}const WR=new Map;function jR(s,e){let i=ft[e];if(i===void 0){const r=WR.get(e);if(r!==void 0)i=ft[r],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Jh(i)}const qR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hv(s){return s.replace(qR,YR)}function YR(s,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function pv(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ZR={[ju]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};function KR(s){return ZR[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const QR={[Vr]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[cc]:"ENVMAP_TYPE_CUBE_UV"};function JR(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":QR[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const $R={[Gs]:"ENVMAP_MODE_REFRACTION"};function eC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$R[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tC={[Hv]:"ENVMAP_BLENDING_MULTIPLY",[Wb]:"ENVMAP_BLENDING_MIX",[jb]:"ENVMAP_BLENDING_ADD"};function nC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":tC[s.combine]||"ENVMAP_BLENDING_NONE"}function iC(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function aC(s,e,i,r){const l=s.getContext(),u=i.defines;let f=i.vertexShader,p=i.fragmentShader;const m=KR(i),h=JR(i),v=eC(i),_=nC(i),g=iC(i),M=GR(i),E=VR(u),C=l.createProgram();let y,S,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(el).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(el).join(`
`),S.length>0&&(S+=`
`)):(y=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),S=[pv(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ji?"#define TONE_MAPPING":"",i.toneMapping!==ji?ft.tonemapping_pars_fragment:"",i.toneMapping!==ji?zR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,BR("linearToOutputTexel",i.outputColorSpace),HR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(el).join(`
`)),f=Jh(f),f=fv(f,i),f=dv(f,i),p=Jh(p),p=fv(p,i),p=dv(p,i),f=hv(f),p=hv(p),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=w+y+f,L=w+S+p,V=lv(l,l.VERTEX_SHADER,U),P=lv(l,l.FRAGMENT_SHADER,L);l.attachShader(C,V),l.attachShader(C,P),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function B(G){if(s.debug.checkShaderErrors){const Y=l.getProgramInfoLog(C)||"",ue=l.getShaderInfoLog(V)||"",me=l.getShaderInfoLog(P)||"",W=Y.trim(),N=ue.trim(),I=me.trim();let oe=!0,_e=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,C,V,P);else{const be=cv(l,V,"vertex"),O=cv(l,P,"fragment");Et("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+W+`
`+be+`
`+O)}else W!==""?nt("WebGLProgram: Program Info Log:",W):(N===""||I==="")&&(_e=!1);_e&&(G.diagnostics={runnable:oe,programLog:W,vertexShader:{log:N,prefix:y},fragmentShader:{log:I,prefix:S}})}l.deleteShader(V),l.deleteShader(P),T=new Qu(l,C),F=kR(l,C)}let T;this.getUniforms=function(){return T===void 0&&B(this),T};let F;this.getAttributes=function(){return F===void 0&&B(this),F};let K=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=l.getProgramParameter(C,LR)),K},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=OR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=V,this.fragmentShader=P,this}let rC=0;class sC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new oC(e),i.set(e,r)),r}}class oC{constructor(e){this.id=rC++,this.code=e,this.usedTimes=0}}function lC(s){return s===kr||s===ec||s===tc}function uC(s,e,i,r,l,u){const f=new ax,p=new sC,m=new Set,h=[],v=new Map,_=r.logarithmicDepthBuffer;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(T){return m.add(T),T===0?"uv":`uv${T}`}function C(T,F,K,G,Y,ue){const me=G.fog,W=Y.geometry,N=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,I=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,oe=e.get(T.envMap||N,I),_e=oe&&oe.mapping===cc?oe.image.height:null,be=M[T.type];T.precision!==null&&(g=r.getMaxPrecision(T.precision),g!==T.precision&&nt("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const O=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Q=O!==void 0?O.length:0;let Me=0;W.morphAttributes.position!==void 0&&(Me=1),W.morphAttributes.normal!==void 0&&(Me=2),W.morphAttributes.color!==void 0&&(Me=3);let Ae,we,re,ye;if(be){const tt=ki[be];Ae=tt.vertexShader,we=tt.fragmentShader}else Ae=T.vertexShader,we=T.fragmentShader,p.update(T),re=p.getVertexShaderID(T),ye=p.getFragmentShaderID(T);const he=s.getRenderTarget(),ze=s.state.buffers.depth.getReversed(),et=Y.isInstancedMesh===!0,Je=Y.isBatchedMesh===!0,Xt=!!T.map,dt=!!T.matcap,vt=!!oe,Lt=!!T.aoMap,ut=!!T.lightMap,sn=!!T.bumpMap,qt=!!T.normalMap,En=!!T.displacementMap,j=!!T.emissiveMap,tn=!!T.metalnessMap,ht=!!T.roughnessMap,Ht=T.anisotropy>0,Ce=T.clearcoat>0,Kt=T.dispersion>0,D=T.iridescence>0,b=T.sheen>0,J=T.transmission>0,xe=Ht&&!!T.anisotropyMap,Te=Ce&&!!T.clearcoatMap,De=Ce&&!!T.clearcoatNormalMap,Oe=Ce&&!!T.clearcoatRoughnessMap,fe=D&&!!T.iridescenceMap,de=D&&!!T.iridescenceThicknessMap,Pe=b&&!!T.sheenColorMap,Fe=b&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,Ne=!!T.specularColorMap,it=!!T.specularIntensityMap,at=J&&!!T.transmissionMap,pt=J&&!!T.thicknessMap,k=!!T.gradientMap,Re=!!T.alphaMap,ge=T.alphaTest>0,He=!!T.alphaHash,Le=!!T.extensions;let Ee=ji;T.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const qe={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:Ae,fragmentShader:we,defines:T.defines,customVertexShaderID:re,customFragmentShaderID:ye,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Je,batchingColor:Je&&Y._colorsTexture!==null,instancing:et,instancingColor:et&&Y.instanceColor!==null,instancingMorph:et&&Y.morphTexture!==null,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Xt,matcap:dt,envMap:vt,envMapMode:vt&&oe.mapping,envMapCubeUVHeight:_e,aoMap:Lt,lightMap:ut,bumpMap:sn,normalMap:qt,displacementMap:En,emissiveMap:j,normalMapObjectSpace:qt&&T.normalMapType===Zb,normalMapTangentSpace:qt&&T.normalMapType===T_,packedNormalMap:qt&&T.normalMapType===T_&&lC(T.normalMap.format),metalnessMap:tn,roughnessMap:ht,anisotropy:Ht,anisotropyMap:xe,clearcoat:Ce,clearcoatMap:Te,clearcoatNormalMap:De,clearcoatRoughnessMap:Oe,dispersion:Kt,iridescence:D,iridescenceMap:fe,iridescenceThicknessMap:de,sheen:b,sheenColorMap:Pe,sheenRoughnessMap:Fe,specularMap:Ue,specularColorMap:Ne,specularIntensityMap:it,transmission:J,transmissionMap:at,thicknessMap:pt,gradientMap:k,opaque:T.transparent===!1&&T.blending===Is&&T.alphaToCoverage===!1,alphaMap:Re,alphaTest:ge,alphaHash:He,combine:T.combine,mapUv:Xt&&E(T.map.channel),aoMapUv:Lt&&E(T.aoMap.channel),lightMapUv:ut&&E(T.lightMap.channel),bumpMapUv:sn&&E(T.bumpMap.channel),normalMapUv:qt&&E(T.normalMap.channel),displacementMapUv:En&&E(T.displacementMap.channel),emissiveMapUv:j&&E(T.emissiveMap.channel),metalnessMapUv:tn&&E(T.metalnessMap.channel),roughnessMapUv:ht&&E(T.roughnessMap.channel),anisotropyMapUv:xe&&E(T.anisotropyMap.channel),clearcoatMapUv:Te&&E(T.clearcoatMap.channel),clearcoatNormalMapUv:De&&E(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&E(T.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&E(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&E(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&E(T.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&E(T.sheenRoughnessMap.channel),specularMapUv:Ue&&E(T.specularMap.channel),specularColorMapUv:Ne&&E(T.specularColorMap.channel),specularIntensityMapUv:it&&E(T.specularIntensityMap.channel),transmissionMapUv:at&&E(T.transmissionMap.channel),thicknessMapUv:pt&&E(T.thicknessMap.channel),alphaMapUv:Re&&E(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(qt||Ht),vertexNormals:!!W.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!W.attributes.uv&&(Xt||Re),fog:!!me,useFog:T.fog===!0,fogExp2:!!me&&me.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||W.attributes.normal===void 0&&qt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ze,skinning:Y.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Me,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numLightProbeGrids:ue.length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&K.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Xt&&T.map.isVideoTexture===!0&&Mt.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:j&&T.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Sa,flipSided:T.side===qn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Le&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&T.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qe.vertexUv1s=m.has(1),qe.vertexUv2s=m.has(2),qe.vertexUv3s=m.has(3),m.clear(),qe}function y(T){const F=[];if(T.shaderID?F.push(T.shaderID):(F.push(T.customVertexShaderID),F.push(T.customFragmentShaderID)),T.defines!==void 0)for(const K in T.defines)F.push(K),F.push(T.defines[K]);return T.isRawShaderMaterial===!1&&(S(F,T),w(F,T),F.push(s.outputColorSpace)),F.push(T.customProgramCacheKey),F.join()}function S(T,F){T.push(F.precision),T.push(F.outputColorSpace),T.push(F.envMapMode),T.push(F.envMapCubeUVHeight),T.push(F.mapUv),T.push(F.alphaMapUv),T.push(F.lightMapUv),T.push(F.aoMapUv),T.push(F.bumpMapUv),T.push(F.normalMapUv),T.push(F.displacementMapUv),T.push(F.emissiveMapUv),T.push(F.metalnessMapUv),T.push(F.roughnessMapUv),T.push(F.anisotropyMapUv),T.push(F.clearcoatMapUv),T.push(F.clearcoatNormalMapUv),T.push(F.clearcoatRoughnessMapUv),T.push(F.iridescenceMapUv),T.push(F.iridescenceThicknessMapUv),T.push(F.sheenColorMapUv),T.push(F.sheenRoughnessMapUv),T.push(F.specularMapUv),T.push(F.specularColorMapUv),T.push(F.specularIntensityMapUv),T.push(F.transmissionMapUv),T.push(F.thicknessMapUv),T.push(F.combine),T.push(F.fogExp2),T.push(F.sizeAttenuation),T.push(F.morphTargetsCount),T.push(F.morphAttributeCount),T.push(F.numDirLights),T.push(F.numPointLights),T.push(F.numSpotLights),T.push(F.numSpotLightMaps),T.push(F.numHemiLights),T.push(F.numRectAreaLights),T.push(F.numDirLightShadows),T.push(F.numPointLightShadows),T.push(F.numSpotLightShadows),T.push(F.numSpotLightShadowsWithMaps),T.push(F.numLightProbes),T.push(F.shadowMapType),T.push(F.toneMapping),T.push(F.numClippingPlanes),T.push(F.numClipIntersection),T.push(F.depthPacking)}function w(T,F){f.disableAll(),F.instancing&&f.enable(0),F.instancingColor&&f.enable(1),F.instancingMorph&&f.enable(2),F.matcap&&f.enable(3),F.envMap&&f.enable(4),F.normalMapObjectSpace&&f.enable(5),F.normalMapTangentSpace&&f.enable(6),F.clearcoat&&f.enable(7),F.iridescence&&f.enable(8),F.alphaTest&&f.enable(9),F.vertexColors&&f.enable(10),F.vertexAlphas&&f.enable(11),F.vertexUv1s&&f.enable(12),F.vertexUv2s&&f.enable(13),F.vertexUv3s&&f.enable(14),F.vertexTangents&&f.enable(15),F.anisotropy&&f.enable(16),F.alphaHash&&f.enable(17),F.batching&&f.enable(18),F.dispersion&&f.enable(19),F.batchingColor&&f.enable(20),F.gradientMap&&f.enable(21),F.packedNormalMap&&f.enable(22),F.vertexNormals&&f.enable(23),T.push(f.mask),f.disableAll(),F.fog&&f.enable(0),F.useFog&&f.enable(1),F.flatShading&&f.enable(2),F.logarithmicDepthBuffer&&f.enable(3),F.reversedDepthBuffer&&f.enable(4),F.skinning&&f.enable(5),F.morphTargets&&f.enable(6),F.morphNormals&&f.enable(7),F.morphColors&&f.enable(8),F.premultipliedAlpha&&f.enable(9),F.shadowMapEnabled&&f.enable(10),F.doubleSided&&f.enable(11),F.flipSided&&f.enable(12),F.useDepthPacking&&f.enable(13),F.dithering&&f.enable(14),F.transmission&&f.enable(15),F.sheen&&f.enable(16),F.opaque&&f.enable(17),F.pointsUvs&&f.enable(18),F.decodeVideoTexture&&f.enable(19),F.decodeVideoTextureEmissive&&f.enable(20),F.alphaToCoverage&&f.enable(21),F.numLightProbeGrids>0&&f.enable(22),T.push(f.mask)}function U(T){const F=M[T.type];let K;if(F){const G=ki[F];K=LE.clone(G.uniforms)}else K=T.uniforms;return K}function L(T,F){let K=v.get(F);return K!==void 0?++K.usedTimes:(K=new aC(s,F,T,l),h.push(K),v.set(F,K)),K}function V(T){if(--T.usedTimes===0){const F=h.indexOf(T);h[F]=h[h.length-1],h.pop(),v.delete(T.cacheKey),T.destroy()}}function P(T){p.remove(T)}function B(){p.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:U,acquireProgram:L,releaseProgram:V,releaseShaderCache:P,programs:h,dispose:B}}function cC(){let s=new WeakMap;function e(f){return s.has(f)}function i(f){let p=s.get(f);return p===void 0&&(p={},s.set(f,p)),p}function r(f){s.delete(f)}function l(f,p,m){s.get(f)[p]=m}function u(){s=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:u}}function fC(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function mv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gv(){const s=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function f(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function p(g,M,E,C,y,S){let w=s[e];return w===void 0?(w={id:g.id,object:g,geometry:M,material:E,materialVariant:f(g),groupOrder:C,renderOrder:g.renderOrder,z:y,group:S},s[e]=w):(w.id=g.id,w.object=g,w.geometry=M,w.material=E,w.materialVariant=f(g),w.groupOrder=C,w.renderOrder=g.renderOrder,w.z=y,w.group=S),e++,w}function m(g,M,E,C,y,S){const w=p(g,M,E,C,y,S);E.transmission>0?r.push(w):E.transparent===!0?l.push(w):i.push(w)}function h(g,M,E,C,y,S){const w=p(g,M,E,C,y,S);E.transmission>0?r.unshift(w):E.transparent===!0?l.unshift(w):i.unshift(w)}function v(g,M){i.length>1&&i.sort(g||fC),r.length>1&&r.sort(M||mv),l.length>1&&l.sort(M||mv)}function _(){for(let g=e,M=s.length;g<M;g++){const E=s[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:m,unshift:h,finish:_,sort:v}}function dC(){let s=new WeakMap;function e(r,l){const u=s.get(r);let f;return u===void 0?(f=new gv,s.set(r,[f])):l>=u.length?(f=new gv,u.push(f)):f=u[l],f}function i(){s=new WeakMap}return{get:e,dispose:i}}function hC(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new se,color:new Nt};break;case"SpotLight":i={position:new se,direction:new se,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new se,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new se,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":i={color:new Nt,position:new se,halfWidth:new se,halfHeight:new se};break}return s[e.id]=i,i}}}function pC(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=i,i}}}let mC=0;function gC(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _C(s){const e=new hC,i=pC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new se);const l=new se,u=new xn,f=new xn;function p(h){let v=0,_=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let M=0,E=0,C=0,y=0,S=0,w=0,U=0,L=0,V=0,P=0,B=0;h.sort(gC);for(let F=0,K=h.length;F<K;F++){const G=h[F],Y=G.color,ue=G.intensity,me=G.distance;let W=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===kr?W=G.shadow.map.texture:W=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)v+=Y.r*ue,_+=Y.g*ue,g+=Y.b*ue;else if(G.isLightProbe){for(let N=0;N<9;N++)r.probe[N].addScaledVector(G.sh.coefficients[N],ue);B++}else if(G.isDirectionalLight){const N=e.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const I=G.shadow,oe=i.get(G);oe.shadowIntensity=I.intensity,oe.shadowBias=I.bias,oe.shadowNormalBias=I.normalBias,oe.shadowRadius=I.radius,oe.shadowMapSize=I.mapSize,r.directionalShadow[M]=oe,r.directionalShadowMap[M]=W,r.directionalShadowMatrix[M]=G.shadow.matrix,w++}r.directional[M]=N,M++}else if(G.isSpotLight){const N=e.get(G);N.position.setFromMatrixPosition(G.matrixWorld),N.color.copy(Y).multiplyScalar(ue),N.distance=me,N.coneCos=Math.cos(G.angle),N.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),N.decay=G.decay,r.spot[C]=N;const I=G.shadow;if(G.map&&(r.spotLightMap[V]=G.map,V++,I.updateMatrices(G),G.castShadow&&P++),r.spotLightMatrix[C]=I.matrix,G.castShadow){const oe=i.get(G);oe.shadowIntensity=I.intensity,oe.shadowBias=I.bias,oe.shadowNormalBias=I.normalBias,oe.shadowRadius=I.radius,oe.shadowMapSize=I.mapSize,r.spotShadow[C]=oe,r.spotShadowMap[C]=W,L++}C++}else if(G.isRectAreaLight){const N=e.get(G);N.color.copy(Y).multiplyScalar(ue),N.halfWidth.set(G.width*.5,0,0),N.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=N,y++}else if(G.isPointLight){const N=e.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),N.distance=G.distance,N.decay=G.decay,G.castShadow){const I=G.shadow,oe=i.get(G);oe.shadowIntensity=I.intensity,oe.shadowBias=I.bias,oe.shadowNormalBias=I.normalBias,oe.shadowRadius=I.radius,oe.shadowMapSize=I.mapSize,oe.shadowCameraNear=I.camera.near,oe.shadowCameraFar=I.camera.far,r.pointShadow[E]=oe,r.pointShadowMap[E]=W,r.pointShadowMatrix[E]=G.shadow.matrix,U++}r.point[E]=N,E++}else if(G.isHemisphereLight){const N=e.get(G);N.skyColor.copy(G.color).multiplyScalar(ue),N.groundColor.copy(G.groundColor).multiplyScalar(ue),r.hemi[S]=N,S++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=g;const T=r.hash;(T.directionalLength!==M||T.pointLength!==E||T.spotLength!==C||T.rectAreaLength!==y||T.hemiLength!==S||T.numDirectionalShadows!==w||T.numPointShadows!==U||T.numSpotShadows!==L||T.numSpotMaps!==V||T.numLightProbes!==B)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=y,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=L+V-P,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=B,T.directionalLength=M,T.pointLength=E,T.spotLength=C,T.rectAreaLength=y,T.hemiLength=S,T.numDirectionalShadows=w,T.numPointShadows=U,T.numSpotShadows=L,T.numSpotMaps=V,T.numLightProbes=B,r.version=mC++)}function m(h,v){let _=0,g=0,M=0,E=0,C=0;const y=v.matrixWorldInverse;for(let S=0,w=h.length;S<w;S++){const U=h[S];if(U.isDirectionalLight){const L=r.directional[_];L.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),_++}else if(U.isSpotLight){const L=r.spot[M];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const L=r.rectArea[E];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),f.identity(),u.copy(U.matrixWorld),u.premultiply(y),f.extractRotation(u),L.halfWidth.set(U.width*.5,0,0),L.halfHeight.set(0,U.height*.5,0),L.halfWidth.applyMatrix4(f),L.halfHeight.applyMatrix4(f),E++}else if(U.isPointLight){const L=r.point[g];L.position.setFromMatrixPosition(U.matrixWorld),L.position.applyMatrix4(y),g++}else if(U.isHemisphereLight){const L=r.hemi[C];L.direction.setFromMatrixPosition(U.matrixWorld),L.direction.transformDirection(y),C++}}}return{setup:p,setupView:m,state:r}}function _v(s){const e=new _C(s),i=[],r=[],l=[];function u(g){_.camera=g,i.length=0,r.length=0,l.length=0}function f(g){i.push(g)}function p(g){r.push(g)}function m(g){l.push(g)}function h(){e.setup(i)}function v(g){e.setupView(i,g)}const _={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:_,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:p,pushLightProbeGrid:m}}function vC(s){let e=new WeakMap;function i(l,u=0){const f=e.get(l);let p;return f===void 0?(p=new _v(s),e.set(l,[p])):u>=f.length?(p=new _v(s),f.push(p)):p=f[u],p}function r(){e=new WeakMap}return{get:i,dispose:r}}const xC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yC=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],MC=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],vv=new xn,Qo=new se,rh=new se;function bC(s,e,i){let r=new ux;const l=new Ut,u=new Ut,f=new cn,p=new BE,m=new IE,h={},v=i.maxTextureSize,_={[dr]:qn,[qn]:dr,[Sa]:Sa},g=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:xC,fragmentShader:SC}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ca;E.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ki(E,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let S=this.type;this.render=function(P,B,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||P.length===0)return;this.type===Ab&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ju);const F=s.getRenderTarget(),K=s.getActiveCubeFace(),G=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Ma),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const ue=S!==this.type;ue&&B.traverse(function(me){me.material&&(Array.isArray(me.material)?me.material.forEach(W=>W.needsUpdate=!0):me.material.needsUpdate=!0)});for(let me=0,W=P.length;me<W;me++){const N=P[me],I=N.shadow;if(I===void 0){nt("WebGLShadowMap:",N,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;l.copy(I.mapSize);const oe=I.getFrameExtents();l.multiply(oe),u.copy(I.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/oe.x),l.x=u.x*oe.x,I.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/oe.y),l.y=u.y*oe.y,I.mapSize.y=u.y));const _e=s.state.buffers.depth.getReversed();if(I.camera._reversedDepth=_e,I.map===null||ue===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===$o){if(N.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new qi(l.x,l.y,{format:kr,type:Aa,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),I.map.texture.name=N.name+".shadowMap",I.map.depthTexture=new Vs(l.x,l.y,Xi),I.map.depthTexture.name=N.name+".shadowMapDepth",I.map.depthTexture.format=Ra,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Dn,I.map.depthTexture.magFilter=Dn}else N.isPointLight?(I.map=new gx(l.x),I.map.depthTexture=new NE(l.x,Zi)):(I.map=new qi(l.x,l.y),I.map.depthTexture=new Vs(l.x,l.y,Zi)),I.map.depthTexture.name=N.name+".shadowMap",I.map.depthTexture.format=Ra,this.type===ju?(I.map.depthTexture.compareFunction=_e?gp:mp,I.map.depthTexture.minFilter=Fn,I.map.depthTexture.magFilter=Fn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Dn,I.map.depthTexture.magFilter=Dn);I.camera.updateProjectionMatrix()}const be=I.map.isWebGLCubeRenderTarget?6:1;for(let O=0;O<be;O++){if(I.map.isWebGLCubeRenderTarget)s.setRenderTarget(I.map,O),s.clear();else{O===0&&(s.setRenderTarget(I.map),s.clear());const Q=I.getViewport(O);f.set(u.x*Q.x,u.y*Q.y,u.x*Q.z,u.y*Q.w),Y.viewport(f)}if(N.isPointLight){const Q=I.camera,Me=I.matrix,Ae=N.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),Qo.setFromMatrixPosition(N.matrixWorld),Q.position.copy(Qo),rh.copy(Q.position),rh.add(yC[O]),Q.up.copy(MC[O]),Q.lookAt(rh),Q.updateMatrixWorld(),Me.makeTranslation(-Qo.x,-Qo.y,-Qo.z),vv.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(vv,Q.coordinateSystem,Q.reversedDepth)}else I.updateMatrices(N);r=I.getFrustum(),L(B,T,I.camera,N,this.type)}I.isPointLightShadow!==!0&&this.type===$o&&w(I,T),I.needsUpdate=!1}S=this.type,y.needsUpdate=!1,s.setRenderTarget(F,K,G)};function w(P,B){const T=e.update(C);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new qi(l.x,l.y,{format:kr,type:Aa})),g.uniforms.shadow_pass.value=P.map.depthTexture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(B,null,T,g,C,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(B,null,T,M,C,null)}function U(P,B,T,F){let K=null;const G=T.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)K=G;else if(K=T.isPointLight===!0?m:p,s.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const Y=K.uuid,ue=B.uuid;let me=h[Y];me===void 0&&(me={},h[Y]=me);let W=me[ue];W===void 0&&(W=K.clone(),me[ue]=W,B.addEventListener("dispose",V)),K=W}if(K.visible=B.visible,K.wireframe=B.wireframe,F===$o?K.side=B.shadowSide!==null?B.shadowSide:B.side:K.side=B.shadowSide!==null?B.shadowSide:_[B.side],K.alphaMap=B.alphaMap,K.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,K.map=B.map,K.clipShadows=B.clipShadows,K.clippingPlanes=B.clippingPlanes,K.clipIntersection=B.clipIntersection,K.displacementMap=B.displacementMap,K.displacementScale=B.displacementScale,K.displacementBias=B.displacementBias,K.wireframeLinewidth=B.wireframeLinewidth,K.linewidth=B.linewidth,T.isPointLight===!0&&K.isMeshDistanceMaterial===!0){const Y=s.properties.get(K);Y.light=T}return K}function L(P,B,T,F,K){if(P.visible===!1)return;if(P.layers.test(B.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&K===$o)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,P.matrixWorld);const ue=e.update(P),me=P.material;if(Array.isArray(me)){const W=ue.groups;for(let N=0,I=W.length;N<I;N++){const oe=W[N],_e=me[oe.materialIndex];if(_e&&_e.visible){const be=U(P,_e,F,K);P.onBeforeShadow(s,P,B,T,ue,be,oe),s.renderBufferDirect(T,null,ue,be,P,oe),P.onAfterShadow(s,P,B,T,ue,be,oe)}}}else if(me.visible){const W=U(P,me,F,K);P.onBeforeShadow(s,P,B,T,ue,W,null),s.renderBufferDirect(T,null,ue,W,P,null),P.onAfterShadow(s,P,B,T,ue,W,null)}}const Y=P.children;for(let ue=0,me=Y.length;ue<me;ue++)L(Y[ue],B,T,F,K)}function V(P){P.target.removeEventListener("dispose",V);for(const T in h){const F=h[T],K=P.target.uuid;K in F&&(F[K].dispose(),delete F[K])}}}function EC(s,e){function i(){let k=!1;const Re=new cn;let ge=null;const He=new cn(0,0,0,0);return{setMask:function(Le){ge!==Le&&!k&&(s.colorMask(Le,Le,Le,Le),ge=Le)},setLocked:function(Le){k=Le},setClear:function(Le,Ee,qe,tt,nn){nn===!0&&(Le*=tt,Ee*=tt,qe*=tt),Re.set(Le,Ee,qe,tt),He.equals(Re)===!1&&(s.clearColor(Le,Ee,qe,tt),He.copy(Re))},reset:function(){k=!1,ge=null,He.set(-1,0,0,0)}}}function r(){let k=!1,Re=!1,ge=null,He=null,Le=null;return{setReversed:function(Ee){if(Re!==Ee){const qe=e.get("EXT_clip_control");Ee?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Re=Ee;const tt=Le;Le=null,this.setClear(tt)}},getReversed:function(){return Re},setTest:function(Ee){Ee?he(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Ee){ge!==Ee&&!k&&(s.depthMask(Ee),ge=Ee)},setFunc:function(Ee){if(Re&&(Ee=rE[Ee]),He!==Ee){switch(Ee){case ch:s.depthFunc(s.NEVER);break;case fh:s.depthFunc(s.ALWAYS);break;case dh:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case hh:s.depthFunc(s.EQUAL);break;case ph:s.depthFunc(s.GEQUAL);break;case mh:s.depthFunc(s.GREATER);break;case gh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=Ee}},setLocked:function(Ee){k=Ee},setClear:function(Ee){Le!==Ee&&(Le=Ee,Re&&(Ee=1-Ee),s.clearDepth(Ee))},reset:function(){k=!1,ge=null,He=null,Le=null,Re=!1}}}function l(){let k=!1,Re=null,ge=null,He=null,Le=null,Ee=null,qe=null,tt=null,nn=null;return{setTest:function(Ct){k||(Ct?he(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Ct){Re!==Ct&&!k&&(s.stencilMask(Ct),Re=Ct)},setFunc:function(Ct,li,Yn){(ge!==Ct||He!==li||Le!==Yn)&&(s.stencilFunc(Ct,li,Yn),ge=Ct,He=li,Le=Yn)},setOp:function(Ct,li,Yn){(Ee!==Ct||qe!==li||tt!==Yn)&&(s.stencilOp(Ct,li,Yn),Ee=Ct,qe=li,tt=Yn)},setLocked:function(Ct){k=Ct},setClear:function(Ct){nn!==Ct&&(s.clearStencil(Ct),nn=Ct)},reset:function(){k=!1,Re=null,ge=null,He=null,Le=null,Ee=null,qe=null,tt=null,nn=null}}}const u=new i,f=new r,p=new l,m=new WeakMap,h=new WeakMap;let v={},_={},g={},M=new WeakMap,E=[],C=null,y=!1,S=null,w=null,U=null,L=null,V=null,P=null,B=null,T=new Nt(0,0,0),F=0,K=!1,G=null,Y=null,ue=null,me=null,W=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,oe=0;const _e=s.getParameter(s.VERSION);_e.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(_e)[1]),I=oe>=1):_e.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(_e)[1]),I=oe>=2);let be=null,O={};const Q=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),Ae=new cn().fromArray(Q),we=new cn().fromArray(Me);function re(k,Re,ge,He){const Le=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(k,Ee),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<ge;qe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(Re+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ee}const ye={};ye[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),p.setClear(0),he(s.DEPTH_TEST),f.setFunc(Hs),sn(!1),qt(y_),he(s.CULL_FACE),Lt(Ma);function he(k){v[k]!==!0&&(s.enable(k),v[k]=!0)}function ze(k){v[k]!==!1&&(s.disable(k),v[k]=!1)}function et(k,Re){return g[k]!==Re?(s.bindFramebuffer(k,Re),g[k]=Re,k===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Re),k===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function Je(k,Re){let ge=E,He=!1;if(k){ge=M.get(Re),ge===void 0&&(ge=[],M.set(Re,ge));const Le=k.textures;if(ge.length!==Le.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,qe=Le.length;Ee<qe;Ee++)ge[Ee]=s.COLOR_ATTACHMENT0+Ee;ge.length=Le.length,He=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,He=!0);He&&s.drawBuffers(ge)}function Xt(k){return C!==k?(s.useProgram(k),C=k,!0):!1}const dt={[Ir]:s.FUNC_ADD,[Cb]:s.FUNC_SUBTRACT,[wb]:s.FUNC_REVERSE_SUBTRACT};dt[Db]=s.MIN,dt[Nb]=s.MAX;const vt={[Ub]:s.ZERO,[Lb]:s.ONE,[Ob]:s.SRC_COLOR,[lh]:s.SRC_ALPHA,[Hb]:s.SRC_ALPHA_SATURATE,[Ib]:s.DST_COLOR,[Fb]:s.DST_ALPHA,[Pb]:s.ONE_MINUS_SRC_COLOR,[uh]:s.ONE_MINUS_SRC_ALPHA,[zb]:s.ONE_MINUS_DST_COLOR,[Bb]:s.ONE_MINUS_DST_ALPHA,[Gb]:s.CONSTANT_COLOR,[Vb]:s.ONE_MINUS_CONSTANT_COLOR,[kb]:s.CONSTANT_ALPHA,[Xb]:s.ONE_MINUS_CONSTANT_ALPHA};function Lt(k,Re,ge,He,Le,Ee,qe,tt,nn,Ct){if(k===Ma){y===!0&&(ze(s.BLEND),y=!1);return}if(y===!1&&(he(s.BLEND),y=!0),k!==Rb){if(k!==S||Ct!==K){if((w!==Ir||V!==Ir)&&(s.blendEquation(s.FUNC_ADD),w=Ir,V=Ir),Ct)switch(k){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case M_:s.blendFunc(s.ONE,s.ONE);break;case b_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case E_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Et("WebGLState: Invalid blending: ",k);break}else switch(k){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case M_:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case b_:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E_:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",k);break}U=null,L=null,P=null,B=null,T.set(0,0,0),F=0,S=k,K=Ct}return}Le=Le||Re,Ee=Ee||ge,qe=qe||He,(Re!==w||Le!==V)&&(s.blendEquationSeparate(dt[Re],dt[Le]),w=Re,V=Le),(ge!==U||He!==L||Ee!==P||qe!==B)&&(s.blendFuncSeparate(vt[ge],vt[He],vt[Ee],vt[qe]),U=ge,L=He,P=Ee,B=qe),(tt.equals(T)===!1||nn!==F)&&(s.blendColor(tt.r,tt.g,tt.b,nn),T.copy(tt),F=nn),S=k,K=!1}function ut(k,Re){k.side===Sa?ze(s.CULL_FACE):he(s.CULL_FACE);let ge=k.side===qn;Re&&(ge=!ge),sn(ge),k.blending===Is&&k.transparent===!1?Lt(Ma):Lt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),f.setFunc(k.depthFunc),f.setTest(k.depthTest),f.setMask(k.depthWrite),u.setMask(k.colorWrite);const He=k.stencilWrite;p.setTest(He),He&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function sn(k){G!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),G=k)}function qt(k){k!==Eb?(he(s.CULL_FACE),k!==Y&&(k===y_?s.cullFace(s.BACK):k===Tb?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),Y=k}function En(k){k!==ue&&(I&&s.lineWidth(k),ue=k)}function j(k,Re,ge){k?(he(s.POLYGON_OFFSET_FILL),(me!==Re||W!==ge)&&(me=Re,W=ge,f.getReversed()&&(Re=-Re),s.polygonOffset(Re,ge))):ze(s.POLYGON_OFFSET_FILL)}function tn(k){k?he(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function ht(k){k===void 0&&(k=s.TEXTURE0+N-1),be!==k&&(s.activeTexture(k),be=k)}function Ht(k,Re,ge){ge===void 0&&(be===null?ge=s.TEXTURE0+N-1:ge=be);let He=O[ge];He===void 0&&(He={type:void 0,texture:void 0},O[ge]=He),(He.type!==k||He.texture!==Re)&&(be!==ge&&(s.activeTexture(ge),be=ge),s.bindTexture(k,Re||ye[k]),He.type=k,He.texture=Re)}function Ce(){const k=O[be];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Kt(){try{s.compressedTexImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function D(){try{s.compressedTexImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function b(){try{s.texSubImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function J(){try{s.texSubImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function xe(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function Te(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function De(){try{s.texStorage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function Oe(){try{s.texStorage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function fe(){try{s.texImage2D(...arguments)}catch(k){Et("WebGLState:",k)}}function de(){try{s.texImage3D(...arguments)}catch(k){Et("WebGLState:",k)}}function Pe(k){return _[k]!==void 0?_[k]:s.getParameter(k)}function Fe(k,Re){_[k]!==Re&&(s.pixelStorei(k,Re),_[k]=Re)}function Ue(k){Ae.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ae.copy(k))}function Ne(k){we.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function it(k,Re){let ge=h.get(Re);ge===void 0&&(ge=new WeakMap,h.set(Re,ge));let He=ge.get(k);He===void 0&&(He=s.getUniformBlockIndex(Re,k.name),ge.set(k,He))}function at(k,Re){const He=h.get(Re).get(k);m.get(Re)!==He&&(s.uniformBlockBinding(Re,He,k.__bindingPointIndex),m.set(Re,He))}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),f.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},_={},be=null,O={},g={},M=new WeakMap,E=[],C=null,y=!1,S=null,w=null,U=null,L=null,V=null,P=null,B=null,T=new Nt(0,0,0),F=0,K=!1,G=null,Y=null,ue=null,me=null,W=null,Ae.set(0,0,s.canvas.width,s.canvas.height),we.set(0,0,s.canvas.width,s.canvas.height),u.reset(),f.reset(),p.reset()}return{buffers:{color:u,depth:f,stencil:p},enable:he,disable:ze,bindFramebuffer:et,drawBuffers:Je,useProgram:Xt,setBlending:Lt,setMaterial:ut,setFlipSided:sn,setCullFace:qt,setLineWidth:En,setPolygonOffset:j,setScissorTest:tn,activeTexture:ht,bindTexture:Ht,unbindTexture:Ce,compressedTexImage2D:Kt,compressedTexImage3D:D,texImage2D:fe,texImage3D:de,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:it,uniformBlockBinding:at,texStorage2D:De,texStorage3D:Oe,texSubImage2D:b,texSubImage3D:J,compressedTexSubImage2D:xe,compressedTexSubImage3D:Te,scissor:Ue,viewport:Ne,reset:pt}}function TC(s,e,i,r,l,u,f){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ut,v=new WeakMap,_=new Set;let g;const M=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(D,b){return E?new OffscreenCanvas(D,b):rc("canvas")}function y(D,b,J){let xe=1;const Te=Kt(D);if((Te.width>J||Te.height>J)&&(xe=J/Math.max(Te.width,Te.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const De=Math.floor(xe*Te.width),Oe=Math.floor(xe*Te.height);g===void 0&&(g=C(De,Oe));const fe=b?C(De,Oe):g;return fe.width=De,fe.height=Oe,fe.getContext("2d").drawImage(D,0,0,De,Oe),nt("WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+De+"x"+Oe+")."),fe}else return"data"in D&&nt("WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),D;return D}function S(D){return D.generateMipmaps}function w(D){s.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,b,J,xe,Te,De=!1){if(D!==null){if(s[D]!==void 0)return s[D];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Oe;xe&&(Oe=e.get("EXT_texture_norm16"),Oe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=b;if(b===s.RED&&(J===s.FLOAT&&(fe=s.R32F),J===s.HALF_FLOAT&&(fe=s.R16F),J===s.UNSIGNED_BYTE&&(fe=s.R8),J===s.UNSIGNED_SHORT&&Oe&&(fe=Oe.R16_EXT),J===s.SHORT&&Oe&&(fe=Oe.R16_SNORM_EXT)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(fe=s.R8UI),J===s.UNSIGNED_SHORT&&(fe=s.R16UI),J===s.UNSIGNED_INT&&(fe=s.R32UI),J===s.BYTE&&(fe=s.R8I),J===s.SHORT&&(fe=s.R16I),J===s.INT&&(fe=s.R32I)),b===s.RG&&(J===s.FLOAT&&(fe=s.RG32F),J===s.HALF_FLOAT&&(fe=s.RG16F),J===s.UNSIGNED_BYTE&&(fe=s.RG8),J===s.UNSIGNED_SHORT&&Oe&&(fe=Oe.RG16_EXT),J===s.SHORT&&Oe&&(fe=Oe.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(fe=s.RG8UI),J===s.UNSIGNED_SHORT&&(fe=s.RG16UI),J===s.UNSIGNED_INT&&(fe=s.RG32UI),J===s.BYTE&&(fe=s.RG8I),J===s.SHORT&&(fe=s.RG16I),J===s.INT&&(fe=s.RG32I)),b===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),J===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),J===s.UNSIGNED_INT&&(fe=s.RGB32UI),J===s.BYTE&&(fe=s.RGB8I),J===s.SHORT&&(fe=s.RGB16I),J===s.INT&&(fe=s.RGB32I)),b===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),J===s.UNSIGNED_INT&&(fe=s.RGBA32UI),J===s.BYTE&&(fe=s.RGBA8I),J===s.SHORT&&(fe=s.RGBA16I),J===s.INT&&(fe=s.RGBA32I)),b===s.RGB&&(J===s.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGB16_EXT),J===s.SHORT&&Oe&&(fe=Oe.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),b===s.RGBA){const de=De?ic:Mt.getTransfer(Te);J===s.FLOAT&&(fe=s.RGBA32F),J===s.HALF_FLOAT&&(fe=s.RGBA16F),J===s.UNSIGNED_BYTE&&(fe=de===zt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGBA16_EXT),J===s.SHORT&&Oe&&(fe=Oe.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function V(D,b){let J;return D?b===null||b===Zi||b===il?J=s.DEPTH24_STENCIL8:b===Xi?J=s.DEPTH32F_STENCIL8:b===nl&&(J=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zi||b===il?J=s.DEPTH_COMPONENT24:b===Xi?J=s.DEPTH_COMPONENT32F:b===nl&&(J=s.DEPTH_COMPONENT16),J}function P(D,b){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dn&&D.minFilter!==Fn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function B(D){const b=D.target;b.removeEventListener("dispose",B),F(b),b.isVideoTexture&&v.delete(b),b.isHTMLTexture&&_.delete(b)}function T(D){const b=D.target;b.removeEventListener("dispose",T),G(b)}function F(D){const b=r.get(D);if(b.__webglInit===void 0)return;const J=D.source,xe=M.get(J);if(xe){const Te=xe[b.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&K(D),Object.keys(xe).length===0&&M.delete(J)}r.remove(D)}function K(D){const b=r.get(D);s.deleteTexture(b.__webglTexture);const J=D.source,xe=M.get(J);delete xe[b.__cacheKey],f.memory.textures--}function G(D){const b=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(b.__webglFramebuffer[xe]))for(let Te=0;Te<b.__webglFramebuffer[xe].length;Te++)s.deleteFramebuffer(b.__webglFramebuffer[xe][Te]);else s.deleteFramebuffer(b.__webglFramebuffer[xe]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[xe])}else{if(Array.isArray(b.__webglFramebuffer))for(let xe=0;xe<b.__webglFramebuffer.length;xe++)s.deleteFramebuffer(b.__webglFramebuffer[xe]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xe=0;xe<b.__webglColorRenderbuffer.length;xe++)b.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[xe]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=D.textures;for(let xe=0,Te=J.length;xe<Te;xe++){const De=r.get(J[xe]);De.__webglTexture&&(s.deleteTexture(De.__webglTexture),f.memory.textures--),r.remove(J[xe])}r.remove(D)}let Y=0;function ue(){Y=0}function me(){return Y}function W(D){Y=D}function N(){const D=Y;return D>=l.maxTextures&&nt("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),Y+=1,D}function I(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function oe(D,b){const J=r.get(D);if(D.isVideoTexture&&Ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){const xe=D.image;if(xe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(J,D,b);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function _e(D,b){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){ze(J,D,b);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function be(D,b){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){ze(J,D,b);return}i.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function O(D,b){const J=r.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&J.__version!==D.version){et(J,D,b);return}i.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}const Q={[_h]:s.REPEAT,[ya]:s.CLAMP_TO_EDGE,[vh]:s.MIRRORED_REPEAT},Me={[Dn]:s.NEAREST,[qb]:s.NEAREST_MIPMAP_NEAREST,[yu]:s.NEAREST_MIPMAP_LINEAR,[Fn]:s.LINEAR,[wd]:s.LINEAR_MIPMAP_NEAREST,[Hr]:s.LINEAR_MIPMAP_LINEAR},Ae={[Kb]:s.NEVER,[tE]:s.ALWAYS,[Qb]:s.LESS,[mp]:s.LEQUAL,[Jb]:s.EQUAL,[gp]:s.GEQUAL,[$b]:s.GREATER,[eE]:s.NOTEQUAL};function we(D,b){if(b.type===Xi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Fn||b.magFilter===wd||b.magFilter===yu||b.magFilter===Hr||b.minFilter===Fn||b.minFilter===wd||b.minFilter===yu||b.minFilter===Hr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Q[b.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Q[b.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Q[b.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Me[b.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dn||b.minFilter!==yu&&b.minFilter!==Hr||b.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function re(D,b){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",B));const xe=b.source;let Te=M.get(xe);Te===void 0&&(Te={},M.set(xe,Te));const De=I(b);if(De!==D.__cacheKey){Te[De]===void 0&&(Te[De]={texture:s.createTexture(),usedTimes:0},f.memory.textures++,J=!0),Te[De].usedTimes++;const Oe=Te[D.__cacheKey];Oe!==void 0&&(Te[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&K(b)),D.__cacheKey=De,D.__webglTexture=Te[De].texture}return J}function ye(D,b,J){return Math.floor(Math.floor(D/J)/b)}function he(D,b,J,xe){const De=D.updateRanges;if(De.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,J,xe,b.data);else{De.sort((Fe,Ue)=>Fe.start-Ue.start);let Oe=0;for(let Fe=1;Fe<De.length;Fe++){const Ue=De[Oe],Ne=De[Fe],it=Ue.start+Ue.count,at=ye(Ne.start,b.width,4),pt=ye(Ue.start,b.width,4);Ne.start<=it+1&&at===pt&&ye(Ne.start+Ne.count-1,b.width,4)===at?Ue.count=Math.max(Ue.count,Ne.start+Ne.count-Ue.start):(++Oe,De[Oe]=Ne)}De.length=Oe+1;const fe=i.getParameter(s.UNPACK_ROW_LENGTH),de=i.getParameter(s.UNPACK_SKIP_PIXELS),Pe=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Fe=0,Ue=De.length;Fe<Ue;Fe++){const Ne=De[Fe],it=Math.floor(Ne.start/4),at=Math.ceil(Ne.count/4),pt=it%b.width,k=Math.floor(it/b.width),Re=at,ge=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(s.UNPACK_SKIP_ROWS,k),i.texSubImage2D(s.TEXTURE_2D,0,pt,k,Re,ge,J,xe,b.data)}D.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,fe),i.pixelStorei(s.UNPACK_SKIP_PIXELS,de),i.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ze(D,b,J){let xe=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=s.TEXTURE_3D);const Te=re(D,b),De=b.source;i.bindTexture(xe,D.__webglTexture,s.TEXTURE0+J);const Oe=r.get(De);if(De.version!==Oe.__version||Te===!0){if(i.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ge=Mt.getPrimaries(Mt.workingColorSpace),He=b.colorSpace===cr?null:Mt.getPrimaries(b.colorSpace),Le=b.colorSpace===cr||ge===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}i.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let de=y(b.image,!1,l.maxTextureSize);de=Ce(b,de);const Pe=u.convert(b.format,b.colorSpace),Fe=u.convert(b.type);let Ue=L(b.internalFormat,Pe,Fe,b.normalized,b.colorSpace,b.isVideoTexture);we(xe,b);let Ne;const it=b.mipmaps,at=b.isVideoTexture!==!0,pt=Oe.__version===void 0||Te===!0,k=De.dataReady,Re=P(b,de);if(b.isDepthTexture)Ue=V(b.format===Gr,b.type),pt&&(at?i.texStorage2D(s.TEXTURE_2D,1,Ue,de.width,de.height):i.texImage2D(s.TEXTURE_2D,0,Ue,de.width,de.height,0,Pe,Fe,null));else if(b.isDataTexture)if(it.length>0){at&&pt&&i.texStorage2D(s.TEXTURE_2D,Re,Ue,it[0].width,it[0].height);for(let ge=0,He=it.length;ge<He;ge++)Ne=it[ge],at?k&&i.texSubImage2D(s.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Pe,Fe,Ne.data):i.texImage2D(s.TEXTURE_2D,ge,Ue,Ne.width,Ne.height,0,Pe,Fe,Ne.data);b.generateMipmaps=!1}else at?(pt&&i.texStorage2D(s.TEXTURE_2D,Re,Ue,de.width,de.height),k&&he(b,de,Pe,Fe)):i.texImage2D(s.TEXTURE_2D,0,Ue,de.width,de.height,0,Pe,Fe,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&pt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ue,it[0].width,it[0].height,de.depth);for(let ge=0,He=it.length;ge<He;ge++)if(Ne=it[ge],b.format!==Di)if(Pe!==null)if(at){if(k)if(b.layerUpdates.size>0){const Le=Z_(Ne.width,Ne.height,b.format,b.type);for(const Ee of b.layerUpdates){const qe=Ne.data.subarray(Ee*Le/Ne.data.BYTES_PER_ELEMENT,(Ee+1)*Le/Ne.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Ee,Ne.width,Ne.height,1,Pe,qe)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Pe,Ne.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,Ue,Ne.width,Ne.height,de.depth,0,Ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?k&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Pe,Fe,Ne.data):i.texImage3D(s.TEXTURE_2D_ARRAY,ge,Ue,Ne.width,Ne.height,de.depth,0,Pe,Fe,Ne.data)}else{at&&pt&&i.texStorage2D(s.TEXTURE_2D,Re,Ue,it[0].width,it[0].height);for(let ge=0,He=it.length;ge<He;ge++)Ne=it[ge],b.format!==Di?Pe!==null?at?k&&i.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Pe,Ne.data):i.compressedTexImage2D(s.TEXTURE_2D,ge,Ue,Ne.width,Ne.height,0,Ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?k&&i.texSubImage2D(s.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Pe,Fe,Ne.data):i.texImage2D(s.TEXTURE_2D,ge,Ue,Ne.width,Ne.height,0,Pe,Fe,Ne.data)}else if(b.isDataArrayTexture)if(at){if(pt&&i.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ue,de.width,de.height,de.depth),k)if(b.layerUpdates.size>0){const ge=Z_(de.width,de.height,b.format,b.type);for(const He of b.layerUpdates){const Le=de.data.subarray(He*ge/de.data.BYTES_PER_ELEMENT,(He+1)*ge/de.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,de.width,de.height,1,Pe,Fe,Le)}b.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Fe,de.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,Pe,Fe,de.data);else if(b.isData3DTexture)at?(pt&&i.texStorage3D(s.TEXTURE_3D,Re,Ue,de.width,de.height,de.depth),k&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Fe,de.data)):i.texImage3D(s.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,Pe,Fe,de.data);else if(b.isFramebufferTexture){if(pt)if(at)i.texStorage2D(s.TEXTURE_2D,Re,Ue,de.width,de.height);else{let ge=de.width,He=de.height;for(let Le=0;Le<Re;Le++)i.texImage2D(s.TEXTURE_2D,Le,Ue,ge,He,0,Pe,Fe,null),ge>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const ge=s.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),de.parentNode!==ge){ge.appendChild(de),_.add(b),ge.onpaint=tt=>{const nn=tt.changedElements;for(const Ct of _)nn.includes(Ct.image)&&(Ct.needsUpdate=!0)},ge.requestPaint();return}const He=0,Le=s.RGBA,Ee=s.RGBA,qe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,He,Le,Ee,qe,de),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&pt){const ge=Kt(it[0]);i.texStorage2D(s.TEXTURE_2D,Re,Ue,ge.width,ge.height)}for(let ge=0,He=it.length;ge<He;ge++)Ne=it[ge],at?k&&i.texSubImage2D(s.TEXTURE_2D,ge,0,0,Pe,Fe,Ne):i.texImage2D(s.TEXTURE_2D,ge,Ue,Pe,Fe,Ne);b.generateMipmaps=!1}else if(at){if(pt){const ge=Kt(de);i.texStorage2D(s.TEXTURE_2D,Re,Ue,ge.width,ge.height)}k&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Fe,de)}else i.texImage2D(s.TEXTURE_2D,0,Ue,Pe,Fe,de);S(b)&&w(xe),Oe.__version=De.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function et(D,b,J){if(b.image.length!==6)return;const xe=re(D,b),Te=b.source;i.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);const De=r.get(Te);if(Te.version!==De.__version||xe===!0){i.activeTexture(s.TEXTURE0+J);const Oe=Mt.getPrimaries(Mt.workingColorSpace),fe=b.colorSpace===cr?null:Mt.getPrimaries(b.colorSpace),de=b.colorSpace===cr||Oe===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,Ue=[];for(let Ee=0;Ee<6;Ee++)!Pe&&!Fe?Ue[Ee]=y(b.image[Ee],!0,l.maxCubemapSize):Ue[Ee]=Fe?b.image[Ee].image:b.image[Ee],Ue[Ee]=Ce(b,Ue[Ee]);const Ne=Ue[0],it=u.convert(b.format,b.colorSpace),at=u.convert(b.type),pt=L(b.internalFormat,it,at,b.normalized,b.colorSpace),k=b.isVideoTexture!==!0,Re=De.__version===void 0||xe===!0,ge=Te.dataReady;let He=P(b,Ne);we(s.TEXTURE_CUBE_MAP,b);let Le;if(Pe){k&&Re&&i.texStorage2D(s.TEXTURE_CUBE_MAP,He,pt,Ne.width,Ne.height);for(let Ee=0;Ee<6;Ee++){Le=Ue[Ee].mipmaps;for(let qe=0;qe<Le.length;qe++){const tt=Le[qe];b.format!==Di?it!==null?k?ge&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,0,0,tt.width,tt.height,it,tt.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,pt,tt.width,tt.height,0,tt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ge&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,0,0,tt.width,tt.height,it,at,tt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe,pt,tt.width,tt.height,0,it,at,tt.data)}}}else{if(Le=b.mipmaps,k&&Re){Le.length>0&&He++;const Ee=Kt(Ue[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,He,pt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Fe){k?ge&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ue[Ee].width,Ue[Ee].height,it,at,Ue[Ee].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pt,Ue[Ee].width,Ue[Ee].height,0,it,at,Ue[Ee].data);for(let qe=0;qe<Le.length;qe++){const nn=Le[qe].image[Ee].image;k?ge&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,0,0,nn.width,nn.height,it,at,nn.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,pt,nn.width,nn.height,0,it,at,nn.data)}}else{k?ge&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,it,at,Ue[Ee]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pt,it,at,Ue[Ee]);for(let qe=0;qe<Le.length;qe++){const tt=Le[qe];k?ge&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,0,0,it,at,tt.image[Ee]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,qe+1,pt,it,at,tt.image[Ee])}}}S(b)&&w(s.TEXTURE_CUBE_MAP),De.__version=Te.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Je(D,b,J,xe,Te,De){const Oe=u.convert(J.format,J.colorSpace),fe=u.convert(J.type),de=L(J.internalFormat,Oe,fe,J.normalized,J.colorSpace),Pe=r.get(b),Fe=r.get(J);if(Fe.__renderTarget=b,!Pe.__hasExternalTextures){const Ue=Math.max(1,b.width>>De),Ne=Math.max(1,b.height>>De);Te===s.TEXTURE_3D||Te===s.TEXTURE_2D_ARRAY?i.texImage3D(Te,De,de,Ue,Ne,b.depth,0,Oe,fe,null):i.texImage2D(Te,De,de,Ue,Ne,0,Oe,fe,null)}i.bindFramebuffer(s.FRAMEBUFFER,D),ht(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,Te,Fe.__webglTexture,0,tn(b)):(Te===s.TEXTURE_2D||Te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,Te,Fe.__webglTexture,De),i.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(D,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),b.depthBuffer){const xe=b.depthTexture,Te=xe&&xe.isDepthTexture?xe.type:null,De=V(b.stencilBuffer,Te),Oe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tn(b),De,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,tn(b),De,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,De,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,D)}else{const xe=b.textures;for(let Te=0;Te<xe.length;Te++){const De=xe[Te],Oe=u.convert(De.format,De.colorSpace),fe=u.convert(De.type),de=L(De.internalFormat,Oe,fe,De.normalized,De.colorSpace);ht(b)?p.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tn(b),de,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,tn(b),de,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,de,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(D,b,J){const xe=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Te=r.get(b.depthTexture);if(Te.__renderTarget=b,(!Te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),xe){if(Te.__webglInit===void 0&&(Te.__webglInit=!0,b.depthTexture.addEventListener("dispose",B)),Te.__webglTexture===void 0){Te.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,Te.__webglTexture),we(s.TEXTURE_CUBE_MAP,b.depthTexture);const Pe=u.convert(b.depthTexture.format),Fe=u.convert(b.depthTexture.type);let Ue;b.depthTexture.format===Ra?Ue=s.DEPTH_COMPONENT24:b.depthTexture.format===Gr&&(Ue=s.DEPTH24_STENCIL8);for(let Ne=0;Ne<6;Ne++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ue,b.width,b.height,0,Pe,Fe,null)}}else oe(b.depthTexture,0);const De=Te.__webglTexture,Oe=tn(b),fe=xe?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,de=b.depthTexture.format===Gr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ra)ht(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,fe,De,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,de,fe,De,0);else if(b.depthTexture.format===Gr)ht(b)?p.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,fe,De,0,Oe):s.framebufferTexture2D(s.FRAMEBUFFER,de,fe,De,0);else throw new Error("Unknown depthTexture format")}function vt(D){const b=r.get(D),J=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const xe=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){const Te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",Te)};xe.addEventListener("dispose",Te),b.__depthDisposeCallback=Te}b.__boundDepthTexture=xe}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let xe=0;xe<6;xe++)dt(b.__webglFramebuffer[xe],D,xe);else{const xe=D.texture.mipmaps;xe&&xe.length>0?dt(b.__webglFramebuffer[0],D,0):dt(b.__webglFramebuffer,D,0)}else if(J){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=s.createRenderbuffer(),Xt(b.__webglDepthbuffer[xe],D,!1);else{const Te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=b.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,De)}}else{const xe=D.texture.mipmaps;if(xe&&xe.length>0?i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Xt(b.__webglDepthbuffer,D,!1);else{const Te=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,De),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,De)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(D,b,J){const xe=r.get(D);b!==void 0&&Je(xe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&vt(D)}function ut(D){const b=D.texture,J=r.get(D),xe=r.get(b);D.addEventListener("dispose",T);const Te=D.textures,De=D.isWebGLCubeRenderTarget===!0,Oe=Te.length>1;if(Oe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=b.version,f.memory.textures++),De){J.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[fe]=[];for(let de=0;de<b.mipmaps.length;de++)J.__webglFramebuffer[fe][de]=s.createFramebuffer()}else J.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)J.__webglFramebuffer[fe]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let fe=0,de=Te.length;fe<de;fe++){const Pe=r.get(Te[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),f.memory.textures++)}if(D.samples>0&&ht(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let fe=0;fe<Te.length;fe++){const de=Te[fe];J.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[fe]);const Pe=u.convert(de.format,de.colorSpace),Fe=u.convert(de.type),Ue=L(de.internalFormat,Pe,Fe,de.normalized,de.colorSpace,D.isXRRenderTarget===!0),Ne=tn(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Ue,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,J.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(J.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(De){i.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),we(s.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Je(J.__webglFramebuffer[fe][de],D,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else Je(J.__webglFramebuffer[fe],D,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);S(b)&&w(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Oe){for(let fe=0,de=Te.length;fe<de;fe++){const Pe=Te[fe],Fe=r.get(Pe);let Ue=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ue=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ue,Fe.__webglTexture),we(Ue,Pe),Je(J.__webglFramebuffer,D,Pe,s.COLOR_ATTACHMENT0+fe,Ue,0),S(Pe)&&w(Ue)}i.unbindTexture()}else{let fe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(fe,xe.__webglTexture),we(fe,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Je(J.__webglFramebuffer[de],D,b,s.COLOR_ATTACHMENT0,fe,de);else Je(J.__webglFramebuffer,D,b,s.COLOR_ATTACHMENT0,fe,0);S(b)&&w(fe),i.unbindTexture()}D.depthBuffer&&vt(D)}function sn(D){const b=D.textures;for(let J=0,xe=b.length;J<xe;J++){const Te=b[J];if(S(Te)){const De=U(D),Oe=r.get(Te).__webglTexture;i.bindTexture(De,Oe),w(De),i.unbindTexture()}}}const qt=[],En=[];function j(D){if(D.samples>0){if(ht(D)===!1){const b=D.textures,J=D.width,xe=D.height;let Te=s.COLOR_BUFFER_BIT;const De=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=r.get(D),fe=b.length>1;if(fe)for(let Pe=0;Pe<b.length;Pe++)i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const de=D.texture.mipmaps;de&&de.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Te|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Te|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Fe=r.get(b[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,J,xe,0,0,J,xe,Te,s.NEAREST),m===!0&&(qt.length=0,En.length=0,qt.push(s.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(qt.push(De),En.push(De),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,En)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qt))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<b.length;Pe++){i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Fe=r.get(b[Pe]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Fe,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&m){const b=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function tn(D){return Math.min(l.maxSamples,D.samples)}function ht(D){const b=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(D){const b=f.render.frame;v.get(D)!==b&&(v.set(D,b),D.update())}function Ce(D,b){const J=D.colorSpace,xe=D.format,Te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==nc&&J!==cr&&(Mt.getTransfer(J)===zt?(xe!==Di||Te!==xi)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",J)),b}function Kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=ue,this.getTextureUnits=me,this.setTextureUnits=W,this.setTexture2D=oe,this.setTexture2DArray=_e,this.setTexture3D=be,this.setTextureCube=O,this.rebindTextures=Lt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function AC(s,e){function i(r,l=cr){let u;const f=Mt.getTransfer(l);if(r===xi)return s.UNSIGNED_BYTE;if(r===cp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===fp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Qv)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Jv)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Zv)return s.BYTE;if(r===Kv)return s.SHORT;if(r===nl)return s.UNSIGNED_SHORT;if(r===up)return s.INT;if(r===Zi)return s.UNSIGNED_INT;if(r===Xi)return s.FLOAT;if(r===Aa)return s.HALF_FLOAT;if(r===$v)return s.ALPHA;if(r===ex)return s.RGB;if(r===Di)return s.RGBA;if(r===Ra)return s.DEPTH_COMPONENT;if(r===Gr)return s.DEPTH_STENCIL;if(r===tx)return s.RED;if(r===dp)return s.RED_INTEGER;if(r===kr)return s.RG;if(r===hp)return s.RG_INTEGER;if(r===pp)return s.RGBA_INTEGER;if(r===qu||r===Yu||r===Zu||r===Ku)if(f===zt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===qu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ku)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===qu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ku)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xh||r===Sh||r===yh||r===Mh)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===xh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bh||r===Eh||r===Th||r===Ah||r===Rh||r===ec||r===Ch)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===bh||r===Eh)return f===zt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Th)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ah)return u.COMPRESSED_R11_EAC;if(r===Rh)return u.COMPRESSED_SIGNED_R11_EAC;if(r===ec)return u.COMPRESSED_RG11_EAC;if(r===Ch)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===wh||r===Dh||r===Nh||r===Uh||r===Lh||r===Oh||r===Ph||r===Fh||r===Bh||r===Ih||r===zh||r===Hh||r===Gh||r===Vh)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===wh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Oh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ph)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ih)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Hh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Vh)return f===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kh||r===Xh||r===Wh)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===kh)return f===zt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xh)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wh)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jh||r===qh||r===tc||r===Yh)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===jh)return u.COMPRESSED_RED_RGTC1_EXT;if(r===qh)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tc)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yh)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===il?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const RC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class wC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new fx(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Li({vertexShader:RC,fragmentShader:CC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ki(new ul(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class DC extends Wr{constructor(e,i){super();const r=this;let l=null,u=1,f=null,p="local-floor",m=1,h=null,v=null,_=null,g=null,M=null,E=null;const C=typeof XRWebGLBinding<"u",y=new wC,S={},w=i.getContextAttributes();let U=null,L=null;const V=[],P=[],B=new Ut;let T=null;const F=new Ci;F.viewport=new cn;const K=new Ci;K.viewport=new cn;const G=[F,K],Y=new HE;let ue=null,me=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ye=V[re];return ye===void 0&&(ye=new Bd,V[re]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(re){let ye=V[re];return ye===void 0&&(ye=new Bd,V[re]=ye),ye.getGripSpace()},this.getHand=function(re){let ye=V[re];return ye===void 0&&(ye=new Bd,V[re]=ye),ye.getHandSpace()};function W(re){const ye=P.indexOf(re.inputSource);if(ye===-1)return;const he=V[ye];he!==void 0&&(he.update(re.inputSource,re.frame,h||f),he.dispatchEvent({type:re.type,data:re.inputSource}))}function N(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",N),l.removeEventListener("inputsourceschange",I);for(let re=0;re<V.length;re++){const ye=P[re];ye!==null&&(P[re]=null,V[re].disconnect(ye))}ue=null,me=null,y.reset();for(const re in S)delete S[re];e.setRenderTarget(U),M=null,g=null,_=null,l=null,L=null,we.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){u=re,r.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){p=re,r.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||f},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return _===null&&C&&(_=new XRWebGLBinding(l,i)),_},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(re){if(l=re,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",N),l.addEventListener("inputsourceschange",I),w.xrCompatible!==!0&&await i.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(B),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ze=null,et=null;w.depth&&(et=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,he=w.stencil?Gr:Ra,ze=w.stencil?il:Zi);const Je={colorFormat:i.RGBA8,depthFormat:et,scaleFactor:u};_=this.getBinding(),g=_.createProjectionLayer(Je),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new qi(g.textureWidth,g.textureHeight,{format:Di,type:xi,depthTexture:new Vs(g.textureWidth,g.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const he={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,he),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new qi(M.framebufferWidth,M.framebufferHeight,{format:Di,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),h=null,f=await l.requestReferenceSpace(p),we.setContext(l),we.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function I(re){for(let ye=0;ye<re.removed.length;ye++){const he=re.removed[ye],ze=P.indexOf(he);ze>=0&&(P[ze]=null,V[ze].disconnect(he))}for(let ye=0;ye<re.added.length;ye++){const he=re.added[ye];let ze=P.indexOf(he);if(ze===-1){for(let Je=0;Je<V.length;Je++)if(Je>=P.length){P.push(he),ze=Je;break}else if(P[Je]===null){P[Je]=he,ze=Je;break}if(ze===-1)break}const et=V[ze];et&&et.connect(he)}}const oe=new se,_e=new se;function be(re,ye,he){oe.setFromMatrixPosition(ye.matrixWorld),_e.setFromMatrixPosition(he.matrixWorld);const ze=oe.distanceTo(_e),et=ye.projectionMatrix.elements,Je=he.projectionMatrix.elements,Xt=et[14]/(et[10]-1),dt=et[14]/(et[10]+1),vt=(et[9]+1)/et[5],Lt=(et[9]-1)/et[5],ut=(et[8]-1)/et[0],sn=(Je[8]+1)/Je[0],qt=Xt*ut,En=Xt*sn,j=ze/(-ut+sn),tn=j*-ut;if(ye.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(tn),re.translateZ(j),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),et[10]===-1)re.projectionMatrix.copy(ye.projectionMatrix),re.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const ht=Xt+j,Ht=dt+j,Ce=qt-tn,Kt=En+(ze-tn),D=vt*dt/Ht*ht,b=Lt*dt/Ht*ht;re.projectionMatrix.makePerspective(Ce,Kt,D,b,ht,Ht),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function O(re,ye){ye===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ye.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(l===null)return;let ye=re.near,he=re.far;y.texture!==null&&(y.depthNear>0&&(ye=y.depthNear),y.depthFar>0&&(he=y.depthFar)),Y.near=K.near=F.near=ye,Y.far=K.far=F.far=he,(ue!==Y.near||me!==Y.far)&&(l.updateRenderState({depthNear:Y.near,depthFar:Y.far}),ue=Y.near,me=Y.far),Y.layers.mask=re.layers.mask|6,F.layers.mask=Y.layers.mask&-5,K.layers.mask=Y.layers.mask&-3;const ze=re.parent,et=Y.cameras;O(Y,ze);for(let Je=0;Je<et.length;Je++)O(et[Je],ze);et.length===2?be(Y,F,K):Y.projectionMatrix.copy(F.projectionMatrix),Q(re,Y,ze)};function Q(re,ye,he){he===null?re.matrix.copy(ye.matrixWorld):(re.matrix.copy(he.matrixWorld),re.matrix.invert(),re.matrix.multiply(ye.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ye.projectionMatrix),re.projectionMatrixInverse.copy(ye.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Kh*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(re){m=re,g!==null&&(g.fixedFoveation=re),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=re)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Y)},this.getCameraTexture=function(re){return S[re]};let Me=null;function Ae(re,ye){if(v=ye.getViewerPose(h||f),E=ye,v!==null){const he=v.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let ze=!1;he.length!==Y.cameras.length&&(Y.cameras.length=0,ze=!0);for(let dt=0;dt<he.length;dt++){const vt=he[dt];let Lt=null;if(M!==null)Lt=M.getViewport(vt);else{const sn=_.getViewSubImage(g,vt);Lt=sn.viewport,dt===0&&(e.setRenderTargetTextures(L,sn.colorTexture,sn.depthStencilTexture),e.setRenderTarget(L))}let ut=G[dt];ut===void 0&&(ut=new Ci,ut.layers.enable(dt),ut.viewport=new cn,G[dt]=ut),ut.matrix.fromArray(vt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(vt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),dt===0&&(Y.matrix.copy(ut.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),ze===!0&&Y.cameras.push(ut)}const et=l.enabledFeatures;if(et&&et.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){_=r.getBinding();const dt=_.getDepthInformation(he[0]);dt&&dt.isValid&&dt.texture&&y.init(dt,l.renderState)}if(et&&et.includes("camera-access")&&C){e.state.unbindTexture(),_=r.getBinding();for(let dt=0;dt<he.length;dt++){const vt=he[dt].camera;if(vt){let Lt=S[vt];Lt||(Lt=new fx,S[vt]=Lt);const ut=_.getCameraImage(vt);Lt.sourceTexture=ut}}}}for(let he=0;he<V.length;he++){const ze=P[he],et=V[he];ze!==null&&et!==void 0&&et.update(ze,ye,h||f)}Me&&Me(re,ye),ye.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ye}),E=null}const we=new px;we.setAnimationLoop(Ae),this.setAnimationLoop=function(re){Me=re},this.dispose=function(){}}}const NC=new xn,yx=new st;yx.set(-1,0,0,0,1,0,0,0,1);function UC(s,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,dx(s)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,w,U,L){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?u(y,S):S.isMeshLambertMaterial?(u(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(u(y,S),_(y,S)):S.isMeshPhongMaterial?(u(y,S),v(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(u(y,S),g(y,S),S.isMeshPhysicalMaterial&&M(y,S,L)):S.isMeshMatcapMaterial?(u(y,S),E(y,S)):S.isMeshDepthMaterial?u(y,S):S.isMeshDistanceMaterial?(u(y,S),C(y,S)):S.isMeshNormalMaterial?u(y,S):S.isLineBasicMaterial?(f(y,S),S.isLineDashedMaterial&&p(y,S)):S.isPointsMaterial?m(y,S,w,U):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===qn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===qn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const w=e.get(S),U=w.envMap,L=w.envMapRotation;U&&(y.envMap.value=U,y.envMapRotation.value.setFromMatrix4(NC.makeRotationFromEuler(L)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(yx),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function f(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function p(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function m(y,S,w,U){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*w,y.scale.value=U*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,w){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===qn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const w=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function LC(s,e,i,r){let l={},u={},f=[];const p=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,U){const L=U.program;r.uniformBlockBinding(w,L)}function h(w,U){let L=l[w.id];L===void 0&&(E(w),L=v(w),l[w.id]=L,w.addEventListener("dispose",y));const V=U.program;r.updateUBOMapping(w,V);const P=e.render.frame;u[w.id]!==P&&(g(w),u[w.id]=P)}function v(w){const U=_();w.__bindingPointIndex=U;const L=s.createBuffer(),V=w.__size,P=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,V,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,L),L}function _(){for(let w=0;w<p;w++)if(f.indexOf(w)===-1)return f.push(w),w;return Et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const U=l[w.id],L=w.uniforms,V=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let P=0,B=L.length;P<B;P++){const T=Array.isArray(L[P])?L[P]:[L[P]];for(let F=0,K=T.length;F<K;F++){const G=T[F];if(M(G,P,F,V)===!0){const Y=G.__offset,ue=Array.isArray(G.value)?G.value:[G.value];let me=0;for(let W=0;W<ue.length;W++){const N=ue[W],I=C(N);typeof N=="number"||typeof N=="boolean"?(G.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,Y+me,G.__data)):N.isMatrix3?(G.__data[0]=N.elements[0],G.__data[1]=N.elements[1],G.__data[2]=N.elements[2],G.__data[3]=0,G.__data[4]=N.elements[3],G.__data[5]=N.elements[4],G.__data[6]=N.elements[5],G.__data[7]=0,G.__data[8]=N.elements[6],G.__data[9]=N.elements[7],G.__data[10]=N.elements[8],G.__data[11]=0):ArrayBuffer.isView(N)?G.__data.set(new N.constructor(N.buffer,N.byteOffset,G.__data.length)):(N.toArray(G.__data,me),me+=I.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,G.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(w,U,L,V){const P=w.value,B=U+"_"+L;if(V[B]===void 0)return typeof P=="number"||typeof P=="boolean"?V[B]=P:ArrayBuffer.isView(P)?V[B]=P.slice():V[B]=P.clone(),!0;{const T=V[B];if(typeof P=="number"||typeof P=="boolean"){if(T!==P)return V[B]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(T.equals(P)===!1)return T.copy(P),!0}}return!1}function E(w){const U=w.uniforms;let L=0;const V=16;for(let B=0,T=U.length;B<T;B++){const F=Array.isArray(U[B])?U[B]:[U[B]];for(let K=0,G=F.length;K<G;K++){const Y=F[K],ue=Array.isArray(Y.value)?Y.value:[Y.value];for(let me=0,W=ue.length;me<W;me++){const N=ue[me],I=C(N),oe=L%V,_e=oe%I.boundary,be=oe+_e;L+=_e,be!==0&&V-be<I.storage&&(L+=V-be),Y.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=L,L+=I.storage}}}const P=L%V;return P>0&&(L+=V-P),w.__size=L,w.__cache={},this}function C(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(U.boundary=16,U.storage=w.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",w),U}function y(w){const U=w.target;U.removeEventListener("dispose",y);const L=f.indexOf(U.__bindingPointIndex);f.splice(L,1),s.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function S(){for(const w in l)s.deleteBuffer(l[w]);f=[],l={},u={}}return{bind:m,update:h,dispose:S}}const OC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function PC(){return Vi===null&&(Vi=new RE(OC,16,16,kr,Aa),Vi.name="DFG_LUT",Vi.minFilter=Fn,Vi.magFilter=Fn,Vi.wrapS=ya,Vi.wrapT=ya,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class FC{constructor(e={}){const{canvas:i=iE(),context:r=null,depth:l=!0,stencil:u=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:M=xi}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=f;const C=M,y=new Set([pp,hp,dp]),S=new Set([xi,Zi,nl,il,cp,fp]),w=new Uint32Array(4),U=new Int32Array(4),L=new se;let V=null,P=null;const B=[],T=[];let F=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const K=this;let G=!1,Y=null;this._outputColorSpace=vi;let ue=0,me=0,W=null,N=-1,I=null;const oe=new cn,_e=new cn;let be=null;const O=new Nt(0);let Q=0,Me=i.width,Ae=i.height,we=1,re=null,ye=null;const he=new cn(0,0,Me,Ae),ze=new cn(0,0,Me,Ae);let et=!1;const Je=new ux;let Xt=!1,dt=!1;const vt=new xn,Lt=new se,ut=new cn,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function En(){return W===null?we:1}let j=r;function tn(A,q){return i.getContext(A,q)}try{const A={alpha:!0,depth:l,stencil:u,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${lp}`),i.addEventListener("webglcontextlost",Ee,!1),i.addEventListener("webglcontextrestored",qe,!1),i.addEventListener("webglcontextcreationerror",tt,!1),j===null){const q="webgl2";if(j=tn(q,A),j===null)throw tn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Et("WebGLRenderer: "+A.message),A}let ht,Ht,Ce,Kt,D,b,J,xe,Te,De,Oe,fe,de,Pe,Fe,Ue,Ne,it,at,pt,k,Re,ge;function He(){ht=new PA(j),ht.init(),k=new AC(j,ht),Ht=new RA(j,ht,e,k),Ce=new EC(j,ht),Ht.reversedDepthBuffer&&g&&Ce.buffers.depth.setReversed(!0),Kt=new IA(j),D=new cC,b=new TC(j,ht,Ce,D,Ht,k,Kt),J=new OA(K),xe=new VE(j),Re=new TA(j,xe),Te=new FA(j,xe,Kt,Re),De=new HA(j,Te,xe,Re,Kt),it=new zA(j,Ht,b),Fe=new CA(D),Oe=new uC(K,J,ht,Ht,Re,Fe),fe=new UC(K,D),de=new dC,Pe=new vC(ht),Ne=new EA(K,J,Ce,De,E,m),Ue=new bC(K,De,Ht),ge=new LC(j,Kt,Ht,Ce),at=new AA(j,ht,Kt),pt=new BA(j,ht,Kt),Kt.programs=Oe.programs,K.capabilities=Ht,K.extensions=ht,K.properties=D,K.renderLists=de,K.shadowMap=Ue,K.state=Ce,K.info=Kt}He(),C!==xi&&(F=new VA(C,i.width,i.height,l,u));const Le=new DC(K,j);this.xr=Le,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A!==void 0&&(we=A,this.setSize(Me,Ae,!1))},this.getSize=function(A){return A.set(Me,Ae)},this.setSize=function(A,q,ie=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=A,Ae=q,i.width=Math.floor(A*we),i.height=Math.floor(q*we),ie===!0&&(i.style.width=A+"px",i.style.height=q+"px"),F!==null&&F.setSize(i.width,i.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Me*we,Ae*we).floor()},this.setDrawingBufferSize=function(A,q,ie){Me=A,Ae=q,we=ie,i.width=Math.floor(A*ie),i.height=Math.floor(q*ie),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(C===xi){Et("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){nt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,q,ie,te){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,q,ie,te),Ce.viewport(oe.copy(he).multiplyScalar(we).round())},this.getScissor=function(A){return A.copy(ze)},this.setScissor=function(A,q,ie,te){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,q,ie,te),Ce.scissor(_e.copy(ze).multiplyScalar(we).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(A){Ce.setScissorTest(et=A)},this.setOpaqueSort=function(A){re=A},this.setTransparentSort=function(A){ye=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ie=!0){let te=0;if(A){let ne=!1;if(W!==null){const Ie=W.texture.format;ne=y.has(Ie)}if(ne){const Ie=W.texture.type,ke=S.has(Ie),Be=Ne.getClearColor(),We=Ne.getClearAlpha(),Xe=Be.r,Ke=Be.g,ot=Be.b;ke?(w[0]=Xe,w[1]=Ke,w[2]=ot,w[3]=We,j.clearBufferuiv(j.COLOR,0,w)):(U[0]=Xe,U[1]=Ke,U[2]=ot,U[3]=We,j.clearBufferiv(j.COLOR,0,U))}else te|=j.COLOR_BUFFER_BIT}q&&(te|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(te|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&j.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Y=A},this.dispose=function(){i.removeEventListener("webglcontextlost",Ee,!1),i.removeEventListener("webglcontextrestored",qe,!1),i.removeEventListener("webglcontextcreationerror",tt,!1),Ne.dispose(),de.dispose(),Pe.dispose(),D.dispose(),J.dispose(),De.dispose(),Re.dispose(),ge.dispose(),Oe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Ks),Le.removeEventListener("sessionend",Qs),Nn.stop()};function Ee(A){A.preventDefault(),D_("WebGLRenderer: Context Lost."),G=!0}function qe(){D_("WebGLRenderer: Context Restored."),G=!1;const A=Kt.autoReset,q=Ue.enabled,ie=Ue.autoUpdate,te=Ue.needsUpdate,ne=Ue.type;He(),Kt.autoReset=A,Ue.enabled=q,Ue.autoUpdate=ie,Ue.needsUpdate=te,Ue.type=ne}function tt(A){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nn(A){const q=A.target;q.removeEventListener("dispose",nn),Ct(q)}function Ct(A){li(A),D.remove(A)}function li(A){const q=D.get(A).programs;q!==void 0&&(q.forEach(function(ie){Oe.releaseProgram(ie)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ie,te,ne,Ie){q===null&&(q=sn);const ke=ne.isMesh&&ne.matrixWorld.determinant()<0,Be=Na(A,q,ie,te,ne);Ce.setMaterial(te,ke);let We=ie.index,Xe=1;if(te.wireframe===!0){if(We=Te.getWireframeAttribute(ie),We===void 0)return;Xe=2}const Ke=ie.drawRange,ot=ie.attributes.position;let Ze=Ke.start*Xe,Tt=(Ke.start+Ke.count)*Xe;Ie!==null&&(Ze=Math.max(Ze,Ie.start*Xe),Tt=Math.min(Tt,(Ie.start+Ie.count)*Xe)),We!==null?(Ze=Math.max(Ze,0),Tt=Math.min(Tt,We.count)):ot!=null&&(Ze=Math.max(Ze,0),Tt=Math.min(Tt,ot.count));const Qt=Tt-Ze;if(Qt<0||Qt===1/0)return;Re.setup(ne,te,Be,ie,We);let Wt,Ot=at;if(We!==null&&(Wt=xe.get(We),Ot=pt,Ot.setIndex(Wt)),ne.isMesh)te.wireframe===!0?(Ce.setLineWidth(te.wireframeLinewidth*En()),Ot.setMode(j.LINES)):Ot.setMode(j.TRIANGLES);else if(ne.isLine){let Pt=te.linewidth;Pt===void 0&&(Pt=1),Ce.setLineWidth(Pt*En()),ne.isLineSegments?Ot.setMode(j.LINES):ne.isLineLoop?Ot.setMode(j.LINE_LOOP):Ot.setMode(j.LINE_STRIP)}else ne.isPoints?Ot.setMode(j.POINTS):ne.isSprite&&Ot.setMode(j.TRIANGLES);if(ne.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Pt=ne._multiDrawStarts,Ve=ne._multiDrawCounts,Un=ne._multiDrawCount,mt=We?xe.get(We).bytesPerElement:1,_n=D.get(te).currentProgram.getUniforms();for(let Zn=0;Zn<Un;Zn++)_n.setValue(j,"_gl_DrawID",Zn),Ot.render(Pt[Zn]/mt,Ve[Zn])}else if(ne.isInstancedMesh)Ot.renderInstances(Ze,Qt,ne.count);else if(ie.isInstancedBufferGeometry){const Pt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ve=Math.min(ie.instanceCount,Pt);Ot.renderInstances(Ze,Qt,Ve)}else Ot.render(Ze,Qt)};function Yn(A,q,ie){A.transparent===!0&&A.side===Sa&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,jr(A,q,ie),A.side=dr,A.needsUpdate=!0,jr(A,q,ie),A.side=Sa):jr(A,q,ie)}this.compile=function(A,q,ie=null){ie===null&&(ie=A),P=Pe.get(ie),P.init(q),T.push(P),ie.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(P.pushLight(ne),ne.castShadow&&P.pushShadow(ne))}),A!==ie&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(P.pushLight(ne),ne.castShadow&&P.pushShadow(ne))}),P.setupLights();const te=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ie=ne.material;if(Ie)if(Array.isArray(Ie))for(let ke=0;ke<Ie.length;ke++){const Be=Ie[ke];Yn(Be,ie,ne),te.add(Be)}else Yn(Ie,ie,ne),te.add(Ie)}),P=T.pop(),te},this.compileAsync=function(A,q,ie=null){const te=this.compile(A,q,ie);return new Promise(ne=>{function Ie(){if(te.forEach(function(ke){D.get(ke).currentProgram.isReady()&&te.delete(ke)}),te.size===0){ne(A);return}setTimeout(Ie,10)}ht.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let hr=null;function Zs(A){hr&&hr(A)}function Ks(){Nn.stop()}function Qs(){Nn.start()}const Nn=new px;Nn.setAnimationLoop(Zs),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(A){hr=A,Le.setAnimationLoop(A),A===null?Nn.stop():Nn.start()},Le.addEventListener("sessionstart",Ks),Le.addEventListener("sessionend",Qs),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Y!==null&&Y.renderStart(A,q);const ie=Le.enabled===!0&&Le.isPresenting===!0,te=F!==null&&(W===null||ie)&&F.begin(K,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(q),q=Le.getCamera()),A.isScene===!0&&A.onBeforeRender(K,A,q,W),P=Pe.get(A,T.length),P.init(q),P.state.textureUnits=b.getTextureUnits(),T.push(P),vt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Je.setFromProjectionMatrix(vt,Wi,q.reversedDepth),dt=this.localClippingEnabled,Xt=Fe.init(this.clippingPlanes,dt),V=de.get(A,B.length),V.init(),B.push(V),Le.enabled===!0&&Le.isPresenting===!0){const ke=K.xr.getDepthSensingMesh();ke!==null&&on(ke,q,-1/0,K.sortObjects)}on(A,q,0,K.sortObjects),V.finish(),K.sortObjects===!0&&V.sort(re,ye),qt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,qt&&Ne.addToRenderList(V,A),this.info.render.frame++,Xt===!0&&Fe.beginShadows();const ne=P.state.shadowsArray;if(Ue.render(ne,A,q),Xt===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&F.hasRenderPass())===!1){const ke=V.opaque,Be=V.transmissive;if(P.setupLights(),q.isArrayCamera){const We=q.cameras;if(Be.length>0)for(let Xe=0,Ke=We.length;Xe<Ke;Xe++){const ot=We[Xe];Qi(ke,Be,A,ot)}qt&&Ne.render(A);for(let Xe=0,Ke=We.length;Xe<Ke;Xe++){const ot=We[Xe];Tn(V,A,ot,ot.viewport)}}else Be.length>0&&Qi(ke,Be,A,q),qt&&Ne.render(A),Tn(V,A,q)}W!==null&&me===0&&(b.updateMultisampleRenderTarget(W),b.updateRenderTargetMipmap(W)),te&&F.end(K),A.isScene===!0&&A.onAfterRender(K,A,q),Re.resetDefaultState(),N=-1,I=null,T.pop(),T.length>0?(P=T[T.length-1],b.setTextureUnits(P.state.textureUnits),Xt===!0&&Fe.setGlobalState(K.clippingPlanes,P.state.camera)):P=null,B.pop(),B.length>0?V=B[B.length-1]:V=null,Y!==null&&Y.renderEnd()};function on(A,q,ie,te){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)P.pushLightProbeGrid(A);else if(A.isLight)P.pushLight(A),A.castShadow&&P.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Je.intersectsSprite(A)){te&&ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const ke=De.update(A),Be=A.material;Be.visible&&V.push(A,ke,Be,ie,ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Je.intersectsObject(A))){const ke=De.update(A),Be=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ut.copy(A.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ut.copy(ke.boundingSphere.center)),ut.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Be)){const We=ke.groups;for(let Xe=0,Ke=We.length;Xe<Ke;Xe++){const ot=We[Xe],Ze=Be[ot.materialIndex];Ze&&Ze.visible&&V.push(A,ke,Ze,ie,ut.z,ot)}}else Be.visible&&V.push(A,ke,Be,ie,ut.z,null)}}const Ie=A.children;for(let ke=0,Be=Ie.length;ke<Be;ke++)on(Ie[ke],q,ie,te)}function Tn(A,q,ie,te){const{opaque:ne,transmissive:Ie,transparent:ke}=A;P.setupLightsView(ie),Xt===!0&&Fe.setGlobalState(K.clippingPlanes,ie),te&&Ce.viewport(oe.copy(te)),ne.length>0&&wa(ne,q,ie),Ie.length>0&&wa(Ie,q,ie),ke.length>0&&wa(ke,q,ie),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Qi(A,q,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[te.id]===void 0){const Ze=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[te.id]=new qi(1,1,{generateMipmaps:!0,type:Ze?Aa:xi,minFilter:Hr,samples:Math.max(4,Ht.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Ie=P.state.transmissionRenderTarget[te.id],ke=te.viewport||oe;Ie.setSize(ke.z*K.transmissionResolutionScale,ke.w*K.transmissionResolutionScale);const Be=K.getRenderTarget(),We=K.getActiveCubeFace(),Xe=K.getActiveMipmapLevel();K.setRenderTarget(Ie),K.getClearColor(O),Q=K.getClearAlpha(),Q<1&&K.setClearColor(16777215,.5),K.clear(),qt&&Ne.render(ie);const Ke=K.toneMapping;K.toneMapping=ji;const ot=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),P.setupLightsView(te),Xt===!0&&Fe.setGlobalState(K.clippingPlanes,te),wa(A,ie,te),b.updateMultisampleRenderTarget(Ie),b.updateRenderTargetMipmap(Ie),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Tt=0,Qt=q.length;Tt<Qt;Tt++){const Wt=q[Tt],{object:Ot,geometry:Pt,material:Ve,group:Un}=Wt;if(Ve.side===Sa&&Ot.layers.test(te.layers)){const mt=Ve.side;Ve.side=qn,Ve.needsUpdate=!0,cl(Ot,ie,te,Pt,Ve,Un),Ve.side=mt,Ve.needsUpdate=!0,Ze=!0}}Ze===!0&&(b.updateMultisampleRenderTarget(Ie),b.updateRenderTargetMipmap(Ie))}K.setRenderTarget(Be,We,Xe),K.setClearColor(O,Q),ot!==void 0&&(te.viewport=ot),K.toneMapping=Ke}function wa(A,q,ie){const te=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Ie=A.length;ne<Ie;ne++){const ke=A[ne],{object:Be,geometry:We,group:Xe}=ke;let Ke=ke.material;Ke.allowOverride===!0&&te!==null&&(Ke=te),Be.layers.test(ie.layers)&&cl(Be,q,ie,We,Ke,Xe)}}function cl(A,q,ie,te,ne,Ie){A.onBeforeRender(K,q,ie,te,ne,Ie),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(K,q,ie,te,A,Ie),ne.transparent===!0&&ne.side===Sa&&ne.forceSinglePass===!1?(ne.side=qn,ne.needsUpdate=!0,K.renderBufferDirect(ie,q,te,ne,A,Ie),ne.side=dr,ne.needsUpdate=!0,K.renderBufferDirect(ie,q,te,ne,A,Ie),ne.side=Sa):K.renderBufferDirect(ie,q,te,ne,A,Ie),A.onAfterRender(K,q,ie,te,ne,Ie)}function jr(A,q,ie){q.isScene!==!0&&(q=sn);const te=D.get(A),ne=P.state.lights,Ie=P.state.shadowsArray,ke=ne.state.version,Be=Oe.getParameters(A,ne.state,Ie,q,ie,P.state.lightProbeGridArray),We=Oe.getProgramCacheKey(Be);let Xe=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;const Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=J.get(A.envMap||te.environment,Ke),te.envMapRotation=te.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",nn),Xe=new Map,te.programs=Xe);let ot=Xe.get(We);if(ot!==void 0){if(te.currentProgram===ot&&te.lightsStateVersion===ke)return Da(A,Be),ot}else Be.uniforms=Oe.getUniforms(A),Y!==null&&A.isNodeMaterial&&Y.build(A,ie,Be),A.onBeforeCompile(Be,K),ot=Oe.acquireProgram(Be,We),Xe.set(We,ot),te.uniforms=Be.uniforms;const Ze=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=Fe.uniform),Da(A,Be),te.needsLights=pr(A),te.lightsStateVersion=ke,te.needsLights&&(Ze.ambientLightColor.value=ne.state.ambient,Ze.lightProbe.value=ne.state.probe,Ze.directionalLights.value=ne.state.directional,Ze.directionalLightShadows.value=ne.state.directionalShadow,Ze.spotLights.value=ne.state.spot,Ze.spotLightShadows.value=ne.state.spotShadow,Ze.rectAreaLights.value=ne.state.rectArea,Ze.ltc_1.value=ne.state.rectAreaLTC1,Ze.ltc_2.value=ne.state.rectAreaLTC2,Ze.pointLights.value=ne.state.point,Ze.pointLightShadows.value=ne.state.pointShadow,Ze.hemisphereLights.value=ne.state.hemi,Ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ne.state.spotLightMatrix,Ze.spotLightMap.value=ne.state.spotLightMap,Ze.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.lightProbeGrid=P.state.lightProbeGridArray.length>0,te.currentProgram=ot,te.uniformsList=null,ot}function Js(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Qu.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Da(A,q){const ie=D.get(A);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function $s(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;L.setFromMatrixPosition(q.matrixWorld);for(let ie=0,te=A.length;ie<te;ie++){const ne=A[ie];if(ne.texture!==null&&ne.boundingBox.containsPoint(L))return ne}return null}function Na(A,q,ie,te,ne){q.isScene!==!0&&(q=sn),b.resetTextureUnits();const Ie=q.fog,ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Be=W===null?K.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Mt.workingColorSpace,We=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Xe=J.get(te.envMap||ke,We),Ke=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ot=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ze=!!ie.morphAttributes.position,Tt=!!ie.morphAttributes.normal,Qt=!!ie.morphAttributes.color;let Wt=ji;te.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Wt=K.toneMapping);const Ot=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Pt=Ot!==void 0?Ot.length:0,Ve=D.get(te),Un=P.state.lights;if(Xt===!0&&(dt===!0||A!==I)){const Dt=A===I&&te.id===N;Fe.setState(te,A,Dt)}let mt=!1;te.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Un.state.version||Ve.outputColorSpace!==Be||ne.isBatchedMesh&&Ve.batching===!1||!ne.isBatchedMesh&&Ve.batching===!0||ne.isBatchedMesh&&Ve.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ve.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ve.instancing===!1||!ne.isInstancedMesh&&Ve.instancing===!0||ne.isSkinnedMesh&&Ve.skinning===!1||!ne.isSkinnedMesh&&Ve.skinning===!0||ne.isInstancedMesh&&Ve.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ve.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ve.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ve.instancingMorph===!1&&ne.morphTexture!==null||Ve.envMap!==Xe||te.fog===!0&&Ve.fog!==Ie||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Fe.numPlanes||Ve.numIntersection!==Fe.numIntersection)||Ve.vertexAlphas!==Ke||Ve.vertexTangents!==ot||Ve.morphTargets!==Ze||Ve.morphNormals!==Tt||Ve.morphColors!==Qt||Ve.toneMapping!==Wt||Ve.morphTargetsCount!==Pt||!!Ve.lightProbeGrid!=P.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Ve.__version=te.version);let _n=Ve.currentProgram;mt===!0&&(_n=jr(te,q,ne),Y&&te.isNodeMaterial&&Y.onUpdateProgram(te,_n,Ve));let Zn=!1,Si=!1,Kn=!1;const Ft=_n.getUniforms(),Jt=Ve.uniforms;if(Ce.useProgram(_n.program)&&(Zn=!0,Si=!0,Kn=!0),te.id!==N&&(N=te.id,Si=!0),Ve.needsLights){const Dt=$s(P.state.lightProbeGridArray,ne);Ve.lightProbeGrid!==Dt&&(Ve.lightProbeGrid=Dt,Si=!0)}if(Zn||I!==A){Ce.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ft.setValue(j,"projectionMatrix",A.projectionMatrix),Ft.setValue(j,"viewMatrix",A.matrixWorldInverse);const Fi=Ft.map.cameraPosition;Fi!==void 0&&Fi.setValue(j,Lt.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&Ft.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ft.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),I!==A&&(I=A,Si=!0,Kn=!0)}if(Ve.needsLights&&(Un.state.directionalShadowMap.length>0&&Ft.setValue(j,"directionalShadowMap",Un.state.directionalShadowMap,b),Un.state.spotShadowMap.length>0&&Ft.setValue(j,"spotShadowMap",Un.state.spotShadowMap,b),Un.state.pointShadowMap.length>0&&Ft.setValue(j,"pointShadowMap",Un.state.pointShadowMap,b)),ne.isSkinnedMesh){Ft.setOptional(j,ne,"bindMatrix"),Ft.setOptional(j,ne,"bindMatrixInverse");const Dt=ne.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Ft.setValue(j,"boneTexture",Dt.boneTexture,b))}ne.isBatchedMesh&&(Ft.setOptional(j,ne,"batchingTexture"),Ft.setValue(j,"batchingTexture",ne._matricesTexture,b),Ft.setOptional(j,ne,"batchingIdTexture"),Ft.setValue(j,"batchingIdTexture",ne._indirectTexture,b),Ft.setOptional(j,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Ft.setValue(j,"batchingColorTexture",ne._colorsTexture,b));const yi=ie.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&it.update(ne,ie,_n),(Si||Ve.receiveShadow!==ne.receiveShadow)&&(Ve.receiveShadow=ne.receiveShadow,Ft.setValue(j,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(Jt.envMapIntensity.value=q.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=PC()),Si){if(Ft.setValue(j,"toneMappingExposure",K.toneMappingExposure),Ve.needsLights&&Ua(Jt,Kn),Ie&&te.fog===!0&&fe.refreshFogUniforms(Jt,Ie),fe.refreshMaterialUniforms(Jt,te,we,Ae,P.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.lightProbeGrid){const Dt=Ve.lightProbeGrid;Jt.probesSH.value=Dt.texture,Jt.probesMin.value.copy(Dt.boundingBox.min),Jt.probesMax.value.copy(Dt.boundingBox.max),Jt.probesResolution.value.copy(Dt.resolution)}Qu.upload(j,Js(Ve),Jt,b)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Qu.upload(j,Js(Ve),Jt,b),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ft.setValue(j,"center",ne.center),Ft.setValue(j,"modelViewMatrix",ne.modelViewMatrix),Ft.setValue(j,"normalMatrix",ne.normalMatrix),Ft.setValue(j,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){const Dt=te.uniformsGroups;for(let Fi=0,Oa=Dt.length;Fi<Oa;Fi++){const mr=Dt[Fi];ge.update(mr,_n),ge.bind(mr,_n)}}return _n}function Ua(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function pr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,q,ie){const te=D.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),D.get(A.texture).__webglTexture=q,D.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ie,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const ie=D.get(A);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};const La=j.createFramebuffer();this.setRenderTarget=function(A,q=0,ie=0){W=A,ue=q,me=ie;let te=null,ne=!1,Ie=!1;if(A){const Be=D.get(A);if(Be.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(j.FRAMEBUFFER,Be.__webglFramebuffer),oe.copy(A.viewport),_e.copy(A.scissor),be=A.scissorTest,Ce.viewport(oe),Ce.scissor(_e),Ce.setScissorTest(be),N=-1;return}else if(Be.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Be.__hasExternalTextures)b.rebindTextures(A,D.get(A.texture).__webglTexture,D.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(Be.__boundDepthTexture!==Ke){if(Ke!==null&&D.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ie=!0);const Xe=D.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?te=Xe[q][ie]:te=Xe[q],ne=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?te=D.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?te=Xe[ie]:te=Xe,oe.copy(A.viewport),_e.copy(A.scissor),be=A.scissorTest}else oe.copy(he).multiplyScalar(we).floor(),_e.copy(ze).multiplyScalar(we).floor(),be=et;if(ie!==0&&(te=La),Ce.bindFramebuffer(j.FRAMEBUFFER,te)&&Ce.drawBuffers(A,te),Ce.viewport(oe),Ce.scissor(_e),Ce.setScissorTest(be),ne){const Be=D.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,ie)}else if(Ie){const Be=q;for(let We=0;We<A.textures.length;We++){const Xe=D.get(A.textures[We]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+We,Xe.__webglTexture,ie,Be)}}else if(A!==null&&ie!==0){const Be=D.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Be.__webglTexture,ie)}N=-1},this.readRenderTargetPixels=function(A,q,ie,te,ne,Ie,ke,Be=0){if(!(A&&A.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We){Ce.bindFramebuffer(j.FRAMEBUFFER,We);try{const Xe=A.textures[Be],Ke=Xe.format,ot=Xe.type;if(A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),!Ht.textureFormatReadable(Ke)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(ot)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-te&&ie>=0&&ie<=A.height-ne&&j.readPixels(q,ie,te,ne,k.convert(Ke),k.convert(ot),Ie)}finally{const Xe=W!==null?D.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(j.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,q,ie,te,ne,Ie,ke,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We)if(q>=0&&q<=A.width-te&&ie>=0&&ie<=A.height-ne){Ce.bindFramebuffer(j.FRAMEBUFFER,We);const Xe=A.textures[Be],Ke=Xe.format,ot=Xe.type;if(A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),!Ht.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.bufferData(j.PIXEL_PACK_BUFFER,Ie.byteLength,j.STREAM_READ),j.readPixels(q,ie,te,ne,k.convert(Ke),k.convert(ot),0);const Tt=W!==null?D.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(j.FRAMEBUFFER,Tt);const Qt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await aE(j,Qt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ze),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ie),j.deleteBuffer(Ze),j.deleteSync(Qt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ie=0){const te=Math.pow(2,-ie),ne=Math.floor(A.image.width*te),Ie=Math.floor(A.image.height*te),ke=q!==null?q.x:0,Be=q!==null?q.y:0;b.setTexture2D(A,0),j.copyTexSubImage2D(j.TEXTURE_2D,ie,0,0,ke,Be,ne,Ie),Ce.unbindTexture()};const fn=j.createFramebuffer(),fl=j.createFramebuffer();this.copyTextureToTexture=function(A,q,ie=null,te=null,ne=0,Ie=0){let ke,Be,We,Xe,Ke,ot,Ze,Tt,Qt;const Wt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ie!==null)ke=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,Xe=ie.min.x,Ke=ie.min.y,ot=ie.isBox3?ie.min.z:0;else{const Jt=Math.pow(2,-ne);ke=Math.floor(Wt.width*Jt),Be=Math.floor(Wt.height*Jt),A.isDataArrayTexture?We=Wt.depth:A.isData3DTexture?We=Math.floor(Wt.depth*Jt):We=1,Xe=0,Ke=0,ot=0}te!==null?(Ze=te.x,Tt=te.y,Qt=te.z):(Ze=0,Tt=0,Qt=0);const Ot=k.convert(q.format),Pt=k.convert(q.type);let Ve;q.isData3DTexture?(b.setTexture3D(q,0),Ve=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(b.setTexture2DArray(q,0),Ve=j.TEXTURE_2D_ARRAY):(b.setTexture2D(q,0),Ve=j.TEXTURE_2D),Ce.activeTexture(j.TEXTURE0),Ce.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),Ce.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ce.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const Un=Ce.getParameter(j.UNPACK_ROW_LENGTH),mt=Ce.getParameter(j.UNPACK_IMAGE_HEIGHT),_n=Ce.getParameter(j.UNPACK_SKIP_PIXELS),Zn=Ce.getParameter(j.UNPACK_SKIP_ROWS),Si=Ce.getParameter(j.UNPACK_SKIP_IMAGES);Ce.pixelStorei(j.UNPACK_ROW_LENGTH,Wt.width),Ce.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Wt.height),Ce.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),Ce.pixelStorei(j.UNPACK_SKIP_ROWS,Ke),Ce.pixelStorei(j.UNPACK_SKIP_IMAGES,ot);const Kn=A.isDataArrayTexture||A.isData3DTexture,Ft=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Jt=D.get(A),yi=D.get(q),Dt=D.get(Jt.__renderTarget),Fi=D.get(yi.__renderTarget);Ce.bindFramebuffer(j.READ_FRAMEBUFFER,Dt.__webglFramebuffer),Ce.bindFramebuffer(j.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oa=0;Oa<We;Oa++)Kn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,D.get(A).__webglTexture,ne,ot+Oa),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,D.get(q).__webglTexture,Ie,Qt+Oa)),j.blitFramebuffer(Xe,Ke,ke,Be,Ze,Tt,ke,Be,j.DEPTH_BUFFER_BIT,j.NEAREST);Ce.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||D.has(A)){const Jt=D.get(A),yi=D.get(q);Ce.bindFramebuffer(j.READ_FRAMEBUFFER,fn),Ce.bindFramebuffer(j.DRAW_FRAMEBUFFER,fl);for(let Dt=0;Dt<We;Dt++)Kn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Jt.__webglTexture,ne,ot+Dt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Jt.__webglTexture,ne),Ft?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,yi.__webglTexture,Ie,Qt+Dt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,yi.__webglTexture,Ie),ne!==0?j.blitFramebuffer(Xe,Ke,ke,Be,Ze,Tt,ke,Be,j.COLOR_BUFFER_BIT,j.NEAREST):Ft?j.copyTexSubImage3D(Ve,Ie,Ze,Tt,Qt+Dt,Xe,Ke,ke,Be):j.copyTexSubImage2D(Ve,Ie,Ze,Tt,Xe,Ke,ke,Be);Ce.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ft?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(Ve,Ie,Ze,Tt,Qt,ke,Be,We,Ot,Pt,Wt.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Ve,Ie,Ze,Tt,Qt,ke,Be,We,Ot,Wt.data):j.texSubImage3D(Ve,Ie,Ze,Tt,Qt,ke,Be,We,Ot,Pt,Wt):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ie,Ze,Tt,ke,Be,Ot,Pt,Wt.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ie,Ze,Tt,Wt.width,Wt.height,Ot,Wt.data):j.texSubImage2D(j.TEXTURE_2D,Ie,Ze,Tt,ke,Be,Ot,Pt,Wt);Ce.pixelStorei(j.UNPACK_ROW_LENGTH,Un),Ce.pixelStorei(j.UNPACK_IMAGE_HEIGHT,mt),Ce.pixelStorei(j.UNPACK_SKIP_PIXELS,_n),Ce.pixelStorei(j.UNPACK_SKIP_ROWS,Zn),Ce.pixelStorei(j.UNPACK_SKIP_IMAGES,Si),Ie===0&&q.generateMipmaps&&j.generateMipmap(Ve),Ce.unbindTexture()},this.initRenderTarget=function(A){D.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),Ce.unbindTexture()},this.resetState=function(){ue=0,me=0,W=null,Ce.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Mt._getUnpackColorSpace()}}const BC=`
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,IC=`
precision highp float;

uniform float uTime, uAttenuation, uLineThickness;
uniform float uBaseRadius, uRadiusStep, uScaleRate;
uniform float uOpacity, uNoiseAmount, uRotation, uRingGap;
uniform float uFadeIn, uFadeOut;
uniform float uMouseInfluence, uHoverAmount, uHoverScale, uParallax, uBurst;
uniform vec2 uResolution, uMouse;
uniform vec3 uColor, uColorTwo;
uniform int uRingCount;

const float HP = 1.5707963;
const float CYCLE = 3.45;

float fade(float t) {
  return t < uFadeIn ? smoothstep(0.0, uFadeIn, t) : 1.0 - smoothstep(uFadeOut, CYCLE - 0.2, t);
}

float ring(vec2 p, float ri, float cut, float t0, float px) {
  float t = mod(uTime + t0, CYCLE);
  float r = ri + t / CYCLE * uScaleRate;
  float d = abs(length(p) - r);
  float a = atan(abs(p.y), abs(p.x)) / HP;
  float th = max(1.0 - a, 0.5) * px * uLineThickness;
  float h = (1.0 - smoothstep(th, th * 1.5, d)) + 1.0;
  d += pow(cut * a, 3.0) * r;
  return h * exp(-uAttenuation * d) * fade(t);
}

void main() {
  float px = 1.0 / min(uResolution.x, uResolution.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution.xy) * px;
  float cr = cos(uRotation), sr = sin(uRotation);
  p = mat2(cr, -sr, sr, cr) * p;
  p -= uMouse * uMouseInfluence;
  float sc = mix(1.0, uHoverScale, uHoverAmount) + uBurst * 0.3;
  p /= sc;
  vec3 c = vec3(0.0);
  float rcf = max(float(uRingCount) - 1.0, 1.0);
  for (int i = 0; i < 10; i++) {
    if (i >= uRingCount) break;
    float fi = float(i);
    vec2 pr = p - fi * uParallax * uMouse;
    vec3 rc = mix(uColor, uColorTwo, fi / rcf);
    c = mix(c, rc, vec3(ring(pr, uBaseRadius + fi * uRadiusStep, pow(uRingGap, fi), i == 0 ? 0.0 : 2.95 * fi, px)));
  }
  c *= 1.0 + uBurst * 2.0;
  float n = fract(sin(dot(gl_FragCoord.xy + uTime * 100.0, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) * uNoiseAmount;
  gl_FragColor = vec4(c, max(c.r, max(c.g, c.b)) * uOpacity);
}
`;function zC({color:s="#fc42ff",colorTwo:e="#42fcff",speed:i=1,ringCount:r=6,attenuation:l=10,lineThickness:u=2,baseRadius:f=.35,radiusStep:p=.1,scaleRate:m=.1,opacity:h=1,blur:v=0,noiseAmount:_=.1,rotation:g=0,ringGap:M=1.5,fadeIn:E=.7,fadeOut:C=.5,followMouse:y=!1,mouseInfluence:S=.2,hoverScale:w=1.2,parallax:U=.05,clickBurst:L=!1}){const V=le.useRef(null),P=le.useRef(null),B=le.useRef([0,0]),T=le.useRef([0,0]),F=le.useRef(0),K=le.useRef(!1),G=le.useRef(0);return P.current={color:s,colorTwo:e,speed:i,ringCount:r,attenuation:l,lineThickness:u,baseRadius:f,radiusStep:p,scaleRate:m,opacity:h,blur:v,noiseAmount:_,rotation:g,ringGap:M,fadeIn:E,fadeOut:C,followMouse:y,mouseInfluence:S,hoverScale:w,parallax:U,clickBurst:L},le.useEffect(()=>{const Y=V.current;if(!Y)return;let ue;try{ue=new FC({alpha:!0})}catch{return}if(!ue.capabilities.isWebGL2){ue.dispose();return}ue.setClearColor(0,0),Y.appendChild(ue.domElement);const me=new SE,W=new xp(-.5,.5,.5,-.5,.1,10);W.position.z=1;const N={uTime:{value:0},uAttenuation:{value:0},uResolution:{value:new Ut},uColor:{value:new Nt},uColorTwo:{value:new Nt},uLineThickness:{value:0},uBaseRadius:{value:0},uRadiusStep:{value:0},uScaleRate:{value:0},uRingCount:{value:0},uOpacity:{value:1},uNoiseAmount:{value:0},uRotation:{value:0},uRingGap:{value:1.6},uFadeIn:{value:.5},uFadeOut:{value:.75},uMouse:{value:new Ut},uMouseInfluence:{value:0},uHoverAmount:{value:0},uHoverScale:{value:1},uParallax:{value:0},uBurst:{value:0}},I=new Li({vertexShader:BC,fragmentShader:IC,uniforms:N,transparent:!0}),oe=new Ki(new ul(1,1),I);me.add(oe);const _e=()=>{const ye=Y.clientWidth,he=Y.clientHeight,ze=Math.min(window.devicePixelRatio,2);ue.setSize(ye,he),ue.setPixelRatio(ze),N.uResolution.value.set(ye*ze,he*ze)};_e(),window.addEventListener("resize",_e);const be=new ResizeObserver(_e);be.observe(Y);const O=ye=>{const he=Y.getBoundingClientRect();B.current[0]=(ye.clientX-he.left)/he.width-.5,B.current[1]=-((ye.clientY-he.top)/he.height-.5)},Q=()=>{K.current=!0},Me=()=>{K.current=!1,B.current[0]=0,B.current[1]=0},Ae=()=>{G.current=1};Y.addEventListener("mousemove",O),Y.addEventListener("mouseenter",Q),Y.addEventListener("mouseleave",Me),Y.addEventListener("click",Ae);let we;const re=ye=>{we=requestAnimationFrame(re);const he=P.current;T.current[0]+=(B.current[0]-T.current[0])*.08,T.current[1]+=(B.current[1]-T.current[1])*.08,F.current+=((K.current?1:0)-F.current)*.08,G.current*=.95,G.current<.001&&(G.current=0),N.uTime.value=ye*.001*he.speed,N.uAttenuation.value=he.attenuation,N.uColor.value.set(he.color),N.uColorTwo.value.set(he.colorTwo),N.uLineThickness.value=he.lineThickness,N.uBaseRadius.value=he.baseRadius,N.uRadiusStep.value=he.radiusStep,N.uScaleRate.value=he.scaleRate,N.uRingCount.value=he.ringCount,N.uOpacity.value=he.opacity,N.uNoiseAmount.value=he.noiseAmount,N.uRotation.value=he.rotation*Math.PI/180,N.uRingGap.value=he.ringGap,N.uFadeIn.value=he.fadeIn,N.uFadeOut.value=he.fadeOut,N.uMouse.value.set(T.current[0],T.current[1]),N.uMouseInfluence.value=he.followMouse?he.mouseInfluence:0,N.uHoverAmount.value=F.current,N.uHoverScale.value=he.hoverScale,N.uParallax.value=he.parallax,N.uBurst.value=he.clickBurst?G.current:0,ue.render(me,W)};return we=requestAnimationFrame(re),()=>{cancelAnimationFrame(we),window.removeEventListener("resize",_e),be.disconnect(),Y.removeEventListener("mousemove",O),Y.removeEventListener("mouseenter",Q),Y.removeEventListener("mouseleave",Me),Y.removeEventListener("click",Ae),Y.removeChild(ue.domElement),ue.dispose(),I.dispose()}},[]),z.jsx("div",{ref:V,className:"magic-rings-container",style:v>0?{filter:`blur(${v}px)`}:void 0})}function HC(){return z.jsxs("main",{className:"mx-auto flex min-h-[780px] w-full max-w-7xl flex-col items-center gap-16 px-margin-mobile pb-40 pt-28 md:px-20 md:pb-32 md:pt-32 lg:flex-row lg:gap-24",children:[z.jsxs("div",{className:"z-10 flex w-full flex-1 flex-col items-start justify-center",children:[z.jsxs("h1",{className:"mb-8 max-w-2xl font-display-lg text-4xl leading-[1.08] text-primary sm:text-5xl md:text-6xl lg:text-[5rem] lg:leading-[1.05]",children:["Welcome to Bubu's"," ",z.jsx("span",{className:"font-light italic text-tertiary",children:"personal"})," ","homepage"]}),z.jsx("p",{className:"mb-12 max-w-lg font-body-lg text-body-lg text-on-surface-variant",children:"Designing calm interfaces, one leaf at a time. A space for curated thoughts and creative explorations."}),z.jsxs("div",{className:"flex flex-wrap items-center gap-6 rounded-full border border-surface-container-highest bg-surface-container/30 p-4 shadow-[0px_10px_30px_rgba(45,58,49,0.03)] backdrop-blur-sm",children:[z.jsxs("a",{className:"group flex items-center gap-2 px-3 py-1",href:"mailto:hello@example.com",children:[z.jsx("span",{className:"material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary",style:{fontSize:18},children:"mail"}),z.jsx("span",{className:"font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary",children:"hello@example.com"})]}),z.jsx("div",{className:"hidden h-4 w-px bg-outline-variant/50 sm:block"}),z.jsxs("a",{className:"group flex items-center gap-2 px-3 py-1",href:"https://github.com/bubu",rel:"noreferrer",target:"_blank",children:[z.jsx("span",{className:"material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary",style:{fontSize:18},children:"code"}),z.jsx("span",{className:"font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary",children:"github.com/bubu"})]}),z.jsx("div",{className:"hidden h-4 w-px bg-outline-variant/50 sm:block"}),z.jsxs("div",{className:"group flex items-center gap-2 px-3 py-1 sm:flex",children:[z.jsx("span",{className:"material-symbols-outlined text-outline transition-colors duration-500 group-hover:text-tertiary",style:{fontSize:18},children:"forum"}),z.jsx("span",{className:"font-body-md text-label-md text-on-surface-variant transition-colors duration-500 group-hover:text-primary",children:"bubu_placeholder"})]})]})]}),z.jsx("div",{className:"relative flex w-full flex-1 justify-center lg:justify-end",children:z.jsxs("div",{className:"group relative h-[min(28rem,62vh)] w-full max-w-[420px] overflow-hidden rounded-t-full rounded-b-3xl border border-surface-container-highest/50 shadow-[0px_40px_80px_rgba(45,58,49,0.12)]",children:[z.jsx(zC,{color:"#55624f",colorTwo:"#8b4e3b",speed:.85,ringCount:6,opacity:.95,baseRadius:.34,radiusStep:.095,attenuation:11,noiseAmount:.06,followMouse:!0,clickBurst:!0,mouseInfluence:.18,parallax:.06}),z.jsx("div",{className:"pointer-events-none absolute -bottom-12 -right-8 -z-10 h-32 w-32 rounded-full border border-primary/20"}),z.jsx("div",{className:"pointer-events-none absolute -left-12 top-1/4 -z-10 h-16 w-16 rounded-full bg-secondary-container/30 backdrop-blur-md"})]})})]})}const GC=[{title:"Aura Branding",description:"Comprehensive visual identity and digital presence for a holistic wellness retreat.",tags:["Branding","Web design"],variant:1,stagger:!1},{title:"Nectar App",description:"A mindful habit-tracking application designed with organic, frictionless interactions.",tags:["UI/UX","Product"],variant:2,stagger:!0},{title:"Lumina Journal",description:"Editorial layout and typography system for an independent arts and culture publication.",tags:["Editorial","Typography"],variant:3,stagger:!1,extraTop:!0},{title:"Vessel Platform",description:"E-commerce experience for artisanal ceramics, focusing on product storytelling.",tags:["E-commerce","Web design"],variant:4,stagger:!0,extraTop:!0}];function VC(){return z.jsxs(z.Fragment,{children:[z.jsxs("header",{className:"mx-auto max-w-7xl px-margin-mobile pb-12 pt-28 md:px-20 md:pb-16 md:pt-32",children:[z.jsx("h1",{className:"mb-6 font-display-lg text-4xl text-primary sm:text-5xl md:text-6xl lg:text-display-lg",children:"Selected works"}),z.jsx("p",{className:"max-w-2xl font-body-lg text-body-lg text-secondary",children:"A curated collection of digital experiences, blending intuitive design with organic forms to create deeply human interfaces."})]}),z.jsx("main",{className:"mx-auto max-w-7xl px-margin-mobile pb-32 md:px-20",children:z.jsx("div",{className:"grid grid-cols-1 gap-gutter md:grid-cols-2 md:gap-y-32",children:GC.map(s=>z.jsxs("article",{className:`group relative flex flex-col gap-6 ${s.stagger?"md:translate-y-stagger-offset":""} ${s.extraTop?"mt-12 md:mt-0":""}`,children:[z.jsx("div",{className:"w-full overflow-hidden rounded-t-full rounded-b-3xl bg-surface-container shadow-[0px_30px_50px_rgba(45,58,49,0.05)] transition-transform duration-700 ease-in-out group-hover:scale-[1.02]",children:z.jsx(zv,{variant:s.variant,aspectClassName:"aspect-[4/5] w-full"})}),z.jsxs("div",{className:"flex flex-col gap-4 border-l border-outline-variant pl-4 md:pl-8",children:[z.jsx("h2",{className:"font-headline-lg-mobile text-headline-lg-mobile text-primary md:font-headline-lg md:text-headline-lg",children:s.title}),z.jsx("p",{className:"font-body-md text-body-md text-secondary",children:s.description}),z.jsx("div",{className:"mb-4 flex flex-wrap gap-2",children:s.tags.map(e=>z.jsx("span",{className:"rounded-full bg-surface-variant px-3 py-1 font-label-md text-label-md uppercase tracking-widest text-on-surface-variant",children:e},e))}),z.jsxs("a",{className:"inline-flex w-fit items-center gap-2 font-label-md text-label-md uppercase tracking-widest text-tertiary transition-colors duration-500 hover:text-tertiary-container",href:"#",children:["View details",z.jsx("span",{className:"material-symbols-outlined text-[18px] transition-transform duration-500 group-hover:translate-x-1",children:"arrow_forward"})]})]})]},s.title))})})]})}function kC(){const[s,e]=le.useState(!0),i=le.useCallback(()=>e(!1),[]);return z.jsxs(z.Fragment,{children:[s?z.jsx(pb,{onComplete:i}):null,z.jsx(rb,{children:z.jsx(PM,{children:z.jsxs(Fr,{element:z.jsx(Sb,{}),children:[z.jsx(Fr,{path:"/",element:z.jsx(HC,{})}),z.jsx(Fr,{path:"/about",element:z.jsx(Mb,{})}),z.jsx(Fr,{path:"/portfolio",element:z.jsx(VC,{})}),z.jsx(Fr,{path:"/contact",element:z.jsx(bb,{})}),z.jsx(Fr,{path:"*",element:z.jsx(UM,{to:"/",replace:!0})})]})})})]})}Ly.createRoot(document.getElementById("root")).render(z.jsx(le.StrictMode,{children:z.jsx(kC,{})}));
